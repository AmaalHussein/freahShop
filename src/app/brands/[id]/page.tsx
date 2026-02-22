// لازم الصفحة تكون server component

import { getBrandDetails } from "@/api/brandDetails.api"
import SingleProduct from "@/app/_components/SingleProduct/SingleProduct"
import { Product } from "@/types/product.type"
import { getRelatedBrand } from "@/BrandCategoryAction/BrandCategory.action"



export default async function BrandDetails({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params
  const { id } = resolvedParams

  // جلب بيانات البراند
  const brandData = await getBrandDetails(id)
  if (!brandData) return <h1 className="text-center text-2xl mt-10">No Brand Details Found</h1>

  // جلب المنتجات المتعلقة بالبراند
  const relatedProducts = await getRelatedBrand(id)

  return (
    <div className="container w-[80%] mx-auto my-6 flex gap-6">
      
   

        {/* المنتجات المتعلقة بالبراند */}
 
        <div className="flex flex-wrap gap-4 flex justify-center">
          {relatedProducts.data && relatedProducts.data.length > 0 ? (
            relatedProducts.data.map((prod: Product) => (
              <SingleProduct product={prod} key={prod._id} />
            ))
          ) : (
            <h2 className="text-center text-xl w-full my-6 font-bold text-black text-center ">No Products Her Now <i className="fa-regular fa-face-frown"></i></h2>
          )}
        </div>
      </div>
 
  )
}
