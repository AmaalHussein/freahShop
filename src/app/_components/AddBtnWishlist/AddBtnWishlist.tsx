"use client";
import  {addToWishlist}  from '@/wishlistAction/addToWishlist.action'

import { Button } from '@/components/ui/button'
import  { useContext } from 'react'
import { toast } from 'sonner'
import { WishlistContext } from '@/context/WishlistContext';

export default function AddBtnWishlist({id}:{id:string}) {
  const {numberOfItemsW, setNumberOfItemsW}= useContext(WishlistContext)!

    async function addProductToWishlist(id:string){
      const res =await  addToWishlist(id)
      console.log(res)
     try {
         if(res.status == "success"){
        toast.success(res.message,{
            duration:2000,
            position:"top-center"
        })
        setNumberOfItemsW(numberOfItemsW + 1)
      }else{
         toast.error("you can't add product to Wishlist now",{
            duration:2000,
            position:"top-center"
        })
      }
     } catch (error) {
        console.log(error);
     }

        
    }
  return (
    <>
      <Button onClick={() => addProductToWishlist(id)}className="cursor-pointer block ms-auto p-0 bg-transparent hover:bg-transparent shadow-none border-none">
  <i className="fa-solid fa-heart text-red-800 text-xl"></i>
</Button>

    </>
  )
}
