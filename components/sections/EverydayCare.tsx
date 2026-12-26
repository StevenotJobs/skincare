import Image from "next/image";
import Link from "next/link";
import {
  SHOP_CATEGORIES_BOTTOM,
  SHOP_CATEGORIES_TOP,
  type NavLink,
} from "@/lib/site";
import soapOne from "@/public/product assets/soap 1.png";
import soapTwo from "@/public/product assets/soap 2.png";

const categoryLinkClass =
  "text-[12px] leading-5 font-medium tracking-[0.6px] whitespace-nowrap text-muted uppercase hover:text-primary hover:underline hover:underline-offset-4 hover:decoration-1";

function CategoryList({ links }: { links: NavLink[] }) {
  return (
    <ul className="space-y-3 text-center">
      {links.map((link) => (
        <li key={link.label}>
          <Link href={link.href} className={categoryLinkClass} prefetch={false}>
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function EverydayCare() {
  return (
    <section
      aria-labelledby="everyday-care-heading"
      className="bg-surface px-6 py-14 md:px-12 md:py-20"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-y-12 lg:grid-cols-[minmax(0,1fr)_auto_320px] lg:gap-x-6 lg:gap-y-0 xl:grid-cols-[minmax(0,1fr)_auto_420px] xl:gap-x-12">
        <div className="flex flex-col">
          <h2
            id="everyday-care-heading"
            className="text-[32px] leading-[1.02] font-normal tracking-[-0.025em] uppercase md:text-[44px] lg:text-[clamp(38px,4.4vw,64px)]"
          >
            <span className="block">Everything you</span>
            <span className="block">need for</span>
            <span className="block">everyday care</span>
          </h2>

          <Image
            src={soapOne}
            alt="Two hands holding a beige pump bottle of body wash against a soft grey background"
            sizes="(min-width: 640px) 400px, 100vw"
            className="mt-8 h-auto w-full max-w-[400px] md:mt-10 xl:ml-10"
          />

          <p className="mt-8 max-w-[250px] text-[13px] leading-[1.5] text-muted md:mt-12 lg:mt-16">
            Discover skincare, body care, haircare and beauty essentials
            selected for your everyday routine.
          </p>
        </div>

        <nav
          aria-label="Shop categories"
          className="flex flex-col items-center lg:w-full lg:pt-5"
        >
          <CategoryList links={SHOP_CATEGORIES_TOP} />

          <Link
            href="/shop/glow-serum"
            prefetch={false}
            className="mt-8 flex h-[104px] w-[104px] flex-col items-center justify-center gap-1 self-center rounded-full bg-primary text-center text-[12px] leading-none font-medium tracking-[0.6px] text-on-primary uppercase transition-colors hover:bg-outline-dark focus-visible:outline-primary"
          >
            Glow Serum
            <span aria-hidden="true">&rarr;</span>
          </Link>

          <CategoryList links={SHOP_CATEGORIES_BOTTOM} />
        </nav>

        <Image
          src={soapTwo}
          alt="Woman in a grey robe applying cream to her cheek"
          sizes="(min-width: 1280px) 420px, (min-width: 1024px) 320px, 100vw"
          className="h-auto w-full max-w-[420px] lg:ml-auto lg:pt-12 xl:pt-16"
        />
      </div>
    </section>
  );
}
