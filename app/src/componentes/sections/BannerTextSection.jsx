"use client";

import React, { forwardRef } from "react";
import AnimatedText from "../ui/AnimatedIext";

const BannerTextSection = forwardRef(
  ({ line1Ref, line2Ref, line3Ref, brandRef }, ref) => {
    return (
      <section
        ref={ref}
        className="w-full min-h-[82vh] bg-white pt-32 pb-24 px-12 flex flex-col justify-center"
      >
        <div className="max-w-[1280px] mx-auto w-full space-y-3">
          {/* Line 1: Indented */}
          <div className="pl-[21%]">
            <AnimatedText ref={line1Ref} variant="bannerLine" className="font-normal" mask>
              GOOD DIGITAL WORK
            </AnimatedText>
          </div>

          {/* Line 2: Slightly less indented, bold */}
          <div className="pl-[10.5%]">
            <AnimatedText ref={line2Ref} variant="bannerLine" className="font-bold" mask>
              INDEPENDENT CREATIVE STUDIO
            </AnimatedText>
          </div>

          {/* Line 3: Left aligned, regular */}
          <div>
            <AnimatedText ref={line3Ref} variant="bannerLine" className="font-normal" mask>
              DESIGN AND DEVELOPMENT
            </AnimatedText>
          </div>

          {/* Line 4: Oversized SYNONYMS */}
          <div className="pt-8">
            <AnimatedText ref={brandRef} variant="heroDisplay" mask>
              SYNONYMS
            </AnimatedText>
          </div>
        </div>
      </section>
    );
  }
);

BannerTextSection.displayName = "BannerTextSection";
export default BannerTextSection;