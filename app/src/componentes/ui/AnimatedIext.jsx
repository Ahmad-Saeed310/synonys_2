"use client";

import React, { forwardRef, useImperativeHandle, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const VARIANT_STYLES = {
  heroDisplay:
    "font-black uppercase tracking-[-0.05em] leading-[0.85] text-[clamp(5.5rem,14.5vw,8rem)] text-black",
  statement:
    "tracking-[-0.03em] leading-[1.08] text-[clamp(2.25rem,4.3vw,4.15rem)] text-black",
  sectionTitle:
    "font-bold tracking-[-0.04em] leading-none text-[clamp(2.5rem,4.2vw,4rem)] text-black",
  subHeadline:
    "font-bold tracking-[-0.03em] leading-[1.08] text-[clamp(1.25rem,1.85vw,1.75rem)] text-black",
  microBold:
    "font-bold uppercase tracking-[-0.07em] leading-[0.9] text-[4vh] text-black",
  microCaption:
    "font-semibold tracking-[-0.01em] leading-[1.15] text-[10px] text-black",
  bannerLine:
    "tracking-[-0.035em] leading-[1.05] text-[clamp(2.5rem,4.5vw,4.35rem)] text-black uppercase",
  processStep:
    "font-bold tracking-[-0.035em] leading-none text-[clamp(2.25rem,3.6vw,3.5rem)] text-black",
  processBody:
    "font-normal tracking-[-0.02em] leading-[1.28] text-[clamp(1.35rem,2.1vw,2rem)] text-black",
};

const AnimatedText = forwardRef(
  (
    {
      as: Component = "div",
      variant = "statement",
      mask = true,
      delay = 0,
      duration = 0.85,
      stagger = 0.06,
      ease = "power4.out",
      start = "top 50%",
      once = true,
      className = "",
      children,
      ...props
    },
    ref
  ) => {
    const rootRef = useRef(null);

    useImperativeHandle(ref, () => rootRef.current);

    const isString = typeof children === "string";
    const words = isString ? children.trim().split(/\s+/).filter(Boolean) : [];
    const shouldSplit = isString && words.length > 1;

    useGSAP(
      () => {
        const el = rootRef.current;
        if (!el) return;

        // Trigger when the parent section/div reaches half the viewport
        const scrollTarget =
          el.closest("section") || el.closest("[data-section]") || el;

        const targets = shouldSplit
          ? gsap.utils.toArray(".anim-word", el)
          : el.querySelector(".anim-block") || el;

        gsap.from(targets, {
          yPercent: 100,
          opacity: mask ? 1 : 0,
          duration,
          markers: true,
          delay,
          stagger: shouldSplit ? stagger : 0,
          ease,
          clearProps: "transform",
          scrollTrigger: {
            trigger: scrollTarget,
            start,
            once,
            toggleActions: once
              ? "play none none none"
              : "play none none reverse",
          },
        });
      },
      {
        scope: rootRef,
        dependencies: [mask, delay, duration, stagger, ease, start, once, children],
      }
    );

    const combinedClasses = `${VARIANT_STYLES[variant] || ""} ${className}`.trim();

    if (shouldSplit) {
      return (
        <Component ref={rootRef} className={combinedClasses} {...props}>
          {words.map((word, index) => (
            <React.Fragment key={`${word}-${index}`}>
              {mask ? (
                <span className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]">
                  <span className="anim-word inline-block will-change-transform">
                    {word}
                  </span>
                </span>
              ) : (
                <span className="anim-word inline-block will-change-transform">
                  {word}
                </span>
              )}
              {index < words.length - 1 ? " " : null}
            </React.Fragment>
          ))}
        </Component>
      );
    }

    if (mask) {
      return (
        <span
          ref={rootRef}
          className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]"
        >
          <Component
            className={`anim-block inline-block will-change-transform ${combinedClasses}`}
            {...props}
          >
            {children}
          </Component>
        </span>
      );
    }

    return (
      <Component
        ref={rootRef}
        className={`will-change-transform ${combinedClasses}`}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

AnimatedText.displayName = "AnimatedText";
export default AnimatedText;