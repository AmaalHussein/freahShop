

import SingleProduct from '@/app/_components/SingleProduct/SingleProduct'
import { Product } from '@/types/product.type'
import { getCategoryiesDetails } from '@/api/categoriesDetails.api'


export default async function ProductDetails({ params }: { params: Promise<{ id: string }> }) {
    const {id } = await params


    const data = await getCategoryiesDetails(id)
    if (!data) return <h1>no category details her</h1>
 
    
  const products = data || []
    return ( <>
         {/* الليها علاقه بالمنتج */}
         
                 {products.length > 0 ? (
                <>
                    
                    <div className="container w-[80%] mx-auto mt-12">
                        <div className="flex flex-wrap">
                            {products.map((prod: Product) => {
                                return <SingleProduct product={prod} key={prod._id} />
                            })}
                        </div>
                    </div>
                </>
            ) : (
                <h2 className='my-10 text-center text-orange-950 text-xl'>
                    No products in this category
                </h2>
            )}
       
              </>
    )
}
