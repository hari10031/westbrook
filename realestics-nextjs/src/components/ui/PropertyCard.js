import Link from 'next/link';
import Image from 'next/image';
import { HeartIcon, BedIcon, BathIcon, ScaleIcon } from '@/components/ui/Icons';

export default function PropertyCard({ property, variant = 'default', index }) {
    const {
        title,
        price,
        priceUnit,
        location,
        image,
        tag,
        beds,
        bathrooms,
        area
    } = property;

    // Featured variant (horizontal with index)
    if (variant === 'featured') {
        return (
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 group">
                <div className="p-4 lg:p-5">
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-4xl lg:text-5xl font-bold text-gray-200">
                            {index}
                        </span>
                        <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray2 hover:bg-primary hover:text-white transition-colors">
                            <HeartIcon className="w-5 h-5" />
                        </button>
                    </div>
                    <Link
                        href="/project-details"
                        className="text-lg lg:text-xl font-bold text-secondary hover:text-primary transition-colors line-clamp-1"
                    >
                        {title}
                    </Link>
                    <p className="text-sm text-gray2 mt-1 line-clamp-1">{location}</p>
                </div>

                <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {tag && (
                        <span className="absolute top-4 left-4 bg-primary text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                            {tag}
                        </span>
                    )}
                </div>

                <div className="p-4 lg:p-5 border-t">
                    <span className="text-lg lg:text-xl font-bold text-secondary">
                        <span className="text-primary">${price.toLocaleString()}</span>
                        {priceUnit && <span className="text-sm font-normal text-gray2">/{priceUnit}</span>}
                    </span>

                    <div className="flex flex-wrap gap-3 lg:gap-4 mt-3">
                        <div className="flex items-center gap-1.5 text-sm text-gray2">
                            <BedIcon className="w-4 h-4 text-primary" />
                            <span>{beds} Beds</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-sm text-gray2">
                            <BathIcon className="w-4 h-4 text-primary" />
                            <span>{bathrooms} Bathrooms</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-sm text-gray2">
                            <ScaleIcon className="w-4 h-4 text-primary" />
                            <span>{area}</span>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // Default variant
    return (
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 group">
            {/* Image */}
            <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {tag && (
                    <span className="absolute top-4 left-4 bg-primary text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                        {tag}
                    </span>
                )}
            </div>

            {/* Content */}
            <div className="p-4 lg:p-5">
                <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex-1">
                        <span className="text-lg lg:text-xl font-bold text-secondary block mb-1">
                            <span className="text-primary">${price.toLocaleString()}</span>
                            {priceUnit && <span className="text-sm font-normal text-gray2">/{priceUnit}</span>}
                        </span>
                        <Link
                            href="/project-details"
                            className="text-base lg:text-lg font-bold text-secondary hover:text-primary transition-colors line-clamp-1"
                        >
                            {title}
                        </Link>
                        <p className="text-sm text-gray2 mt-1 line-clamp-1">{location}</p>
                    </div>
                    <button className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray2 hover:bg-primary hover:text-white transition-colors">
                        <HeartIcon className="w-5 h-5" />
                    </button>
                </div>

                {/* Property Info */}
                <div className="flex flex-wrap gap-3 lg:gap-4 pt-3 border-t border-gray-100">
                    <div className="flex items-center gap-1.5 text-sm text-gray2">
                        <BedIcon className="w-4 h-4 text-primary" />
                        <span>{beds} Beds</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-sm text-gray2">
                        <BathIcon className="w-4 h-4 text-primary" />
                        <span>{bathrooms} Bathrooms</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-sm text-gray2">
                        <ScaleIcon className="w-4 h-4 text-primary" />
                        <span>{area}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
