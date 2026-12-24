import type { Metadata } from "next";
import EverydayCare from "@/components/sections/EverydayCare";
import Hero from "@/components/sections/Hero";
import ExploreEssentials from "@/components/sections/ExploreEssentials";
import BrandCollage from "@/components/sections/BrandCollage";
import ContactFooter from "@/components/sections/ContactFooter";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: `${SITE_NAME} — Skincare that feels right for you`,
  description: SITE_DESCRIPTION,
};

export default function Home() {
  return (
    <main>
      <Hero />
      <EverydayCare />
      <ExploreEssentials />
      <BrandCollage />
      <ContactFooter />
    </main>
  );
}
