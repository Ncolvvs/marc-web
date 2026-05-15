import type { CreateProposalInput, Proposal } from "./proposals.types";

const STORAGE_KEY = "marc_proposals";

function createToken() {
  return crypto.randomUUID().replaceAll("-", "").slice(0, 16);
}

function getStoredProposals(): Proposal[] {
  if (typeof window === "undefined") return [];

  const raw = window.localStorage.getItem(STORAGE_KEY);

  if (!raw) return [];

  try {
    return JSON.parse(raw) as Proposal[];
  } catch {
    return [];
  }
}

function saveStoredProposals(proposals: Proposal[]) {
  if (typeof window === "undefined") return;

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(proposals));
}

export async function getProposalByProject(
  projectId: string
): Promise<Proposal | null> {
  const proposals = getStoredProposals();
  const proposal = proposals.find((item) => item.projectId === projectId);

  return Promise.resolve(proposal ?? null);
}

export async function createProposal(
  input: CreateProposalInput
): Promise<Proposal> {
  const proposals = getStoredProposals();
  const publicToken = createToken();

  const proposal: Proposal = {
    id: crypto.randomUUID(),
    projectId: input.projectId,
    publicToken,
    status: "draft",
    title: input.title,
    clientName: input.clientName,
    description: input.description,
    estimatedTotal: input.estimatedTotal,
    pdfUrl: "#",
    publicUrl: `/propuesta/${publicToken}`,
    createdAt: new Date().toISOString(),
  };

  const nextProposals = [
    proposal,
    ...proposals.filter((item) => item.projectId !== input.projectId),
  ];

  saveStoredProposals(nextProposals);

  return Promise.resolve(proposal);
}

export async function markProposalAsSent(
  projectId: string
): Promise<Proposal | null> {
  const proposals = getStoredProposals();
  const proposal = proposals.find((item) => item.projectId === projectId);

  if (!proposal) return Promise.resolve(null);

  const updatedProposal: Proposal = {
    ...proposal,
    status: "sent",
    sentAt: new Date().toISOString(),
  };

  saveStoredProposals(
    proposals.map((item) =>
      item.projectId === projectId ? updatedProposal : item
    )
  );

  return Promise.resolve(updatedProposal);
}

export async function getProposalByToken(
  token: string
): Promise<Proposal | null> {
  const proposals = getStoredProposals();
  const proposal = proposals.find((item) => item.publicToken === token);

  if (!proposal) return Promise.resolve(null);

  const updatedProposal: Proposal = {
    ...proposal,
    status:
      proposal.status === "approved" || proposal.status === "rejected"
        ? proposal.status
        : "viewed",
    viewedAt: proposal.viewedAt ?? new Date().toISOString(),
  };

  saveStoredProposals(
    proposals.map((item) =>
      item.publicToken === token ? updatedProposal : item
    )
  );

  return Promise.resolve(updatedProposal);
}

export async function approveProposal(token: string): Promise<Proposal | null> {
  const proposals = getStoredProposals();
  const proposal = proposals.find((item) => item.publicToken === token);

  if (!proposal) return Promise.resolve(null);

  const updatedProposal: Proposal = {
    ...proposal,
    status: "approved",
    approvedAt: new Date().toISOString(),
  };

  saveStoredProposals(
    proposals.map((item) =>
      item.publicToken === token ? updatedProposal : item
    )
  );

  return Promise.resolve(updatedProposal);
}

export async function rejectProposal(token: string): Promise<Proposal | null> {
  const proposals = getStoredProposals();
  const proposal = proposals.find((item) => item.publicToken === token);

  if (!proposal) return Promise.resolve(null);

  const updatedProposal: Proposal = {
    ...proposal,
    status: "rejected",
  };

  saveStoredProposals(
    proposals.map((item) =>
      item.publicToken === token ? updatedProposal : item
    )
  );

  return Promise.resolve(updatedProposal);
}