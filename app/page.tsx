import { Hero } from '@/components/home/Hero';
import { FeaturedProperties } from '@/components/home/FeaturedProperties';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Building2, Users, Award, TrendingUp } from 'lucide-react';

import { createClient } from '@/lib/supabase/server';

// ... other imports

export const revalidate = 0; // Dynamic data

async function getFeaturedProperties() {
  const supabase = await createClient();
  const { data } = await supabase
    .from('properties')
    .select('*')
    .eq('status', 'active')
    .is('deleted_at', null)
    .order('featured', { ascending: false }) // Prioritize featured
    .order('created_at', { ascending: false })
    .limit(3);

  return data || [];
}

export default async function Home() {
  const featuredProperties = await getFeaturedProperties();

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      <Hero />

      <FeaturedProperties properties={featuredProperties} />

      {/* About / Trust Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-slate-900">
                Más de 10 años conectando personas con sus sueños
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                En nuestra corredora, entendemos que una propiedad no es solo un bien raíz,
                sino el escenario de tu futuro. Nos dedicamos a ofrecer un servicio
                transparente, ágil y personalizado.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="flex flex-col gap-2">
                  <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                    <Users className="h-5 w-5" />
                  </div>
                  <h4 className="font-semibold text-slate-900">Asesoría Integral</h4>
                  <p className="text-sm text-slate-500">Te acompañamos en todo el proceso legal y comercial.</p>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="h-10 w-10 bg-secondary/10 rounded-lg flex items-center justify-center text-secondary">
                    <Award className="h-5 w-5" />
                  </div>
                  <h4 className="font-semibold text-slate-900">Certificación ACOP</h4>
                  <p className="text-sm text-slate-500">Miembros activos de la asociación de corredores.</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl relative z-10">
                {/* Using a placeholder from Unsplash */}
                <img
                  src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1973&auto=format&fit=crop"
                  alt="Oficina moderna"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-2/3 h-2/3 bg-slate-100 rounded-2xl -z-0" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
