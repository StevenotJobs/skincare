import Image from "next/image";
import Link from "next/link";
import GlassWindow from "@/components/ui/GlassWindow";
import { NAV_LINKS_LEFT, NAV_LINKS_RIGHT, SITE_NAME, type NavLink } from "@/lib/site";
import logo from "@/public/images/lueur-logo.svg";
import cart from "@/public/cart/cart.svg";

const navLinkClass =
  "text-[14px] leading-none font-medium tracking-[0.5px] text-white hover:underline hover:underline-offset-[5px] hover:decoration-1";

function NavLinks({ links }: { links: NavLink[] }) {
  return (
    <ul className="hidden items-center gap-9 md:flex">
      {links.map((link) => (
        <li key={link.href}>
          <Link href={link.href} className={navLinkClass} prefetch={false} aria-label={link.label}>
            {link.label === "Cart" ? (
              <Image src={cart} alt="Cart" className="h-auto w-[15px] invert" />
            ) : (
              link.label
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Hero() {
  return (
    <section className="hero relative isolate w-full overflow-hidden">
      <Image
        src="/images/hero.jpg"
        alt="Woman with curly hair and closed eyes, her face turned to warm sunlight against a deep blue sky"
        fill
        preload
        sizes="100vw"
        className="hero-photo"
      />

      <GlassWindow>
        <Image
          src="/images/hero.jpg"
          alt=""
          fill
          sizes="100vw"
          className="hero-frost-photo"
        />
      </GlassWindow>

      <div className="hero-scrim" aria-hidden="true" />

      <header className="absolute inset-x-0 top-0 z-20 h-[84px] px-9">
        <nav aria-label="Primary" className="relative flex h-full items-center justify-between">
          <NavLinks links={NAV_LINKS_LEFT} />

          <button
            type="button"
            className="-ml-2.5 flex h-11 w-11 flex-col items-center justify-center gap-[6px] text-white md:hidden"
            aria-label="Open menu"
          >
            <span className="block h-px w-[18px] bg-current" aria-hidden="true" />
            <span className="block h-px w-[18px] bg-current" aria-hidden="true" />
          </button>

          <Link
            href="/"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            <Image
              src={logo}
              alt={SITE_NAME}
              className="invert h-auto w-[116px]"
            />
          </Link>

          <NavLinks links={NAV_LINKS_RIGHT} />

          <Link href="/cart" className="md:hidden" prefetch={false} aria-label="Cart">
            <Image src={cart} alt="Cart" className="h-auto w-[15px] invert" />
          </Link>
        </nav>
      </header>

      <h1 className="absolute right-[38px] bottom-[60px] z-20 text-right text-[36px] leading-[36px] font-normal tracking-[-0.8px] text-white/85 md:text-[66px] md:leading-[60px] md:tracking-[-1.5px]">
        <span className="block">SKINCARE THAT</span>
        <span className="block">FEELS RIGHT</span>
        <span className="block">FOR YOU</span>
      </h1>
    </section>
  );
}
