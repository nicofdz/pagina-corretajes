import { getAnalyticsDashboardData, resetSiteVisits } from '@/lib/actions/analytics';
import { BarChart3, Users, Eye, ArrowDownToLine, RefreshCw, Hand } from 'lucide-react';
import ResetVisitsButton from './ResetVisitsButton';
import ResetPropertyViewsButton from './ResetPropertyViewsButton';

export default async function AnalyticsPage() {
    let data;
    try {
        data = await getAnalyticsDashboardData();
    } catch (e) {
        // Fallback si no está creada la tabla en BD o no hay acceso
        data = { totalVisits: 0, mostViewed: [], mostContacted: [] };
    }

    const maxViewed = data.mostViewed.length > 0 ? data.mostViewed[0] : null;
    const maxContacted = data.mostContacted.length > 0 ? data.mostContacted[0] : null;

    return (
        <div className="text-slate-200">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-1">Estadísticas de la Plataforma</h1>
                    <p className="text-slate-400">Analiza el rendimiento y las interacciones de los clientes en tu sitio.</p>
                </div>
                
                {/* Boton para reiniciar visitas. Lo aislamos en Client Component si interactúa o usamos Server Actions */}
                <ResetVisitsButton />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-8">
                {/* Global Visits */}
                <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700/50 shadow-sm relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Users className="h-24 w-24 text-emerald-500" />
                    </div>
                    <div className="flex items-center gap-4 relative z-10">
                        <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl">
                            <Users className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-sm text-slate-400 font-medium">Visitas Generales</p>
                            <h3 className="text-2xl font-bold text-white">{data.totalVisits} <span className="text-sm font-normal text-slate-400">vistas al Inicio</span></h3>
                        </div>
                    </div>
                </div>

                {/* Most Viewed Property Summary */}
                <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700/50 shadow-sm relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Eye className="h-24 w-24 text-blue-500" />
                    </div>
                    <div className="flex flex-col relative z-10 h-full justify-center">
                        <div className="flex items-center gap-4 mb-2">
                            <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl">
                                <Eye className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-sm text-slate-400 font-medium">Propiedad Más Vista</p>
                            </div>
                        </div>
                        <div className="mt-1">
                            {maxViewed ? (
                                <>
                                    <p className="text-lg font-bold text-white leading-tight truncate" title={maxViewed.title}>{maxViewed.title}</p>
                                    <p className="text-sm text-blue-400 font-medium">{maxViewed.views_count} vistas totales</p>
                                </>
                            ) : (
                                <p className="text-slate-500 text-sm">Aún no hay datos.</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Most Contacted */}
                <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700/50 shadow-sm relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Hand className="h-24 w-24 text-amber-500" />
                    </div>
                    <div className="flex flex-col relative z-10 h-full justify-center">
                        <div className="flex items-center gap-4 mb-2">
                            <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl">
                                <Hand className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-sm text-slate-400 font-medium">Más Contactada</p>
                            </div>
                        </div>
                        <div className="mt-1">
                            {maxContacted ? (
                                <>
                                    <p className="text-lg font-bold text-white leading-tight truncate" title={maxContacted.title}>{maxContacted.title}</p>
                                    <p className="text-sm text-amber-400 font-medium">{maxContacted.contacts_count} mensajes recibidos</p>
                                </>
                            ) : (
                                <p className="text-slate-500 text-sm">Aún no hay datos.</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Tabla de Populares */}
                <div className="bg-slate-800 rounded-2xl border border-slate-700/50 shadow-xl overflow-hidden flex flex-col">
                    <div className="p-6 border-b border-slate-700/50 flex justify-between items-center">
                        <h2 className="text-lg font-bold text-white flex items-center gap-2">
                            <Eye className="w-5 h-5 text-blue-400" />
                            Top 5 Propiedades Más Vistas
                        </h2>
                        <ResetPropertyViewsButton />
                    </div>
                    <div className="p-0 flex-1">
                        {data.mostViewed.length === 0 ? (
                            <div className="p-8 text-center text-slate-500">No hay datos suficientes aún.</div>
                        ) : (
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-900/50 border-b border-slate-700/50">
                                    <tr>
                                        <th className="px-6 py-3 font-semibold text-slate-400">Propiedad</th>
                                        <th className="px-6 py-3 font-semibold text-slate-400 text-right">Visualizaciones</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-700/50">
                                    {data.mostViewed.map((prop: any, idx: number) => (
                                        <tr key={prop.id} className="hover:bg-slate-700/30 transition-colors">
                                            <td className="px-6 py-4 flex gap-3 items-center">
                                                <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center font-bold text-xs text-slate-400">
                                                    #{idx + 1}
                                                </div>
                                                <span className="font-medium text-slate-200 truncate max-w-[200px]" title={prop.title}>{prop.title}</span>
                                            </td>
                                            <td className="px-6 py-4 text-right font-medium text-blue-400">
                                                {prop.views_count}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>

                {/* Tabla de Contactados */}
                <div className="bg-slate-800 rounded-2xl border border-slate-700/50 shadow-xl overflow-hidden">
                    <div className="p-6 border-b border-slate-700/50">
                        <h2 className="text-lg font-bold text-white flex items-center gap-2">
                            <Hand className="w-5 h-5 text-amber-400" />
                            Top 5 Propiedades con más Ofertas/Consultas
                        </h2>
                    </div>
                    <div className="p-0">
                        {data.mostContacted.length === 0 ? (
                            <div className="p-8 text-center text-slate-500">Nadie ha contactado por una propiedad aún.</div>
                        ) : (
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-900/50 border-b border-slate-700/50">
                                    <tr>
                                        <th className="px-6 py-3 font-semibold text-slate-400">Propiedad</th>
                                        <th className="px-6 py-3 font-semibold text-slate-400 text-right">Contactos</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-700/50">
                                    {data.mostContacted.map((prop: any, idx: number) => (
                                        <tr key={prop.id} className="hover:bg-slate-700/30 transition-colors">
                                            <td className="px-6 py-4 flex gap-3 items-center">
                                                <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center font-bold text-xs text-slate-400">
                                                    #{idx + 1}
                                                </div>
                                                <span className="font-medium text-slate-200 truncate max-w-[200px]" title={prop.title}>{prop.title}</span>
                                            </td>
                                            <td className="px-6 py-4 text-right font-medium text-amber-400">
                                                {prop.contacts_count}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            </div>

            <div className="mt-8 bg-blue-900/10 border border-blue-500/20 p-4 rounded-xl flex items-start gap-4 text-sm text-blue-200">
                <div className="p-1.5 bg-blue-500/20 rounded-lg shrink-0">
                    <BarChart3 className="w-5 h-5 text-blue-400" />
                </div>
                <p>
                    <strong>Nota:</strong> Estas estadísticas se calculan en base a interactividad real y excluyen automáticamente las visitas o acciones que realices tú mientras tengas la sesión iniciada, para garantizar datos precisos de tus clientes.
                </p>
            </div>
        </div>
    );
}
