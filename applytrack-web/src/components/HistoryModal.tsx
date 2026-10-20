import { useEffect, useState } from "react";
import { X } from "lucide-react";
import type { JobApplication } from "../types/JobApplication";
import type { StatusHistory } from "../types/StatusHistory";
import { ApplicationService } from "../services/applicationService";

interface HistoryModalProps {
  application: JobApplication;
  onCloseModal: () => void;
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

const statusLabel: Record<string, string> = {
  APPLIED: "Candidatou",
  INTERVIEW: "Entrevista",
  TECHNICAL_TEST: "Teste Técnico",
  OFFER: "Oferta",
  REJECTED: "Rejeitado",
  WITHDREW: "Desistiu",
};

export default function HistoryModal({
  application,
  onCloseModal,
}: HistoryModalProps) {
  const [history, setHistory] = useState<StatusHistory[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const data = await ApplicationService.getHistory(application.id);
        setHistory(data);
      } catch (error) {
        console.error("Erro ao carregar histórico", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadHistory();
  }, [application.id]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="max-w-sm w-full bg-container border border-white/5 rounded-sm p-6 shadow-2xl">

        {/* Header */}
        <div className="flex justify-between items-center mb-5">
          <div className="flex items-center gap-3">
            <div className="w-1 h-4 bg-neon"></div>
            <div>
              <h4 className="text-white font-semibold tracking-widest text-sm uppercase">
                {application.companyName}
              </h4>
              <p className="text-zinc-500 text-xs">{application.jobTitle}</p>
            </div>
          </div>
          <button
            onClick={onCloseModal}
            className="text-zinc-500 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Timeline */}
        {isLoading ? (
          <p className="text-zinc-500 text-sm text-center py-4">Carregando...</p>
        ) : history.length === 0 ? (
          <p className="text-zinc-500 text-sm text-center py-4">
            Nenhuma mudança de status registrada.
          </p>
        ) : (
          <div className="flex flex-col gap-4 max-h-80 overflow-y-auto custom-scrollbar">
            {history.map((entry) => (
              <div
                key={entry.id}
                className="flex flex-col gap-1 border-l-2 border-white/10 pl-4"
              >
                {/* Status anterior → próximo */}
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <span className="text-zinc-500">
                    {statusLabel[entry.previousStatus] ?? entry.previousStatus}
                  </span>
                  <span className="text-zinc-600">&#8594;</span>
                  <span className="text-white">
                    {statusLabel[entry.nextStatus] ?? entry.nextStatus}
                  </span>
                </div>

                {/* Data */}
                <span className="text-zinc-600 text-xs">
                  {formatDate(entry.changedAt)}
                </span>

                {/* Nota */}
                {entry.notes && (
                  <p className="text-zinc-400 text-xs leading-relaxed mt-1">
                    {entry.notes}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}