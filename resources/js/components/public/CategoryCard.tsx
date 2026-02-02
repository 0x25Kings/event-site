import { Link } from '@inertiajs/react';

interface CategoryCardProps {
    name: string;
    icon: string;
    href: string;
    count?: number;
}

export default function CategoryCard({ name, icon, href, count }: CategoryCardProps) {
    return (
        <Link
            href={href}
            className="group flex flex-col items-center p-6 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all duration-300"
        >
            <span className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                {icon}
            </span>
            <span className="text-sm font-medium text-white uppercase tracking-wider">
                {name}
            </span>
            {count !== undefined && (
                <span className="text-xs text-gray-300 mt-1">
                    {count} events
                </span>
            )}
        </Link>
    );
}
