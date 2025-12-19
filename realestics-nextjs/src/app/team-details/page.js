'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Breadcrumb from '@/components/layout/Breadcrumb';
import PropertyCard from '@/components/ui/PropertyCard';
import { teamMembers } from '@/data/content';
import { properties } from '@/data/properties';
import {
    PhoneIcon,
    EmailIcon,
    FacebookIcon,
    TwitterIcon,
    LinkedInIcon,
    InstagramIcon,
    StarIcon,
    LocationIcon
} from '@/components/ui/Icons';

export default function TeamDetailsPage() {
    const [isLoading, setIsLoading] = useState(true);

    // For demo, use first team member
    const member = teamMembers[0];
    const memberProperties = properties.slice(0, 3);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 300);
        return () => clearTimeout(timer);
    }, []);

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
                title="Team Details"
                currentPage={member.name}
                backgroundImage="/img/breadcrumb-bg.jpg"
            />

            <main>
                {/* Team Member Info */}
                <section className="section-spacing">
                    <div className="container-custom">
                        <div className="grid lg:grid-cols-3 gap-8">
                            {/* Sidebar - Agent Info */}
                            <div className="lg:col-span-1">
                                <div className="sticky top-24">
                                    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                                        <div className="aspect-square relative">
                                            <Image
                                                src={member.image}
                                                alt={member.name}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>

                                        <div className="p-6">
                                            <h2 className="text-2xl font-bold text-secondary mb-1">{member.name}</h2>
                                            <p className="text-primary font-medium mb-4">{member.role}</p>

                                            <div className="flex items-center gap-1 mb-4">
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <StarIcon
                                                        key={star}
                                                        className={`w-4 h-4 ${star <= 5 ? 'text-yellow-400' : 'text-gray-300'}`}
                                                    />
                                                ))}
                                                <span className="text-sm text-gray2 ml-2">(48 Reviews)</span>
                                            </div>

                                            <div className="space-y-3 mb-6">
                                                <a
                                                    href={`tel:${member.phone}`}
                                                    className="flex items-center gap-3 text-gray2 hover:text-primary transition-colors"
                                                >
                                                    <PhoneIcon className="w-5 h-5" />
                                                    <span>{member.phone}</span>
                                                </a>
                                                <a
                                                    href={`mailto:${member.email}`}
                                                    className="flex items-center gap-3 text-gray2 hover:text-primary transition-colors"
                                                >
                                                    <EmailIcon className="w-5 h-5" />
                                                    <span>{member.email}</span>
                                                </a>
                                                <div className="flex items-center gap-3 text-gray2">
                                                    <LocationIcon className="w-5 h-5" />
                                                    <span>New York, USA</span>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-3">
                                                {member.social?.map((s, index) => {
                                                    const icons = {
                                                        facebook: <FacebookIcon className="w-4 h-4" />,
                                                        twitter: <TwitterIcon className="w-4 h-4" />,
                                                        linkedin: <LinkedInIcon className="w-4 h-4" />,
                                                        instagram: <InstagramIcon className="w-4 h-4" />
                                                    };
                                                    return (
                                                        <a
                                                            key={index}
                                                            href={s.url}
                                                            className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray2 hover:bg-primary hover:text-white transition-all"
                                                        >
                                                            {icons[s.platform]}
                                                        </a>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Contact Form */}
                                    <div className="bg-gray-50 rounded-2xl p-6 mt-6">
                                        <h3 className="text-lg font-bold text-secondary mb-4">Send Message</h3>
                                        <form className="space-y-4">
                                            <input
                                                type="text"
                                                placeholder="Your Name"
                                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary"
                                            />
                                            <input
                                                type="email"
                                                placeholder="Your Email"
                                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary"
                                            />
                                            <textarea
                                                placeholder="Your Message"
                                                rows="4"
                                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary resize-none"
                                            />
                                            <button type="submit" className="btn-primary w-full">
                                                Send Message
                                            </button>
                                        </form>
                                    </div>
                                </div>
                            </div>

                            {/* Main Content */}
                            <div className="lg:col-span-2 space-y-8">
                                {/* About */}
                                <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
                                    <h3 className="text-xl font-bold text-secondary mb-4">About Me</h3>
                                    <p className="text-gray2 leading-relaxed mb-4">
                                        With over 10 years of experience in the real estate industry, I specialize in helping clients find their perfect properties. My approach combines deep market knowledge with a genuine passion for helping people achieve their real estate goals.
                                    </p>
                                    <p className="text-gray2 leading-relaxed">
                                        I believe in building long-term relationships with my clients based on trust, transparency, and exceptional service. Whether you're buying your first home, selling a property, or investing in real estate, I'm here to guide you through every step of the process.
                                    </p>
                                </div>

                                {/* Stats */}
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <div className="bg-primary/10 rounded-2xl p-6 text-center">
                                        <p className="text-3xl font-bold text-primary">150+</p>
                                        <p className="text-gray2 text-sm">Properties Sold</p>
                                    </div>
                                    <div className="bg-primary/10 rounded-2xl p-6 text-center">
                                        <p className="text-3xl font-bold text-primary">10+</p>
                                        <p className="text-gray2 text-sm">Years Experience</p>
                                    </div>
                                    <div className="bg-primary/10 rounded-2xl p-6 text-center">
                                        <p className="text-3xl font-bold text-primary">200+</p>
                                        <p className="text-gray2 text-sm">Happy Clients</p>
                                    </div>
                                    <div className="bg-primary/10 rounded-2xl p-6 text-center">
                                        <p className="text-3xl font-bold text-primary">5.0</p>
                                        <p className="text-gray2 text-sm">Client Rating</p>
                                    </div>
                                </div>

                                {/* Skills */}
                                <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
                                    <h3 className="text-xl font-bold text-secondary mb-6">Areas of Expertise</h3>
                                    <div className="space-y-4">
                                        {[
                                            { skill: 'Property Valuation', percent: 95 },
                                            { skill: 'Negotiation', percent: 90 },
                                            { skill: 'Market Analysis', percent: 85 },
                                            { skill: 'Customer Relations', percent: 98 }
                                        ].map((item, index) => (
                                            <div key={index}>
                                                <div className="flex justify-between mb-2">
                                                    <span className="text-secondary font-medium">{item.skill}</span>
                                                    <span className="text-primary font-medium">{item.percent}%</span>
                                                </div>
                                                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-primary rounded-full transition-all duration-1000"
                                                        style={{ width: `${item.percent}%` }}
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Properties Listed */}
                                <div>
                                    <h3 className="text-xl font-bold text-secondary mb-6">Properties Listed by {member.name.split(' ')[0]}</h3>
                                    <div className="grid sm:grid-cols-2 gap-6">
                                        {memberProperties.map((property) => (
                                            <PropertyCard key={property.id} property={property} />
                                        ))}
                                    </div>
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
