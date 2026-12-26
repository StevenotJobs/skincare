import Image from "next/image";
import Link from "next/link";
import { PRODUCTS, formatPrice, type Product } from "@/lib/products";

function ProductCard({ product, sizes }: { product: Product; sizes: string }) {
  return (
    <Link href={`/shop/${product.slug}`} prefetch={false} className="group block">
      <div className="overflow-hidden">
        <Image
          src={product.image}
          alt={product.alt}
          sizes={sizes}
          className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-3 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-[14px] leading-5 font-medium text-primary group-hover:underline group-hover:underline-offset-4 group-hover:decoration-1">
            {product.name}
          </h3>
          <p className="mt-1 font-mono text-[12px] leading-none text-muted">
            {formatPrice(product.price)}
          </p>
        </div>
        <span
          aria-hidden="true"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-[14px] leading-none text-on-primary transition-colors group-hover:bg-outline-dark"
        >
          &rarr;
        </span>
      </div>
    </Link>
  );
}

export default function ExploreEssentials() {
  const [toner, cleanser, body, handCream, serum, sunVeil] = PRODUCTS;

  return (
    <section
      aria-labelledby="explore-essentials-heading"
      className="mx-auto max-w-[1440px] bg-surface px-6 py-16 md:px-9 md:py-28"
    >
      <header className="flex items-center justify-between gap-6">
        <h2
          id="explore-essentials-heading"
          className="text-[32px] leading-[1.02] font-normal tracking-[-0.025em] uppercase md:text-[44px] lg:text-[clamp(38px,4.4vw,64px)]"
        >
          Explore our
          <span className="block">essentials</span>
        </h2>
        <Link
          href="/shop"
          prefetch={false}
          className="flex h-[104px] w-[104px] shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-[12px] leading-none font-medium tracking-[0.6px] text-on-primary uppercase transition-colors hover:bg-outline-dark focus-visible:outline-primary md:h-[126px] md:w-[126px]"
        >
          View more
          <span aria-hidden="true">&rarr;</span>
        </Link>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-x-9 gap-y-12 sm:grid-cols-2 lg:mt-14 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <ProductCard
            product={toner}
            sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"
          />
        </div>
        <div className="lg:col-span-4">
          <ProductCard
            product={cleanser}
            sizes="(min-width: 1024px) 32vw, (min-width: 640px) 50vw, 100vw"
          />
        </div>
        <div className="lg:col-span-3">
          <ProductCard
            product={body}
            sizes="(min-width: 1024px) 24vw, (min-width: 640px) 50vw, 100vw"
          />
        </div>
      </div>

      <p className="mx-auto mt-14 mb-2 max-w-[200px] text-center text-[12px] leading-[18px] text-muted">
        Discover the beauty essentials everyone&apos;s loving right now.
      </p>

      <div className="grid grid-cols-1 gap-x-9 gap-y-12 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-4">
          <ProductCard
            product={handCream}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          />
        </div>
        <div className="lg:col-span-4">
          <ProductCard
            product={serum}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          />
        </div>
        <div className="lg:col-span-4">
          <ProductCard
            product={sunVeil}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          />
        </div>
      </div>
    </section>
  );
}
