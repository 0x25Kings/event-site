import { Link } from '@inertiajs/react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { name: 'Home', href: '/' },
        { name: 'Events', href: '/events' },
        { name: 'About Us', href: '/about' },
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
    ];

    const socialLinks = [
        { name: 'Facebook', icon: Facebook, href: 'https://facebook.com' },
        { name: 'Instagram', icon: Instagram, href: 'https://instagram.com' },
        { name: 'Twitter', icon: Twitter, href: 'https://twitter.com' },
    ];

    return (
        <footer className="bg-gray-900 text-gray-300">
            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="inline-block mb-4">
                            <span className="text-2xl font-bold text-white font-display">
                                Cebu Events
                            </span>
                        </Link>
                        <p className="text-sm text-gray-400 mb-6 leading-relaxed">
                            Your ultimate guide to discovering the best events in Cebu City and beyond. 
                            From festivals to concerts, we've got you covered!
                        </p>
                        <div className="flex space-x-4">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 bg-gray-800 rounded-full hover:bg-cebu-gold hover:text-gray-900 transition-colors duration-200"
                                    aria-label={social.name}
                                >
                                    <social.icon className="h-5 w-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm hover:text-cebu-gold transition-colors duration-200"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Event Categories</h3>
                        <ul className="space-y-3">
                            {categories.map((category) => (
                                <li key={category.name}>
                                    <Link
                                        href={category.href}
                                        className="text-sm hover:text-cebu-gold transition-colors duration-200"
                                    >
                                        {category.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start space-x-3">
                                <MapPin className="h-5 w-5 text-cebu-gold flex-shrink-0 mt-0.5" />
                                <span className="text-sm">
                                    Cebu City, Cebu<br />
                                    Philippines 6000
                                </span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail className="h-5 w-5 text-cebu-gold flex-shrink-0" />
                                <a
                                    href="mailto:hello@cebuevents.ph"
                                    className="text-sm hover:text-cebu-gold transition-colors"
                                >
                                    hello@cebuevents.ph
                                </a>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Phone className="h-5 w-5 text-cebu-gold flex-shrink-0" />
                                <a
                                    href="tel:+63321234567"
                                    className="text-sm hover:text-cebu-gold transition-colors"
                                >
                                    +63 32 123 4567
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                        <p className="text-sm text-gray-500">
                            © {currentYear} Cebu Events. All rights reserved.
                        </p>
                        <div className="flex space-x-6">
                            <Link href="/privacy" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
                                Privacy Policy
                            </Link>
                            <Link href="/terms" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
                                Terms of Service
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
