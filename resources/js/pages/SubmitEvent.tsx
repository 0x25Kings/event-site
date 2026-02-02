import { useState } from 'react';
import { useForm } from '@inertiajs/react';
import { Upload, Calendar, Clock, MapPin, DollarSign, User, Mail, Phone, Globe, Image, FileText, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import PublicLayout from '@/layouts/PublicLayout';

const eventCategories = [
    { id: 'festivals', name: 'Festivals', icon: '🎭' },
    { id: 'music', name: 'Music & Concerts', icon: '🎵' },
    { id: 'food', name: 'Food & Drinks', icon: '🍖' },
    { id: 'business', name: 'Business & Networking', icon: '💼' },
    { id: 'sports', name: 'Sports & Fitness', icon: '🏊' },
    { id: 'nightlife', name: 'Nightlife', icon: '🎉' },
    { id: 'cultural', name: 'Cultural & Arts', icon: '🏛️' },
    { id: 'community', name: 'Community', icon: '👥' },
    { id: 'education', name: 'Education & Workshops', icon: '📚' },
    { id: 'charity', name: 'Charity & Causes', icon: '❤️' },
];

const locations = [
    'Cebu City',
    'Lapu-Lapu City',
    'Mandaue City',
    'Talisay City',
    'Danao City',
    'Carcar City',
    'Naga City',
    'Oslob',
    'Moalboal',
    'Badian',
    'Bantayan Island',
    'Malapascua Island',
    'Camotes Islands',
    'Other',
];

export default function SubmitEvent() {
    const [step, setStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    const { data, setData, post, processing, errors, reset } = useForm({
        // Event Details
        title: '',
        category: '',
        description: '',
        
        // Date & Time
        date: '',
        end_date: '',
        time: '',
        end_time: '',
        
        // Location
        venue: '',
        address: '',
        city: '',
        
        // Pricing
        is_free: true,
        price: '',
        price_max: '',
        ticket_url: '',
        
        // Organizer
        organizer_name: '',
        organizer_email: '',
        organizer_phone: '',
        organizer_website: '',
        
        // Media
        image: null as File | null,
        
        // Terms
        agree_terms: false,
    });

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setData('image', file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        // Simulate form submission - replace with actual API call
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSubmitted(true);
        }, 2000);
    };

    const nextStep = () => setStep(step + 1);
    const prevStep = () => setStep(step - 1);

    const isStepValid = () => {
        switch (step) {
            case 1:
                return data.title && data.category && data.description;
            case 2:
                return data.date && data.time && data.venue && data.city;
            case 3:
                return data.organizer_name && data.organizer_email;
            case 4:
                return data.agree_terms;
            default:
                return false;
        }
    };

    if (isSubmitted) {
        return (
            <PublicLayout title="Event Submitted" description="Your event has been submitted for review.">
                <section className="pt-24 pb-16 lg:pt-32 min-h-screen bg-gray-50">
                    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <div className="bg-white rounded-3xl p-12 shadow-lg">
                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <CheckCircle className="w-10 h-10 text-green-600" />
                            </div>
                            <h1 className="text-3xl font-display font-bold text-gray-900 mb-4">
                                Event Submitted Successfully!
                            </h1>
                            <p className="text-gray-600 mb-8">
                                Thank you for submitting your event. Our team will review it and get back to you within 24-48 hours. You'll receive an email confirmation once your event is approved.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <a
                                    href="/events"
                                    className="inline-flex items-center justify-center px-6 py-3 bg-cebu-gold text-gray-900 font-semibold rounded-full hover:bg-cebu-gold/90 transition-colors"
                                >
                                    Browse Events
                                    <ArrowRight className="w-4 h-4 ml-2" />
                                </a>
                                <button
                                    onClick={() => {
                                        setIsSubmitted(false);
                                        setStep(1);
                                        reset();
                                        setImagePreview(null);
                                    }}
                                    className="inline-flex items-center justify-center px-6 py-3 border-2 border-gray-200 text-gray-700 font-semibold rounded-full hover:border-gray-300 transition-colors"
                                >
                                    Submit Another Event
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            </PublicLayout>
        );
    }

    return (
        <PublicLayout title="Submit an Event" description="Share your event with the Cebu community. Submit your event for free!">
            {/* Hero Section */}
            <section className="pt-24 pb-8 lg:pt-32 lg:pb-12 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                        Submit Your Event
                    </h1>
                    <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                        Share your event with thousands of locals and tourists in Cebu. It's free and easy!
                    </p>
                </div>
            </section>

            {/* Progress Steps */}
            <section className="py-8 bg-white border-b sticky top-16 lg:top-20 z-40">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between">
                        {[
                            { num: 1, label: 'Event Details' },
                            { num: 2, label: 'Date & Location' },
                            { num: 3, label: 'Organizer' },
                            { num: 4, label: 'Review' },
                        ].map((s, index) => (
                            <div key={s.num} className="flex items-center">
                                <div className="flex flex-col items-center">
                                    <div
                                        className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                                            step >= s.num
                                                ? 'bg-cebu-gold text-gray-900'
                                                : 'bg-gray-200 text-gray-500'
                                        }`}
                                    >
                                        {step > s.num ? (
                                            <CheckCircle className="w-5 h-5" />
                                        ) : (
                                            s.num
                                        )}
                                    </div>
                                    <span className="text-xs mt-2 text-gray-600 hidden sm:block">
                                        {s.label}
                                    </span>
                                </div>
                                {index < 3 && (
                                    <div
                                        className={`w-16 sm:w-24 h-1 mx-2 rounded ${
                                            step > s.num ? 'bg-cebu-gold' : 'bg-gray-200'
                                        }`}
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Form Section */}
            <section className="py-12 bg-gray-50 min-h-[60vh]">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <form onSubmit={handleSubmit}>
                        {/* Step 1: Event Details */}
                        {step === 1 && (
                            <div className="bg-white rounded-2xl p-8 shadow-sm">
                                <h2 className="text-2xl font-display font-bold text-gray-900 mb-6">
                                    Event Details
                                </h2>
                                
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Event Title *
                                        </label>
                                        <input
                                            type="text"
                                            value={data.title}
                                            onChange={(e) => setData('title', e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cebu-gold focus:border-transparent"
                                            placeholder="e.g., Sinulog Festival 2026"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Category *
                                        </label>
                                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                            {eventCategories.map((category) => (
                                                <button
                                                    key={category.id}
                                                    type="button"
                                                    onClick={() => setData('category', category.id)}
                                                    className={`flex items-center gap-2 px-4 py-3 border rounded-lg text-left transition-all ${
                                                        data.category === category.id
                                                            ? 'border-cebu-gold bg-cebu-gold/10 text-gray-900'
                                                            : 'border-gray-200 hover:border-gray-300'
                                                    }`}
                                                >
                                                    <span className="text-xl">{category.icon}</span>
                                                    <span className="text-sm">{category.name}</span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Description *
                                        </label>
                                        <textarea
                                            rows={5}
                                            value={data.description}
                                            onChange={(e) => setData('description', e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cebu-gold focus:border-transparent resize-none"
                                            placeholder="Tell people what your event is about, what to expect, and why they should attend..."
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Event Image
                                        </label>
                                        <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center hover:border-cebu-gold transition-colors">
                                            {imagePreview ? (
                                                <div className="relative">
                                                    <img
                                                        src={imagePreview}
                                                        alt="Preview"
                                                        className="max-h-48 mx-auto rounded-lg"
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            setData('image', null);
                                                            setImagePreview(null);
                                                        }}
                                                        className="mt-4 text-sm text-red-600 hover:underline"
                                                    >
                                                        Remove image
                                                    </button>
                                                </div>
                                            ) : (
                                                <label className="cursor-pointer">
                                                    <input
                                                        type="file"
                                                        accept="image/*"
                                                        onChange={handleImageChange}
                                                        className="hidden"
                                                    />
                                                    <div className="flex flex-col items-center">
                                                        <Image className="w-12 h-12 text-gray-400 mb-3" />
                                                        <span className="text-sm text-gray-600">
                                                            Click to upload an image
                                                        </span>
                                                        <span className="text-xs text-gray-400 mt-1">
                                                            PNG, JPG up to 5MB
                                                        </span>
                                                    </div>
                                                </label>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 2: Date & Location */}
                        {step === 2 && (
                            <div className="bg-white rounded-2xl p-8 shadow-sm">
                                <h2 className="text-2xl font-display font-bold text-gray-900 mb-6">
                                    Date, Time & Location
                                </h2>
                                
                                <div className="space-y-6">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                <Calendar className="w-4 h-4 inline mr-1" />
                                                Start Date *
                                            </label>
                                            <input
                                                type="date"
                                                value={data.date}
                                                onChange={(e) => setData('date', e.target.value)}
                                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cebu-gold focus:border-transparent"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                <Calendar className="w-4 h-4 inline mr-1" />
                                                End Date
                                            </label>
                                            <input
                                                type="date"
                                                value={data.end_date}
                                                onChange={(e) => setData('end_date', e.target.value)}
                                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cebu-gold focus:border-transparent"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                <Clock className="w-4 h-4 inline mr-1" />
                                                Start Time *
                                            </label>
                                            <input
                                                type="time"
                                                value={data.time}
                                                onChange={(e) => setData('time', e.target.value)}
                                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cebu-gold focus:border-transparent"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                <Clock className="w-4 h-4 inline mr-1" />
                                                End Time
                                            </label>
                                            <input
                                                type="time"
                                                value={data.end_time}
                                                onChange={(e) => setData('end_time', e.target.value)}
                                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cebu-gold focus:border-transparent"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            <MapPin className="w-4 h-4 inline mr-1" />
                                            Venue Name *
                                        </label>
                                        <input
                                            type="text"
                                            value={data.venue}
                                            onChange={(e) => setData('venue', e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cebu-gold focus:border-transparent"
                                            placeholder="e.g., Cebu City Sports Center"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Address
                                        </label>
                                        <input
                                            type="text"
                                            value={data.address}
                                            onChange={(e) => setData('address', e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cebu-gold focus:border-transparent"
                                            placeholder="e.g., Osmeña Boulevard, Cebu City"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            City/Municipality *
                                        </label>
                                        <select
                                            value={data.city}
                                            onChange={(e) => setData('city', e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cebu-gold focus:border-transparent"
                                            required
                                        >
                                            <option value="">Select location</option>
                                            {locations.map((location) => (
                                                <option key={location} value={location}>
                                                    {location}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="border-t pt-6">
                                        <label className="block text-sm font-medium text-gray-700 mb-4">
                                            <DollarSign className="w-4 h-4 inline mr-1" />
                                            Ticket Pricing
                                        </label>
                                        <div className="flex gap-4 mb-4">
                                            <button
                                                type="button"
                                                onClick={() => setData('is_free', true)}
                                                className={`flex-1 py-3 px-4 border rounded-lg font-medium transition-all ${
                                                    data.is_free
                                                        ? 'border-cebu-gold bg-cebu-gold/10 text-gray-900'
                                                        : 'border-gray-200 hover:border-gray-300'
                                                }`}
                                            >
                                                Free Event
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setData('is_free', false)}
                                                className={`flex-1 py-3 px-4 border rounded-lg font-medium transition-all ${
                                                    !data.is_free
                                                        ? 'border-cebu-gold bg-cebu-gold/10 text-gray-900'
                                                        : 'border-gray-200 hover:border-gray-300'
                                                }`}
                                            >
                                                Paid Event
                                            </button>
                                        </div>
                                        
                                        {!data.is_free && (
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-sm text-gray-600 mb-2">
                                                        Starting Price (₱)
                                                    </label>
                                                    <input
                                                        type="number"
                                                        value={data.price}
                                                        onChange={(e) => setData('price', e.target.value)}
                                                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cebu-gold"
                                                        placeholder="0"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-sm text-gray-600 mb-2">
                                                        Max Price (₱) - Optional
                                                    </label>
                                                    <input
                                                        type="number"
                                                        value={data.price_max}
                                                        onChange={(e) => setData('price_max', e.target.value)}
                                                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cebu-gold"
                                                        placeholder="0"
                                                    />
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Ticket URL (Optional)
                                        </label>
                                        <input
                                            type="url"
                                            value={data.ticket_url}
                                            onChange={(e) => setData('ticket_url', e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cebu-gold focus:border-transparent"
                                            placeholder="https://tickets.example.com/your-event"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 3: Organizer */}
                        {step === 3 && (
                            <div className="bg-white rounded-2xl p-8 shadow-sm">
                                <h2 className="text-2xl font-display font-bold text-gray-900 mb-6">
                                    Organizer Information
                                </h2>
                                
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            <User className="w-4 h-4 inline mr-1" />
                                            Organizer Name *
                                        </label>
                                        <input
                                            type="text"
                                            value={data.organizer_name}
                                            onChange={(e) => setData('organizer_name', e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cebu-gold focus:border-transparent"
                                            placeholder="Your name or organization"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            <Mail className="w-4 h-4 inline mr-1" />
                                            Email Address *
                                        </label>
                                        <input
                                            type="email"
                                            value={data.organizer_email}
                                            onChange={(e) => setData('organizer_email', e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cebu-gold focus:border-transparent"
                                            placeholder="your@email.com"
                                            required
                                        />
                                        <p className="text-xs text-gray-500 mt-1">
                                            We'll use this to contact you about your event submission.
                                        </p>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            <Phone className="w-4 h-4 inline mr-1" />
                                            Phone Number
                                        </label>
                                        <input
                                            type="tel"
                                            value={data.organizer_phone}
                                            onChange={(e) => setData('organizer_phone', e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cebu-gold focus:border-transparent"
                                            placeholder="+63 912 345 6789"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            <Globe className="w-4 h-4 inline mr-1" />
                                            Website (Optional)
                                        </label>
                                        <input
                                            type="url"
                                            value={data.organizer_website}
                                            onChange={(e) => setData('organizer_website', e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cebu-gold focus:border-transparent"
                                            placeholder="https://your-website.com"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 4: Review */}
                        {step === 4 && (
                            <div className="bg-white rounded-2xl p-8 shadow-sm">
                                <h2 className="text-2xl font-display font-bold text-gray-900 mb-6">
                                    Review Your Event
                                </h2>
                                
                                <div className="space-y-6">
                                    {/* Event Summary */}
                                    <div className="bg-gray-50 rounded-xl p-6 space-y-4">
                                        <div className="flex items-start gap-4">
                                            {imagePreview && (
                                                <img
                                                    src={imagePreview}
                                                    alt="Event"
                                                    className="w-24 h-24 object-cover rounded-lg"
                                                />
                                            )}
                                            <div>
                                                <h3 className="text-xl font-semibold text-gray-900">
                                                    {data.title || 'Untitled Event'}
                                                </h3>
                                                <span className="inline-block mt-1 px-2 py-1 bg-cebu-gold/20 text-cebu-gold text-sm rounded-full">
                                                    {eventCategories.find(c => c.id === data.category)?.name || 'No category'}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t">
                                            <div className="flex items-start gap-2">
                                                <Calendar className="w-4 h-4 text-gray-400 mt-1" />
                                                <div>
                                                    <p className="text-sm font-medium text-gray-900">
                                                        {data.date || 'Date not set'}
                                                    </p>
                                                    <p className="text-xs text-gray-500">
                                                        {data.time || 'Time not set'}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex items-start gap-2">
                                                <MapPin className="w-4 h-4 text-gray-400 mt-1" />
                                                <div>
                                                    <p className="text-sm font-medium text-gray-900">
                                                        {data.venue || 'Venue not set'}
                                                    </p>
                                                    <p className="text-xs text-gray-500">
                                                        {data.city || 'Location not set'}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex items-start gap-2">
                                                <DollarSign className="w-4 h-4 text-gray-400 mt-1" />
                                                <div>
                                                    <p className="text-sm font-medium text-gray-900">
                                                        {data.is_free ? 'Free Event' : `₱${data.price}${data.price_max ? ` - ₱${data.price_max}` : ''}`}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex items-start gap-2">
                                                <User className="w-4 h-4 text-gray-400 mt-1" />
                                                <div>
                                                    <p className="text-sm font-medium text-gray-900">
                                                        {data.organizer_name || 'Organizer not set'}
                                                    </p>
                                                    <p className="text-xs text-gray-500">
                                                        {data.organizer_email}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        {data.description && (
                                            <div className="pt-4 border-t">
                                                <p className="text-sm text-gray-600 line-clamp-3">
                                                    {data.description}
                                                </p>
                                            </div>
                                        )}
                                    </div>

                                    {/* Terms Agreement */}
                                    <div className="flex items-start gap-3">
                                        <input
                                            type="checkbox"
                                            id="agree_terms"
                                            checked={data.agree_terms}
                                            onChange={(e) => setData('agree_terms', e.target.checked)}
                                            className="mt-1 h-4 w-4 text-cebu-gold border-gray-300 rounded focus:ring-cebu-gold"
                                        />
                                        <label htmlFor="agree_terms" className="text-sm text-gray-600">
                                            I confirm that the information provided is accurate and I agree to the{' '}
                                            <a href="/terms" className="text-cebu-ocean hover:underline">
                                                Terms of Service
                                            </a>{' '}
                                            and{' '}
                                            <a href="/privacy" className="text-cebu-ocean hover:underline">
                                                Privacy Policy
                                            </a>
                                            . I understand that my event will be reviewed before being published.
                                        </label>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Navigation Buttons */}
                        <div className="flex justify-between mt-8">
                            {step > 1 ? (
                                <button
                                    type="button"
                                    onClick={prevStep}
                                    className="flex items-center px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-full hover:bg-gray-50 transition-colors"
                                >
                                    <ArrowLeft className="w-4 h-4 mr-2" />
                                    Previous
                                </button>
                            ) : (
                                <div />
                            )}

                            {step < 4 ? (
                                <button
                                    type="button"
                                    onClick={nextStep}
                                    disabled={!isStepValid()}
                                    className="flex items-center px-6 py-3 bg-cebu-gold text-gray-900 font-semibold rounded-full hover:bg-cebu-gold/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Next Step
                                    <ArrowRight className="w-4 h-4 ml-2" />
                                </button>
                            ) : (
                                <button
                                    type="submit"
                                    disabled={!isStepValid() || isSubmitting}
                                    className="flex items-center px-8 py-3 bg-cebu-gold text-gray-900 font-semibold rounded-full hover:bg-cebu-gold/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Submitting...
                                        </>
                                    ) : (
                                        <>
                                            Submit Event
                                            <CheckCircle className="w-4 h-4 ml-2" />
                                        </>
                                    )}
                                </button>
                            )}
                        </div>
                    </form>
                </div>
            </section>
        </PublicLayout>
    );
}
