'use client';

import { useEffect, useState } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Breadcrumb from '@/components/layout/Breadcrumb';
import PricingCard from '@/components/ui/PricingCard';
import { pricingPlans } from '@/data/content';
import { CheckIcon } from '@/components/ui/Icons';

export default function PricingPage() {
    const [isLoading, setIsLoading] = useState(true);
    const [isAnnual, setIsAnnual] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 300);
        return () => clearTimeout(timer);
    }, []);

    const faqs = [
        {
            question: 'What is included in each plan?',
            answer: 'Each plan includes different levels of features and support. Basic plan is perfect for individuals, Standard for growing teams, and Premium for larger organizations with advanced needs.'
        },
        {
            question: 'Can I switch plans later?',
            answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.'
        },
        {
            question: 'Is there a free trial available?',
            answer: 'Yes, we offer a 14-day free trial for all plans. No credit card required to start your trial.'
        },
        {
            question: 'What payment methods do you accept?',
            answer: 'We accept all major credit cards, PayPal, and bank transfers for annual subscriptions.'
        }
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
                title="Pricing Plans"
                currentPage="Pricing"
                backgroundImage="/img/breadcrumb-bg.jpg"
            />

            <main>
                {/* Pricing Section */}
                <section className="section-spacing">
                    <div className="container-custom">
                        <div className="text-center mb-12">
                            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                                Our Pricing
                            </span>
                            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
                                Choose Your Perfect Plan
                            </h2>
                            <p className="text-gray2 max-w-2xl mx-auto mb-8">
                                Select a plan that fits your needs. All plans include our core features with different levels of access and support.
                            </p>

                            {/* Toggle */}
                            <div className="flex items-center justify-center gap-4">
                                <span className={`font-medium ${!isAnnual ? 'text-secondary' : 'text-gray2'}`}>Monthly</span>
                                <button
                                    onClick={() => setIsAnnual(!isAnnual)}
                                    className="relative w-14 h-8 bg-primary rounded-full transition-colors"
                                >
                                    <span
                                        className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-transform ${isAnnual ? 'left-7' : 'left-1'}`}
                                    />
                                </button>
                                <span className={`font-medium ${isAnnual ? 'text-secondary' : 'text-gray2'}`}>
                                    Annual
                                    <span className="text-primary text-sm ml-1">(Save 20%)</span>
                                </span>
                            </div>
                        </div>

                        {/* Pricing Cards */}
                        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                            {pricingPlans.map((plan) => (
                                <PricingCard
                                    key={plan.id}
                                    plan={plan}
                                    isAnnual={isAnnual}
                                />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Features Comparison */}
                <section className="py-16 bg-gray-50">
                    <div className="container-custom">
                        <h3 className="text-2xl font-bold text-secondary text-center mb-8">
                            Compare All Features
                        </h3>

                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[600px]">
                                <thead>
                                    <tr className="border-b border-gray-200">
                                        <th className="text-left py-4 px-4 font-semibold text-secondary">Features</th>
                                        <th className="text-center py-4 px-4 font-semibold text-secondary">Basic</th>
                                        <th className="text-center py-4 px-4 font-semibold text-primary">Standard</th>
                                        <th className="text-center py-4 px-4 font-semibold text-secondary">Premium</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        { feature: 'Property Listings', basic: '5', standard: '25', premium: 'Unlimited' },
                                        { feature: 'Featured Listings', basic: false, standard: '5', premium: 'Unlimited' },
                                        { feature: 'Agent Dashboard', basic: true, standard: true, premium: true },
                                        { feature: 'Analytics & Reports', basic: false, standard: true, premium: true },
                                        { feature: 'Priority Support', basic: false, standard: true, premium: true },
                                        { feature: 'Custom Branding', basic: false, standard: false, premium: true },
                                        { feature: 'API Access', basic: false, standard: false, premium: true },
                                    ].map((row, index) => (
                                        <tr key={index} className="border-b border-gray-100">
                                            <td className="py-4 px-4 text-gray2">{row.feature}</td>
                                            <td className="py-4 px-4 text-center">
                                                {typeof row.basic === 'boolean' ? (
                                                    row.basic ? (
                                                        <span className="inline-flex w-6 h-6 bg-green-100 rounded-full items-center justify-center">
                                                            <CheckIcon className="w-3 h-3 text-green-600" />
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex w-6 h-6 bg-gray-100 rounded-full items-center justify-center">
                                                            <span className="text-gray-400">—</span>
                                                        </span>
                                                    )
                                                ) : (
                                                    <span className="text-secondary font-medium">{row.basic}</span>
                                                )}
                                            </td>
                                            <td className="py-4 px-4 text-center bg-primary/5">
                                                {typeof row.standard === 'boolean' ? (
                                                    row.standard ? (
                                                        <span className="inline-flex w-6 h-6 bg-green-100 rounded-full items-center justify-center">
                                                            <CheckIcon className="w-3 h-3 text-green-600" />
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex w-6 h-6 bg-gray-100 rounded-full items-center justify-center">
                                                            <span className="text-gray-400">—</span>
                                                        </span>
                                                    )
                                                ) : (
                                                    <span className="text-secondary font-medium">{row.standard}</span>
                                                )}
                                            </td>
                                            <td className="py-4 px-4 text-center">
                                                {typeof row.premium === 'boolean' ? (
                                                    row.premium ? (
                                                        <span className="inline-flex w-6 h-6 bg-green-100 rounded-full items-center justify-center">
                                                            <CheckIcon className="w-3 h-3 text-green-600" />
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex w-6 h-6 bg-gray-100 rounded-full items-center justify-center">
                                                            <span className="text-gray-400">—</span>
                                                        </span>
                                                    )
                                                ) : (
                                                    <span className="text-secondary font-medium">{row.premium}</span>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                {/* FAQ Section */}
                <section className="section-spacing">
                    <div className="container-custom max-w-3xl">
                        <h3 className="text-2xl font-bold text-secondary text-center mb-8">
                            Frequently Asked Questions
                        </h3>

                        <div className="space-y-4">
                            {faqs.map((faq, index) => (
                                <details
                                    key={index}
                                    className="bg-white rounded-xl border border-gray-100 overflow-hidden group"
                                >
                                    <summary className="flex items-center justify-between p-6 cursor-pointer font-medium text-secondary hover:text-primary transition-colors">
                                        {faq.question}
                                        <span className="text-2xl group-open:rotate-45 transition-transform">+</span>
                                    </summary>
                                    <div className="px-6 pb-6 text-gray2">
                                        {faq.answer}
                                    </div>
                                </details>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-20 bg-primary">
                    <div className="container-custom text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            Need a Custom Plan?
                        </h2>
                        <p className="text-white/80 max-w-2xl mx-auto mb-8">
                            Contact us for enterprise solutions tailored to your specific business needs.
                        </p>
                        <a href="/contact" className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors">
                            Contact Sales
                        </a>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
