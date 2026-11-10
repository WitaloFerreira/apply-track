import DashboardHeader from "../components/DashboardHeader";
import Column from "../components/Column";
import { useEffect, useState } from "react";
import ApplicationModal from "../components/ApplicationModal";
import type { JobApplication } from "../types/JobApplication";
import { ApplicationService } from "../services/applicationService";
import StatusConfirmModal from "../components/StatusConfirmModal";
import EditApplicationModal from "../components/EditApplicationModal";
import HistoryModal from "../components/HistoryModal";
import { DragDropProvider, type DragEndEvent } from "@dnd-kit/react";
import { PointerSensor, PointerActivationConstraints } from "@dnd-kit/dom";
import type { ApplicationStatus } from "../types/ApplicationStatus";

function groupByStatus(applications: JobApplication[]) {
  return {
    APPLIED: applications.filter((app) => app.status === "APPLIED"),
    INTERVIEW: applications.filter((app) => app.status === "INTERVIEW"),
    TECHNICAL_TEST: applications.filter(
      (app) => app.status === "TECHNICAL_TEST"
    ),
    OFFER: applications.filter((app) => app.status === "OFFER"),
    REJECTED: applications.filter((app) => app.status === "REJECTED"),
  };
}

export default function Dashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingApplication, setEditingApplication] =
    useState<JobApplication | null>(null);
  const [historyApplication, setHistoryApplication] =
    useState<JobApplication | null>(null);

  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    type: "advance" | "reject" | null;
    applicationId: number | null;
  }>({ isOpen: false, type: null, applicationId: null });

  const loadApplications = async () => {
    setIsLoading(true);
    try {
      const data = await ApplicationService.getAll();
      setApplications(data);
    } catch (error) {
      console.error("Erro ao carregar as vagas", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line
    loadApplications();
  }, []);

  const grouped = groupByStatus(applications);

  const handleDelete = async (id: number) => {
    try {
      await ApplicationService.delete(id);
      loadApplications();
    } catch (error) {
      console.error("Erro ao tentar excluir", error);
    }
  };

  const handleAdvance = (id: number) => {
    setConfirmModal({ isOpen: true, type: "advance", applicationId: id });
  };

  const handleReject = (id: number) => {
    setConfirmModal({ isOpen: true, type: "reject", applicationId: id });
  };

  const handleEdit = (application: JobApplication) => {
    setEditingApplication(application);
  };

  const handleOpenHistory = (application: JobApplication) => {
    setHistoryApplication(application);
  };

  const handleConfirm = async (notes: string) => {
    if (confirmModal.applicationId !== null) {
      try {
        if (confirmModal.type === "advance") {
          await ApplicationService.advanceStatus(
            confirmModal.applicationId,
            notes
          );
        } else {
          await ApplicationService.reject(confirmModal.applicationId, notes);
        }
        loadApplications();
      } catch (error) {
        console.error("Erro ao atualizar o status", error);
      } finally {
        setConfirmModal({ isOpen: false, type: null, applicationId: null });
      }
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    if (!event.canceled) {
      const applicationId = Number(event.operation.source?.id);
      const newStatus = event.operation.target?.id as ApplicationStatus;

      if (applicationId && newStatus) {
        const currentApp = applications.find((app) => app.id === applicationId);

        if (currentApp && currentApp.status !== newStatus) {
          ApplicationService.updateStatus(applicationId, newStatus).then(() =>
            loadApplications()
          );
        }
      }
    }
  };

  if (isLoading) return <div>Carregando...</div>;

  return (
    <>
      <div className="min-w-screen bg-[#0c0c0e] flex flex-col font-mono">
        <DashboardHeader
          onOpenModal={() => {
            setIsModalOpen(true);
          }}
        />

        {isModalOpen && (
          <ApplicationModal
            onSucess={loadApplications}
            onCloseModal={() => {
              setIsModalOpen(false);
            }}
          />
        )}

        {editingApplication && (
          <EditApplicationModal
            application={editingApplication}
            onCloseModal={() => setEditingApplication(null)}
            onSucess={loadApplications}
          />
        )}

        <StatusConfirmModal
          isOpen={confirmModal.isOpen}
          title={
            confirmModal.type === "advance"
              ? "Avançar candidatura?"
              : "Rejeitar candidatura?"
          }
          confirmLabel={
            confirmModal.type === "advance" ? "AVANÇAR →" : "REJEITAR"
          }
          confirmColor={
            confirmModal.type === "reject"
              ? "text-red-400 border-red-900/40 hover:bg-red-500/10"
              : undefined
          }
          onConfirm={handleConfirm}
          onCancel={() =>
            setConfirmModal({ isOpen: false, type: null, applicationId: null })
          }
        />

        {historyApplication && (
          <HistoryModal
            application={historyApplication}
            onCloseModal={() => setHistoryApplication(null)}
          />
        )}

        <main className="flex-1 overflow-x-auto px-4 py-6">
          <div className="flex gap-6 h-full min-w-300">
            <DragDropProvider
              sensors={(defaults) => [
                ...defaults.filter((sensor) => sensor !== PointerSensor),
                PointerSensor.configure({
                  activationConstraints: [
                    // Drag starts after the pointer moves 8px
                    new PointerActivationConstraints.Distance({ value: 8 }),
                  ],
                }),
              ]}
              onDragEnd={handleDragEnd}
            >
              <Column
                tag="CAND"
                title="Candidatou"
                count={grouped.APPLIED.length}
                colorTag="text-[#94a3b8]"
                colorTitle="text-secondary"
                border="border-secondary"
                square="bg-[#94a3b8]"
                applications={grouped.APPLIED}
                onDelete={handleDelete}
                onAdvance={handleAdvance}
                onReject={handleReject}
                onEdit={handleEdit}
                onOpenHistory={handleOpenHistory}
              ></Column>

              <Column
                tag="ENTV"
                title="Entrevista"
                count={grouped.INTERVIEW.length}
                colorTag="text-[#60a5fa]"
                colorTitle="text-[#347bd1]"
                border="border-blue-900/50"
                square="bg-[#60a5fa]"
                applications={grouped.INTERVIEW}
                onDelete={handleDelete}
                onAdvance={handleAdvance}
                onReject={handleReject}
                onEdit={handleEdit}
                onOpenHistory={handleOpenHistory}
              ></Column>

              <Column
                tag="TECH"
                title="Teste Técnico"
                count={grouped.TECHNICAL_TEST.length}
                colorTag="text-[#aa5afa]"
                colorTitle="text-[#7235b0]"
                border="border-[#aa5afa]"
                square="bg-[#aa5afa]"
                applications={grouped.TECHNICAL_TEST}
                onDelete={handleDelete}
                onAdvance={handleAdvance}
                onReject={handleReject}
                onEdit={handleEdit}
                onOpenHistory={handleOpenHistory}
              ></Column>

              <Column
                tag="OFRT"
                title="Oferta"
                count={grouped.OFFER.length}
                colorTag="text-[#29f725]"
                colorTitle="text-[#3bad39]"
                border="border-[#29f725]"
                square="bg-[#29f725]"
                applications={grouped.OFFER}
                onDelete={handleDelete}
                onAdvance={handleAdvance}
                onReject={handleReject}
                onEdit={handleEdit}
                onOpenHistory={handleOpenHistory}
              ></Column>

              <Column
                tag="RJCT"
                title="Rejeitado"
                count={grouped.REJECTED.length}
                colorTag="text-red-500/80"
                colorTitle="text-[#a11b1b]"
                border="border-red-500/80"
                square="bg-red-500/80"
                applications={grouped.REJECTED}
                onDelete={handleDelete}
                onAdvance={handleAdvance}
                onReject={handleReject}
                onEdit={handleEdit}
                onOpenHistory={handleOpenHistory}
              ></Column>
            </DragDropProvider>
            <div className="w-1 shrink-0" aria-hidden="true" />
          </div>
        </main>
      </div>
    </>
  );
}
