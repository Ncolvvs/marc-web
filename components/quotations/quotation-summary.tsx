type QuotationSummaryProps = {
  materialsCost: number;
  laborCost: number;
  marginPercentage: number;
};

function formatCurrency(value: number) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
  }).format(value);
}

export function QuotationSummary({
  materialsCost,
  laborCost,
  marginPercentage,
}: QuotationSummaryProps) {
  const subtotal = materialsCost + laborCost;
  const marginAmount = subtotal * (marginPercentage / 100);
  const total = subtotal + marginAmount;

  return (
    <aside className="rounded-[24px] border border-[#1E1F23] bg-[#111214] p-6">
      <h3 className="text-lg font-semibold text-white">Resumen</h3>

      <div className="mt-6 space-y-4">
        <div className="flex justify-between gap-4 text-sm">
          <span className="text-[#A1A1AA]">Materiales / partidas</span>
          <span className="font-medium text-white">
            {formatCurrency(materialsCost)}
          </span>
        </div>

        <div className="flex justify-between gap-4 text-sm">
          <span className="text-[#A1A1AA]">Mano de obra</span>
          <span className="font-medium text-white">
            {formatCurrency(laborCost)}
          </span>
        </div>

        <div className="flex justify-between gap-4 border-t border-[#1E1F23] pt-4 text-sm">
          <span className="text-[#A1A1AA]">Subtotal</span>
          <span className="font-medium text-white">
            {formatCurrency(subtotal)}
          </span>
        </div>

        <div className="flex justify-between gap-4 text-sm">
          <span className="text-[#A1A1AA]">Margen ({marginPercentage}%)</span>
          <span className="font-medium text-white">
            {formatCurrency(marginAmount)}
          </span>
        </div>

        <div className="flex justify-between gap-4 border-t border-[#1E1F23] pt-4">
          <span className="text-sm text-[#A1A1AA]">Total</span>
          <span className="text-2xl font-semibold text-white">
            {formatCurrency(total)}
          </span>
        </div>
      </div>
    </aside>
  );
}