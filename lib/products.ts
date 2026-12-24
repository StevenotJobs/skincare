import type { StaticImageData } from "next/image";
import soapThree from "@/public/product assets/soap 3.png";
import soapFour from "@/public/product assets/soap 4.png";
import soapFive from "@/public/product assets/soap 5.png";
import soapSix from "@/public/product assets/soap 6.png";
import soapSeven from "@/public/product assets/soap 7.png";
import soapEight from "@/public/product assets/soap 8.png";

export type Product = {
  slug: string;
  name: string;
  price: number;
  image: StaticImageData;
  alt: string;
};

export const PRODUCTS: Product[] = [
  {
    slug: "bright-balance-toner",
    name: "Bright Balance Toner",
    price: 24,
    image: soapThree,
    alt: "Two hands holding a white cylindrical bottle of bright balance toner against a grey background",
  },
  {
    slug: "foam-cleanser",
    name: "Foam Cleanser",
    price: 19,
    image: soapFour,
    alt: "Two hands holding a white tube of foam cleanser against a grey background",
  },
  {
    slug: "body-cleanser",
    name: "Body Cleanser",
    price: 20,
    image: soapFive,
    alt: "Hand holding a brown amber spray bottle with water splashing",
  },
  {
    slug: "barrier-hand-cream",
    name: "Barrier Hand Cream",
    price: 17,
    image: soapSix,
    alt: "Woman holding a white tube of barrier hand cream to her shoulder",
  },
  {
    slug: "glow-serum",
    name: "Glow Serum",
    price: 29,
    image: soapSeven,
    alt: "Hand holding a glass serum dropper bottle",
  },
  {
    slug: "sun-veil",
    name: "Sun Veil",
    price: 27,
    image: soapEight,
    alt: "Hand holding a beige tube with a black cap",
  },
];

export function formatPrice(price: number) {
  return `€${price}`;
}
