import Link from 'next/link';
import Image from 'next/image';
import { footerLinks, socialLinks } from '@/data/navigation';
import { FacebookIcon, TwitterIcon, InstagramIcon, LinkedInIcon, HomeIcon } from '@/components/ui/Icons';
import { companyInfo } from '@/data/content';

const SocialIcon = ({ icon }) => {
    switch (icon) {
        case 'facebook':
            return <FacebookIcon className="w-4 h-4" />;
        case 'twitter':
            return <TwitterIcon className="w-4 h-4" />;
        case 'instagram':
            return <InstagramIcon className="w-4 h-4" />;
        case 'linkedin':
            return <LinkedInIcon className="w-4 h-4" />;
        default:
            return null;
    }
};

export default function Footer() {
    return (
        <footer className="bg-secondary relative overflow-hidden">
            {/* Footer Top */}
            <div className="section-spacing pb-10 lg:pb-16">
                <div className="container-custom">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
                        {/* About Section */}
                        <div className="lg:col-span-2">
                            <Link href="/" className="inline-flex items-center gap-2 mb-4">
                                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                                    <HomeIcon className="w-6 h-6 text-white" />
                                </div>
                                <span className="font-bold text-2xl text-white">
                                    Westbrook
                                </span>
                            </Link>
                            <p className="text-white/70 text-sm leading-relaxed mb-5">
                                {companyInfo.description}
                            </p>
                            <div className="space-y-2 mb-5">
                                <p className="text-white/70 text-sm">
                                    <span className="text-white font-medium">Phone:</span> {companyInfo.phone}
                                </p>
                                <p className="text-white/70 text-sm">
                                    <span className="text-white font-medium">Email:</span> {companyInfo.email}
                                </p>
                            </div>
                            <div className="flex gap-3">
                                {socialLinks.map((social) => (
                                    <a
                                        key={social.name}
                                        href={social.href}
                                        className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-primary transition-colors"
                                    >
                                        <SocialIcon icon={social.icon} />
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Services */}
                        <div>
                            <h4 className="font-bold text-xs uppercase tracking-wider text-white mb-4">
                                Services
                            </h4>
                            <ul className="space-y-2">
                                {footerLinks.services.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-white/70 hover:text-primary transition-colors"
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Company */}
                        <div>
                            <h4 className="font-bold text-xs uppercase tracking-wider text-white mb-4">
                                Company
                            </h4>
                            <ul className="space-y-2">
                                {footerLinks.company.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-white/70 hover:text-primary transition-colors"
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Support */}
                        <div>
                            <h4 className="font-bold text-xs uppercase tracking-wider text-white mb-4">
                                Support
                            </h4>
                            <ul className="space-y-2">
                                {footerLinks.support.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-white/70 hover:text-primary transition-colors"
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Bottom */}
            <div className="py-5 border-t border-white/10">
                <div className="container-custom">
                    <p className="text-center text-sm text-white/60">
                        &copy; {new Date().getFullYear()} Westbrook Homes. All rights reserved
                    </p>
                </div>
            </div>

            {/* Decorative Images */}
            <div className="absolute bottom-0 left-0 w-[200px] lg:w-[300px] opacity-10 pointer-events-none">
                <div className="w-full h-[200px] lg:h-[300px] bg-gradient-to-tr from-primary to-transparent rounded-full blur-3xl" />
            </div>
            <div className="absolute bottom-0 right-0 w-[200px] lg:w-[300px] opacity-10 pointer-events-none">
                <div className="w-full h-[200px] lg:h-[300px] bg-gradient-to-tl from-primary to-transparent rounded-full blur-3xl" />
            </div>
        </footer>
    );
}
