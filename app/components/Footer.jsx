import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import logo from "../assets-compressed/tlogo.png";
import lashesIcon from "../assets-compressed/lashes.png";
import NewsletterForm from "./NewsletterForm";

const InstagramIcon = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
  </svg>
);

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Lash Menu", href: "/services" },
  { label: "Contact", href: "/contact" },
  { label: "Booking", href: "/booking" },
];

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-bone text-gunmetal border-t border-gunmetal/20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, transparent 0, transparent calc(8.333% - 1px), rgba(92,107,46,0.055) calc(8.333% - 1px), rgba(92,107,46,0.055) 8.333%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 py-14 sm:px-10 md:px-12 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.7fr_0.8fr_1.15fr] lg:gap-10">
          <div>
            <Link
              href="/"
              aria-label="Lashed by Tash home"
              className="flex justify-center md:justify-start"
            >
              <Image src={logo} alt="Lashed by Tash" className="h-auto w-64" />
            </Link>

            <p className="mt-5 max-w-xs font-sans text-sm leading-6 text-gunmetal/60">
              Lash extensions in Steinbach, Manitoba.
            </p>

            <a
              href="https://www.instagram.com/lashedby._.tash/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 font-sans text-sm text-gunmetal/70 transition-colors hover:text-olive"
            >
              <InstagramIcon className="h-4 w-4" />
              @lashedby._.tash
            </a>
          </div>

          <nav>
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[#A88B3F]">
              Explore
            </p>

            <ul className="mt-5 space-y-3">
              {links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-sans text-sm text-gunmetal/65 transition-colors hover:text-olive"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[#A88B3F]">
              Studio Info
            </p>

            <div className="mt-5 space-y-3 font-sans text-sm leading-6 text-gunmetal/65">
              <p>
                Steinbach, MB
                <br />
                By appointment only
              </p>

              <p>
                Cash, card &amp; e-transfer
                <br />
                accepted
              </p>

              <Link
                href="https://squareup.com/appointments/book/L5QH87VRXCFW4"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-olive transition-colors hover:text-[#A88B3F]"
              >
                Book an appointment
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="bg-olive/[0.08] p-6 sm:p-7">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[#A88B3F]">
              Newsletter
            </p>

            <h3 className="mt-3 font-sans text-lg font-medium tracking-[-0.02em]">
              Stay in the loop.
            </h3>

            <p className="mt-2 font-sans text-sm leading-6 text-gunmetal/60">
              Appointment openings, lash tips, and occasional updates.
            </p>

            <NewsletterForm />
          </div>
        </div>

        <div
          aria-hidden="true"
          className="h-20 w-full opacity-40 mt-12"
          style={{
            backgroundImage: `url(${lashesIcon.src})`,
            backgroundRepeat: "repeat-x",
            backgroundSize: "auto 100%",
            backgroundPosition: "left center",
          }}
        />

        <div className="flex gap-3 justify-between border-olive/15 pt-6 font-sans text-[10px] uppercase tracking-[0.12em] text-gunmetal/45 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex-1 flex justify-between">
            <p>© {new Date().getFullYear()} Lashed by Tash</p>
          </div>
          <Link
            href="https://hasnainwebstudio.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex- justify-center"
          >
            Website designed by Hasnain Webstudio
          </Link>

          <Link
            href="/policies"
            className="hover:text-olive flex-1 flex justify-end"
          >
            Policies
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
