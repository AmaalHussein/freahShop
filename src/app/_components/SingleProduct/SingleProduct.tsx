

import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import Link from 'next/link'
import Image from 'next/image'
import { Product } from '@/types/product.type'
import AddBtn from '../AddBtn/AddBtn'
import AddBtnWishlist from '../AddBtnWishlist/AddBtnWishlist'


export default function SingleProduct({ product }:{product:Product}) {
    return (
        <>
            <div className="w-full md:w-1/2  lg:w-1/3 xl:w-1/4 2xl:w-1/5 ">
                <div className="p-2">
                    <Card className='p-2 bg-[#F9F8F6]'>
                        <AddBtnWishlist id={product.id}/>
                       <Link href={`/products/${product.id}`}>
                        <CardHeader>
                            
                            <CardTitle className='flex justify-center '><Image src={product.imageCover} width={100} height={100} alt="" /></CardTitle>
                            <CardDescription className='text-orange-900 font-semibold'>{product.category.name}</CardDescription>

                        </CardHeader>
                        <CardContent>
                            <p className='font-bold text-xl line-clamp-1'>{product.title}</p>
                        </CardContent>
                        <CardFooter>
                            <div className="flex justify-between w-full">
                                <span>{product.price}EGP</span>
                                <span><i className="fa-solid fa-star text-yellow-400"></i>{product.ratingsAverage}</span>

                            </div>
                        </CardFooter>
                       </Link>
                       <AddBtn id={product.id}/>
                       
                    </Card>
                </div>
            </div>
        </>
    )
}
