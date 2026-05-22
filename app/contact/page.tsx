import { Seo } from "@/lib/seo";

export default function ContactPage() {
  return (
    <>
      <Seo
        title="Contact — Vitala Global"
        description="Contact Vitala Global for distribution, partnership and wholesale inquiries."
      />
      <section className="bg-white py-28 lg:py-40">
        <div className="mx-auto max-w-[900px] px-6 lg:px-10">
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Contact</p>
          <h1 className="mt-4 font-display text-5xl md:text-6xl">Partner with Vitala Global.</h1>
          <p className="mt-8 text-pretty text-base text-muted-foreground md:text-lg">
            Reach out to discuss distribution, retail partnerships or private label opportunities for our healthcare brands.
          </p>
          <div className="mt-12 space-y-6 text-sm leading-7 text-muted-foreground md:text-base">
            <p>
              Email: <a href="mailto:partners@vitala.global" className="text-ink underline">partners@vitala.global</a>
            </p>
            <p>
              Office locations: Geneva · Singapore · São Paulo · Seoul
            </p>
            <p>
              For urgent wholesale requests, please include your company name, market and annual volume estimate.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
