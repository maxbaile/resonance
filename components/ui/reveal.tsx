"use client";

import { useEffect, useRef, useState, type ComponentPropsWithoutRef, type CSSProperties, type ElementType } from "react";
import { cn } from "@/lib/cn";

type RevealProps<T extends ElementType> = {
  as?: T;
  /** Delay in ms, useful to stagger siblings. */
  delay?: number;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

/** Fades and lifts its content in the first time it enters the viewport. */
export function Reveal<T extends ElementType = "div">({
  as,
  delay = 0,
  className,
  style,
  ...props
}: RevealProps<T>) {
  const Component: ElementType = as ?? "div";
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Component
      ref={ref}
      data-visible={visible}
      className={cn("reveal", className)}
      style={{ "--reveal-delay": `${delay}ms`, ...style } as CSSProperties}
      {...props}
    />
  );
}
