import { AlertTriangle, X } from 'lucide-react';

interface ConfirmDialogProps {
  title: string;
  message: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({
  title,
  message,
  confirmLabel = 'Confirm',
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-sm bg-surface border border-border rounded-xl shadow-2xl overflow-hidden animate-scale-in">
        <div className="flex items-start justify-between p-5 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-error/10 flex items-center justify-center text-error flex-shrink-0">
              <AlertTriangle size={20} />
            </div>
            <h3 className="text-lg font-heading font-bold text-white">
              {title}
            </h3>
          </div>
          <button 
            onClick={onCancel}
            className="text-text-muted hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        
        <div className="p-5">
          <p className="text-text-secondary text-sm leading-relaxed">
            {message}
          </p>
        </div>
        
        <div className="flex items-center justify-end gap-3 p-4 border-t border-border bg-obsidian-light/50">
          <button
            onClick={onCancel}
            className="btn-ghost text-sm px-4 py-2"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-error text-white text-sm font-semibold rounded-lg hover:bg-error/90 transition-colors shadow-lg shadow-error/20"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
