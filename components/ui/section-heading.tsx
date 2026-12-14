import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  title: ReactNode;
  description?: ReactNode;
  as?: "h1" | "h2";
  className?: string;
};

/** Centered title + supporting line used across sections ("Your Style. Your Sound.", …). */
export function SectionHeading({ title, description, as: Heading = "h2", className }: SectionHeadingProps) {
  return (
    <div className={cn("mx-auto flex w-full max-w-[860px] flex-col gap-4 px-6 text-center", className)}>
      <Heading className="text-[42px] leading-[60px] font-semibold text-ink md:text-[56px] md:leading-normal">
        {title}
      </Heading>
      {description ? <p className="text-lg text-taupe md:text-2xl">{description}</p> : null}
    </div>
  );
}
