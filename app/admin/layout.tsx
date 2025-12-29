'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, PlusCircle, LogOut, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { createClient } from '@/lib/supabase';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();
    const supabase = createClient();

    const handleLogout = async () => {
        await supabase.auth.signOut();
        router.push('/admin/login');
    };

    const navItems = [
        { href: '/admin/dashboard', label: 'Panel General', icon: LayoutDashboard },
        { href: '/admin/properties/new', label: 'Nueva Propiedad', icon: PlusCircle },
    ];

    return (
        <div className="min-h-screen flex bg-slate-900">
            {/* Sidebar - Dark Mode */}
            {pathname !== '/admin/login' && (
                <aside className="w-64 bg-slate-900 border-r border-slate-700/50 hidden md:flex flex-col">
                    <div className="p-6 border-b border-slate-700/50">
                        <Link href="/" className="flex items-center space-x-2">
                            <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
                                <Home className="h-5 w-5 text-white" />
                            </div>
                            <span className="text-lg font-bold text-white tracking-tight">Admin Panel</span>
                        </Link>
                    </div>

                    <nav className="flex-1 p-4 space-y-2">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = pathname === item.href;
                            return (
                                <Link key={item.href} href={item.href}>
                                    <div className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${isActive
                                        ? 'bg-blue-600 text-white shadow-md shadow-blue-900/20 font-medium'
                                        : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                                        }`}>
                                        <Icon className="h-5 w-5" />
                                        <span>{item.label}</span>
                                    </div>
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="p-4 border-t border-slate-800">
                        <Button variant="ghost" className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-red-900/20" onClick={handleLogout}>
                            <LogOut className="mr-2 h-4 w-4" />
                            Cerrar Sesión
                        </Button>
                    </div>
                </aside>
            )}

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                {/* Mobile Header Placeholder */}
                {pathname !== '/admin/login' && (
                    <div className="md:hidden bg-slate-950 p-4 border-b border-slate-800 flex justify-between items-center text-white">
                        <span className="font-bold">Admin Panel</span>
                        <Button size="sm" variant="ghost" onClick={handleLogout} className="text-slate-400 hover:text-white">Salir</Button>
                    </div>
                )}

                <div className={pathname === '/admin/login' ? 'h-full flex items-center justify-center' : 'p-8'}>
                    {children}
                </div>
            </main>
        </div>
    );
}
