"use client";

import React, { forwardRef } from "react";

const VARIANT_STYLES = {
  heroDisplay:
    "font-black uppercase tracking-[-0.05em] leading-[0.85] text-[clamp(5.5rem,14.5vw,13.5rem)] text-black",
  statement:
    "tracking-[-0.03em] leading-[1.08] text-[clamp(2.25rem,4.3vw,4.15rem)] text-black",
  sectionTitle:
    "font-bold tracking-[-0.04em] leading-none text-[clamp(2.5rem,4.2vw,4rem)] text-black",
  subHeadline:
    "font-bold tracking-[-0.03em] leading-[1.08] text-[clamp(1.25rem,1.85vw,1.75rem)] text-black",
  microBold:
    "font-bold uppercase tracking-[-0.02em] leading-[0.95] text-[13px] text-black",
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
      mask = false,
      className = "",
      children,
      ...props
    },
    ref
  ) => {
    const combinedClasses = `${VARIANT_STYLES[variant] || ""} ${className}`.trim();

    if (mask) {
      return (
        <span className="inline-block overflow-hidden align-bottom">
          <Component ref={ref} className={`inline-block ${combinedClasses}`} {...props}>
            {children}
          </Component>
        </span>
      );
    }

    return (
      <Component ref={ref} className={combinedClasses} {...props}>
        {children}
      </Component>
    );
  }
);

AnimatedText.displayName = "AnimatedText";
export default AnimatedText;