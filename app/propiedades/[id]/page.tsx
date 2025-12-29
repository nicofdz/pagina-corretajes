import { createClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { PropertyGallery } from '@/components/properties/PropertyGallery';
import { MapPin, BedDouble, Bath, Ruler, ArrowLeft, Phone, Mail } from 'lucide-react';
import Link from 'next/link';

export const revalidate = 60;

interface PropertyPageProps {
    params: Promise<{
        id: string;
    }>;
}

// Helper to fetch data
async function getProperty(id: string) {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from('properties')
        .select('*')
        .eq('id', id)
        .single();

    if (error || !data) return null;
    return data;
}

export default async function PropertyPage({ params }: PropertyPageProps) {
    const { id } = await params;
    const property = await getProperty(id);

    if (!property) {
        notFound();
    }

    const formattedPrice = property.currency === 'CLP'
        ? new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(property.price)
        : `${new Intl.NumberFormat('es-CL').format(property.price)} UF`;

    return (
        <div className="container mx-auto px-4 py-12">
            <Link href="/propiedades">
                <Button variant="ghost" className="mb-6 pl-0 hover:pl-2 transition-all">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Volver al listado
                </Button>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Main Content (Images + Desc) */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Gallery Component */}
                    <div className="relative">
                        <PropertyGallery
                            images={property.images && property.images.length > 0
                                ? property.images
                                : ['https://images.unsplash.com/photo-1560518883-ce09059eeffa']}
                            title={property.title}
                        />
                        <div className="absolute top-4 left-4 z-10 pointer-events-none">
                            <span className="bg-primary text-white px-3 py-1 rounded-md text-sm font-semibold shadow-sm">{property.operation}</span>
                        </div>
                    </div>

                    {/* Details */}
                    <div>
                        <div className="flex justify-between items-start">
                            <div>
                                <h1 className="text-3xl font-bold text-foreground mb-2">{property.title}</h1>
                                <div className="flex items-center text-muted-foreground">
                                    <MapPin className="h-5 w-5 mr-2 text-secondary" />
                                    {property.address}, {property.commune}, {property.region}
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-3xl font-bold text-secondary">{formattedPrice}</p>
                            </div>
                        </div>

                        <hr className="my-6 border-border" />

                        {/* Key Specs Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                            <div className="bg-muted/50 p-4 rounded-xl text-center">
                                <span className="block text-sm text-muted-foreground mb-1">Dormitorios</span>
                                <div className="flex items-center justify-center gap-2 font-semibold">
                                    <BedDouble className="h-5 w-5 text-primary" />
                                    {property.bedrooms}
                                </div>
                            </div>
                            <div className="bg-muted/50 p-4 rounded-xl text-center">
                                <span className="block text-sm text-muted-foreground mb-1">Baños</span>
                                <div className="flex items-center justify-center gap-2 font-semibold">
                                    <Bath className="h-5 w-5 text-primary" />
                                    {property.bathrooms}
                                </div>
                            </div>
                            <div className="bg-muted/50 p-4 rounded-xl text-center">
                                <span className="block text-sm text-muted-foreground mb-1">Construido</span>
                                <div className="flex items-center justify-center gap-2 font-semibold">
                                    <Ruler className="h-5 w-5 text-primary" />
                                    {property.surface_built} m²
                                </div>
                            </div>
                            <div className="bg-muted/50 p-4 rounded-xl text-center">
                                <span className="block text-sm text-muted-foreground mb-1">Total</span>
                                <div className="flex items-center justify-center gap-2 font-semibold">
                                    <Ruler className="h-5 w-5 text-primary" />
                                    {property.surface_total} m²
                                </div>
                            </div>
                        </div>

                        <h3 className="text-xl font-semibold mb-4 text-foreground">Descripción</h3>
                        <div className="prose prose-slate dark:prose-invert max-w-none text-muted-foreground whitespace-pre-line">
                            {property.description || "Sin descripción disponible."}
                        </div>
                    </div>
                </div>

                {/* Sidebar (Contact) */}
                <div className="lg:col-span-1">
                    <div className="bg-card border border-border rounded-xl p-6 shadow-sm sticky top-24">
                        <h3 className="text-xl font-bold text-foreground mb-4">Contactar Corredor</h3>
                        <div className="space-y-4">
                            <Button className="w-full h-12 text-lg gap-2 bg-green-600 hover:bg-green-700">
                                <Phone className="h-5 w-5" />
                                WhatsApp
                            </Button>
                            <Button variant="outline" className="w-full h-12 gap-2">
                                <Mail className="h-5 w-5" />
                                Enviar Correo
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
