// Services data - Westbrook Homes
export const services = [
    {
        id: 1,
        title: 'Custom Design',
        description: 'Every home is uniquely designed to match your lifestyle and vision. Our architects work closely with you to create your dream home.',
        icon: 'design',
    },
    {
        id: 2,
        title: 'Premium Quality',
        description: 'We use only the finest materials and work with skilled craftsmen to ensure exceptional quality in every detail.',
        icon: 'quality',
    },
    {
        id: 3,
        title: 'Personalized Service',
        description: 'From concept to completion, we\'re with you every step of the way with dedicated project management.',
        icon: 'service',
    },
    {
        id: 4,
        title: 'Interior Design',
        description: 'Our in-house designers create stunning interiors that perfectly complement your home\'s architecture.',
        icon: 'interior',
    },
    {
        id: 5,
        title: 'Landscape Architecture',
        description: 'Beautiful outdoor spaces designed to enhance your lifestyle and increase your property\'s value.',
        icon: 'landscape',
    },
    {
        id: 6,
        title: 'Smart Home Integration',
        description: 'Cutting-edge technology seamlessly integrated into your home for comfort, security, and efficiency.',
        icon: 'smart',
    },
];

// Testimonials data
export const testimonials = [
    {
        id: 1,
        name: 'Michael & Sarah Johnson',
        role: 'Homeowner, Beverly Hills',
        image: '/img/reviewer-img-1.png',
        rating: 5,
        text: 'Westbrook Homes exceeded every expectation. From the initial consultation to move-in day, they made building our dream home an absolute pleasure. The attention to detail is remarkable.',
    },
    {
        id: 2,
        name: 'David Chen',
        role: 'Homeowner, Malibu',
        image: '/img/reviewer-img-2.png',
        rating: 5,
        text: 'The craftsmanship in our home is outstanding. Every corner reflects quality and thoughtful design. We couldn\'t be happier with our decision to build with Westbrook.',
    },
    {
        id: 3,
        name: 'Jennifer Williams',
        role: 'Homeowner, Santa Monica',
        image: '/img/reviewer-img-3.png',
        rating: 5,
        text: 'Working with Westbrook was like having a partner who truly understood our vision. They transformed our ideas into a stunning reality that we\'re proud to call home.',
    },
];

// Blog posts data
export const blogPosts = [
    {
        id: 1,
        title: '2024 Luxury Home Design Trends You Need to Know',
        excerpt: 'Discover the latest trends in luxury home design, from sustainable materials to smart home technology integration.',
        image: '/img/blog-1.jpg',
        author: 'Design Team',
        date: 'Dec 15, 2024',
        slug: 'luxury-home-design-trends-2024',
    },
    {
        id: 2,
        title: 'How to Choose the Perfect Location for Your Custom Home',
        excerpt: 'Location is everything. Learn what factors to consider when selecting the ideal lot for your dream home.',
        image: '/img/blog-2.jpg',
        author: 'Real Estate Team',
        date: 'Dec 10, 2024',
        slug: 'choosing-perfect-location',
    },
    {
        id: 3,
        title: 'The Benefits of Building a Custom Home vs. Buying',
        excerpt: 'Explore why more families are choosing to build custom homes and the long-term benefits of this investment.',
        image: '/img/blog-3.jpg',
        author: 'Building Team',
        date: 'Dec 5, 2024',
        slug: 'benefits-custom-home-building',
    },
];

// Partners data
export const partners = [
    { id: 1, name: 'Luxury Living', logo: '/img/partner-1.png' },
    { id: 2, name: 'Premium Materials', logo: '/img/partner-2.png' },
    { id: 3, name: 'Elite Design', logo: '/img/partner-3.png' },
    { id: 4, name: 'Smart Home Tech', logo: '/img/partner-4.png' },
    { id: 5, name: 'Green Building', logo: '/img/partner-5.png' },
    { id: 6, name: 'Master Craftsmen', logo: '/img/partner-6.png' },
];

// Team members data
export const teamMembers = [
    {
        id: 1,
        name: 'Robert Westbrook',
        role: 'Founder & CEO',
        image: '/img/team-1.jpg',
        social: {
            facebook: '#',
            twitter: '#',
            linkedin: '#',
            instagram: '#',
        },
    },
    {
        id: 2,
        name: 'Emily Martinez',
        role: 'Lead Architect',
        image: '/img/team-2.jpg',
        social: {
            facebook: '#',
            twitter: '#',
            linkedin: '#',
            instagram: '#',
        },
    },
    {
        id: 3,
        name: 'James Anderson',
        role: 'Interior Design Director',
        image: '/img/team-3.jpg',
        social: {
            facebook: '#',
            twitter: '#',
            linkedin: '#',
            instagram: '#',
        },
    },
    {
        id: 4,
        name: 'Sarah Thompson',
        role: 'Project Manager',
        image: '/img/team-1.jpg',
        social: {
            facebook: '#',
            twitter: '#',
            linkedin: '#',
            instagram: '#',
        },
    },
];

// Pricing plans data
export const pricingPlans = [
    {
        id: 1,
        name: 'Essential',
        price: 350,
        period: 'sq ft',
        features: [
            'Standard floor plans',
            'Quality materials',
            'Project management',
            'Basic finishes',
            '1-year warranty',
        ],
        popular: false,
    },
    {
        id: 2,
        name: 'Premium',
        price: 450,
        period: 'sq ft',
        features: [
            'Custom floor plans',
            'Premium materials',
            'Dedicated manager',
            'Designer finishes',
            'Smart home basics',
            '2-year warranty',
        ],
        popular: true,
    },
    {
        id: 3,
        name: 'Luxury',
        price: 600,
        period: 'sq ft',
        features: [
            'Fully custom design',
            'Luxury materials',
            'Concierge service',
            'High-end finishes',
            'Full smart home',
            'Interior design',
            '5-year warranty',
        ],
        popular: false,
    },
];

// Stats data
export const stats = [
    { value: '250+', label: 'Homes Built' },
    { value: '25+', label: 'Years Experience' },
    { value: '98%', label: 'Client Satisfaction' },
];

// Facilities data
export const facilities = [
    'Premium quality materials and finishes',
    'Energy-efficient construction methods',
    'Smart home technology integration',
    'Custom landscape design',
    'Dedicated project management',
    'Post-construction support',
];

// Building Process Steps
export const buildingProcess = [
    {
        step: 1,
        title: 'Consultation',
        description: 'We begin by understanding your vision, lifestyle, and requirements for your dream home.'
    },
    {
        step: 2,
        title: 'Design',
        description: 'Our team creates detailed plans and 3D renderings to bring your vision to life.'
    },
    {
        step: 3,
        title: 'Construction',
        description: 'Expert craftsmen build your home with precision and attention to every detail.'
    },
    {
        step: 4,
        title: 'Move In',
        description: 'We complete final inspections and hand you the keys to your beautiful new home.'
    },
];

// Company Info
export const companyInfo = {
    name: 'Westbrook Homes',
    tagline: 'Crafting Luxury Custom Homes',
    description: 'Where exceptional craftsmanship meets timeless design. We build homes that reflect your vision and stand the test of time.',
    phone: '(555) 123-4567',
    email: 'info@westbrookhomes.com',
    address: '123 Builder\'s Lane, Luxury City, LC 12345',
};
