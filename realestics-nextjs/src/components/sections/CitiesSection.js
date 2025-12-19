import Link from 'next/link';
import CityCard from '@/components/ui/CityCard';
import { cities } from '@/data/properties';

export default function CitiesSection() {
    return (
        <section className="section-spacing relative overflow-hidden">
            <div className="container-custom">
                {/* Section Heading */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 lg:mb-12">
                    <div className="text-center sm:text-left">
                        <h2 className="section-title">Featured Homes</h2>
                        <p className="section-description">
                            Explore our portfolio of luxury custom homes, each one a testament to our commitment to excellence and attention to detail.
                        </p>
                    </div>
                    <div className="flex justify-center sm:justify-end">
                        <Link href="/projects" className="btn-primary">
                            See All Properties
                        </Link>
                    </div>
                </div>

                {/* Cities Grid */}
                <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
                    {cities.map((city) => (
                        <CityCard key={city.id} city={city} />
                    ))}
                </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-20 -left-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-20 -right-20 w-60 h-60 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        </section>
    );
}
