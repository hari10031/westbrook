import Image from 'next/image';
import { HomeIcon, StarIcon, CheckIcon, UserIcon } from '@/components/ui/Icons';
import { services } from '@/data/content';

const iconMap = {
    design: <HomeIcon className="w-7 h-7" />,
    quality: <StarIcon className="w-7 h-7" />,
    service: <UserIcon className="w-7 h-7" />,
};

export default function WhyChooseUs() {
    // Use only first 3 services for the Why Choose Us section
    const displayServices = services.slice(0, 3);

    return (
        <section className="section-spacing bg-gray-50">
            <div className="container-custom">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                    {/* Images */}
                    <div className="relative">
                        <div className="grid grid-cols-2 gap-4 lg:gap-6">
                            <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                                <Image
                                    src="/img/why-choose-img-1.jpg"
                                    alt="Custom Home Design"
                                    width={300}
                                    height={400}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="aspect-[3/4] rounded-2xl overflow-hidden mt-8 relative">
                                <Image
                                    src="/img/why-choose-img-2.jpg"
                                    alt="Premium Quality Construction"
                                    width={300}
                                    height={400}
                                    className="w-full h-full object-cover"
                                />
                                {/* Icon Badge */}
                                <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg">
                                    <HomeIcon className="w-10 h-10" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    <div>
                        <span className="section-subtitle">Building Dreams Into Reality</span>
                        <h2 className="section-title mb-3">Crafting Exceptional Homes Since 1999</h2>
                        <p className="text-gray2 mb-8">
                            With over 25 years of experience, we deliver unmatched quality and personalized service for your dream home.
                        </p>

                        {/* Features List */}
                        <div className="space-y-6">
                            {displayServices.map((item) => (
                                <div key={item.id} className="flex gap-4">
                                    <div className="flex-shrink-0 w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                                        {iconMap[item.icon] || <HomeIcon className="w-7 h-7" />}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg text-secondary mb-2">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm text-gray2 leading-relaxed">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
