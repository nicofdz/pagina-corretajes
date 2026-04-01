'use client';

import { resetSiteVisits } from '@/lib/actions/analytics';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

export default function ResetVisitsButton() {
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleReset = async () => {
        if (!confirm('¿Estás seguro de que quieres reiniciar el contador global de visitas a 0? Esto no borrará las analíticas de propiedades específicas.')) return;
        
        setLoading(true);
        try {
            await resetSiteVisits();
            toast.success('Contador de visitas reiniciado a 0.');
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
            variant="outline" 
            className="gap-2 border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800"
        >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            Reiniciar Contador
        </Button>
    );
}
