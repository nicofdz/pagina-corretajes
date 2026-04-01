'use client';

import { useEffect, useState } from 'react';

import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Plus, Pencil, Trash2, Home, MapPin, Search, Eye, Archive, RefreshCw, Lock, Unlock, MessageSquare, Activity, Star } from 'lucide-react';
import { toast } from 'sonner';
import { getUnreadCount } from '@/lib/actions/contact';
import AddPropertyModal from '@/components/admin/AddPropertyModal';
import ViewPropertyModal from '@/components/admin/ViewPropertyModal';
import DeletePropertyModal from '@/components/admin/DeletePropertyModal';
import SoftDeleteModal from '@/components/admin/SoftDeleteModal';

export default function AdminDashboardPage() {
    const [properties, setProperties] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    
    // Estado para Crear/Editar
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [propertyToEdit, setPropertyToEdit] = useState<any>(null);

    // Estado para ver detalles
    const [selectedProperty, setSelectedProperty] = useState<any>(null);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);

    // Estado para eliminar
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [propertyToDelete, setPropertyToDelete] = useState<any>(null);
    const [isDeleting, setIsDeleting] = useState(false);

    // Estado para mover a papelera (soft delete)
    const [isSoftDeleteModalOpen, setIsSoftDeleteModalOpen] = useState(false);
    const [propertyToSoftDelete, setPropertyToSoftDelete] = useState<string | null>(null);
    const [isSoftDeleting, setIsSoftDeleting] = useState(false);

    // Modo de vista: 'activas' | 'papelera'
    const [viewMode, setViewMode] = useState<'active' | 'trash'>('active');

    const [unreadCount, setUnreadCount] = useState(0);

    const supabase = createClient();

    useEffect(() => {
        fetchProperties();
        getUnreadCount().then(setUnreadCount);
    }, [viewMode]); // Recargar cuando cambia el modo

    const fetchProperties = async () => {
        setLoading(true);
        let query = supabase
            .from('properties')
            .select('*')
            .order('created_at', { ascending: false });

        if (viewMode === 'active') {
            query = query.is('deleted_at', null);
        } else {
            query = query.not('deleted_at', 'is', null);
        }

        const { data, error } = await query;

        if (error) {
            console.error('Error fetching properties:', error);
            toast.error('Error al cargar propiedades');
        } else {
            setProperties(data || []);
        }
        setLoading(false);
    };

    const handleView = (property: any) => {
        setSelectedProperty(property);
        setIsViewModalOpen(true);
    };

    const handleToggleStatus = async (property: any) => {
        const newStatus = property.status === 'blocked' ? 'active' : 'blocked';
        const action = newStatus === 'blocked' ? 'bloquear' : 'desbloquear';

        const { error } = await supabase
            .from('properties')
            .update({ status: newStatus })
            .eq('id', property.id);

        if (error) {
            toast.error(`Error al ${action} la propiedad: ` + error.message);
        } else {
            toast.success(`Propiedad ${action}da correctamente`);
            fetchProperties();
        }
    };

    const handleToggleFeatured = async (property: any) => {
        const newFeaturedStatus = !property.featured;
        
        const { error } = await supabase
            .from('properties')
            .update({ featured: newFeaturedStatus })
            .eq('id', property.id);

        if (error) {
            toast.error(`Error al actualizar estado destacado: ` + error.message);
        } else {
            toast.success(newFeaturedStatus ? `Propiedad destacada en Inicio` : `Propiedad quitada de destacados`);
            fetchProperties();
        }
    };

    const handleSoftDeleteClick = (id: string) => {
        setPropertyToSoftDelete(id);
        setIsSoftDeleteModalOpen(true);
    };

    const confirmSoftDelete = async () => {
        if (!propertyToSoftDelete) return;

        setIsSoftDeleting(true);
        const { error } = await supabase
            .from('properties')
            .update({ deleted_at: new Date().toISOString() })
            .eq('id', propertyToSoftDelete);

        setIsSoftDeleting(false);

        if (error) {
            toast.error('Error: ' + error.message);
        } else {
            toast.success('Propiedad movida a la papelera');
            fetchProperties();
            setIsSoftDeleteModalOpen(false);
            setPropertyToSoftDelete(null);
        }
    };

    const handleRestore = async (id: string) => {
        const { error } = await supabase
            .from('properties')
            .update({ deleted_at: null })
            .eq('id', id);

        if (error) {
            toast.error('Error: ' + error.message);
        } else {
            toast.success('Propiedad restaurada exitosamente');
            fetchProperties();
        }
    };

    const handleDeleteClick = (property: any) => {
        setPropertyToDelete(property);
        setIsDeleteModalOpen(true);
    };

    const confirmPermanentDelete = async () => {
        if (!propertyToDelete) return;

        setIsDeleting(true);
        try {
            // 1. Eliminar imágenes del Storage si existen
            if (propertyToDelete.images && propertyToDelete.images.length > 0) {
                const filesToRemove = propertyToDelete.images.map((url: string) => {
                    const parts = url.split('/');
                    return parts[parts.length - 1];
                });

                if (filesToRemove.length > 0) {
                    await supabase.storage.from('properties').remove(filesToRemove);
                }
            }

            // 2. Eliminar registro
            const { error } = await supabase
                .from('properties')
                .delete()
                .eq('id', propertyToDelete.id);

            if (error) throw error;

            // 3. Limpieza
            fetchProperties();
            setIsDeleteModalOpen(false);
            setPropertyToDelete(null);

            toast.success('Propiedad eliminada permanentemente');

        } catch (error: any) {
            toast.error('Error al eliminar: ' + error.message);
        } finally {
            setIsDeleting(false);
        }
    };

    if (loading) {
        return <div className="p-8 text-center text-slate-500">Cargando propiedades...</div>;
    }

    return (
        <div className="text-slate-200">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-1">Panel General</h1>
                    <p className="text-slate-400">Gestiona tu inventario de propiedades.</p>
                </div>
                {viewMode === 'active' && (
                    <Button onClick={() => { setPropertyToEdit(null); setIsModalOpen(true); }} className="gap-2 bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-900/20">
                        <Plus className="h-4 w-4" />
                        Nueva Propiedad
                    </Button>
                )}
            </div>

            {/* Pestañas de modo de vista */}
            <div className="flex gap-4 mb-6 border-b border-slate-700 pb-1">
                <button
                    onClick={() => setViewMode('active')}
                    className={`pb-2 px-4 text-sm font-medium transition-colors relative ${viewMode === 'active'
                        ? 'text-blue-400 border-b-2 border-blue-400'
                        : 'text-slate-400 hover:text-slate-200'
                        }`}
                >
                    Activas ({viewMode === 'active' ? properties.length : '...'})
                </button>
                <button
                    onClick={() => setViewMode('trash')}
                    className={`pb-2 px-4 text-sm font-medium transition-colors relative flex items-center gap-2 ${viewMode === 'trash'
                        ? 'text-red-400 border-b-2 border-red-400'
                        : 'text-slate-400 hover:text-slate-200'
                        }`}
                >
                    <Trash2 className="h-3 w-3" />
                    Papelera
                </button>
            </div>

            {/* Tarjetas de estadísticas (Solo en modo activo) */}
            {viewMode === 'active' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-8">
                    {/* Tarjeta 1: Total Propiedades */}
                    <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700/50 shadow-sm relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Home className="h-24 w-24 text-blue-500" />
                        </div>
                        <div className="flex items-center gap-4 relative z-10">
                            <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl">
                                <Home className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-sm text-slate-400 font-medium">Total Propiedades</p>
                                <h3 className="text-2xl font-bold text-white">{properties.length}</h3>
                            </div>
                        </div>
                    </div>

                    {/* Tarjeta 2: Propiedades Activas (No bloqueadas) */}
                    <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700/50 shadow-sm relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Activity className="h-24 w-24 text-emerald-500" />
                        </div>
                        <div className="flex items-center gap-4 relative z-10">
                            <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl">
                                <Activity className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-sm text-slate-400 font-medium">Propiedades Públicas</p>
                                <h3 className="text-2xl font-bold text-white">{properties.filter(p => p.status !== 'blocked').length}</h3>
                            </div>
                        </div>
                    </div>

                    {/* Tarjeta 3: Mensajes sin leer */}
                    <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700/50 shadow-sm relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <MessageSquare className="h-24 w-24 text-amber-500" />
                        </div>
                        <div className="flex items-center gap-4 relative z-10">
                            <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl">
                                <MessageSquare className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-sm text-slate-400 font-medium">Consultas Pendientes</p>
                                <h3 className="text-2xl font-bold text-white">{unreadCount}</h3>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Lista de propiedades */}
            <div className="bg-slate-800 rounded-2xl border border-slate-700/50 overflow-hidden shadow-xl">
                <div className="p-6 border-b border-slate-700/50 flex justify-between items-center">
                    <h2 className="text-lg font-bold text-white">
                        {viewMode === 'active' ? 'Listado de Propiedades' : 'Papelera de Reciclaje'}
                    </h2>
                    {viewMode === 'active' && (
                        <div className="relative">
                            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Buscar propiedad..."
                                className="pl-9 pr-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500 placeholder:text-slate-500"
                            />
                        </div>
                    )}
                </div>

                {properties.length === 0 ? (
                    <div className="p-12 text-center text-slate-400">
                        <div className="mx-auto h-16 w-16 bg-slate-700/50 rounded-full flex items-center justify-center mb-4">
                            {viewMode === 'active' ? <Home className="h-8 w-8 text-slate-500" /> : <Trash2 className="h-8 w-8 text-slate-500" />}
                        </div>
                        <h3 className="text-lg font-medium text-white mb-2">
                            {viewMode === 'active' ? 'No hay propiedades aún' : 'La papelera está vacía'}
                        </h3>
                        {viewMode === 'active' && (
                            <p className="mb-6">Comienza agregando tu primera propiedad al sistema.</p>
                        )}
                        {viewMode === 'active' && (
                            <Button onClick={() => { setPropertyToEdit(null); setIsModalOpen(true); }} variant="outline" className="border-slate-700 text-slate-300 hover:text-white hover:bg-slate-700">
                                Crear Propiedad
                            </Button>
                        )}
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-900/50 border-b border-slate-700/50">
                                <tr>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Propiedad</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Tipo</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Precio</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Ubicación</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Destacada</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider text-right">Acciones</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-700/50">
                                {properties.map((prop) => (
                                    <tr key={prop.id} className={`hover:bg-slate-700/30 transition-colors group ${prop.status === 'blocked' ? 'opacity-75 bg-slate-900/50' : ''}`}>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-4">
                                                <div className="h-12 w-16 rounded-lg bg-slate-700 relative overflow-hidden flex-shrink-0 border border-slate-600">
                                                    {prop.images && prop.images[0] ? (
                                                        <img src={prop.images[0]} alt="" className="h-full w-full object-cover" />
                                                    ) : (
                                                        <Home className="h-5 w-5 m-auto text-slate-500" />
                                                    )}
                                                    {/* Superposición de bloqueo en imagen */}
                                                    {prop.status === 'blocked' && (
                                                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                                                            <Lock className="h-4 w-4 text-slate-400" />
                                                        </div>
                                                    )}
                                                </div>
                                                <div>
                                                    <span className="font-medium text-slate-200 truncate max-w-[200px] block group-hover:text-blue-400 transition-colors">
                                                        {prop.title}
                                                    </span>
                                                    {prop.status === 'blocked' && (
                                                        <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold text-red-400 bg-red-500/10 px-1.5 py-0.5 rounded mt-1 border border-red-500/20">
                                                            <Lock className="h-3 w-3" /> Bloqueada
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border
                         ${prop.operation === 'Venta'
                                                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                                                    : 'bg-blue-500/10 text-blue-400 border-blue-500/20'}`}>
                                                {prop.operation}
                                            </span>
                                            <span className="ml-2 text-sm text-slate-400">{prop.type}</span>
                                        </td>
                                        <td className="px-6 py-4 font-semibold text-slate-200">
                                            {prop.currency === 'UF' ? 'UF' : '$'} {new Intl.NumberFormat('es-CL').format(prop.price)}
                                        </td>
                                        <td className="px-6 py-4 text-slate-400">
                                            <div className="flex items-center gap-1">
                                                <MapPin className="h-3 w-3" />
                                                {prop.commune}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <button
                                                onClick={() => handleToggleFeatured(prop)}
                                                className={`p-2 rounded-full transition-colors ${prop.featured ? 'text-yellow-400 bg-yellow-400/10 hover:bg-yellow-400/20' : 'text-slate-500 hover:text-yellow-400 hover:bg-slate-700/50'}`}
                                                title={prop.featured ? "Quitar de destacados" : "Destacar en inicio"}
                                            >
                                                <Star className={`h-5 w-5 ${prop.featured ? 'fill-yellow-400' : ''}`} />
                                            </button>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                {/* Acción común: Ver */}
                                                <Button
                                                    size="icon"
                                                    variant="ghost"
                                                    className="h-8 w-8 text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-lg"
                                                    onClick={() => handleView(prop)}
                                                    title="Ver detalles"
                                                >
                                                    <Eye className="h-4 w-4" />
                                                </Button>

                                                {viewMode === 'active' ? (
                                                    <>
                                                        <Button
                                                            size="icon"
                                                            variant="ghost"
                                                            className={`h-8 w-8 rounded-lg ${prop.status === 'blocked'
                                                                ? 'text-red-400 hover:text-red-300 bg-red-500/10 hover:bg-red-500/20'
                                                                : 'text-slate-400 hover:text-amber-400 hover:bg-amber-500/10'
                                                                }`}
                                                            onClick={() => handleToggleStatus(prop)}
                                                            title={prop.status === 'blocked' ? "Desbloquear (Hacer visible)" : "Bloquear (Ocultar)"}
                                                        >
                                                            {prop.status === 'blocked' ? <Unlock className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
                                                        </Button>

                                                        <Button 
                                                            size="icon" 
                                                            variant="ghost" 
                                                            className="h-8 w-8 text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg"
                                                            onClick={() => { setPropertyToEdit(prop); setIsModalOpen(true); }}
                                                            title="Editar Propiedad"
                                                        >
                                                            <Pencil className="h-4 w-4" />
                                                        </Button>
                                                        <Button
                                                            size="icon"
                                                            variant="ghost"
                                                            className="h-8 w-8 text-slate-400 hover:text-orange-400 hover:bg-orange-500/10 rounded-lg"
                                                            onClick={() => handleSoftDeleteClick(prop.id)}
                                                            title="Mover a papelera"
                                                        >
                                                            <Archive className="h-4 w-4" />
                                                        </Button>
                                                    </>
                                                ) : (
                                                    <>
                                                        <Button
                                                            size="icon"
                                                            variant="ghost"
                                                            className="h-8 w-8 text-slate-400 hover:text-green-400 hover:bg-green-500/10 rounded-lg"
                                                            onClick={() => handleRestore(prop.id)}
                                                            title="Restaurar"
                                                        >
                                                            <RefreshCw className="h-4 w-4" />
                                                        </Button>
                                                        <Button
                                                            size="icon"
                                                            variant="ghost"
                                                            className="h-8 w-8 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg"
                                                            onClick={() => handleDeleteClick(prop)}
                                                            title="Eliminar permanentemente"
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            <AddPropertyModal
                isOpen={isModalOpen}
                onClose={() => { setIsModalOpen(false); setPropertyToEdit(null); }}
                onSuccess={fetchProperties}
                initialData={propertyToEdit}
            />

            <ViewPropertyModal
                isOpen={isViewModalOpen}
                property={selectedProperty}
                onClose={() => setIsViewModalOpen(false)}
            />

            <DeletePropertyModal
                isOpen={isDeleteModalOpen}
                loading={isDeleting}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={confirmPermanentDelete}
            />

            <SoftDeleteModal
                isOpen={isSoftDeleteModalOpen}
                loading={isSoftDeleting}
                onClose={() => setIsSoftDeleteModalOpen(false)}
                onConfirm={confirmSoftDelete}
            />
        </div>
    );
}
