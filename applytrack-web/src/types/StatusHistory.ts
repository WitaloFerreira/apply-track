import { ApplicationStatus } from "./ApplicationStatus";

export interface StatusHistory {
  id: number;
  applicationId: number;
  previousStatus: ApplicationStatus;
  nextStatus: ApplicationStatus;
  changedAt: string;
  notes?: string;
}