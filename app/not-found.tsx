import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-6 bg-linear-to-b from-sand to-canvas px-6 pt-40 pb-24 text-center md:pt-48">
      <p className="bg-linear-to-t from-latte to-mocha bg-clip-text text-[120px] leading-none font-semibold text-transparent md:text-[180px]">
        404
      </p>
      <h1 className="text-[42px] leading-[60px] font-semibold text-ink md:text-[56px] md:leading-normal">
        Lost in the silence.
      </h1>
      <p className="max-w-[560px] text-lg text-taupe md:text-2xl">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <ButtonLink href="/">Back to home</ButtonLink>
    </section>
  );
}
