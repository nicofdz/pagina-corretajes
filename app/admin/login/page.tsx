'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Lock, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function AdminLoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();
    const supabase = createClient();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            setError(error.message);
            setLoading(false);
        } else {
            router.push('/admin/dashboard');
            router.refresh();
        }
    };

    return (
        <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: 'url("https://images.unsplash.com/photo-1600596542815-27bf90959694?q=80&w=2675&auto=format&fit=crop")',
                }}
            >
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px]" />
            </div>

            {/* Login Card */}
            <div className="relative z-10 w-full max-w-md p-6">

                {/* Back to Home Button */}
                <div className="mb-8">
                    <Link href="/">
                        <Button variant="ghost" className="text-white hover:bg-white/10 hover:text-white gap-2 pl-0">
                            <ArrowLeft className="h-4 w-4" />
                            Volver al sitio
                        </Button>
                    </Link>
                </div>

                <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden border border-white/20">
                    <div className="p-8">
                        <div className="flex justify-center mb-6">
                            <div className="h-14 w-14 bg-primary rounded-2xl flex items-center justify-center shadow-lg transform -rotate-3">
                                <Lock className="h-7 w-7 text-white" />
                            </div>
                        </div>

                        <h2 className="text-3xl font-bold text-center text-slate-800 mb-2">Bienvenido</h2>
                        <p className="text-center text-slate-500 mb-8">Gestión de Propiedades</p>

                        <form onSubmit={handleLogin} className="space-y-5">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700 ml-1">Correo Electrónico</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                    placeholder="admin@empresa.com"
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700 ml-1">Contraseña</label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>

                            {error && (
                                <div className="p-4 bg-red-50 text-red-600 text-sm rounded-xl border border-red-100 flex items-center animate-in fade-in slide-in-from-top-2">
                                    <span className="mr-2">⚠️</span> {error}
                                </div>
                            )}

                            <Button
                                type="submit"
                                className="w-full h-12 text-lg font-medium shadow-lg hover:shadow-xl transition-all"
                                disabled={loading}
                            >
                                {loading ? 'Verificando...' : 'Iniciar Sesión'}
                            </Button>
                        </form>
                    </div>
                    <div className="bg-slate-50/80 p-4 text-center border-t border-slate-100">
                        <p className="text-xs text-slate-400">Acceso restringido únicamente a personal autorizado.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
