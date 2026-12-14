import type { StaticImageData } from "next/image";
import batteryCharging from "@/assets/icons/battery-charging.svg";
import cpu from "@/assets/icons/cpu.svg";
import drop from "@/assets/icons/drop.svg";
import ear from "@/assets/icons/ear.svg";
import equalizer from "@/assets/icons/equalizer.svg";
import handTap from "@/assets/icons/hand-tap.svg";
import microphone from "@/assets/icons/microphone.svg";
import speakerSlash from "@/assets/icons/speaker-slash.svg";
import userSound from "@/assets/icons/user-sound.svg";
import auraProII from "@/assets/images/aura-pro-ii.webp";
import flowII from "@/assets/images/flow-ii.webp";
import type { ProductId } from "@/lib/products";

export type CompareFeature = {
  /** Accessible name of the row; the design only shows the icon. */
  label: string;
  icon: StaticImageData;
};

export const compareFeatures = [
  { label: "Chip", icon: cpu },
  { label: "Noise cancellation", icon: speakerSlash },
  { label: "Spatial audio", icon: userSound },
  { label: "Lossless audio", icon: equalizer },
  { label: "Hearing health", icon: ear },
  { label: "Controls", icon: handTap },
  { label: "Battery life", icon: batteryCharging },
  { label: "Water resistance", icon: drop },
  { label: "Microphones", icon: microphone },
] as const satisfies CompareFeature[];

/** One value per row of `compareFeatures`; `null` means not available. */
export const compareValues: Record<ProductId, { image: StaticImageData; values: (string | null)[] }> = {
  "aura-pro-ii": {
    image: auraProII,
    values: [
      "R1 Chip",
      "2x more Active Noise Cancellation",
      "Personalized Spatial Audio",
      "Lossless Audio",
      null,
      null,
      "Up to 17 hours of listening",
      null,
      "5 microphones total",
    ],
  },
  "flow-ii": {
    image: flowII,
    values: [
      "R2 Chip",
      "Active Noise Cancellation",
      "Personalized Spatial Audio",
      null,
      "Hearing Test and Hearing Protection",
      "Touch sensor",
      "Up to 6 hours of listening",
      "Water resistant",
      "Dual beamforming microphones",
    ],
  },
};
