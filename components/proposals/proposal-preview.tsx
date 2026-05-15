import type { Proposal } from "@/features/proposals/proposals.types";

type ProposalPreviewProps = {
  proposal?: Proposal | null;
};

function formatCurrency(value: number) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
  }).format(value);
}

export function ProposalPreview({ proposal }: ProposalPreviewProps) {
  if (!proposal) {
    return (
      <section className="rounded-[24px] border border-[#1E1F23] bg-[#111214] p-8 text-center">
        <h3 className="text-lg font-semibold text-white">
          Propuesta aún no generada
        </h3>
        <p className="mt-2 text-sm text-[#A1A1AA]">
          Genera una propuesta para obtener el link público y el informe del cliente.
        </p>
      </section>
    );
  }

  return (
    <section className="overflow-hidden rounded-[24px] border border-[#1E1F23] bg-[#111214]">
      <div className="border-b border-[#1E1F23] bg-[#0B0B0C] p-6">
        <p className="text-sm font-medium text-[#D4A574]">Marc Proposal</p>
        <h3 className="mt-2 text-2xl font-semibold text-white">
          {proposal.title}
        </h3>
        <p className="mt-2 text-sm text-[#A1A1AA]">
          Propuesta preparada para {proposal.clientName}
        </p>
      </div>

      <div className="grid gap-6 p-6 lg:grid-cols-[1fr_320px]">
        <div>
          <h4 className="text-sm font-semibold text-white">
            Descripción del proyecto
          </h4>
          <p className="mt-3 text-sm leading-6 text-[#D4D4D8]">
            {proposal.description ||
              "Esta propuesta incluye visualización IA, alcance general de trabajos, materiales estimados y cotización inicial."}
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] p-5">
              <p className="text-xs uppercase tracking-wide text-[#71717A]">
                Estado
              </p>
              <p className="mt-2 text-sm font-medium text-[#D4A574]">
                {proposal.status}
              </p>
            </div>

            <div className="rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] p-5">
              <p className="text-xs uppercase tracking-wide text-[#71717A]">
                Fecha creación
              </p>
              <p className="mt-2 text-sm font-medium text-white">
                {new Date(proposal.createdAt).toLocaleDateString("es-CL")}
              </p>
            </div>
          </div>
        </div>

        <aside className="rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] p-5">
          <p className="text-sm text-[#A1A1AA]">Total estimado</p>
          <p className="mt-3 text-3xl font-semibold text-white">
            {formatCurrency(proposal.estimatedTotal)}
          </p>
          <p className="mt-3 text-xs leading-5 text-[#71717A]">
            Valor referencial sujeto a visita técnica, validación de materiales y
            condiciones reales de ejecución.
          </p>
        </aside>
      </div>
    </section>
  );
}