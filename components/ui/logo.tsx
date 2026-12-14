import Image from "next/image";
import Link from "next/link";
import waveform from "@/assets/icons/waveform.svg";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/cn";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — home`}
      className={cn("inline-flex items-center gap-[2.2px] rounded-sm", className)}
    >
      <Image src={waveform} alt="" width={26} height={26} unoptimized />
      <span className="text-[19.6px] leading-none font-semibold text-ink">{siteConfig.name}</span>
    </Link>
  );
}
