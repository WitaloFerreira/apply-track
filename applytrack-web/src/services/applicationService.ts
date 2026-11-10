import { api } from "./api";
import { type JobApplication } from "../types/JobApplication";
import type { ApplicationStatus } from "../types/ApplicationStatus";
import type { StatusHistory } from "../types/StatusHistory";

export const ApplicationService = {
    create: async (companyName: string, jobTitle: string, jobURL: string, applyDate: string) => {
        const response = await api.post<JobApplication>("/applications", { companyName, jobTitle, jobURL, applyDate });
        return response.data;
    },

    getAll: async () => {
        const response = await api.get<JobApplication[]>("/applications");
        return response.data;
    },

    getById: async (id: number) => {
        const response = await api.get<JobApplication>(`/applications/${id}`);
        return response.data;
    },

    updateStatus: async (id: number, status: ApplicationStatus, notes?: string) => {
        const response = await api.patch<JobApplication>(`/applications/${id}/status`, { status, notes });
        return response.data;
    },

    delete: async (id: number) => {
        await api.delete(`/applications/${id}`);
    },

    advanceStatus: async (id: number, notes?: string) => {
        const response = await api.patch<JobApplication>(`/applications/${id}/advance`, { notes: notes || undefined });
        return response.data;
    },

    reject: async (id: number, notes?: string) => {
        const response = await api.patch<JobApplication>(`/applications/${id}/reject`, { notes: notes || undefined });
        return response.data;
    },

    edit: async (id: number, companyName: string, jobTitle: string, jobURL: string, applyDate: string) => {
        const response = await api.patch<JobApplication>(`/applications/${id}`, { companyName, jobTitle, jobURL, applyDate });
        return response.data;
    },

    getHistory: async (id: number) => {
        const response = await api.get<StatusHistory[]>(`/applications/${id}/status`);
        return response.data;
    }
}