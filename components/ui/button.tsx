import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary";

const base =
  "inline-flex items-center justify-center whitespace-nowrap rounded-pill border px-8 leading-normal transition-[background-color,border-color,box-shadow,transform] duration-300 ease-out-soft active:scale-[0.97]";

const variants: Record<Variant, string> = {
  primary:
    "border-black bg-linear-to-b from-ink to-taupe text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.12)] hover:from-[#463d34] hover:to-[#7a766f] hover:shadow-[0_8px_24px_-12px_rgb(82_72_62/0.8)]",
  secondary:
    "border-taupe bg-canvas text-black hover:border-ink hover:bg-white hover:shadow-[0_8px_24px_-14px_rgb(82_72_62/0.6)]",
};

type Size = "md" | "lg";

const sizes: Record<Size, string> = {
  // 44px tall, border included — matches the Figma buttons.
  md: "py-[9px] text-base",
  lg: "py-3 text-lg",
};

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: Variant; size?: Size };

export function ButtonLink({ variant = "primary", size = "md", className, ...props }: ButtonLinkProps) {
  return <Link className={cn(base, sizes[size], variants[variant], className)} {...props} />;
}
