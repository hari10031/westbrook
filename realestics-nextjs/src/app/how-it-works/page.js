'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Breadcrumb from '@/components/layout/Breadcrumb';
import { CheckIcon } from '@/components/ui/Icons';

export default function HowItWorksPage() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 300);
        return () => clearTimeout(timer);
    }, []);

    const steps = [
        {
            number: '01',
            title: 'Consultation',
            description: 'We begin by understanding your vision, lifestyle, and requirements for your dream home. Our team will discuss your budget, preferred locations, architectural styles, and unique features you want in your custom home.',
            image: '/img/project-1.jpg'
        },
        {
            number: '02',
            title: 'Design',
            description: 'Our team creates detailed plans and 3D renderings to bring your vision to life. We work closely with you to refine every detail until the design perfectly matches your expectations.',
            image: '/img/project-2.jpg'
        },
        {
            number: '03',
            title: 'Construction',
            description: 'Expert craftsmen build your home with precision and attention to every detail. We use only the finest materials and maintain the highest standards throughout the construction process.',
            image: '/img/project-3.jpg'
        },
        {
            number: '04',
            title: 'Move In',
            description: 'We complete final inspections and hand you the keys to your beautiful new home. Our comprehensive warranty ensures your continued peace of mind.',
            image: '/img/project-4.jpg'
        }
    ];

    const benefits = [
        'Custom designs tailored to your lifestyle',
        'Premium quality materials and finishes',
        'Experienced architects and craftsmen',
        'Transparent pricing with no hidden fees',
        'Regular progress updates throughout',
        'Comprehensive 5-year warranty'
    ];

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
                title="Building Process"
                currentPage="How It Works"
                backgroundImage="/img/breadcrumb-bg.jpg"
            />

            <main>
                {/* Intro Section */}
                <section className="section-spacing">
                    <div className="container-custom">
                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                                Our Process
                            </span>
                            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
                                From Vision to Reality
                            </h2>
                            <p className="text-gray2">
                                Building your dream home is a journey, and we're with you every step of the way. Our proven 4-step process ensures a seamless experience from initial consultation to move-in day.
                            </p>
                        </div>

                        {/* Steps */}
                        <div className="space-y-20">
                            {steps.map((step, index) => (
                                <div
                                    key={index}
                                    className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
                                >
                                    <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                                        <div className="relative rounded-2xl overflow-hidden shadow-lg">
                                            <Image
                                                src={step.image}
                                                alt={step.title}
                                                width={600}
                                                height={400}
                                                className="w-full h-auto object-cover"
                                            />
                                            <div className="absolute top-6 left-6 w-16 h-16 bg-primary rounded-xl flex items-center justify-center">
                                                <span className="text-2xl font-bold text-white">{step.number}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                                        <span className="text-6xl font-bold text-primary/10">{step.number}</span>
                                        <h3 className="text-2xl md:text-3xl font-bold text-secondary mb-4 -mt-4">
                                            {step.title}
                                        </h3>
                                        <p className="text-gray2 text-lg leading-relaxed">
                                            {step.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Benefits Section */}
                <section className="section-spacing bg-gray-50">
                    <div className="container-custom">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                                    Why Choose Us
                                </span>
                                <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-6">
                                    Benefits of Building With Westbrook
                                </h2>
                                <p className="text-gray2 mb-8">
                                    With over 25 years of experience and 250+ homes built, we've perfected the art of creating exceptional custom homes. Here's what sets us apart.
                                </p>

                                <ul className="grid sm:grid-cols-2 gap-4">
                                    {benefits.map((benefit, index) => (
                                        <li key={index} className="flex items-start gap-3">
                                            <span className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                                <CheckIcon className="w-3 h-3 text-primary" />
                                            </span>
                                            <span className="text-gray2">{benefit}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="relative">
                                <div className="relative z-10 rounded-2xl overflow-hidden">
                                    <Image
                                        src="/img/why-choose-img-1.jpg"
                                        alt="Westbrook Craftsmanship"
                                        width={600}
                                        height={500}
                                        className="w-full h-auto object-cover"
                                    />
                                </div>
                                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/10 rounded-2xl -z-0 hidden lg:block" />
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="section-spacing bg-secondary">
                    <div className="container-custom">
                        <div className="text-center max-w-3xl mx-auto">
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                                Ready to Start Your Journey?
                            </h2>
                            <p className="text-white/70 mb-8">
                                Schedule a consultation with our team today and take the first step toward building your dream home.
                            </p>
                            <a href="/contact" className="btn-primary">
                                Schedule Consultation
                            </a>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
