"use client";
import { CartContext } from '@/context/CartContext';
import { WishlistContext } from '@/context/WishlistContext';
import { signOut, useSession } from 'next-auth/react'
import Link from 'next/link'
import { useContext, useState } from 'react'

export default function Navbar() {
  const { numberOfItems } = useContext(CartContext)!
  const { numberOfItemsW } = useContext(WishlistContext)!
  const [open, setOpen] = useState(false);

  const { data: session } = useSession()

  function logOut() {
    signOut({
      callbackUrl: "/login"
    })
  }


  return (
    <div className='text-white'>
      <nav className='bg-orange-950  fixed start-0 end-0 top-0 z-50'>
        <div className="top  text-center my-3 text-white">
          <Link href="/" className='text-lg lg:text-2xl '><i className="fa-solid fa-cart-arrow-down"></i> Freash Shop</Link>
        </div>
        <div className="container w-full lg:w-[80%] mx-auto p-2 flex flex-col lg:flex-row justify-between items-center">
          {/* right */}
          <div className="right">
            <ul className="flex gap-2 items-center ">
              {!session ? (
                <>
                  <li><Link href="/login"className='me-2'>login</Link></li>
                  <li><Link href="/register">register</Link></li>
                 

                </>
              ) : (
                <li className="">
                  <i className="fa-solid fa-circle-user text-3xl cursor-pointer" onClick={() => setOpen(!open)}></i>

                  {/* Dropdown */}
                  {open && (
                    <div className="absolute  mt-2 w-40 bg-white shadow-lg rounded-lg p-3 z-50 text-red-600">
                      <button onClick={logOut} className="w-full text-left text-red-600 hover:bg-gray-100 p-1 rounded" >
                        Sign Out
                      </button>
                      {session && <li><Link href="/change" className=''>change password   </Link></li>}
                      {session && <li><Link href="/allorders" className=''>allorders   </Link></li>}
                    </div>
                  )}
                </li>

              )}{session && <li>Hello  {session?.user.name}</li>}
            </ul>
          </div>


          {/* left */}

          <div className="middle">
            <ul className='flex gap-2 lg:gap-6 items-center '>
              {/* <li className='tet-lg lg:text-2xl'></li> */}
              <li><Link href="/">Home</Link></li>
              <li><Link href="/products">Products</Link></li>
              <li><Link href="/categories">Categories</Link></li>
              <li><Link href="/brands">Brands</Link></li>


            </ul>
          </div>

          {/* left */}
          <ul className="flex gap-2 items-center ">
           {!session ? (
                <>
              
                  <li><i className="fa-brands fa-facebook"></i></li>
                  <li><i className="fa-brands fa-twitter"></i></li>
                  <li><i className="fa-brands fa-instagram"></i></li>
                  <li><i className="fa-brands fa-youtube"></i></li>
                  <li><i className="fa-brands fa-linkedin"></i></li>

                </>
              ) : (
          <div className="left mt-5 lg:mt-1">
            <ul className='flex gap-2 lg:gap-4 items-center'>
              {session && <li><Link href="/cart" className='relative text-orange-50'><i className="fa-solid fa-cart-shopping text-2xl"></i>
                {numberOfItems > 0 && <span className='absolute top-[-14px] flex justify-center items-center end-[-10px] bg-white text-black rounded-lg size-5 '>{numberOfItems} </span>}
              </Link></li>}

              {session && <li><Link href="/wishlist" className='relative text-red-800 '><i className="fa-solid fa-heart text-2xl"></i>{numberOfItemsW > 0 && <span className='absolute top-[-14px] flex justify-center items-center end-[-10px] bg-white text-black rounded-lg size-5 '>{numberOfItemsW} </span>}</Link></li>}
            </ul>

          </div>)}</ul>
        </div>
      </nav>
    </div>
  )
}
