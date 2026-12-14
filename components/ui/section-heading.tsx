import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  title: ReactNode;
  description?: ReactNode;
  as?: "h1" | "h2";
  id?: string;
  /** Tighter title/description spacing (Compare page). */
  compact?: boolean;
  /** Mobile title line height: 60px, or Poppins' "normal" (1.5) where Figma uses it. */
  mobileLeading?: "fixed" | "normal";
  className?: string;
};

/** Centered title + supporting line used across sections ("Your Style. Your Sound.", …). */
export function SectionHeading({
  title,
  description,
  as: Heading = "h2",
  id,
  compact = false,
  mobileLeading = "fixed",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mx-auto flex w-full max-w-[908px] flex-col px-6 text-center",
        compact ? "gap-2" : "gap-4",
        className,
      )}
    >
      <Heading
        id={id}
        className={cn(
          "text-[42px] font-semibold text-ink md:text-[56px] md:leading-normal",
          mobileLeading === "fixed" ? "leading-[60px]" : "leading-normal",
        )}
      >
        {title}
      </Heading>
      {description ? <p className="text-lg text-taupe md:text-2xl">{description}</p> : null}
    </div>
  );
}
