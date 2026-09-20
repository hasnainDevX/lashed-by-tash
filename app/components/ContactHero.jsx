import Link from "next/link";
import Image from "next/image";
import bgImage from "../assets-compressed/image1.jpeg";
import logo from "../assets-compressed/tlogo2.png";
import CircularText from "./CircularText";
import MobileNav from "./MobileNav";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Contact", to: "/contact" },
  { label: "Book", to: "/booking" },
];

const ContactHero = () => {
  return (
    <section className="relative flex min-h-screen w-full flex-col overflow-hidden bg-gunmetal">
      <Image
        src={bgImage}
        alt="Lash studio interior in Steinbach, MB"
        fill
        priority
        sizes="100vw"
        quality={80}
        className="object-cover"
        style={{
          objectPosition: "center 45%",
        }}
      />
      <div className="absolute inset-0 bg-gunmetal/70" />

      <nav className="relative z-10 flex items-center justify-between px-6 py-6 md:px-12 md:py-8">
        <Link href="/" aria-label="Lashed by Tash home">
          <Image
            src={logo}
            alt="Lashed by Tash logo"
            priority
            className="h-12 w-auto scale-200"
          />
        </Link>

        <div className="hidden gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              href={link.to}
              className="font-sans text-sm uppercase tracking-[0.2em] text-bone underline-offset-8 hover:underline"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <MobileNav />
      </nav>

      <div className="relative z-2 flex flex-1 flex-col items-center justify-center px-4 text-center">
        <span className="mb-4 font-sans text-xs uppercase tracking-[0.3em] text-gold">
          Get in Touch
        </span>

        <h1
          className="flex items-baseline gap-3 whitespace-nowrap font-serif font-light uppercase leading-none text-transparent"
          style={{
            WebkitTextStroke: "1px #FAF9F5",
            fontSize: "clamp(2rem, 9vw, 5.5rem)",
          }}
        >
          <span>Let&apos;s</span>

          <span
            className="font-serif italic normal-case text-bone"
            style={{ WebkitTextStroke: "0px", fontSize: "0.6em" }}
          >
            talk
          </span>

          <span>Lashes</span>
        </h1>

        <p className="mx-auto mt-4 max-w-md font-sans text-xs uppercase tracking-[0.2em] text-bone/80">
          Booking questions, appointment requests, and everything you need to
          know
        </p>

        <div className="relative z-2 my-6 flex justify-center">
          <a
            href="#contact-form"
            className="border border-white bg-olive px-6 py-3 font-sans text-sm uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-white hover:text-olive"
          >
            Send a Message
          </a>
        </div>
      </div>

      <CircularText className="absolute bottom-14 right-4 z-2 md:bottom-0 md:top-auto" />
    </section>
  );
};

export default ContactHero;