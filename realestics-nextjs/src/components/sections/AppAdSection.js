import Image from 'next/image';
import Link from 'next/link';
import { PhoneIcon, MailIcon, HomeIcon } from '@/components/ui/Icons';
import { companyInfo } from '@/data/content';

export default function AppAdSection() {
    return (
        <section className="py-16 lg:py-24 bg-gradient-to-br from-primary/10 to-secondary/5 relative overflow-hidden">
            <div className="container-custom">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    {/* Content */}
                    <div className="lg:col-span-7">
                        <span className="section-subtitle">Start Your Journey</span>
                        <h2 className="section-title mb-6">
                            Ready to Build Your{' '}
                            <span className="text-primary">Dream Home?</span>
                        </h2>
                        <p className="text-gray2 mb-8 max-w-xl">
                            Contact us today to schedule a consultation and take the first step toward making your dream home a reality.
                        </p>

                        {/* Contact Info */}
                        <div className="space-y-4 mb-8">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                                    <PhoneIcon className="w-5 h-5" />
                                </div>
                                <div>
                                    <span className="block text-sm text-gray2">Call Us</span>
                                    <span className="font-semibold text-secondary">{companyInfo.phone}</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                                    <MailIcon className="w-5 h-5" />
                                </div>
                                <div>
                                    <span className="block text-sm text-gray2">Email Us</span>
                                    <span className="font-semibold text-secondary">{companyInfo.email}</span>
                                </div>
                            </div>
                        </div>

                        {/* CTA Button */}
                        <Link href="/contact" className="btn-primary">
                            Schedule Consultation
                        </Link>
                    </div>

                    {/* Image */}
                    <div className="lg:col-span-5 relative">
                        <div className="relative aspect-square max-w-md mx-auto">
                            <div className="absolute inset-0 bg-primary/20 rounded-3xl transform rotate-6"></div>
                            <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl">
                                <Image
                                    src="/img/project-1.jpg"
                                    alt="Westbrook Custom Home"
                                    width={500}
                                    height={500}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            {/* Badge */}
                            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
                                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white">
                                    <HomeIcon className="w-6 h-6" />
                                </div>
                                <div>
                                    <span className="block text-2xl font-bold text-secondary">250+</span>
                                    <span className="text-sm text-gray2">Homes Built</span>
                                </div>
                            </div>
                        </div>

                        {/* Decorative Element */}
                        <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
                    </div>
                </div>
            </div>

            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
                <div className="absolute -top-1/2 -left-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full" />
            </div>
        </section>
    );
}
