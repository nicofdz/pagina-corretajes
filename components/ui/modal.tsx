import * as React from "react"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
  footer?: React.ReactNode;
}

export function Modal({ isOpen, onClose, title, children, className, contentClassName, footer }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in">
      <div className={cn("bg-slate-900/60 backdrop-blur-2xl border border-white/10 w-full max-w-2xl max-h-[95vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200", className)}>
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-white/10 bg-white/5 sticky top-0 z-10 shrink-0">
          <div className="flex-1">
            {title}
          </div>
          <button onClick={onClose} className="p-2 ml-4 hover:bg-white/10 rounded-full text-slate-400 hover:text-white transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className={cn("overflow-y-auto flex-1 custom-scrollbar text-slate-200", contentClassName)}>
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div className="p-4 border-t border-white/10 bg-white/5 flex justify-end gap-2 shrink-0">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
