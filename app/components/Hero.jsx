"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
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

const videos = [
  "/videos/herovideo1.mp4",
  "/videos/herovideo2.mp4",
  "/videos/herovideo3.mp4",
];

const Hero = () => {
  const sectionRef = useRef(null);
  const centerRef = useRef(null);
  const videoRef = useRef(null);

  const [currentVideo, setCurrentVideo] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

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

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    video.load();

    const playVideo = async () => {
      try {
        await video.play();
      } catch (error) {
        console.log("Video autoplay prevented:", error);
      }
    };

    playVideo();
  }, [currentVideo]);

  const handleVideoEnd = () => {
    setIsTransitioning(true);

    setTimeout(() => {
      setCurrentVideo((prev) => (prev + 1) % videos.length);
      setIsTransitioning(false);
    }, 400);
  };

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col overflow-hidden bg-gunmetal"
      aria-label="Hero"
    >
      {/* Background Video */}
      <video
        ref={videoRef}
        src={videos[currentVideo]}
        muted
        playsInline
        autoPlay
        preload="auto"
        onEnded={handleVideoEnd}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-400 ${
          isTransitioning ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Video Overlay */}
      <div className="absolute inset-0 bg-gunmetal/40" />

      {/* Navigation */}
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

      {/* Hero Content */}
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
            style={{
              WebkitTextStroke: "0px",
              fontSize: "0.6em",
            }}
          >
            by
          </span>

          <span>Tash</span>
        </h1>

        <p className="my-3 font-sans text-xs uppercase tracking-[0.2em] text-bone">
          Perfect lashes, without the daily effort
        </p>

        <div className="z-2 my-4 flex justify-center">
          <Link
            href="/booking"
            className="border border-white bg-olive px-6 py-3 font-sans text-sm uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-white hover:text-olive"
          >
            Book My Appointment
          </Link>
        </div>
      </div>

      {/* Bottom Text */}
      <div className="relative z-2 hidden items-center justify-between px-12 pb-10 md:flex">
        <p className="font-sans text-xs uppercase tracking-[0.2em] text-bone">
          Trusted by 400+ clients
        </p>

        <p className="font-sans text-xs uppercase tracking-[0.2em] text-bone">
          Award-nominated certified lash artist
        </p>
      </div>

      {/* Mobile Circular Text */}
      <CircularText className="absolute bottom-14 right-4 z-2 block md:hidden" />
    </section>
  );
};

export default Hero;