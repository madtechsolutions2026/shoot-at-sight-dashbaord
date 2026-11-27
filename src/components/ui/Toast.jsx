import React from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';

export default function Toast({ toast, onDismiss }) {
  if (!toast) return null;
  return (
    <div className="no-print fixed bottom-6 right-6 z-50 flex items-center space-x-3 bg-charcoal text-ivory px-4 py-3 rounded-lg shadow-xl border border-gold/40 max-w-sm">
      {toast.type === 'info' ? (
        <Info className="w-4 h-4 text-gold shrink-0" />
      ) : (
        <CheckCircle2 className="w-4 h-4 text-sage shrink-0" />
      )}
      <span className="text-[13px] font-medium">{toast.message}</span>
      <button onClick={onDismiss} className="text-warm-grey hover:text-white ml-2">
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
