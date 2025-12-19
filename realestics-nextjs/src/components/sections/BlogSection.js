import Link from 'next/link';
import BlogCard from '@/components/ui/BlogCard';
import { blogPosts } from '@/data/content';

export default function BlogSection() {
    return (
        <section className="section-spacing bg-gray-50">
            <div className="container-custom">
                {/* Section Heading */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 lg:mb-12">
                    <div className="text-center sm:text-left">
                        <span className="section-subtitle">Latest News</span>
                        <h2 className="section-title">Our Latest News & Blog</h2>
                    </div>
                    <div className="flex justify-center sm:justify-end">
                        <Link href="/blog" className="btn-primary">
                            View All News
                        </Link>
                    </div>
                </div>

                {/* Blog Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                    {/* Featured Blog */}
                    <div>
                        <BlogCard post={blogPosts[0]} />
                    </div>

                    {/* Horizontal Blogs */}
                    <div className="space-y-6">
                        {blogPosts.slice(1, 3).map((post) => (
                            <BlogCard key={post.id} post={post} variant="horizontal" />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
