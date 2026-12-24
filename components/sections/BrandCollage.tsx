import OrbitCollage from "@/components/sections/OrbitCollage";
import { SITE_NAME } from "@/lib/site";

export default function BrandCollage() {
  return (
    <section
      aria-labelledby="brand-collage-heading"
      className="relative min-h-screen bg-surface max-md:min-h-[135vh]"
    >
      <h2 id="brand-collage-heading" className="sr-only">
        {SITE_NAME} brand statement
      </h2>

      <OrbitCollage />
    </section>
  );
}
