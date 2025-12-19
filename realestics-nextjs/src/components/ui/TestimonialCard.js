import Image from 'next/image';
import { StarIcon, QuoteIcon } from '@/components/ui/Icons';

export default function TestimonialCard({ testimonial }) {
    const { name, role, image, rating, text } = testimonial;

    return (
        <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-lg transition-shadow">
            {/* Quote Icon */}
            <QuoteIcon className="w-10 h-10 text-primary/20 mb-4" />

            {/* Rating */}
            <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, index) => (
                    <StarIcon
                        key={index}
                        className={`w-5 h-5 ${index < rating ? 'text-yellow-400' : 'text-gray-200'}`}
                        filled={index < rating}
                    />
                ))}
            </div>

            {/* Text */}
            <p className="text-gray2 leading-relaxed mb-6">{text}</p>

            {/* Author */}
            <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 rounded-full overflow-hidden">
                    <Image
                        src={image}
                        alt={name}
                        fill
                        className="object-cover"
                    />
                </div>
                <div>
                    <h4 className="font-bold text-secondary">{name}</h4>
                    <p className="text-sm text-gray2">{role}</p>
                </div>
            </div>
        </div>
    );
}
