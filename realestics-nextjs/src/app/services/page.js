'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Breadcrumb from '@/components/layout/Breadcrumb';
import { services } from '@/data/content';
import {
    HomeIcon,
    KeyIcon,
    BuildingIcon,
    ChartIcon,
    ArrowRightIcon
} from '@/components/ui/Icons';

export default function ServicesPage() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 300);
        return () => clearTimeout(timer);
    }, []);

    const iconMap = {
        HomeIcon: HomeIcon,
        KeyIcon: KeyIcon,
        BuildingIcon: BuildingIcon,
        ChartIcon: ChartIcon
    };

    if (isLoading) {
        return (
            <div className="fixed inset-0 z-[9999] bg-white flex items-center justify-center">
                <div className="loader" />
            </div>
        );
    }

    return (
        <>
            <Header />

            <Breadcrumb
                title="Our Services"
                currentPage="Services"
                backgroundImage="/img/breadcrumb-bg.jpg"
            />

            <main>
                {/* Services Intro */}
                <section className="section-spacing">
                    <div className="container-custom">
                        <div className="text-center max-w-3xl mx-auto mb-12">
                            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                                What We Offer
                            </span>
                            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
                                Comprehensive Home Building Services
                            </h2>
                            <p className="text-gray2">
                                From initial consultation to move-in day, we offer a full range of services to bring your dream home to life. Our expert team handles every detail with care and precision.
                            </p>
                        </div>

                        {/* Services Grid */}
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {services.map((service, index) => {
                                const IconComponent = iconMap[service.icon] || HomeIcon;
                                return (
                                    <div
                                        key={index}
                                        className="group bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-primary/20 transition-all duration-300"
                                    >
                                        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                            <IconComponent className="w-8 h-8" />
                                        </div>
                                        <h3 className="text-xl font-bold text-secondary mb-3">{service.title}</h3>
                                        <p className="text-gray2 mb-6">{service.description}</p>
                                        <a
                                            href="/service-details"
                                            className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
                                        >
                                            Learn More
                                            <ArrowRightIcon className="w-4 h-4" />
                                        </a>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* Why Choose Our Services */}
                <section className="section-spacing bg-gray-50">
                    <div className="container-custom">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div className="relative">
                                <div className="relative z-10 rounded-2xl overflow-hidden">
                                    <Image
                                        src="/img/why-choose-img-2.jpg"
                                        alt="Why Choose Us"
                                        width={600}
                                        height={500}
                                        className="w-full h-auto object-cover"
                                    />
                                </div>
                                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/10 rounded-2xl -z-0 hidden lg:block" />
                            </div>

                            <div>
                                <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                                    Why Choose Us
                                </span>
                                <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-6">
                                    Why Our Services Stand Out
                                </h2>
                                <p className="text-gray2 mb-8">
                                    With years of experience and a commitment to excellence, we provide real estate services that are tailored to your unique needs. Here's what makes us different:
                                </p>

                                <div className="space-y-6">
                                    <div className="flex gap-4">
                                        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                                            <span className="text-primary font-bold">01</span>
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-secondary mb-1">Expert Guidance</h4>
                                            <p className="text-gray2 text-sm">Our experienced agents provide personalized guidance throughout your real estate journey.</p>
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                                            <span className="text-primary font-bold">02</span>
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-secondary mb-1">Market Knowledge</h4>
                                            <p className="text-gray2 text-sm">We have deep knowledge of local markets to help you make informed decisions.</p>
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                                            <span className="text-primary font-bold">03</span>
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-secondary mb-1">Transparent Process</h4>
                                            <p className="text-gray2 text-sm">We believe in complete transparency in all our dealings and communications.</p>
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                                            <span className="text-primary font-bold">04</span>
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-secondary mb-1">Customer Support</h4>
                                            <p className="text-gray2 text-sm">24/7 support to address your queries and concerns at any time.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20 bg-primary">
                    <div className="container-custom text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            Ready to Get Started?
                        </h2>
                        <p className="text-white/80 max-w-2xl mx-auto mb-8">
                            Contact us today to learn more about our services and how we can help you achieve your real estate goals.
                        </p>
                        <a href="/contact" className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors">
                            Contact Us Today
                            <ArrowRightIcon className="w-5 h-5" />
                        </a>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
