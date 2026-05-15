import { PageHeader } from "@/components/layout/page-header";
import { ProjectTabs } from "@/components/projects/project-tabs";
import { QuotationBuilder } from "@/components/quotations/quotation-builder";
import { getQuotationByProject } from "@/features/quotations/quotations.api";

type ProjectQuotationPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProjectQuotationPage({
  params,
}: ProjectQuotationPageProps) {
  const { id } = await params;
  const quotation = await getQuotationByProject(id);

  return (
    <div>
      <PageHeader
        title="Cotización"
        description="Construye una cotización editable con materiales, mano de obra, margen y notas comerciales."
      />

      <ProjectTabs projectId={id} />

      <QuotationBuilder projectId={id} initialQuotation={quotation} />
    </div>
  );
}