"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { ColorSwatches } from "@/components/ui/color-swatches";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/cn";
import { colorways, defaultColorway, type ColorwayId } from "@/lib/colorways";

const SWIPE_THRESHOLD = 40;

/** -1 = left, 0 = center, 1 = right (cyclic). */
function slotOf(index: number, selected: number, count: number) {
  return ((index - selected + 1 + count) % count) - 1;
}

export function ColorShowcase() {
  const [selectedId, setSelectedId] = useState<ColorwayId>(defaultColorway);
  const selectedIndex = colorways.findIndex((colorway) => colorway.id === selectedId);
  const selected = colorways[selectedIndex];
  const swipeStart = useRef<number | null>(null);

  const step = (direction: 1 | -1) => {
    const next = (selectedIndex + direction + colorways.length) % colorways.length;
    setSelectedId(colorways[next].id);
  };

  const onPointerDown = (event: PointerEvent) => {
    swipeStart.current = event.clientX;
  };

  const onPointerUp = (event: PointerEvent) => {
    if (swipeStart.current === null) return;
    const delta = event.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(delta) > SWIPE_THRESHOLD) step(delta < 0 ? 1 : -1);
  };

  return (
    <section
      aria-labelledby="colors-title"
      className="flex flex-col items-center gap-6 overflow-hidden py-[42px] md:py-20"
    >
      <Reveal>
        <SectionHeading
          id="colors-title"
          title="Your Style. Your Sound."
          description="Studio-grade acoustics that dissolve distractions and awaken clarity."
        />
      </Reveal>

      {/* Stage: the selected colorway is centered, the others blur at the edges. */}
      <div
        className="relative h-(--item) w-full touch-pan-y [--item:min(420px,100vw)] [--offset:42.1875vw] [--side-opacity:0] md:[--item:min(660px,51.5625vw)] md:[--side-opacity:1] xl:[--offset:540px]"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (swipeStart.current = null)}
      >
        {colorways.map((colorway, index) => {
          const slot = slotOf(index, selectedIndex, colorways.length);
          const isCenter = slot === 0;
          return (
            <div
              key={colorway.id}
              aria-hidden={!isCenter}
              onClick={isCenter ? undefined : () => setSelectedId(colorway.id)}
              className={cn(
                "absolute top-0 left-1/2 size-(--item) transition-[transform,filter,opacity] duration-700 ease-out-soft",
                isCenter ? "z-20" : "z-10 cursor-pointer",
              )}
              style={
                {
                  transform: `translateX(calc(-50% + ${slot} * var(--offset))) scale(${isCenter ? 1 : 0.6364})`,
                  filter: isCenter ? "none" : "blur(10.3px)",
                  opacity: isCenter ? 1 : "var(--side-opacity)",
                } as CSSProperties
              }
            >
              <Image
                src={colorway.image}
                alt={`Aura Pro II in ${colorway.name.toLowerCase()}`}
                fill
                draggable={false}
                sizes="(min-width: 1280px) 660px, (min-width: 768px) 52vw, 100vw"
                className="object-contain select-none"
              />
            </div>
          );
        })}
      </div>

      <div className="flex flex-col items-center gap-8">
        <ColorSwatches
          colorways={colorways}
          value={selectedId}
          onChange={setSelectedId}
          label="Headphone color"
        />
        <p className="px-6 text-center text-lg text-taupe md:text-2xl">Choose a color that fits your flow.</p>
        <p className="sr-only" aria-live="polite">
          {selected.name} selected
        </p>
      </div>
    </section>
  );
}
