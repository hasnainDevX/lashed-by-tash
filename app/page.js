import dynamic from "next/dynamic";
import BeforeAfter from "./components/BeforeAfter";
import FAQ from "./components/FAQ";
import FinalCTA from "./components/FinalCta";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import MeetTash from "./components/MeetTash";
import Services from "./components/Services";

export const metadata = {
  title: "Lashed by Tash | Certified Lash Extensions in Steinbach, MB",
  description:
    "Award-nominated, certified lash artist in Steinbach, MB. Classic, Wet Set, and YY full sets — trusted by 400+ clients. Book your appointment today.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Lashed by Tash | Certified Lash Extensions in Steinbach, MB",
    description:
      "Award-nominated, certified lash artist in Steinbach, MB. Trusted by 400+ clients.",
    url: "/",
    type: "website",
  },
};

// Code-split below-the-fold sections, but keep them server-rendered
// (default ssr: true) so their content is in the initial HTML for SEO.
const Gallery = dynamic(() => import("./components/Gallery"));
const TestimonialsMarquee = dynamic(() =>
  import("./components/TestimonialsMarquee")
);
const InstagramFeed = dynamic(() => import("./components/InstagramFeed"));

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <MeetTash />
      <Gallery />
      <TestimonialsMarquee />
      <Services />
      <BeforeAfter />
      <FAQ />
      <FinalCTA />
      <InstagramFeed />
      <Footer />
    </>
  );
}