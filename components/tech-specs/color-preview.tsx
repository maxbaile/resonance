"use client";

import Image from "next/image";
import { useState } from "react";
import { ColorSwatches } from "@/components/ui/color-swatches";
import { cn } from "@/lib/cn";
import { colorways, defaultColorway, type ColorwayId } from "@/lib/colorways";

export function ColorPreview() {
  const [selectedId, setSelectedId] = useState<ColorwayId>(defaultColorway);
  const selected = colorways.find((colorway) => colorway.id === selectedId) ?? colorways[0];

  return (
    <div className="flex flex-col items-start gap-20">
      <div className="relative h-[360px] w-[320px] max-w-full overflow-hidden md:h-[420px]">
        {colorways.map((colorway) => (
          <Image
            key={colorway.id}
            src={colorway.image}
            alt={`Aura Pro II in ${colorway.name.toLowerCase()}`}
            fill
            loading="eager"
            sizes="420px"
            aria-hidden={colorway.id !== selectedId}
            className={cn(
              // The product renders are padded; scale them to the Figma crop.
              "translate-y-[3.5%] object-cover transition-[opacity,scale] duration-700 ease-out-soft",
              colorway.id === selectedId ? "scale-[1.2] opacity-100" : "scale-[1.14] opacity-0",
            )}
          />
        ))}
      </div>
      <ColorSwatches colorways={colorways} value={selectedId} onChange={setSelectedId} label="Headphone color" />
      <p className="sr-only" aria-live="polite">
        {selected.name} selected
      </p>
    </div>
  );
}
