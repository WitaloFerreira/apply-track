import { useState } from "react";
import type { JobApplication } from "../types/JobApplication";
import { ApplicationService } from "../services/applicationService";
import Input from "./Input";
import AuthButton from "./AuthButton";
import DateInput from "./DateInput";

interface EditModalProps {
  onCloseModal: () => void;
  onSucess: () => void;
  application: JobApplication;
}

export default function EditApplicationModal({
  onCloseModal,
  onSucess,
  application,
}: EditModalProps) {
  const [companyName, setCompanyName] = useState(application.companyName);
  const [jobTitle, setJobTitle] = useState(application.jobTitle);
  const [jobUrl, setJobUrl] = useState(application.jobURL ?? "");
  const [applyDate, setApplyDate] = useState(application.applyDate);

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log({ companyName, jobTitle, jobUrl, applyDate }); // ← aqui

    try {
      await ApplicationService.edit(
        application.id,
        companyName,
        jobTitle,
        jobUrl,
        applyDate
      );
      onSucess();
      onCloseModal();
    } catch (error) {
      console.error("Erro ao editar candidatura", error);
      alert("Erro ao editar candidatura");
    }
  };

  return (
    // fundo preto translúcido que ocupa a tela toda
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="max-w-sm w-full bg-container border border-white/5 roundend-md p-8 shadow-2xl">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-1 h-4 bg-neon"></div>
            <h4 className="text-white font-semibold tracking-widest">
              NOVA CANDIDATURA
            </h4>
          </div>
          <div>
            <button
              className="hover:cursor-pointer hover:text-white"
              onClick={onCloseModal}
            >
              X
            </button>
          </div>
        </div>

        <form className="space-y-5 p-4" onSubmit={handleSubmit}>
          <div>
            <Input
              label="Empresa"
              type="text"
              placeholder="Nome da Empresa"
              value={companyName}
              onChange={setCompanyName}
            />
          </div>

          <div>
            <Input
              label="Vaga"
              type="text"
              placeholder="Nome da Vaga"
              value={jobTitle}
              onChange={setJobTitle}
            />
          </div>

          <div>
            <Input
              label="Link da vaga"
              type="text"
              placeholder="https:// ..."
              value={jobUrl}
              onChange={setJobUrl}
              required={false}
            />
          </div>

          <div className="pb-4">
            <DateInput
              label="Data da Candidatura"
              value={applyDate}
              onChange={setApplyDate}
            />
          </div>

          <AuthButton children={"Confirmar"} />
        </form>
      </div>
    </div>
  );
}
