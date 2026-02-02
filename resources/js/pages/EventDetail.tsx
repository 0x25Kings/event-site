import { Head, Link } from '@inertiajs/react';
import { Calendar, Clock, MapPin, Share2, Heart, Ticket, ExternalLink, ChevronLeft, Users, Mail, Phone, Globe, Facebook, Instagram, Twitter } from 'lucide-react';
import { useState } from 'react';
import PublicLayout from '@/layouts/PublicLayout';
import EventCard from '@/components/public/EventCard';
import type { Event } from '@/types/events';

// Sample event data - replace with real data from backend
const sampleEvent: Event = {
    id: 1,
    title: 'Sinulog Festival 2026',
    slug: 'sinulog-festival-2026',
    description: `
        <p>The <strong>Sinulog Festival</strong> is the grandest and most vibrant festival in the Visayas region, held annually in Cebu City every third Sunday of January. This world-renowned celebration honors the Santo Niño (Child Jesus) and commemorates the Filipino people's pagan past and their acceptance of Christianity.</p>
        
        <h3>What to Expect</h3>
        <p>The festival features a grand parade of street dancers in colorful costumes performing the traditional Sinulog dance, characterized by the rhythmic movement of two steps forward and one step backward, mimicking the current of the river (sulog). The celebration includes:</p>
        <ul>
            <li>Grand Street Parade with contingents from all over the Philippines</li>
            <li>Fluvial Procession from the Mandaue City pier to the Basilica</li>
            <li>Religious activities and novena masses</li>
            <li>Trade fairs and food festivals</li>
            <li>Live concerts and performances</li>
            <li>Fireworks display</li>
        </ul>
        
        <h3>Festival Highlights</h3>
        <p>The main event, the Grand Parade, showcases the best street dancing contingents competing for top honors. Performers wear elaborate costumes and headdresses, dancing to the beat of drums while chanting "Pit Señor!" as a way of honoring the Santo Niño.</p>
        
        <h3>Tips for Visitors</h3>
        <p>Arrive early to secure a good viewing spot. Wear comfortable clothes and bring sunscreen. Stay hydrated and be prepared for large crowds. Most importantly, immerse yourself in the joyful spirit of the festival!</p>
    `,
    short_description: 'The grandest festival in the Visayas celebrating the Sto. Niño with colorful street dancing, religious processions, and cultural performances.',
    date: '2026-01-19',
    end_date: '2026-01-19',
    time: '8:00 AM',
    end_time: '10:00 PM',
    venue: 'Cebu City Sports Center',
    address: 'Osmeña Boulevard, Cebu City, Cebu 6000',
    city: 'Cebu City',
    latitude: 10.3157,
    longitude: 123.8854,
    category: { id: 1, name: 'Festival', slug: 'festivals', icon: '🎭' },
    image: '/images/Tourest Spot/Magellans-Cross-700x394.jpg',
    gallery: [
        '/images/Tourest Spot/Basilica-Minore-del-Santo-Nino-Cebu-City--700x465.jpg',
        '/images/Tourest Spot/Fort-San-Pedro-700x525.jpg',
        '/images/Tourest Spot/Cebu-Metropolitan-Cathedral-700x525.jpeg',
    ],
    is_free: true,
    organizer: {
        id: 1,
        name: 'Cebu City Government',
        email: 'sinulog@cebucity.gov.ph',
        phone: '+63 32 253 1234',
        website: 'https://sinulog.ph',
        description: 'The official organizer of the Sinulog Festival since 1980.',
        social_links: {
            facebook: 'https://facebook.com/sinulogfestival',
            instagram: 'https://instagram.com/sinulogfestival',
            twitter: 'https://twitter.com/sinulog',
        },
    },
    featured: true,
    trending: true,
    status: 'upcoming',
    tags: ['festival', 'sinulog', 'santo-nino', 'street-dance', 'cultural'],
    created_at: '2025-01-01',
    updated_at: '2025-01-01',
};

const relatedEvents: Event[] = [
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
        id: 4,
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

interface EventDetailProps {
    event?: Event;
}

export default function EventDetail({ event = sampleEvent }: EventDetailProps) {
    const [selectedImage, setSelectedImage] = useState(event.image);
    const [isLiked, setIsLiked] = useState(false);

    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: event.title,
                    text: event.short_description,
                    url: window.location.href,
                });
            } catch (err) {
                console.log('Error sharing:', err);
            }
        } else {
            navigator.clipboard.writeText(window.location.href);
            alert('Link copied to clipboard!');
        }
    };

    const googleMapsUrl = event.latitude && event.longitude
        ? `https://www.google.com/maps/search/?api=1&query=${event.latitude},${event.longitude}`
        : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.address)}`;

    return (
        <PublicLayout title={event.title} description={event.short_description || event.description}>
            {/* Breadcrumb */}
            <div className="pt-20 lg:pt-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <nav className="flex items-center text-sm">
                        <Link href="/events" className="text-gray-500 hover:text-gray-700 flex items-center">
                            <ChevronLeft className="w-4 h-4 mr-1" />
                            Back to Events
                        </Link>
                        <span className="mx-2 text-gray-300">/</span>
                        <span className="text-cebu-gold">{event.category.name}</span>
                    </nav>
                </div>
            </div>

            {/* Event Header */}
            <section className="bg-gray-50 pb-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Main Image & Gallery */}
                        <div className="lg:col-span-2">
                            <div className="relative rounded-2xl overflow-hidden mb-4">
                                <img
                                    src={selectedImage}
                                    alt={event.title}
                                    className="w-full h-[300px] md:h-[400px] lg:h-[500px] object-cover"
                                />
                                <div className="absolute top-4 left-4">
                                    <span className="px-3 py-1 text-sm font-semibold bg-cebu-gold text-gray-900 rounded-full">
                                        {event.category.icon} {event.category.name}
                                    </span>
                                </div>
                                <div className="absolute top-4 right-4 flex gap-2">
                                    <button
                                        onClick={() => setIsLiked(!isLiked)}
                                        className={`p-2 rounded-full backdrop-blur-sm transition-colors ${isLiked ? 'bg-red-500 text-white' : 'bg-white/90 text-gray-700 hover:bg-white'}`}
                                    >
                                        <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                                    </button>
                                    <button
                                        onClick={handleShare}
                                        className="p-2 bg-white/90 rounded-full text-gray-700 hover:bg-white backdrop-blur-sm transition-colors"
                                    >
                                        <Share2 className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>

                            {/* Gallery Thumbnails */}
                            {event.gallery && event.gallery.length > 0 && (
                                <div className="flex gap-2 overflow-x-auto pb-2">
                                    <button
                                        onClick={() => setSelectedImage(event.image)}
                                        className={`flex-shrink-0 rounded-lg overflow-hidden ${selectedImage === event.image ? 'ring-2 ring-cebu-gold' : ''}`}
                                    >
                                        <img
                                            src={event.image}
                                            alt="Main"
                                            className="w-20 h-20 object-cover"
                                        />
                                    </button>
                                    {event.gallery.map((img, index) => (
                                        <button
                                            key={index}
                                            onClick={() => setSelectedImage(img)}
                                            className={`flex-shrink-0 rounded-lg overflow-hidden ${selectedImage === img ? 'ring-2 ring-cebu-gold' : ''}`}
                                        >
                                            <img
                                                src={img}
                                                alt={`Gallery ${index + 1}`}
                                                className="w-20 h-20 object-cover"
                                            />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Event Info Card */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                                <h1 className="text-2xl md:text-3xl font-display font-bold text-gray-900 mb-4">
                                    {event.title}
                                </h1>

                                {/* Date & Time */}
                                <div className="space-y-4 mb-6">
                                    <div className="flex items-start gap-3">
                                        <Calendar className="w-5 h-5 text-cebu-gold mt-0.5" />
                                        <div>
                                            <p className="font-medium text-gray-900">
                                                {formatDate(event.date)}
                                            </p>
                                            {event.end_date && event.end_date !== event.date && (
                                                <p className="text-sm text-gray-500">
                                                    to {formatDate(event.end_date)}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <Clock className="w-5 h-5 text-cebu-gold mt-0.5" />
                                        <div>
                                            <p className="font-medium text-gray-900">
                                                {event.time}
                                                {event.end_time && ` - ${event.end_time}`}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <MapPin className="w-5 h-5 text-cebu-gold mt-0.5" />
                                        <div>
                                            <p className="font-medium text-gray-900">{event.venue}</p>
                                            <p className="text-sm text-gray-500">{event.address}</p>
                                            <a
                                                href={googleMapsUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-sm text-cebu-ocean hover:underline flex items-center mt-1"
                                            >
                                                View on Google Maps
                                                <ExternalLink className="w-3 h-3 ml-1" />
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                {/* Price */}
                                <div className="border-t border-gray-100 pt-4 mb-6">
                                    <div className="flex items-center justify-between">
                                        <span className="text-gray-600">Price</span>
                                        <span className={`text-xl font-bold ${event.is_free ? 'text-green-600' : 'text-gray-900'}`}>
                                            {event.is_free ? 'Free Entry' : event.price_max ? `₱${event.price?.toLocaleString()} - ₱${event.price_max.toLocaleString()}` : `₱${event.price?.toLocaleString()}`}
                                        </span>
                                    </div>
                                </div>

                                {/* CTA Buttons */}
                                <div className="space-y-3">
                                    {event.ticket_url ? (
                                        <a
                                            href={event.ticket_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-center gap-2 w-full py-3 bg-cebu-gold text-gray-900 font-semibold rounded-full hover:bg-cebu-gold/90 transition-colors"
                                        >
                                            <Ticket className="w-5 h-5" />
                                            Get Tickets
                                        </a>
                                    ) : (
                                        <button className="flex items-center justify-center gap-2 w-full py-3 bg-cebu-gold text-gray-900 font-semibold rounded-full hover:bg-cebu-gold/90 transition-colors">
                                            <Calendar className="w-5 h-5" />
                                            Add to Calendar
                                        </button>
                                    )}
                                    <button
                                        onClick={handleShare}
                                        className="flex items-center justify-center gap-2 w-full py-3 border-2 border-gray-200 text-gray-700 font-semibold rounded-full hover:border-gray-300 transition-colors"
                                    >
                                        <Share2 className="w-5 h-5" />
                                        Share Event
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Event Content */}
            <section className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        {/* Main Content */}
                        <div className="lg:col-span-2">
                            <h2 className="text-2xl font-display font-bold text-gray-900 mb-6">
                                About This Event
                            </h2>
                            <div
                                className="prose prose-lg max-w-none prose-headings:font-display prose-headings:text-gray-900 prose-a:text-cebu-ocean"
                                dangerouslySetInnerHTML={{ __html: event.description }}
                            />

                            {/* Tags */}
                            {event.tags && event.tags.length > 0 && (
                                <div className="mt-8 pt-8 border-t">
                                    <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
                                        Tags
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {event.tags.map((tag) => (
                                            <Link
                                                key={tag}
                                                href={`/events?tag=${tag}`}
                                                className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full hover:bg-gray-200 transition-colors"
                                            >
                                                #{tag}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Map */}
                            <div className="mt-8 pt-8 border-t">
                                <h3 className="text-xl font-display font-bold text-gray-900 mb-4">
                                    Location
                                </h3>
                                <div className="bg-gray-100 rounded-xl overflow-hidden">
                                    <iframe
                                        src={`https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=${encodeURIComponent(event.address)}`}
                                        width="100%"
                                        height="300"
                                        style={{ border: 0 }}
                                        allowFullScreen
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        className="w-full"
                                        title="Event Location"
                                    />
                                </div>
                                <a
                                    href={googleMapsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center mt-4 text-cebu-ocean hover:underline"
                                >
                                    <MapPin className="w-4 h-4 mr-2" />
                                    Get Directions
                                    <ExternalLink className="w-3 h-3 ml-1" />
                                </a>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="lg:col-span-1">
                            {/* Organizer Info */}
                            <div className="bg-gray-50 rounded-2xl p-6 mb-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                    Organized by
                                </h3>
                                <div className="flex items-center gap-4 mb-4">
                                    {event.organizer.logo ? (
                                        <img
                                            src={event.organizer.logo}
                                            alt={event.organizer.name}
                                            className="w-16 h-16 rounded-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-16 h-16 bg-cebu-gold/20 rounded-full flex items-center justify-center">
                                            <Users className="w-8 h-8 text-cebu-gold" />
                                        </div>
                                    )}
                                    <div>
                                        <h4 className="font-semibold text-gray-900">
                                            {event.organizer.name}
                                        </h4>
                                        {event.organizer.description && (
                                            <p className="text-sm text-gray-500">
                                                {event.organizer.description}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="space-y-3 text-sm">
                                    <a
                                        href={`mailto:${event.organizer.email}`}
                                        className="flex items-center text-gray-600 hover:text-cebu-ocean"
                                    >
                                        <Mail className="w-4 h-4 mr-2" />
                                        {event.organizer.email}
                                    </a>
                                    {event.organizer.phone && (
                                        <a
                                            href={`tel:${event.organizer.phone}`}
                                            className="flex items-center text-gray-600 hover:text-cebu-ocean"
                                        >
                                            <Phone className="w-4 h-4 mr-2" />
                                            {event.organizer.phone}
                                        </a>
                                    )}
                                    {event.organizer.website && (
                                        <a
                                            href={event.organizer.website}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center text-gray-600 hover:text-cebu-ocean"
                                        >
                                            <Globe className="w-4 h-4 mr-2" />
                                            Website
                                        </a>
                                    )}
                                </div>

                                {/* Social Links */}
                                {event.organizer.social_links && (
                                    <div className="flex gap-3 mt-4 pt-4 border-t">
                                        {event.organizer.social_links.facebook && (
                                            <a
                                                href={event.organizer.social_links.facebook}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2 bg-gray-200 rounded-full hover:bg-blue-500 hover:text-white transition-colors"
                                            >
                                                <Facebook className="w-4 h-4" />
                                            </a>
                                        )}
                                        {event.organizer.social_links.instagram && (
                                            <a
                                                href={event.organizer.social_links.instagram}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2 bg-gray-200 rounded-full hover:bg-pink-500 hover:text-white transition-colors"
                                            >
                                                <Instagram className="w-4 h-4" />
                                            </a>
                                        )}
                                        {event.organizer.social_links.twitter && (
                                            <a
                                                href={event.organizer.social_links.twitter}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2 bg-gray-200 rounded-full hover:bg-sky-500 hover:text-white transition-colors"
                                            >
                                                <Twitter className="w-4 h-4" />
                                            </a>
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* Share Section */}
                            <div className="bg-gray-50 rounded-2xl p-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                    Share this event
                                </h3>
                                <div className="flex gap-3">
                                    <a
                                        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 flex items-center justify-center py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                    >
                                        <Facebook className="w-4 h-4" />
                                    </a>
                                    <a
                                        href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}&text=${encodeURIComponent(event.title)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 flex items-center justify-center py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors"
                                    >
                                        <Twitter className="w-4 h-4" />
                                    </a>
                                    <button
                                        onClick={handleShare}
                                        className="flex-1 flex items-center justify-center py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                                    >
                                        <Share2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Events */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl md:text-3xl font-display font-bold text-gray-900 mb-8">
                        You May Also Like
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {relatedEvents.map((event) => (
                            <EventCard key={event.id} event={event} />
                        ))}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
