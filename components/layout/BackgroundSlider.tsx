'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

const BACKGROUND_IMAGES = [
    '/images/osorno-1.png',
    '/images/osorno-2.png'
];

export default function BackgroundSlider() {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % BACKGROUND_IMAGES.length);
        }, 6000); // Cambiar cada 6 segundos

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="fixed inset-0 z-[-1] overflow-hidden select-none pointer-events-none bg-black">
            {BACKGROUND_IMAGES.map((src, index) => (
                <div
                    key={src}
                    className={`absolute inset-0 transition-opacity duration-[2000ms] ease-in-out
          ${index === currentIndex ? 'opacity-100' : 'opacity-0'}
        `}
                >
                    <Image
                        src={src}
                        alt="Fondo de Osorno"
                        fill
                        priority={index === 0}
                        className="object-cover object-center"
                        quality={90}
                    />
                    {/* Degradado superpuesto para legibilidad del texto */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/30" />
                </div>
            ))}
        </div>
    );
}
