import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import { Search, Filter, Calendar, MapPin, X, ChevronDown } from 'lucide-react';
import PublicLayout from '@/layouts/PublicLayout';
import EventCard from '@/components/public/EventCard';
import type { Event, EventCategory } from '@/types/events';

// Sample data - replace with real data from backend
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
    {
        id: 7,
        title: 'Live Jazz Night',
        slug: 'live-jazz-night',
        description: 'An evening of smooth jazz at the rooftop bar',
        date: '2026-02-14',
        time: '7:00 PM',
        venue: 'The Rooftop Bar',
        address: 'IT Park',
        city: 'Cebu City',
        category: { id: 7, name: 'Music', slug: 'music', icon: '🎵' },
        image: '/images/Tourest Spot/Casa-Gorordo-Museum-700x467.jpeg',
        is_free: false,
        price: 500,
        organizer: { id: 7, name: 'Jazz Cebu', email: 'info@jazzcebu.com' },
        featured: false,
        trending: false,
        status: 'upcoming',
        created_at: '2025-01-01',
        updated_at: '2025-01-01',
    },
    {
        id: 8,
        title: 'Yoga at Dawn',
        slug: 'yoga-at-dawn',
        description: 'Start your day with peaceful yoga overlooking the sea',
        date: '2026-02-20',
        time: '5:30 AM',
        venue: 'Tops Lookout',
        address: 'Busay',
        city: 'Cebu City',
        category: { id: 8, name: 'Sports', slug: 'sports', icon: '🧘' },
        image: '/images/Tourest Spot/Osmena-Peak--700x467.jpg',
        is_free: true,
        organizer: { id: 8, name: 'Zen Cebu', email: 'hello@zencebu.com' },
        featured: false,
        trending: false,
        status: 'upcoming',
        created_at: '2025-01-01',
        updated_at: '2025-01-01',
    },
];

const categories: EventCategory[] = [
    { id: 1, name: 'All Events', slug: 'all', icon: '📅' },
    { id: 2, name: 'Festivals', slug: 'festivals', icon: '🎭' },
    { id: 3, name: 'Music', slug: 'music', icon: '🎵' },
    { id: 4, name: 'Food', slug: 'food', icon: '🍖' },
    { id: 5, name: 'Business', slug: 'business', icon: '💼' },
    { id: 6, name: 'Sports', slug: 'sports', icon: '🏊' },
    { id: 7, name: 'Nightlife', slug: 'nightlife', icon: '🎉' },
    { id: 8, name: 'Cultural', slug: 'cultural', icon: '🏛️' },
];

const locations = [
    'All Locations',
    'Cebu City',
    'Lapu-Lapu City',
    'Mandaue City',
    'Mactan',
    'Oslob',
    'Moalboal',
    'Bantayan',
    'Badian',
];

interface EventsPageProps {
    initialCategory?: string;
    initialLocation?: string;
    initialDate?: string;
    initialPrice?: string;
}

export default function Events({
    initialCategory = 'all',
    initialLocation = 'All Locations',
    initialDate = '',
    initialPrice = 'all',
}: EventsPageProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState(initialCategory);
    const [selectedLocation, setSelectedLocation] = useState(initialLocation);
    const [selectedDate, setSelectedDate] = useState(initialDate);
    const [selectedPrice, setSelectedPrice] = useState(initialPrice);
    const [showFilters, setShowFilters] = useState(false);

    const filteredEvents = sampleEvents.filter((event) => {
        const matchesSearch =
            event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            event.venue.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesCategory =
            selectedCategory === 'all' ||
            event.category.slug === selectedCategory;

        const matchesLocation =
            selectedLocation === 'All Locations' ||
            event.city === selectedLocation;

        const matchesPrice =
            selectedPrice === 'all' ||
            (selectedPrice === 'free' && event.is_free) ||
            (selectedPrice === 'paid' && !event.is_free);

        return matchesSearch && matchesCategory && matchesLocation && matchesPrice;
    });

    const clearFilters = () => {
        setSearchQuery('');
        setSelectedCategory('all');
        setSelectedLocation('All Locations');
        setSelectedDate('');
        setSelectedPrice('all');
    };

    const hasActiveFilters =
        searchQuery ||
        selectedCategory !== 'all' ||
        selectedLocation !== 'All Locations' ||
        selectedDate ||
        selectedPrice !== 'all';

    return (
        <PublicLayout title="Events in Cebu" description="Discover upcoming events in Cebu City and nearby areas. Find festivals, concerts, workshops, food events, and more.">
            {/* Hero Section */}
            <section className="pt-24 pb-12 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-8">
                        <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                            Discover Events in Cebu
                        </h1>
                        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                            Find the best festivals, concerts, workshops, and gatherings happening in the Queen City of the South
                        </p>
                    </div>

                    {/* Search Bar */}
                    <div className="max-w-3xl mx-auto">
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search events, venues, or keywords..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-12 pr-4 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cebu-gold focus:border-transparent"
                            />
                            <button
                                onClick={() => setShowFilters(!showFilters)}
                                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-cebu-gold text-gray-900 rounded-full hover:bg-cebu-gold/90 transition-colors"
                            >
                                <Filter className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Filters Section */}
            <section className="sticky top-16 lg:top-20 z-40 bg-white border-b shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    {/* Category Pills */}
                    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                        {categories.map((category) => (
                            <button
                                key={category.slug}
                                onClick={() => setSelectedCategory(category.slug)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                                    selectedCategory === category.slug
                                        ? 'bg-cebu-gold text-gray-900'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                            >
                                <span>{category.icon}</span>
                                {category.name}
                            </button>
                        ))}
                    </div>

                    {/* Expanded Filters */}
                    {showFilters && (
                        <div className="mt-4 pt-4 border-t grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {/* Location Filter */}
                            <div className="relative">
                                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <select
                                    value={selectedLocation}
                                    onChange={(e) => setSelectedLocation(e.target.value)}
                                    className="w-full pl-10 pr-8 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cebu-gold appearance-none cursor-pointer"
                                >
                                    {locations.map((location) => (
                                        <option key={location} value={location}>
                                            {location}
                                        </option>
                                    ))}
                                </select>
                                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                            </div>

                            {/* Date Filter */}
                            <div className="relative">
                                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                    type="date"
                                    value={selectedDate}
                                    onChange={(e) => setSelectedDate(e.target.value)}
                                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cebu-gold"
                                />
                            </div>

                            {/* Price Filter */}
                            <div className="relative">
                                <select
                                    value={selectedPrice}
                                    onChange={(e) => setSelectedPrice(e.target.value)}
                                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cebu-gold appearance-none cursor-pointer"
                                >
                                    <option value="all">All Prices</option>
                                    <option value="free">Free Events</option>
                                    <option value="paid">Paid Events</option>
                                </select>
                                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                            </div>

                            {/* Clear Filters */}
                            {hasActiveFilters && (
                                <button
                                    onClick={clearFilters}
                                    className="flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                                >
                                    <X className="w-4 h-4" />
                                    Clear Filters
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </section>

            {/* Events Grid */}
            <section className="py-12 bg-gray-50 min-h-[60vh]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Results Count */}
                    <div className="flex items-center justify-between mb-8">
                        <p className="text-gray-600">
                            Showing <span className="font-semibold text-gray-900">{filteredEvents.length}</span> events
                            {selectedCategory !== 'all' && (
                                <span> in <span className="font-semibold text-cebu-gold">{categories.find(c => c.slug === selectedCategory)?.name}</span></span>
                            )}
                        </p>
                    </div>

                    {filteredEvents.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {filteredEvents.map((event) => (
                                <EventCard key={event.id} event={event} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20">
                            <div className="text-6xl mb-4">🔍</div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                No events found
                            </h3>
                            <p className="text-gray-600 mb-6">
                                Try adjusting your filters or search terms
                            </p>
                            <button
                                onClick={clearFilters}
                                className="inline-flex items-center px-6 py-3 bg-cebu-gold text-gray-900 font-semibold rounded-full hover:bg-cebu-gold/90 transition-colors"
                            >
                                Clear All Filters
                            </button>
                        </div>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}
