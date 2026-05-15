import { PageHeader } from "@/components/layout/page-header";
import { getQuotations } from "@/features/quotations/quotations.api";

function formatCurrency(value: number) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
  }).format(value);
}

export default async function QuotationsPage() {
  const quotations = await getQuotations();

  return (
    <div>
      <PageHeader
        title="Cotizaciones"
        description="Resumen general de cotizaciones creadas en Marc."
      />

      {quotations.length > 0 ? (
        <div className="overflow-hidden rounded-[24px] border border-[#1E1F23] bg-[#111214]">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-[#1E1F23] text-[#A1A1AA]">
              <tr>
                <th className="px-6 py-4 font-medium">Proyecto</th>
                <th className="px-6 py-4 font-medium">Estado</th>
                <th className="px-6 py-4 font-medium">Subtotal</th>
                <th className="px-6 py-4 font-medium">Margen</th>
                <th className="px-6 py-4 font-medium">Total</th>
              </tr>
            </thead>

            <tbody>
              {quotations.map((quotation) => (
                <tr
                  key={quotation.id}
                  className="border-b border-[#1E1F23] last:border-b-0"
                >
                  <td className="px-6 py-4 text-white">
                    Proyecto #{quotation.projectId}
                  </td>
                  <td className="px-6 py-4 text-[#D4A574]">
                    {quotation.status}
                  </td>
                  <td className="px-6 py-4 text-[#A1A1AA]">
                    {formatCurrency(quotation.subtotal)}
                  </td>
                  <td className="px-6 py-4 text-[#A1A1AA]">
                    {quotation.marginPercentage}%
                  </td>
                  <td className="px-6 py-4 font-semibold text-white">
                    {formatCurrency(quotation.total)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="rounded-[24px] border border-[#1E1F23] bg-[#111214] p-8 text-center">
          <h3 className="text-lg font-semibold text-white">
            No hay cotizaciones guardadas
          </h3>
          <p className="mt-2 text-sm text-[#A1A1AA]">
            Crea una cotización desde el detalle de un proyecto.
          </p>
        </div>
      )}
    </div>
  );
}