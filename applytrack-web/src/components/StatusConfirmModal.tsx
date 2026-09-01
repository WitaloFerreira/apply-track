import { useState } from "react";
import { X } from "lucide-react";

interface StatusConfirmModalProps {
  isOpen: boolean;
  title: string;
  confirmLabel: string;
  confirmColor?: string;
  onConfirm: (notes: string) => void;
  onCancel: () => void;
}

export default function StatusConfirmModal({
  isOpen,
  title,
  confirmLabel,
  confirmColor = "text-neon border-neon hover:bg-neon/10",
  onConfirm,
  onCancel,
}: StatusConfirmModalProps) {
  const [notes, setNotes] = useState("");

  if (!isOpen) return null;

  const handleConfirm = () => {
    onConfirm(notes);
    setNotes(""); // limpa após confirmar
  };

  const handleCancel = () => {
    setNotes(""); // limpa ao cancelar
    onCancel();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="max-w-sm w-full bg-container border border-white/5 rounded-sm p-6 shadow-2xl">
        {/* Header */}
        <div className="flex justify-between items-center mb-5">
          <div className="flex items-center gap-3">
            <div className="w-1 h-4 bg-neon"></div>
            <h4 className="text-white font-semibold tracking-widest text-sm uppercase">
              {title}
            </h4>
          </div>
          <button
            onClick={handleCancel}
            className="text-zinc-500 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Textarea de notas */}
        <div className="mb-5">
          <label className="block text-xs text-zinc-500 font-semibold mb-2 tracking-wide uppercase">
            Nota (opcional)
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Adicione uma observação..."
            rows={3}
            className="w-full px-4 py-3 bg-[#16161c] border border-white/10 text-white focus:ring-1 focus:ring-neon focus:border-neon outline-none transition-all placeholder-zinc-600 font-mono text-sm resize-none"
          />
        </div>

        {/* Botões */}
        <div className="flex flex-col gap-2">
          <button
            onClick={handleConfirm}
            className={`w-full py-2.5 border text-xs font-bold tracking-widest transition-colors uppercase ${confirmColor}`}
          >
            {confirmLabel}
          </button>
          <button
            onClick={handleCancel}
            className="w-full py-2.5 border border-white/10 text-zinc-500 hover:text-white text-xs font-bold tracking-widest transition-colors uppercase"
          >
            CANCELAR
          </button>
        </div>
      </div>
    </div>
  );
}
