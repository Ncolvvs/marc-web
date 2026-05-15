import type { ProjectMaterial } from "@/features/materials/materials.types";

type SelectedMaterialsTableProps = {
  materials: ProjectMaterial[];
  onRemove?: (materialId: string) => void;
};

export function SelectedMaterialsTable({
  materials,
  onRemove,
}: SelectedMaterialsTableProps) {
  const total = materials.reduce((sum, material) => sum + material.total, 0);

  if (materials.length === 0) {
    return (
      <div className="rounded-[24px] border border-[#1E1F23] bg-[#111214] p-8 text-center">
        <h3 className="text-lg font-semibold text-white">
          No hay materiales seleccionados
        </h3>
        <p className="mt-2 text-sm text-[#A1A1AA]">
          Busca materiales y agrégalos al proyecto para construir la cotización.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[24px] border border-[#1E1F23] bg-[#111214]">
      <div className="border-b border-[#1E1F23] p-5">
        <h3 className="text-lg font-semibold text-white">
          Materiales seleccionados
        </h3>
        <p className="mt-1 text-sm text-[#A1A1AA]">
          Base para calcular costos del proyecto.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[780px] text-left text-sm">
          <thead className="border-b border-[#1E1F23] text-[#A1A1AA]">
            <tr>
              <th className="px-6 py-4 font-medium">Material</th>
              <th className="px-6 py-4 font-medium">Tienda</th>
              <th className="px-6 py-4 font-medium">Cantidad</th>
              <th className="px-6 py-4 font-medium">Precio</th>
              <th className="px-6 py-4 font-medium">Total</th>
              <th className="px-6 py-4 font-medium"></th>
            </tr>
          </thead>

          <tbody>
            {materials.map((material) => (
              <tr
                key={material.id}
                className="border-b border-[#1E1F23] last:border-b-0"
              >
                <td className="px-6 py-4">
                  <p className="font-medium text-white">{material.name}</p>
                  <p className="mt-1 text-xs text-[#A1A1AA]">
                    {material.location}
                  </p>
                </td>

                <td className="px-6 py-4 text-[#D4D4D8]">
                  {material.store}
                </td>

                <td className="px-6 py-4 text-[#D4D4D8]">
                  {material.quantity} {material.unit}
                </td>

                <td className="px-6 py-4 text-[#A1A1AA]">
                  {new Intl.NumberFormat("es-CL", {
                    style: "currency",
                    currency: "CLP",
                  }).format(material.price)}
                </td>

                <td className="px-6 py-4 font-medium text-white">
                  {new Intl.NumberFormat("es-CL", {
                    style: "currency",
                    currency: "CLP",
                  }).format(material.total)}
                </td>

                <td className="px-6 py-4 text-right">
                  <button
                    type="button"
                    onClick={() => onRemove?.(material.id)}
                    className="text-sm text-[#EF4444] hover:opacity-80"
                  >
                    Quitar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end border-t border-[#1E1F23] p-5">
        <div className="text-right">
          <p className="text-sm text-[#A1A1AA]">Total materiales</p>
          <p className="mt-1 text-2xl font-semibold text-white">
            {new Intl.NumberFormat("es-CL", {
              style: "currency",
              currency: "CLP",
            }).format(total)}
          </p>
        </div>
      </div>
    </div>
  );
}