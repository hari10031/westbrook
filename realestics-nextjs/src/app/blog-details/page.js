'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Breadcrumb from '@/components/layout/Breadcrumb';
import { blogPosts } from '@/data/content';
import {
    CalendarIcon,
    UserIcon,
    CommentIcon,
    FacebookIcon,
    TwitterIcon,
    LinkedInIcon,
    SearchIcon,
    ArrowRightIcon
} from '@/components/ui/Icons';

export default function BlogDetailsPage() {
    const [isLoading, setIsLoading] = useState(true);

    // For demo, use first blog post
    const post = blogPosts[0];
    const recentPosts = blogPosts.slice(1, 4);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 300);
        return () => clearTimeout(timer);
    }, []);

    const categories = [
        { name: 'Real Estate Tips', count: 12 },
        { name: 'Market Updates', count: 8 },
        { name: 'Home Buying Guide', count: 15 },
        { name: 'Property Investment', count: 10 },
    ];

    const tags = [
        'Property', 'Real Estate', 'Investment', 'Home', 'Apartment',
        'Market', 'Tips', 'Guide'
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
                title="Blog Details"
                currentPage={post.title}
                backgroundImage="/img/breadcrumb-bg.jpg"
            />

            <main>
                <section className="section-spacing">
                    <div className="container-custom">
                        <div className="grid lg:grid-cols-3 gap-8">
                            {/* Main Content */}
                            <div className="lg:col-span-2">
                                <article className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                                    {/* Featured Image */}
                                    <div className="aspect-video relative">
                                        <Image
                                            src={post.image}
                                            alt={post.title}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>

                                    <div className="p-6 md:p-8">
                                        {/* Meta */}
                                        <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-gray2">
                                            <div className="flex items-center gap-2">
                                                <CalendarIcon className="w-4 h-4 text-primary" />
                                                <span>{post.date}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <UserIcon className="w-4 h-4 text-primary" />
                                                <span>{post.author}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <CommentIcon className="w-4 h-4 text-primary" />
                                                <span>8 Comments</span>
                                            </div>
                                        </div>

                                        {/* Title */}
                                        <h1 className="text-2xl md:text-3xl font-bold text-secondary mb-6">
                                            {post.title}
                                        </h1>

                                        {/* Content */}
                                        <div className="prose prose-lg max-w-none text-gray2">
                                            <p>
                                                The real estate market is constantly evolving, and staying informed about the latest trends can help you make better investment decisions. Whether you're a first-time buyer, seasoned investor, or looking to sell your property, understanding market dynamics is crucial.
                                            </p>

                                            <h2 className="text-xl font-bold text-secondary mt-8 mb-4">Understanding Market Trends</h2>
                                            <p>
                                                Real estate markets are influenced by various factors including economic conditions, interest rates, demographic changes, and local development. By analyzing these factors, you can identify opportunities and make informed decisions.
                                            </p>

                                            <blockquote className="border-l-4 border-primary pl-6 py-2 my-6 bg-gray-50 rounded-r-lg">
                                                <p className="italic text-secondary">
                                                    "The best investment on earth is earth itself." - Real estate has historically been one of the most reliable ways to build long-term wealth.
                                                </p>
                                            </blockquote>

                                            <h2 className="text-xl font-bold text-secondary mt-8 mb-4">Key Factors to Consider</h2>
                                            <p>
                                                When evaluating real estate opportunities, consider the following key factors:
                                            </p>
                                            <ul className="list-disc pl-6 space-y-2 my-4">
                                                <li>Location and neighborhood quality</li>
                                                <li>Property condition and potential for appreciation</li>
                                                <li>Rental yield potential for investment properties</li>
                                                <li>Market supply and demand dynamics</li>
                                                <li>Future development plans in the area</li>
                                            </ul>

                                            <h2 className="text-xl font-bold text-secondary mt-8 mb-4">Making Smart Decisions</h2>
                                            <p>
                                                Working with experienced real estate professionals can help you navigate the complexities of property transactions. They can provide valuable insights, handle negotiations, and ensure a smooth process from start to finish.
                                            </p>

                                            <p>
                                                Remember, real estate is a long-term investment. Take your time to research, analyze, and make decisions that align with your financial goals and personal circumstances.
                                            </p>
                                        </div>

                                        {/* Tags & Share */}
                                        <div className="mt-8 pt-8 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <span className="font-medium text-secondary">Tags:</span>
                                                {['Real Estate', 'Investment', 'Tips'].map((tag, index) => (
                                                    <a
                                                        key={index}
                                                        href="#"
                                                        className="px-3 py-1 bg-gray-100 rounded-lg text-sm text-gray2 hover:bg-primary hover:text-white transition-colors"
                                                    >
                                                        {tag}
                                                    </a>
                                                ))}
                                            </div>

                                            <div className="flex items-center gap-3">
                                                <span className="font-medium text-secondary">Share:</span>
                                                <a href="#" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray2 hover:bg-primary hover:text-white transition-colors">
                                                    <FacebookIcon className="w-4 h-4" />
                                                </a>
                                                <a href="#" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray2 hover:bg-primary hover:text-white transition-colors">
                                                    <TwitterIcon className="w-4 h-4" />
                                                </a>
                                                <a href="#" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray2 hover:bg-primary hover:text-white transition-colors">
                                                    <LinkedInIcon className="w-4 h-4" />
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </article>

                                {/* Comments Section */}
                                <div className="mt-8 bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
                                    <h3 className="text-xl font-bold text-secondary mb-6">Comments (3)</h3>

                                    <div className="space-y-6">
                                        {/* Comment */}
                                        <div className="flex gap-4">
                                            <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 bg-gray-200">
                                                <Image
                                                    src="/img/team-1.jpg"
                                                    alt="Commenter"
                                                    width={48}
                                                    height={48}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center justify-between mb-2">
                                                    <h4 className="font-semibold text-secondary">John Doe</h4>
                                                    <span className="text-sm text-gray2">2 days ago</span>
                                                </div>
                                                <p className="text-gray2 text-sm">
                                                    Great article! This really helped me understand the current market trends. Looking forward to more content like this.
                                                </p>
                                                <button className="text-primary text-sm font-medium mt-2 hover:underline">Reply</button>
                                            </div>
                                        </div>

                                        {/* Reply */}
                                        <div className="flex gap-4 ml-12">
                                            <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 bg-gray-200">
                                                <Image
                                                    src="/img/team-2.jpg"
                                                    alt="Commenter"
                                                    width={48}
                                                    height={48}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center justify-between mb-2">
                                                    <h4 className="font-semibold text-secondary">Jane Smith</h4>
                                                    <span className="text-sm text-gray2">1 day ago</span>
                                                </div>
                                                <p className="text-gray2 text-sm">
                                                    I agree! The insights about market factors are very valuable for anyone looking to invest in real estate.
                                                </p>
                                                <button className="text-primary text-sm font-medium mt-2 hover:underline">Reply</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Comment Form */}
                                <div className="mt-8 bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
                                    <h3 className="text-xl font-bold text-secondary mb-6">Leave a Comment</h3>

                                    <form className="space-y-4">
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <input
                                                type="text"
                                                placeholder="Your Name"
                                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary"
                                            />
                                            <input
                                                type="email"
                                                placeholder="Your Email"
                                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary"
                                            />
                                        </div>
                                        <textarea
                                            placeholder="Your Comment"
                                            rows="5"
                                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary resize-none"
                                        />
                                        <button type="submit" className="btn-primary">
                                            Post Comment
                                        </button>
                                    </form>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                {/* Search */}
                                <div className="bg-gray-50 rounded-2xl p-6">
                                    <h3 className="text-lg font-bold text-secondary mb-4">Search</h3>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            placeholder="Search articles..."
                                            className="w-full pl-4 pr-12 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary"
                                        />
                                        <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray2 hover:text-primary">
                                            <SearchIcon className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>

                                {/* Categories */}
                                <div className="bg-gray-50 rounded-2xl p-6">
                                    <h3 className="text-lg font-bold text-secondary mb-4">Categories</h3>
                                    <ul className="space-y-3">
                                        {categories.map((category, index) => (
                                            <li key={index}>
                                                <a
                                                    href="#"
                                                    className="flex items-center justify-between text-gray2 hover:text-primary transition-colors"
                                                >
                                                    <span>{category.name}</span>
                                                    <span className="bg-white px-2 py-0.5 rounded text-sm">{category.count}</span>
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Recent Posts */}
                                <div className="bg-gray-50 rounded-2xl p-6">
                                    <h3 className="text-lg font-bold text-secondary mb-4">Recent Posts</h3>
                                    <div className="space-y-4">
                                        {recentPosts.map((post) => (
                                            <a
                                                key={post.id}
                                                href="/blog-details"
                                                className="flex gap-4 group"
                                            >
                                                <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-gray-200">
                                                    <img
                                                        src={post.image}
                                                        alt={post.title}
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                                <div className="flex-1">
                                                    <h4 className="font-medium text-secondary group-hover:text-primary transition-colors line-clamp-2 text-sm">
                                                        {post.title}
                                                    </h4>
                                                    <p className="text-xs text-gray2 mt-1">{post.date}</p>
                                                </div>
                                            </a>
                                        ))}
                                    </div>
                                </div>

                                {/* Tags */}
                                <div className="bg-gray-50 rounded-2xl p-6">
                                    <h3 className="text-lg font-bold text-secondary mb-4">Popular Tags</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {tags.map((tag, index) => (
                                            <a
                                                key={index}
                                                href="#"
                                                className="px-3 py-1.5 bg-white rounded-lg text-sm text-gray2 hover:bg-primary hover:text-white transition-colors"
                                            >
                                                {tag}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
