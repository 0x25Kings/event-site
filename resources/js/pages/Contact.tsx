import { useState } from 'react';
import { useForm } from '@inertiajs/react';
import { Mail, Phone, MapPin, Send, Facebook, Instagram, Twitter, MessageSquare, Clock } from 'lucide-react';
import PublicLayout from '@/layouts/PublicLayout';

export default function Contact() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        // Simulate form submission - replace with actual API call
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSubmitted(true);
            reset();
        }, 1500);
    };

    const contactInfo = [
        {
            icon: Mail,
            title: 'Email Us',
            content: 'hello@cebuevents.ph',
            link: 'mailto:hello@cebuevents.ph',
            description: 'We usually reply within 24 hours',
        },
        {
            icon: Phone,
            title: 'Call Us',
            content: '+63 32 123 4567',
            link: 'tel:+63321234567',
            description: 'Mon-Fri from 9am to 6pm',
        },
        {
            icon: MapPin,
            title: 'Visit Us',
            content: 'Cebu City, Philippines 6000',
            link: 'https://maps.google.com/?q=Cebu+City+Philippines',
            description: 'The Queen City of the South',
        },
    ];

    const faqs = [
        {
            question: 'How can I submit an event?',
            answer: 'You can submit your event through our "Submit Event" page. Fill out the form with your event details and our team will review it within 24-48 hours.',
        },
        {
            question: 'Is it free to list events?',
            answer: 'Yes! Listing your event on Cebu Events is completely free. We want to help promote all events in Cebu, big or small.',
        },
        {
            question: 'How do I become a featured event?',
            answer: 'Featured events are selected based on relevance, community interest, and event quality. Contact us for partnership opportunities.',
        },
        {
            question: 'Can I edit my event after submission?',
            answer: 'Yes, you can request edits to your event by contacting us with your event details and the changes you\'d like to make.',
        },
    ];

    return (
        <PublicLayout title="Contact Us" description="Get in touch with Cebu Events. We'd love to hear from you!">
            {/* Hero Section */}
            <section className="pt-24 pb-12 lg:pt-32 lg:pb-16 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                        Get in Touch
                    </h1>
                    <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                        Have questions, suggestions, or want to partner with us? We'd love to hear from you!
                    </p>
                </div>
            </section>

            {/* Contact Cards */}
            <section className="py-12 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 -mt-24">
                        {contactInfo.map((info) => (
                            <a
                                key={info.title}
                                href={info.link}
                                target={info.icon === MapPin ? '_blank' : undefined}
                                rel={info.icon === MapPin ? 'noopener noreferrer' : undefined}
                                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow text-center group"
                            >
                                <div className="w-14 h-14 bg-cebu-gold/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-cebu-gold/20 transition-colors">
                                    <info.icon className="w-7 h-7 text-cebu-gold" />
                                </div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                                    {info.title}
                                </h3>
                                <p className="text-cebu-ocean font-medium mb-1">
                                    {info.content}
                                </p>
                                <p className="text-sm text-gray-500">
                                    {info.description}
                                </p>
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form & Map */}
            <section className="py-16 lg:py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div>
                            <h2 className="text-3xl font-display font-bold text-gray-900 mb-6">
                                Send Us a Message
                            </h2>
                            <p className="text-gray-600 mb-8">
                                Fill out the form below and we'll get back to you as soon as possible.
                            </p>

                            {isSubmitted ? (
                                <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
                                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <Send className="w-8 h-8 text-green-600" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-green-800 mb-2">
                                        Message Sent!
                                    </h3>
                                    <p className="text-green-700">
                                        Thank you for reaching out. We'll get back to you within 24 hours.
                                    </p>
                                    <button
                                        onClick={() => setIsSubmitted(false)}
                                        className="mt-6 text-green-700 font-medium hover:underline"
                                    >
                                        Send another message
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        <div>
                                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                                                Your Name
                                            </label>
                                            <input
                                                type="text"
                                                id="name"
                                                value={data.name}
                                                onChange={(e) => setData('name', e.target.value)}
                                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cebu-gold focus:border-transparent"
                                                placeholder="Juan dela Cruz"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                                Email Address
                                            </label>
                                            <input
                                                type="email"
                                                id="email"
                                                value={data.email}
                                                onChange={(e) => setData('email', e.target.value)}
                                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cebu-gold focus:border-transparent"
                                                placeholder="juan@example.com"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                                            Subject
                                        </label>
                                        <input
                                            type="text"
                                            id="subject"
                                            value={data.subject}
                                            onChange={(e) => setData('subject', e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cebu-gold focus:border-transparent"
                                            placeholder="How can we help?"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                                            Message
                                        </label>
                                        <textarea
                                            id="message"
                                            rows={5}
                                            value={data.message}
                                            onChange={(e) => setData('message', e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cebu-gold focus:border-transparent resize-none"
                                            placeholder="Tell us more about your inquiry..."
                                            required
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full flex items-center justify-center px-6 py-4 bg-cebu-gold text-gray-900 font-semibold rounded-full hover:bg-cebu-gold/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                                Sending...
                                            </>
                                        ) : (
                                            <>
                                                <Send className="w-5 h-5 mr-2" />
                                                Send Message
                                            </>
                                        )}
                                    </button>
                                </form>
                            )}
                        </div>

                        {/* Map & Social */}
                        <div>
                            {/* Map */}
                            <div className="bg-gray-100 rounded-2xl overflow-hidden h-[300px] mb-8">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125706.89407785105!2d123.77839736606326!3d10.31569737429234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33a999258a7a92ef%3A0x5ed27c93bffc971c!2sCebu%20City%2C%20Cebu%2C%20Philippines!5e0!3m2!1sen!2sus!4v1699000000000!5m2!1sen!2sus"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="Cebu Events Location"
                                />
                            </div>

                            {/* Office Hours */}
                            <div className="bg-gray-50 rounded-2xl p-6 mb-8">
                                <div className="flex items-center gap-3 mb-4">
                                    <Clock className="w-6 h-6 text-cebu-gold" />
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        Office Hours
                                    </h3>
                                </div>
                                <div className="space-y-2 text-gray-600">
                                    <div className="flex justify-between">
                                        <span>Monday - Friday</span>
                                        <span className="font-medium">9:00 AM - 6:00 PM</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Saturday</span>
                                        <span className="font-medium">10:00 AM - 4:00 PM</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Sunday</span>
                                        <span className="font-medium text-gray-400">Closed</span>
                                    </div>
                                </div>
                            </div>

                            {/* Social Media */}
                            <div className="bg-gray-50 rounded-2xl p-6">
                                <div className="flex items-center gap-3 mb-4">
                                    <MessageSquare className="w-6 h-6 text-cebu-gold" />
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        Follow Us
                                    </h3>
                                </div>
                                <p className="text-gray-600 mb-4">
                                    Stay updated with the latest events and announcements.
                                </p>
                                <div className="flex gap-4">
                                    <a
                                        href="https://facebook.com/cebuevents"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                    >
                                        <Facebook className="w-5 h-5" />
                                        <span className="text-sm font-medium">Facebook</span>
                                    </a>
                                    <a
                                        href="https://instagram.com/cebuevents"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:opacity-90 transition-opacity"
                                    >
                                        <Instagram className="w-5 h-5" />
                                        <span className="text-sm font-medium">Instagram</span>
                                    </a>
                                    <a
                                        href="https://twitter.com/cebuevents"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors"
                                    >
                                        <Twitter className="w-5 h-5" />
                                        <span className="text-sm font-medium">Twitter</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-16 lg:py-24 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
                            Frequently Asked Questions
                        </h2>
                        <p className="text-gray-600">
                            Quick answers to common questions
                        </p>
                    </div>

                    <div className="space-y-6">
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-xl p-6 shadow-sm"
                            >
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                    {faq.question}
                                </h3>
                                <p className="text-gray-600">
                                    {faq.answer}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
