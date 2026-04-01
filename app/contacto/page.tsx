import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { ContactForm } from '@/components/properties/ContactForm';
import { Mail, MapPin, Phone } from 'lucide-react';

// NOTE: Since ContactForm currently needs a propertyId, we might need a GeneralContactForm.
// For now, I'll display contact info and maybe a placeholder form or generic usage if possible,
// but the easiest acceptable quick fix is to replicate a simple form or reuse the existing with a dummy property ID if backend allows,
// or better: just contact information and explicit mailto/wa links prominently.
// However, the user asked for "ir a completar el formulario", implying a form.
// I will create a specific form UI here that just mails to the generic contact email using the existing action if possible OR just display contact details.
// Given strict TS checks for propertyId, using ContactForm as-is is tricky without a real property.
// I'll create a simple client component tailored for this page inside the file for simplicity or just a nice contact layout.

export default function ContactPage() {
    return (
        <main className="min-h-screen flex flex-col bg-background transition-colors duration-300">
            <Navbar />

            <section className="pt-32 pb-20 container mx-auto px-4">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6 transition-colors">Contáctanos</h1>
                    <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto transition-colors">
                        Estamos aquí para resolver tus dudas y ayudarte a encontrar lo que buscas.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto items-start">

                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-3xl shadow-sm dark:shadow-none transition-colors">
                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 transition-colors">Información de Contacto</h3>

                            <ul className="space-y-6">
                                <li className="flex items-start gap-4">
                                    <div className="h-10 w-10 bg-blue-50 dark:bg-blue-500/10 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors">
                                        <MapPin className="h-5 w-5 text-blue-600 dark:text-blue-500" />
                                    </div>
                                    <div>
                                        <h4 className="text-slate-900 dark:text-white font-medium mb-1 transition-colors">Dirección</h4>
                                        <a
                                            href="https://www.google.com/maps/dir/?api=1&destination=Mackena%20825%2C%20Osorno"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-slate-400 hover:text-blue-400 transition-colors hover:underline"
                                        >
                                            Mackena 825, Osorno
                                        </a>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="h-10 w-10 bg-emerald-50 dark:bg-emerald-500/10 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors">
                                        <Phone className="h-5 w-5 text-emerald-600 dark:text-emerald-500" />
                                    </div>
                                    <div>
                                        <h4 className="text-slate-900 dark:text-white font-medium mb-1 transition-colors">Teléfono</h4>
                                        <p className="text-slate-600 dark:text-slate-400 transition-colors">+56 9 7737 2315</p>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="h-10 w-10 bg-purple-50 dark:bg-purple-500/10 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors">
                                        <Mail className="h-5 w-5 text-purple-600 dark:text-purple-500" />
                                    </div>
                                    <div>
                                        <h4 className="text-slate-900 dark:text-white font-medium mb-1 transition-colors">Email</h4>
                                        <p className="text-slate-600 dark:text-slate-400 transition-colors">nicolas.fdz2001@gmail.com</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Placeholder for Form - reusing ContactForm with a generic context if needed, 
                        but for now, to ensure it works without errors, I will just provide a direct mail/whatsapp action or a simple form 
                        that I define right here or a robust 'Under Construction' form logic.
                        Actually, re-using ContactForm with a dummy ID is risky for data integrity (foreign key constraints).
                        Let's just duplicate the form logic locally for this page but send to the same email.
                    */}
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-3xl shadow-sm dark:shadow-none transition-colors">
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 transition-colors">Envíanos un mensaje</h3>
                        <p className="text-slate-600 dark:text-slate-400 mb-6 transition-colors">Te responderemos a la brevedad posible.</p>

                        <form className="space-y-4" action="mailto:nicolas.fdz2001@gmail.com" method="post" encType="text/plain">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Nombre</label>
                                <input type="text" name="name" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none transition-colors" required />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Email</label>
                                <input type="email" name="email" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none transition-colors" required />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Mensaje</label>
                                <textarea name="message" rows={4} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none transition-colors" required></textarea>
                            </div>
                            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl transition-colors">
                                Enviar Mensaje
                            </button>
                        </form>
                    </div>

                </div>
            </section>

            <Footer />
        </main>
    );
}
