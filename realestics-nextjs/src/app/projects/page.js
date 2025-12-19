'use client';

import { useEffect, useState } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Breadcrumb from '@/components/layout/Breadcrumb';
import PropertyCard from '@/components/ui/PropertyCard';
import { properties } from '@/data/properties';
import { SearchIcon, GridIcon, ListIcon } from '@/components/ui/Icons';

export default function ProjectsPage() {
    const [isLoading, setIsLoading] = useState(true);
    const [viewMode, setViewMode] = useState('grid');
    const [filteredProperties, setFilteredProperties] = useState(properties);
    const [filters, setFilters] = useState({
        location: '',
        type: '',
        priceRange: '',
        bedrooms: ''
    });

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 300);
        return () => clearTimeout(timer);
    }, []);

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    const handleSearch = () => {
        let results = [...properties];

        if (filters.location) {
            results = results.filter(p =>
                p.location.toLowerCase().includes(filters.location.toLowerCase())
            );
        }

        if (filters.type) {
            results = results.filter(p =>
                p.type?.toLowerCase() === filters.type.toLowerCase()
            );
        }

        setFilteredProperties(results);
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
                title="Our Projects"
                currentPage="Projects"
                backgroundImage="/img/breadcrumb-bg.jpg"
            />

            <main>
                {/* Filter Section */}
                <section className="py-8 bg-gray-50 border-b border-gray-200">
                    <div className="container-custom">
                        <div className="bg-white rounded-2xl p-6 shadow-sm">
                            <div className="grid md:grid-cols-4 lg:grid-cols-5 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-secondary mb-2">Location</label>
                                    <input
                                        type="text"
                                        name="location"
                                        value={filters.location}
                                        onChange={handleFilterChange}
                                        placeholder="Enter location..."
                                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-secondary mb-2">Property Type</label>
                                    <select
                                        name="type"
                                        value={filters.type}
                                        onChange={handleFilterChange}
                                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary bg-white"
                                    >
                                        <option value="">All Types</option>
                                        <option value="house">House</option>
                                        <option value="apartment">Apartment</option>
                                        <option value="villa">Villa</option>
                                        <option value="condo">Condo</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-secondary mb-2">Price Range</label>
                                    <select
                                        name="priceRange"
                                        value={filters.priceRange}
                                        onChange={handleFilterChange}
                                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary bg-white"
                                    >
                                        <option value="">Any Price</option>
                                        <option value="0-100000">$0 - $100,000</option>
                                        <option value="100000-300000">$100,000 - $300,000</option>
                                        <option value="300000-500000">$300,000 - $500,000</option>
                                        <option value="500000+">$500,000+</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-secondary mb-2">Bedrooms</label>
                                    <select
                                        name="bedrooms"
                                        value={filters.bedrooms}
                                        onChange={handleFilterChange}
                                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary bg-white"
                                    >
                                        <option value="">Any</option>
                                        <option value="1">1+</option>
                                        <option value="2">2+</option>
                                        <option value="3">3+</option>
                                        <option value="4">4+</option>
                                    </select>
                                </div>

                                <div className="flex items-end">
                                    <button
                                        onClick={handleSearch}
                                        className="btn-primary w-full flex items-center justify-center gap-2"
                                    >
                                        <SearchIcon className="w-5 h-5" />
                                        Search
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Properties List */}
                <section className="section-spacing">
                    <div className="container-custom">
                        {/* Header */}
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                            <div>
                                <h2 className="text-2xl font-bold text-secondary">
                                    {filteredProperties.length} Properties Found
                                </h2>
                                <p className="text-gray2">Browse our available properties</p>
                            </div>

                            <div className="flex items-center gap-4">
                                <span className="text-sm text-gray2">View:</span>
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => setViewMode('grid')}
                                        className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-primary text-white' : 'bg-gray-100 text-gray2'}`}
                                    >
                                        <GridIcon className="w-5 h-5" />
                                    </button>
                                    <button
                                        onClick={() => setViewMode('list')}
                                        className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-primary text-white' : 'bg-gray-100 text-gray2'}`}
                                    >
                                        <ListIcon className="w-5 h-5" />
                                    </button>
                                </div>

                                <select className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary bg-white">
                                    <option>Sort by: Newest</option>
                                    <option>Price: Low to High</option>
                                    <option>Price: High to Low</option>
                                    <option>Most Popular</option>
                                </select>
                            </div>
                        </div>

                        {/* Properties Grid */}
                        <div className={`grid gap-6 ${viewMode === 'grid' ? 'sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
                            {filteredProperties.map((property) => (
                                <PropertyCard
                                    key={property.id}
                                    property={property}
                                    className={viewMode === 'list' ? 'flex-row' : ''}
                                />
                            ))}
                        </div>

                        {/* Pagination */}
                        <div className="mt-12 flex justify-center">
                            <nav className="flex items-center gap-2">
                                <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray2 hover:border-primary hover:text-primary transition-colors">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                </button>
                                <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary text-white">1</button>
                                <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray2 hover:border-primary hover:text-primary transition-colors">2</button>
                                <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray2 hover:border-primary hover:text-primary transition-colors">3</button>
                                <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray2 hover:border-primary hover:text-primary transition-colors">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                                    </svg>
                                </button>
                            </nav>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
