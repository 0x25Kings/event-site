export interface Event {
    id: number;
    title: string;
    slug: string;
    description: string;
    short_description?: string;
    date: string;
    end_date?: string;
    time: string;
    end_time?: string;
    venue: string;
    address: string;
    city: string;
    latitude?: number;
    longitude?: number;
    category: EventCategory;
    image: string;
    gallery?: string[];
    price?: number;
    price_max?: number;
    is_free: boolean;
    ticket_url?: string;
    organizer: Organizer;
    featured: boolean;
    trending: boolean;
    status: 'upcoming' | 'ongoing' | 'past' | 'cancelled';
    tags?: string[];
    created_at: string;
    updated_at: string;
}

export interface EventCategory {
    id: number;
    name: string;
    slug: string;
    icon: string;
    description?: string;
    color?: string;
}

export interface Organizer {
    id: number;
    name: string;
    email: string;
    phone?: string;
    website?: string;
    logo?: string;
    description?: string;
    social_links?: {
        facebook?: string;
        instagram?: string;
        twitter?: string;
    };
}

export interface EventFilters {
    category?: string;
    date?: string;
    location?: string;
    price?: 'free' | 'paid' | 'all';
    search?: string;
}

export interface Venue {
    id: number;
    name: string;
    address: string;
    city: string;
    latitude: number;
    longitude: number;
    image?: string;
    description?: string;
}

export interface ContactFormData {
    name: string;
    email: string;
    subject: string;
    message: string;
}

export interface SubmitEventFormData {
    title: string;
    description: string;
    date: string;
    time: string;
    venue: string;
    address: string;
    category: string;
    price?: number;
    is_free: boolean;
    ticket_url?: string;
    organizer_name: string;
    organizer_email: string;
    organizer_phone?: string;
    image?: File;
}
