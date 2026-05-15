import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { ClientDetailCard } from "@/components/clients/client-detail-card";
import { getClientById } from "@/features/clients/clients.api";
import { routes } from "@/lib/constants/routes";

type ClientDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ClientDetailPage({
  params,
}: ClientDetailPageProps) {
  const { id } = await params;
  const client = await getClientById(id);

  if (!client) {
    notFound();
  }

  return (
    <div>
      <PageHeader
        title={client.name}
        description="Detalle del cliente, información de contacto y próximos pasos comerciales."
        action={
          <Link
            href={routes.newProject}
            className="inline-flex rounded-2xl bg-[#D4A574] px-5 py-3 text-sm font-semibold text-[#0B0B0C] transition hover:opacity-90"
          >
            Crear proyecto
          </Link>
        }
      />

      <ClientDetailCard client={client} />
    </div>
  );
}