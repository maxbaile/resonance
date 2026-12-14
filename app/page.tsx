import { ColorShowcase } from "@/components/home/color-showcase";
import { DetailGallery } from "@/components/home/detail-gallery";
import { DreamlikeBanner } from "@/components/home/dreamlike-banner";
import { FeatureCarousel } from "@/components/home/feature-carousel";
import { Hero } from "@/components/home/hero";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ColorShowcase />
      <FeatureCarousel />
      <DetailGallery />
      <DreamlikeBanner />
    </>
  );
}
