import { Head, Link } from '@inertiajs/react';
import { ArrowRight, ChevronDown, Calendar, MapPin, Users, Star } from 'lucide-react';
import { useState, useEffect, useCallback } from 'react';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import EventCard from '@/components/public/EventCard';
import type { Event } from '@/types/events';

// Background images for slideshow
const backgroundImages = [
    '/images/background/bg.jpg',
    '/images/background/bg 2.webp',
    '/images/background/bg 3.avif',
    '/images/background/bg 4.webp',
    '/images/background/bg 5.webp',
    '/images/background/bg 6.jpg',
    '/images/background/bg 7.webp',
];

// Sample event data - replace with real data from backend
const sampleEvents: Event[] = [
    {
        id: 1,
        title: 'Sinulog Festival 2026',
        slug: 'sinulog-festival-2026',
        description: 'The grandest festival in the Visayas celebrating the Sto. Niño',
        date: '2026-01-19',
        time: '8:00 AM',
        venue: 'Cebu City Sports Center',
        address: 'Osmeña Boulevard',
        city: 'Cebu City',
        category: { id: 1, name: 'Festival', slug: 'festivals', icon: '🎭' },
        image: '/images/Tourest Spot/Magellans-Cross-700x394.jpg',
        is_free: true,
        organizer: { id: 1, name: 'Cebu City Government', email: 'info@cebucity.gov.ph' },
        featured: true,
        trending: true,
        status: 'upcoming',
        created_at: '2025-01-01',
        updated_at: '2025-01-01',
    },
    {
        id: 2,
        title: 'Cebu Food Festival',
        slug: 'cebu-food-festival',
        description: 'A celebration of Cebuano cuisine and culinary heritage',
        date: '2026-02-15',
        time: '10:00 AM',
        venue: 'Ayala Center Cebu',
        address: 'Cardinal Rosales Ave',
        city: 'Cebu City',
        category: { id: 2, name: 'Food', slug: 'food', icon: '🍖' },
        image: '/images/Tourest Spot/Colon-Street-Marker-700x525.jpeg',
        is_free: false,
        price: 250,
        organizer: { id: 2, name: 'Cebu Foodies', email: 'hello@cebufoodies.com' },
        featured: true,
        trending: true,
        status: 'upcoming',
        created_at: '2025-01-01',
        updated_at: '2025-01-01',
    },
    {
        id: 3,
        title: 'Sunset Beach Party',
        slug: 'sunset-beach-party',
        description: 'Dance the night away at Mactan Island',
        date: '2026-02-28',
        time: '5:00 PM',
        venue: 'Mactan Beach Resort',
        address: 'Mactan Island',
        city: 'Lapu-Lapu City',
        category: { id: 3, name: 'Nightlife', slug: 'nightlife', icon: '🎉' },
        image: '/images/Tourest Spot/Malapascua-Island-by-Sean-Robertson-via-Unsplash-700x438.jpg',
        is_free: false,
        price: 500,
        price_max: 1500,
        organizer: { id: 3, name: 'Beach Events Co', email: 'info@beachevents.ph' },
        featured: false,
        trending: true,
        status: 'upcoming',
        created_at: '2025-01-01',
        updated_at: '2025-01-01',
    },
    {
        id: 4,
        title: 'Cebu Business Summit 2026',
        slug: 'cebu-business-summit-2026',
        description: 'Connect with top business leaders in the Visayas',
        date: '2026-03-10',
        time: '9:00 AM',
        venue: 'Radisson Blu Cebu',
        address: 'Cebu Business Park',
        city: 'Cebu City',
        category: { id: 4, name: 'Business', slug: 'business', icon: '💼' },
        image: '/images/Tourest Spot/Cebu-Provincial-Capitol-700x525.jpeg',
        is_free: false,
        price: 2500,
        organizer: { id: 4, name: 'Cebu Chamber of Commerce', email: 'info@cebuchamber.com' },
        featured: false,
        trending: false,
        status: 'upcoming',
        created_at: '2025-01-01',
        updated_at: '2025-01-01',
    },
    {
        id: 5,
        title: 'Heritage Walking Tour',
        slug: 'heritage-walking-tour',
        description: 'Explore the historic streets of downtown Cebu',
        date: '2026-02-08',
        time: '7:00 AM',
        venue: 'Fort San Pedro',
        address: 'A. Pigafetta Street',
        city: 'Cebu City',
        category: { id: 5, name: 'Cultural', slug: 'cultural', icon: '🏛️' },
        image: '/images/Tourest Spot/Fort-San-Pedro-700x525.jpg',
        is_free: true,
        organizer: { id: 5, name: 'Cebu Heritage Foundation', email: 'info@cebuheritage.org' },
        featured: false,
        trending: false,
        status: 'upcoming',
        created_at: '2025-01-01',
        updated_at: '2025-01-01',
    },
    {
        id: 6,
        title: 'Island Hopping Adventure',
        slug: 'island-hopping-adventure',
        description: 'Experience the beautiful islands around Cebu',
        date: '2026-03-01',
        time: '6:00 AM',
        venue: 'Hilton Pier',
        address: 'Port Area',
        city: 'Cebu City',
        category: { id: 6, name: 'Sports', slug: 'sports', icon: '🏊' },
        image: '/images/Tourest Spot/sumilon-island.jpg',
        is_free: false,
        price: 1500,
        organizer: { id: 6, name: 'Cebu Adventures', email: 'book@cebuadventures.ph' },
        featured: false,
        trending: true,
        status: 'upcoming',
        created_at: '2025-01-01',
        updated_at: '2025-01-01',
    },
];

const destinations = [
    { name: 'Kawasan Falls', image: '/images/Tourest Spot/Kawasan Falls.webp', location: 'Badian' },
    { name: 'Oslob Whale Sharks', image: '/images/Tourest Spot/Oslob-Cebu-by-Olga-ga-via-Unsplash-700x525.jpg', location: 'Oslob' },
    { name: 'Temple of Leah', image: '/images/Tourest Spot/temple-of-leah.jpg', location: 'Busay' },
    { name: 'Osmena Peak', image: '/images/Tourest Spot/Osmena-Peak--700x467.jpg', location: 'Dalaguete' },
    { name: 'Moalboal', image: '/images/Tourest Spot/Moalboal.jpg', location: 'Moalboal' },
    { name: 'Bantayan Island', image: '/images/Tourest Spot/Kota-Beach-Bantayan-Island.webp', location: 'Bantayan' },
];

export default function Home() {
    const [isScrollIndicatorVisible, setIsScrollIndicatorVisible] = useState(true);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isTextVisible, setIsTextVisible] = useState(false);
    const [isSubtitleVisible, setIsSubtitleVisible] = useState(false);
    const [isDescVisible, setIsDescVisible] = useState(false);
    const [isButtonVisible, setIsButtonVisible] = useState(false);

    // Background slideshow effect
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) => 
                (prevIndex + 1) % backgroundImages.length
            );
        }, 5000); // Change image every 5 seconds

        return () => clearInterval(interval);
    }, []);

    // Text animation sequence
    useEffect(() => {
        const timers = [
            setTimeout(() => setIsTextVisible(true), 300),
            setTimeout(() => setIsSubtitleVisible(true), 600),
            setTimeout(() => setIsDescVisible(true), 900),
            setTimeout(() => setIsButtonVisible(true), 1200),
        ];

        return () => timers.forEach(timer => clearTimeout(timer));
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrollIndicatorVisible(window.scrollY < 100);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const featuredEvents = sampleEvents.filter(e => e.featured);
    const trendingEvents = sampleEvents.filter(e => e.trending);

    return (
        <>
            <Head title="Discover Cebu | Events, Festivals & More">
                <meta name="description" content="Explore vibrant festivals, breathtaking destinations, rich culture, and unforgettable stories in Cebu, Philippines." />
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=playfair-display:400,500,600,700,800|inter:300,400,500,600,700"
                    rel="stylesheet"
                />
            </Head>

            <div className="min-h-screen bg-gray-900">
                <Navbar transparent={true} />

                {/* Hero Section - Matching the provided image */}
                <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
                    {/* Background Slideshow */}
                    <div className="absolute inset-0">
                        {backgroundImages.map((image, index) => (
                            <div
                                key={image}
                                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                                    index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                                }`}
                            >
                                <img
                                    src={image}
                                    alt={`Cebu Background ${index + 1}`}
                                    className="w-full h-full object-cover transform scale-105 animate-slow-zoom"
                                />
                            </div>
                        ))}
                        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
                    </div>

                    {/* Slideshow Indicators */}
                    <div className="absolute bottom-32 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                        {backgroundImages.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentImageIndex(index)}
                                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                                    index === currentImageIndex 
                                        ? 'bg-cebu-gold w-8' 
                                        : 'bg-white/50 hover:bg-white/80'
                                }`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>

                    {/* Hero Content with Text Animations */}
                    <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
                        <p className={`text-cebu-gold text-sm md:text-base tracking-[0.3em] uppercase mb-6 font-medium transform transition-all duration-700 ease-out ${
                            isSubtitleVisible 
                                ? 'opacity-100 translate-y-0' 
                                : 'opacity-0 translate-y-4'
                        }`}>
                            Welcome to the Queen City of the South
                        </p>
                        <h1 className={`text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white mb-6 leading-tight transform transition-all duration-700 ease-out ${
                            isTextVisible 
                                ? 'opacity-100 translate-y-0' 
                                : 'opacity-0 translate-y-8'
                        }`}>
                            <span className="inline-block animate-text-shimmer bg-[linear-gradient(110deg,#fff,45%,#C9A227,55%,#fff)] bg-[length:250%_100%] bg-clip-text text-transparent">
                                Discover Cebu
                            </span>
                        </h1>
                        <p className={`text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed transform transition-all duration-700 ease-out delay-100 ${
                            isDescVisible 
                                ? 'opacity-100 translate-y-0' 
                                : 'opacity-0 translate-y-6'
                        }`}>
                            Explore vibrant festivals, breathtaking destinations, rich culture, and unforgettable stories
                        </p>
                        <div className={`transform transition-all duration-700 ease-out ${
                            isButtonVisible 
                                ? 'opacity-100 translate-y-0 scale-100' 
                                : 'opacity-0 translate-y-4 scale-95'
                        }`}>
                            <Link
                                href="/events"
                                className="inline-flex items-center px-8 py-4 bg-cebu-gold text-gray-900 text-lg font-semibold rounded-full hover:bg-cebu-gold/90 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-cebu-gold/25"
                            >
                                Explore Events
                                <ArrowRight className="ml-2 w-5 h-5 animate-bounce-x" />
                            </Link>
                        </div>
                    </div>

                    {/* Scroll Indicator */}
                    <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 text-center transition-opacity duration-300 ${isScrollIndicatorVisible ? 'opacity-100' : 'opacity-0'}`}>
                        <p className="text-gray-400 text-xs uppercase tracking-widest mb-2">
                            Scroll to Explore
                        </p>
                        <ChevronDown className="w-6 h-6 text-gray-400 mx-auto animate-bounce" />
                    </div>
                </section>

                {/* Featured Events Section */}
                <section className="py-20 lg:py-28 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-4">
                                Featured Events
                            </h2>
                            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                                Don't miss these exciting upcoming events in Cebu
                            </p>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {featuredEvents.map((event) => (
                                <EventCard key={event.id} event={event} featured={true} />
                            ))}
                        </div>

                        <div className="text-center mt-12">
                            <Link
                                href="/events"
                                className="inline-flex items-center px-6 py-3 border-2 border-gray-900 text-gray-900 font-semibold rounded-full hover:bg-gray-900 hover:text-white transition-all duration-300"
                            >
                                View All Events
                                <ArrowRight className="ml-2 w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Trending Events Section */}
                <section className="py-20 lg:py-28 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
                            <div>
                                <span className="text-cebu-gold font-semibold text-sm uppercase tracking-wider">
                                    🔥 Hot Right Now
                                </span>
                                <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mt-2">
                                    Trending in Cebu
                                </h2>
                            </div>
                            <Link
                                href="/events?filter=trending"
                                className="mt-4 md:mt-0 text-cebu-gold font-semibold hover:underline flex items-center"
                            >
                                See all trending
                                <ArrowRight className="ml-1 w-4 h-4" />
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {trendingEvents.slice(0, 6).map((event) => (
                                <EventCard key={event.id} event={event} />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Destinations Section */}
                <section className="py-20 lg:py-28 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-4">
                                Explore Cebu's Beauty
                            </h2>
                            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                                Discover breathtaking destinations where amazing events take place
                            </p>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
                            {destinations.map((destination, index) => (
                                <Link
                                    key={destination.name}
                                    href={`/events?location=${destination.location.toLowerCase()}`}
                                    className={`group relative rounded-2xl overflow-hidden ${index === 0 ? 'col-span-2 row-span-2 h-[400px] md:h-[500px]' : 'h-[200px] md:h-[240px]'}`}
                                >
                                    <img
                                        src={destination.image}
                                        alt={destination.name}
                                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                                    <div className="absolute bottom-4 left-4 right-4 text-white">
                                        <h3 className={`font-display font-bold ${index === 0 ? 'text-2xl md:text-3xl' : 'text-lg'}`}>
                                            {destination.name}
                                        </h3>
                                        <p className="text-sm text-gray-300 flex items-center mt-1">
                                            <MapPin className="w-3 h-3 mr-1" />
                                            {destination.location}
                                        </p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Why Cebu Section */}
                <section className="py-20 lg:py-28 bg-gray-900 text-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
                                Why Cebu?
                            </h2>
                            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                                The heart of the Visayas, where culture meets adventure
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            <div className="text-center">
                                <div className="w-16 h-16 bg-cebu-gold/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Calendar className="w-8 h-8 text-cebu-gold" />
                                </div>
                                <h3 className="text-xl font-semibold mb-2">100+ Events/Month</h3>
                                <p className="text-gray-400 text-sm">
                                    Something exciting happens every day in Cebu
                                </p>
                            </div>
                            <div className="text-center">
                                <div className="w-16 h-16 bg-cebu-ocean/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <MapPin className="w-8 h-8 text-cebu-ocean" />
                                </div>
                                <h3 className="text-xl font-semibold mb-2">Beautiful Venues</h3>
                                <p className="text-gray-400 text-sm">
                                    From beaches to mountains, world-class locations
                                </p>
                            </div>
                            <div className="text-center">
                                <div className="w-16 h-16 bg-cebu-palm/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Users className="w-8 h-8 text-cebu-palm" />
                                </div>
                                <h3 className="text-xl font-semibold mb-2">Warm Community</h3>
                                <p className="text-gray-400 text-sm">
                                    Cebuanos are known for their hospitality
                                </p>
                            </div>
                            <div className="text-center">
                                <div className="w-16 h-16 bg-cebu-sunset/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Star className="w-8 h-8 text-cebu-sunset" />
                                </div>
                                <h3 className="text-xl font-semibold mb-2">Rich Culture</h3>
                                <p className="text-gray-400 text-sm">
                                    Over 500 years of history and traditions
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20 lg:py-28 bg-cebu-gold">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-6">
                            Have an Event in Cebu?
                        </h2>
                        <p className="text-lg text-gray-800 mb-8 max-w-2xl mx-auto">
                            Share your event with thousands of locals and tourists. It's free and easy to get started!
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="/submit-event"
                                className="inline-flex items-center justify-center px-8 py-4 bg-gray-900 text-white text-lg font-semibold rounded-full hover:bg-gray-800 transition-all duration-300"
                            >
                                Submit Your Event
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </Link>
                            <Link
                                href="/about"
                                className="inline-flex items-center justify-center px-8 py-4 border-2 border-gray-900 text-gray-900 text-lg font-semibold rounded-full hover:bg-gray-900 hover:text-white transition-all duration-300"
                            >
                                Learn More
                            </Link>
                        </div>
                    </div>
                </section>

                <Footer />
            </div>
        </>
    );
}
