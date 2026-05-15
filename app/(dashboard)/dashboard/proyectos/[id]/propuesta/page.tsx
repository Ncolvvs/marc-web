"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { ProjectTabs } from "@/components/projects/project-tabs";
import { ProposalActions } from "@/components/proposals/proposal-actions";
import { ProposalPreview } from "@/components/proposals/proposal-preview";
import {
  createProposal,
  getProposalByProject,
  markProposalAsSent,
} from "@/features/proposals/proposals.api";
import type { Proposal } from "@/features/proposals/proposals.types";

type ProjectProposalPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default function ProjectProposalPage({
  params,
}: ProjectProposalPageProps) {
  const [projectId, setProjectId] = useState("");
  const [proposal, setProposal] = useState<Proposal | null>(null);

  useEffect(() => {
    async function loadData() {
      const resolvedParams = await params;
      setProjectId(resolvedParams.id);

      const data = await getProposalByProject(resolvedParams.id);
      setProposal(data);
    }

    loadData();
  }, [params]);

  async function handleGenerateProposal() {
    if (!projectId) return;

    const data = await createProposal({
      projectId,
      title: "Propuesta de remodelación con IA",
      clientName: "Cliente del proyecto",
      description:
        "Propuesta visual y comercial generada desde Marc para presentar alternativas de remodelación, materiales estimados y costos referenciales.",
      estimatedTotal: 3850000,
    });

    setProposal(data);
  }

  async function handleMarkAsSent() {
    if (!projectId) return;

    const data = await markProposalAsSent(projectId);
    setProposal(data);
  }

  return (
    <div>
      <PageHeader
        title="Propuesta"
        description="Genera una propuesta profesional para compartir con el cliente mediante link público."
      />

      {projectId ? <ProjectTabs projectId={projectId} /> : null}

      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <ProposalPreview proposal={proposal} />

        <ProposalActions
          proposal={proposal}
          onGenerate={handleGenerateProposal}
          onMarkAsSent={handleMarkAsSent}
        />
      </div>
    </div>
  );
}