'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Breadcrumb from '@/components/layout/Breadcrumb';
import { CheckIcon, ArrowRightIcon } from '@/components/ui/Icons';

export default function ServiceDetailsPage() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 300);
        return () => clearTimeout(timer);
    }, []);

    const features = [
        'Professional property valuation and analysis',
        'Comprehensive market research and insights',
        'Expert negotiation on your behalf',
        'Legal documentation and paperwork assistance',
        'Post-sale support and guidance',
        'Virtual property tours available'
    ];

    const process = [
        {
            step: '01',
            title: 'Initial Consultation',
            description: 'We start by understanding your requirements, preferences, and budget to provide tailored solutions.'
        },
        {
            step: '02',
            title: 'Property Search & Matching',
            description: 'Our team searches and shortlists properties that match your criteria from our extensive database.'
        },
        {
            step: '03',
            title: 'Property Visits & Evaluation',
            description: 'We arrange property visits and provide detailed evaluation reports for your consideration.'
        },
        {
            step: '04',
            title: 'Negotiation & Closing',
            description: 'We handle negotiations and assist with all paperwork to ensure a smooth transaction.'
        }
    ];

    const relatedServices = [
        { title: 'Buy a Home', link: '/services' },
        { title: 'Rent a Home', link: '/services' },
        { title: 'Sell a Home', link: '/services' },
        { title: 'Property Management', link: '/services' }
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
                title="Service Details"
                currentPage="Buy a Home"
                backgroundImage="/img/breadcrumb-bg.jpg"
            />

            <main>
                <section className="section-spacing">
                    <div className="container-custom">
                        <div className="grid lg:grid-cols-3 gap-8">
                            {/* Main Content */}
                            <div className="lg:col-span-2 space-y-8">
                                {/* Featured Image */}
                                <div className="rounded-2xl overflow-hidden">
                                    <Image
                                        src="/img/service-details-1.jpg"
                                        alt="Service Details"
                                        width={800}
                                        height={500}
                                        className="w-full h-auto object-cover"
                                    />
                                </div>

                                {/* Service Description */}
                                <div>
                                    <h2 className="text-3xl font-bold text-secondary mb-4">Buy Your Dream Home</h2>
                                    <p className="text-gray2 mb-4 leading-relaxed">
                                        Finding the perfect home is one of the most important decisions you'll ever make. Our buy a home service is designed to make this journey smooth, stress-free, and successful. We work closely with you to understand your needs and find properties that match your lifestyle and budget.
                                    </p>
                                    <p className="text-gray2 leading-relaxed">
                                        With our extensive network and market expertise, we provide access to exclusive listings and off-market properties that you won't find anywhere else. Our experienced agents guide you through every step of the buying process, from initial search to closing the deal.
                                    </p>
                                </div>

                                {/* Features */}
                                <div className="bg-gray-50 rounded-2xl p-8">
                                    <h3 className="text-xl font-bold text-secondary mb-6">What's Included</h3>
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        {features.map((feature, index) => (
                                            <div key={index} className="flex items-start gap-3">
                                                <span className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                                    <CheckIcon className="w-3 h-3 text-primary" />
                                                </span>
                                                <span className="text-gray2">{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Process */}
                                <div>
                                    <h3 className="text-xl font-bold text-secondary mb-6">Our Process</h3>
                                    <div className="space-y-6">
                                        {process.map((item, index) => (
                                            <div key={index} className="flex gap-6 items-start">
                                                <div className="w-14 h-14 bg-primary text-white rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-lg">
                                                    {item.step}
                                                </div>
                                                <div>
                                                    <h4 className="font-semibold text-secondary mb-2">{item.title}</h4>
                                                    <p className="text-gray2 text-sm">{item.description}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Gallery */}
                                <div>
                                    <h3 className="text-xl font-bold text-secondary mb-6">Gallery</h3>
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                        {[1, 2, 3, 4, 5, 6].map((num) => (
                                            <div key={num} className="rounded-xl overflow-hidden aspect-square">
                                                <Image
                                                    src={`/img/project-${num}.jpg`}
                                                    alt={`Gallery ${num}`}
                                                    width={300}
                                                    height={300}
                                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                {/* Services List */}
                                <div className="bg-gray-50 rounded-2xl p-6">
                                    <h3 className="text-lg font-bold text-secondary mb-4">Our Services</h3>
                                    <ul className="space-y-3">
                                        {relatedServices.map((service, index) => (
                                            <li key={index}>
                                                <a
                                                    href={service.link}
                                                    className="flex items-center justify-between p-4 bg-white rounded-xl hover:shadow-md transition-shadow group"
                                                >
                                                    <span className="font-medium text-secondary group-hover:text-primary transition-colors">
                                                        {service.title}
                                                    </span>
                                                    <ArrowRightIcon className="w-4 h-4 text-gray2 group-hover:text-primary transition-colors" />
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Contact Card */}
                                <div className="bg-primary rounded-2xl p-6 text-white">
                                    <h3 className="text-lg font-bold mb-4">Need Help?</h3>
                                    <p className="text-white/80 mb-6">
                                        Have questions about our services? Get in touch with our team.
                                    </p>
                                    <div className="space-y-3">
                                        <a href="tel:+1234567890" className="flex items-center gap-3 text-white hover:text-white/80">
                                            <span>📞</span>
                                            <span>+1 234 567 890</span>
                                        </a>
                                        <a href="mailto:info@realestics.com" className="flex items-center gap-3 text-white hover:text-white/80">
                                            <span>✉️</span>
                                            <span>info@realestics.com</span>
                                        </a>
                                    </div>
                                    <a href="/contact" className="mt-6 inline-flex items-center gap-2 bg-white text-primary px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors w-full justify-center">
                                        Contact Us
                                    </a>
                                </div>

                                {/* Download Brochure */}
                                <div className="bg-secondary rounded-2xl p-6 text-white">
                                    <h3 className="text-lg font-bold mb-3">Download Brochure</h3>
                                    <p className="text-gray-300 text-sm mb-4">
                                        Get our complete service guide and portfolio.
                                    </p>
                                    <button className="w-full flex items-center justify-center gap-2 bg-white/10 border border-white/20 text-white px-6 py-3 rounded-xl font-medium hover:bg-white/20 transition-colors">
                                        <span>📄</span>
                                        Download PDF
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
