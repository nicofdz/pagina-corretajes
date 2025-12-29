import { createClient } from '@/lib/supabase/server';
import { PropertyCard } from '@/components/properties/PropertyCard';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Search, ArrowLeft } from 'lucide-react';

export const revalidate = 0; // Disable static caching for now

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
    <div className="container mx-auto px-4 py-12">
      <Link href="/">
        <Button variant="ghost" className="mb-6 pl-0 hover:pl-2 transition-all">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Volver al inicio
        </Button>
      </Link>

      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Propiedades Disponibles</h1>
          <p className="text-muted-foreground">Encuentra tu próximo hogar en nuestro catálogo.</p>
        </div>

        {/* Simple Filter Placeholder */}
        <div className="flex gap-2">
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar..."
              className="h-10 pl-4 pr-10 rounded-md border border-input bg-background/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Search className="absolute right-3 top-2.5 h-4 w-4 text-muted-foreground" />
          </div>
        </div>
      </div>

      {properties.length === 0 ? (
        <div className="text-center py-20 bg-muted/20 rounded-xl border border-dashed border-border">
          <h3 className="text-xl font-semibold text-foreground mb-2">No se encontraron propiedades</h3>
          <p className="text-muted-foreground">Intenta ajustar tus filtros o vuelve más tarde.</p>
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
              image={prop.images?.[0] || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa'} // Fallback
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
  );
}
