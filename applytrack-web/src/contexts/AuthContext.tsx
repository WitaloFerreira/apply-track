import { createContext, useState, type ReactNode, useContext, useEffect } from "react"
import { AuthService } from "../services/authService";

// define o que o contexto vai guardar

interface User {
    id: number;
    username: string;
    email: string;
}

interface AuthContextData {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean  // enquanto faz a verificação
    loginState: (user: User) => void;
    logoutState: () => void;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

// cria o provedor que vai abraçar a aplicação
export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // quando o app carregar verifica se o cookie ainda é valido (resolve o problema de refresh da pagina)
    useEffect(() => {
        const checkAuth = async () => {
            try {
                const userData = await AuthService.me(); 
                setUser(userData)   
            } catch {
                setUser(null);
            } finally {
                setIsLoading(false);
            }
        };

        checkAuth();
    }, []);

    const loginState = (userData: User) => setUser(userData);
    const logoutState = () => setUser(null);

    return(
        <AuthContext.Provider value = {{
            user,
            isAuthenticated: user !== null,
            isLoading,
            loginState,
            logoutState
        }}>
            {children}
        </AuthContext.Provider>
    );
}

// hook customizado para facilitar o uso
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);