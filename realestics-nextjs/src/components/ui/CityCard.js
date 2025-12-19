import Link from 'next/link';
import Image from 'next/image';

export default function CityCard({ city }) {
    const { name, properties, image } = city;

    return (
        <Link
            href="/projects"
            className="group block relative overflow-hidden rounded-2xl aspect-[4/3]"
        >
            {/* Image */}
            <Image
                src={image}
                alt={name}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-5">
                <h3 className="text-white text-lg lg:text-xl font-bold mb-1 group-hover:text-primary transition-colors">
                    {name}
                </h3>
                <span className="text-white/80 text-sm">
                    {properties} Properties
                </span>
            </div>
        </Link>
    );
}
