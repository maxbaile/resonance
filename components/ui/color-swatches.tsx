"use client";

import { useRef, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";
import type { Colorway, ColorwayId } from "@/lib/colorways";

type ColorSwatchesProps = {
  colorways: Colorway[];
  value: ColorwayId;
  onChange: (id: ColorwayId) => void;
  label: string;
  className?: string;
};

/**
 * Accessible color picker (WAI-ARIA radio group): roving tabindex,
 * arrow keys move the selection, Home/End jump to the ends.
 */
export function ColorSwatches({ colorways, value, onChange, label, className }: ColorSwatchesProps) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (index: number) => {
    const next = colorways[(index + colorways.length) % colorways.length];
    onChange(next.id);
    refs.current[colorways.indexOf(next)]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowDown: index + 1,
      ArrowLeft: index - 1,
      ArrowUp: index - 1,
      Home: 0,
      End: colorways.length - 1,
    };
    if (event.key in keys) {
      event.preventDefault();
      select(keys[event.key]);
    }
  };

  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn("flex items-center gap-[26.67px] md:gap-10", className)}
    >
      {colorways.map((colorway, index) => {
        const checked = colorway.id === value;
        return (
          <button
            key={colorway.id}
            ref={(node) => {
              refs.current[index] = node;
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            aria-label={colorway.name}
            tabIndex={checked ? 0 : -1}
            onClick={() => onChange(colorway.id)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={cn(
              "size-10 cursor-pointer rounded-full border-2 transition-[transform,border-color] duration-300 ease-out-soft hover:scale-110 md:size-[60px]",
              colorway.swatchClass,
              checked ? "border-ink" : "border-transparent",
            )}
          />
        );
      })}
    </div>
  );
}
