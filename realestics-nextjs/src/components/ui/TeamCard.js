import Link from 'next/link';
import Image from 'next/image';
import { FacebookIcon, TwitterIcon, InstagramIcon, LinkedInIcon } from '@/components/ui/Icons';

export default function TeamCard({ member }) {
    const { name, role, image, social } = member;

    return (
        <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
            {/* Image */}
            <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                    src={image}
                    alt={name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Social Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-5 flex justify-center gap-3">
                        {social.facebook && (
                            <a
                                href={social.facebook}
                                className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-colors"
                            >
                                <FacebookIcon className="w-4 h-4" />
                            </a>
                        )}
                        {social.twitter && (
                            <a
                                href={social.twitter}
                                className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-colors"
                            >
                                <TwitterIcon className="w-4 h-4" />
                            </a>
                        )}
                        {social.instagram && (
                            <a
                                href={social.instagram}
                                className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-colors"
                            >
                                <InstagramIcon className="w-4 h-4" />
                            </a>
                        )}
                        {social.linkedin && (
                            <a
                                href={social.linkedin}
                                className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-colors"
                            >
                                <LinkedInIcon className="w-4 h-4" />
                            </a>
                        )}
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="p-5 text-center">
                <Link
                    href="/team-details"
                    className="text-lg font-bold text-secondary hover:text-primary transition-colors"
                >
                    {name}
                </Link>
                <p className="text-sm text-gray2 mt-1">{role}</p>
            </div>
        </div>
    );
}
