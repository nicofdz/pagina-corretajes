import { createClient } from '@/lib/supabase/server';
import { PropertyCard } from '@/components/properties/PropertyCard';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Search, ArrowLeft } from 'lucide-react';

export const revalidate = 0; // Deshabilitar caché estática por ahora

async function getProperties() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .eq('status', 'active')
    .is('deleted_at', null)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching properties:', error);
    return [];
  }

  return data || [];
}

export default async function PropertiesPage() {
  const properties = await getProperties();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Efecto de fondo ambiental */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-100/50 dark:from-blue-900/20 via-transparent dark:via-slate-900/0 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 py-24 relative z-10">
        <Link href="/">
          <Button variant="ghost" className="mb-8 pl-0 text-slate-400 hover:text-white hover:pl-2 transition-all group">
            <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Volver al inicio
          </Button>
        </Link>

        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white tracking-tight transition-colors">Propiedades Disponibles</h1>
            <p className="text-slate-600 dark:text-slate-400 text-lg transition-colors">Encuentra tu próximo hogar en nuestro catálogo exclusivo.</p>
          </div>

          {/* Barra de búsqueda */}
          <div className="w-full md:w-auto relative group">
            <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative">
              <input
                type="text"
                placeholder="Buscar por ubicación..."
                className="w-full md:w-80 h-12 pl-11 pr-4 rounded-xl border border-slate-200 dark:border-white/10 bg-white/50 dark:bg-white/5 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 backdrop-blur-sm transition-all shadow-sm dark:shadow-lg"
              />
              <Search className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
            </div>
          </div>
        </div>

        {properties.length === 0 ? (
          <div className="text-center py-32 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-sm">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-800/50 mb-6 border border-white/5">
              <Search className="h-8 w-8 text-slate-500" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">No se encontraron propiedades</h3>
            <p className="text-slate-400 max-w-md mx-auto">
              Intenta ajustar tus filtros de búsqueda o vuelve más tarde para ver nuevas publicaciones.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((prop: any) => (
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
        )}
      </div>
    </div>
  );
}
