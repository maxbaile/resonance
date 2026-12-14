import { cacheLife } from "next/cache";
import Image from "next/image";
import discordIcon from "@/assets/icons/discord.svg";
import metaIcon from "@/assets/icons/meta.svg";
import xIcon from "@/assets/icons/x.svg";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { products } from "@/lib/products";
import { siteConfig } from "@/lib/site";

const socialIcons = { Discord: discordIcon, X: xIcon, Meta: metaIcon } as const;

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await getCurrentYear();

  return (
    <footer className="mt-auto flex flex-col items-center gap-[42px] bg-linear-to-b from-canvas to-sand px-6 pt-[42px] pb-4 md:px-0 md:pt-20 md:pb-0">
      <div className="flex w-full flex-col items-center gap-8 px-6 md:px-0">
        <div className="flex w-full max-w-[860px] flex-col gap-4 text-center">
          <h2 className="text-[42px] leading-[60px] font-semibold text-ink md:leading-normal">
            Sound. Presence. Purpose.
          </h2>
          <p className="text-lg text-taupe md:text-xl">
            Focused on crafting immersive audio experiences.
            <br />
            We believe sound should not just be heard—it should move you.
          </p>
        </div>
        <nav aria-label="Products" className="flex flex-wrap items-center justify-center gap-4">
          {products.map((product) => (
            <ButtonLink key={product.id} href={product.href} variant="secondary">
              {product.name}
            </ButtonLink>
          ))}
        </nav>
      </div>

      <div className="w-full shadow-[inset_0_1px_0_var(--color-taupe)]">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 px-6 py-4 md:flex-row md:px-20">
          <div className="hidden md:block">
            <Logo />
          </div>
          <div className="flex flex-col items-center gap-4 md:flex-row">
            <p className="text-base leading-[50px] text-ink">
              © {year} {siteConfig.name}. All rights reserved.
            </p>
            <ul className="flex items-center gap-4">
              {siteConfig.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="block rounded-sm transition-opacity duration-300 hover:opacity-60"
                  >
                    <Image src={socialIcons[social.label]} alt="" width={26} height={26} unoptimized />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
