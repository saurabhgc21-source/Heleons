import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { VideoHero } from "@/components/site/VideoHero";
import { Reveal } from "@/components/site/Reveal";
import { Seo } from "@/lib/seo";
import { BRANDS } from "@/lib/brands";

const STATS = [
  { k: "38", v: "markets worldwide" },
  { k: "5", v: "category-leading brands" },
  { k: "1.2B", v: "products shipped yearly" },
  { k: "92%", v: "renewable energy" },
];

export default function Home() {
  return (
    <>
      <Seo
        title="Vitala Global — Better everyday health, with humanity"
        description="Vitala Global is a family of trusted consumer healthcare brands in vitamins, skincare, oral health, sleep and children's nutrition."
      />

      <VideoHero
        eyebrow="Vitala Global · Consumer Healthcare"
        videoSrc="https://videos.pexels.com/video-files/4124482/4124482-uhd_2560_1440_25fps.mp4"
        title={
          <>
            Better everyday
            <br />health, with <em className="italic text-lime not-italic font-display">humanity.</em>
          </>
        }
        subtitle="A family of five trusted consumer healthcare brands built for pharmacies, retailers and distributors."
      />

      <section className="border-y border-black/5 bg-bone">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 divide-x divide-black/10 px-6 lg:grid-cols-4 lg:px-10">
          {STATS.map((stat) => (
            <Reveal key={stat.v} className="px-6 py-10 first:pl-0">
              <p className="font-display text-5xl tracking-tight md:text-6xl">{stat.k}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">{stat.v}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white py-28 lg:py-40">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Who we are</p>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-8">
              <p className="font-display text-4xl leading-[1.1] text-balance md:text-6xl lg:text-7xl">
                Five brands. One belief — that everyday health should be <span className="text-lime-dim">accessible, evidence-led and beautifully made.</span>
              </p>
              <div className="mt-12 grid gap-8 md:grid-cols-2">
                <p className="text-pretty text-base text-muted-foreground md:text-lg">
                  Vitala Global was founded to bring clinical-grade consumer healthcare to households that demand more — better ingredients, better evidence, better design.
                </p>
                <p className="text-pretty text-base text-muted-foreground md:text-lg">
                  We partner with pharmacies, retailers and distributors who share our standards. Every product is formulated, manufactured and tested under one quality system.
                </p>
              </div>
              <Link href="/about" className="group mt-10 inline-flex items-center gap-2 text-sm font-medium">
                Read our story
                <ArrowUpRight className="h-4 w-4 hover-arrow" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-ink py-28 text-white lg:py-40">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="flex items-end justify-between gap-8">
            <Reveal>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">Our brands</p>
              <h2 className="mt-3 font-display text-5xl leading-[1] md:text-7xl">A portfolio built on trust.</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link href="/brands" className="group hidden items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm hover:bg-white hover:text-ink md:inline-flex">
                All brands <ArrowUpRight className="h-4 w-4 hover-arrow" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {BRANDS.map((brand) => {
              const brandImage = typeof brand.image === "string" ? brand.image : brand.image.src;

              return (
                <Reveal key={brand.slug} delay={0.06}>
                  <Link href={`/brands/${brand.slug}`} className="group block overflow-hidden rounded-md bg-white/[0.03] ring-1 ring-white/10 transition-all hover:ring-white/30">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={brandImage}
                        alt={`${brand.name} — ${brand.category}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent" />
                      <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.15em] backdrop-blur">
                        <span className="h-1.5 w-1.5 rounded-full" style={{ background: brand.accent }} />
                        {brand.category}
                      </div>
                    </div>
                    <div className="flex items-start justify-between gap-4 p-6">
                    <div>
                      <p className="font-display text-3xl">{brand.name}</p>
                      <p className="mt-1 text-sm text-white/60">{brand.tagline}</p>
                    </div>
                    <ArrowUpRight className="h-5 w-5 opacity-50 transition-all group-hover:opacity-100 group-hover:translate-x-1" />
                  </div>
                </Link>
              </Reveal>
            )})}
          </div>
        </div>
      </section>

      <section className="bg-lime">
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
          <Reveal>
            <p className="text-[10px] uppercase tracking-[0.2em] text-ink/60">For partners</p>
            <h2 className="mt-3 max-w-4xl font-display text-5xl leading-[1] text-ink md:text-7xl">Looking to bring our brands to your market?</h2>
            <p className="mt-6 max-w-xl text-ink/80">
              We work with pharmacies, retailers and distributors worldwide. Tell us a little about you and our partnership team will be in touch within 48 hours.
            </p>
            <Link href="/contact" className="group mt-10 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-white hover:bg-ink/85">
              Request a quotation
              <ArrowUpRight className="h-4 w-4 hover-arrow" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
