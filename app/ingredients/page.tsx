import Image from "next/image";
import Link from "next/link";
import { NAV_LINKS_LEFT, NAV_LINKS_RIGHT, SITE_NAME } from "@/lib/site";
import logo from "@/public/images/lueur-logo.svg";
import cart from "@/public/cart/cart.svg";
import soapSixteen from "@/public/product assets/soap 16.png";
import soapSeventeen from "@/public/product assets/soap 17.png";
import soapEighteen from "@/public/product assets/soap 18.png";
import soapNineteen from "@/public/product assets/soap 19.png";
import soapTwenty from "@/public/product assets/soap 20.png";
import soapTwentyOne from "@/public/product assets/soap 21.png";
import { PRODUCTS, formatPrice } from "@/lib/products";
import type { Metadata } from "next";
import type { StaticImageData } from "next/image";
import ContactFooter from "@/components/sections/ContactFooter";

export const metadata: Metadata = {
  title: `Ingredients — ${SITE_NAME}`,
  description: "Ingredients chosen with purpose without unnecessary complexity.",
};

const navLinkClass =
  "text-[14px] leading-none font-medium tracking-[0.5px] text-primary hover:underline hover:underline-offset-[5px] hover:decoration-1";

function NavLinks({ links }: { links: typeof NAV_LINKS_LEFT | typeof NAV_LINKS_RIGHT }) {
  return (
    <ul className="hidden items-center gap-9 md:flex">
      {links.map((link) => (
        <li key={link.href}>
          <Link href={link.href} className={navLinkClass} prefetch={false} aria-label={link.label}>
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

type Ingredient = {
  name: string;
  description: string;
  image: StaticImageData;
};

const INGREDIENTS: Ingredient[] = [
  {
    name: "Hyaluronic Acid",
    description: "Draws surface moisture for a soft, plump-feeling finish.",
    image: soapSixteen,
  },
  {
    name: "Niacinamide",
    description: "Visibly balances tone and supports a smooth skin feel.",
    image: soapSeventeen,
  },
  {
    name: "Ceramides",
    description: "Reinforces the moisture barrier for lasting daily comfort.",
    image: soapEighteen,
  },
  {
    name: "Aloe Vera",
    description: "Cools and soothes dry skin with lightweight hydration.",
    image: soapNineteen,
  },
  {
    name: "Vitamin C",
    description: "Brings a fresh, radiant appearance to dull-looking skin.",
    image: soapTwenty,
  },
  {
    name: "Squalane",
    description: "Locks in weightless moisture without feeling heavy.",
    image: soapTwentyOne,
  },
];

function IngredientCard({ ingredient }: { ingredient: Ingredient }) {
  return (
    <div className="flex h-full flex-col">
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <Image
          src={ingredient.image}
          alt={ingredient.name}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex items-start justify-between gap-4 pt-3">
        <div>
          <h3 className="text-[14px] font-medium text-primary">{ingredient.name}</h3>
          <p className="text-[12px] leading-[1.5] text-muted mt-1">{ingredient.description}</p>
        </div>
        <button
          className="shrink-0 w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center text-[12px] leading-none"
          aria-label={`View ${ingredient.name}`}
        >
          →
        </button>
      </div>
    </div>
  );
}

export default function IngredientsPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section - light background */}
      <section className="relative min-h-[100svh] max-h-[800px] bg-surface overflow-hidden">
        {/* Header */}
        <header className="absolute inset-x-0 top-0 z-20 h-[84px] px-6 md:px-9">
          <nav aria-label="Primary" className="relative flex h-full items-center justify-between">
            <button
              type="button"
              className="-ml-2.5 flex h-11 w-11 flex-col items-center justify-center gap-[6px] text-primary md:hidden"
              aria-label="Open menu"
            >
              <span className="block h-px w-[18px] bg-current" aria-hidden="true" />
              <span className="block h-px w-[18px] bg-current" aria-hidden="true" />
            </button>

            <NavLinks links={NAV_LINKS_LEFT} />

            <Link
              href="/"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              <Image
                src={logo}
                alt={SITE_NAME}
                className="h-auto w-[116px]"
              />
            </Link>

            <NavLinks links={NAV_LINKS_RIGHT} />

            <Link href="/cart" className="md:hidden" prefetch={false} aria-label="Cart">
              <Image
                src={cart}
                alt="Cart"
                className="h-auto w-[15px]"
              />
            </Link>
          </nav>
        </header>

        {/* Hero content */}
        <div className="relative mx-auto max-w-[1440px] px-6 pt-24 pb-12 md:px-9 md:pt-32">
          {/* Top row: left text + right text */}
          <div className="flex flex-col gap-4 md:flex-row md:justify-between">
            <div>
              <p className="text-[14px] leading-[1.5] text-primary uppercase tracking-wider">
                Ingredients chosen with purpose
              </p>
              <p className="text-[14px] leading-[1.5] text-primary uppercase tracking-wider">
                without unnecessary complexity.
              </p>
            </div>
            <div className="md:text-right">
              <p className="text-[14px] leading-[1.5] text-primary uppercase tracking-wider">
                Carefully selected to support and
              </p>
              <p className="text-[14px] leading-[1.5] text-primary uppercase tracking-wider">
                nourish your skin every day.
              </p>
            </div>
          </div>

          {/* Center: circular image with targeting reticle */}
          <div className="flex justify-center my-12 md:my-16">
            <div className="relative w-[240px] h-[240px] md:w-[300px] md:h-[300px]">
              {/* Reticle circle */}
              <div className="absolute inset-0 rounded-full border border-primary/30" />
              {/* Diagonal lines with circle markers at the four corners */}
              <div className="absolute inset-0 rotate-45" aria-hidden="true">
                <div className="absolute left-1/2 top-0 h-12 w-px -translate-x-1/2 -translate-y-full bg-primary/30" />
                <div className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/60" />
                <div className="absolute left-1/2 bottom-0 h-12 w-px -translate-x-1/2 translate-y-full bg-primary/30" />
                <div className="absolute left-1/2 bottom-0 h-2 w-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-primary/60" />
                <div className="absolute top-1/2 left-0 h-px w-12 -translate-y-1/2 -translate-x-full bg-primary/30" />
                <div className="absolute top-1/2 left-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/60" />
                <div className="absolute top-1/2 right-0 h-px w-12 -translate-y-1/2 translate-x-full bg-primary/30" />
                <div className="absolute top-1/2 right-0 h-2 w-2 translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/60" />
              </div>
              {/* Circular image */}
              <div className="absolute inset-[40px] md:inset-[50px] rounded-full overflow-hidden">
                <Image
                  src={soapSixteen}
                  alt="A glass dropper bottle standing on a ceramic dish"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Bottom row: left text + button, right text + button */}
          <div className="flex flex-col gap-8 md:flex-row md:justify-between">
            <div>
              <p className="text-[14px] leading-[1.5] text-primary uppercase tracking-wider mb-1">
                Thoughtful skincare designed to bring
              </p>
              <p className="text-[14px] leading-[1.5] text-primary uppercase tracking-wider mb-4">
                balance and ease to every day.
              </p>
              <button className="border border-primary px-4 py-2 text-[12px] leading-none font-medium text-primary uppercase">
                EXPLORE
                <br />
                THE CARE
              </button>
            </div>
            <div className="md:text-right">
              <p className="text-[14px] leading-[1.5] text-primary uppercase tracking-wider mb-1">
                Thoughtful formulas created for simple,
              </p>
              <p className="text-[14px] leading-[1.5] text-primary uppercase tracking-wider mb-4">
                consistent daily care.
              </p>
              <button className="border border-primary px-4 py-2 text-[12px] leading-none font-medium text-primary uppercase">
                DISCOVER
                <br />
                THE RITUAL
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Ingredient Index Section */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-6">
          {/* Tabs */}
          <div className="flex flex-col md:flex-row items-center gap-4 mb-10">
            <button
              className="relative inline-flex items-center rounded-full border-2 border-muted bg-surface px-4 py-2 text-[12px] font-medium text-muted uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-primary"
              aria-pressed="true"
            >
              ALL
              <span className="absolute -top-1.5 -right-1.5 bg-primary text-on-primary rounded-full w-6 h-6 flex items-center justify-center text-[12px] font-medium">
                6
              </span>
            </button>
            <button className="text-[12px] font-medium text-muted uppercase hover:text-primary transition-colors">
              HYDRATE
            </button>
            <button className="text-[12px] font-medium text-muted uppercase hover:text-primary transition-colors">
              CALM
            </button>
            <button className="text-[12px] font-medium text-muted uppercase hover:text-primary transition-colors">
              BRIGHTEN
            </button>
            <button className="text-[12px] font-medium text-muted uppercase hover:text-primary transition-colors">
              PROTECT
            </button>
            <button
              className="md:ml-auto text-[12px] font-medium text-primary uppercase hover:underline hover:underline-offset-4"
            >
              INGREDIENT INDEX
            </button>
          </div>

          {/* Ingredient Grid - masonry layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 auto-rows-[300px] md:auto-rows-[340px]">
            <div className="md:row-start-1 md:row-span-2 md:col-start-1">
              <IngredientCard ingredient={INGREDIENTS[0]} />
            </div>
            <div className="md:row-start-1 md:col-start-2">
              <IngredientCard ingredient={INGREDIENTS[1]} />
            </div>
            <div className="md:row-start-1 md:col-start-3">
              <IngredientCard ingredient={INGREDIENTS[2]} />
            </div>
            <div className="md:row-start-2 md:col-start-3">
              <IngredientCard ingredient={INGREDIENTS[5]} />
            </div>
            <div className="md:row-start-2 md:row-span-2 md:col-start-2">
              <IngredientCard ingredient={INGREDIENTS[4]} />
            </div>
            <div className="md:row-start-3 md:col-start-1">
              <IngredientCard ingredient={INGREDIENTS[3]} />
            </div>
          </div>
        </div>
      </section>

      {/* HOW TO LAYER Section */}
      <section aria-labelledby="how-to-layer-heading" className="py-24 md:py-32 bg-surface">
        <div className="mx-auto max-w-[1440px] px-6 md:px-9">
          <header className="mb-12 flex flex-col gap-4 md:flex-row md:items-start md:justify-between md:gap-6">
            <h2
              id="how-to-layer-heading"
              className="text-[32px] leading-[1.02] font-normal tracking-[-0.025em] uppercase md:text-[44px] lg:text-[clamp(38px,4.4vw,64px)]"
            >
              HOW TO LAYER
            </h2>
            <p className="max-w-[260px] text-[12px] leading-[1.5] text-muted md:text-right">
              Apply from lightest to richest texture so each step settles comfortably.
            </p>
          </header>

          <ol className="grid grid-cols-1 divide-y divide-outline border-y border-outline md:grid-cols-4 md:divide-x md:divide-y-0">
            {[
              {
                number: "01",
                title: "CLEANSE",
                text: "Start with a gentle wash and lukewarm water to leave skin fresh and comfortable.",
              },
              {
                number: "02",
                title: "TREAT",
                text: "Press a few drops of water-light serum into damp skin for targeted hydration or glow.",
              },
              {
                number: "03",
                title: "MOISTURIZE",
                text: "Smooth on a ceramide or squalane cream to seal in moisture and soften dry areas.",
              },
              {
                number: "04",
                title: "PROTECT",
                text: "Finish every morning routine with broad-spectrum sun care as your final layer.",
              },
            ].map((step) => (
              <li key={step.number} className="py-8 md:px-7 md:pt-6 md:pb-10 md:first:pl-0 md:last:pr-0">
                <p className="text-[12px] leading-none text-muted">{step.number}</p>
                <h3 className="mt-12 text-[24px] leading-none font-normal tracking-[-0.01em] uppercase">
                  {step.title}
                </h3>
                <p className="mt-4 max-w-[280px] text-[12px] leading-[1.5] text-muted">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SHOP BY INGREDIENT Section */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6">
          <header className="flex items-center justify-between mb-12">
            <h2 className="text-[32px] leading-[1.02] font-normal tracking-[-0.025em] uppercase md:text-[44px]">
              <span className="block">SHOP BY</span>
              <span className="block">INGREDIENT</span>
            </h2>
            <Link
              href="/shop"
              prefetch={false}
              className="flex h-[88px] w-[88px] shrink-0 items-center justify-center rounded-full bg-primary text-center text-[12px] leading-[1.3] font-medium text-on-primary uppercase transition-colors hover:bg-outline-dark"
            >
              VIEW ALL →
            </Link>
          </header>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PRODUCTS.slice(6, 9).map((product) => (
              <div key={product.slug} className="flex flex-col">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-start justify-between gap-4 pt-4">
                  <div>
                    <h3 className="text-[14px] font-medium">{product.name}</h3>
                    <p className="text-[12px] font-mono text-primary mt-1">{formatPrice(product.price)}</p>
                  </div>
                  <button
                    className="shrink-0 w-8 h-8 rounded-full bg-primary text-[12px] leading-none text-on-primary flex items-center justify-center"
                    aria-label={`View ${product.name}`}
                  >
                    →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <ContactFooter />
    </main>
  );
}
