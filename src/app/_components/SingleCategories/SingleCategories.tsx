import React from 'react'

import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import Link from 'next/link'
import Image from 'next/image'
import { Categories } from '@/types/categories.type'



export default function SingleCategories({ product }: { product: Categories }) {
    return (
        <>
            <div className="w-full md:w-1/2  lg:w-1/3 xl:w-1/4 2xl:w-1/5 text-center">
                <div className="p-2">
                    <Card className='p-2'>
                        <Link href={`/categories/${product._id}`}>
                            <CardHeader className="flex justify-center items-center h-30 overflow-hidden">
                                <CardTitle><Image src={product.image} width={100} height={100} alt="" /></CardTitle>


                            </CardHeader>
                            <CardContent>
                                <p className='font-bold text-xl line-clamp-1 text-orange-950'>{product.name}</p>
                            </CardContent>
                            <CardFooter>

                            </CardFooter>
                        </Link>

                    </Card>
                </div>
            </div>
        </>
    )
}
