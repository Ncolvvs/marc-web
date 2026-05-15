import { PageHeader } from "@/components/layout/page-header";
import { MaterialSearch } from "@/components/materials/material-search";

export default function MaterialsPage() {
  return (
    <div>
      <PageHeader
        title="Buscador de materiales"
        description="Explora materiales por tienda, ubicación y precio. En proyectos específicos podrás agregarlos a una cotización."
      />

      <MaterialSearch />
    </div>
  );
}