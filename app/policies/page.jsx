import PolicyHero from "../components/PolicyHero";
import PolicyContent from "../components/PolicyContent";
import Footer from "../components/Footer";

export const metadata = {
  title: "Terms & Policies | Lashed by Tash — Steinbach, MB",
  description:
    "Terms of service and website use policy for Lashed by Tash — booking, cancellations, fills, payment, and general studio policies.",
  alternates: {
    canonical: "/policies",
  },
  openGraph: {
    title: "Terms & Policies | Lashed by Tash",
    description:
      "Terms of service and website use policy for Lashed by Tash.",
    url: "/policies",
    type: "website",
  },
};

const Policy = () => {
  return (
    <div>
      <PolicyHero />
      <PolicyContent />
      <Footer />
    </div>
  );
};

export default Policy;