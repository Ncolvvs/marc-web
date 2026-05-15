"use client";

import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { ClientForm } from "@/components/clients/client-form";
import { createClient } from "@/features/clients/clients.api";
import type { ClientFormValues } from "@/features/clients/clients.schema";
import { routes } from "@/lib/constants/routes";

export default function NewClientPage() {
  const router = useRouter();

  async function handleCreateClient(values: ClientFormValues) {
    await createClient(values);
    router.push(routes.clients);
  }

  return (
    <div>
      <PageHeader
        title="Nuevo cliente"
        description="Registra un nuevo cliente para asociarlo a proyectos, cotizaciones y propuestas visuales."
      />

      <ClientForm onSubmit={handleCreateClient} />
    </div>
  );
}