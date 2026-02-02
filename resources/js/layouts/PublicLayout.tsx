import { Head } from '@inertiajs/react';
import { PropsWithChildren } from 'react';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';

interface PublicLayoutProps extends PropsWithChildren {
    title?: string;
    description?: string;
    transparent?: boolean;
}

export default function PublicLayout({
    title = 'Cebu Events',
    description = 'Discover the best events in Cebu City and nearby areas. Find festivals, concerts, workshops, nightlife, food events, and community gatherings.',
    transparent = false,
    children,
}: PublicLayoutProps) {
    return (
        <>
            <Head title={title}>
                <meta name="description" content={description} />
                <meta name="keywords" content="Cebu events, Cebu festivals, Sinulog, Cebu concerts, Cebu nightlife, what's happening in Cebu, Cebu events today" />
                <meta property="og:title" content={`${title} | Cebu Events`} />
                <meta property="og:description" content={description} />
                <meta property="og:type" content="website" />
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=playfair-display:400,500,600,700|inter:300,400,500,600,700"
                    rel="stylesheet"
                />
            </Head>
            <div className="min-h-screen flex flex-col bg-background">
                <Navbar transparent={transparent} />
                <main className="flex-1">
                    {children}
                </main>
                <Footer />
            </div>
        </>
    );
}
