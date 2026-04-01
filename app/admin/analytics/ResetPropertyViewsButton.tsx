'use client';

import { resetAllPropertyViews } from '@/lib/actions/analytics';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

export default function ResetPropertyViewsButton() {
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleReset = async () => {
        if (!confirm('¿Estás seguro de que quieres reiniciar el contador de vistas de TODAS las propiedades a 0? Esta acción no se puede deshacer.')) return;
        
        setLoading(true);
        try {
            await resetAllPropertyViews();
            toast.success('Vistas de propiedades reiniciadas a 0.');
            router.refresh();
        } catch (e: any) {
            toast.error(e.message || 'Error al reiniciar contador.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Button 
            onClick={handleReset} 
            disabled={loading}
            variant="ghost" 
            size="sm"
            className="text-slate-400 hover:text-red-400 hover:bg-red-900/20"
            title="Reiniciar vistas de todas las propiedades"
        >
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Reiniciar Vistas
        </Button>
    );
}
