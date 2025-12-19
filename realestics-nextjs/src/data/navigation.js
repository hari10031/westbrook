// Site navigation data
export const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    {
        name: 'Portfolio',
        href: '#',
        children: [
            { name: 'Featured Homes', href: '/projects' },
            { name: 'Home Details', href: '/project-details' },
        ],
    },
    {
        name: 'Services',
        href: '#',
        children: [
            { name: 'Our Services', href: '/services' },
            { name: 'Service Details', href: '/service-details' },
            { name: 'Building Process', href: '/how-it-works' },
            { name: 'Pricing', href: '/pricing' },
        ],
    },
    {
        name: 'Company',
        href: '#',
        children: [
            { name: 'Our Team', href: '/team' },
            { name: 'Team Member', href: '/team-details' },
            { name: 'Blog', href: '/blog' },
            { name: 'Blog Details', href: '/blog-details' },
        ],
    },
    { name: 'Contact', href: '/contact' },
];

// Footer links data
export const footerLinks = {
    services: [
        { name: 'Custom Design', href: '/services' },
        { name: 'Premium Quality', href: '/services' },
        { name: 'Interior Design', href: '/services' },
        { name: 'Smart Home', href: '/services' },
    ],
    portfolio: [
        { name: 'Featured Homes', href: '/projects' },
        { name: 'Recent Projects', href: '/projects' },
    ],
    company: [
        { name: 'About Us', href: '/about' },
        { name: 'Our Team', href: '/team' },
        { name: 'Building Process', href: '/how-it-works' },
    ],
    support: [
        { name: 'Contact Us', href: '/contact' },
        { name: 'FAQ', href: '#' },
        { name: 'Privacy Policy', href: '#' },
    ],
    about: [
        { name: 'Company', href: '/about' },
        { name: 'Building Process', href: '/how-it-works' },
        { name: 'Contact', href: '/contact' },
        { name: 'Careers', href: '#' },
    ],
    resources: [
        { name: 'Blog', href: '/blog' },
        { name: 'Guide', href: '#' },
        { name: 'FAQ', href: '#' },
        { name: 'Help Center', href: '#' },
    ],
};

// Social links
export const socialLinks = [
    { name: 'Facebook', href: '#', icon: 'facebook' },
    { name: 'Instagram', href: '#', icon: 'instagram' },
    { name: 'Twitter', href: '#', icon: 'twitter' },
    { name: 'LinkedIn', href: '#', icon: 'linkedin' },
];
