'use client';

import { Mail, Phone, X, MessageSquare, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

interface ContactModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
    if (!isOpen) return null;

    // TODO: Update with real contact info
    const whatsappUrl = "https://wa.me/56977372315";
    const emailUrl = "mailto:nicolas.fdz2001@gmail.com";



    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return createPortal(
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-slate-900 border border-slate-700 w-full max-w-md rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-300 relative">

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 bg-slate-800 rounded-full text-slate-400 hover:text-white hover:bg-slate-700 transition-colors z-10"
                >
                    <X className="h-5 w-5" />
                </button>

                <div className="p-8 pb-6 text-center">
                    <div className="h-16 w-16 bg-blue-600/20 rounded-2xl flex items-center justify-center mx-auto mb-6 rotate-3">
                        <MessageSquare className="h-8 w-8 text-blue-500" />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-2">Contáctanos</h2>
                    <p className="text-slate-400">
                        Elige la opción que más te acomode para comunicarte con nosotros.
                    </p>
                </div>

                <div className="p-6 pt-0 space-y-4">
                    {/* WhatsApp */}
                    <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl hover:bg-emerald-500/20 transition-all group"
                    >
                        <div className="h-12 w-12 bg-emerald-500/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                            <Phone className="h-6 w-6 text-emerald-400" />
                        </div>
                        <div className="text-left">
                            <h3 className="font-semibold text-white">WhatsApp</h3>
                            <p className="text-sm text-emerald-400/80">Chat directo e inmediato</p>
                        </div>
                    </a>

                    {/* Email */}
                    <a
                        href={emailUrl}
                        className="flex items-center gap-4 p-4 bg-blue-500/10 border border-blue-500/20 rounded-2xl hover:bg-blue-500/20 transition-all group"
                    >
                        <div className="h-12 w-12 bg-blue-500/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                            <Mail className="h-6 w-6 text-blue-400" />
                        </div>
                        <div className="text-left">
                            <h3 className="font-semibold text-white">Correo Electrónico</h3>
                            <p className="text-sm text-blue-400/80">Para consultas detalladas</p>
                        </div>
                    </a>

                    {/* Formulario */}
                    <Link
                        href="/contacto"
                        onClick={onClose}
                        className="flex items-center gap-4 p-4 bg-slate-800/50 border border-slate-700/50 rounded-2xl hover:bg-slate-800 transition-all group"
                    >
                        <div className="h-12 w-12 bg-slate-700/50 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                            <FileText className="h-6 w-6 text-slate-300" />
                        </div>
                        <div className="text-left">
                            <h3 className="font-semibold text-white">Formulario Web</h3>
                            <p className="text-sm text-slate-400">Déjanos un mensaje</p>
                        </div>
                    </Link>
                </div>

                <div className="p-4 text-center bg-slate-950/30">
                    <p className="text-xs text-slate-500">
                        Horario de atención: Lunes a Viernes 9:00 - 18:00 hrs
                    </p>
                </div>

            </div>
        </div>,
        document.body
    );
}
