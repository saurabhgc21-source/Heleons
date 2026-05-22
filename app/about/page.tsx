import { Seo } from "@/lib/seo";

export default function AboutPage() {
  return (
    <>
      <Seo
        title="About — Vitala Global"
        description="Vitala Global is a premium consumer healthcare portfolio built for pharmacies, retailers and distributors worldwide."
      />
      <section className="bg-white py-28 lg:py-40">
        <div className="mx-auto max-w-[900px] px-6 lg:px-10">
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">About us</p>
          <h1 className="mt-4 font-display text-5xl md:text-6xl">A global healthcare ecosystem built on evidence, design and partnership.</h1>
          <p className="mt-8 text-pretty text-base text-muted-foreground md:text-lg">
            Vitala Global brings together category-leading consumer healthcare brands across vitamins, skincare, oral health, sleep support and children's nutrition. We deliver premium formulations, trusted quality systems and global distribution partnerships.
          </p>
          <div className="mt-12 space-y-6 text-sm leading-7 text-muted-foreground md:text-base">
            <p>
              Our mission is to make everyday health more accessible, better designed and clinically grounded. We work with pharmacies, retailers and distributors to help bring trusted products to consumers in markets around the world.
            </p>
            <p>
              Every brand in our portfolio is created with a sharp focus on efficacy, transparency and sustainability. From research labs to retail shelves, we build products for modern lives.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
