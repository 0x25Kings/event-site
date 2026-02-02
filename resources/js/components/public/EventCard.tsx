import { Link } from '@inertiajs/react';
import { Calendar, MapPin, Clock, ArrowRight } from 'lucide-react';
import type { Event } from '@/types/events';

interface EventCardProps {
    event: Event;
    featured?: boolean;
}

export default function EventCard({ event, featured = false }: EventCardProps) {
    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });
    };

    const formatPrice = () => {
        if (event.is_free) return 'Free';
        if (event.price && event.price_max) {
            return `₱${event.price.toLocaleString()} - ₱${event.price_max.toLocaleString()}`;
        }
        if (event.price) return `₱${event.price.toLocaleString()}`;
        return 'Free';
    };

    if (featured) {
        return (
            <Link
                href={`/events/${event.slug}`}
                className="group relative block h-[400px] lg:h-[500px] rounded-2xl overflow-hidden"
            >
                <img
                    src={event.image}
                    alt={event.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 text-xs font-semibold bg-cebu-gold text-gray-900 rounded-full">
                        {event.category.name}
                    </span>
                </div>

                {/* Trending Badge */}
                {event.trending && (
                    <div className="absolute top-4 right-4">
                        <span className="px-3 py-1 text-xs font-semibold bg-red-500 text-white rounded-full animate-pulse">
                            🔥 Trending
                        </span>
                    </div>
                )}

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="flex items-center space-x-4 text-sm mb-3">
                        <span className="flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            {formatDate(event.date)}
                        </span>
                        <span className="flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            {event.time}
                        </span>
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-bold font-display mb-2 group-hover:text-cebu-gold transition-colors">
                        {event.title}
                    </h3>
                    <div className="flex items-center text-gray-300 mb-4">
                        <MapPin className="w-4 h-4 mr-1" />
                        {event.venue}, {event.city}
                    </div>
                    <div className="flex items-center justify-between">
                        <span className={`text-lg font-semibold ${event.is_free ? 'text-green-400' : 'text-cebu-gold'}`}>
                            {formatPrice()}
                        </span>
                        <span className="flex items-center text-sm font-medium group-hover:translate-x-2 transition-transform">
                            View Details <ArrowRight className="w-4 h-4 ml-1" />
                        </span>
                    </div>
                </div>
            </Link>
        );
    }

    return (
        <Link
            href={`/events/${event.slug}`}
            className="group block bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
        >
            <div className="relative h-48 overflow-hidden">
                <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 text-xs font-semibold bg-cebu-gold text-gray-900 rounded-full">
                        {event.category.name}
                    </span>
                </div>
                {event.is_free && (
                    <div className="absolute top-3 right-3">
                        <span className="px-2.5 py-1 text-xs font-semibold bg-green-500 text-white rounded-full">
                            Free
                        </span>
                    </div>
                )}
            </div>
            <div className="p-4">
                <div className="flex items-center text-sm text-gray-500 mb-2">
                    <Calendar className="w-4 h-4 mr-1" />
                    {formatDate(event.date)}
                    <span className="mx-2">•</span>
                    <Clock className="w-4 h-4 mr-1" />
                    {event.time}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-cebu-gold transition-colors">
                    {event.title}
                </h3>
                <div className="flex items-center text-sm text-gray-500 mb-3">
                    <MapPin className="w-4 h-4 mr-1 flex-shrink-0" />
                    <span className="truncate">{event.venue}</span>
                </div>
                <div className="flex items-center justify-between">
                    <span className={`text-sm font-semibold ${event.is_free ? 'text-green-600' : 'text-cebu-ocean'}`}>
                        {formatPrice()}
                    </span>
                    <span className="text-sm text-cebu-gold font-medium group-hover:underline">
                        Learn more
                    </span>
                </div>
            </div>
        </Link>
    );
}
