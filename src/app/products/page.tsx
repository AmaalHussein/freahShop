


import SingleProduct from '../_components/SingleProduct/SingleProduct'
import { getAllProducts } from '@/api/allProducts.api'
import { Product } from '@/types/product.type';

export default async function Products() {
  const data=await getAllProducts()
  return (
    <>
      <div className="container w-[80%] mx-auto">
        <div className="flex flex-wrap">
          {data.map((prod:Product) => {
            return <SingleProduct product={prod}  key={prod.id} />
   
          })}
        </div>
      </div>


    </>
  )
}
