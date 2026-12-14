import type { Metadata } from "next";
import { CompareTable } from "@/components/compare/compare-table";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Compare Models",
  description:
    "Compare Resonance Aura Pro II and Flow II side by side: chip, noise cancellation, spatial audio, battery life and more.",
  alternates: { canonical: "/compare" },
};

export default function ComparePage() {
  return (
    <section className="flex flex-col items-center gap-[42px] pt-[122px] pb-[42px] md:pt-[172px] md:pb-20">
      <Reveal className="w-full">
        <SectionHeading
          as="h1"
          compact
          title="Compare Resonance Models"
          description="Get help choosing. Chat with a Specialist."
        />
      </Reveal>
      <CompareTable />
    </section>
  );
}
