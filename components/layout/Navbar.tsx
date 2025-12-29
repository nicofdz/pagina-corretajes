'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X, Home, Phone, Building2, LayoutDashboard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { createClient } from '@/lib/supabase/client';
import { User } from '@supabase/supabase-js';

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const supabase = createClient();

        // Initial check
        supabase.auth.getUser().then(({ data: { user } }) => {
            setUser(user);
        });

        // Search for changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
        });

        return () => subscription.unsubscribe();
    }, []);

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto px-4">
                <div className="flex h-16 items-center justify-between">
                    {/* Logo */}
                    < Link href="/" className="flex items-center space-x-2" >
                        <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
                            <Home className="h-5 w-5 text-white" />
                        </div>
                        <span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                            Inmobiliaria
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    < div className="hidden md:flex items-center space-x-6" >
                        <Link href="/propiedades" className="text-sm font-medium transition-colors hover:text-primary">
                            Propiedades
                        </Link>
                        <Link href="/nosotros" className="text-sm font-medium transition-colors hover:text-primary">
                            Nosotros
                        </Link>
                        <Link href="/contacto" className="text-sm font-medium transition-colors hover:text-primary">
                            Contacto
                        </Link>

                        {user ? (
                            <Link href="/admin/dashboard">
                                <Button variant="default" size="sm" className="gap-2 bg-emerald-600 hover:bg-emerald-700 text-white border-none shadow-md shadow-emerald-500/20">
                                    <LayoutDashboard className="h-4 w-4" />
                                    Panel Admin
                                </Button>
                            </Link>
                        ) : (
                            <Link href="/admin/login">
                                <Button variant="outline" size="sm" className="gap-2">
                                    <LayoutDashboard className="h-4 w-4" />
                                    Acceso Admin
                                </Button>
                            </Link>
                        )}
                        <Button size="sm" className="bg-secondary hover:bg-secondary/90 text-white shadow-lg shadow-secondary/20">
                            Publicar Propiedad
                        </Button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden py-4 border-t border-border/40 space-y-4 animate-in slide-in-from-top-2">
                        <Link
                            href="/propiedades"
                            className="block px-4 py-2 text-sm font-medium hover:bg-muted rounded-md"
                            onClick={() => setIsOpen(false)}
                        >
                            Propiedades
                        </Link>
                        <Link
                            href="/nosotros"
                            className="block px-4 py-2 text-sm font-medium hover:bg-muted rounded-md"
                            onClick={() => setIsOpen(false)}
                        >
                            Nosotros
                        </Link>
                        <Link
                            href="/contacto"
                            className="block px-4 py-2 text-sm font-medium hover:bg-muted rounded-md"
                            onClick={() => setIsOpen(false)}
                        >
                            Contacto
                        </Link>
                        <div className="px-4 pt-2">
                            {user ? (
                                <Link href="/admin/dashboard">
                                    <Button className="w-full justify-start gap-2 mb-2 bg-emerald-600 hover:bg-emerald-700">
                                        <LayoutDashboard className="h-4 w-4" />
                                        Panel Admin
                                    </Button>
                                </Link>
                            ) : (
                                <Link href="/admin/login">
                                    <Button variant="outline" className="w-full justify-start gap-2 mb-2">
                                        <LayoutDashboard className="h-4 w-4" />
                                        Acceso Admin
                                    </Button>
                                </Link>
                            )}
                            <Button className="w-full bg-secondary text-white shadow-lg">
                                Publicar Propiedad
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}
