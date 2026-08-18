import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthHeader from "../components/AuthHeader";
import Input from "../components/Input";
import PasswordInput from "../components/PasswordInput";
import AuthButton from "../components/AuthButton";
import { AuthService } from "../services/authService";
import { useAuth } from "../contexts/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  const { loginState } = useAuth();

  const navigate = useNavigate()

  const handleLogin = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true)

    try {
      await AuthService.login(email, password);
      
      const user = await AuthService.me();

      loginState(user);

      navigate("/dashboard")

    } catch (error) {
      console.error('Error logging in', error);
      alert('Falha ao fazer o login, verifique seu email e senha')
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <main className="min-h-screen bg-grid flex flex-col items-center justify-center p-4">
        <AuthHeader />

        <div className="max-w-sm w-full bg-container border border-white/5 roundend-md p-8 shadow-2xl">
          <div>
            <div className="flex flex-col gap-2 mb-5">
              <div className="flex items-center gap-3">
                <div className="w-1 h-4 bg-neon"></div>
                <h4 className="text-white font-semibold tracking-widest">
                  ENTRAR
                </h4>
              </div>
              <p className="text-secondary text-sm">
                Acesse sua conta para continuar
              </p>
            </div>
          </div>

          <form className="space-y-5" onSubmit={handleLogin}>
            <div>
              <Input
                label="E-MAIL"
                type="email"
                placeholder="seuemail@gmail.com"
                value={email}
                onChange={setEmail}
              />
            </div>

            <div>
              <PasswordInput
                label="SENHA"
                placeholder="*******"
                value={password}
                onChange={setPassword}
              />
            </div>

            <AuthButton children={isLoading ? "CARREGANDO..." : "ENTRAR"} hasIcon={true}/>
          </form>
          <div className="mt-8 text-center">
            <span className="text-neutral-500 text-sm">Não tem conta? </span>
            <Link
              to="/register"
              className="text-neon text-sm font-semibold hover:underline"
            >
              Criar conta
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
