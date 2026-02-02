import { Link } from '@inertiajs/react';
import { ArrowRight, Heart, Users, Calendar, MapPin, Star, Award } from 'lucide-react';
import PublicLayout from '@/layouts/PublicLayout';

const teamMembers = [
    {
        name: 'Maria Santos',
        role: 'Founder & CEO',
        image: '/images/Tourest Spot/Basilica-Minore-del-Santo-Nino-Cebu-City--700x465.jpg',
        bio: 'A proud Cebuana passionate about promoting local culture and events.',
    },
    {
        name: 'Juan dela Cruz',
        role: 'Events Director',
        image: '/images/Tourest Spot/Cebu-Metropolitan-Cathedral-700x525.jpeg',
        bio: 'Expert event organizer with over 10 years experience in the industry.',
    },
    {
        name: 'Ana Reyes',
        role: 'Community Manager',
        image: '/images/Tourest Spot/Casa-Gorordo-Museum-700x467.jpeg',
        bio: 'Connecting Cebuanos with the best events and experiences.',
    },
];

const stats = [
    { number: '5,000+', label: 'Events Listed', icon: Calendar },
    { number: '100K+', label: 'Monthly Visitors', icon: Users },
    { number: '500+', label: 'Event Organizers', icon: Award },
    { number: '50+', label: 'Venues Featured', icon: MapPin },
];

const values = [
    {
        title: 'Community First',
        description: 'We believe in building a stronger Cebu community by connecting people through shared experiences and events.',
        icon: Heart,
    },
    {
        title: 'Local Pride',
        description: 'We celebrate Cebuano culture, traditions, and the unique spirit that makes our city special.',
        icon: Star,
    },
    {
        title: 'Accessibility',
        description: 'Everyone deserves to discover amazing events. We make it easy for locals and tourists alike.',
        icon: Users,
    },
];

export default function About() {
    return (
        <PublicLayout title="About Us" description="Learn about Cebu Events - your ultimate guide to discovering the best events in Cebu City and beyond.">
            {/* Hero Section */}
            <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <img
                        src="/images/backgroun/bg.jpg"
                        alt=""
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
                        About Cebu Events
                    </h1>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                        We're on a mission to help everyone discover, promote, and experience the vibrant events 
                        that make Cebu the most exciting city in the Visayas.
                    </p>
                </div>
            </section>

            {/* Our Story Section */}
            <section className="py-16 lg:py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <span className="text-cebu-gold font-semibold text-sm uppercase tracking-wider">
                                Our Story
                            </span>
                            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mt-2 mb-6">
                                Born from Love for Cebu
                            </h2>
                            <div className="space-y-4 text-gray-600 leading-relaxed">
                                <p>
                                    Cebu Events started in 2020 with a simple idea: make it easier for people to discover 
                                    what's happening in our beloved city. As lifelong Cebuanos, we noticed that many amazing 
                                    local events often went unnoticed because there was no central place to find them.
                                </p>
                                <p>
                                    From the grandeur of Sinulog Festival to intimate community gatherings, from beachside 
                                    concerts to business summits—Cebu has something for everyone. We wanted to create a 
                                    platform that celebrates this diversity and connects people with experiences they'll 
                                    remember forever.
                                </p>
                                <p>
                                    Today, Cebu Events is the go-to destination for locals and tourists looking to explore 
                                    the Queen City of the South. We're proud to support local organizers, promote tourism, 
                                    and bring our community together.
                                </p>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="grid grid-cols-2 gap-4">
                                <img
                                    src="/images/Tourest Spot/Magellans-Cross-700x394.jpg"
                                    alt="Magellan's Cross"
                                    className="rounded-2xl w-full h-48 object-cover"
                                />
                                <img
                                    src="/images/Tourest Spot/temple-of-leah.jpg"
                                    alt="Temple of Leah"
                                    className="rounded-2xl w-full h-48 object-cover mt-8"
                                />
                                <img
                                    src="/images/Tourest Spot/Kawasan Falls.webp"
                                    alt="Kawasan Falls"
                                    className="rounded-2xl w-full h-48 object-cover"
                                />
                                <img
                                    src="/images/Tourest Spot/sumilon-island.jpg"
                                    alt="Sumilon Island"
                                    className="rounded-2xl w-full h-48 object-cover mt-8"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-cebu-gold">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat) => (
                            <div key={stat.label} className="text-center">
                                <div className="inline-flex items-center justify-center w-12 h-12 bg-gray-900/10 rounded-full mb-4">
                                    <stat.icon className="w-6 h-6 text-gray-900" />
                                </div>
                                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-1">
                                    {stat.number}
                                </div>
                                <div className="text-sm text-gray-800">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Values Section */}
            <section className="py-16 lg:py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <span className="text-cebu-gold font-semibold text-sm uppercase tracking-wider">
                            What We Believe
                        </span>
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mt-2">
                            Our Core Values
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {values.map((value) => (
                            <div
                                key={value.title}
                                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow"
                            >
                                <div className="w-14 h-14 bg-cebu-gold/10 rounded-2xl flex items-center justify-center mb-6">
                                    <value.icon className="w-7 h-7 text-cebu-gold" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                                    {value.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {value.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Cebu Culture Section */}
            <section className="py-16 lg:py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="order-2 lg:order-1">
                            <img
                                src="/images/Tourest Spot/Basilica-Minore-del-Santo-Nino-Cebu-City--700x465.jpg"
                                alt="Basilica del Santo Niño"
                                className="rounded-2xl shadow-lg w-full"
                            />
                        </div>
                        <div className="order-1 lg:order-2">
                            <span className="text-cebu-gold font-semibold text-sm uppercase tracking-wider">
                                Discover Cebu
                            </span>
                            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mt-2 mb-6">
                                A Rich Cultural Heritage
                            </h2>
                            <div className="space-y-4 text-gray-600 leading-relaxed">
                                <p>
                                    Cebu is more than just beautiful beaches and vibrant nightlife. It's a city 
                                    steeped in history, being the cradle of Christianity in the Philippines and 
                                    home to some of the country's most important historical landmarks.
                                </p>
                                <p>
                                    From the Basilica del Santo Niño to Magellan's Cross, from Fort San Pedro to 
                                    the Taoist Temple—every corner of Cebu tells a story. Our festivals, like the 
                                    world-famous Sinulog, bring these stories to life through music, dance, and 
                                    community celebration.
                                </p>
                                <p>
                                    We're proud to showcase events that honor this heritage while embracing the 
                                    modern, dynamic spirit of contemporary Cebu.
                                </p>
                            </div>
                            <Link
                                href="/events?category=cultural"
                                className="inline-flex items-center mt-6 text-cebu-gold font-semibold hover:underline"
                            >
                                Explore Cultural Events
                                <ArrowRight className="w-4 h-4 ml-2" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-16 lg:py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <span className="text-cebu-gold font-semibold text-sm uppercase tracking-wider">
                            Meet the Team
                        </span>
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mt-2">
                            The People Behind Cebu Events
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {teamMembers.map((member) => (
                            <div
                                key={member.name}
                                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                            >
                                <div className="h-64 overflow-hidden">
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="p-6 text-center">
                                    <h3 className="text-xl font-semibold text-gray-900">
                                        {member.name}
                                    </h3>
                                    <p className="text-cebu-gold font-medium mb-3">
                                        {member.role}
                                    </p>
                                    <p className="text-gray-600 text-sm">
                                        {member.bio}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 lg:py-24 bg-gray-900 text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                        Ready to Discover Cebu?
                    </h2>
                    <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
                        Whether you're a local looking for something new or a tourist exploring our city, 
                        we've got the perfect events waiting for you.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/events"
                            className="inline-flex items-center justify-center px-8 py-4 bg-cebu-gold text-gray-900 font-semibold rounded-full hover:bg-cebu-gold/90 transition-colors"
                        >
                            Browse Events
                            <ArrowRight className="w-5 h-5 ml-2" />
                        </Link>
                        <Link
                            href="/submit-event"
                            className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-gray-900 transition-colors"
                        >
                            Submit Your Event
                        </Link>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
