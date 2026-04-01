'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export async function submitContactRequest(formData: FormData) {
    const supabase = await createClient();

    const propertyId = formData.get('propertyId') as string;
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const phone = formData.get('phone') as string;
    const message = formData.get('message') as string;

    if (!name || !email || !message) {
        return { error: 'Por favor completa todos los campos requeridos.' };
    }

    try {
        const { error } = await supabase
            .from('contact_requests')
            .insert({
                property_id: propertyId,
                name,
                email,
                phone,
                message,
            });

        if (error) {
            console.error('Error submitting contact request:', error);
            return { error: 'Hubo un error al enviar tu mensaje. Inténtalo nuevamente.' };
        }

        // Revalidar rutas si es necesario (ej. para mostrar conteo de mensajes)
        revalidatePath('/admin/messages');

        return { success: true };
    } catch (err) {
        console.error('Unexpected error:', err);
        return { error: 'Error inesperado. Inténtalo nuevamente.' };
    }
}

export async function updateMessageStatus(id: string, status: 'pending' | 'contacted') {
    const supabase = await createClient();
    const { error } = await supabase
        .from('contact_requests')
        .update({ status })
        .eq('id', id);

    if (error) throw new Error(error.message);
    revalidatePath('/admin/messages');
    return await getUnreadCount();
}

export async function softDeleteMessage(id: string) {
    const supabase = await createClient();
    const { error } = await supabase
        .from('contact_requests')
        .update({ deleted_at: new Date().toISOString() })
        .eq('id', id);

    if (error) throw new Error(error.message);
    revalidatePath('/admin/messages');
    return await getUnreadCount();
}

export async function restoreMessage(id: string) {
    const supabase = await createClient();
    const { error } = await supabase
        .from('contact_requests')
        .update({ deleted_at: null })
        .eq('id', id);

    if (error) throw new Error(error.message);
    revalidatePath('/admin/messages');
    return await getUnreadCount();
}

export async function hardDeleteMessage(id: string) {
    const supabase = await createClient();
    const { error } = await supabase
        .from('contact_requests')
        .delete()
        .eq('id', id);

    if (error) throw new Error(error.message);
    revalidatePath('/admin/messages');
    return await getUnreadCount();
}

export async function getUnreadCount() {
    const supabase = await createClient();
    const { count, error } = await supabase
        .from('contact_requests')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'pending')
        .is('deleted_at', null);

    if (error) return 0;
    return count || 0;
}
