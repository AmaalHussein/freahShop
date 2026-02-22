"use client";

import  { useContext, useEffect, useState } from 'react'
import { getUserCart } from '@/CartActions/getUserCart.action';
import { reoveCartItem } from '@/CartActions/removeCart.action';
import { toast } from 'sonner';
import { updateCartItem } from '@/CartActions/updateCartItem.action';
import { Button } from '@/components/ui/button';
import { removeCart } from '@/CartActions/removeCart.actionAll';
import { CartContext } from '@/context/CartContext';
import { ProductCartType } from '@/types/cart.type';
import Link from 'next/link';
import Image from 'next/image';



export default function Cart() {
  // usestates
  const [currentId, setCurrentId] = useState('')
  const [updateLoading, setupdateLoading] = useState(false)
  const [disableFlag, setDisableFlag] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [products, setProducts] = useState([])
  const [disableUpdateBtn, setDisableUpdateBtn] = useState(false)
  const { numberOfItems, setNumberOfItems } = useContext(CartContext)!
  const [totalPrice, setTotalPrice] = useState(0)
  const [cartId, setCartId] = useState('')

  // getUserCartProducts
  async function getUserCartProducts() {
    const res = await getUserCart()
    setCartId(res.cartId);
    console.log(res)
    if (res.status == "success") {
      setProducts(res.data.products)
      setTotalPrice(res.data.totalCartPrice)
      setIsLoading(false)
    } else {
      setIsLoading(false)
    }
  }

  // removeProductFromCart
  async function removeProductFromCart(id: string) {
    setDisableFlag(true)
    setDisableUpdateBtn(true)
    const res = await reoveCartItem(id)
    console.log(res)
    try {
      if (res.status == "success") {
        toast.success("product is removed successfully",
          {
            duration: 2000,
            position: "top-center"
          }
        )
        setProducts(res.data.products)
        setDisableFlag(false)
        setDisableUpdateBtn(false)
        getUserCartProducts()
        let sum = 0
        res.data.products.forEach((product: ProductCartType) => {
          sum += product.count
        })

        setNumberOfItems(sum)
      } else {
        toast.error("product can't be removed now", {
          duration: 2000,
          position: "top-center"
        })
        setDisableFlag(false)
        setDisableUpdateBtn(false)
      }
    } catch (error) {
      console.log(error)
    }
  }
  // update
  async function updateCartProduct(id: string, count: string, sign: string) {
    setDisableUpdateBtn(true)
    setCurrentId(id)
    setupdateLoading(true)
    setDisableFlag(true)
    const res = await updateCartItem(id, count)
    console.log(res);
    if (res.status == "success") {
      toast.success("productn qtn success",
        {
          duration: 2000,
          position: "top-center"
        }
      )
      setProducts(res.data.products)
      setupdateLoading(false)
      setDisableUpdateBtn(false)
      setDisableFlag(false)
      getUserCartProducts()
      if (sign == "+") {
        setNumberOfItems(numberOfItems + 1)
      } else if (sign == "+") {
        setNumberOfItems(numberOfItems - 1)
      }
    } else {
      toast.error("productn qtn can't be updated", {
        duration: 2000,
        position: "top-center"
      })
      setupdateLoading(false)
      setDisableUpdateBtn(false)
      setDisableFlag(false)


    }

  }

  // clear
  async function removeUserCart() {
    const res = await removeCart()
    console.log(res);
    if (res.message == "success") {
      setProducts([])
    }
  }

  // useEffect
  useEffect(() => {
   function flag(){
     getUserCartProducts()
   }
   flag()
  }, [])

  // return
  return (
    <>
      {isLoading ? <h1 className='text-2xl text-orange-950 font bold text-center'>loading...</h1> : products.length > 0 ?
        <div className="w-3/4 mx-auto ">
          <Button onClick={() => removeUserCart()} className='bg-orange-950 hover:bg-orange-950 text-white block ms-auto my-3'>Clear Cart</Button>
          <h2 className='text-2xl text-orange-900 font-semibold text-center mb-2'>Total Price : {totalPrice} EGP</h2>
          <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default  border-orange-950">

            <table className="w-full text-sm text-left rtl:text-right text-body text-orange-950">
              <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-default-medium border-b border-default  border-orange-950">
                <tr>
                  <th scope="col" className="px-16 py-3">
                    <span className="px-6 py-3 font-medium">Image</span>
                  </th>
                  <th scope="col" className="px-6 py-3 font-medium">
                    Product
                  </th>
                  <th scope="col" className="px-6 py-3 font-medium">
                    Qty
                  </th>
                  <th scope="col" className="px-6 py-3 font-medium">
                    Price
                  </th>
                  <th scope="col" className="px-6 py-3 font-medium">
                    Action
                  </th>
                </tr>
              </thead>
              {/* body */}
              <tbody>
                {products.map((prod: ProductCartType) => {
                  return (<tr key={prod.product._id} className="bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium  border-orange-950">
                    <td className="p-4">
                      <Image width={100} height={100} src={prod.product.imageCover} className="w-16 md:w-24 max-w-full max-h-full" alt={prod.product.title} />
                    </td>
                    <td className="px-6 py-4 font-semibold text-heading">
                      {prod.product.title}
                    </td>
                    <td className="px-6 py-4">
                      <form className="max-w-xs mx-auto">
                        <label htmlFor="counter-input-1" className="sr-only">Choose quantity:</label>
                        <div className="relative flex items-center">
                          {/* buttin - */}
                          <button disabled={disableUpdateBtn} onClick={() => updateCartProduct(prod.product.id, `${prod.count - 1}`, "-")} type="button" id="decrement-button-1" data-input-counter-decrement="counter-input-1" className="disabled:bg-red-900 disabled:text-white flex items-center justify-center text-body bg-neutral-secondary-medium box-border border  border-orange-950 border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6">
                            <svg className="w-3 h-3 text-heading" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" /></svg>
                          </button>
                          {/* counter */}
                          {currentId == prod.product.id ? updateLoading ? <i className='fas fa-spinner fa-spin'></i> : <span className='mx-2'>{prod.count}</span> : <span className='mx-2'>{prod.count}</span>}

                          {/* button + */}
                          <button disabled={disableUpdateBtn} onClick={() => updateCartProduct(prod.product.id, `${prod.count + 1}`, "+")} type="button" id="increment-button-1" data-input-counter-increment="counter-input-1" className="disabled:bg-red-900 disabled:text-white flex items-center justify-center text-body bg-neutral-secondary-medium box-border border  border-orange-950 border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6">
                            <svg className="w-3 h-3 text-heading" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-7 7V5" /></svg>
                          </button>
                        </div>
                      </form>
                    </td>
                    <td className="px-6 py-4 font-semibold text-heading">
                      {prod.price * prod.count} EGP
                    </td>
                    <td className="px-6 py-4">
                      <button disabled={disableFlag} className="disabled:text-slate-800 font-medium text-red-600 hover:underline cursor-pointer" onClick={() => removeProductFromCart(prod.product.id)}>Remove</button>
                    </td>
                  </tr>)
                })}
              </tbody>
            </table>
          </div>

<div className="flex justify-center gap-3 text-center"> 
  {/* visa */}
          <Button className='bg-orange-950 text-white my-6 hover:bg-orange-950  cursor-pointer'>
            <Link href={`/checkout/${cartId}`}>Checkout <i className="fa-brands fa-cc-visa "></i></Link>
          </Button> 
          {/*cash */}
          <Button className='bg-orange-950 text-white my-6  hover:bg-orange-950 cursor-pointer'>
            <Link href={`/cash/${cartId}`}>cash <i className="fa-solid fa-coins"></i></Link>
          </Button>
        </div>
</div>
        
         : <h1 className='text-2xl text-red-500 font-bold text-center'>no products in your cart</h1>}


    </>
  )
}
