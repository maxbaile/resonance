import Image from "next/image";
import heroHeadphones from "@/assets/images/hero-headphones.webp";

/**
 * Desktop: the headphones sit between the two title lines ("Resonance" in
 * front, "Aura Pro II" behind). Sizes scale with the viewport below 1280px so
 * the composition keeps the Figma proportions. Mobile stacks text and image.
 */
export function Hero() {
  return (
    <section className="overflow-hidden bg-linear-to-b from-sand to-canvas pt-40 md:pt-[calc(92px+min(180px,14.0625vw))] md:pb-[min(320px,25vw)]">
      <div className="relative isolate flex flex-col items-center">
        <h1 className="flex w-full flex-col gap-6 text-center text-[60px] leading-[42px] font-semibold md:gap-0 md:text-[min(180px,14.0625vw)] md:leading-[0.9556]">
          <span className="relative z-30 animate-fade-up text-ink [animation-delay:100ms]">Resonance</span>
          <span className="relative z-10 animate-fade-up bg-linear-to-t from-latte to-mocha bg-clip-text pb-[0.04em] text-transparent [animation-delay:350ms]">
            Aura Pro II
          </span>
        </h1>

        <div className="relative z-20 aspect-square w-full max-w-[420px] animate-float-in overflow-hidden [animation-delay:200ms] md:absolute md:top-[calc(-1*min(299px,23.36vw))] md:left-1/2 md:w-[min(1084px,84.6875vw)] md:max-w-none md:-translate-x-1/2 md:overflow-visible">
          <Image
            src={heroHeadphones}
            alt="Resonance Aura Pro II headphones in sand"
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1280px) 1084px, (min-width: 768px) 85vw, 420px"
            className="pointer-events-none translate-y-[2.66%] scale-[1.2426] object-contain md:translate-y-0 md:scale-100"
          />
        </div>
      </div>
    </section>
  );
}
