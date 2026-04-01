'use client';

import { useEffect } from 'react';
import { trackPropertyView } from '@/lib/actions/analytics';

export function PropertyTracker({ propertyId }: { propertyId: string }) {
    useEffect(() => {
        // Almacenamos un arreglo de propiedades vistas en la sesión actual
        const viewedPropsText = sessionStorage.getItem('viewed_properties');
        const viewedProps: string[] = viewedPropsText ? JSON.parse(viewedPropsText) : [];
        
        if (!viewedProps.includes(propertyId)) {
            trackPropertyView(propertyId).catch(console.error);
            
            viewedProps.push(propertyId);
            sessionStorage.setItem('viewed_properties', JSON.stringify(viewedProps));
        }
    }, [propertyId]);

    return null;
}
