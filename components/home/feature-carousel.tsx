import Image, { type StaticImageData } from "next/image";
import balance from "@/assets/images/feature-balance.webp";
import controls from "@/assets/images/feature-controls.webp";
import packaging from "@/assets/images/feature-packaging.webp";
import { Reveal } from "@/components/ui/reveal";
import { ScrollRow } from "@/components/ui/scroll-row";
import { cn } from "@/lib/cn";

type Feature = {
  text: string;
  image: StaticImageData;
  alt: string;
  /** Card background gradient (top → bottom). */
  gradient: string;
  /** The portrait is taller than the card and gets cropped by it on desktop. */
  tallImage?: boolean;
  imageFirstOnMobile?: boolean;
};

const features: Feature[] = [
  {
    text: "Deep lows. Lush mids. Airy highs. All perfectly in balance.",
    image: balance,
    alt: "Woman with eyes closed, listening to Aura Pro II headphones",
    gradient: "from-sand to-peach",
    tallImage: true,
  },
  {
    text: "Silence distractions. Control everything with a gentle tap.",
    image: controls,
    alt: "Close-up of the control dial on the ear cup",
    gradient: "from-sand to-cream",
    imageFirstOnMobile: true,
  },
  {
    text: "Thoughtfully packed in plastic-free, high quality materials.",
    image: packaging,
    alt: "Aura Pro II carrying case in tan leather",
    gradient: "from-swatch-yellow to-cream",
  },
];

export function FeatureCarousel() {
  return (
    <section aria-label="Highlights" className="py-6 lg:py-20">
      <ScrollRow label="Aura Pro II highlights" className="scroll-px-6 gap-4 px-6 md:scroll-px-20 md:px-20">
        {features.map((feature, index) => (
          <Reveal
            key={feature.text}
            as="article"
            delay={index * 120}
            className={cn(
              "flex w-[340px] max-w-[calc(100vw-80px)] shrink-0 snap-start flex-col overflow-hidden rounded-card bg-linear-to-b",
              "lg:h-[480px] lg:w-[min(1080px,calc(100vw-200px))] lg:max-w-none lg:flex-row lg:items-center lg:gap-4",
              feature.gradient,
            )}
          >
            <div
              className={cn(
                "flex flex-col justify-center px-8 py-[42px] lg:max-w-[920px] lg:min-w-0 lg:flex-1 lg:p-0",
                feature.imageFirstOnMobile && "order-last lg:order-none",
              )}
            >
              <p className="text-2xl leading-8 font-medium text-grey-400 lg:px-12 lg:text-[32px] lg:leading-[42px] xl:px-20">
                {feature.text}
              </p>
            </div>
            <div
              className={cn(
                "relative aspect-square w-full shrink-0 overflow-hidden rounded-card lg:aspect-auto lg:w-auto",
                feature.tallImage ? "lg:h-[626px] lg:min-w-0 lg:flex-1" : "lg:size-[480px]",
              )}
            >
              <Image
                src={feature.image}
                alt={feature.alt}
                fill
                draggable={false}
                sizes={feature.tallImage ? "(min-width: 1024px) 540px, 340px" : "(min-width: 1024px) 480px, 340px"}
                className="object-cover"
              />
            </div>
          </Reveal>
        ))}
      </ScrollRow>
    </section>
  );
}
