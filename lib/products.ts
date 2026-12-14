export type ProductId = "aura-pro-ii" | "flow-ii";

export type Product = {
  id: ProductId;
  name: string;
  price: number;
  /** Where the product's CTAs lead. */
  href: string;
};

export const products: Product[] = [
  { id: "aura-pro-ii", name: "Aura Pro II", price: 320, href: "/tech-specs" },
  { id: "flow-ii", name: "Flow II", price: 160, href: "/compare#flow-ii" },
];

export const formatPrice = (price: number) => `$${price}`;
