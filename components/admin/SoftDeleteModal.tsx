'use client';

import { Archive, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SoftDeleteModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => Promise<void>;
    loading: boolean;
}

export default function SoftDeleteModal({ isOpen, onClose, onConfirm, loading }: SoftDeleteModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 animate-in fade-in">
            <div className="bg-slate-900 border border-slate-700 w-full max-w-md rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">

                <div className="p-6 flex flex-col items-center text-center">
                    <div className="h-12 w-12 rounded-full bg-amber-500/10 flex items-center justify-center mb-4">
                        <Archive className="h-6 w-6 text-amber-500" />
                    </div>
                    <h2 className="text-xl font-bold text-white mb-2">¿Mover a Papelera?</h2>
                    <p className="text-slate-400 text-sm mb-6">
                        La propiedad dejará de ser visible públicamente, pero podrás restaurarla más tarde desde la pestaña "Papelera".
                    </p>

                    <div className="flex gap-3 w-full">
                        <Button
                            variant="outline"
                            onClick={onClose}
                            disabled={loading}
                            className="flex-1 border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white"
                        >
                            Cancelar
                        </Button>
                        <Button
                            onClick={onConfirm}
                            disabled={loading}
                            className="flex-1 bg-amber-600 hover:bg-amber-700 text-white"
                        >
                            {loading ? 'Moviendo...' : 'Sí, Mover'}
                        </Button>
                    </div>
                </div>

            </div>
        </div>
    );
}
