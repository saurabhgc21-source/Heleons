import type { Metadata } from "next";
import "@/styles.css";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";

export const metadata: Metadata = {
  title: "Vitala Global — Better everyday health",
  description: "Vitala Global is a family of trusted consumer healthcare brands for pharmacies, retailers and distributors worldwide.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="min-h-screen pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
