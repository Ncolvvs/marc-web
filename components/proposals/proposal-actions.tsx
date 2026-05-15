"use client";

import { useState } from "react";
import Link from "next/link";
import type { Proposal } from "@/features/proposals/proposals.types";

type ProposalActionsProps = {
  proposal?: Proposal | null;
  onGenerate: () => void | Promise<void>;
  onMarkAsSent?: () => void | Promise<void>;
};

export function ProposalActions({
  proposal,
  onGenerate,
  onMarkAsSent,
}: ProposalActionsProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  async function handleGenerate() {
    try {
      setIsGenerating(true);
      await onGenerate();
    } finally {
      setIsGenerating(false);
    }
  }

  async function handleCopy() {
    if (!proposal) return;

    const url = `${window.location.origin}${proposal.publicUrl}`;
    await navigator.clipboard.writeText(url);
    setCopied(true);

    setTimeout(() => setCopied(false), 1600);
  }

  return (
    <section className="rounded-[24px] border border-[#1E1F23] bg-[#111214] p-6">
      <h3 className="text-lg font-semibold text-white">Acciones</h3>
      <p className="mt-2 text-sm text-[#A1A1AA]">
        Genera, comparte y controla el estado de la propuesta.
      </p>

      <div className="mt-6 grid gap-3">
        <button
          type="button"
          onClick={handleGenerate}
          disabled={isGenerating}
          className="rounded-2xl bg-[#D4A574] px-5 py-3 text-sm font-semibold text-[#0B0B0C] transition hover:opacity-90 disabled:opacity-60"
        >
          {isGenerating ? "Generando..." : "Generar propuesta"}
        </button>

        {proposal ? (
          <>
            <Link
              href={proposal.publicUrl}
              target="_blank"
              className="rounded-2xl border border-[#1E1F23] px-5 py-3 text-center text-sm text-[#A1A1AA] transition hover:text-white"
            >
              Abrir link público
            </Link>

            <button
              type="button"
              onClick={handleCopy}
              className="rounded-2xl border border-[#1E1F23] px-5 py-3 text-sm text-[#A1A1AA] transition hover:text-white"
            >
              {copied ? "Link copiado" : "Copiar link"}
            </button>

            <button
              type="button"
              onClick={onMarkAsSent}
              className="rounded-2xl border border-[#1E1F23] px-5 py-3 text-sm text-[#A1A1AA] transition hover:text-white"
            >
              Marcar como enviada
            </button>
          </>
        ) : null}
      </div>
    </section>
  );
}