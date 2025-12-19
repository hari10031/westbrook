'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Breadcrumb from '@/components/layout/Breadcrumb';
import PropertyCard from '@/components/ui/PropertyCard';
import { properties } from '@/data/properties';
import {
    BedIcon,
    BathIcon,
    AreaIcon,
    LocationIcon,
    HeartIcon,
    ShareIcon,
    PrintIcon,
    CheckIcon,
    PhoneIcon,
    EmailIcon
} from '@/components/ui/Icons';

export default function ProjectDetailsPage() {
    const [isLoading, setIsLoading] = useState(true);
    const [activeImage, setActiveImage] = useState(0);
    const [isFavorite, setIsFavorite] = useState(false);

    // For demo, use first property
    const property = properties[0];
    const relatedProperties = properties.slice(1, 4);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 300);
        return () => clearTimeout(timer);
    }, []);

    const galleryImages = [
        '/img/project-details-img-big-1.jpg',
        '/img/project-details-img-big-2.jpg',
        '/img/project-details-img-big-3.jpg',
        '/img/project-details-img-big-4.jpg',
    ];

    const amenities = [
        'Air Conditioning',
        'Swimming Pool',
        'Central Heating',
        'Laundry Room',
        'Gym',
        'Alarm',
        'Window Covering',
        'WiFi',
        'TV Cable',
        'Parking',
        'Fireplace',
        'Hot Tub'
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
                title="Property Details"
                currentPage="Property Details"
                backgroundImage="/img/breadcrumb-bg.jpg"
            />

            <main>
                {/* Property Header */}
                <section className="pt-8 pb-4">
                    <div className="container-custom">
                        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                            <div>
                                <h1 className="text-2xl md:text-3xl font-bold text-secondary mb-2">
                                    {property.title}
                                </h1>
                                <div className="flex items-center gap-2 text-gray2">
                                    <LocationIcon className="w-5 h-5 text-primary" />
                                    <span>{property.location}</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <span className="text-3xl font-bold text-primary">{property.price}</span>
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => setIsFavorite(!isFavorite)}
                                        className={`w-10 h-10 rounded-full flex items-center justify-center border transition-colors ${isFavorite ? 'bg-red-500 border-red-500 text-white' : 'border-gray-200 text-gray2 hover:border-primary hover:text-primary'}`}
                                    >
                                        <HeartIcon className="w-5 h-5" />
                                    </button>
                                    <button className="w-10 h-10 rounded-full flex items-center justify-center border border-gray-200 text-gray2 hover:border-primary hover:text-primary transition-colors">
                                        <ShareIcon className="w-5 h-5" />
                                    </button>
                                    <button className="w-10 h-10 rounded-full flex items-center justify-center border border-gray-200 text-gray2 hover:border-primary hover:text-primary transition-colors">
                                        <PrintIcon className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Image Gallery */}
                <section className="pb-8">
                    <div className="container-custom">
                        <div className="grid lg:grid-cols-3 gap-4">
                            <div className="lg:col-span-2">
                                <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                                    <Image
                                        src={galleryImages[activeImage]}
                                        alt={property.title}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
                                {galleryImages.slice(1, 4).map((img, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setActiveImage(index + 1)}
                                        className={`relative rounded-xl overflow-hidden aspect-[4/3] ${activeImage === index + 1 ? 'ring-2 ring-primary' : ''}`}
                                    >
                                        <Image
                                            src={img}
                                            alt={`Gallery ${index + 1}`}
                                            fill
                                            className="object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Property Content */}
                <section className="section-spacing">
                    <div className="container-custom">
                        <div className="grid lg:grid-cols-3 gap-8">
                            {/* Main Content */}
                            <div className="lg:col-span-2 space-y-8">
                                {/* Overview */}
                                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                                    <h3 className="text-xl font-bold text-secondary mb-4">Overview</h3>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                        <div className="text-center p-4 bg-gray-50 rounded-xl">
                                            <BedIcon className="w-6 h-6 text-primary mx-auto mb-2" />
                                            <p className="text-lg font-semibold text-secondary">{property.beds}</p>
                                            <p className="text-sm text-gray2">Bedrooms</p>
                                        </div>
                                        <div className="text-center p-4 bg-gray-50 rounded-xl">
                                            <BathIcon className="w-6 h-6 text-primary mx-auto mb-2" />
                                            <p className="text-lg font-semibold text-secondary">{property.baths}</p>
                                            <p className="text-sm text-gray2">Bathrooms</p>
                                        </div>
                                        <div className="text-center p-4 bg-gray-50 rounded-xl">
                                            <AreaIcon className="w-6 h-6 text-primary mx-auto mb-2" />
                                            <p className="text-lg font-semibold text-secondary">{property.area}</p>
                                            <p className="text-sm text-gray2">Sq Ft</p>
                                        </div>
                                        <div className="text-center p-4 bg-gray-50 rounded-xl">
                                            <span className="text-primary text-xl mb-2 block">🚗</span>
                                            <p className="text-lg font-semibold text-secondary">2</p>
                                            <p className="text-sm text-gray2">Garages</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Description */}
                                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                                    <h3 className="text-xl font-bold text-secondary mb-4">Description</h3>
                                    <p className="text-gray2 leading-relaxed mb-4">
                                        This stunning property offers a perfect blend of modern design and comfortable living. With spacious rooms, high-quality finishes, and an excellent location, this home is ideal for families looking for their dream residence.
                                    </p>
                                    <p className="text-gray2 leading-relaxed">
                                        The property features an open-concept living area, a gourmet kitchen with premium appliances, and a master suite with a private bathroom. The backyard includes a swimming pool and a beautifully landscaped garden, perfect for entertaining guests or relaxing with family.
                                    </p>
                                </div>

                                {/* Amenities */}
                                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                                    <h3 className="text-xl font-bold text-secondary mb-4">Amenities</h3>
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                        {amenities.map((amenity, index) => (
                                            <div key={index} className="flex items-center gap-3">
                                                <span className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center">
                                                    <CheckIcon className="w-3 h-3 text-primary" />
                                                </span>
                                                <span className="text-gray2">{amenity}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Location Map */}
                                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                                    <h3 className="text-xl font-bold text-secondary mb-4">Location</h3>
                                    <div className="aspect-video rounded-xl overflow-hidden bg-gray-100">
                                        <iframe
                                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387193.30591910525!2d-74.25986548248684!3d40.69714941932609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1"
                                            width="100%"
                                            height="100%"
                                            style={{ border: 0 }}
                                            allowFullScreen=""
                                            loading="lazy"
                                            referrerPolicy="no-referrer-when-downgrade"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                {/* Agent Card */}
                                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
                                    <h3 className="text-lg font-bold text-secondary mb-4">Contact Agent</h3>
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-100">
                                            <Image
                                                src="/img/team-1.jpg"
                                                alt="Agent"
                                                width={64}
                                                height={64}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-secondary">John Smith</h4>
                                            <p className="text-sm text-gray2">Real Estate Agent</p>
                                        </div>
                                    </div>

                                    <div className="space-y-3 mb-6">
                                        <a href="tel:+1234567890" className="flex items-center gap-3 text-gray2 hover:text-primary transition-colors">
                                            <PhoneIcon className="w-5 h-5" />
                                            <span>+1 234 567 890</span>
                                        </a>
                                        <a href="mailto:agent@realestics.com" className="flex items-center gap-3 text-gray2 hover:text-primary transition-colors">
                                            <EmailIcon className="w-5 h-5" />
                                            <span>agent@realestics.com</span>
                                        </a>
                                    </div>

                                    <form className="space-y-4">
                                        <input
                                            type="text"
                                            placeholder="Your Name"
                                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary"
                                        />
                                        <input
                                            type="email"
                                            placeholder="Your Email"
                                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary"
                                        />
                                        <input
                                            type="tel"
                                            placeholder="Your Phone"
                                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary"
                                        />
                                        <textarea
                                            placeholder="Your Message"
                                            rows="4"
                                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary resize-none"
                                        />
                                        <button type="submit" className="btn-primary w-full">
                                            Send Message
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Related Properties */}
                <section className="section-spacing bg-gray-50">
                    <div className="container-custom">
                        <div className="text-center mb-10">
                            <h2 className="text-2xl md:text-3xl font-bold text-secondary mb-3">
                                Similar Properties
                            </h2>
                            <p className="text-gray2">Explore more properties you might like</p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {relatedProperties.map((property) => (
                                <PropertyCard key={property.id} property={property} />
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
