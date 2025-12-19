'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Breadcrumb from '@/components/layout/Breadcrumb';
import {
    LocationIcon,
    PhoneIcon,
    EmailIcon,
    ClockIcon,
    FacebookIcon,
    TwitterIcon,
    LinkedInIcon,
    InstagramIcon
} from '@/components/ui/Icons';

export default function ContactPage() {
    const [isLoading, setIsLoading] = useState(true);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 300);
        return () => clearTimeout(timer);
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission
        console.log('Form submitted:', formData);
        alert('Thank you for your message! We will get back to you soon.');
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    };

    const contactInfo = [
        {
            icon: <LocationIcon className="w-6 h-6" />,
            title: 'Our Address',
            lines: ['123 Builder\'s Lane', 'Luxury City, LC 12345']
        },
        {
            icon: <PhoneIcon className="w-6 h-6" />,
            title: 'Call Us',
            lines: ['(555) 123-4567', '(555) 123-4568']
        },
        {
            icon: <EmailIcon className="w-6 h-6" />,
            title: 'Email Us',
            lines: ['info@westbrookhomes.com', 'sales@westbrookhomes.com']
        },
        {
            icon: <ClockIcon className="w-6 h-6" />,
            title: 'Working Hours',
            lines: ['Mon - Fri: 9:00 AM - 6:00 PM', 'Sat: 10:00 AM - 4:00 PM']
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
                title="Contact Us"
                currentPage="Contact"
                backgroundImage="/img/breadcrumb-bg.jpg"
            />

            <main>
                {/* Contact Info Section */}
                <section className="section-spacing">
                    <div className="container-custom">
                        <div className="text-center mb-12">
                            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                                Get in Touch
                            </span>
                            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
                                Start Building Your Dream Home
                            </h2>
                            <p className="text-gray2 max-w-2xl mx-auto">
                                Ready to begin your custom home journey? Contact us today to schedule a consultation with our design team.
                            </p>
                        </div>

                        {/* Contact Cards */}
                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                            {contactInfo.map((info, index) => (
                                <div
                                    key={index}
                                    className="text-center p-6 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300 group"
                                >
                                    <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                        {info.icon}
                                    </div>
                                    <h3 className="font-semibold text-secondary mb-2">{info.title}</h3>
                                    {info.lines.map((line, idx) => (
                                        <p key={idx} className="text-gray2 text-sm">{line}</p>
                                    ))}
                                </div>
                            ))}
                        </div>

                        {/* Contact Form & Map */}
                        <div className="grid lg:grid-cols-2 gap-8">
                            {/* Contact Form */}
                            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
                                <h3 className="text-2xl font-bold text-secondary mb-6">Send Us a Message</h3>

                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div className="grid md:grid-cols-2 gap-5">
                                        <div>
                                            <label className="block text-sm font-medium text-secondary mb-2">
                                                Your Name *
                                            </label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                placeholder="John Doe"
                                                required
                                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary transition-colors"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-secondary mb-2">
                                                Your Email *
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                placeholder="john@example.com"
                                                required
                                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary transition-colors"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-5">
                                        <div>
                                            <label className="block text-sm font-medium text-secondary mb-2">
                                                Phone Number
                                            </label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                placeholder="+1 234 567 890"
                                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary transition-colors"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-secondary mb-2">
                                                Subject *
                                            </label>
                                            <input
                                                type="text"
                                                name="subject"
                                                value={formData.subject}
                                                onChange={handleChange}
                                                placeholder="How can we help?"
                                                required
                                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary transition-colors"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-secondary mb-2">
                                            Your Message *
                                        </label>
                                        <textarea
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            placeholder="Write your message here..."
                                            rows="5"
                                            required
                                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary transition-colors resize-none"
                                        />
                                    </div>

                                    <button type="submit" className="btn-primary w-full md:w-auto">
                                        Send Message
                                    </button>
                                </form>
                            </div>

                            {/* Map */}
                            <div className="rounded-2xl overflow-hidden h-[400px] lg:h-auto">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387193.30591910525!2d-74.25986548248684!3d40.69714941932609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0, minHeight: '400px' }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Follow Us Section */}
                <section className="py-16 bg-gray-50">
                    <div className="container-custom">
                        <div className="text-center">
                            <h3 className="text-2xl font-bold text-secondary mb-4">Follow Us</h3>
                            <p className="text-gray2 mb-6">Stay connected with us on social media</p>
                            <div className="flex items-center justify-center gap-4">
                                <a
                                    href="#"
                                    className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-gray2 hover:bg-primary hover:text-white transition-all duration-300 shadow-sm"
                                >
                                    <FacebookIcon className="w-5 h-5" />
                                </a>
                                <a
                                    href="#"
                                    className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-gray2 hover:bg-primary hover:text-white transition-all duration-300 shadow-sm"
                                >
                                    <TwitterIcon className="w-5 h-5" />
                                </a>
                                <a
                                    href="#"
                                    className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-gray2 hover:bg-primary hover:text-white transition-all duration-300 shadow-sm"
                                >
                                    <LinkedInIcon className="w-5 h-5" />
                                </a>
                                <a
                                    href="#"
                                    className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-gray2 hover:bg-primary hover:text-white transition-all duration-300 shadow-sm"
                                >
                                    <InstagramIcon className="w-5 h-5" />
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
