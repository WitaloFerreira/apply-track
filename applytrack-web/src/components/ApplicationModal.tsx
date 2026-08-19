import { useState } from "react";
import { ApplicationService } from "../services/applicationService";
import Input from "./Input";
import AuthButton from "./AuthButton";
import DateInput from "./DateInput";

interface ModalProps {
  onCloseModal: () => void;
  onSucess: () => void;
}

export default function ApplicationModal({ onCloseModal, onSucess }: ModalProps) {
  const [companyName, setCompanyName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [jobUrl, setJobUrl] = useState("");
  const [applyDate, setApplyDate] = useState("");

  

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await ApplicationService.create(companyName, jobTitle, jobUrl, applyDate);
      onSucess();
      onCloseModal();
    } catch (error) {
      console.error("Erro ao criar candidatura", error);
      alert("Erro ao criar candidatura");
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

          <AuthButton children={"Adicionar Candidatura"} />
        </form>
      </div>
    </div>
  );
}
