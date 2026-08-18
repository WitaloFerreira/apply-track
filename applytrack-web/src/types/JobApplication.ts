import { ApplicationStatus } from "./ApplicationStatus";

export interface JobApplication {
  id: number;
  companyName: string;
  jobTitle: string;
  jobURL?: string;
  status: ApplicationStatus;
  applyDate: string;
  createdAt: string;
  daysAgo: number;
  hasFollowUp: boolean;
}