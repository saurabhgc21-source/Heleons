import { Seo } from "@/lib/seo";

export default function InnovationPage() {
  return (
    <>
      <Seo
        title="Innovation — Vitala Global"
        description="Discover Vitala Global's research and development approach for premium consumer healthcare."
      />
      <section className="bg-white py-28 lg:py-40">
        <div className="mx-auto max-w-[900px] px-6 lg:px-10">
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Innovation</p>
          <h1 className="mt-4 font-display text-5xl md:text-6xl">Research that respects the consumer.</h1>
          <p className="mt-8 text-pretty text-base text-muted-foreground md:text-lg">
            Our R&D centres in Geneva and Singapore run clinical and consumer studies that make every formulation more effective, safer and more compelling.
          </p>
          <div className="mt-12 space-y-6 text-sm leading-7 text-muted-foreground md:text-base">
            <p>
              We work with clinicians, pharmacists and product designers to develop category-leading formulas with a strong evidence base.
            </p>
            <p>
              Every product undergoes rigorous testing, quality review and consumer validation before it reaches the market.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
