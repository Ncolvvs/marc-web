import type { RoomTour360 } from "@/features/tours/tours.types";
import { TourViewer } from "./tour-viewer";

type TourComparisonProps = {
  tour?: RoomTour360 | null;
};

export function TourComparison({ tour }: TourComparisonProps) {
  return (
    <section className="grid gap-6 xl:grid-cols-2">
      <TourViewer imageUrl={tour?.originalImageUrl} title="360 actual" />
      <TourViewer imageUrl={tour?.proposalImageUrl} title="360 propuesta" />
    </section>
  );
}