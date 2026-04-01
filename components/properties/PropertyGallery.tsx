'use client';

import { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PropertyGalleryProps {
    images: string[];
    title: string;
}

export function PropertyGallery({ images, videos = [], title }: { images: string[], videos?: string[], title: string }) {
    const [selectedIndex, setSelectedIndex] = useState(0);

    // Combinar imágenes y videos
    // Guardamos como objetos para rastrear tipo { type: 'image' | 'video', url: string }
    const mediaItems = [
        ...images.map(url => ({ type: 'image' as const, url })),
        ...videos.map(url => ({ type: 'video' as const, url }))
    ];

    const currentItem = mediaItems[selectedIndex];

    // Alternativa si no hay medios
    if (mediaItems.length === 0) {
        return (
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-200">
                <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                    Sin imágenes ni videos
                </div>
            </div>
        );
    }

    const nextImage = () => {
        setSelectedIndex((prev) => (prev + 1) % mediaItems.length);
    };

    const prevImage = () => {
        setSelectedIndex((prev) => (prev - 1 + mediaItems.length) % mediaItems.length);
    };

    return (
        <div className="space-y-4">
            {/* Visor Principal */}
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl shadow-slate-300/50 dark:shadow-black/50 border border-slate-200 dark:border-white/10 group bg-slate-100 dark:bg-slate-900 transition-colors">
                {currentItem.type === 'image' ? (
                    <Image
                        src={currentItem.url}
                        alt={`${title} - Media ${selectedIndex + 1}`}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        priority
                    />
                ) : (
                    <video
                        src={currentItem.url}
                        className="w-full h-full object-contain bg-black"
                        controls
                        autoPlay={false}
                    />
                )}

                {/* Botones de navegación (Solo si hay más de 1 ítem) */}
                {mediaItems.length > 1 && (
                    <>
                        <Button
                            variant="secondary"
                            size="icon"
                            className="absolute left-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all rounded-full h-10 w-10 shadow-lg bg-black/40 text-white hover:bg-black/60 border border-white/10 backdrop-blur-sm z-10"
                            onClick={prevImage}
                        >
                            <ChevronLeft className="h-6 w-6" />
                        </Button>
                        <Button
                            variant="secondary"
                            size="icon"
                            className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all rounded-full h-10 w-10 shadow-lg bg-black/40 text-white hover:bg-black/60 border border-white/10 backdrop-blur-sm z-10"
                            onClick={nextImage}
                        >
                            <ChevronRight className="h-6 w-6" />
                        </Button>
                    </>
                )}

                {/* Contador */}
                <div className="absolute bottom-4 right-4 bg-black/60 text-white px-3 py-1 rounded-full text-xs font-medium backdrop-blur-md border border-white/10 z-10">
                    {selectedIndex + 1} / {mediaItems.length}
                </div>
            </div>

            {/* Miniaturas */}
            {mediaItems.length > 1 && (
                <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-2 sm:gap-4 overflow-x-auto pb-2 scrollbar-none snap-x snap-mandatory">
                    {mediaItems.map((item, index) => (
                            <button
                                key={index}
                                onClick={() => setSelectedIndex(index)}
                                className={cn(
                                    "relative aspect-square rounded-lg overflow-hidden border transition-all flex-shrink-0 bg-slate-100 dark:bg-slate-900 snap-center",
                                    selectedIndex === index
                                        ? "border-blue-500 ring-2 ring-blue-500/20 opacity-100 scale-105 shadow-lg shadow-blue-500/20"
                                        : "border-transparent dark:border-white/5 opacity-60 hover:opacity-100 hover:border-slate-300 dark:hover:border-white/20"
                                )}
                            >
                            {item.type === 'image' ? (
                                <Image
                                    src={item.url}
                                    alt={`Thumbnail ${index + 1}`}
                                    fill
                                    className="object-cover"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center bg-black/50">
                                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                                        <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-white border-b-[6px] border-b-transparent ml-1" />
                                    </div>
                                    <video src={item.url} className="absolute inset-0 w-full h-full object-cover -z-10 opacity-50" />
                                </div>
                            )}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
