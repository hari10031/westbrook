'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Breadcrumb from '@/components/layout/Breadcrumb';
import { stats } from '@/data/content';
import { CheckIcon, StarIcon, UserGroupIcon, AwardIcon, BuildingIcon } from '@/components/ui/Icons';

export default function AboutPage() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 300);
        return () => clearTimeout(timer);
    }, []);

    const values = [
        {
            icon: <AwardIcon className="w-8 h-8" />,
            title: 'Excellence',
            description: 'We strive for excellence in every home we build, using only the finest materials and craftsmen.'
        },
        {
            icon: <UserGroupIcon className="w-8 h-8" />,
            title: 'Integrity',
            description: 'We build relationships based on trust, transparency, and honest communication.'
        },
        {
            icon: <BuildingIcon className="w-8 h-8" />,
            title: 'Innovation',
            description: 'We embrace innovative design and construction techniques to create exceptional homes.'
        }
    ];

    const achievements = [
        'Over 25 years of custom home building experience',
        'Successfully built 250+ luxury custom homes',
        'Award-winning design and construction team',
        'Industry-leading 98% client satisfaction rate',
        'Comprehensive 5-year warranty on all builds'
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
                title="About Us"
                currentPage="About"
                backgroundImage="/img/breadcrumb-bg.jpg"
            />

            <main>
                {/* About Section */}
                <section className="section-spacing">
                    <div className="container-custom">
                        <div className="grid lg:grid-cols-2 gap-10 xl:gap-16 items-center">
                            {/* Image Side */}
                            <div className="relative">
                                <div className="relative z-10 rounded-2xl overflow-hidden">
                                    <Image
                                        src="/img/about-img.jpg"
                                        alt="About Realestics"
                                        width={600}
                                        height={500}
                                        className="w-full h-auto object-cover"
                                    />
                                </div>
                                {/* Decorative Element */}
                                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/10 rounded-2xl -z-0 hidden lg:block" />
                                <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/20 rounded-full -z-0 hidden lg:block" />

                                {/* Experience Badge */}
                                <div className="absolute bottom-6 left-6 bg-white rounded-xl shadow-lg p-4 z-20">
                                    <div className="flex items-center gap-3">
                                        <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center">
                                            <span className="text-2xl font-bold text-primary">25+</span>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-secondary">Years of</p>
                                            <p className="text-gray2">Excellence</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Content Side */}
                            <div>
                                <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                                    About Westbrook Homes
                                </span>
                                <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
                                    Building Dreams{' '}
                                    <span className="text-primary">Into Reality</span>
                                </h2>
                                <p className="text-gray2 mb-6">
                                    At Westbrook Homes, we believe that every family deserves a home that reflects their unique vision and lifestyle. For over 25 years, we've been crafting luxury custom homes that stand the test of time.
                                </p>
                                <p className="text-gray2 mb-8">
                                    Our team of experienced architects, designers, and craftsmen work closely with each client to create homes that are not just beautiful, but perfectly tailored to how they live.
                                </p>

                                {/* Achievement List */}
                                <ul className="space-y-3 mb-8">
                                    {achievements.map((item, index) => (
                                        <li key={index} className="flex items-start gap-3">
                                            <span className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                                <CheckIcon className="w-3 h-3 text-primary" />
                                            </span>
                                            <span className="text-gray2">{item}</span>
                                        </li>
                                    ))}
                                </ul>

                                <a href="/contact" className="btn-primary">
                                    Contact Us
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Stats Section */}
                <section className="py-16 bg-gray-50">
                    <div className="container-custom">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                            {stats.map((stat, index) => (
                                <div key={index} className="text-center">
                                    <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                                        {stat.value}
                                    </div>
                                    <p className="text-gray2 font-medium">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Our Values Section */}
                <section className="section-spacing">
                    <div className="container-custom">
                        <div className="text-center mb-12">
                            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                                Our Values
                            </span>
                            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
                                What Drives Us
                            </h2>
                            <p className="text-gray2 max-w-2xl mx-auto">
                                Our core values define who we are and how we conduct our business every day.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {values.map((value, index) => (
                                <div
                                    key={index}
                                    className="text-center p-8 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-primary/20 transition-all duration-300"
                                >
                                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                                        {value.icon}
                                    </div>
                                    <h3 className="text-xl font-semibold text-secondary mb-3">{value.title}</h3>
                                    <p className="text-gray2">{value.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Mission Vision Section */}
                <section className="section-spacing bg-secondary text-white">
                    <div className="container-custom">
                        <div className="grid lg:grid-cols-2 gap-12">
                            {/* Mission */}
                            <div>
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                                        <StarIcon className="w-6 h-6 text-primary" />
                                    </div>
                                    <h3 className="text-2xl font-bold">Our Mission</h3>
                                </div>
                                <p className="text-gray-300 leading-relaxed">
                                    To provide exceptional real estate services that exceed our clients' expectations. We are committed to helping individuals and families find their dream homes while delivering outstanding value and support throughout the entire process.
                                </p>
                            </div>

                            {/* Vision */}
                            <div>
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                                        <BuildingIcon className="w-6 h-6 text-primary" />
                                    </div>
                                    <h3 className="text-2xl font-bold">Our Vision</h3>
                                </div>
                                <p className="text-gray-300 leading-relaxed">
                                    To be the leading real estate platform globally, known for innovation, trust, and customer-centric approach. We envision a future where finding and managing properties is seamless, transparent, and accessible to everyone.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Team Preview Section */}
                <section className="section-spacing">
                    <div className="container-custom">
                        <div className="text-center mb-12">
                            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                                Our Team
                            </span>
                            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
                                Meet Our Expert Team
                            </h2>
                            <p className="text-gray2 max-w-2xl mx-auto">
                                Our dedicated team of professionals is committed to providing you with the best real estate experience.
                            </p>
                        </div>

                        <div className="text-center">
                            <a href="/team" className="btn-primary">
                                View All Team Members
                            </a>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
