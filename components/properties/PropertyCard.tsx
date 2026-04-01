'use client';

import Link from 'next/link';
import Image from 'next/image';
import { MapPin, BedDouble, Bath, Ruler, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface PropertyCardProps {
    id: string;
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
        <Card className="group border-slate-200 dark:border-white/10 bg-white/60 dark:bg-black/60 backdrop-blur-md text-slate-900 dark:text-white shadow-xl transition-all hover:shadow-2xl hover:-translate-y-1 overflow-hidden flex flex-col h-full hover:bg-white/80 dark:hover:bg-black/70">
            {/* Contenedor de Imagen */}
            <div className="relative aspect-[4/3] overflow-hidden">
                <div className="absolute top-3 left-3 z-10">
                    <span className="bg-blue-600/90 text-white text-xs font-semibold px-2.5 py-1 rounded shadow-sm backdrop-blur-sm">
                        {type}
                    </span>
                </div>

                {/* Imagen alternativa si falla next/image */}
                <div className="w-full h-full bg-slate-200 dark:bg-slate-800 relative group-hover:scale-105 transition-transform duration-500">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                </div>

                {/* Degradado superpuesto */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Contenido */}
            <div className="p-5 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-lg line-clamp-1 tracking-tight text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-primary transition-colors">{title}</h3>
                </div>

                <p className="text-blue-400 font-bold text-xl mb-4">
                    {formattedPrice}
                </p>

                <div className="flex items-center text-slate-600 dark:text-slate-300 text-sm mb-4 transition-colors">
                    <MapPin className="h-4 w-4 mr-1 shrink-0 text-slate-400" />
                    <span className="truncate">{address}</span>
                </div>

                {/* Cuadrícula de características */}
                <div className="grid grid-cols-3 gap-2 py-4 border-t border-slate-200 dark:border-white/10 mt-auto transition-colors">
                    <div className="flex flex-col items-center justify-center p-2 rounded-lg bg-slate-50 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 hover:scale-105 transition-all cursor-default">
                        <BedDouble className="h-4 w-4 mb-1 text-blue-500 dark:text-blue-400 transition-colors" />
                        <span className="text-xs font-medium text-slate-600 dark:text-slate-300 transition-colors">{bedrooms} Dorms.</span>
                    </div>
                    <div className="flex flex-col items-center justify-center p-2 rounded-lg bg-slate-50 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 hover:scale-105 transition-all cursor-default">
                        <Bath className="h-4 w-4 mb-1 text-emerald-500 dark:text-emerald-400 transition-colors" />
                        <span className="text-xs font-medium text-slate-600 dark:text-slate-300 transition-colors">{bathrooms} Baños</span>
                    </div>
                    <div className="flex flex-col items-center justify-center p-2 rounded-lg bg-slate-50 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 hover:scale-105 transition-all cursor-default">
                        <Ruler className="h-4 w-4 mb-1 text-amber-500 dark:text-amber-400 transition-colors" />
                        <span className="text-xs font-medium text-slate-600 dark:text-slate-300 transition-colors">{surface} m²</span>
                    </div>
                </div>

                <div className="mt-4 pt-3">
                    <Link href={`/propiedades/${id}`} className="w-full">
                        <Button variant="secondary" className="w-full group/btn border-none transition-all">
                            Ver Detalles
                            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                        </Button>
                    </Link>
                </div>
            </div>
        </Card>
    );
}
