'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Upload, X } from 'lucide-react';

interface AddPropertyModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    initialData?: any; // Para soportar modo edición
}

export default function AddPropertyModal({ isOpen, onClose, onSuccess, initialData }: AddPropertyModalProps) {
    const supabase = createClient();
    const [loading, setLoading] = useState(false);
    const [uploading, setUploading] = useState(false);

    const [images, setImages] = useState<string[]>([]);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        price: '',
        currency: 'CLP',
        type: 'Casa',
        operation: 'Venta',
        region: 'Metropolitana',
        commune: '',
        address: '',
        surface_total: '',
        surface_built: '',
        bedrooms: '',
        bathrooms: '',
    });

    useEffect(() => {
        if (initialData && isOpen) {
            setFormData({
                title: initialData.title || '',
                description: initialData.description || '',
                price: initialData.price?.toString() || '',
                currency: initialData.currency || 'CLP',
                type: initialData.type || 'Casa',
                operation: initialData.operation || 'Venta',
                region: initialData.region || 'Metropolitana',
                commune: initialData.commune || '',
                address: initialData.address || '',
                surface_total: initialData.surface_total?.toString() || '',
                surface_built: initialData.surface_built?.toString() || '',
                bedrooms: initialData.bedrooms?.toString() || '',
                bathrooms: initialData.bathrooms?.toString() || '',
            });
            setImages(initialData.images || []);
        } else if (!initialData && isOpen) {
            setFormData({
                title: '', description: '', price: '', currency: 'CLP', type: 'Casa', operation: 'Venta',
                region: 'Metropolitana', commune: '', address: '', surface_total: '', surface_built: '', bedrooms: '', bathrooms: ''
            });
            setImages([]);
        }
    }, [initialData, isOpen]);

    if (!isOpen) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files || e.target.files.length === 0) return;

        setUploading(true);
        const files = Array.from(e.target.files);
        const newImageUrls: string[] = [];

        for (const file of files) {
            const fileExt = file.name.split('.').pop();
            const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
            const filePath = `${fileName}`;

            const { error: uploadError } = await supabase.storage
                .from('properties')
                .upload(filePath, file);

            if (uploadError) {
                console.error('Error uploading:', uploadError);
                alert('Error subiendo imagen: ' + uploadError.message);
                continue;
            }

            const { data: { publicUrl } } = supabase.storage
                .from('properties')
                .getPublicUrl(filePath);

            newImageUrls.push(publicUrl);
        }

        setImages(prev => [...prev, ...newImageUrls]);
        setUploading(false);
    };

    const removeImage = (indexToRemove: number) => {
        setImages(prev => prev.filter((_, index) => index !== indexToRemove));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const payload = {
            ...formData,
            price: Number(formData.price),
            surface_total: Number(formData.surface_total),
            surface_built: Number(formData.surface_built),
            bedrooms: Number(formData.bedrooms),
            bathrooms: Number(formData.bathrooms),
            images: images,
        };

        const { error } = initialData
            ? await supabase.from('properties').update(payload).eq('id', initialData.id)
            : await supabase.from('properties').insert({ ...payload, featured: false });

        if (error) {
            console.error(error);
            alert('Error al guardar: ' + error.message);
            setLoading(false);
        } else {
            setFormData({
                title: '', description: '', price: '', currency: 'CLP', type: 'Casa', operation: 'Venta',
                region: 'Metropolitana', commune: '', address: '', surface_total: '', surface_built: '', bedrooms: '', bathrooms: ''
            });
            setImages([]);
            onSuccess();
            onClose();
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in">
            <div className="bg-slate-800 border border-slate-700 w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
                {/* Header */}
                <div className="flex justify-between items-center p-6 border-b border-slate-700 bg-slate-800 sticky top-0 z-10">
                    <div>
                        <h2 className="text-xl font-bold text-white">{initialData ? 'Editar Propiedad' : 'Nueva Propiedad'}</h2>
                        <p className="text-sm text-slate-400">{initialData ? 'Actualizar aviso existente' : 'Publicar nuevo aviso'}</p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-slate-700 rounded-full text-slate-400 hover:text-white transition-colors">
                        <X className="h-6 w-6" />
                    </button>
                </div>

                {/* Content */}
                <div className="overflow-y-auto p-6 space-y-8 custom-scrollbar">
                    <form id="property-form" onSubmit={handleSubmit} className="space-y-8">
                        {/* Basic Info */}
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold text-blue-400 border-b border-slate-700 pb-2">Información Principal</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="col-span-2">
                                    <label className="block text-sm font-medium text-slate-300 mb-1">Título</label>
                                    <input name="title" required value={formData.title} onChange={handleChange}
                                        className="w-full h-10 px-3 rounded-lg border border-slate-600 bg-slate-900 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-slate-600"
                                        placeholder="Ej: Hermosa Casa en Condominio"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-1">Tipo</label>
                                    <select name="type" value={formData.type} onChange={handleChange} className="w-full h-10 px-3 rounded-lg border border-slate-600 bg-slate-900 text-white focus:outline-none">
                                        <option value="Casa">Casa</option>
                                        <option value="Departamento">Departamento</option>
                                        <option value="Terreno">Terreno</option>
                                        <option value="Comercial">Comercial</option>
                                        <option value="Parcela">Parcela</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-1">Operación</label>
                                    <select name="operation" value={formData.operation} onChange={handleChange} className="w-full h-10 px-3 rounded-lg border border-slate-600 bg-slate-900 text-white focus:outline-none">
                                        <option value="Venta">Venta</option>
                                        <option value="Arriendo">Arriendo</option>
                                    </select>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-300 mb-1">Moneda</label>
                                        <select name="currency" value={formData.currency} onChange={handleChange} className="w-full h-10 px-3 rounded-lg border border-slate-600 bg-slate-900 text-white focus:outline-none">
                                            <option value="CLP">CLP</option>
                                            <option value="UF">UF</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-300 mb-1">Precio</label>
                                        <input type="number" name="price" required value={formData.price} onChange={handleChange} className="w-full h-10 px-3 rounded-lg border border-slate-600 bg-slate-900 text-white outline-none" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Location */}
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold text-blue-400 border-b border-slate-700 pb-2">Ubicación</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-1">Región</label>
                                    <input name="region" required value={formData.region} onChange={handleChange} className="w-full h-10 px-3 rounded-lg border border-slate-600 bg-slate-900 text-white outline-none" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-1">Comuna</label>
                                    <input name="commune" required value={formData.commune} onChange={handleChange} className="w-full h-10 px-3 rounded-lg border border-slate-600 bg-slate-900 text-white outline-none" />
                                </div>
                                <div className="col-span-2">
                                    <label className="block text-sm font-medium text-slate-300 mb-1">Dirección</label>
                                    <input name="address" required value={formData.address} onChange={handleChange} className="w-full h-10 px-3 rounded-lg border border-slate-600 bg-slate-900 text-white outline-none" />
                                </div>
                            </div>
                        </div>

                        {/* Specs */}
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold text-blue-400 border-b border-slate-700 pb-2">Características</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-1">Dorms</label>
                                    <input type="number" name="bedrooms" value={formData.bedrooms} onChange={handleChange} className="w-full h-10 px-3 rounded-lg border border-slate-600 bg-slate-900 text-white outline-none" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-1">Baños</label>
                                    <input type="number" name="bathrooms" value={formData.bathrooms} onChange={handleChange} className="w-full h-10 px-3 rounded-lg border border-slate-600 bg-slate-900 text-white outline-none" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-1">Construido (m²)</label>
                                    <input type="number" name="surface_built" value={formData.surface_built} onChange={handleChange} className="w-full h-10 px-3 rounded-lg border border-slate-600 bg-slate-900 text-white outline-none" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-1">Total (m²)</label>
                                    <input type="number" name="surface_total" value={formData.surface_total} onChange={handleChange} className="w-full h-10 px-3 rounded-lg border border-slate-600 bg-slate-900 text-white outline-none" />
                                </div>
                                <div className="col-span-2 md:col-span-4">
                                    <label className="block text-sm font-medium text-slate-300 mb-1">Descripción</label>
                                    <textarea name="description" rows={4} value={formData.description} onChange={handleChange} className="w-full p-3 rounded-lg border border-slate-600 bg-slate-900 text-white focus:ring-2 focus:ring-blue-500 outline-none" />
                                </div>
                            </div>
                        </div>

                        {/* Images */}
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold text-blue-400 border-b border-slate-700 pb-2">Galería</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {images.map((url, idx) => (
                                    <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border border-slate-700 group">
                                        <img src={url} alt={`Preview ${idx}`} className="w-full h-full object-cover" />
                                        <button
                                            type="button"
                                            onClick={() => removeImage(idx)}
                                            className="absolute top-2 right-2 p-1 bg-red-500/80 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm"
                                        >
                                            <X className="h-3 w-3" />
                                        </button>
                                    </div>
                                ))}

                                <label className="cursor-pointer flex flex-col items-center justify-center aspect-square rounded-lg border-2 border-dashed border-slate-600 bg-slate-800/50 hover:border-blue-500 hover:bg-slate-700 transition-all group">
                                    <Upload className="h-8 w-8 text-slate-500 group-hover:text-blue-500 mb-2 transition-colors" />
                                    <span className="text-sm text-slate-500 group-hover:text-blue-400 font-medium">
                                        {uploading ? 'Subiendo...' : 'Subir Fotos'}
                                    </span>
                                    <input type="file" multiple accept="image/*" className="hidden" onChange={handleImageUpload} disabled={uploading} />
                                </label>
                            </div>
                        </div>
                    </form>
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-slate-700 bg-slate-800 flex justify-end gap-3 sticky bottom-0">
                    <Button variant="outline" onClick={onClose} className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white">Cancelar</Button>
                    <Button type="submit" form="property-form" className="bg-blue-600 hover:bg-blue-700 text-white" disabled={loading || uploading}>
                        {loading ? 'Guardando...' : (initialData ? 'Guardar Cambios' : 'Publicar Propiedad')}
                    </Button>
                </div>
            </div>
        </div>
    );
}
