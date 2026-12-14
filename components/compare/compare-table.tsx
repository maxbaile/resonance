import Image from "next/image";
import minus from "@/assets/icons/minus.svg";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { compareFeatures, compareValues } from "@/lib/compare";
import { formatPrice, products } from "@/lib/products";

const rowCount = compareFeatures.length + 1; // product card + features

/**
 * Each product is a column; rows are shared through CSS subgrid so a feature
 * that wraps on one side keeps both columns aligned. Desktop shows two cards,
 * mobile one card split in two columns, as in the Figma frames.
 */
export function CompareTable() {
  return (
    <div
      className="mx-auto grid w-[calc(100%-48px)] max-w-[1080px] grid-cols-2 md:w-full gap-x-0 rounded-card bg-white px-2 py-6 md:gap-x-6 md:bg-transparent md:p-0 md:px-[42px]"
      style={{ gridTemplateRows: `repeat(${rowCount}, auto)` }}
    >
      {products.map((product, column) => {
        const { image, values } = compareValues[product.id];
        return (
          <Reveal
            key={product.id}
            as="article"
            id={product.id}
            aria-labelledby={`${product.id}-name`}
            delay={column * 120}
            className="row-span-full grid scroll-mt-24 grid-cols-1 grid-rows-subgrid gap-y-8 rounded-card md:min-w-0 md:bg-white md:px-6 md:pt-6 md:pb-[60px]"
          >
            <div className="mb-2.5 flex flex-col items-center gap-[42px] rounded-card px-6 md:bg-canvas md:p-6">
              <div className="flex w-full flex-col items-center gap-2 text-center">
                <h2
                  id={`${product.id}-name`}
                  className="text-2xl font-semibold text-ink md:text-[42px] md:leading-normal"
                >
                  {product.name}
                </h2>
                <div className="relative size-[150px] md:aspect-square md:size-auto md:w-full md:max-w-[300px]">
                  <Image
                    src={image}
                    alt={`${product.name} headphones`}
                    fill
                    sizes="(min-width: 768px) 300px, 150px"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="flex flex-col items-center gap-4">
                <p className="text-base text-taupe md:text-lg">Starting at {formatPrice(product.price)}</p>
                <ButtonLink href={product.href}>Buy Now</ButtonLink>
              </div>
            </div>

            {compareFeatures.map((feature, row) => {
              const value = values[row];
              return (
                <div key={feature.label} className="flex flex-col items-center gap-3 text-center">
                  <Image src={value ? feature.icon : minus} alt="" width={32} height={32} unoptimized />
                  <p className={value ? "text-base text-grey-500 md:text-lg" : "text-base text-taupe md:text-lg"}>
                    <span className="sr-only">{feature.label}: </span>
                    {value ?? "None"}
                  </p>
                </div>
              );
            })}
          </Reveal>
        );
      })}
    </div>
  );
}
