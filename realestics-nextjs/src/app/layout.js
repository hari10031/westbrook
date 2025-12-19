import '@/styles/globals.css';
import { Plus_Jakarta_Sans } from 'next/font/google';

const plusJakarta = Plus_Jakarta_Sans({
    subsets: ['latin'],
    variable: '--font-primary',
    display: 'swap',
});

export const metadata = {
    title: 'Westbrook Homes - Luxury Custom Home Builder',
    description: 'Crafting luxury custom homes since 1999. Where exceptional craftsmanship meets timeless design.',
    keywords: 'custom homes, luxury homes, home builder, custom design, premium quality, California homes',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" className={plusJakarta.variable}>
            <body className="font-primary antialiased">
                {children}
            </body>
        </html>
    );
}
