export type ProjectStatus =
  | "new"
  | "analysis"
  | "ai_generated"
  | "quoted"
  | "sent"
  | "approved"
  | "rejected";

export type Project = {
  id: string;
  clientId: string;
  clientName: string;
  title: string;
  description?: string;
  propertyType: string;
  style?: string;
  status: ProjectStatus;
  estimatedBudget?: number;
  createdAt: string;
};

export type CreateProjectInput = {
  clientId: string;
  title: string;
  description?: string;
  propertyType: string;
  style?: string;
  estimatedBudget?: number;
};