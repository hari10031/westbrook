'use client';

import { useEffect, useState } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroBanner from '@/components/sections/HeroBanner';
import CitiesSection from '@/components/sections/CitiesSection';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import PropertySearch from '@/components/sections/PropertySearch';
import FeaturedProperties from '@/components/sections/FeaturedProperties';
import FacilitiesSection from '@/components/sections/FacilitiesSection';
import PropertiesSection from '@/components/sections/PropertiesSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import BlogSection from '@/components/sections/BlogSection';
import PartnersSection from '@/components/sections/PartnersSection';
import AppAdSection from '@/components/sections/AppAdSection';

export default function HomePage() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 500);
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
            <Header isHome={true} />

            <main>
                <HeroBanner />
                <CitiesSection />
                <WhyChooseUs />
                <PropertySearch />
                <FeaturedProperties />
                <FacilitiesSection />
                <PropertiesSection />
                <TestimonialsSection />
                <BlogSection />
                <PartnersSection />
                <AppAdSection />
            </main>

            <Footer />
        </>
    );
}
