"use server";

export async function getProductsByCategory(categId: string) {
  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/products?category[in]=${categId}`,
    { cache: "no-store" }
  );

  const payload = await res.json();
  return payload;
}
