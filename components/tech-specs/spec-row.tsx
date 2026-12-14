import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";

type SpecRowProps = {
  title: string;
  children: ReactNode;
  className?: string;
  bordered?: boolean;
};

/** Two-column row (label / content) that wraps to a single column on small screens. */
export function SpecRow({ title, children, className, bordered = true }: SpecRowProps) {
  return (
    <section className={cn(bordered && "shadow-[inset_0_1px_0_var(--color-grey-200)]", className)}>
      <Reveal className="mx-auto flex max-w-[1280px] flex-wrap items-start gap-6 px-6 py-[42px] md:gap-[42px] md:px-12 md:py-20 lg:px-[120px]">
        <h2 className="w-[300px] text-[32px] leading-normal font-semibold whitespace-pre-line text-ink capitalize">
          {title}
        </h2>
        <div className="min-w-[min(320px,100%)] flex-1">{children}</div>
      </Reveal>
    </section>
  );
}

/** Renders a spec line, turning `**text**` into emphasized text. */
export function SpecLine({ text }: { text: string }) {
  return (
    <li className="text-lg leading-[50px] text-taupe">
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
        part.startsWith("**") ? (
          <strong key={index} className="font-bold">
            {part.slice(2, -2)}
          </strong>
        ) : (
          part
        ),
      )}
    </li>
  );
}
