import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { Users, Award, TrendingUp, Home, CheckCircle2 } from 'lucide-react';
import React from 'react';

export default function AboutPage() {
    return (
        <main className="min-h-screen flex flex-col bg-background transition-colors duration-300">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2301&auto=format&fit=crop"
                        alt="Background"
                        className="w-full h-full object-cover opacity-20"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/50 to-background dark:from-slate-950/80 dark:via-slate-950/50 dark:to-slate-950 transition-colors duration-300" />
                </div>

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <div className="inline-flex px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
                        Sobre Nosotros
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6 leading-tight transition-colors">
                        Construyendo confianza <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500 dark:from-blue-400 dark:to-emerald-400">
                            desde hace más de 4 años
                        </span>
                    </h1>
                    <p className="text-xl text-slate-700 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed transition-colors">
                        Somos una corredora de propiedades comprometida con la excelencia y la transparencia en cada gestión inmobiliaria en el sur de Chile.
                    </p>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-20 bg-slate-50 dark:bg-slate-900/50 transition-colors">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {/* Misión */}
                        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-3xl relative group hover:border-blue-500/30 transition-colors shadow-sm dark:shadow-none">
                            <div className="h-14 w-14 bg-blue-50 dark:bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <Award className="h-7 w-7 text-blue-600 dark:text-blue-500" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 transition-colors">Nuestra Misión</h3>
                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed transition-colors">
                                Ofrecer un servicio de corretaje integral y personalizado, facilitando la compra, venta y arriendo de propiedades con total transparencia y seguridad para nuestros clientes. Nos esforzamos por superar las expectativas en cada transacción.
                            </p>
                        </div>

                        {/* Visión */}
                        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-3xl relative group hover:border-emerald-500/30 transition-colors shadow-sm dark:shadow-none">
                            <div className="h-14 w-14 bg-emerald-50 dark:bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <TrendingUp className="h-7 w-7 text-emerald-600 dark:text-emerald-500" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 transition-colors">Nuestra Visión</h3>
                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed transition-colors">
                                Ser reconocidos como la corredora líder en el sur de Chile, destacando por nuestra innovación, ética profesional y la capacidad de conectar personas con sus sueños de hogar e inversión.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-24">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4 transition-colors">¿Por qué elegirnos?</h2>
                        <p className="text-slate-600 dark:text-slate-400 transition-colors">Razones que nos diferencian en el mercado inmobiliario.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: Users,
                                title: "Asesoría Experta",
                                desc: "Contamos con un equipo de profesionales altamente capacitados para guiarte."
                            },
                            {
                                icon: Home,
                                title: "Amplio Portafolio",
                                desc: "Disponemos de una variada selección de propiedades que se ajustan a tus necesidades."
                            },
                            {
                                icon: CheckCircle2,
                                title: "Gestión Transparente",
                                desc: "Priorizamos la claridad y la honestidad en cada etapa del proceso."
                            }
                        ].map((item, idx) => (
                            <div key={idx} className="flex flex-col items-center text-center p-6 bg-white dark:bg-transparent rounded-3xl border border-slate-100 dark:border-transparent shadow-sm dark:shadow-none transition-colors">
                                <div className="h-16 w-16 bg-blue-50 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6 shadow-sm dark:shadow-lg dark:shadow-slate-900/50 transition-colors">
                                    <item.icon className="h-8 w-8 text-blue-600 dark:text-slate-300" />
                                </div>
                                <h4 className="text-xl font-semibold text-slate-900 dark:text-white mb-3 transition-colors">{item.title}</h4>
                                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed transition-colors">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
