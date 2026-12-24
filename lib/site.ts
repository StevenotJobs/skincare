export const SITE_NAME = "Lueur";

export const SITE_DESCRIPTION =
  "Minimalist skincare for skin that feels right. Discover Lueur cleansers, serums and moisturisers.";

export type NavLink = {
  label: string;
  href: string;
};

export const NAV_LINKS_LEFT: NavLink[] = [
  { label: "Shop", href: "/shop" },
  { label: "Our Story", href: "/our-story" },
  { label: "Ingredients", href: "/ingredients" },
];

export const NAV_LINKS_RIGHT: NavLink[] = [
  { label: "Results", href: "/results" },
  { label: "Contact", href: "/contact" },
  { label: "Cart", href: "/cart" },
];

export const SHOP_CATEGORIES_TOP: NavLink[] = [
  { label: "Brand", href: "/shop" },
  { label: "Make-up", href: "/shop" },
  { label: "Face", href: "/shop" },
  { label: "Hair", href: "/shop" },
];

export const SHOP_CATEGORIES_BOTTOM: NavLink[] = [
  { label: "Fragrances", href: "/shop" },
  { label: "Thumbnails", href: "/shop" },
  { label: "Gifts", href: "/shop" },
  { label: "Discounts", href: "/shop" },
];
