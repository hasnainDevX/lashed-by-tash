import dynamic from "next/dynamic";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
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
// Everything here uses GSAP + client hooks, so it all carries real JS
// cost — worth splitting even MeetTash, since Hero is min-h-screen and
// pushes it below the fold on first paint anyway.
const MeetTash = dynamic(() => import("./components/MeetTash"));
const Gallery = dynamic(() => import("./components/Gallery"));
const TestimonialsMarquee = dynamic(() =>
  import("./components/TestimonialsMarquee")
);
const BeforeAfter = dynamic(() => import("./components/BeforeAfter"));
const FAQ = dynamic(() => import("./components/FAQ"));
const FinalCTA = dynamic(() => import("./components/FinalCta"));
const InstagramFeed = dynamic(() => import("./components/InstagramFeed"));
const Footer = dynamic(() => import("./components/Footer"));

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