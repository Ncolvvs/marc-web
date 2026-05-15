"use client";

import { useEffect, useState } from "react";
import { notFound, useParams } from "next/navigation";
import { PublicProposalView } from "@/components/proposals/public-proposal-view";
import { getProposalByToken } from "@/features/proposals/proposals.api";
import type { Proposal } from "@/features/proposals/proposals.types";

export default function PublicProposalPage() {
  const params = useParams<{ token: string }>();
  const [proposal, setProposal] = useState<Proposal | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadProposal() {
      const data = await getProposalByToken(params.token);
      setProposal(data);
      setIsLoading(false);
    }

    loadProposal();
  }, [params.token]);

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0B0B0C] text-white">
        <p className="text-sm text-[#A1A1AA]">Cargando propuesta...</p>
      </main>
    );
  }

  if (!proposal) {
    notFound();
  }

  return <PublicProposalView initialProposal={proposal} />;
}