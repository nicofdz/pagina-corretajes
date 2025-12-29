'use client';

import { PropertyCard } from '@/components/properties/PropertyCard';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

interface FeaturedPropertiesProps {
    properties: any[];
}

export function FeaturedProperties({ properties }: FeaturedPropertiesProps) {
    return (
        <section className="py-20 bg-muted/30">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <h2 className="text-3xl font-bold text-foreground mb-2">Propiedades Destacadas</h2>
                        <p className="text-muted-foreground">Explora nuestra selección exclusiva de oportunidades.</p>
                    </div>
                    <Link href="/propiedades" className="hidden md:block">
                        <Button variant="ghost" className="text-primary hover:text-primary/80">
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
                        <Button variant="outline" className="w-full">
                            Ver todas las propiedades
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
