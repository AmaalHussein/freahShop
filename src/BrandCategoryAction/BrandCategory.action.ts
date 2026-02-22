"use server";
export async function getRelatedBrand(categId:string){
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products?brand=${categId}`)
    const payload =await res.json()
    return payload
}