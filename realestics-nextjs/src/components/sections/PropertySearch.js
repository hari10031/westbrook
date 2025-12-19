'use client';

import { useState } from 'react';
import { SearchIcon } from '@/components/ui/Icons';

const locations = [
    { value: 'los-angeles', label: 'Los Angeles' },
    { value: 'new-york', label: 'New York' },
    { value: 'san-francisco', label: 'San Francisco' },
    { value: 'san-diego', label: 'San Diego' },
];

const propertyTypes = [
    { value: 'apartment', label: 'Apartment' },
    { value: 'office', label: 'Office' },
    { value: 'villa', label: 'Villa' },
];

const priceRanges = [
    { value: '200-500', label: '$200 - $500' },
    { value: '500-1000', label: '$500 - $1000' },
    { value: '1000-1500', label: '$1000 - $1500' },
];

export default function PropertySearch() {
    const [formData, setFormData] = useState({
        location: '',
        propertyType: '',
        price: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Search:', formData);
    };

    return (
        <section className="section-spacing pt-0">
            <div className="max-w-4xl mx-auto px-4">
                <h3 className="text-xl lg:text-2xl font-bold text-center text-secondary mb-6 lg:mb-8">
                    Search Your Property
                </h3>

                <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-4 lg:p-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {/* Location */}
                        <div className="relative">
                            <label className="block text-xs font-semibold text-secondary uppercase mb-2">
                                Location
                            </label>
                            <select
                                value={formData.location}
                                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                className="w-full h-12 px-4 bg-gray-50 border border-gray-200 rounded-lg text-secondary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary appearance-none cursor-pointer"
                            >
                                <option value="">Select Location</option>
                                {locations.map((loc) => (
                                    <option key={loc.value} value={loc.value}>
                                        {loc.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Property Type */}
                        <div className="relative">
                            <label className="block text-xs font-semibold text-secondary uppercase mb-2">
                                Property Type
                            </label>
                            <select
                                value={formData.propertyType}
                                onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                                className="w-full h-12 px-4 bg-gray-50 border border-gray-200 rounded-lg text-secondary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary appearance-none cursor-pointer"
                            >
                                <option value="">Select Type</option>
                                {propertyTypes.map((type) => (
                                    <option key={type.value} value={type.value}>
                                        {type.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Price */}
                        <div className="relative">
                            <label className="block text-xs font-semibold text-secondary uppercase mb-2">
                                Price
                            </label>
                            <select
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                className="w-full h-12 px-4 bg-gray-50 border border-gray-200 rounded-lg text-secondary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary appearance-none cursor-pointer"
                            >
                                <option value="">Select Price</option>
                                {priceRanges.map((range) => (
                                    <option key={range.value} value={range.value}>
                                        {range.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Search Button */}
                        <div className="flex items-end">
                            <button
                                type="submit"
                                className="w-full h-12 bg-primary text-white font-semibold rounded-lg flex items-center justify-center gap-2 hover:bg-secondary transition-colors"
                            >
                                <SearchIcon className="w-5 h-5" />
                                <span>Search</span>
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </section>
    );
}
