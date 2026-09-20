"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import work1 from "../assets-compressed/image10.jpeg";
import work2 from "../assets-compressed/image11.jpg";
import work3 from "../assets-compressed/image5.jpeg";
import work4 from "../assets-compressed/image7.jpeg";
import work5 from "../assets-compressed/image8.jpeg";
import work6 from "../assets-compressed/image9.jpeg";
import work7 from "../assets-compressed/image6.jpeg";

gsap.registerPlugin(ScrollTrigger);

const gallery = [
  { image: work1, span: false },
  { image: work2, span: true },
  { image: work3, span: false },
  { image: work4, span: false },
  { image: work5, span: true },
  { image: work6, span: false, hideOnMobile: true },
  { image: work7, span: false },
];

const Gallery = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from([headerRef.current, ctaRef.current], {
        opacity: 0,
        y: 24,
        duration: 1,
        ease: "power2.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full px-6 py-12 md:px-12 md:py-24 relative"
    >
      <div ref={headerRef} className="mx-auto max-w-5xl">
        <h2 className="font-serif text-5xl font-extralight uppercase text-gunmetal md:text-5xl">
          A glimpse <span className="italic">of the work</span>
        </h2>
        <p className="mt-4 max-w-md font-sans text-sm leading-relaxed text-gunmetal/60 md:text-base">
          Real sets, real clients — every look mapped and applied by hand.
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-5xl auto-rows-[180px] grid-cols-2 gap-4 md:grid-cols-3 md:auto-rows-[220px] md:gap-6">
        {gallery.map((item, i) => (
          <div
            key={i}
            className={`relative overflow-hidden ${item.span ? "row-span-2" : "row-span-1"} ${
              item.hideOnMobile ? "hidden md:block" : ""
            }`}
          >
            <Image
              src={item.image}
              alt={`Lashed by Tash — client lash set ${i + 1}`}
              fill
              sizes="(min-width: 768px) 33vw, 50vw"
              className="object-cover transition-transform duration-500 ease-out hover:scale-110"
            />
          </div>
        ))}
      </div>

      <div ref={ctaRef} className="mx-auto mt-12 flex max-w-5xl justify-center">
        <a
          href="https://instagram.com/lashedby._.tash"
          target="_blank"
          rel="noopener noreferrer"
          className="border border-gunmetal px-6 py-3 font-sans text-sm uppercase tracking-[0.2em] text-gunmetal transition-colors duration-300 hover:bg-gunmetal hover:text-bone"
        >
          See more on Instagram
        </a>
      </div>
    </section>
  );
};

export default Gallery;