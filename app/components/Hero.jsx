"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import side3 from "../assets/image7.jpeg";
import side1 from "../assets/image9.jpeg";
import logo from "../assets/tlogo2.png";
import CircularText from "./CircularText";
import MobileNav from "./MobileNav";

import heroImg1 from "../assets/image13.jpg";
import heroImg2 from "../assets/image3.jpeg";
import heroImg3 from "../assets/image4.jpeg";

gsap.registerPlugin(ScrollTrigger);

const heroImages = [
  { src: heroImg1, position: "center 35%", alt: "Lash artist applying eyelash extensions in Steinbach studio" },
  { src: heroImg2, position: "center 30%", alt: "Close-up of finished eyelash extension set" },
  { src: heroImg3, position: "center 30%", alt: "Lash extension detail showing natural volume look" },
];
const SLIDE_DURATION_MS = 3000;
const TRANSITION_MS = 1500;

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Contact", to: "/contact" },
  { label: "Book", to: "/booking" },
];

const Hero = () => {
  const [activeImage, setActiveImage] = useState(0);
  const sectionRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const centerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(leftRef.current, {
        x: -50,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
      gsap.to(rightRef.current, {
        x: 50,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    // background image carousel, loops forever, doesnt stop
    const interval = setInterval(() => {
      setActiveImage((i) => (i + 1) % heroImages.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // fades the wordmark, tagline and cta in one after another on load, kept subtle on purpose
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
      <div className="absolute inset-0 h-full w-full">
        {heroImages.map((img, i) => (
          <Image
            key={img.src.src ?? i}
            src={img.src}
            alt={img.alt}
            fill
            priority={i === 0}
            loading={i === 0 ? undefined : "lazy"}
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
            href="/booking"
            className=" border border-white px-6 py-3 font-sans text-sm uppercase tracking-[0.2em] text-white transition-colors duration-300 bg-olive hover:bg-white hover:text-olive"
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
          Award-nominated certified lash artist
        </p>
      </div>

      <div className="relative z-2 flex justify-center pb-6 md:hidden">
        <p className="font-sans text-[10px] uppercase tracking-[0.15em] text-bone">
          Award-nominated · Trusted by 400+ clients in Steinbach, MB
        </p>
      </div>

      <div
        ref={leftRef}
        className="absolute left-2 top-[50%] z-2 hidden -translate-y-1/2 flex-col gap-4 md:left-10 md:flex"
      >
        <Image
          src={side1}
          alt="Eyelash extension close-up sample"
          loading="lazy"
          className="h-24 w-24 object-cover shadow-lg md:h-28 md:w-28"
        />
      </div>

      <div
        ref={rightRef}
        className="absolute right-2 top-[50%] z-2 hidden -translate-y-1/2 flex-col gap-4 md:right-10 md:flex"
      >
        <Image
          src={side3}
          alt="Volume lash extension close-up sample"
          loading="lazy"
          className="h-24 w-24 object-cover shadow-lg md:h-28 md:w-28"
        />
      </div>

      <CircularText className="absolute md:hidden block bottom-14 right-4 z-2 md:bottom-0 md:top-auto" />
    </section>
  );
};

export default Hero;