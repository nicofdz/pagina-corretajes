'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { submitContactRequest } from '@/lib/actions/contact';
import { CheckCircle2, Send, Loader2, AlertCircle, Phone, Mail } from 'lucide-react';

interface ContactFormProps {
    propertyId: string;
    propertyTitle: string;
}

export function ContactForm({ propertyId, propertyTitle }: ContactFormProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const whatsappMessage = encodeURIComponent(`Hola, estoy interesado en la propiedad "${propertyTitle}" y me gustaría recibir más información.`);
    const whatsappUrl = `https://wa.me/56977372315?text=${whatsappMessage}`;
    const emailSubject = encodeURIComponent(`Consulta por propiedad: ${propertyTitle}`);
    const emailUrl = `mailto:nicolas.fdz2001@gmail.com?subject=${emailSubject}`;

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setIsLoading(true);
        setError(null);

        const formData = new FormData(event.currentTarget);
        formData.append('propertyId', propertyId);

        const result = await submitContactRequest(formData);

        setIsLoading(false);

        if (result.success) {
            setSuccess(true);
        } else if (result.error) {
            setError(result.error);
        }
    }

    if (success) {
        return (
            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-8 text-center backdrop-blur-sm">
                <div className="flex justify-center mb-4">
                    <div className="h-16 w-16 bg-emerald-500/20 rounded-full flex items-center justify-center">
                        <CheckCircle2 className="h-8 w-8 text-emerald-500" />
                    </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">¡Mensaje Enviado!</h3>
                <p className="text-slate-300">
                    Gracias por tu interés. Un agente se pondrá en contacto contigo a la brevedad.
                </p>
                <Button
                    variant="outline"
                    className="mt-6 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10 hover:text-emerald-300"
                    onClick={() => setSuccess(false)}
                >
                    Enviar otro mensaje
                </Button>
            </div>
        );
    }

    return (
        <div className="bg-white/40 dark:bg-black/40 backdrop-blur-md border border-slate-200 dark:border-white/10 rounded-2xl p-6 md:p-8 shadow-xl transition-colors">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 transition-colors">Contáctanos</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6 transition-colors">Completa el formulario y te responderemos pronto.</p>

            <div className="grid grid-cols-2 gap-3 mb-6">
                <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-600/30 p-3 rounded-xl transition-all font-medium group"
                >
                    <Phone className="h-4 w-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                    WhatsApp
                </a>
                <a
                    href={emailUrl}
                    className="flex items-center justify-center gap-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 border border-blue-600/30 p-3 rounded-xl transition-all font-medium group"
                >
                    <Mail className="h-4 w-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                    Email
                </a>
            </div>

            <div className="relative mb-6">
                <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-slate-200 dark:border-white/10 transition-colors"></span>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-white dark:bg-slate-900 px-2 text-slate-500 transition-colors">O envíanos un mensaje</span>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1 transition-colors">Nombre Completo</label>
                    <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        className="w-full px-4 py-3 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all shadow-sm dark:shadow-none"
                        placeholder="Juan Pérez"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1 transition-colors">Email</label>
                        <input
                            type="email"
                            name="email"
                            id="email"
                            required
                            className="w-full px-4 py-3 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all shadow-sm dark:shadow-none"
                            placeholder="juan@correo.com"
                        />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="phone" className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1 transition-colors">Teléfono</label>
                        <input
                            type="tel"
                            name="phone"
                            id="phone"
                            className="w-full px-4 py-3 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all shadow-sm dark:shadow-none"
                            placeholder="+56 9 1234 5678"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1 transition-colors">Mensaje</label>
                    <textarea
                        name="message"
                        id="message"
                        required
                        rows={4}
                        className="w-full px-4 py-3 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all resize-none shadow-sm dark:shadow-none"
                        placeholder="Hola, estoy interesado en esta propiedad..."
                    />
                </div>

                {error && (
                    <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center gap-2 text-red-400 text-sm">
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        <span>{error}</span>
                    </div>
                )}

                <Button
                    type="submit"
                    className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-medium text-lg rounded-xl shadow-lg shadow-blue-600/20 transition-all"
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Enviando...
                        </>
                    ) : (
                        <>
                            Enviar Mensaje <Send className="ml-2 h-5 w-5" />
                        </>
                    )}
                </Button>
            </form>
        </div>
    );
}
