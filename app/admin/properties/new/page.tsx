'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Upload, X } from 'lucide-react';
import Link from 'next/link';

export default function NewPropertyPage() {
    const router = useRouter();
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

        const { error } = await supabase
            .from('properties')
            .insert({
                ...formData,
                price: Number(formData.price),
                surface_total: Number(formData.surface_total),
                surface_built: Number(formData.surface_built),
                bedrooms: Number(formData.bedrooms),
                bathrooms: Number(formData.bathrooms),
                images: images,
                featured: false // Default to false
            });

        if (error) {
            console.error(error);
            alert('Error al guardar: ' + error.message);
            setLoading(false);
        } else {
            router.push('/admin/dashboard');
            router.refresh();
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-4 mb-8">
                <Link href="/admin/dashboard">
                    <Button variant="ghost" size="icon">
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Nueva Propiedad</h1>
                    <p className="text-slate-500">Completa la ficha para publicar un nuevo aviso.</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
                {/* Basic Info */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h3 className="text-lg font-semibold text-slate-800 mb-4 border-b pb-2">Información Principal</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-slate-700 mb-1">Título del Aviso</label>
                            <input name="title" required value={formData.title} onChange={handleChange} className="w-full h-10 px-3 rounded-md border border-slate-300" placeholder="Ej: Hermosa Casa en Condominio" />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Tipo de Propiedad</label>
                            <select name="type" value={formData.type} onChange={handleChange} className="w-full h-10 px-3 rounded-md border border-slate-300 bg-white">
                                <option value="Casa">Casa</option>
                                <option value="Departamento">Departamento</option>
                                <option value="Terreno">Terreno</option>
                                <option value="Comercial">Comercial</option>
                                <option value="Parcela">Parcela</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Operación</label>
                            <select name="operation" value={formData.operation} onChange={handleChange} className="w-full h-10 px-3 rounded-md border border-slate-300 bg-white">
                                <option value="Venta">Venta</option>
                                <option value="Arriendo">Arriendo</option>
                            </select>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Moneda</label>
                                <select name="currency" value={formData.currency} onChange={handleChange} className="w-full h-10 px-3 rounded-md border border-slate-300 bg-white">
                                    <option value="CLP">Pesos (CLP)</option>
                                    <option value="UF">UF</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Precio</label>
                                <input type="number" name="price" required value={formData.price} onChange={handleChange} className="w-full h-10 px-3 rounded-md border border-slate-300" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Location */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h3 className="text-lg font-semibold text-slate-800 mb-4 border-b pb-2">Ubicación</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Región</label>
                            <input name="region" required value={formData.region} onChange={handleChange} className="w-full h-10 px-3 rounded-md border border-slate-300" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Comuna</label>
                            <input name="commune" required value={formData.commune} onChange={handleChange} className="w-full h-10 px-3 rounded-md border border-slate-300" />
                        </div>
                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-slate-700 mb-1">Dirección Referencial</label>
                            <input name="address" required value={formData.address} onChange={handleChange} className="w-full h-10 px-3 rounded-md border border-slate-300" placeholder="Ej: Av. Principal 123" />
                        </div>
                    </div>
                </div>

                {/* Specs */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h3 className="text-lg font-semibold text-slate-800 mb-4 border-b pb-2">Características</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Dormitorios</label>
                            <input type="number" name="bedrooms" value={formData.bedrooms} onChange={handleChange} className="w-full h-10 px-3 rounded-md border border-slate-300" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Baños</label>
                            <input type="number" name="bathrooms" value={formData.bathrooms} onChange={handleChange} className="w-full h-10 px-3 rounded-md border border-slate-300" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Sup. Útil (m²)</label>
                            <input type="number" name="surface_built" value={formData.surface_built} onChange={handleChange} className="w-full h-10 px-3 rounded-md border border-slate-300" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Sup. Total (m²)</label>
                            <input type="number" name="surface_total" value={formData.surface_total} onChange={handleChange} className="w-full h-10 px-3 rounded-md border border-slate-300" />
                        </div>
                        <div className="col-span-2 md:col-span-4">
                            <label className="block text-sm font-medium text-slate-700 mb-1">Descripción Detallada</label>
                            <textarea name="description" rows={4} value={formData.description} onChange={handleChange} className="w-full p-3 rounded-md border border-slate-300 focus:ring-2 focus:ring-primary focus:outline-none" />
                        </div>
                    </div>
                </div>

                {/* Images */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h3 className="text-lg font-semibold text-slate-800 mb-4 border-b pb-2">Galería de Imágenes</h3>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        {images.map((url, idx) => (
                            <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border border-slate-200 group">
                                <img src={url} alt={`Preview ${idx}`} className="w-full h-full object-cover" />
                                <button
                                    type="button"
                                    onClick={() => removeImage(idx)}
                                    className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            </div>
                        ))}

                        <label className="cursor-pointer flex flex-col items-center justify-center aspect-square rounded-lg border-2 border-dashed border-slate-300 hover:border-primary hover:bg-slate-50 transition-colors">
                            <Upload className="h-8 w-8 text-slate-400 mb-2" />
                            <span className="text-sm text-slate-500 font-medium">
                                {uploading ? 'Subiendo...' : 'Subir Fotos'}
                            </span>
                            <input type="file" multiple accept="image/*" className="hidden" onChange={handleImageUpload} disabled={uploading} />
                        </label>
                    </div>
                </div>

                <div className="flex justify-end gap-4">
                    <Link href="/admin/dashboard">
                        <Button type="button" variant="outline" size="lg">Cancelar</Button>
                    </Link>
                    <Button type="submit" size="lg" className="bg-primary hover:bg-primary/90" disabled={loading || uploading}>
                        {loading ? 'Guardando...' : 'Publicar Propiedad'}
                    </Button>
                </div>
            </form>
        </div>
    );
}
