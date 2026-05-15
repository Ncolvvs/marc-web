"use client";

import { useState } from "react";
import type { Proposal } from "@/features/proposals/proposals.types";
import {
  approveProposal,
  rejectProposal,
} from "@/features/proposals/proposals.api";

type PublicProposalViewProps = {
  initialProposal: Proposal;
};

function formatCurrency(value: number) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
  }).format(value);
}

const statusLabels: Record<Proposal["status"], string> = {
  draft: "Borrador",
  sent: "Enviada",
  viewed: "Vista por cliente",
  approved: "Aprobada",
  rejected: "Rechazada",
};

export function PublicProposalView({
  initialProposal,
}: PublicProposalViewProps) {
  const [proposal, setProposal] = useState(initialProposal);
  const [isUpdating, setIsUpdating] = useState(false);

  async function handleApprove() {
    try {
      setIsUpdating(true);
      const updated = await approveProposal(proposal.publicToken);

      if (updated) {
        setProposal(updated);
      }
    } finally {
      setIsUpdating(false);
    }
  }

  async function handleReject() {
    try {
      setIsUpdating(true);
      const updated = await rejectProposal(proposal.publicToken);

      if (updated) {
        setProposal(updated);
      }
    } finally {
      setIsUpdating(false);
    }
  }

  const isClosed =
    proposal.status === "approved" || proposal.status === "rejected";

  return (
    <main className="min-h-screen bg-[#0B0B0C] px-6 py-8 text-white">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex flex-col justify-between gap-4 border-b border-[#1E1F23] pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-[#D4A574]">Marc</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-5xl">
              Propuesta de remodelación
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#A1A1AA]">
              Revisa la propuesta visual y comercial preparada para tu proyecto.
            </p>
          </div>

          <div className="rounded-full border border-[#1E1F23] bg-[#111214] px-4 py-2 text-sm text-[#D4A574]">
            {statusLabels[proposal.status]}
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <article className="overflow-hidden rounded-[28px] border border-[#1E1F23] bg-[#111214]">
            <div className="border-b border-[#1E1F23] p-6">
              <p className="text-sm text-[#A1A1AA]">Proyecto</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">
                {proposal.title}
              </h2>
              <p className="mt-2 text-sm text-[#A1A1AA]">
                Cliente: {proposal.clientName}
              </p>
            </div>

            <div className="p-6">
              <h3 className="text-sm font-semibold text-white">
                Descripción
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#D4D4D8]">
                {proposal.description ||
                  "Esta propuesta incluye una estimación visual, costos referenciales y próximos pasos para ejecutar el proyecto."}
              </p>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                <div className="overflow-hidden rounded-2xl border border-[#1E1F23]">
                  <div className="border-b border-[#1E1F23] bg-[#0B0B0C] px-4 py-3 text-sm text-[#A1A1AA]">
                    Antes
                  </div>
                  <img
                    src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200"
                    alt="Antes"
                    className="h-72 w-full object-cover"
                  />
                </div>

                <div className="overflow-hidden rounded-2xl border border-[#1E1F23]">
                  <div className="border-b border-[#1E1F23] bg-[#0B0B0C] px-4 py-3 text-sm text-[#A1A1AA]">
                    Propuesta IA
                  </div>
                  <img
                    src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1200"
                    alt="Después"
                    className="h-72 w-full object-cover"
                  />
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] p-5">
                <h3 className="text-sm font-semibold text-white">
                  Consideraciones
                </h3>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-[#A1A1AA]">
                  <li>• El valor es referencial y puede variar tras visita técnica.</li>
                  <li>• Los materiales pueden cambiar según disponibilidad.</li>
                  <li>• La propuesta visual representa una referencia conceptual.</li>
                </ul>
              </div>
            </div>
          </article>

          <aside className="h-fit rounded-[28px] border border-[#1E1F23] bg-[#111214] p-6">
            <p className="text-sm text-[#A1A1AA]">Total estimado</p>
            <p className="mt-3 text-4xl font-semibold text-white">
              {formatCurrency(proposal.estimatedTotal)}
            </p>

            <p className="mt-4 text-xs leading-5 text-[#71717A]">
              Incluye costos referenciales de materiales, mano de obra y margen
              comercial estimado.
            </p>

            <div className="mt-6 grid gap-3">
              <button
                type="button"
                disabled={isUpdating || isClosed}
                onClick={handleApprove}
                className="rounded-2xl bg-[#D4A574] px-5 py-3 text-sm font-semibold text-[#0B0B0C] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Aprobar propuesta
              </button>

              <button
                type="button"
                disabled={isUpdating || isClosed}
                onClick={handleReject}
                className="rounded-2xl border border-[#1E1F23] px-5 py-3 text-sm text-[#A1A1AA] transition hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                Rechazar / solicitar cambios
              </button>
            </div>

            {isClosed ? (
              <div className="mt-5 rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] p-4">
                <p className="text-sm font-medium text-white">
                  Estado actualizado
                </p>
                <p className="mt-2 text-sm text-[#A1A1AA]">
                  La propuesta fue marcada como {statusLabels[proposal.status].toLowerCase()}.
                </p>
              </div>
            ) : null}
          </aside>
        </section>
      </div>
    </main>
  );
}