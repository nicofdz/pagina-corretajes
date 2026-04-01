'use client';

import { PropertyCard } from '@/components/properties/PropertyCard';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

interface FeaturedPropertiesProps {
    properties: any[];
}

export function FeaturedProperties({ properties }: FeaturedPropertiesProps) {
    return (
        <section className="py-20">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <h2 className="text-3xl font-bold text-white mb-2 drop-shadow-md">Propiedades Destacadas</h2>
                        <p className="text-slate-200 drop-shadow-sm">Explora nuestra selección exclusiva de oportunidades.</p>
                    </div>
                    <Link href="/propiedades" className="hidden md:block">
                        <Button variant="ghost" className="text-white hover:text-white/80 hover:bg-white/10">
                            Ver todas las propiedades &rarr;
                        </Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {properties.map((prop) => (
                        <PropertyCard
                            key={prop.id}
                            id={prop.id}
                            title={prop.title}
                            price={prop.price}
                            currency={prop.currency}
                            image={prop.images?.[0] || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa'}
                            address={`${prop.address}, ${prop.commune}`}
                            bedrooms={prop.bedrooms}
                            bathrooms={prop.bathrooms}
                            surface={prop.surface_total}
                            type={prop.type}
                        />
                    ))}
                </div>

                <div className="mt-10 text-center md:hidden">
                    <Link href="/propiedades">
                        <Button variant="outline" className="w-full bg-black/50 text-white border-white/20">
                            Ver todas las propiedades
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
