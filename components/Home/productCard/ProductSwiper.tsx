import { useEffect, useRef } from "react";
import { Autoplay } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";

const ProductSwiper = ({ images }: any) => {
    const swiperRef = useRef<any>(null);

    useEffect(() => {
        swiperRef.current?.swiper?.autoplay.stop();
    }, [swiperRef]);

    return (
        <div
            className="relative w-full"
            onMouseEnter={() => {
                swiperRef.current?.swiper?.autoplay.start();
            }}
            onMouseLeave={() => {
                swiperRef.current?.swiper?.autoplay.stop();
                swiperRef.current?.swiper?.slideTo(0);
            }}
        >
            <Swiper
                ref={swiperRef}
                centeredSlides={true}
                autoplay={{ delay: 100, stopOnLastSlide: false }}
                speed={500}
                modules={[Autoplay]}
            >
                {images.map((img: any, i: number) => (
                    <SwiperSlide key={i}>
                        <div className="z-10 flex h-[240px] w-full items-center justify-center rounded bg-white sm:h-[300px]">
                            <img
                                src={img?.url || "https://picsum.photos/400/400?random=99"}
                                className="h-full w-full rounded object-contain"
                                alt="imgswiper"
                            />
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default ProductSwiper;
