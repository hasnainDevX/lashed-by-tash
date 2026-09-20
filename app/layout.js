import "./globals.css";
import { Cormorant } from "next/font/google";
import Script from "next/script";

const cormorant = Cormorant({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata = {
  // TODO: swap for your real custom domain once it's connected —
  // this MUST be an absolute URL or canonical tags stay broken sitewide
  metadataBase: new URL("https://lashed-by-tash.vercel.app"),
  title: "Lashed by Tash | Certified Lash Extensions in Steinbach, MB",
  description:
    "Award-nominated, certified lash artist in Steinbach, MB. Classic, Wet Set, and YY full sets — trusted by 400+ clients.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={cormorant.variable}>
      <body>
        {children}
        <Script
          src="https://elfsightcdn.com/platform.js"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}