'use client';

import Link from 'next/link';
import Image from 'next/image';
import { MapPin, BedDouble, Bath, Ruler, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PropertyCardProps {
    id: string; // or number
    title: string;
    price: number;
    currency: 'CLP' | 'UF';
    image: string;
    address: string;
    bedrooms: number;
    bathrooms: number;
    surface: number;
    type: string;
}

export function PropertyCard({
    id,
    title,
    price,
    currency,
    image,
    address,
    bedrooms,
    bathrooms,
    surface,
    type
}: PropertyCardProps) {

    const formattedPrice = currency === 'CLP'
        ? new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(price)
        : `${new Intl.NumberFormat('es-CL').format(price)} UF`;

    return (
        <div className="group rounded-xl border border-border bg-card text-card-foreground shadow-sm transition-all hover:shadow-lg hover:-translate-y-1 overflow-hidden flex flex-col h-full">
            {/* Image Container */}
            <div className="relative aspect-[4/3] overflow-hidden">
                <div className="absolute top-3 left-3 z-10">
                    <span className="bg-primary/90 text-white text-xs font-semibold px-2.5 py-1 rounded shadow-sm backdrop-blur-sm">
                        {type}
                    </span>
                </div>

                {/* Fallback image if next/image fails or for placeholder */}
                <div className="w-full h-full bg-slate-200 relative group-hover:scale-105 transition-transform duration-500">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                </div>

                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-lg line-clamp-1 tracking-tight">{title}</h3>
                </div>

                <p className="text-secondary font-bold text-xl mb-4">
                    {formattedPrice}
                </p>

                <div className="flex items-center text-muted-foreground text-sm mb-4">
                    <MapPin className="h-4 w-4 mr-1 shrink-0" />
                    <span className="truncate">{address}</span>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-3 gap-2 py-4 border-t border-border mt-auto">
                    <div className="flex flex-col items-center justify-center p-2 rounded-lg bg-muted/50">
                        <BedDouble className="h-4 w-4 mb-1 text-primary" />
                        <span className="text-xs font-medium">{bedrooms} Dorms.</span>
                    </div>
                    <div className="flex flex-col items-center justify-center p-2 rounded-lg bg-muted/50">
                        <Bath className="h-4 w-4 mb-1 text-primary" />
                        <span className="text-xs font-medium">{bathrooms} Baños</span>
                    </div>
                    <div className="flex flex-col items-center justify-center p-2 rounded-lg bg-muted/50">
                        <Ruler className="h-4 w-4 mb-1 text-primary" />
                        <span className="text-xs font-medium">{surface} m²</span>
                    </div>
                </div>

                <div className="mt-4 pt-3">
                    <Link href={`/propiedades/${id}`} className="w-full">
                        <Button className="w-full group/btn" variant="outline">
                            Ver Detalles
                            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
