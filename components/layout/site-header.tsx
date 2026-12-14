"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import menuIcon from "@/assets/icons/list.svg";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/lib/site";

const navLinkClass =
  "relative px-6 py-2.5 text-base leading-normal bg-linear-to-b from-black to-grey-500 bg-clip-text text-transparent transition-opacity duration-300 hover:opacity-70";

export function SiteHeader() {
  const pathname = usePathname();
  const menuId = useId();
  const [open, setOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);

  // Close the mobile menu whenever the route changes.
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between p-6 md:h-[92px]">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-4 md:flex">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={navLinkClass}
            >
              {item.label}
            </Link>
          ))}
          <ButtonLink
            href={siteConfig.cta.href}
            aria-current={pathname === siteConfig.cta.href ? "page" : undefined}
          >
            {siteConfig.cta.label}
          </ButtonLink>
        </nav>

        <button
          type="button"
          className="-m-2 rounded-md p-2 md:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <Image src={menuIcon} alt="" width={32} height={32} unoptimized />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id={menuId}
        className={cn(
          "grid px-4 transition-[grid-template-rows,opacity] duration-500 ease-out-soft md:hidden",
          open ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0",
        )}
        inert={!open}
      >
        <nav aria-label="Mobile" className="overflow-hidden">
          <ul className="flex flex-col gap-1 rounded-card border border-white/60 bg-canvas/90 p-3 shadow-[0_24px_48px_-24px_rgb(82_72_62/0.45)] backdrop-blur-xl">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="block rounded-2xl px-4 py-3 text-lg text-ink transition-colors aria-[current=page]:bg-sand/50 hover:bg-sand/40"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <ButtonLink
                href={siteConfig.cta.href}
                size="lg"
                className="w-full"
                onClick={() => setOpen(false)}
              >
                {siteConfig.cta.label}
              </ButtonLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
