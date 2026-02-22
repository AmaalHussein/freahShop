"use client";

import  { useContext, useEffect, useState } from "react";
import { getUserWishlist } from "@/wishlistAction/getUserWishlist.action";
import { reoveWishlistItem } from "@/wishlistAction/removeWishlist.action";
import { toast } from "sonner";
import AddBtn from "../_components/AddBtn/AddBtn";
import { ProductWishlist } from "@/types/wishlist.type";
import { WishlistContext } from "@/context/WishlistContext";
import Image from "next/image";

export default function Wishlist() {
  const [disableFlag, setDisableFlag] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [products, setProducts] = useState([]);
  const {  setNumberOfItemsW } = useContext(WishlistContext)!

  //getUserWishlistProducts
  async function getUserWishlistProducts() {
    const res = await getUserWishlist();
    console.log(res);
    if (res.status === "success") {
      setProducts(res.data);
      setIsLoading(false)
        setNumberOfItemsW(res.count); 
    } else {
      setIsLoading(false)
    }
  }

  // removeProductFromWishlist
  async function removeProductFromWishlist(id: string) {
    setDisableFlag(true)
    const res = await reoveWishlistItem(id)
    console.log(res)
    if (res.status == "success") {
      toast.success("product is removed successfully",
        {
          duration: 2000,
          position: "top-center"
        }
      )
      // setProducts(res.data.products)
      getUserWishlistProducts();
      setDisableFlag(false)
      setNumberOfItemsW(res.count);
    } else {
      toast.error("product can't be removed now", {
        duration: 2000,
        position: "top-center"
      })
      setDisableFlag(false)
    }
  }

  // useEffect
  useEffect(() => {
  function flag(){
      getUserWishlistProducts();
  }flag()
  }, []);

  // retuen
  return (<>
    {isLoading ? <h1 className=' fixed top-1/2 left-1/2 text-2xl  font-bold text-center'> 
    <i className='fas fa-spinner fa-spin'></i></h1> : products.length > 0 ? <div className="w-3/4 mx-auto">
      <div className=" my-5 relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default border-orange-950 text-orange-950">
        <table className="w-full text-sm text-left rtl:text-right text-body">
          <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-default-medium border-orange-950">
            <tr>
              <th scope="col" className="px-16 py-3">
                Image
              </th>
              <th scope="col" className="px-6 py-3">
                Product
              </th>

              <th scope="col" className="px-6 py-3">
                Price
              </th>
              <th scope="col" className="px-6 py-3">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {products?.map((prod:ProductWishlist ) => {
              return (
                <tr
                  key={prod.id}
                  className="bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium border-orange-950"
                >
                  <td className="p-4">
                    <Image width={100} height={100}
                      src={prod.imageCover}
                      className="w-16 md:w-24 max-w-full max-h-full"
                      alt={prod.title}
                    />
                  </td>
                  <td className="px-6 py-4 font-semibold text-heading">
                    {prod.title}
                  </td>

                  <td className="px-6 py-4 font-semibold text-heading">
                    {prod.price} EGP
                  </td>
                  <td className="px-6 py-4">
                     {/* add tot cart */}
                    <div
                      onClick={async () => {
                        if (disableFlag) return;

                        setDisableFlag(true);

                        setTimeout(async () => {
                          await removeProductFromWishlist(prod.id);
                          setDisableFlag(false);
                        }, 300);
                      }}
                      className={`inline-block ${disableFlag ? "opacity-50  pointer-events-none" : ""
                        }`}
                    >
                      <AddBtn id={prod.id} />
                    </div>
                    {/* remove */}
                    <button disabled={disableFlag} onClick={() => removeProductFromWishlist(prod.id)} className="cursor-pointer disabled:text-slate-800 font-medium text-red-600 hover:underline ms-3 mb-2">
                      Remove
                    </button>



                   

                   

                  </td>
                </tr>)
            })}
          </tbody>
        </table>
      </div>
    </div> : <h1 className='text-2xl text-orange-950 font-bold text-center fixed top-1/2 left-2/5'>no products in your wishlist</h1>}

  </>)
}
