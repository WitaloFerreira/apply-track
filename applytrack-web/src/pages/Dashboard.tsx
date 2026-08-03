import { AuthService } from "../services/authService";
import { useAuth } from "../contexts/AuthContext";

export default function Dashboard() {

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

  return (
    <>
      <h1>TO DO</h1>
      <p>Bem vindo {user?.username}</p>
      <button onClick={handleLogout}>Sair</button>
    </>
  );
}
