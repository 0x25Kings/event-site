import { Link, usePage } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import type { SharedData } from '@/types';

interface NavbarProps {
    transparent?: boolean;
}

export default function Navbar({ transparent = false }: NavbarProps) {
    const { auth } = usePage<SharedData>().props;
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navClasses = transparent && !isScrolled
        ? 'bg-transparent text-white'
        : 'bg-white/95 backdrop-blur-md text-gray-900 shadow-sm';

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Events', href: '/events' },
        { name: 'About', href: '/about' },
        { name: 'Submit Event', href: '/submit-event' },
        { name: 'Contact', href: '/contact' },
    ];

    const categories = [
        { name: 'Festivals', href: '/events?category=festivals' },
        { name: 'Music & Concerts', href: '/events?category=music' },
        { name: 'Food & Drinks', href: '/events?category=food' },
        { name: 'Business', href: '/events?category=business' },
        { name: 'Sports', href: '/events?category=sports' },
        { name: 'Nightlife', href: '/events?category=nightlife' },
        { name: 'Cultural', href: '/events?category=cultural' },
    ];

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navClasses}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 lg:h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2">
                        <span className="text-xl lg:text-2xl font-bold font-display tracking-tight">
                            Cebu Events
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-sm font-medium hover:text-cebu-gold transition-colors duration-200"
                            >
                                {link.name}
                            </Link>
                        ))}
                        
                        {/* Categories Dropdown */}
                        <div className="relative group">
                            <button className="flex items-center text-sm font-medium hover:text-cebu-gold transition-colors duration-200">
                                Categories
                                <ChevronDown className="ml-1 h-4 w-4" />
                            </button>
                            <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                                {categories.map((category) => (
                                    <Link
                                        key={category.name}
                                        href={category.href}
                                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-cebu-gold/10 hover:text-cebu-gold transition-colors"
                                    >
                                        {category.name}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </nav>

                    {/* Auth Buttons */}
                    <div className="hidden lg:flex items-center space-x-4">
                        {auth?.user ? (
                            <Link
                                href="/dashboard"
                                className="px-4 py-2 text-sm font-medium bg-cebu-gold text-gray-900 rounded-full hover:bg-cebu-gold/90 transition-colors"
                            >
                                Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="text-sm font-medium hover:text-cebu-gold transition-colors"
                                >
                                    Log in
                                </Link>
                                <Link
                                    href="/register"
                                    className="px-4 py-2 text-sm font-medium bg-cebu-gold text-gray-900 rounded-full hover:bg-cebu-gold/90 transition-colors"
                                >
                                    Sign up
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden p-2"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? (
                            <X className="h-6 w-6" />
                        ) : (
                            <Menu className="h-6 w-6" />
                        )}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="lg:hidden bg-white text-gray-900 rounded-b-lg shadow-lg py-4 px-4 space-y-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="block py-2 text-base font-medium hover:text-cebu-gold transition-colors"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="border-t pt-4 mt-4">
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                                Categories
                            </p>
                            {categories.map((category) => (
                                <Link
                                    key={category.name}
                                    href={category.href}
                                    className="block py-2 text-sm text-gray-600 hover:text-cebu-gold transition-colors"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {category.name}
                                </Link>
                            ))}
                        </div>
                        <div className="border-t pt-4 flex flex-col space-y-2">
                            {auth?.user ? (
                                <Link
                                    href="/dashboard"
                                    className="w-full py-2 text-center font-medium bg-cebu-gold text-gray-900 rounded-full"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href="/login"
                                        className="w-full py-2 text-center font-medium border border-gray-300 rounded-full"
                                    >
                                        Log in
                                    </Link>
                                    <Link
                                        href="/register"
                                        className="w-full py-2 text-center font-medium bg-cebu-gold text-gray-900 rounded-full"
                                    >
                                        Sign up
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
}
