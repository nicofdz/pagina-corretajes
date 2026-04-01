'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, LogOut, Home, MessageSquare, Menu, ChevronLeft, ChevronRight, X, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { createClient } from '@/lib/supabase';
import { useEffect, useState } from 'react';
import { getUnreadCount } from '@/lib/actions/contact';
import { Toaster } from 'sonner';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();
    const supabase = createClient();
    const [unreadCount, setUnreadCount] = useState(0);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [isCollapsed, setIsCollapsed] = useState(false);

    const getBreadcrumbs = () => {
        if (!pathname) return '';
        const paths = pathname.split('/').filter(p => p !== 'admin' && p !== '');
        if (paths.length === 0) return 'Panel General';
        return paths.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' / ');
    };

    const handleLogout = async () => {
        await supabase.auth.signOut();
        router.push('/admin/login');
    };

    useEffect(() => {
        const updateCount = () => getUnreadCount().then(setUnreadCount);

        // Carga inicial
        updateCount();

        // Escuchar actualizaciones de otros componentes
        const handleBadgeUpdate = (e: Event) => {
            const customEvent = e as CustomEvent;
            if (customEvent.detail && typeof customEvent.detail.count === 'number') {
                setUnreadCount(customEvent.detail.count);
            } else {
                updateCount();
            }
        };

        window.addEventListener('badge-update', handleBadgeUpdate);

        // Opcional: Sondeo cada minuto (optimización para después)
        const interval = setInterval(updateCount, 30000);

        return () => {
            clearInterval(interval);
            window.removeEventListener('badge-update', handleBadgeUpdate);
        };
    }, []);

    const navItems = [
        { href: '/admin/dashboard', label: 'Panel General', icon: LayoutDashboard },
        { href: '/admin/analytics', label: 'Estadísticas', icon: BarChart3 },
        { href: '/admin/messages', label: 'Mensajes', icon: MessageSquare, badge: unreadCount },
    ];

    return (
        <div className="h-screen w-full flex relative bg-slate-950 overflow-hidden text-white">
            <Toaster position="top-right" theme="dark" richColors />
            
            {/* Fondos decorativos para destacar el glassmorphism */}
            <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none" />

            {/* Overlay móvil */}
            {isMobileOpen && pathname !== '/admin/login' && (
                <div 
                    className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 md:hidden animate-in fade-in"
                    onClick={() => setIsMobileOpen(false)}
                />
            )}

            {/* Barra lateral */}
            {pathname !== '/admin/login' && (
                <aside 
                    className={`fixed md:relative flex flex-col z-50 h-full bg-white/5 backdrop-blur-xl border-r border-white/10 shadow-2xl transition-all duration-300 ease-in-out
                    ${isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
                    ${isCollapsed ? 'md:w-20' : 'md:w-64 w-64'}`}
                >
                    <div className="p-4 md:p-6 border-b border-white/10 flex items-center justify-between">
                        <Link href="/" className={`flex items-center space-x-2 ${isCollapsed ? 'md:justify-center' : ''}`}>
                            <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center shrink-0 shadow-lg shadow-blue-500/20">
                                <Home className="h-5 w-5 text-white" />
                            </div>
                            <span className={`text-lg font-bold text-white tracking-tight transition-opacity duration-200 ${isCollapsed ? 'md:hidden' : 'block'}`}>
                                Admin
                            </span>
                        </Link>
                        
                        {/* Botón cerrar en móvil */}
                        <button onClick={() => setIsMobileOpen(false)} className="md:hidden p-1 text-slate-400 hover:text-white">
                            <X className="h-5 w-5" />
                        </button>

                        {/* Botón colapsar en desktop (flecha flotante) */}
                        <button 
                            onClick={() => setIsCollapsed(!isCollapsed)} 
                            className="hidden md:flex absolute -right-3 top-6 h-6 w-6 bg-slate-800 border border-white/10 rounded-full items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 z-50 transition-colors shadow-lg"
                            title={isCollapsed ? "Expandir" : "Colapsar"}
                        >
                            {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
                        </button>
                    </div>

                    <nav className="flex-1 p-2 md:p-4 space-y-2 overflow-y-auto custom-scrollbar">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = pathname === item.href;
                            return (
                                <Link key={item.href} href={item.href} onClick={() => setIsMobileOpen(false)}>
                                    <div 
                                        className={`flex items-center px-3 py-3 rounded-xl transition-all ${isCollapsed ? 'md:justify-center' : 'justify-between'} ${isActive
                                            ? 'bg-blue-600 text-white shadow-md shadow-blue-900/20 font-medium'
                                            : 'text-slate-400 hover:bg-white/10 hover:text-white'
                                        }`}
                                        title={isCollapsed ? item.label : undefined}
                                    >
                                        <div className="flex items-center space-x-3">
                                            <Icon className="h-5 w-5 shrink-0" />
                                            <span className={`transition-opacity duration-200 ${isCollapsed ? 'md:hidden' : 'block'}`}>
                                                {item.label}
                                            </span>
                                        </div>
                                        {item.badge && item.badge > 0 && !isCollapsed && (
                                            <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow-sm">
                                                {item.badge}
                                            </span>
                                        )}
                                        {item.badge && item.badge > 0 && isCollapsed && (
                                            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500 md:block hidden"></span>
                                        )}
                                    </div>
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="p-2 md:p-4 border-t border-white/10 space-y-2">
                        <Button 
                            variant="ghost" 
                            className={`w-full text-red-400 hover:text-red-300 hover:bg-red-500/10 ${isCollapsed ? 'md:px-0 md:justify-center' : 'justify-start'}`} 
                            onClick={handleLogout}
                            title={isCollapsed ? "Cerrar Sesión" : undefined}
                        >
                            <LogOut className={`h-5 w-5 ${isCollapsed ? '' : 'mr-2'}`} />
                            <span className={isCollapsed ? 'md:hidden' : 'block'}>Cerrar Sesión</span>
                        </Button>
                    </div>
                </aside>
            )}

            {/* Contenido Principal */}
            <main className="flex-1 overflow-y-auto relative z-10 flex flex-col h-full">
                {/* Header Superior con Breadcrumbs y Botón Móvil */}
                {pathname !== '/admin/login' && (
                    <header className="bg-slate-900/50 backdrop-blur-md border-b border-white/10 p-4 sticky top-0 z-20 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <button 
                                onClick={() => setIsMobileOpen(true)} 
                                className="md:hidden p-1 text-slate-300 hover:text-white bg-white/5 rounded-md"
                            >
                                <Menu className="h-5 w-5" />
                            </button>
                            <div className="text-sm text-slate-400 font-medium hidden sm:block">
                                <span className="text-slate-500">Admin</span> 
                                <span className="mx-2">/</span> 
                                <span className="text-blue-400">{getBreadcrumbs()}</span>
                            </div>
                            <div className="text-sm text-slate-400 font-medium sm:hidden">
                                <span className="text-blue-400">{getBreadcrumbs()}</span>
                            </div>
                        </div>
                    </header>
                )}

                <div className={pathname === '/admin/login' ? 'h-full flex items-center justify-center' : 'p-4 md:p-8 flex-1'}>
                    {children}
                </div>
            </main>
        </div>
    );
}
