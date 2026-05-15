import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { ClientsTable } from "@/components/clients/clients-table";
import { getClients } from "@/features/clients/clients.api";
import { routes } from "@/lib/constants/routes";

export default async function ClientsPage() {
  const clients = await getClients();

  return (
    <div>
      <PageHeader
        title="Clientes"
        description="Gestiona los clientes interesados en remodelaciones, construcción o propuestas visuales con IA."
        action={
          <Link
            href={routes.newClient}
            className="inline-flex rounded-2xl bg-[#D4A574] px-5 py-3 text-sm font-semibold text-[#0B0B0C] transition hover:opacity-90"
          >
            Nuevo cliente
          </Link>
        }
      />

      <ClientsTable clients={clients} />
    </div>
  );
}