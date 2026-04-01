'use client';

import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Mail, Phone, Calendar, MapPin, ExternalLink, CheckCircle, Trash2, RotateCcw, XCircle, AlertCircle, Archive } from 'lucide-react';
import { useEffect, useState } from 'react';
import { updateMessageStatus, softDeleteMessage, restoreMessage, hardDeleteMessage } from '@/lib/actions/contact';
import { useRouter } from 'next/navigation';

interface Request {
    id: string;
    created_at: string;
    name: string;
    email: string;
    phone: string;
    message: string;
    status: 'pending' | 'contacted';
    deleted_at: string | null;
    properties: {
        id: string;
        title: string;
        address: string;
        commune: string;
    } | null;
}

export default function MessagesPage() {
    const [requests, setRequests] = useState<Request[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<'inbox' | 'trash'>('inbox');
    const router = useRouter();
    const supabase = createClient();

    const fetchRequests = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('contact_requests')
            .select(`
                *,
                properties (
                    id,
                    title,
                    address,
                    commune
                )
            `)
            .order('created_at', { ascending: false });

        if (data) {
            setRequests(data as Request[]);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    const handleStatusUpdate = async (id: string, newStatus: 'pending' | 'contacted') => {
        // Actualización optimista
        setRequests(prev => prev.map(r => r.id === id ? { ...r, status: newStatus } : r));
        const count = await updateMessageStatus(id, newStatus);
        window.dispatchEvent(new CustomEvent('badge-update', { detail: { count } }));
        router.refresh();
    };

    const handleSoftDelete = async (id: string) => {
        setRequests(prev => prev.map(r => r.id === id ? { ...r, deleted_at: new Date().toISOString() } : r));
        const count = await softDeleteMessage(id);
        window.dispatchEvent(new CustomEvent('badge-update', { detail: { count } }));
        router.refresh();
    };

    const handleRestore = async (id: string) => {
        setRequests(prev => prev.map(r => r.id === id ? { ...r, deleted_at: null } : r));
        const count = await restoreMessage(id);
        window.dispatchEvent(new CustomEvent('badge-update', { detail: { count } }));
        router.refresh();
    };

    const handleHardDelete = async (id: string) => {
        if (!confirm('¿Estás seguro de que deseas eliminar este mensaje permanentemente? Esta acción no se puede deshacer.')) return;
        setRequests(prev => prev.filter(r => r.id !== id));
        const count = await hardDeleteMessage(id);
        window.dispatchEvent(new CustomEvent('badge-update', { detail: { count } }));
        router.refresh();
    };

    const filteredRequests = requests.filter(req => {
        if (filter === 'inbox') return !req.deleted_at;
        if (filter === 'trash') return req.deleted_at;
        return true;
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <h1 className="text-3xl font-bold text-white">Mensajes y Solicitudes</h1>
                <div className="flex bg-slate-800 p-1 rounded-lg border border-slate-700">
                    <button
                        onClick={() => setFilter('inbox')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${filter === 'inbox' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
                    >
                        Buzón de Entrada
                    </button>
                    <button
                        onClick={() => setFilter('trash')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${filter === 'trash' ? 'bg-red-600/20 text-red-500 shadow-sm' : 'text-slate-400 hover:text-white'}`}
                    >
                        <Trash2 className="h-4 w-4" /> Papelera
                    </button>
                </div>
            </div>

            <div className="grid gap-4">
                {loading ? (
                    <div className="text-center py-20">
                        <div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"></div>
                        <p className="text-slate-400">Cargando mensajes...</p>
                    </div>
                ) : filteredRequests.length === 0 ? (
                    <div className="text-center py-20 bg-slate-800/50 rounded-xl border border-slate-700 border-dashed">
                        {filter === 'inbox' ? (
                            <>
                                <Mail className="h-12 w-12 text-slate-500 mx-auto mb-4" />
                                <h3 className="text-xl font-medium text-slate-300">No hay mensajes nuevos</h3>
                                <p className="text-slate-500 mt-2">Los mensajes de contacto aparecerán aquí.</p>
                            </>
                        ) : (
                            <>
                                <Trash2 className="h-12 w-12 text-slate-500 mx-auto mb-4" />
                                <h3 className="text-xl font-medium text-slate-300">La papelera está vacía</h3>
                            </>
                        )}
                    </div>
                ) : (
                    filteredRequests.map((req) => (
                        <div key={req.id} className={`rounded-xl border p-6 shadow-sm transition-all relative overflow-hidden ${req.status === 'pending' && !req.deleted_at
                            ? 'bg-amber-950/10 border-amber-500/50 hover:border-amber-400'
                            : 'bg-slate-900 border-slate-800 opacity-90'
                            }`}>
                            {req.status === 'pending' && !req.deleted_at && (
                                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-amber-500" />
                            )}
                            <div className="flex flex-col md:flex-row gap-6 justify-between pl-2">
                                {/* Información del remitente */}
                                <div className="space-y-4 flex-1">
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <h3 className="text-lg font-bold text-white">{req.name}</h3>
                                            {!req.deleted_at && (
                                                <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${req.status === 'pending' ? 'bg-amber-500/20 text-amber-500' : 'bg-green-500/20 text-green-500'
                                                    }`}>
                                                    {req.status === 'pending' ? 'Pendiente' : 'Contactado'}
                                                </span>
                                            )}
                                        </div>
                                        <div className="flex items-center text-slate-400 text-sm gap-4 flex-wrap">
                                            <a href={`mailto:${req.email}`} className="flex items-center gap-1.5 hover:text-blue-400 transition-colors">
                                                <Mail className="h-3.5 w-3.5" /> {req.email}
                                            </a>
                                            {req.phone && (
                                                <a href={`tel:${req.phone}`} className="flex items-center gap-1.5 border-l border-slate-700 pl-4 hover:text-blue-400 transition-colors">
                                                    <Phone className="h-3.5 w-3.5" /> {req.phone}
                                                </a>
                                            )}
                                        </div>
                                    </div>

                                    <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-800">
                                        <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap">"{req.message}"</p>
                                    </div>

                                    <div className="flex items-center text-xs text-slate-500">
                                        <Calendar className="h-3.5 w-3.5 mr-1.5" />
                                        {new Date(req.created_at).toLocaleDateString('es-CL', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric',
                                            hour: '2-digit',
                                            minute: '2-digit'
                                        })}
                                    </div>
                                </div>

                                {/* Contexto de la propiedad y acciones */}
                                <div className="hidden md:block w-px bg-slate-800" />

                                <div className="md:w-1/3 flex flex-col justify-between">
                                    <div className="space-y-3">
                                        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Interesado en</div>
                                        {req.properties ? (
                                            <div className="group">
                                                <Link href={`/propiedades/${req.properties.id}`} target="_blank">
                                                    <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 group-hover:border-blue-500/30 transition-colors">
                                                        <h4 className="font-medium text-slate-200 line-clamp-1 group-hover:text-blue-400">{req.properties.title}</h4>
                                                        <div className="flex items-center text-xs text-slate-500 mt-1">
                                                            <MapPin className="h-3 w-3 mr-1" />
                                                            {req.properties.commune}
                                                        </div>
                                                    </div>
                                                </Link>
                                                <Link href={`/propiedades/${req.properties.id}`} target="_blank">
                                                    <Button size="sm" variant="link" className="text-blue-400 px-0 mt-1 h-auto">
                                                        Ver Propiedad <ExternalLink className="ml-1 h-3 w-3" />
                                                    </Button>
                                                </Link>
                                            </div>
                                        ) : (
                                            <div className="p-3 bg-slate-900/50 rounded-lg border border-slate-800 text-slate-500 italic text-sm">
                                                Propiedad no encontrada
                                            </div>
                                        )}
                                    </div>

                                    <div className="pt-6 mt-6 border-t border-slate-800 space-y-2">
                                        {filter === 'inbox' ? (
                                            <>
                                                {req.status === 'pending' ? (
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        className="w-full border-green-900/30 bg-green-900/10 text-green-400 hover:bg-green-900/20 hover:text-green-300"
                                                        onClick={() => handleStatusUpdate(req.id, 'contacted')}
                                                    >
                                                        <CheckCircle className="mr-2 h-4 w-4" /> Marcar Contactado
                                                    </Button>
                                                ) : (
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        className="w-full border-amber-900/30 bg-amber-900/10 text-amber-400 hover:bg-amber-900/20 hover:text-amber-300"
                                                        onClick={() => handleStatusUpdate(req.id, 'pending')}
                                                    >
                                                        <RotateCcw className="mr-2 h-4 w-4" /> Marcar Pendiente
                                                    </Button>
                                                )}

                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="w-full text-slate-400 hover:text-red-400 hover:bg-red-900/10"
                                                    onClick={() => handleSoftDelete(req.id)}
                                                >
                                                    <Trash2 className="mr-2 h-4 w-4" /> Mover a Papelera
                                                </Button>
                                            </>
                                        ) : (
                                            <>
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    className="w-full border-blue-900/30 bg-blue-900/10 text-blue-400 hover:bg-blue-900/20"
                                                    onClick={() => handleRestore(req.id)}
                                                >
                                                    <RotateCcw className="mr-2 h-4 w-4" /> Restaurar Mensaje
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="w-full text-red-500 hover:text-red-400 hover:bg-red-900/20"
                                                    onClick={() => handleHardDelete(req.id)}
                                                >
                                                    <XCircle className="mr-2 h-4 w-4" /> Eliminar Permanentemente
                                                </Button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
