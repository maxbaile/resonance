import Image from "next/image";
import dreamlike from "@/assets/images/dreamlike-sound.webp";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { formatPrice, products } from "@/lib/products";

const aura = products[0];

export function DreamlikeBanner() {
  return (
    <section
      aria-labelledby="dreamlike-title"
      className="relative isolate flex h-[803px] flex-col items-center overflow-hidden px-6 pt-[42px] md:h-[min(894px,69.84vw)] md:min-h-[640px] md:pt-20"
    >
      <Image
        src={dreamlike}
        alt="Man floating above desert dunes at sunset, wearing Aura Pro II headphones"
        fill
        placeholder="blur"
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <Reveal className="flex w-full max-w-[920px] flex-col items-center gap-6 text-center text-white">
        <h2 id="dreamlike-title" className="text-[60px] leading-[80px] font-semibold md:text-[86px] md:leading-[120px]">
          Dreamlike Sound
        </h2>
        <p className="text-2xl">Starting at {formatPrice(aura.price)} — Available Now.</p>
        <ButtonLink href="/compare" variant="secondary">
          Buy Now
        </ButtonLink>
      </Reveal>
    </section>
  );
}
