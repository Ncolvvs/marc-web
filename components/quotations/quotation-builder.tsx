"use client";

import { useState } from "react";
import { QuotationItemRow } from "./quotation-item-row";
import { QuotationSummary } from "./quotation-summary";
import { saveQuotation } from "@/features/quotations/quotations.api";
import type {
  Quotation,
  QuotationItem,
} from "@/features/quotations/quotations.types";

type QuotationBuilderProps = {
  projectId: string;
  initialQuotation?: Quotation | null;
};

function createEmptyItem(): QuotationItem {
  return {
    id: crypto.randomUUID(),
    name: "",
    description: "",
    quantity: 1,
    unit: "unidad",
    unitPrice: 0,
    total: 0,
  };
}

export function QuotationBuilder({
  projectId,
  initialQuotation,
}: QuotationBuilderProps) {
  const [items, setItems] = useState<QuotationItem[]>(
    initialQuotation?.items ?? [createEmptyItem()]
  );
  const [laborCost, setLaborCost] = useState(initialQuotation?.laborCost ?? 0);
  const [marginPercentage, setMarginPercentage] = useState(
    initialQuotation?.marginPercentage ?? 20
  );
  const [notes, setNotes] = useState(initialQuotation?.notes ?? "");
  const [savedQuotation, setSavedQuotation] = useState<Quotation | null>(
    initialQuotation ?? null
  );
  const [isSaving, setIsSaving] = useState(false);

  const materialsCost = items.reduce((sum, item) => sum + item.total, 0);

  function handleAddItem() {
    setItems((current) => [...current, createEmptyItem()]);
  }

  function handleChangeItem(updatedItem: QuotationItem) {
    setItems((current) =>
      current.map((item) => (item.id === updatedItem.id ? updatedItem : item))
    );
  }

  function handleRemoveItem(itemId: string) {
    setItems((current) => current.filter((item) => item.id !== itemId));
  }

  async function handleSave() {
    try {
      setIsSaving(true);

      const quotation = await saveQuotation({
        projectId,
        items,
        laborCost,
        marginPercentage,
        notes,
      });

      setSavedQuotation(quotation);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section className="grid gap-6 xl:grid-cols-[1fr_360px]">
      <div className="rounded-[24px] border border-[#1E1F23] bg-[#111214] p-6">
        <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h3 className="text-lg font-semibold text-white">
              Constructor de cotización
            </h3>
            <p className="mt-1 text-sm text-[#A1A1AA]">
              Agrega partidas, materiales, mano de obra y margen comercial.
            </p>
          </div>

          <button
            type="button"
            onClick={handleAddItem}
            className="rounded-2xl border border-[#1E1F23] px-4 py-3 text-sm text-[#A1A1AA] transition hover:text-white"
          >
            Agregar partida
          </button>
        </div>

        <div className="space-y-3">
          {items.map((item) => (
            <QuotationItemRow
              key={item.id}
              item={item}
              onChange={handleChangeItem}
              onRemove={handleRemoveItem}
            />
          ))}
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm text-[#A1A1AA]">
              Mano de obra
            </label>
            <input
              type="number"
              value={laborCost}
              onChange={(event) => setLaborCost(Number(event.target.value))}
              className="w-full rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] px-4 py-3 text-sm text-white outline-none focus:border-[#D4A574]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-[#A1A1AA]">
              Margen comercial %
            </label>
            <input
              type="number"
              value={marginPercentage}
              onChange={(event) =>
                setMarginPercentage(Number(event.target.value))
              }
              className="w-full rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] px-4 py-3 text-sm text-white outline-none focus:border-[#D4A574]"
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm text-[#A1A1AA]">Notas</label>
            <textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              rows={4}
              placeholder="Incluye condiciones, tiempos estimados, alcances o exclusiones..."
              className="w-full resize-none rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] px-4 py-3 text-sm text-white outline-none placeholder:text-[#52525B] focus:border-[#D4A574]"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 md:flex-row md:items-center">
          <p className="text-sm text-[#A1A1AA]">
            {savedQuotation
              ? `Última actualización: ${new Date(
                  savedQuotation.updatedAt
                ).toLocaleString("es-CL")}`
              : "Cotización aún no guardada"}
          </p>

          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving || items.length === 0}
            className="rounded-2xl bg-[#D4A574] px-5 py-3 text-sm font-semibold text-[#0B0B0C] transition hover:opacity-90 disabled:opacity-60"
          >
            {isSaving ? "Guardando..." : "Guardar cotización"}
          </button>
        </div>
      </div>

      <QuotationSummary
        materialsCost={materialsCost}
        laborCost={laborCost}
        marginPercentage={marginPercentage}
      />
    </section>
  );
}