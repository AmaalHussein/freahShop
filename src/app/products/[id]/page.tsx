import { getProductDetails } from '@/api/productDetails.api'
import AddBtn from '@/app/_components/AddBtn/AddBtn'
import AddBtnWishlist from '@/app/_components/AddBtnWishlist/AddBtnWishlist'
import SingleProduct from '@/app/_components/SingleProduct/SingleProduct'
import { getRelatedProducts } from '@/ProductCategoryAction/ProductCategory.action'
import { Product } from '@/types/product.type'
import Image from 'next/image'


export default async function ProductDetails({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const data = await getProductDetails(id)
    if (!data) return <h1>no product details her</h1>
    const res = await getRelatedProducts(data.category._id)


    return (
        <>
            <div className="container flex w-[80%] mx-auto my-6 gap-2">
                <div className="w-1/4">
                    <div className='p-2 '>
                        <Image width={100} height={100} src={data.imageCover} className="w-full" alt="" />
                    </div>
                </div>
                <div className="w-3/4 mt-5">
                    <div className="p-2">
                        <h2 className='text-3xl font-bold'>{data.title}</h2>
                        <p className='text-orange-800 mt-2'>{data.description}</p>
                        <h3 className='text-2xl text-orange-950 my-2'>{data.category.name}</h3>
                        <div className="flex justify-between w-full my-2">
                            <span className='font-semibold my-2'>{data.price}EGP</span>
                            <span className='font-semibold'><i className="fa-solid fa-star text-yellow-400"></i>{data.ratingsAverage}</span>
                        </div>
                        <div className="flex">
                            <div className="cart w-3/4"> <AddBtn id={id} /></div>
                            <div className="whishlist w-1/4"><AddBtnWishlist id={data.id} /></div>
                        </div>
                     
                         
                    </div>


                </div>


            </div>

            {/* الليها علاقه بالمنتج */}
            <h2 className='my-7 font-semibold text-2xl text-orange-950 text-center mt-3'>Related Product</h2>
            <div className="container w-[80%] mx-auto mt-12">
                <div className="flex flex-wrap">
                    {res.data?.map((prod: Product) => {
                        return <SingleProduct product={prod} key={prod.id} />
                    })}
                </div>

            </div>
        </>
    )
}
