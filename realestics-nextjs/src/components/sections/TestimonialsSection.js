'use client';

import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import TestimonialCard from '@/components/ui/TestimonialCard';
import { testimonials } from '@/data/content';

import 'swiper/css';
import 'swiper/css/pagination';

export default function TestimonialsSection() {
    return (
        <section className="section-spacing bg-white overflow-hidden">
            <div className="container-custom">
                {/* Section Heading */}
                <div className="text-center mb-8 lg:mb-12">
                    <span className="section-subtitle">Client Stories</span>
                    <h2 className="section-title">What Our Homeowners Say</h2>
                    <p className="text-gray2 mt-4 max-w-2xl mx-auto">
                        Hear from families who turned their dream homes into reality with Westbrook.
                    </p>
                </div>

                {/* Testimonials Slider */}
                <Swiper
                    modules={[Autoplay, Pagination]}
                    slidesPerView={1}
                    spaceBetween={20}
                    loop={true}
                    autoplay={{ delay: 4000, disableOnInteraction: false }}
                    pagination={{
                        clickable: true,
                        el: '.testimonial-pagination',
                    }}
                    breakpoints={{
                        768: { slidesPerView: 2 },
                        992: { slidesPerView: 3 },
                    }}
                >
                    {[...testimonials, ...testimonials].map((testimonial, index) => (
                        <SwiperSlide key={`${testimonial.id}-${index}`}>
                            <TestimonialCard testimonial={testimonial} />
                        </SwiperSlide>
                    ))}
                </Swiper>

                {/* Pagination */}
                <div className="testimonial-pagination flex justify-center gap-2 mt-8" />
            </div>
        </section>
    );
}
