"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import Image from "next/image";
import post1 from "../assets-compressed/post-1.jpeg";
import post2 from "../assets-compressed/post-2.jpg";
import post3 from "../assets-compressed/post-3.jpg";
import post4 from "../assets-compressed/post-4.jpg";

const posts = [
  { image: post1, url: "https://www.instagram.com/p/Ddw0KAlkxTq/" },
  { image: post2, url: "https://www.instagram.com/p/DdRjSqXtWkc/" },
  { image: post3, url: "https://www.instagram.com/p/DdVXQ7eNNXj/" },
  { image: post4, url: "https://www.instagram.com/p/DdnRYi-xGMc/" },
];

// Elfsight widget IDs, tried in order. Each has its own 200-view cap;
// when one is exhausted, the next one is tried before falling back to
// the custom grid.
const WIDGET_IDS = [
  "9edfb612-72b3-4983-91d7-fc4d49705240",
  "2525fcef-d646-4e66-9aac-0834d970d3ed",
];

// How long to give each widget to render before assuming it's
// unavailable (plan limit hit, network block, etc.) and trying the next one.
const ELFSIGHT_TIMEOUT_MS = 4000;

const CustomInstagramGrid = () => (
  <>
    <div className="text-center">
      <h2 className="font-serif font-light uppercase leading-[1.05] tracking-wide text-gunmetal">
        <span className="block text-4xl md:text-6xl">Follow Along</span>
        <span className="block text-4xl text-gold md:text-6xl">
          @lashedby._.tash
        </span>
      </h2>
    </div>

    <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
      {posts.map((post) => (
        <a
          key={post.url}
          href={post.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative block aspect-square overflow-hidden bg-gunmetal/5"
        >
          <Image
            src={post.image}
            alt=""
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-gunmetal/0 transition-colors duration-300 group-hover:bg-gunmetal/40">
            <span className="font-sans text-xs uppercase tracking-[0.2em] text-bone opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              View Post
            </span>
          </div>
        </a>
      ))}
    </div>

    <div className="mt-12 flex justify-center">
      <a
        href="https://instagram.com/lashedby._.tash"
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-2.5 rounded-full border border-olive bg-olive px-8 py-3.5 font-sans text-xs uppercase tracking-[0.2em] text-bone transition-colors duration-300 hover:bg-bone hover:text-olive"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="shrink-0">
          <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
        </svg>
        Follow on Instagram
      </a>
    </div>
  </>
);

const InstagramFeed = () => {
  const widgetRef = useRef(null);
  const [widgetIndex, setWidgetIndex] = useState(0);
  const useFallback = widgetIndex >= WIDGET_IDS.length;

  // Elfsight logs via console.error (not a thrown exception) when a
  // widget's view cap is hit, which is why Next's dev overlay labels it
  // "Console Error" rather than "Unhandled Runtime Error". Expected and
  // already handled below, so swallow just this one known message instead
  // of letting it hit the console in production.
  useEffect(() => {
    const originalConsoleError = console.error;
    console.error = (...args) => {
      const message = args.map(String).join(" ");
      if (message.includes("APP_VIEWS_LIMIT_REACHED")) {
        return;
      }
      originalConsoleError(...args);
    };
    return () => {
      console.error = originalConsoleError;
    };
  }, []);

  // Watches the current widget slot; if nothing renders inside it within
  // ELFSIGHT_TIMEOUT_MS, advance to the next widget ID (or the fallback
  // once the list is exhausted).
  useEffect(() => {
    if (useFallback) return;

    const el = widgetRef.current;
    if (!el) return;

    let rendered = false;

    const observer = new MutationObserver(() => {
      if (el.childElementCount > 0) {
        rendered = true;
        observer.disconnect();
      }
    });
    observer.observe(el, { childList: true, subtree: true });

    const timeout = setTimeout(() => {
      if (!rendered) setWidgetIndex((i) => i + 1);
      observer.disconnect();
    }, ELFSIGHT_TIMEOUT_MS);

    return () => {
      observer.disconnect();
      clearTimeout(timeout);
    };
  }, [widgetIndex, useFallback]);

  return (
    <section className="bg-bone px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-5xl">
        {useFallback ? (
          <CustomInstagramGrid />
        ) : (
          <div
            // key forces a fresh DOM node per widget ID, rather than
            // mutating className on the same node, so Elfsight's own
            // lazy-init scanner reliably picks up the swap.
            key={WIDGET_IDS[widgetIndex]}
            ref={widgetRef}
            className={`elfsight-app-${WIDGET_IDS[widgetIndex]}`}
            data-elfsight-app-lazy
          />
        )}
      </div>

      {!useFallback && (
        <Script
          src="https://static.elfsight.com/platform/platform.js"
          strategy="lazyOnload"
        />
      )}
    </section>
  );
};

export default InstagramFeed;