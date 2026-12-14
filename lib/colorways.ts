import type { StaticImageData } from "next/image";
import green from "@/assets/images/headphones-green.webp";
import red from "@/assets/images/headphones-red.webp";
import yellow from "@/assets/images/headphones-yellow.webp";

export type ColorwayId = "yellow" | "green" | "red";

export type Colorway = {
  id: ColorwayId;
  name: string;
  /** Tailwind background class for the swatch. */
  swatchClass: string;
  image: StaticImageData;
};

export const colorways: Colorway[] = [
  { id: "yellow", name: "Yellow", swatchClass: "bg-swatch-yellow", image: yellow },
  { id: "green", name: "Green", swatchClass: "bg-swatch-green", image: green },
  { id: "red", name: "Red", swatchClass: "bg-swatch-red", image: red },
];

export const defaultColorway: ColorwayId = "green";
