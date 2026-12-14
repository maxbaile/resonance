import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary";

const base =
  "inline-flex items-center justify-center whitespace-nowrap rounded-pill border px-8 py-2.5 text-base leading-normal transition-[background-color,border-color,box-shadow,transform] duration-300 ease-out-soft active:scale-[0.97]";

const variants: Record<Variant, string> = {
  primary:
    "border-black bg-linear-to-b from-ink to-taupe text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.12)] hover:from-[#463d34] hover:to-[#7a766f] hover:shadow-[0_8px_24px_-12px_rgb(82_72_62/0.8)]",
  secondary:
    "border-taupe bg-canvas text-black hover:border-ink hover:bg-white hover:shadow-[0_8px_24px_-14px_rgb(82_72_62/0.6)]",
};

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: Variant };

export function ButtonLink({ variant = "primary", className, ...props }: ButtonLinkProps) {
  return <Link className={cn(base, variants[variant], className)} {...props} />;
}
