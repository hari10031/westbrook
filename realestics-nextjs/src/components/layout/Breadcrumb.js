import Link from 'next/link';
import { ChevronRightIcon } from '@/components/ui/Icons';

export default function Breadcrumb({ title, items = [] }) {
    return (
        <div
            className="relative bg-cover bg-center py-16 lg:py-24 pt-32 lg:pt-44 text-center"
            style={{ backgroundImage: 'url(/img/breadcrumb-bg.jpg)' }}
        >
            {/* Overlay */}
            <div className="absolute inset-0 bg-primary/85" />

            {/* Content */}
            <div className="relative z-10 container-custom">
                <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold mb-4 animate-fade-in-up">
                    {title}
                </h1>

                <nav className="inline-flex items-center gap-2 bg-white/10 border border-white/30 rounded-full px-4 py-2 text-white text-sm animate-fade-in-up">
                    {items.map((item, index) => (
                        <div key={item.label} className="flex items-center gap-2">
                            {index > 0 && (
                                <ChevronRightIcon className="w-4 h-4 text-white/70" />
                            )}
                            {item.href ? (
                                <Link
                                    href={item.href}
                                    className="hover:text-primary transition-colors"
                                >
                                    {item.label}
                                </Link>
                            ) : (
                                <span className="text-white/80">{item.label}</span>
                            )}
                        </div>
                    ))}
                </nav>
            </div>
        </div>
    );
}
