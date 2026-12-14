"use client";

import { useRef, type MouseEvent, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type ScrollRowProps = {
  children: ReactNode;
  label: string;
  className?: string;
};

const DRAG_THRESHOLD = 6;

/**
 * Horizontal, snap-aligned carousel. Native scrolling handles touch, trackpads
 * and keyboard (the region is focusable); mouse users can also drag it.
 */
export function ScrollRow({ children, label, className }: ScrollRowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, moved: false, startX: 0, startScroll: 0 });

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const node = ref.current;
    if (!node || event.pointerType !== "mouse" || event.button !== 0) return;
    drag.current = { active: true, moved: false, startX: event.clientX, startScroll: node.scrollLeft };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const node = ref.current;
    const state = drag.current;
    if (!node || !state.active) return;
    const delta = event.clientX - state.startX;
    if (!state.moved && Math.abs(delta) > DRAG_THRESHOLD) {
      state.moved = true;
      node.setPointerCapture(event.pointerId);
      node.dataset.dragging = "true";
    }
    if (state.moved) node.scrollLeft = state.startScroll - delta;
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const node = ref.current;
    if (!node || !drag.current.active) return;
    drag.current.active = false;
    if (node.hasPointerCapture(event.pointerId)) node.releasePointerCapture(event.pointerId);
    // Let the browser snap to the closest item once snapping is restored.
    delete node.dataset.dragging;
  };

  // Swallow the click that follows a drag so links inside aren't triggered.
  const onClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (drag.current.moved) {
      event.preventDefault();
      event.stopPropagation();
      drag.current.moved = false;
    }
  };

  return (
    <div
      ref={ref}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onClickCapture={onClickCapture}
      onDragStart={(event) => event.preventDefault()}
      className={cn(
        "flex w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain scrollbar-none select-none md:cursor-grab",
        "data-[dragging=true]:cursor-grabbing data-[dragging=true]:snap-none",
        "focus-visible:outline-offset-[-4px]",
        className,
      )}
    >
      {children}
    </div>
  );
}
