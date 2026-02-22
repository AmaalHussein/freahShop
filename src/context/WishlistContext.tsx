"use client";
import { getUserWishlist } from "@/wishlistAction/getUserWishlist.action";
import {
  createContext,
  useEffect,
  useState,
  ReactNode,
  Dispatch,
  SetStateAction,
  useContext,
} from "react";

/* =======================
   1️⃣ Context Type
======================= */

type WishlistContextType = {
  numberOfItemsW: number;
  setNumberOfItemsW: Dispatch<SetStateAction<number>>;
};

/* =======================
   2️⃣ Create Context
======================= */

export const WishlistContext = createContext<WishlistContextType | null>(null);

/* =======================
   3️⃣ Provider Props Type
======================= */

type WishlistProviderProps = {
  children: ReactNode;
};

/* =======================
   4️⃣ Provider Component
======================= */

export function WishlistContextProvider({
  children,
}: WishlistProviderProps) {
  const [numberOfItemsW, setNumberOfItemsW] = useState<number>(0);

  async function getLoggedUserWishlist() {
    const res = await getUserWishlist();

    if (res.status === "success") {
      setNumberOfItemsW(res.count);
    }

    console.log(res);
  }

  useEffect(() => {
  function flag(){
      getLoggedUserWishlist();
  }flag()
  }, []);

  return (
    <WishlistContext.Provider value={{ numberOfItemsW, setNumberOfItemsW }}>
      {children}
    </WishlistContext.Provider>
  );
}

/* =======================
   5️⃣ Custom Hook (اختياري)
======================= */

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error(
      "useWishlist must be used within WishlistContextProvider"
    );
  }
  return context;
}
