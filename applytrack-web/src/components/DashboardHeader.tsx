import { AuthService } from "../services/authService";
import { useAuth } from "../contexts/AuthContext";
import { LucideLogOut, LucidePlus } from "lucide-react";
import Button from "./Button";

interface HeaderProps {
    onOpenModal: () => void;
  }

export default function DashboardHeader({ onOpenModal }: HeaderProps) {
    
  const {logoutState, user} = useAuth();

  const handleLogout = async () => {
    try {
      await AuthService.logout();
    } catch (error) {
      console.error("Error during logout", error);
    } finally {
      logoutState();
    }
  }

    return <>
        <header className="flex justify-between items-center w-full px-8 py-3">
            <div className="flex flex-row items-center">
                <img src="/logoAT.png" alt="ApplyTrack Logo" className="w-6 h-6 m-4" />
                <h1 className="text-neon font-semibold my-4">APPLYTRACK</h1>
                <h1 className="text-secondary m-4"> / Gerenciador de Candidaturas</h1>
            </div>
            <div className="flex flex-row items-center gap-6">
                <div className="text-secondary">{user?.username}</div>
                <button onClick={handleLogout} className="text-secondary flex mx-4 hover:cursor-pointer gap-2.5" > <LucideLogOut /> Sair </button>
                <Button icon={<LucidePlus/>} children="NOVA VAGA" onClick={onOpenModal}/>
            </div>
        </header>
    </>
}