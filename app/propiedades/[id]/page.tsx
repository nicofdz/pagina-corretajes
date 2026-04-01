import { createClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { PropertyGallery } from '@/components/properties/PropertyGallery';
import { ContactForm } from '@/components/properties/ContactForm';
import { MapPin, BedDouble, Bath, Ruler, ArrowLeft, Phone, Mail } from 'lucide-react';
import Link from 'next/link';
import { PropertyTracker } from '@/components/analytics/PropertyTracker';

export const revalidate = 0; // Para métricas en tiempo real

interface PropertyPageProps {
    params: Promise<{
        id: string;
    }>;
}

// obtener datos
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
        <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300">
            <PropertyTracker propertyId={id} />
            {/* Efecto de fondo ambiental */}
            <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-100/50 dark:from-blue-900/20 via-transparent dark:via-slate-900/0 to-transparent pointer-events-none" />

            <div className="container mx-auto px-4 py-24 relative z-10">
                <Link href="/propiedades">
                    <Button variant="ghost" className="mb-8 pl-0 text-slate-400 hover:text-white hover:pl-2 transition-all group">
                        <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                        Volver al listado
                    </Button>
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Contenido principal (Imágenes + Descripción) */}
                    <div className="lg:col-span-2 space-y-10">
                        {/* Componente de Galería */}
                        <div className="relative">
                            <PropertyGallery
                                images={property.images && property.images.length > 0
                                    ? property.images
                                    : ['https://images.unsplash.com/photo-1560518883-ce09059eeffa']}
                                videos={property.videos}
                                title={property.title}
                            />
                            <div className="absolute top-4 left-4 z-10 pointer-events-none">
                                <span className={`px-4 py-1.5 rounded-full text-sm font-bold shadow-lg backdrop-blur-md ${property.operation === 'Venta'
                                    ? 'bg-blue-600/90 text-white border border-blue-500/50'
                                    : 'bg-emerald-600/90 text-white border border-emerald-500/50'
                                    }`}>
                                    {property.operation}
                                </span>
                            </div>
                        </div>

                        {/* Cabecera de detalles */}
                        <div className="space-y-6">
                            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                                <div className="space-y-2">
                                    <h1 className="text-4xl font-bold text-slate-900 dark:text-white tracking-tight transition-colors">{property.title}</h1>
                                    <div className="flex items-center text-slate-600 dark:text-slate-400 text-lg transition-colors">
                                        <MapPin className="h-5 w-5 mr-2 text-blue-600 dark:text-blue-400 shrink-0 transition-colors" />
                                        {property.address}, {property.commune}, {property.region}
                                    </div>
                                </div>
                                <div className="text-left md:text-right bg-white dark:bg-white/5 md:bg-transparent p-4 md:p-0 rounded-xl border border-slate-200 dark:border-white/10 md:border-0 backdrop-blur-sm md:backdrop-blur-none inline-block shadow-sm md:shadow-none transition-colors">
                                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-1 transition-colors">Valor de la propiedad</p>
                                    <p className="text-4xl font-bold text-blue-600 dark:text-blue-400 tracking-tight transition-colors">{formattedPrice}</p>
                                </div>
                            </div>

                            <hr className="border-white/10" />

                            {/* Cuadrícula de características clave */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 p-5 rounded-2xl flex flex-col items-center justify-center text-center hover:bg-slate-50 dark:hover:bg-white/10 transition-colors backdrop-blur-sm group shadow-sm dark:shadow-none">
                                    <div className="bg-blue-50 dark:bg-blue-500/20 p-3 rounded-full mb-3 group-hover:scale-110 transition-transform">
                                        <BedDouble className="h-6 w-6 text-blue-600 dark:text-blue-400 transition-colors" />
                                    </div>
                                    <span className="block text-sm text-slate-600 dark:text-slate-400 mb-0.5 transition-colors">Dormitorios</span>
                                    <span className="text-xl font-bold text-slate-900 dark:text-white transition-colors">{property.bedrooms}</span>
                                </div>
                                <div className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 p-5 rounded-2xl flex flex-col items-center justify-center text-center hover:bg-slate-50 dark:hover:bg-white/10 transition-colors backdrop-blur-sm group shadow-sm dark:shadow-none">
                                    <div className="bg-blue-50 dark:bg-blue-500/20 p-3 rounded-full mb-3 group-hover:scale-110 transition-transform">
                                        <Bath className="h-6 w-6 text-blue-600 dark:text-blue-400 transition-colors" />
                                    </div>
                                    <span className="block text-sm text-slate-600 dark:text-slate-400 mb-0.5 transition-colors">Baños</span>
                                    <span className="text-xl font-bold text-slate-900 dark:text-white transition-colors">{property.bathrooms}</span>
                                </div>
                                <div className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 p-5 rounded-2xl flex flex-col items-center justify-center text-center hover:bg-slate-50 dark:hover:bg-white/10 transition-colors backdrop-blur-sm group shadow-sm dark:shadow-none">
                                    <div className="bg-blue-50 dark:bg-blue-500/20 p-3 rounded-full mb-3 group-hover:scale-110 transition-transform">
                                        <Ruler className="h-6 w-6 text-blue-600 dark:text-blue-400 transition-colors" />
                                    </div>
                                    <span className="block text-sm text-slate-600 dark:text-slate-400 mb-0.5 transition-colors">Construido</span>
                                    <span className="text-xl font-bold text-slate-900 dark:text-white transition-colors">{property.surface_built} m²</span>
                                </div>
                                <div className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 p-5 rounded-2xl flex flex-col items-center justify-center text-center hover:bg-slate-50 dark:hover:bg-white/10 transition-colors backdrop-blur-sm group shadow-sm dark:shadow-none">
                                    <div className="bg-blue-50 dark:bg-blue-500/20 p-3 rounded-full mb-3 group-hover:scale-110 transition-transform">
                                        <Ruler className="h-6 w-6 text-blue-600 dark:text-blue-400 transition-colors" />
                                    </div>
                                    <span className="block text-sm text-slate-600 dark:text-slate-400 mb-0.5 transition-colors">Total</span>
                                    <span className="text-xl font-bold text-slate-900 dark:text-white transition-colors">{property.surface_total} m²</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl p-8 backdrop-blur-sm shadow-sm dark:shadow-none transition-colors">
                            <h3 className="text-2xl font-semibold mb-6 text-slate-900 dark:text-white flex items-center gap-2 transition-colors">
                                <span className="w-1 h-8 bg-blue-600 dark:bg-blue-500 rounded-full inline-block transition-colors"></span>
                                Descripción
                            </h3>
                            <div className="prose dark:prose-invert prose-slate max-w-none text-slate-700 dark:text-slate-300 whitespace-pre-line leading-relaxed transition-colors">
                                {property.description || "Sin descripción disponible."}
                            </div>
                        </div>

                        {/* Mapa de Ubicación */}
                        <div className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl p-8 backdrop-blur-sm shadow-sm dark:shadow-none transition-colors overflow-hidden flex flex-col">
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
                                <h3 className="text-2xl font-semibold text-slate-900 dark:text-white flex items-center gap-2 transition-colors">
                                    <span className="w-1 h-8 bg-blue-600 dark:bg-blue-500 rounded-full inline-block transition-colors"></span>
                                    Ubicación
                                </h3>
                                <a
                                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${property.address}, ${property.commune}, ${property.region}, Chile`)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <Button variant="outline" className="w-full sm:w-auto border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                                        <MapPin className="w-4 h-4 mr-2" />
                                        Abrir en Google Maps
                                    </Button>
                                </a>
                            </div>

                            <div className="w-full h-80 sm:h-96 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 relative">
                                <iframe
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    loading="lazy"
                                    allowFullScreen
                                    referrerPolicy="no-referrer-when-downgrade"
                                    src={`https://maps.google.com/maps?q=${encodeURIComponent(`${property.address}, ${property.commune}, ${property.region}, Chile`)}&output=embed`}
                                ></iframe>
                            </div>
                            <div className="mt-4 flex items-center text-slate-600 dark:text-slate-400 text-sm transition-colors">
                                <MapPin className="h-4 w-4 mr-2 text-slate-400 shrink-0 transition-colors" />
                                {property.address}, {property.commune}, {property.region}
                            </div>
                        </div>
                    </div>

                    {/* Barra lateral (Contacto) */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24 space-y-6">
                            <ContactForm propertyId={id} propertyTitle={property.title} />


                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
