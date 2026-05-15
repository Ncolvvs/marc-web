import type { QuotationItem } from "@/features/quotations/quotations.types";

type QuotationItemRowProps = {
  item: QuotationItem;
  onChange: (item: QuotationItem) => void;
  onRemove: (itemId: string) => void;
};

export function QuotationItemRow({
  item,
  onChange,
  onRemove,
}: QuotationItemRowProps) {
  function updateField<K extends keyof QuotationItem>(
    field: K,
    value: QuotationItem[K]
  ) {
    const nextItem = {
      ...item,
      [field]: value,
    };

    const quantity =
      field === "quantity" ? Number(value) : Number(nextItem.quantity);
    const unitPrice =
      field === "unitPrice" ? Number(value) : Number(nextItem.unitPrice);

    onChange({
      ...nextItem,
      quantity,
      unitPrice,
      total: quantity * unitPrice,
    });
  }

  return (
    <div className="grid gap-3 rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] p-4 xl:grid-cols-[1.2fr_1fr_0.5fr_0.5fr_0.7fr_auto]">
      <input
        value={item.name}
        onChange={(event) => updateField("name", event.target.value)}
        placeholder="Partida"
        className="rounded-xl border border-[#1E1F23] bg-[#111214] px-3 py-2 text-sm text-white outline-none placeholder:text-[#52525B] focus:border-[#D4A574]"
      />

      <input
        value={item.description ?? ""}
        onChange={(event) => updateField("description", event.target.value)}
        placeholder="Descripción"
        className="rounded-xl border border-[#1E1F23] bg-[#111214] px-3 py-2 text-sm text-white outline-none placeholder:text-[#52525B] focus:border-[#D4A574]"
      />

      <input
        type="number"
        value={item.quantity}
        onChange={(event) => updateField("quantity", Number(event.target.value))}
        placeholder="Cant."
        className="rounded-xl border border-[#1E1F23] bg-[#111214] px-3 py-2 text-sm text-white outline-none placeholder:text-[#52525B] focus:border-[#D4A574]"
      />

      <input
        value={item.unit}
        onChange={(event) => updateField("unit", event.target.value)}
        placeholder="Unidad"
        className="rounded-xl border border-[#1E1F23] bg-[#111214] px-3 py-2 text-sm text-white outline-none placeholder:text-[#52525B] focus:border-[#D4A574]"
      />

      <input
        type="number"
        value={item.unitPrice}
        onChange={(event) =>
          updateField("unitPrice", Number(event.target.value))
        }
        placeholder="Precio"
        className="rounded-xl border border-[#1E1F23] bg-[#111214] px-3 py-2 text-sm text-white outline-none placeholder:text-[#52525B] focus:border-[#D4A574]"
      />

      <button
        type="button"
        onClick={() => onRemove(item.id)}
        className="rounded-xl border border-[#1E1F23] px-3 py-2 text-sm text-[#EF4444] transition hover:bg-[#111214]"
      >
        Quitar
      </button>
    </div>
  );
}