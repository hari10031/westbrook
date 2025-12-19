'use client';

import { useState } from 'react';
import Link from 'next/link';
import PropertyCard from '@/components/ui/PropertyCard';
import { properties } from '@/data/properties';
import { HomeIcon, StarIcon, HouseIcon } from '@/components/ui/Icons';

const tabs = [
    { id: 'all', label: 'All Homes', icon: HouseIcon },
    { id: 'featured', label: 'Featured', icon: StarIcon },
    { id: 'luxury', label: 'Luxury', icon: HomeIcon },
];

export default function PropertiesSection() {
    const [activeTab, setActiveTab] = useState('all');

    const filteredProperties = properties.filter((p) => {
        if (activeTab === 'all') return true;
        if (activeTab === 'featured') return p.tag === 'Featured' || p.tag === 'New';
        if (activeTab === 'luxury') return p.price >= 1200000;
        return true;
    });

    return (
        <section className="section-spacing bg-gray-50">
            <div className="container-custom">
                {/* Section Heading */}
                <div className="text-center mb-8 lg:mb-12">
                    <span className="section-subtitle">Our Portfolio</span>
                    <h2 className="section-title">Custom Homes We've Built</h2>
                    <p className="text-gray2 mt-4 max-w-2xl mx-auto">
                        Explore our collection of luxury custom homes, each uniquely designed to reflect the vision of its owners.
                    </p>
                </div>

                {/* Tabs */}
                <div className="flex justify-center gap-2 lg:gap-4 mb-8 lg:mb-12">
                    {tabs.map((tab) => {
                        const Icon = tab.icon;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-2 px-4 lg:px-6 py-3 rounded-full font-semibold transition-colors ${activeTab === tab.id
                                    ? 'bg-primary text-white'
                                    : 'bg-white text-secondary hover:bg-gray-100'
                                    }`}
                            >
                                <Icon className="w-5 h-5" />
                                <span>{tab.label}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Properties Grid */}
                <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                    {filteredProperties.slice(0, 6).map((property) => (
                        <PropertyCard key={property.id} property={property} />
                    ))}
                </div>

                {/* View All Button */}
                <div className="text-center mt-10">
                    <Link href="/projects" className="btn-primary">
                        View All Homes
                    </Link>
                </div>
            </div>
        </section>
    );
}
