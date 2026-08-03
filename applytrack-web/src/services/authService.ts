import {api} from "./api";

export const AuthService = {
    login: async (email: string, password: string) => {
        await api.post("/auth/login", { email, password });
    },

    register: async (username: string, email: string, password: string) => {
        const response = await api.post("/auth/register", { username, email, password });
        return response.data;
    },
    
    me: async () => {
        const response = await api.get("/auth/me");
        return response.data;
    },

    logout: async () => {
        await api.post("/auth/logout");
    }
}