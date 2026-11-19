"use client";

import { useEffect, useRef } from "react";

/**
 * Premium scroll-reveal component — pier88coast / bar-topas.ch inspired.
 *
 * Variants:
 *   - fade-up   : fades in while sliding up (default)
 *   - fade-down : fades in while sliding down
 *   - fade-left : fades in while sliding from left
 *   - fade-right: fades in while sliding from right
 *   - scale     : fades in while scaling up
 *   - parallax  : subtle parallax movement on scroll
 *
 * Supports staggered children via `stagger` prop.
 */
let sharedObserver = null;

function getObserver() {
  if (sharedObserver) return sharedObserver;
  sharedObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-in");
        sharedObserver.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.06 }
  );
  return sharedObserver;
}

export default function Reveal({
  as: Tag = "div",
  delay = 0,
  className = "",
  stagger = 0,
  variant = "fade-up",
  children,
  ref: forwardedRef,
  style,
  ...props
}) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced || typeof IntersectionObserver === "undefined") {
      node.classList.add("is-in");
      return;
    }

    const observer = getObserver();
    observer.observe(node);
    return () => observer.unobserve(node);
  }, []);

  const setRef = (node) => {
    ref.current = node;
    if (typeof forwardedRef === "function") forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  return (
    <Tag
      ref={setRef}
      className={`reveal reveal--${variant}${stagger ? " reveal-stagger" : ""}${className ? ` ${className}` : ""}`}
      style={
        delay || stagger
          ? {
              transitionDelay: `${delay}ms`,
              "--stagger": `${stagger}ms`,
              ...style,
            }
          : style
      }
      {...props}
    >
      {children}
    </Tag>
  );
}
