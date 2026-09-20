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
    <html
      lang="en"
      className={`${generalSans.variable} ${cormorant.variable}`}
    >
      <body suppressHydrationWarning>
        {children}
        <Script
          src="https://elfsightcdn.com/platform.js"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}