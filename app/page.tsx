import Image from 'next/image';
import BackgroundSlider from '@/components/layout/BackgroundSlider';
import { Hero } from '@/components/home/Hero';
import { FeaturedProperties } from '@/components/home/FeaturedProperties';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Building2, Users, Award, TrendingUp } from 'lucide-react';
import Link from 'next/link';

import { createClient } from '@/lib/supabase/server';
import { SiteTracker } from '@/components/analytics/SiteTracker';

export const revalidate = 0; // Datos dinámicos

async function getFeaturedProperties() {
  const supabase = await createClient();
  const { data } = await supabase
    .from('properties')
    .select('*')
    .eq('status', 'active')
    .is('deleted_at', null)
    .order('featured', { ascending: false }) // Priorizar destacados
    .order('created_at', { ascending: false })
    .limit(3);

  return data || [];
}

export default async function Home() {
  const featuredProperties = await getFeaturedProperties();

  return (
    <main className="min-h-screen flex flex-col relative">
      <SiteTracker />
      <BackgroundSlider />



      <Hero />

      <div className="bg-gradient-to-b from-transparent dark:via-black/40 dark:to-background via-white/40 to-background backdrop-blur-[2px] transition-colors duration-300">
        <FeaturedProperties properties={featuredProperties} />

        {/* Sección Acerca de / Confianza */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            {/* Contenido principal se mantiene igual */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <div className="inline-flex px-4 py-1.5 rounded-full bg-white/10 dark:bg-white/10 border border-slate-300 dark:border-white/20 text-slate-800 dark:text-white text-sm font-medium mb-4 backdrop-blur-sm">
                  Trayectoria y Confianza
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white leading-tight drop-shadow-lg transition-colors">
                  Más de 4 años construyendo historias en el sur de Chile
                </h2>
                <p className="text-lg text-slate-700 dark:text-slate-100 leading-relaxed drop-shadow-md transition-colors">
                  En nuestra corredora, entendemos que una propiedad no es solo un bien raíz,
                  sino el escenario de tu futuro. Nos dedicamos a ofrecer un servicio
                  transparente, ágil y personalizado, garantizando que cada paso sea seguro.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6">
                  <div className="flex items-start gap-4 p-6 rounded-2xl bg-white/50 dark:bg-white/5 border border-slate-200 dark:border-white/10 backdrop-blur-sm hover:bg-white/80 dark:hover:bg-white/10 transition-colors">
                    <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-blue-500/20">
                      <Users className="h-7 w-7 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-lg drop-shadow-sm transition-colors">Asesoría Integral</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-200 transition-colors">Te acompañamos en todo el proceso legal y comercial.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-6 rounded-2xl bg-white/50 dark:bg-white/5 border border-slate-200 dark:border-white/10 backdrop-blur-sm hover:bg-white/80 dark:hover:bg-white/10 transition-colors">
                    <div className="w-14 h-14 bg-slate-700 dark:bg-white/10 rounded-2xl flex items-center justify-center shrink-0 border border-slate-300 dark:border-white/20">
                      <TrendingUp className="h-7 w-7 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-lg drop-shadow-sm transition-colors">Tasación Comercial</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-200 transition-colors">Valoramos tu propiedad con datos reales del mercado actual.</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <Link href="/nosotros" className="w-auto inline-block">
                    <Button className="bg-blue-600 dark:bg-white text-white dark:text-slate-900 hover:bg-blue-700 dark:hover:bg-slate-200 font-semibold px-8 h-12 text-base shadow-lg hover:shadow-xl transition-all">
                      Conoce más de nosotros
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="relative lg:h-[600px] h-[400px] w-full group perspective-1000">
                <div className="absolute inset-0 bg-blue-600/30 rounded-[2rem] blur-3xl -rotate-6 transform transition-transform group-hover:rotate-0 duration-700" />
                <div className="aspect-[4/5] h-full w-full rounded-[2rem] overflow-hidden shadow-2xl relative z-10 border border-white/10 bg-black/20 backdrop-blur-sm">
                  <Image
                    src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1973&auto=format&fit=crop"
                    alt="Oficina moderna"
                    fill
                    className="object-cover transform scale-100 group-hover:scale-110 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                  <div className="absolute bottom-8 left-8 right-8">
                    <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                      <p className="text-white font-medium text-lg leading-snug">"Compromiso y excelencia en cada gestión inmobiliaria."</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
