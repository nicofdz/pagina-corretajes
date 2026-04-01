import Link from 'next/link';
import { Home, Mail, Phone, MapPin, Instagram, Facebook, Linkedin } from 'lucide-react';

export function Footer() {
    return (
        <footer className="bg-slate-950 text-slate-200 border-t border-slate-800">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* Brand */}
                    <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                            <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
                                <Home className="h-5 w-5 text-white" />
                            </div>
                            <span className="text-xl font-bold text-white">Inmobiliaria</span>
                        </div>
                        <p className="text-sm text-slate-400">
                            Encontramos la propiedad de tus sueños. Servicio profesional y personalizado en corretaje de propiedades.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-white">Enlaces</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/propiedades" className="hover:text-primary transition-colors">Propiedades</Link></li>
                            <li><Link href="/nosotros" className="hover:text-primary transition-colors">Nosotros</Link></li>
                            <li><Link href="/contacto" className="hover:text-primary transition-colors">Contacto</Link></li>
                            <li><Link href="/admin/login" className="hover:text-primary transition-colors">Intranet</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-white">Contacto</h3>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-secondary" />
                                <a
                                    href="https://www.google.com/maps/dir/?api=1&destination=Mackena%20825%2C%20Osorno"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-primary transition-colors hover:underline"
                                >
                                    Mackena 825, Osorno
                                </a>
                            </li>
                            <li className="flex items-center gap-2">
                                <Phone className="h-4 w-4 text-secondary" />
                                <span>+56 9 7737 2315</span>
                            </li>
                        </ul>
                    </div>


                </div>

                <div className="mt-12 pt-8 border-t border-slate-800 text-center text-sm text-slate-500">
                    © {new Date().getFullYear()} Inmobiliaria. Todos los derechos reservados.
                </div>
            </div>
        </footer>
    );
}
