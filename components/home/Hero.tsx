'use client';

import { Search, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Hero() {
    return (
        <div className="relative h-[600px] w-full flex items-center justify-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: 'url("https://images.unsplash.com/photo-1600596542815-27a9476bac9b?q=80&w=2072&auto=format&fit=crop")',
                }}
            >
                <div className="absolute inset-0 bg-slate-900/60" />
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 text-center">
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-md animate-in slide-in-from-bottom-4 duration-700">
                    Encuentra tu Lugar Ideal
                </h1>
                <p className="text-xl text-slate-200 mb-8 max-w-2xl mx-auto animate-in slide-in-from-bottom-5 duration-700 delay-150">
                    Expertos en gestionar la compra, venta y arriendo de propiedades exclusivas en el sur de Chile.
                </p>

                {/* Search Box */}
                <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-md p-4 rounded-xl shadow-2xl border border-white/20 animate-in zoom-in-95 duration-700 delay-300">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1 relative">
                            <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="¿En qué comuna buscas?"
                                className="w-full h-12 pl-10 pr-4 rounded-lg bg-white border-none focus:ring-2 focus:ring-secondary text-slate-900 placeholder:text-slate-500"
                            />
                        </div>
                        <div className="flex-1 relative">
                            <select className="w-full h-12 pl-4 pr-10 rounded-lg bg-white border-none focus:ring-2 focus:ring-secondary text-slate-900 appearance-none cursor-pointer">
                                <option value="">Tipo de Propiedad</option>
                                <option value="casa">Casa</option>
                                <option value="departamento">Departamento</option>
                                <option value="terreno">Terreno</option>
                                <option value="comercial">Local Comercial</option>
                            </select>
                        </div>
                        <Button size="lg" className="h-12 px-8 bg-secondary hover:bg-secondary/90 text-white font-semibold shadow-lg text-lg">
                            <Search className="mr-2 h-5 w-5" />
                            Buscar
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
