'use client';

import { X, MapPin, Bed, Bath, Ruler, Home, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

interface ViewPropertyModalProps {
    property: any;
    isOpen: boolean;
    onClose: () => void;
}

export default function ViewPropertyModal({ property, isOpen, onClose }: ViewPropertyModalProps) {
    const [activeImageIndex, setActiveImageIndex] = useState(0);

    if (!isOpen || !property) return null;

    const formatCurrency = (amount: number, currency: string) => {
        return new Intl.NumberFormat('es-CL', {
            style: 'currency',
            currency: currency === 'UF' ? 'CLP' : 'CLP', // Intl doesn't support UF symbol natively easily, doing custom
            currencyDisplay: 'narrowSymbol'
        }).format(amount).replace('CLP', '').trim();
    };

    const priceDisplay = property.currency === 'UF'
        ? `UF ${formatCurrency(property.price, 'UF')}`
        : `$${formatCurrency(property.price, 'CLP')}`;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 animate-in fade-in">
            <div className="bg-slate-900 border border-slate-700 w-full max-w-7xl max-h-[95vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">

                {/* Header */}
                <div className="flex justify-between items-center p-6 border-b border-slate-800 bg-slate-900 sticky top-0 z-10 shrink-0">
                    <div>
                        <h2 className="text-xl font-bold text-white line-clamp-1">{property.title}</h2>
                        <div className="flex items-center gap-2 text-slate-400 text-sm mt-1">
                            <MapPin className="h-3 w-3" />
                            <span>{property.address}, {property.commune}, {property.region}</span>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors">
                        <X className="h-6 w-6" />
                    </button>
                </div>

                {/* Content */}
                <div className="overflow-y-auto flex-1 custom-scrollbar">
                    <div className="grid grid-cols-1 lg:grid-cols-6 h-full min-h-[600px]">

                        {/* Left: Image Gallery (Takes 4 columns) */}
                        <div className="lg:col-span-4 bg-black flex flex-col h-[60vh] lg:h-auto border-r border-slate-800 relative group">
                            {/* Main Image */}
                            <div className="flex-1 relative flex items-center justify-center overflow-hidden bg-black p-4">
                                {property.images && property.images.length > 0 ? (
                                    <img
                                        src={property.images[activeImageIndex]}
                                        alt="Main view"
                                        className="w-full h-full object-contain pointer-events-none"
                                    />
                                ) : (
                                    <div className="text-slate-600 flex flex-col items-center">
                                        <Home className="h-16 w-16 mb-2 opacity-50" />
                                        <span>Sin imágenes</span>
                                    </div>
                                )}
                            </div>

                            {/* Thumbnails */}
                            {property.images && property.images.length > 1 && (
                                <div className="h-24 bg-slate-950 border-t border-slate-800 p-2 flex gap-2 overflow-x-auto custom-scrollbar">
                                    {property.images.map((img: string, idx: number) => (
                                        <button
                                            key={idx}
                                            onClick={() => setActiveImageIndex(idx)}
                                            className={`relative aspect-video h-full rounded-md overflow-hidden border-2 transition-all ${activeImageIndex === idx ? 'border-blue-500 opacity-100' : 'border-transparent opacity-60 hover:opacity-100'
                                                }`}
                                        >
                                            <img src={img} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Right: Details (Takes 2 columns) */}
                        <div className="lg:col-span-2 p-6 lg:p-8 space-y-8 bg-slate-900 overflow-y-auto">

                            {/* Price & Operation */}
                            <div className="flex justify-between items-start">
                                <div>
                                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3
                                        ${property.operation === 'Venta'
                                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                            : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'}`}>
                                        {property.operation}
                                    </span>
                                    <h1 className="text-3xl font-bold text-white">{priceDisplay}</h1>
                                    <p className="text-slate-400 text-sm mt-1">Precio referencial</p>
                                </div>
                                <div className="text-right">
                                    <div className="text-sm text-slate-400 font-medium uppercase tracking-wider mb-1">Tipo</div>
                                    <div className="text-white font-semibold">{property.type}</div>
                                </div>
                            </div>

                            <hr className="border-slate-800" />

                            {/* Key Stats Grid */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-800">
                                    <div className="flex items-center gap-2 text-slate-400 mb-1">
                                        <Bed className="h-4 w-4" />
                                        <span className="text-xs font-bold uppercase">Dormitorios</span>
                                    </div>
                                    <span className="text-xl font-semibold text-white">{property.bedrooms}</span>
                                </div>
                                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-800">
                                    <div className="flex items-center gap-2 text-slate-400 mb-1">
                                        <Bath className="h-4 w-4" />
                                        <span className="text-xs font-bold uppercase">Baños</span>
                                    </div>
                                    <span className="text-xl font-semibold text-white">{property.bathrooms}</span>
                                </div>
                                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-800">
                                    <div className="flex items-center gap-2 text-slate-400 mb-1">
                                        <Home className="h-4 w-4" />
                                        <span className="text-xs font-bold uppercase">Sup. Útil</span>
                                    </div>
                                    <span className="text-xl font-semibold text-white">{property.surface_built} m²</span>
                                </div>
                                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-800">
                                    <div className="flex items-center gap-2 text-slate-400 mb-1">
                                        <Calendar className="h-4 w-4" />
                                        <span className="text-xs font-bold uppercase">Sup. Total</span>
                                    </div>
                                    <span className="text-xl font-semibold text-white">{property.surface_total} m²</span>
                                </div>
                            </div>

                            {/* Description */}
                            <div>
                                <h3 className="text-lg font-bold text-white mb-3">Descripción</h3>
                                <div className="text-slate-400 text-sm leading-relaxed whitespace-pre-wrap bg-slate-800/30 p-4 rounded-xl border border-slate-800/50">
                                    {property.description}
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-slate-800 bg-slate-900/50 flex justify-end">
                    <Button onClick={onClose} variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white">
                        Cerrar
                    </Button>
                </div>
            </div>
        </div>
    );
}
