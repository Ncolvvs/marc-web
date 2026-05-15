import { PageHeader } from "@/components/layout/page-header";

const metrics = [
  {
    label: "Proyectos activos",
    value: "8",
    description: "En análisis, cotización o seguimiento",
  },
  {
    label: "Propuestas enviadas",
    value: "12",
    description: "Durante este mes",
  },
  {
    label: "Aprobadas",
    value: "5",
    description: "Proyectos convertidos",
  },
  {
    label: "Venta estimada",
    value: "$14.800.000",
    description: "Total estimado en cotizaciones",
  },
];

export default function DashboardPage() {
  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Resumen general de proyectos, cotizaciones y oportunidades comerciales."
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <article
            key={metric.label}
            className="rounded-[24px] border border-[#1E1F23] bg-[#111214] p-6"
          >
            <p className="text-sm text-[#A1A1AA]">{metric.label}</p>
            <p className="mt-4 text-3xl font-semibold text-white">
              {metric.value}
            </p>
            <p className="mt-2 text-sm text-[#A1A1AA]">
              {metric.description}
            </p>
          </article>
        ))}
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="rounded-[24px] border border-[#1E1F23] bg-[#111214] p-6">
          <h3 className="text-lg font-semibold">Actividad reciente</h3>
          <p className="mt-2 text-sm text-[#A1A1AA]">
            Aquí se mostrarán los últimos proyectos, propuestas generadas y
            cotizaciones actualizadas.
          </p>
        </div>

        <div className="rounded-[24px] border border-[#1E1F23] bg-[#111214] p-6">
          <h3 className="text-lg font-semibold">Estados de proyectos</h3>
          <p className="mt-2 text-sm text-[#A1A1AA]">
            Resumen visual de proyectos por estado.
          </p>
        </div>
      </section>
    </div>
  );
}