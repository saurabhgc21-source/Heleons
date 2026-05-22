import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Seo } from "@/lib/seo";
import { BRANDS } from "@/lib/brands";

export default function BrandsPage() {
  return (
    <>
      <Seo
        title="Our brands — Vitala Global"
        description="Explore the Vitala Global portfolio of consumer healthcare brands across vitamins, skincare, oral care, sleep and children's nutrition."
      />

      <section className="bg-white py-28 lg:py-40">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
          <div className="mb-16">
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Our brands</p>
            <h1 className="mt-4 font-display text-5xl md:text-6xl">A curated portfolio of category-leading healthcare brands.</h1>
            <p className="mt-6 max-w-2xl text-pretty text-base text-muted-foreground md:text-lg">
              Discover our brand stories, signature products and commercial proposition for pharmacy, retail and distribution partners.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {BRANDS.map((brand) => (
              <Link
                key={brand.slug}
                href={`/brands/${brand.slug}`}
                className="group block overflow-hidden rounded-3xl border border-black/10 bg-bone p-6 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mb-4 inline-flex items-center gap-3 rounded-full bg-white/90 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: brand.accent }} />
                  {brand.category}
                </div>
                <h2 className="font-display text-3xl">{brand.name}</h2>
                <p className="mt-3 text-sm text-muted-foreground">{brand.short}</p>
                <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink">
                  Explore brand
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
