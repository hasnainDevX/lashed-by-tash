import "./globals.css";
import localFont from "next/font/local";
import { Cormorant } from "next/font/google";
import Script from "next/script";

const generalSans = localFont({
  src: [
    {
      path: "../public/fonts/GeneralSans-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/GeneralSans-Medium.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-general-sans",
  display: "swap",
});

const cormorant = Cormorant({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://lashedbytash.ca"),

  title: "Lashed by Tash | Certified Lash Extensions in Steinbach, MB",

  description:
    "Award-nominated, certified lash artist in Steinbach, MB. Classic, Wet Set, and YY full sets — trusted by 400+ clients.",

  icons: {
    icon: "/favicon.svg",
  },

  openGraph: {
    title: "Lashed by Tash | Certified Lash Extensions in Steinbach, MB",
    description:
      "Award-nominated, certified lash artist in Steinbach, MB. Classic, Wet Set, and YY full sets — trusted by 400+ clients.",
    url: "https://lashedbytash.ca",
    siteName: "Lashed by Tash",
    images: [
      {
        url: "/ogimage.jpeg",
        width: 1200,
        height: 630,
        alt: "Lashed by Tash - Certified Lash Artist",
      },
    ],
    locale: "en_CA",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Lashed by Tash | Certified Lash Extensions in Steinbach, MB",
    description:
      "Award-nominated, certified lash artist in Steinbach, MB.",
    images: ["/ogimage.jpeg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${generalSans.variable} ${cormorant.variable}`}
    >
      <body suppressHydrationWarning>
        {children}

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-EH9078D464"
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', 'G-EH9078D464');
          `}
        </Script>

        {/* Elfsight */}
        <Script
          src="https://elfsightcdn.com/platform.js"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}