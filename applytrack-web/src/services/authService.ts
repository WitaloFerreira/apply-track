import {api} from "./api";

export const AuthService = {
    login: async (email: string, password: string) => {
        const response = await api.post("/auth/login", { email, password });
        return response.data;
    },

    register: async (username: string, email: string, password: string) => {
        const response = await api.post("/auth/register", { username, email, password });
        return response.data;
    }
}