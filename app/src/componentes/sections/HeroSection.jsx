"use client";

import React, { forwardRef } from "react";
import AnimatedText from "@/components/ui/AnimatedText";
import BlueMarquee from "@/components/ui/BlueMarquee";

const HeroSection = forwardRef(
  ({ titleRef, marqueeRef, bottomLeftRef, bottomCenterRef, bottomRightRef }, ref) => {
    return (
      <section
        ref={ref}
        className="relative w-full h-screen min-h-[760px] bg-white flex flex-col justify-between pt-28 pb-10 overflow-hidden"
      >
        {/* Top Spacer to keep center vertically balanced */}
        <div className="h-6" />

        {/* Center Band: Blue Bar + Overlapping Display Wordmark */}
        <div className="relative w-full flex items-center justify-center my-auto">
          <BlueMarquee
            ref={marqueeRef}
            items={["ENGINEERED", "FOR", "", "FOR", "GROWTH"]}
            repeat={1}
            className="z-10"
          />
          <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
            <AnimatedText ref={titleRef} as="h1" variant="heroDisplay" mask>
              SYNONYMS
            </AnimatedText>
          </div>
        </div>

        {/* Bottom Metadata Row */}
        <div className="w-full px-12 flex items-end justify-between">
          <AnimatedText ref={bottomLeftRef} variant="microBold">
            NOT HERE
            <br />
            TO FIT IN
          </AnimatedText>

          <AnimatedText
            ref={bottomCenterRef}
            variant="microBold"
            className="text-[11px] tracking-[0.01em]"
          >
            INDEPENDENT DIGITAL DESIGN STUDIO &bull; EST. 2026
          </AnimatedText>

          <AnimatedText ref={bottomRightRef} variant="microBold" className="text-right">
            HERE TO MAKE
            <br />
            AN IMPRESSION
          </AnimatedText>
        </div>
      </section>
    );
  }
);

HeroSection.displayName = "HeroSection";
export default HeroSection;