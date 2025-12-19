import { CheckIcon } from '@/components/ui/Icons';

export default function PricingCard({ plan }) {
    const { name, price, period, features, popular } = plan;

    return (
        <div
            className={`relative bg-white rounded-2xl p-6 lg:p-8 transition-shadow ${popular
                    ? 'shadow-xl ring-2 ring-primary'
                    : 'shadow-sm hover:shadow-lg'
                }`}
        >
            {/* Popular Badge */}
            {popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-semibold px-4 py-1.5 rounded-full">
                    Most Popular
                </span>
            )}

            {/* Plan Name */}
            <h3 className="text-xl font-bold text-secondary mb-2">{name}</h3>

            {/* Price */}
            <div className="mb-6">
                <span className="text-4xl lg:text-5xl font-bold text-primary">${price}</span>
                <span className="text-gray2">/{period}</span>
            </div>

            {/* Features */}
            <ul className="space-y-3 mb-8">
                {features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                        <CheckIcon className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-gray2">{feature}</span>
                    </li>
                ))}
            </ul>

            {/* Button */}
            <button
                className={`w-full h-12 rounded-full font-semibold transition-colors ${popular
                        ? 'bg-primary text-white hover:bg-secondary'
                        : 'bg-gray-100 text-secondary hover:bg-primary hover:text-white'
                    }`}
            >
                Get Started
            </button>
        </div>
    );
}
