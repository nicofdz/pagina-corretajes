'use client';

import { useEffect } from 'react';
import { trackSiteVisit } from '@/lib/actions/analytics';

export function SiteTracker() {
    useEffect(() => {
        // Utilizamos sessionStorage para contar visitas únicas por sesión/pestaña activa
        const hasVisited = sessionStorage.getItem('has_visited_site');
        
        if (!hasVisited) {
            trackSiteVisit().catch(console.error);
            sessionStorage.setItem('has_visited_site', 'true');
        }
    }, []);

    return null;
}
