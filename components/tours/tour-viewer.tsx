"use client";

import { useEffect, useRef } from "react";
import "@photo-sphere-viewer/core/index.css";

type TourViewerProps = {
  imageUrl?: string;
  title: string;
};

export function TourViewer({ imageUrl, title }: TourViewerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!imageUrl || !containerRef.current) return;

    let viewer: { destroy: () => void } | null = null;

    async function initViewer() {
      const { Viewer } = await import("@photo-sphere-viewer/core");

      if (!containerRef.current) return;

      viewer = new Viewer({
        container: containerRef.current,
        panorama: imageUrl,
        navbar: ["zoom", "move", "fullscreen"],
      });
    }

    initViewer();

    return () => {
      viewer?.destroy();
    };
  }, [imageUrl]);

  if (!imageUrl) {
    return (
      <div className="flex h-[420px] items-center justify-center rounded-[24px] border border-[#1E1F23] bg-[#111214]">
        <p className="text-sm text-[#A1A1AA]">
          No hay imagen 360 para {title.toLowerCase()}.
        </p>
      </div>
    );
  }

  return (
    <section className="overflow-hidden rounded-[24px] border border-[#1E1F23] bg-[#111214]">
      <div className="border-b border-[#1E1F23] px-5 py-4">
        <h3 className="text-sm font-semibold text-white">{title}</h3>
      </div>

      <div ref={containerRef} className="h-[420px] w-full" />
    </section>
  );
}