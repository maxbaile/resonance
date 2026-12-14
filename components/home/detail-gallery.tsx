import Image, { type StaticImageData } from "next/image";
import detail1 from "@/assets/images/detail-1.webp";
import detail2 from "@/assets/images/detail-2.webp";
import detail3 from "@/assets/images/detail-3.webp";
import detail4 from "@/assets/images/detail-4.webp";
import detail5 from "@/assets/images/detail-5.webp";
import detail6 from "@/assets/images/detail-6.webp";
import { Reveal } from "@/components/ui/reveal";
import { ScrollRow } from "@/components/ui/scroll-row";
import { SectionHeading } from "@/components/ui/section-heading";

const details: { image: StaticImageData; alt: string }[] = [
  { image: detail4, alt: "Headband slider meeting the green mesh ear cushion" },
  { image: detail3, alt: "Control dial and status light on the ear cup" },
  { image: detail5, alt: "Resonance waveform embossed in tan leather" },
  { image: detail2, alt: "Open ear cup revealing the custom 40mm driver" },
  { image: detail6, alt: "Aura Pro II folded in its carrying case" },
  { image: detail1, alt: "USB-C cable charging the headphones, status light on" },
];

export function DetailGallery() {
  return (
    <section
      aria-labelledby="details-title"
      className="flex flex-col gap-20 pt-[42px] pb-20 md:pt-20 md:pb-40"
    >
      <Reveal>
        <SectionHeading
          id="details-title"
          mobileLeading="normal"
          title="Every Detail Matters"
          description="From the stitch to the signal, precision lives here."
        />
      </Reveal>

      <ScrollRow label="Product details" className="scroll-px-6 gap-4 px-6 md:scroll-px-20 md:px-20">
        {details.map((detail, index) => (
          <Reveal
            key={detail.alt}
            as="figure"
            delay={Math.min(index, 3) * 100}
            className="relative size-[340px] shrink-0 snap-start overflow-hidden rounded-[23.4px] md:size-[386px] md:rounded-tile"
          >
            <Image
              src={detail.image}
              alt={detail.alt}
              fill
              draggable={false}
              sizes="(min-width: 768px) 386px, 340px"
              className="object-cover transition-transform duration-700 ease-out-soft hover:scale-[1.03]"
            />
          </Reveal>
        ))}
      </ScrollRow>
    </section>
  );
}
