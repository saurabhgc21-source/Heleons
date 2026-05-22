import { Seo } from "@/lib/seo";

export default function SustainabilityPage() {
  return (
    <>
      <Seo
        title="Sustainability — Vitala Global"
        description="Learn about Vitala Global's sustainable sourcing, packaging and operations for consumer healthcare."
      />
      <section className="bg-white py-28 lg:py-40">
        <div className="mx-auto max-w-[900px] px-6 lg:px-10">
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Sustainability</p>
          <h1 className="mt-4 font-display text-5xl md:text-6xl">Sustainability across every brand.</h1>
          <p className="mt-8 text-pretty text-base text-muted-foreground md:text-lg">
            Our portfolio is built on responsible sourcing, recyclable packaging and supply chain transparency.
          </p>
          <div className="mt-12 space-y-6 text-sm leading-7 text-muted-foreground md:text-base">
            <p>
              We prioritise renewable energy, low-waste manufacturing and ethically sourced ingredients to support better lives and better business.
            </p>
            <p>
              Our brands are designed to balance performance with sustainability for global retail partners and consumers.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
