import dynamic from "next/dynamic";
import AboutHero from "../components/AboutHero";
import Marquee from "../components/Marquee";
import TrustStrip from "../components/TrustStrip";
import AboutIntro from "../components/AboutIntro";
import Statement from "../components/Statement";
import Footer from "../components/Footer";

export const metadata = {
  title: "About Tash | Certified Lash Artist in Steinbach, MB",
  description:
    "Meet Tash — an award-nominated, certified eyelash extension artist trusted by 400+ clients in Steinbach, MB. Learn her story and approach to lash artistry.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Tash | Certified Lash Artist in Steinbach, MB",
    description:
      "Award-nominated, certified lash artist trusted by 400+ clients in Steinbach, MB.",
    url: "/about",
    type: "website",
  },
};

// Below-the-fold, non-critical for first paint — code-split but still
// server-rendered (default ssr: true) so content stays crawlable
const TestimonialsMarquee = dynamic(() =>
  import("../components/TestimonialsMarquee")
);
const InstagramFeed = dynamic(() => import("../components/InstagramFeed"));

const AboutPage = () => {
  return (
    <div>
      <AboutHero />
      <Marquee />
      <TrustStrip />
      <AboutIntro />
      <Statement />
      <TestimonialsMarquee />
      <InstagramFeed />
      <Footer />
    </div>
  );
};

export default AboutPage;