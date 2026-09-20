import "./globals.css";
import "@fontsource/cormorant/300.css";
import "@fontsource/cormorant/400.css";
import "@fontsource/cormorant/700.css";
import "@fontsource/cormorant/300-italic.css";
import "@fontsource/cormorant/400-italic.css";
import Script from "next/script";

export const metadata = {
  title: "lashed-by-tash",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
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