import Image from "next/image";
import Link from "next/link";
import ContactForm, {
  type ContactField,
  type ContactState,
} from "@/components/ui/ContactForm";
import { SITE_NAME } from "@/lib/site";
import logo from "@/public/images/lueur-logo.svg";

type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

type FooterColumn = {
  title: string;
  links: FooterLink[];
};

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Products",
    links: [
      { label: "Products", href: "/shop" },
      { label: "Cleansing Gel", href: "/shop" },
      { label: "Skincare", href: "/shop" },
      { label: "Body care", href: "/shop" },
      { label: "Gift cards", href: "/shop" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "Our Story", href: "/our-story" },
      { label: "Ingredients", href: "/ingredients" },
      { label: "Results", href: "/results" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "Shipping & delivery", href: "/contact" },
      { label: "Returns", href: "/contact" },
      { label: "FAQ", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/contact" },
      { label: "Terms & conditions", href: "/contact" },
      { label: "Cookie policy", href: "/contact" },
    ],
  },
  {
    title: "Social",
    links: [
      { label: "TikTok", href: "https://www.tiktok.com", external: true },
      { label: "Instagram", href: "https://www.instagram.com", external: true },
      { label: "LinkedIn", href: "https://www.linkedin.com", external: true },
      { label: "WhatsApp", href: "https://wa.me", external: true },
    ],
  },
];

const LEGAL_LINKS: FooterLink[] = [
  { label: "Privacy Policy", href: "/contact" },
  { label: "Terms & Conditions", href: "/contact" },
  { label: "Cookie Policy", href: "/contact" },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[0-9+()\-\s.]{6,30}$/;

async function submitContact(
  _prevState: ContactState,
  formData: FormData,
): Promise<ContactState> {
  "use server";

  const read = (key: ContactField) => {
    const value = formData.get(key);
    return typeof value === "string" ? value.trim() : "";
  };

  const values: Record<ContactField, string> = {
    name: read("name"),
    email: read("email"),
    phone: read("phone"),
    social: read("social"),
    message: read("message"),
  };

  const errors: Partial<Record<ContactField, string>> = {};

  if (!values.name) {
    errors.name = "Please add your name.";
  } else if (values.name.length > 100) {
    errors.name = "Name must be 100 characters or fewer.";
  }

  if (!values.email) {
    errors.email = "Please add your email.";
  } else if (values.email.length > 254 || !EMAIL_PATTERN.test(values.email)) {
    errors.email = "Please add a valid email address.";
  }

  if (!values.phone) {
    errors.phone = "Please add your phone number.";
  } else if (!PHONE_PATTERN.test(values.phone)) {
    errors.phone = "Please add a valid phone number.";
  }

  if (values.social.length > 150) {
    errors.social = "Handle must be 150 characters or fewer.";
  }

  if (values.message.length > 2000) {
    errors.message = "Message must be 2000 characters or fewer.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Please check the fields above.",
      errors,
      values,
    };
  }

  return {
    status: "success",
    message: "Thanks. We will be in touch soon.",
    errors: {},
    values: { name: "", email: "", phone: "", social: "", message: "" },
  };
}

const footerLinkClass =
  "text-[12px] leading-[18px] text-muted-dark hover:text-on-primary hover:underline hover:underline-offset-4 hover:decoration-1";

function FooterLinkItem({ link }: { link: FooterLink }) {
  if (link.external) {
    return (
      <Link
        href={link.href}
        prefetch={false}
        target="_blank"
        rel="noopener noreferrer"
        className={footerLinkClass}
      >
        {link.label}
      </Link>
    );
  }

  return (
    <Link href={link.href} prefetch={false} className={footerLinkClass}>
      {link.label}
    </Link>
  );
}

export default function ContactFooter() {
  return (
    <section
      aria-labelledby="contact-heading"
      className="bg-primary text-on-primary"
    >
      <div className="mx-auto max-w-[1440px] px-6 pt-16 pb-6 md:px-9 md:pt-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.32fr)] lg:gap-x-12">
          <div className="flex flex-col gap-12">
            <h2
              id="contact-heading"
              className="text-[32px] leading-[1.02] font-normal tracking-[-0.025em] uppercase md:text-[44px] lg:text-[clamp(38px,4.4vw,64px)]"
            >
              <span className="block">We&apos;re here</span>
              <span className="block">to help</span>
            </h2>

            <Image
              src={logo}
              alt={SITE_NAME}
              className="invert h-auto w-[150px] lg:mt-auto"
            />
          </div>

          <ContactForm action={submitContact} />
        </div>

        <footer className="mt-16 md:mt-24">
          <div className="border-t border-outline-dark py-10 md:py-12">
            <nav
              aria-label="Footer"
              className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5"
            >
              {FOOTER_COLUMNS.map((column) => (
                <div key={column.title}>
                  <h3 className="text-[12px] leading-none font-medium tracking-[0.6px] uppercase">
                    {column.title}
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {column.links.map((link) => (
                      <li key={link.label}>
                        <FooterLinkItem link={link} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>

          <div className="flex flex-col gap-4 border-t border-outline-dark py-6 text-[12px] leading-[18px] text-muted-dark sm:flex-row sm:items-center sm:justify-between">
            <p>
              &copy; 2026 {SITE_NAME}. All rights reserved.
            </p>
            <ul className="flex flex-wrap gap-x-8 gap-y-2">
              {LEGAL_LINKS.map((link) => (
                <li key={link.label}>
                  <FooterLinkItem link={link} />
                </li>
              ))}
            </ul>
          </div>
        </footer>
      </div>
    </section>
  );
}
