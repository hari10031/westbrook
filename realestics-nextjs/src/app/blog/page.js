'use client';

import { useEffect, useState } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Breadcrumb from '@/components/layout/Breadcrumb';
import BlogCard from '@/components/ui/BlogCard';
import { blogPosts } from '@/data/content';
import { SearchIcon, ArrowRightIcon } from '@/components/ui/Icons';

export default function BlogPage() {
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 300);
        return () => clearTimeout(timer);
    }, []);

    const categories = [
        { name: 'Real Estate Tips', count: 12 },
        { name: 'Market Updates', count: 8 },
        { name: 'Home Buying Guide', count: 15 },
        { name: 'Property Investment', count: 10 },
        { name: 'Interior Design', count: 6 },
        { name: 'News & Trends', count: 9 }
    ];

    const tags = [
        'Property', 'Real Estate', 'Investment', 'Home', 'Apartment',
        'Villa', 'Market', 'Tips', 'Guide', 'Interior'
    ];

    const recentPosts = blogPosts.slice(0, 3);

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
                title="Our Blog"
                currentPage="Blog"
                backgroundImage="/img/breadcrumb-bg.jpg"
            />

            <main>
                <section className="section-spacing">
                    <div className="container-custom">
                        <div className="grid lg:grid-cols-3 gap-8">
                            {/* Blog Posts */}
                            <div className="lg:col-span-2">
                                <div className="grid sm:grid-cols-2 gap-6">
                                    {blogPosts.map((post) => (
                                        <BlogCard key={post.id} post={post} />
                                    ))}
                                </div>

                                {/* Pagination */}
                                <div className="mt-12 flex justify-center">
                                    <nav className="flex items-center gap-2">
                                        <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray2 hover:border-primary hover:text-primary transition-colors">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                        </button>
                                        <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary text-white">1</button>
                                        <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray2 hover:border-primary hover:text-primary transition-colors">2</button>
                                        <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray2 hover:border-primary hover:text-primary transition-colors">3</button>
                                        <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray2 hover:border-primary hover:text-primary transition-colors">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                                            </svg>
                                        </button>
                                    </nav>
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
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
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

                                {/* Newsletter */}
                                <div className="bg-primary rounded-2xl p-6 text-white">
                                    <h3 className="text-lg font-bold mb-3">Subscribe Newsletter</h3>
                                    <p className="text-white/80 text-sm mb-4">
                                        Get the latest articles and updates directly in your inbox.
                                    </p>
                                    <form className="space-y-3">
                                        <input
                                            type="email"
                                            placeholder="Your email address"
                                            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:border-white"
                                        />
                                        <button
                                            type="submit"
                                            className="w-full flex items-center justify-center gap-2 bg-white text-primary px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
                                        >
                                            Subscribe
                                            <ArrowRightIcon className="w-4 h-4" />
                                        </button>
                                    </form>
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
