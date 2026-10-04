const SITE = "https://lashedbytash.ca";

const services = [
  {
    name: "Classic Full Set",
    description:
      "A timeless, natural set with one extension per natural lash for subtle definition.",
    price: "90",
  },
  {
    name: "Wet Set",
    description:
      "A soft, low-maintenance set with a natural everyday finish.",
    price: "100",
  },
  {
    name: "YY Full Set",
    description:
      "Y-shaped fans that add fullness without density, a softer alternative to volume.",
    price: "100",
  },
];

const LocalBusinessSchema = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    "@id": `${SITE}/#business`,
    name: "Lashed by Tash",
    url: SITE,
    description:
      "Award-nominated, certified lash artist in Steinbach, Manitoba offering Classic, Wet Set, and YY full sets. Trusted by 400+ clients. By appointment only.",
    slogan: "Perfect lashes, without the daily effort",
    image: `${SITE}/ogimage.jpeg`,
    founder: {
      "@type": "Person",
      name: "Natasha Kauenhowen",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Steinbach",
      addressRegion: "MB",
      addressCountry: "CA",
    },
    areaServed: [
      { "@type": "City", name: "Steinbach" },
      { "@type": "AdministrativeArea", name: "Hanover" },
    ],
    sameAs: ["https://www.instagram.com/lashedby._.tash/"],
    priceRange: "$$",
    paymentAccepted: "Cash, Credit Card, E-Transfer",
    currenciesAccepted: "CAD",
    potentialAction: {
      "@type": "ReserveAction",
      name: "Book a lash appointment",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE}/booking`,
        actionPlatform: [
          "https://schema.org/DesktopWebPlatform",
          "https://schema.org/MobileWebPlatform",
        ],
      },
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Lash Extension Services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        url: `${SITE}/booking?set=${encodeURIComponent(s.name)}`,
        priceCurrency: "CAD",
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: s.price,
          priceCurrency: "CAD",
        },
        itemOffered: {
          "@type": "Service",
          name: s.name,
          description: s.description,
          provider: { "@id": `${SITE}/#business` },
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
};

export default LocalBusinessSchema;