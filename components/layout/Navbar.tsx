'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, X, Home, Phone, Building2, LayoutDashboard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { createClient } from '@/lib/supabase/client';
import { User } from '@supabase/supabase-js';
import ContactModal from './ContactModal';
import { ThemeToggle } from './ThemeToggle';

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isContactModalOpen, setIsContactModalOpen] = useState(false);
    const [user, setUser] = useState<User | null>(null);
    const pathname = usePathname();



    useEffect(() => {
        const supabase = createClient();

        // Verificación inicial
        supabase.auth.getUser().then(({ data: { user } }) => {
            setUser(user);
        });

        // Buscar por cambios
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
        });

        return () => subscription.unsubscribe();
    }, []);

    // Ocultar Navbar en páginas de admin
    if (pathname?.startsWith('/admin')) {
        return null;
    }

    return (
        <nav className="fixed top-0 z-50 w-full transition-all duration-300 bg-white/80 dark:bg-black/20 backdrop-blur-md border-b border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none">
            <div className="container mx-auto px-4">
                <div className="flex h-20 items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-3 group">
                        <div className="h-10 w-10 bg-primary/10 dark:bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center border border-primary/20 dark:border-white/20 group-hover:bg-primary/20 dark:group-hover:bg-primary/80 transition-colors">
                            <Home className="h-6 w-6 text-primary dark:text-white" />
                        </div>
                        <span className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight drop-shadow-sm dark:drop-shadow-md">
                            Inmobiliaria
                        </span>
                    </Link>

                    {/* Menú Escritorio */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link href="/propiedades" className="text-base font-medium text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-white transition-colors relative group">
                            Propiedades
                            <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-primary dark:bg-white scale-x-0 group-hover:scale-x-100 transition-transform" />
                        </Link>
                        <Link href="/nosotros" className="text-base font-medium text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-white transition-colors relative group">
                            Nosotros
                            <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-primary dark:bg-white scale-x-0 group-hover:scale-x-100 transition-transform" />
                        </Link>
                        <button
                            onClick={() => setIsContactModalOpen(true)}
                            className="text-base font-medium text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-white transition-colors relative group"
                        >
                            Contacto
                            <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-primary dark:bg-white scale-x-0 group-hover:scale-x-100 transition-transform" />
                        </button>

                        <div className="flex items-center gap-4 pl-4 border-l border-slate-200 dark:border-white/10">
                            <ThemeToggle />
                            {user ? (
                                <Link href="/admin/dashboard">
                                    <Button size="sm" className="bg-emerald-600/90 hover:bg-emerald-600 text-white border-0 backdrop-blur-sm">
                                        <LayoutDashboard className="h-4 w-4 mr-2" />
                                        Admin
                                    </Button>
                                </Link>
                            ) : (
                                <Link href="/admin/login">
                                    <Button variant="ghost" size="sm" className="text-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-white/10">
                                        <LayoutDashboard className="h-4 w-4 mr-2" />
                                        Ingresar
                                    </Button>
                                </Link>
                            )}
                            {user && (
                                <Button size="sm" className="bg-secondary hover:bg-secondary/90 text-white shadow-lg border-0">
                                    Publicar
                                </Button>
                            )}
                        </div>
                    </div>

                    {/* Botón Menú Móvil */}
                    <button
                        className="md:hidden p-2 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-white/10 rounded-lg transition-colors"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>

                {/* Menú Móvil */}
                {isOpen && (
                    <div className="md:hidden py-4 border-t border-slate-200 dark:border-white/10 space-y-2 bg-white/95 dark:bg-black/90 backdrop-blur-xl absolute top-20 left-0 right-0 p-4 shadow-2xl transition-all">
                        <Link
                            href="/propiedades"
                            className="block px-4 py-3 text-base font-medium text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-white hover:bg-slate-50 dark:hover:bg-white/10 rounded-xl transition-colors"
                            onClick={() => setIsOpen(false)}
                        >
                            Propiedades
                        </Link>
                        <Link
                            href="/nosotros"
                            className="block px-4 py-3 text-base font-medium text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-white hover:bg-slate-50 dark:hover:bg-white/10 rounded-xl transition-colors"
                            onClick={() => setIsOpen(false)}
                        >
                            Nosotros
                        </Link>
                        <button
                            className="block w-full text-left px-4 py-3 text-base font-medium text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-white hover:bg-slate-50 dark:hover:bg-white/10 rounded-xl transition-colors"
                            onClick={() => {
                                setIsOpen(false);
                                setIsContactModalOpen(true);
                            }}
                        >
                            Contacto
                        </button>
                        <div className="pt-4 mt-2 border-t border-slate-200 dark:border-white/10 flex flex-col gap-3">
                            <div className="flex justify-between items-center px-4">
                                <span className="text-slate-700 dark:text-slate-300 font-medium">Tema Visual</span>
                                <ThemeToggle />
                            </div>
                            {user ? (
                                <Link href="/admin/dashboard" className="w-full">
                                    <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">
                                        Pool Admin
                                    </Button>
                                </Link>
                            ) : (
                                <Link href="/admin/login" className="w-full">
                                    <Button variant="outline" className="w-full border-slate-200 dark:border-white/20 text-slate-700 dark:text-white hover:bg-slate-50 dark:hover:bg-white/10">
                                        Ingreso Admin
                                    </Button>
                                </Link>
                            )}
                            {user && (
                                <Button className="w-full bg-secondary text-white">
                                    Publicar Propiedad
                                </Button>
                            )}
                        </div>
                    </div>
                )}
            </div>
            <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
        </nav>
    );
}
