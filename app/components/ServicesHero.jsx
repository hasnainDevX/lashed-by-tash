"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import logo from "../assets-compressed/tlogo2.png";
import CircularText from "./CircularText";
import MobileNav from "./MobileNav";

import heroImg1 from "../assets-compressed/image7.jpeg";
import heroImg2 from "../assets-compressed/image8.jpeg";
import heroImg3 from "../assets-compressed/image9.jpeg";

const heroImages = [
  { src: heroImg1, position: "center", alt: "Eyelash extension styling example" },
  { src: heroImg2, position: "center", alt: "Lash extension set close-up" },
  { src: heroImg3, position: "center", alt: "Volume lash extension detail" },
];
const SLIDE_DURATION_MS = 2500;
const TRANSITION_MS = 1500;

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Contact", to: "/contact" },
  { label: "Book", to: "/booking" },
];

const ServicesHero = () => {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    // cycles the bg photos forever, doesnt stop unless the component unmounts
    const interval = setInterval(() => {
      setActiveImage((i) => (i + 1) % heroImages.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative flex min-h-screen w-full flex-col overflow-hidden bg-gunmetal">
      <div className="absolute inset-0 h-full w-full">
        {heroImages.map((img, i) => (
          <Image
            key={img.src.src ?? i}
            src={img.src}
            alt={img.alt}
            fill
            priority={i === 0}
            fetchPriority={i === 0 ? "high" : "low"}
            sizes="100vw"
            quality={80}
            aria-hidden={i !== activeImage}
            className={`object-cover ease-in-out ${
              i === activeImage ? "opacity-100" : "opacity-0"
            }`}
            style={{
              objectPosition: img.position,
              transitionProperty: "opacity",
              transitionDuration: `${TRANSITION_MS}ms`,
            }}
          />
        ))}
      </div>
      <div className="absolute inset-0 bg-gunmetal/70" />

      <nav className="relative z-10 flex items-center justify-between px-6 py-6 md:px-12 md:py-8">
        <Link href="/" aria-label="Lashed by Tash — home">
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
              className="font-sans text-sm uppercase tracking-[0.2em] text-bone hover:underline underline-offset-8"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <MobileNav />
      </nav>

      <div className="relative z-2 flex flex-1 flex-col items-center justify-center px-4 text-center">
        <span className="mb-4 font-sans text-xs uppercase tracking-[0.3em] text-gold">
          Services
        </span>
        <h1
          className="flex items-baseline gap-3 whitespace-nowrap font-serif font-light uppercase leading-none text-transparent"
          style={{
            WebkitTextStroke: "1px #FAF9F5",
            fontSize: "clamp(2rem, 9vw, 5.5rem)",
          }}
        >
          <span>The</span>
          <span
            className="font-serif italic normal-case text-bone"
            style={{ WebkitTextStroke: "0px", fontSize: "0.6em" }}
          >
            lash
          </span>
          <span>Menu</span>
        </h1>
        <p className="mx-auto mt-4 max-w-md font-sans text-xs uppercase tracking-[0.2em] text-bone/80">
          Classic, wet set, and YY — each set mapped to your natural lash line and how much upkeep you want
        </p>

        <div className="z-2 flex justify-center my-6">
          <Link
            href="/booking"
            className="border border-white px-6 py-3 font-sans text-sm uppercase tracking-[0.2em] text-white transition-colors duration-300 bg-olive hover:bg-white hover:text-olive"
          >
            Reserve My Appointment
          </Link>
        </div>
      </div>

      <CircularText className="absolute bottom-14 right-4 z-2 md:bottom-0 md:top-auto" />
    </section>
  );
};

export default ServicesHero;