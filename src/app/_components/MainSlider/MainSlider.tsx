"use client"
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import img1 from "../../../../public/images/food.jpg"
import img2 from "../../../../public/images/shop2.jpg"
import img3 from "../../../../public/images/head.jpg"
import img4 from "../../../../public/images/ele.jpg"
import img5 from "../../../../public/images/bag.jpg"
import Image from "next/image"
import { Autoplay } from 'swiper/modules';

export default function MainSlidr() {
  return (
    <>
      <div className="container mx-auto w-[80%] flex my-6">
        <div className="w-3/4">
          {/**/}
          <Swiper
            spaceBetween={0}
            slidesPerView={1}
            onSlideChange={() => console.log('slide change')}
            onSwiper={(swiper) => console.log(swiper)}
            modules={[Autoplay]}
            autoplay={{ delay: 700 }}
          >
            <SwiperSlide> <Image priority className='w-full h-[400px] object-center' src={img1} alt="" /> </SwiperSlide>
            <SwiperSlide> <Image priority className='w-full h-[400px] object-center' src={img4} alt="" /> </SwiperSlide>
            <SwiperSlide> <Image priority className='w-full h-[400px] object-center' src={img2} alt="" /> </SwiperSlide>



          </Swiper>
        </div>
        <div className="w-1/4">
          <Image priority className='w-full h-[200px] object-center' src={img5} alt="" />
          <Image priority className='w-full h-[200px] object-center' src={img3} alt="" />
        </div>
      </div>
    </>
  )
}
