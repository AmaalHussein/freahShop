"use client"
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Autoplay } from 'swiper/modules';
import { Category } from '@/types/category.type';
import Image from 'next/image';
export default function CategoriesSwipper({ categories }:{categories:Category[]}) {
    return (
        <>
            <div className="container w-[80%] mx-auto">
                <Swiper
                    spaceBetween={0}
                    slidesPerView={7}
                    onSlideChange={() => console.log('slide change')}
                    onSwiper={(swiper) => console.log(swiper)}
                    modules={[Autoplay]}
                    autoplay={{ delay: 1000 }}
                    breakpoints={{
                        440: {
                            slidesPerView: 2
                        },
                        768: {
                            slidesPerView: 4
                        },
                        1024: {
                            slidesPerView: 7
                        }
                    }}
                >
                    {categories.map((categ:Category) => {
                        return <SwiperSlide key={categ._id}>
                            <Image width={100} height={100} src={categ.image} className='w-full h-[150px] object-cover' alt="" />
                            <p>{categ.name}</p>
                        </SwiperSlide>

                    })}




                </Swiper>
            </div>
        </>
    )
}
