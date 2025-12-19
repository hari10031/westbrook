import Link from 'next/link';
import Image from 'next/image';
import { UserIcon, CalendarIcon, ArrowRightIcon } from '@/components/ui/Icons';

export default function BlogCard({ post, variant = 'default' }) {
    const { title, excerpt, image, author, date, slug } = post;

    // Horizontal variant
    if (variant === 'horizontal') {
        return (
            <div className="group flex flex-col sm:flex-row gap-4 bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                <div className="relative w-full sm:w-48 md:w-56 aspect-video sm:aspect-square flex-shrink-0 overflow-hidden">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                </div>

                <div className="flex-1 p-4 sm:py-4 sm:pr-4">
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray2 mb-3">
                        <div className="flex items-center gap-1.5">
                            <UserIcon className="w-4 h-4" />
                            <span>By {author}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <CalendarIcon className="w-4 h-4" />
                            <span>{date}</span>
                        </div>
                    </div>

                    <Link
                        href={`/blog/${slug}`}
                        className="text-base lg:text-lg font-bold text-secondary hover:text-primary transition-colors line-clamp-2 mb-2"
                    >
                        {title}
                    </Link>

                    <p className="text-sm text-gray2 line-clamp-2 mb-3">{excerpt}</p>

                    <Link
                        href={`/blog/${slug}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-secondary transition-colors"
                    >
                        Read More
                        <ArrowRightIcon className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        );
    }

    // Default vertical variant
    return (
        <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
            <div className="relative aspect-video overflow-hidden">
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
            </div>

            <div className="p-5 lg:p-6">
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray2 mb-3">
                    <div className="flex items-center gap-1.5">
                        <UserIcon className="w-4 h-4" />
                        <span>By {author}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <CalendarIcon className="w-4 h-4" />
                        <span>{date}</span>
                    </div>
                </div>

                <Link
                    href={`/blog/${slug}`}
                    className="text-lg lg:text-xl font-bold text-secondary hover:text-primary transition-colors line-clamp-2 mb-3"
                >
                    {title}
                </Link>

                <p className="text-sm text-gray2 line-clamp-2 mb-4">{excerpt}</p>

                <Link
                    href={`/blog/${slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-secondary transition-colors"
                >
                    Read More
                    <ArrowRightIcon className="w-4 h-4" />
                </Link>
            </div>
        </div>
    );
}
