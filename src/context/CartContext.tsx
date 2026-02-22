"use client";

import { getUserCart } from "@/CartActions/getUserCart.action";
import { createContext, useEffect, useState, ReactNode } from "react";

/* =======================
   Types
======================= */



// شكل الـ Context
interface CartContextType {
  numberOfItems: number;
  setNumberOfItems: React.Dispatch<React.SetStateAction<number>>;
}

// شكل الـ props بتاعة الـ Provider
interface CartProviderProps {
  children: ReactNode;
}

/* =======================
   Context
======================= */

export const CartContext = createContext<CartContextType | null>(null);

export function CartContextProvider({ children }: CartProviderProps) {
  const [numberOfItems, setNumberOfItems] = useState<number>(0);

  async function getLoggedUserCart() {
   
      const res = await getUserCart();

      if (res.status === "success") {
        // let sum = 0;

        // res.data.products.forEach((product) => {
        //   sum += product.count;
        // });
        const sum =res.data.products.reduce((acc:number,product:{count:number})=>acc+product.count,0);

        setNumberOfItems(sum);
      }
    console.log(res)
  }

  useEffect(() => {
   function flag(){
     getLoggedUserCart();
   } flag()
  }, []);

  return (
    <CartContext.Provider value={{ numberOfItems, setNumberOfItems }}>
      {children}
    </CartContext.Provider>
  );
}
