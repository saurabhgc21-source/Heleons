import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Seo } from "@/lib/seo";
import { BRANDS } from "@/lib/brands";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return BRANDS.map((brand) => ({ slug: brand.slug }));
}

export default function BrandPage({ params }: Props) {
  const brand = BRANDS.find((item) => item.slug === params.slug);
  if (!brand) {
    notFound();
  }

  const brandImage = typeof brand.image === "string" ? brand.image : brand.image.src;

  return (
    <>
      <Seo
        title={`${brand.name} — ${brand.category} | Vitala Global`}
        description={brand.description}
        ogImage={brandImage}
      />

      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute inset-0 opacity-30">
          <img src={brandImage} alt={brand.name} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative z-10 mx-auto max-w-[1200px] px-6 py-24 lg:px-10 lg:py-32">
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/70">{brand.category}</p>
          <h1 className="mt-6 font-display text-5xl md:text-6xl">{brand.name}</h1>
          <p className="mt-6 max-w-3xl text-xl text-white/80 md:text-2xl">{brand.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/brands" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm text-white transition hover:bg-white/20">
              Back to brands
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-lime px-5 py-3 text-sm font-semibold text-ink transition hover:bg-lime-dim">
              Contact partnership team
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-28 lg:py-36">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Brand story</p>
              <p className="mt-6 text-lg text-muted-foreground">{brand.story}</p>
            </div>
            <div className="lg:col-span-8 space-y-10">
              <div className="rounded-3xl border border-black/10 bg-bone p-8">
                <h2 className="font-display text-4xl">Featured products</h2>
                <div className="mt-10 grid gap-6 lg:grid-cols-2">
                  {brand.products.map((product) => (
                    <div key={product.name} className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
                      <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">{product.tagline}</p>
                      <h3 className="mt-4 font-display text-3xl">{product.name}</h3>
                      <p className="mt-4 text-sm text-muted-foreground">{product.description}</p>
                      <div className="mt-6 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Price</p>
                          <p className="mt-2 text-3xl font-semibold text-ink">${product.priceUsd.toFixed(2)}</p>
                          <p className="text-sm text-muted-foreground">EUR {product.priceEur.toFixed(2)}</p>
                        </div>
                        <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-ink/90">
                          Request a quote
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
