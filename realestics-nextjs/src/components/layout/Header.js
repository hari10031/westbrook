'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { navigation } from '@/data/navigation';
import {
    SearchIcon,
    UserIcon,
    HomeIcon,
    MenuIcon,
    CloseIcon,
    ChevronDownIcon
} from '@/components/ui/Icons';

export default function Header({ isHome = false }) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 80);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleDropdown = (name) => {
        setActiveDropdown(activeDropdown === name ? null : name);
    };

    return (
        <>
            {/* Search Modal */}
            <div
                className={`fixed inset-0 z-[100] bg-secondary/95 flex items-center justify-center transition-all duration-300 ${isSearchOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                    }`}
            >
                <button
                    onClick={() => setIsSearchOpen(false)}
                    className="absolute top-6 right-6 text-white hover:text-primary transition-colors"
                >
                    <CloseIcon className="w-8 h-8" />
                </button>

                <form className="w-full max-w-2xl px-4">
                    <div className="relative">
                        <input
                            type="search"
                            placeholder="Search Here"
                            className="w-full h-14 lg:h-16 px-6 pr-14 text-lg bg-white rounded-full outline-none focus:ring-2 focus:ring-primary"
                        />
                        <button
                            type="submit"
                            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center hover:bg-secondary transition-colors"
                        >
                            <SearchIcon className="w-5 h-5" />
                        </button>
                    </div>
                </form>
            </div>

            {/* Header */}
            <header
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                    ? 'bg-white shadow-lg py-2'
                    : isHome
                        ? 'bg-transparent py-4'
                        : 'bg-white shadow-sm py-4'
                    }`}
            >
                <div className="container-custom">
                    <div className="flex items-center justify-between">
                        {/* Logo */}
                        <Link href="/" className="relative z-10">
                            <div className="flex items-center gap-2">
                                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                                    <HomeIcon className={`w-6 h-6 ${isScrolled || !isHome ? 'text-white' : 'text-white'}`} />
                                </div>
                                <span className={`font-bold text-xl lg:text-2xl ${isScrolled || !isHome ? 'text-secondary' : 'text-white'}`}>
                                    Westbrook
                                </span>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
                            {navigation.map((item) => (
                                <div key={item.name} className="relative group">
                                    {item.children ? (
                                        <>
                                            <button
                                                className={`flex items-center gap-1 font-medium transition-colors ${isScrolled || !isHome ? 'text-secondary hover:text-primary' : 'text-white hover:text-primary'
                                                    }`}
                                            >
                                                {item.name}
                                                <ChevronDownIcon className="w-4 h-4 transition-transform group-hover:rotate-180" />
                                            </button>

                                            {/* Dropdown */}
                                            <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                                                <div className="bg-white rounded-lg shadow-xl py-2 min-w-[180px]">
                                                    {item.children.map((child) => (
                                                        <Link
                                                            key={child.name}
                                                            href={child.href}
                                                            className="block px-4 py-2 text-secondary hover:text-primary hover:bg-gray-50 transition-colors"
                                                        >
                                                            {child.name}
                                                        </Link>
                                                    ))}
                                                </div>
                                            </div>
                                        </>
                                    ) : (
                                        <Link
                                            href={item.href}
                                            className={`font-medium transition-colors ${isScrolled || !isHome ? 'text-secondary hover:text-primary' : 'text-white hover:text-primary'
                                                }`}
                                        >
                                            {item.name}
                                        </Link>
                                    )}
                                </div>
                            ))}
                        </nav>

                        {/* Actions */}
                        <div className="flex items-center gap-3 lg:gap-4">
                            <button
                                onClick={() => setIsSearchOpen(true)}
                                className={`p-2 rounded-full transition-colors ${isScrolled || !isHome ? 'text-secondary hover:text-primary' : 'text-white hover:text-primary'
                                    }`}
                            >
                                <SearchIcon className="w-5 h-5" />
                            </button>

                            <button
                                className={`hidden sm:flex p-2 rounded-full transition-colors ${isScrolled || !isHome ? 'text-secondary hover:text-primary' : 'text-white hover:text-primary'
                                    }`}
                            >
                                <UserIcon className="w-5 h-5" />
                            </button>

                            <Link
                                href="#"
                                className="hidden md:flex btn-primary"
                            >
                                <HomeIcon className="w-4 h-4" />
                                <span>Add Property</span>
                            </Link>

                            {/* Mobile Menu Button */}
                            <button
                                onClick={() => setIsMobileMenuOpen(true)}
                                className={`lg:hidden p-2 rounded-full transition-colors ${isScrolled || !isHome ? 'text-secondary hover:text-primary' : 'text-white hover:text-primary'
                                    }`}
                            >
                                <MenuIcon className="w-6 h-6" />
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Mobile Menu Sidebar */}
            <div
                className={`fixed inset-0 z-[100] lg:hidden transition-all duration-300 ${isMobileMenuOpen ? 'visible' : 'invisible'
                    }`}
            >
                {/* Overlay */}
                <div
                    className={`absolute inset-0 bg-black/50 transition-opacity ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0'
                        }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                />

                {/* Sidebar */}
                <div
                    className={`absolute right-0 top-0 h-full w-full max-w-sm bg-white shadow-2xl transition-transform duration-300 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
                        }`}
                >
                    {/* Sidebar Header */}
                    <div className="flex items-center justify-between p-5 border-b">
                        <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
                            <Image
                                src="/img/logo.svg"
                                alt="Realestics Logo"
                                width={120}
                                height={40}
                            />
                        </Link>
                        <button
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="p-2 text-secondary hover:text-primary transition-colors"
                        >
                            <CloseIcon className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Mobile Navigation */}
                    <nav className="p-5 overflow-y-auto max-h-[calc(100vh-200px)]">
                        {navigation.map((item) => (
                            <div key={item.name} className="border-b border-gray-100 last:border-0">
                                {item.children ? (
                                    <div>
                                        <button
                                            onClick={() => toggleDropdown(item.name)}
                                            className="flex items-center justify-between w-full py-3 font-medium text-secondary hover:text-primary transition-colors"
                                        >
                                            {item.name}
                                            <ChevronDownIcon
                                                className={`w-4 h-4 transition-transform ${activeDropdown === item.name ? 'rotate-180' : ''
                                                    }`}
                                            />
                                        </button>

                                        <div
                                            className={`overflow-hidden transition-all duration-300 ${activeDropdown === item.name ? 'max-h-96' : 'max-h-0'
                                                }`}
                                        >
                                            {item.children.map((child) => (
                                                <Link
                                                    key={child.name}
                                                    href={child.href}
                                                    onClick={() => setIsMobileMenuOpen(false)}
                                                    className="block py-2 pl-4 text-gray2 hover:text-primary transition-colors"
                                                >
                                                    {child.name}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                ) : (
                                    <Link
                                        href={item.href}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="block py-3 font-medium text-secondary hover:text-primary transition-colors"
                                    >
                                        {item.name}
                                    </Link>
                                )}
                            </div>
                        ))}
                    </nav>

                    {/* Sidebar Footer */}
                    <div className="absolute bottom-0 left-0 right-0 p-5 border-t bg-gray-50">
                        <p className="text-sm text-gray2 mb-3">Follow us</p>
                        <div className="flex gap-3">
                            {['facebook', 'twitter', 'instagram', 'linkedin'].map((social) => (
                                <a
                                    key={social}
                                    href="#"
                                    className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-colors shadow-sm"
                                >
                                    <span className="sr-only">{social}</span>
                                    <div className="w-4 h-4 bg-current rounded-sm opacity-70" />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
