'use server';

import { createClient } from '@/lib/supabase/server';
import { createClient as createAdminClient } from '@supabase/supabase-js';
import { revalidatePath } from 'next/cache';

// Cliente con permisos de sistema para sobrepasar RLS y poder sumar contadores
function getAdminClient() {
    return createAdminClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!
    );
}

// Revisa si el usuario actual es el administrador (si hay sesión activa)
async function isAdmin() {
    const supabase = await createClient();
    const { data: { session } } = await supabase.auth.getSession();
    return !!session;
}

export async function trackSiteVisit() {
    // Si es el admin, no contamos la visita
    if (await isAdmin()) return;

    try {
        const supabase = getAdminClient();
        
        // Obtenemos el registro actual (asumimos que existe con id 00000000-0000-0000-0000-000000000000)
        const { data, error } = await supabase
            .from('site_analytics')
            .select('total_visits')
            .eq('id', '00000000-0000-0000-0000-000000000000')
            .single();

        if (error || !data) return; // Falla silenciosa si no está configurada la BD aún

        const newTotal = data.total_visits + 1;

        await supabase
            .from('site_analytics')
            .update({ total_visits: newTotal, updated_at: new Date().toISOString() })
            .eq('id', '00000000-0000-0000-0000-000000000000');
            
    } catch (e) {
        console.error("Error tracking site visit", e);
    }
}

export async function trackPropertyView(propertyId: string) {
    if (await isAdmin()) return;

    try {
        const supabase = getAdminClient();
        
        // Obtener contador actua de la propiedad
        const { data, error } = await supabase
            .from('properties')
            .select('views_count')
            .eq('id', propertyId)
            .single();

        if (error || !data) return;

        const currentViews = data.views_count || 0;

        await supabase
            .from('properties')
            .update({ views_count: currentViews + 1 })
            .eq('id', propertyId);

    } catch (e) {
        console.error("Error tracking property view", e);
    }
}

export async function resetSiteVisits() {
    // Solo puede hacerlo el admin
    if (!(await isAdmin())) throw new Error("Acceso denegado");

    const supabase = getAdminClient();
    
    await supabase
        .from('site_analytics')
        .update({ total_visits: 0, updated_at: new Date().toISOString() })
        .eq('id', '00000000-0000-0000-0000-000000000000');
        
    revalidatePath('/admin/analytics');
}

export async function resetAllPropertyViews() {
    if (!(await isAdmin())) throw new Error("Acceso denegado");

    const supabase = getAdminClient();
    
    // Al usar gt 'views_count', 0 actualizamos solo las que tienen vistas
    await supabase
        .from('properties')
        .update({ views_count: 0 })
        .gt('views_count', 0);
        
    revalidatePath('/admin/analytics');
}

export async function getAnalyticsDashboardData() {
    if (!(await isAdmin())) throw new Error("Acceso denegado");

    const supabase = await createClient();

    // 1. Total Visitas
    const { data: siteData } = await supabase
        .from('site_analytics')
        .select('total_visits')
        .eq('id', '00000000-0000-0000-0000-000000000000')
        .single();
    
    const totalVisits = siteData?.total_visits || 0;

    // 2. Propiedades más vistas
    const { data: mostViewed } = await supabase
        .from('properties')
        .select('id, title, views_count, image:images')
        .is('deleted_at', null)
        .order('views_count', { ascending: false })
        .limit(5);

    // 3. Propiedades más contactadas (Agrupación simple en BD o JavaScript si no hay RPC)
    // Para simplificar sin crear RPC complejos, traemos todos los contact_requests agrupados
    const { data: allContacts } = await supabase
        .from('contact_requests')
        .select('property_id')
        .is('deleted_at', null);

    // Contar mediante JS
    const contactCounts: Record<string, number> = {};
    allContacts?.forEach(c => {
        if(c.property_id) {
            contactCounts[c.property_id] = (contactCounts[c.property_id] || 0) + 1;
        }
    });

    const mostContactedArray = Object.entries(contactCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5); // top 5

    // Obtener detalles de esas propiedades más contactadas
    let mostContactedProperties: any[] = [];
    if (mostContactedArray.length > 0) {
        const topIds = mostContactedArray.map(m => m[0]);
        const { data: topProps } = await supabase
            .from('properties')
            .select('id, title')
            .in('id', topIds);
            
        mostContactedProperties = mostContactedArray.map(([id, count]) => {
            const prop = topProps?.find(p => p.id === id);
            return {
                id,
                title: prop?.title || 'Propiedad Eliminada',
                contacts_count: count
            };
        });
    }

    return {
        totalVisits,
        mostViewed: mostViewed || [],
        mostContacted: mostContactedProperties
    };
}
