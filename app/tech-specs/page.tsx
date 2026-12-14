import type { Metadata } from "next";
import { ColorPreview } from "@/components/tech-specs/color-preview";
import { SpecLine, SpecRow } from "@/components/tech-specs/spec-row";
import { techSpecs } from "@/lib/tech-specs";

export const metadata: Metadata = {
  title: "Tech Specs",
  description:
    "Aura Pro II technical specifications: 40mm Resonance™ drivers, R2 Sound Core chip, up to 36 hours of battery, IPX4, Bluetooth® 5.3 and sustainable materials.",
  alternates: { canonical: "/tech-specs" },
};

export default function TechSpecsPage() {
  const lastIndex = techSpecs.length - 1;

  return (
    <>
      <h1 className="sr-only">Aura Pro II Tech Specs</h1>

      <SpecRow title="Color" bordered={false} className="pt-20 md:pt-[92px]">
        <ColorPreview />
      </SpecRow>

      {techSpecs.map((section, index) => (
        <SpecRow
          key={section.title}
          title={section.title}
          className={index === lastIndex ? "bg-linear-to-b from-sand to-cream" : undefined}
        >
          <ul>
            {section.items.map((item) => (
              <SpecLine key={item} text={item} />
            ))}
          </ul>
        </SpecRow>
      ))}
    </>
  );
}
