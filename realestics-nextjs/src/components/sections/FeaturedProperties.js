'use client';

import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import PropertyCard from '@/components/ui/PropertyCard';
import { featuredProperties } from '@/data/properties';
import { ChevronLeftIcon, ChevronRightIcon, StarIcon } from '@/components/ui/Icons';

import 'swiper/css';
import 'swiper/css/navigation';

export default function FeaturedProperties() {
    const swiperRef = useRef(null);

    return (
        <section className="section-spacing overflow-hidden">
            {/* Marquee Title */}
            <div className="mb-8 lg:mb-12 overflow-hidden">
                <div className="flex animate-marquee whitespace-nowrap">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="flex items-center gap-4 mx-4">
                            <StarIcon className="w-8 h-8 text-primary" />
                            <span className="text-3xl lg:text-4xl font-bold text-secondary">
                                Featured Homes
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Properties Slider */}
            <div className="relative container-custom">
                <Swiper
                    modules={[Autoplay, Navigation]}
                    slidesPerView={1}
                    spaceBetween={20}
                    loop={true}
                    autoplay={{ delay: 4000, disableOnInteraction: false }}
                    onSwiper={(swiper) => (swiperRef.current = swiper)}
                    breakpoints={{
                        480: { slidesPerView: 2 },
                        992: { slidesPerView: 3 },
                        1400: { slidesPerView: 4 },
                    }}
                    className="!pb-4"
                >
                    {featuredProperties.map((property) => (
                        <SwiperSlide key={property.id}>
                            <PropertyCard
                                property={property}
                                variant="featured"
                                index={property.index}
                            />
                        </SwiperSlide>
                    ))}
                </Swiper>

                {/* Navigation */}
                <div className="flex justify-center gap-3 mt-8">
                    <button
                        onClick={() => swiperRef.current?.slidePrev()}
                        className="w-14 h-14 bg-secondary rounded-full flex items-center justify-center text-white hover:bg-primary transition-colors"
                    >
                        <ChevronLeftIcon className="w-5 h-5" />
                    </button>
                    <button
                        onClick={() => swiperRef.current?.slideNext()}
                        className="w-14 h-14 bg-secondary rounded-full flex items-center justify-center text-white hover:bg-primary transition-colors"
                    >
                        <ChevronRightIcon className="w-5 h-5" />
                    </button>
                </div>
            </div>

            <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
        </section>
    );
}
