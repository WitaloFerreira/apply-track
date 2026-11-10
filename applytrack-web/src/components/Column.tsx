import type { JobApplication } from "../types/JobApplication";
import ApplicationCard from "./ApplicationCard";
import { useDroppable } from "@dnd-kit/react";

interface ColumnProps {
  tag: string;
  title: string;
  count: number;
  colorTag: string;
  colorTitle: string;
  border: string;
  square: string;
  applications: JobApplication[];
  onDelete: (id: number) => void;
  onAdvance: (id: number) => void;
  onReject: (id: number) => void;
  onEdit: (application: JobApplication) => void;
  onOpenHistory: (application: JobApplication) => void;

}

const tagToStatus: Record<string, string> = {
  CAND: "APPLIED",
  ENTV: "INTERVIEW",
  TECH: "TECHNICAL_TEST",
  OFRT: "OFFER",
  RJCT: "REJECTED"
};

export default function Column({
  tag,
  title,
  count,
  colorTag,
  colorTitle,
  border,
  square,
  applications,
  onDelete,
  onAdvance,
  onReject,
  onOpenHistory,
  onEdit
  
}: ColumnProps) {

  const { ref } = useDroppable({ id: tagToStatus[tag] })

  return (
    <div ref={ref} className="flex flex-col flex-1 min-w-64">
      <div
        className={`flex justify-between items-center pb-2 mb-4 border-b ${border}`}
      >
        <div className="flex gap-3 items-center">
          <div className={`${square} h-2 w-2`}></div>
          <h2
            className={`font-semibold text-sm tracking-wider uppercase ${colorTag}`}
          >
            {tag}
          </h2>
          <span className={`text-sm ${colorTitle}`}>{title}</span>
        </div>

        <span className="text-zinc-500 text-sm font-bold">
          {count.toString().padStart(2, "0")} {/* Transforma 1 em 01 */}
        </span>
      </div>

      <div className="flex flex-col gap-4 overflow-y-auto pb-4 custom-scrollbar">
        {applications.map(app => (
          <ApplicationCard
          key={app.id}
          application={app}
          onDelete={onDelete}
          onAdvance={onAdvance}
          onReject={onReject}
          onEdit={onEdit}
          onOpenHistory={onOpenHistory}
          />
        ))}
      </div>
    </div>
  );
}
