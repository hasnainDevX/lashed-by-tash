"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import logo from "../assets-compressed/tlogo2.png";
import CircularText from "./CircularText";
import MobileNav from "./MobileNav";

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Contact", to: "/contact" },
  { label: "Book", to: "/booking" },
];

const Hero = () => {
  const sectionRef = useRef(null);
  const centerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(centerRef.current.children, {
        opacity: 0,
        y: 24,
        duration: 1,
        ease: "power2.out",
        stagger: 0.15,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col overflow-hidden bg-gunmetal"
      aria-label="Hero"
    >
      {/* Background video — matching AboutHero's treatment */}
      <video
        src="/videos/herovideo.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="none"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gunmetal/40" />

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

      <div
        ref={centerRef}
        className="relative z-2 flex flex-1 flex-col items-center justify-center px-4 text-center"
      >
        <h1
          className="flex items-baseline gap-3 whitespace-nowrap font-serif font-light uppercase leading-none text-transparent"
          style={{
            WebkitTextStroke: "1px #FAF9F5",
            fontSize: "clamp(2rem, 9vw, 6rem)",
          }}
        >
          <span>Lashed</span>
          <span
            className="font-serif italic normal-case text-bone"
            style={{ WebkitTextStroke: "0px", fontSize: "0.6em" }}
          >
            by
          </span>
          <span>Tash</span>
        </h1>
        <p className="font-sans text-xs uppercase tracking-[0.2em] text-bone my-3">
          Perfect lashes, without the daily effort
        </p>
        <div className="z-2 flex justify-center my-4">
          <Link
            href="https://squareup.com/appointments/book/L5QH87VRXCFW4"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white px-6 py-3 font-sans text-sm uppercase tracking-[0.2em] text-white transition-colors duration-300 bg-olive hover:bg-white hover:text-olive"
          >
            Book My Appointment
          </Link>
        </div>
      </div>

      <div className="relative z-2 hidden items-center justify-between px-12 pb-10 md:flex">
        <p className="font-sans text-xs uppercase tracking-[0.2em] text-bone">
          Trusted by 400+ clients
        </p>
        <p className="font-sans text-xs uppercase tracking-[0.2em] text-bone">
          Award-nominated lash artist in Steinbach
        </p>
      </div>

      <CircularText className="absolute md:hidden block bottom-14 right-4 z-2 md:bottom-0 md:top-auto" />
    </section>
  );
};

export default Hero;
