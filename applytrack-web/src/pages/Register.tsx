import { useState } from "react";
import { Link } from "react-router-dom";
import AuthHeader from "../components/AuthHeader";
import Input from "../components/Input";
import PasswordInput from "../components/PasswordInput";
import AuthButton from "../components/AuthButton";
import { AuthService } from "../services/authService";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleRegister = async (e: React.SubmitEvent) => {
    e.preventDefault();
    if (password != confirmPassword) {
      alert("As senhas precisam ser iguais");
      return;
    }
    setIsLoading(true);

    try {
      const data = await AuthService.register(username, email, password);

      console.log("Sucess, Reponse:", data);

      alert("Cadastro efetuado com sucesso");
      navigate("/login");
    } catch (error) {
      console.error("Error during register", error);
      alert("Erro ao se cadastrar, verifique as credenciais");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <main className="min-h-screen flex flex-col items-center justify-start md:justify-center py-10 px-4 bg-background">
        <AuthHeader />
        <div className="max-w-sm w-full bg-container border border-white/5 roundend-md p-8 shadow-2xl">
          <div>
            <div className="flex flex-col gap-2 mb-5">
              <div className="flex items-center gap-3">
                <div className="w-1 h-4 bg-[#60a5fa]"></div>
                <h4 className="text-white font-semibold tracking-widest">
                  CRIAR CONTA
                </h4>
              </div>
              <p className="text-secondary text-sm">
                Comece a organizar sua busca agora
              </p>
            </div>

            <form className="space-y-5" onSubmit={handleRegister}>
              <div>
                <Input
                  label="NOME"
                  type="text"
                  placeholder="Seu nome"
                  value={username}
                  onChange={setUsername}
                  focusClasses="focus:ring-1 focus:ring-[#60a5fa] focus:border-[#60a5fa]"
                />
              </div>

              <div>
                <Input
                  label="E-MAIL"
                  type="email"
                  placeholder="seuemail@gmail.com"
                  value={email}
                  onChange={setEmail}
                  focusClasses="focus:ring-1 focus:ring-[#60a5fa] focus:border-[#60a5fa]"
                />
              </div>

              <div>
                <PasswordInput
                  label="SENHA"
                  placeholder="Mín. 6 caracteres"
                  value={password}
                  onChange={setPassword}
                  focusClasses="focus:ring-1 focus:ring-[#60a5fa] focus:border-[#60a5fa]"
                />
              </div>

              <div>
                <PasswordInput
                  label="CONFIRMAR SENHA"
                  placeholder="Repita a senha"
                  value={confirmPassword}
                  onChange={setConfirmPassword}
                  focusClasses="focus:ring-1 focus:ring-[#60a5fa] focus:border-[#60a5fa]"
                />
              </div>

              <AuthButton
                children={isLoading ? "CARREGANDO" : "CRIAR CONTA"}
                bgColor="bg-[#60a5fa]"
                bgHover="hover:bg-[#2577fa]"
                hasIcon={true}
              />
            </form>
          </div>
          <div className="mt-8 text-center">
            <span className="text-neutral-500 text-sm">Já tem conta? </span>
            <Link
              to="/login"
              className="text-[#60a5fa] text-sm font-semibold hover:underline"
            >
              Entrar
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
