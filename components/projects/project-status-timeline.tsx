import type { ProjectStatus } from "@/features/projects/projects.types";

type ProjectStatusTimelineProps = {
  currentStatus: ProjectStatus;
};

const steps: { status: ProjectStatus; label: string }[] = [
  { status: "new", label: "Nuevo" },
  { status: "analysis", label: "Análisis" },
  { status: "ai_generated", label: "IA" },
  { status: "quoted", label: "Cotización" },
  { status: "sent", label: "Enviado" },
  { status: "approved", label: "Aprobado" },
];

export function ProjectStatusTimeline({
  currentStatus,
}: ProjectStatusTimelineProps) {
  const currentIndex = steps.findIndex((step) => step.status === currentStatus);

  return (
    <div className="rounded-[24px] border border-[#1E1F23] bg-[#111214] p-6">
      <h3 className="text-lg font-semibold text-white">Estado del proyecto</h3>

      <div className="mt-6 space-y-4">
        {steps.map((step, index) => {
          const isCompleted = index <= currentIndex;

          return (
            <div key={step.status} className="flex items-center gap-3">
              <div
                className={
                  isCompleted
                    ? "h-3 w-3 rounded-full bg-[#D4A574]"
                    : "h-3 w-3 rounded-full bg-[#1E1F23]"
                }
              />
              <span
                className={
                  isCompleted ? "text-sm text-white" : "text-sm text-[#71717A]"
                }
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}