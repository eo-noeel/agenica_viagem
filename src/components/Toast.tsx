import { CheckCircle2, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onDismiss: () => void;
}

export function Toast({ message, onDismiss }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-5 z-40 max-w-sm bg-[#0B2545] text-white px-4 py-3 rounded-xl shadow-xl border border-sky-400/30 flex items-center gap-3 animate-fade-slide"
    >
      <CheckCircle2 className="w-4 h-4 text-sky-300 shrink-0" aria-hidden="true" />
      <span className="text-xs sm:text-sm font-medium leading-snug">{message}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Fechar aviso"
        className="ml-auto p-1 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
      >
        <X className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
}
