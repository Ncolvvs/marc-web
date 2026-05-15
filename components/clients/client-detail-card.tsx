import type { Client } from "@/features/clients/clients.types";

type ClientDetailCardProps = {
  client: Client;
};

export function ClientDetailCard({ client }: ClientDetailCardProps) {
  return (
    <section className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
      <article className="rounded-[24px] border border-[#1E1F23] bg-[#111214] p-6">
        <h3 className="text-lg font-semibold text-white">
          Información del cliente
        </h3>

        <dl className="mt-6 space-y-5">
          <div>
            <dt className="text-xs uppercase tracking-wide text-[#71717A]">
              Nombre
            </dt>
            <dd className="mt-1 text-sm text-white">{client.name}</dd>
          </div>

          <div>
            <dt className="text-xs uppercase tracking-wide text-[#71717A]">
              Teléfono
            </dt>
            <dd className="mt-1 text-sm text-white">{client.phone}</dd>
          </div>

          <div>
            <dt className="text-xs uppercase tracking-wide text-[#71717A]">
              Correo
            </dt>
            <dd className="mt-1 text-sm text-white">
              {client.email || "Sin correo"}
            </dd>
          </div>

          <div>
            <dt className="text-xs uppercase tracking-wide text-[#71717A]">
              Dirección
            </dt>
            <dd className="mt-1 text-sm text-white">
              {client.address || "Sin dirección"}
            </dd>
          </div>
        </dl>
      </article>

      <article className="rounded-[24px] border border-[#1E1F23] bg-[#111214] p-6">
        <h3 className="text-lg font-semibold text-white">Notas comerciales</h3>

        <p className="mt-4 whitespace-pre-line text-sm leading-6 text-[#D4D4D8]">
          {client.notes || "Este cliente aún no tiene notas registradas."}
        </p>

        <div className="mt-8 rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] p-5">
          <p className="text-sm font-medium text-white">
            Próximo paso recomendado
          </p>
          <p className="mt-2 text-sm text-[#A1A1AA]">
            Crear un proyecto asociado para comenzar con imágenes, propuesta IA
            y cotización.
          </p>
        </div>
      </article>
    </section>
  );
}