import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, ChevronRight, Quote } from "lucide-react";
import { BRANDS, getBrand, getBrandImage, type Brand, type Product } from "@/lib/brands";
import { OrderModal } from "@/components/site/OrderModal";
import { Reveal } from "@/components/site/Reveal";
import { Seo } from "@/lib/seo";

export const Route = createFileRoute("/brands/$slug")({
  component: BrandPage,
  loader: ({ params }) => {
    const brand = getBrand(params.slug);
    if (!brand) throw notFound();
    return { brand };
  },
});

function BrandPage() {
  const { brand } = Route.useLoaderData() as { brand: Brand };
  const brandImage = getBrandImage(brand.image);
  const [openOrder, setOpenOrder] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [quantities, setQuantities] = useState<Record<string, number>>(
    () => Object.fromEntries(brand.products.map((product) => [product.name, 1])),
  );

  const handleQuantity = (product: Product, delta: number) => {
    setQuantities((prev) => {
      const current = prev[product.name] ?? 1;
      return { ...prev, [product.name]: Math.max(1, current + delta) };
    });
  };

  const handleOrder = (product: Product) => {
    setActiveProduct(product);
    setOpenOrder(true);
  };

  return (
    <>
      <Seo
        title={`${brand.name} — ${brand.category} | Vitala Global`}
        description={brand.description}
        ogImage={brandImage}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Brand",
          name: brand.name,
          description: brand.description,
          slogan: brand.tagline,
          parentOrganization: { "@type": "Organization", name: "Vitala Global" },
          keywords: brand.keywords.join(", "),
        }}
      />

      {/* HERO */}
      <section className="relative h-[100svh] min-h-[640px] overflow-hidden bg-ink text-white">
        <video
          src={brand.heroVideo}
          poster={brandImage}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/80" />
        <div className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-between px-6 pb-20 pt-32 lg:px-10 lg:pb-28">
          <nav className="flex items-center gap-2 text-xs text-white/70">
            <Link to="/" className="hover:text-white">Vitala</Link>
            <ChevronRight className="h-3 w-3" />
            <Link to="/brands" className="hover:text-white">Brands</Link>
            <ChevronRight className="h-3 w-3" />
            <span>{brand.name}</span>
          </nav>
          <div>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.18em] backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: brand.accent }} />
              {brand.category}
            </p>
            <h1 className="font-display text-[14vw] leading-[0.9] tracking-tight md:text-[10vw] lg:text-[8vw]">
              {brand.name}
            </h1>
            <p className="mt-6 max-w-2xl font-display text-2xl text-white/90 md:text-3xl">
              {brand.tagline}
            </p>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="bg-white py-28 lg:py-40">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 lg:grid-cols-12 lg:px-10">
          <Reveal className="lg:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Brand story</p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-8">
            <p className="font-display text-4xl leading-[1.1] text-balance md:text-5xl">
              {brand.description}
            </p>
            <p className="mt-10 max-w-2xl text-pretty text-muted-foreground md:text-lg">
              {brand.story}
            </p>
          </Reveal>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="border-y border-black/5 bg-bone py-20">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <Reveal>
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Product categories</p>
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-md bg-black/10 md:grid-cols-4">
            {brand.categories.map((c, i) => (
              <Reveal key={c} delay={i * 0.05}>
                <div className="group flex h-full items-end justify-between bg-bone p-8 transition-colors hover:bg-white">
                  <span className="font-display text-2xl md:text-3xl">{c}</span>
                  <ArrowUpRight className="h-5 w-5 opacity-30 transition-opacity group-hover:opacity-100" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SHOWCASE */}
      <section className="bg-white py-28 lg:py-36">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <Reveal>
            <div className="flex items-end justify-between gap-8">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Featured products</p>
                <h2 className="mt-3 font-display text-5xl leading-[1] md:text-6xl">Signature products.</h2>
              </div>
            </div>
          </Reveal>

          <div className="mt-16 grid gap-10 lg:grid-cols-2">
            {brand.products.map((p, i) => (
              <Reveal key={p.name} delay={(i % 2) * 0.08}>
                <div className="group overflow-hidden rounded-[2rem] border border-black/10 bg-white shadow-xl transition-transform duration-500 hover:-translate-y-1 hover:shadow-2xl">
                  <div className="grid gap-6 lg:grid-cols-[1.3fr_0.9fr]">
                    <div className="relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent" />
                      <img src={brandImage} alt={p.name} loading="lazy" className="h-full w-full min-h-[320px] object-cover transition duration-700 group-hover:scale-105" />
                    </div>
                    <div className="flex flex-col justify-between gap-6 p-8">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{p.tagline}</p>
                        <h3 className="mt-4 font-display text-4xl leading-[1.05] text-ink md:text-5xl">{p.name}</h3>
                        <p className="mt-4 text-sm text-muted-foreground md:text-base">{p.description}</p>
                      </div>
                      <div className="grid gap-4">
                        <div className="rounded-3xl bg-bone p-5">
                          <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Price</p>
                          <p className="mt-3 text-3xl font-semibold text-ink">${p.priceUsd.toFixed(2)}</p>
                          <p className="mt-1 text-sm text-muted-foreground">EUR {p.priceEur.toFixed(2)}</p>
                        </div>
                        <div className="rounded-3xl bg-bone p-5">
                          <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Quantity</p>
                          <div className="mt-4 inline-flex items-center gap-3 rounded-full border border-black/10 bg-white p-1">
                            <button
                              type="button"
                              onClick={() => handleQuantity(p, -1)}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-xl font-semibold text-ink transition hover:bg-black/5"
                            >
                              –
                            </button>
                            <span className="w-14 text-center text-lg font-semibold text-ink">{quantities[p.name]}</span>
                            <button
                              type="button"
                              onClick={() => handleQuantity(p, 1)}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-xl font-semibold text-ink transition hover:bg-black/5"
                            >
                              +
                            </button>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleOrder(p)}
                          className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-ink/90"
                        >
                          Submit order
                          <ArrowUpRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <OrderModal
        open={openOrder}
        onOpenChange={(open) => {
          setOpenOrder(open);
          if (!open) setActiveProduct(null);
        }}
        brandName={brand.name}
        product={activeProduct}
        quantity={activeProduct ? quantities[activeProduct.name] : 1}
      />

      {/* TESTIMONIAL */}
      <section className="bg-ink py-28 text-white lg:py-36">
        <div className="mx-auto max-w-[1100px] px-6 text-center lg:px-10">
          <Reveal>
            <Quote className="mx-auto h-8 w-8 text-lime" />
            <blockquote className="mt-8 font-display text-4xl leading-[1.15] md:text-6xl">
              "{brand.name} sits in our top three recommended brands for everyday {brand.category.toLowerCase()} — formulations that pharmacists trust."
            </blockquote>
            <p className="mt-8 text-sm text-white/60">Verified retail partner · Europe</p>
          </Reveal>
        </div>
      </section>

      {/* INQUIRY CTA */}
      <section className="bg-lime">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-6 py-24 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-32">
          <Reveal>
            <p className="text-[10px] uppercase tracking-[0.2em] text-ink/60">Get in touch</p>
            <h2 className="mt-3 font-display text-5xl leading-[1] text-ink md:text-7xl">
              Bring {brand.name} to your market.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col justify-end">
            <p className="text-ink/80 md:text-lg">
              For retailers, pharmacies, distributors and private-label partners — request a quotation, full product catalogue or sample pack from our partnership team.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-white hover:bg-ink/85">
                Request a quote <ArrowUpRight className="h-4 w-4 hover-arrow" />
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3 text-sm font-medium text-ink hover:bg-ink hover:text-white">
                General inquiry
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* OTHER BRANDS */}
      <section className="bg-bone py-24">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <Reveal>
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Explore the family</p>
            <h3 className="mt-3 font-display text-4xl md:text-5xl">Other brands by Vitala</h3>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {BRANDS.filter((b) => b.slug !== brand.slug).map((b) => {
              const otherBrandImage = getBrandImage(b.image);
              return (
                <Link key={b.slug} to="/brands/$slug" params={{ slug: b.slug }} className="group block overflow-hidden rounded-md bg-white ring-1 ring-black/5 transition-all hover:-translate-y-1 hover:shadow-xl">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={otherBrandImage} alt={b.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-5">
                  <p className="font-display text-2xl">{b.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{b.category}</p>
                </div>
              </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
