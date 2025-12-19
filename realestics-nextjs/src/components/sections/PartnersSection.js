'use client';

import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { partners } from '@/data/content';

import 'swiper/css';

export default function PartnersSection() {
    return (
        <section className="py-10 lg:py-16 bg-white">
            <div className="container-custom">
                <p className="text-center text-gray2 font-medium mb-8">
                    Trusted by The World's Best
                </p>

                <Swiper
                    modules={[Autoplay]}
                    slidesPerView={2}
                    spaceBetween={30}
                    loop={true}
                    autoplay={{ delay: 2000, disableOnInteraction: false }}
                    breakpoints={{
                        480: { slidesPerView: 3 },
                        768: { slidesPerView: 4 },
                        992: { slidesPerView: 5 },
                        1200: { slidesPerView: 6, spaceBetween: 60 },
                    }}
                    className="items-center"
                >
                    {[...partners, ...partners].map((partner, index) => (
                        <SwiperSlide key={`${partner.id}-${index}`} className="!flex items-center justify-center">
                            <div className="h-12 lg:h-16 opacity-50 hover:opacity-100 transition-opacity">
                                <Image
                                    src={partner.logo}
                                    alt={partner.name}
                                    width={150}
                                    height={60}
                                    className="h-full w-auto object-contain"
                                />
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
}
