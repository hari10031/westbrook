'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import { ChevronLeftIcon, ChevronRightIcon, CheckIcon } from '@/components/ui/Icons';
import { stats, facilities, buildingProcess } from '@/data/content';

import 'swiper/css';

const facilityImages = [
    '/img/project-1.jpg',
    '/img/project-2.jpg',
    '/img/project-3.jpg',
    '/img/project-4.jpg',
];

export default function FacilitiesSection() {
    const swiperRef = useRef(null);

    return (
        <section className="section-spacing bg-white">
            <div className="container-custom">
                {/* Building Process Section */}
                <div className="text-center mb-16">
                    <span className="section-subtitle">Our Building Process</span>
                    <h2 className="section-title mb-4">From Vision to Reality</h2>
                    <p className="text-gray2 max-w-2xl mx-auto">
                        We guide you through every step of building your dream home, ensuring a seamless and enjoyable experience.
                    </p>
                </div>

                {/* Process Steps */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
                    {buildingProcess.map((step, index) => (
                        <div key={step.step} className="relative group">
                            <div className="bg-gray-50 rounded-2xl p-6 h-full hover:bg-primary/5 transition-colors">
                                <div className="w-14 h-14 bg-primary text-white rounded-xl flex items-center justify-center text-xl font-bold mb-4">
                                    {step.step}
                                </div>
                                <h3 className="font-bold text-lg text-secondary mb-3">{step.title}</h3>
                                <p className="text-sm text-gray2">{step.description}</p>
                            </div>
                            {index < buildingProcess.length - 1 && (
                                <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-primary/20 -translate-x-1/2 z-0" />
                            )}
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
                    {/* Text Content */}
                    <div>
                        <span className="section-subtitle">Our Expertise</span>
                        <h2 className="section-title mb-4">Creating Beautiful Living Spaces</h2>
                        <p className="text-gray2 mb-8">
                            With over 25 years of experience and 250+ homes built, we bring unmatched expertise to every project. Our commitment to quality and client satisfaction sets us apart.
                        </p>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-4 mb-8">
                            {stats.map((stat, index) => (
                                <div key={index} className="text-center p-4 bg-gray-50 rounded-xl">
                                    <span className="block text-2xl lg:text-3xl font-bold text-primary mb-1">
                                        {stat.value}
                                    </span>
                                    <span className="text-xs lg:text-sm text-gray2">
                                        {stat.label}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* Facilities List */}
                        <ul className="space-y-3 mb-8">
                            {facilities.map((facility, index) => (
                                <li key={index} className="flex items-center gap-3">
                                    <CheckIcon className="w-5 h-5 text-primary flex-shrink-0" />
                                    <span className="text-gray2">{facility}</span>
                                </li>
                            ))}
                        </ul>

                        {/* Image Slider */}
                        <div className="relative">
                            <Swiper
                                modules={[Autoplay, Navigation]}
                                slidesPerView="auto"
                                spaceBetween={16}
                                loop={true}
                                autoplay={{ delay: 3000 }}
                                onSwiper={(swiper) => (swiperRef.current = swiper)}
                            >
                                {facilityImages.map((img, index) => (
                                    <SwiperSlide key={index} style={{ width: 'auto' }}>
                                        <div className="w-36 lg:w-44 aspect-square rounded-xl overflow-hidden">
                                            <Image
                                                src={img}
                                                alt={`Our Work ${index + 1}`}
                                                width={180}
                                                height={180}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>

                            {/* Slider Nav */}
                            <div className="absolute top-1/2 -translate-y-1/2 -left-3 -right-3 z-10 flex justify-between pointer-events-none">
                                <button
                                    onClick={() => swiperRef.current?.slidePrev()}
                                    className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-white hover:bg-primary transition-colors pointer-events-auto"
                                >
                                    <ChevronLeftIcon className="w-4 h-4" />
                                </button>
                                <button
                                    onClick={() => swiperRef.current?.slideNext()}
                                    className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-white hover:bg-primary transition-colors pointer-events-auto"
                                >
                                    <ChevronRightIcon className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Main Image */}
                    <div className="relative">
                        <div className="aspect-[4/5] rounded-3xl overflow-hidden">
                            <Image
                                src="/img/facility-img.jpg"
                                alt="Westbrook Homes Craftsmanship"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
