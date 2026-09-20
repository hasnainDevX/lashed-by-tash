import ServicesHero from "../components/ServicesHero";
import Pricing from "../components/Pricing";
import Process from "../components/Process";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";

export const metadata = {
  title: "Lash Menu & Pricing | Lashed by Tash — Steinbach, MB",
  description:
    "Classic, Wet Set, and YY full sets — pricing, fills, and what's included. Every set is custom-mapped to your natural lash line in Steinbach, MB.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Lash Menu & Pricing | Lashed by Tash",
    description:
      "Classic, Wet Set, and YY full sets — pricing, fills, and what's included.",
    url: "/services",
    type: "website",
  },
};

export default function ServicesPage() {
  return (
    <main>
      <ServicesHero />
      <Pricing />
      <Process />
      <FAQ />
      <Footer />
    </main>
  );
}