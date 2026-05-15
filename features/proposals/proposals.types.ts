export type ProposalStatus = "draft" | "sent" | "viewed" | "approved" | "rejected";

export type Proposal = {
  id: string;
  projectId: string;
  publicToken: string;
  status: ProposalStatus;
  pdfUrl?: string;
  publicUrl: string;
  title: string;
  clientName: string;
  description?: string;
  estimatedTotal: number;
  createdAt: string;
  sentAt?: string;
  viewedAt?: string;
  approvedAt?: string;
};

export type CreateProposalInput = {
  projectId: string;
  title: string;
  clientName: string;
  description?: string;
  estimatedTotal: number;
};