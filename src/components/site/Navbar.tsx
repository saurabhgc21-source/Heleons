"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BRANDS, type Brand } from "@/lib/brands";

const NAV = [
  { label: "About", to: "/about" },
  { label: "Brands", to: "/brands", mega: true },
  { label: "Innovation", to: "/innovation" },
  { label: "Sustainability", to: "/sustainability" },
  { label: "Contact", to: "/contact" },
];

const groupedBrandsByCategory = BRANDS.reduce<Record<string, Brand[]>>((acc, brand) => {
  acc[brand.category] ??= [];
  acc[brand.category].push(brand);
  return acc;
}, {});

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || megaOpen
          ? "bg-white/90 backdrop-blur-xl border-b border-black/5 text-ink"
          : "bg-transparent text-white"
      }`}
      onMouseLeave={() => setMegaOpen(false)}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-6 lg:px-10">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="grid h-7 w-7 place-items-center rounded-sm bg-ink text-white font-display text-lg leading-none">v</span>
          <span className={`font-display text-2xl tracking-tight transition-colors duration-500 ${
            scrolled || megaOpen ? "text-ink" : "text-white"
          }`}>vitala</span>
          <span className={`ml-1 hidden text-[10px] uppercase tracking-[0.2em] transition-colors duration-500 md:inline ${
            scrolled || megaOpen ? "text-muted-foreground" : "text-white/70"
          }`}>Global</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => {
            const active = pathname === item.to || (item.to === "/brands" && pathname?.startsWith("/brands"));
            return (
              <div
                key={item.to}
                className="relative"
                onMouseEnter={() => setMegaOpen(item.mega ?? false)}
              >
                <Link
                  href={item.to}
                  className={`nav-link ${scrolled || megaOpen ? "text-ink/80 hover:text-ink" : "text-white/80 hover:text-white"} ${active ? "active text-ink" : ""}`}
                >
                  {item.label}
                </Link>
              </div>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/contact"
            className="nav-cta"
          >
            Request a quote
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <button
          aria-label="Open menu"
          className={`lg:hidden transition-colors duration-500 ${
            scrolled || megaOpen ? "text-ink" : "text-white"
          }`}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {megaOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
            className="hidden border-t border-black/5 bg-white lg:block"
          >
            <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-8 px-6 py-10 lg:px-10">
              <div className="col-span-3">
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Our brands</p>
                <h3 className="mt-3 font-display text-3xl text-balance">A family of brands trusted in 38 markets.</h3>
                <Link
                  href="/brands"
                  className="group mt-6 inline-flex items-center gap-2 text-sm font-medium"
                >
                  See all brands
                  <ArrowUpRight className="h-4 w-4 hover-arrow" />
                </Link>
              </div>
              <div className="col-span-9 grid gap-8 lg:grid-cols-3">
                {Object.entries(groupedBrandsByCategory).map(([category, brands]) => (
                  <div key={category} className="space-y-4 rounded-3xl bg-bone p-6 shadow-sm">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{category}</p>
                    <div className="space-y-3">
                      {brands.map((brand) => (
                        <Link
                          key={brand.slug}
                          href={`/brands/${brand.slug}`}
                          onClick={() => setMegaOpen(false)}
                          className="group block rounded-2xl border border-black/10 bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-lg"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div>
                              <p className="font-display text-base">{brand.name}</p>
                              <p className="text-xs text-muted-foreground">{brand.short}</p>
                            </div>
                            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-black/5 bg-white lg:hidden"
          >
            <div className="space-y-1 px-6 py-4">
              {NAV.map((item) => (
                <Link
                  key={item.to}
                  href={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="nav-link block py-3 font-display text-2xl text-ink"
                >
                  {item.label}
                </Link>
              ))}
              <div className="grid grid-cols-2 gap-2 pt-2">
                {BRANDS.map((b) => (
                  <Link
                    key={b.slug}
                    href={`/brands/${b.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-md border border-black/10 p-3 text-sm"
                  >
                    {b.name}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
