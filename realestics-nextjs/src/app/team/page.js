'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Breadcrumb from '@/components/layout/Breadcrumb';
import TeamCard from '@/components/ui/TeamCard';
import { teamMembers } from '@/data/content';

export default function TeamPage() {
    const [isLoading, setIsLoading] = useState(true);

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
                title="Our Team"
                currentPage="Team"
                backgroundImage="/img/breadcrumb-bg.jpg"
            />

            <main>
                {/* Team Section */}
                <section className="section-spacing">
                    <div className="container-custom">
                        <div className="text-center mb-12">
                            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                                Meet Our Experts
                            </span>
                            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
                                Our Dedicated Team
                            </h2>
                            <p className="text-gray2 max-w-2xl mx-auto">
                                Our team of experienced professionals is committed to helping you find your dream property and achieve your real estate goals.
                            </p>
                        </div>

                        {/* Team Grid */}
                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {teamMembers.map((member) => (
                                <TeamCard key={member.id} member={member} />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Join Team CTA */}
                <section className="py-20 bg-primary">
                    <div className="container-custom">
                        <div className="text-center">
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                                Join Our Team
                            </h2>
                            <p className="text-white/80 max-w-2xl mx-auto mb-8">
                                We're always looking for talented individuals to join our growing team. If you're passionate about real estate and helping people find their dream homes, we'd love to hear from you.
                            </p>
                            <a href="/contact" className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors">
                                View Open Positions
                            </a>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
