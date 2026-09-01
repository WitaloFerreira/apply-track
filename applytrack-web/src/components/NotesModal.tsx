import { useState } from "react";
import Input from "./Input";
import AuthButton from "./AuthButton";

interface ModalProps {
  onCloseModal: () => void;
  onConfirm: (notes: string) => void;
}

export default function NotesModal({ onCloseModal, onConfirm }: ModalProps) {
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    onConfirm(notes); // Permite enviar vazio direto pro pai
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="max-w-xs w-full bg-container border border-white/5 rounded-md p-6 shadow-2xl">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-3">
            <div className="w-1 h-4 bg-neon"></div>
            <h4 className="text-white font-semibold tracking-widest">
              NOTAS
            </h4>
          </div>
          <button
            type="button"
            className="text-zinc-500 hover:cursor-pointer hover:text-white"
            onClick={onCloseModal}
          >
            X
          </button>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <Input
            label="Observações (opcional)"
            type="text"
            placeholder="..."
            value={notes}
            onChange={setNotes}
          />

          <AuthButton children="{Confirmar}"/>
        </form>
        
      </div>
    </div>
  );
}