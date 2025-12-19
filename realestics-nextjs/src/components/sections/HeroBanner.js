'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination, Thumbs } from 'swiper/modules';
import { PlayIcon, ChevronLeftIcon, ChevronRightIcon } from '@/components/ui/Icons';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const bannerSlides = [
    {
        id: 1,
        subtitle: 'your Luxury Residence',
        title: 'Crafting Luxury Custom Homes',
        description: 'Where exceptional craftsmanship meets timeless design. We build homes that reflect your vision and stand the test of time.',
        image: '/img/banner-img-1.jpeg',
        video: 'https://youtu.be/4jnzf1yj48M',
        address: { city: 'Luxury City, LC 12345', street: "123 Builder's Lane" }
    },
    // {
    //     id: 2,
    //     subtitle: 'your Luxury Residence',
    //     title: 'Top Notch Living Space For Life',
    //     description: 'Over 1 million+ homes for sale available on the website, we can match you with a house you will want to call home.',
    //     image: '/img/banner-img-1.png',
    //     video: 'https://youtu.be/4jnzf1yj48M',
    //     address: { city: 'Los Angeles, LA', street: '1901 Cutter Lane' }
    // },
    // {
    //     id: 3,
    //     subtitle: 'your Luxury Residence',
    //     title: 'Top Notch Living Space For Life',
    //     description: 'Over 1 million+ homes for sale available on the website, we can match you with a house you will want to call home.',
    //     image: '/img/banner-img-1.png',
    //     video: 'https://youtu.be/4jnzf1yj48M',
    //     address: { city: 'New York', street: '1901 Cutter Lane' }
    // },
];

export default function HeroBanner() {
    const [activeIndex, setActiveIndex] = useState(0);
    const swiperRef = useRef(null);

    return (
        <section className="relative min-h-screen bg-secondary overflow-hidden">
            {/* Background Shadow Title */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                <h2 className="text-[12vw] font-black text-white/5 whitespace-nowrap tracking-wider">
                    WESTBROOK
                </h2>
            </div>

            {/* Main Slider */}
            <Swiper
                modules={[Autoplay, Navigation, Pagination]}
                slidesPerView={1}
                loop={true}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                onSwiper={(swiper) => (swiperRef.current = swiper)}
                className="h-full"
            >
                {bannerSlides.map((slide, index) => (
                    <SwiperSlide key={slide.id}>
                        <div className="min-h-screen pt-24 lg:pt-32 pb-32 lg:pb-40 flex items-center">
                            <div className="container-custom w-full">
                                <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 items-center">
                                    {/* Text Content */}
                                    <div className="sm:col-span-8 lg:col-span-9 order-2 sm:order-1">
                                        <div className="animate-fade-in-up">
                                            <span className="text-primary text-sm lg:text-base font-semibold uppercase tracking-wider mb-3 block">
                                                {slide.subtitle}
                                            </span>
                                            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6">
                                                {slide.title}
                                            </h1>
                                            <p className="text-white/70 text-base lg:text-lg max-w-xl mb-8">
                                                {slide.description}
                                            </p>
                                            <Link href="/projects" className="btn-primary">
                                                View Our Work
                                            </Link>
                                        </div>
                                    </div>

                                    {/* Image */}
                                    <div className="sm:col-span-4 lg:col-span-3 order-1 sm:order-2">
                                        <div className="relative animate-fade-in-up">
                                            <div className="relative aspect-[3/4] max-w-[250px] mx-auto sm:max-w-none rounded-2xl overflow-hidden">
                                                <Image
                                                    src={slide.image}
                                                    alt="Banner Image"
                                                    fill
                                                    className="object-cover"
                                                    priority
                                                />

                                                {/* Video Button */}
                                                <a
                                                    href={slide.video}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors shadow-lg"
                                                >
                                                    <PlayIcon className="w-6 h-6 ml-1" />
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* Bottom Navigation */}
            <div className="absolute bottom-0 left-0 right-0 z-10">
                <div className="container-custom">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 border-t border-white/10">
                        {/* Address */}
                        <div className="text-center sm:text-left animate-fade-in-up">
                            <p className="text-white font-semibold text-lg">
                                {bannerSlides[activeIndex]?.address.city}
                            </p>
                            <p className="text-white/60 text-sm">
                                {bannerSlides[activeIndex]?.address.street}
                            </p>
                        </div>

                        {/* Pagination & Navigation */}
                        <div className="flex items-center gap-4 animate-fade-in-up">
                            {/* Custom Pagination */}
                            <div className="flex gap-2">
                                {bannerSlides.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => swiperRef.current?.slideToLoop(index)}
                                        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${activeIndex === index
                                            ? 'bg-primary text-white'
                                            : 'bg-white/20 text-white hover:bg-white/30'
                                            }`}
                                    >
                                        {String(index + 1).padStart(2, '0')}
                                    </button>
                                ))}
                            </div>

                            {/* Navigation Arrows */}
                            <div className="flex gap-2">
                                <button
                                    onClick={() => swiperRef.current?.slidePrev()}
                                    className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-white hover:bg-primary transition-colors"
                                >
                                    <ChevronLeftIcon className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={() => swiperRef.current?.slideNext()}
                                    className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-white hover:bg-primary transition-colors"
                                >
                                    <ChevronRightIcon className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
