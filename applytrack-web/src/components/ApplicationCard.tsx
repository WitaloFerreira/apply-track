import { ExternalLink, Clock, AlertTriangle, X, Pencil } from "lucide-react";
import { ApplicationStatus } from "../types/ApplicationStatus";
import type { JobApplication } from "../types/JobApplication";
import { useDraggable, useDragOperation } from "@dnd-kit/react";

interface ApplicationCardProps {
  application: JobApplication;
  onDelete: (id: number) => void;
  onAdvance: (id: number) => void;
  onReject: (id: number) => void;
  onEdit: (application: JobApplication) => void;
  onOpenHistory: (application: JobApplication) => void;
  notes?: string;
}

export default function ApplicationCard({
  application,
  onDelete,
  onAdvance,
  onReject,
  onEdit,
  onOpenHistory,
  notes,
}: ApplicationCardProps) {
  const getStatusConfig = (currentStatus: ApplicationStatus) => {
    switch (currentStatus) {
      case ApplicationStatus.APPLIED:
        return {
          color: "text-[#94a3b8]",
          border: "border-yellow-900/50",
          nextText: "ENTREVISTA",
        };
      case ApplicationStatus.INTERVIEW:
        return {
          color: "text-[#60a5fa]",
          border: "border-blue-900/50",
          nextText: "TESTE TÉCNICO",
        };
      case ApplicationStatus.TECHNICAL_TEST:
        return {
          color: "text-[#aa5afa]",
          border: "border-purple-900/50",
          nextText: "OFERTA",
        };
      case ApplicationStatus.OFFER:
        return {
          color: "text-[#29f725]",
          border: "border-green-900/50",
          nextText: "",
        };
      case ApplicationStatus.REJECTED:
        return {
          color: "text-[#a11b1b]",
          border: "border-red-900/50",
          nextText: "",
        };
      default:
        return {
          color: "text-zinc-500",
          border: "border-zinc-800",
          nextText: "",
        };
    }
  };

  const { color, border, nextText } = getStatusConfig(application.status);
  const { ref } = useDraggable({ id: application.id });
  const { source } = useDragOperation();
  const isDragging = source?.id === application.id;

  return (
    <>
      <div
        ref={ref}
        onClick={() => onOpenHistory(application)}
        className={`group flex flex-col h-auto bg-[#0f0f13] border ${border} rounded-sm transition-colors hover:border-opacity-100 overflow-hidden ${isDragging ? 'opacity-30' : ''}`}
      >
        {application.hasFollowUp && (
          <div className="bg-[#1f1a10] text-yellow-600 text-xs p-2.5 border-b border-yellow-900/50 flex items-center gap-2">
            <AlertTriangle size={14} /> {application.daysAgo}d sem resposta —
            follow-up?
          </div>
        )}

        <div className="p-4 flex flex-col gap-3">
          <div className="flex justify-between items-start">
            <div className="w-full">
              <div className="flex justify-between items-center">
                <h3 className="text-zinc-100 font-bold text-base">
                  {application.companyName}
                </h3>
                <button
                  onClick={(e) => {e.stopPropagation(); onDelete(application.id)}}
                  className="hover:text-red-500/80 hover:cursor-pointer"
                >
                  {" "}
                  <X size={20} />{" "}
                </button>
              </div>

              <p className={`${color} text-sm font-semibold`}>
                {application.jobTitle}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-zinc-500 text-xs">
              <Clock size={12} /> {application.applyDate}{" "}
              <span className="ml-2">{application.daysAgo}d aqui</span>
            </div>
            <div className="flex gap-4 items-center">
              {application.jobURL && (
                <a
                  href={application.jobURL}
                  target="_blank"
                  rel="noreferrer noopener"
                  onClick={(e) => e.stopPropagation()}
                  className="text-zinc-600 hover:text-zinc-400"
                >
                  <ExternalLink size={16} />
                </a>
              )}
              <button
                onClick={(e) =>{e.stopPropagation(); onEdit(application)}}
                className="hover:cursor-pointer"
              >
                <Pencil size={16} />
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-4 mt-2 xl:hidden xl:group-hover:flex">
            {notes && (
              <p className="text-zinc-400 text-sm leading-relaxed line-clamp-3">
                {notes}
              </p>
            )}

            {/* Só mostra o botão se tiver uma próxima etapa */}
            {nextText && (
              <button
                onClick={(e) => {e.stopPropagation(); onAdvance(application.id)}}
                className={`w-full py-2 border ${border} ${color} text-xs font-bold tracking-widest rounded-sm hover:bg-white/5 transition-colors uppercase`}
              >
                {nextText} &gt;
              </button>
            )}

            {application.status !== ApplicationStatus.REJECTED && (
              <button
                onClick={(e) => {e.stopPropagation(); onReject(application.id)}}
                className="w-full py-2 border border-red-900/40 text-red-500/80 hover:text-red-500 text-xs font-bold tracking-widest rounded-sm hover:bg-red-500/10 transition-colors uppercase"
              >
                REJEITAR
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
