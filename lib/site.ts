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
  { label: "Bright Balance Toner", href: "/shop/bright-balance-toner" },
  { label: "Foam Cleanser", href: "/shop/foam-cleanser" },
  { label: "Body Cleanser", href: "/shop/body-cleanser" },
];

export const SHOP_CATEGORIES_BOTTOM: NavLink[] = [
  { label: "Barrier Hand Cream", href: "/shop/barrier-hand-cream" },
  { label: "Sun Veil", href: "/shop/sun-veil" },
  { label: "Amber Renewal Essence", href: "/shop" },
  { label: "Daily Calm Body Lotion", href: "/shop" },
];
