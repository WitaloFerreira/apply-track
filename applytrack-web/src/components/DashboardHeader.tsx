import { AuthService } from "../services/authService";
import { useAuth } from "../contexts/AuthContext";
import { LucideLogOut, LucidePlus } from "lucide-react";
import Button from "./Button";

interface HeaderProps {
  onOpenModal: () => void;
}

export default function DashboardHeader({ onOpenModal }: HeaderProps) {
  const { logoutState, user } = useAuth();

  const handleLogout = async () => {
    try {
      await AuthService.logout();
    } catch (error) {
      console.error("Error during logout", error);
    } finally {
      logoutState();
    }
  };

  return (
    <>
      <header className="flex justify-between items-center w-full gap-3 px-4 md:px-8 py-3">
        <div className="flex items-center gap-3 min-w-0">
          <img
            src="/logo2.png"
            alt="ApplyTrack Logo"
            className="w-12 h-auto shrink-0"
          />
          <h1 className=" text-neon font-semibold">
            APPLYTRACK
          </h1>
          <h1 className="hidden md:block text-secondary">
            / Gerenciador de Candidaturas
          </h1>
        </div>

        <div className="flex items-center gap-3 md:gap-6 min-w-0">
          <span className="hidden text-secondary text-sm truncate max-w-24 md:max-w-none md:inline">
            {user?.username}
          </span>
          <button
            onClick={handleLogout}
            aria-label="Sair"
            className="text-secondary flex items-center gap-2 hover:cursor-pointer hover:text-white"
          >
            <LucideLogOut size={20} />
            <span className="hidden md:inline">Sair</span>
          </button>
          <Button
            icon={<LucidePlus />}
            children="NOVA VAGA"
            onClick={onOpenModal}
          />
        </div>
      </header>
    </>
  );
}
