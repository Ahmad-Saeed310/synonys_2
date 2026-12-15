"use client";

import React, { forwardRef } from "react";
import AnimatedText from "@/components/ui/AnimatedText";

const StudioSection = forwardRef(
  ({ headerRef, cardRef, cardTitleRef, cardDescRef }, ref) => {
    return (
      <section ref={ref} className="w-full bg-white pt-28 pb-20">
        {/* Top 3-Column Header */}
        <div
          ref={headerRef}
          className="w-full px-12 pb-16 grid grid-cols-12 items-start gap-6"
        >
          <div className="col-span-5">
            <AnimatedText as="h2" variant="sectionTitle">
              Our capabilities
            </AnimatedText>
          </div>

          <div className="col-span-4">
            <AnimatedText as="p" variant="subHeadline">
              Different disciplines.
              <br />
              One creative direction.
            </AnimatedText>
          </div>

          <div className="col-span-3 flex justify-end">
            <AnimatedText
              as="p"
              variant="microCaption"
              className="text-right max-w-[270px]"
            >
              We move between design and technology, combining different
              disciplines to create a cohesive digital experience. Not just a
              list of services, but a toolkit for making something distinctive.
            </AnimatedText>
          </div>
        </div>

        {/* Full-Width Visual Artwork Card */}
        <div className="w-full px-24">
          <div
            ref={cardRef}
            className="relative w-full h-[540px] overflow-hidden bg-neutral-950"
          >
            <img
              src="/images/persian-rug.jpg"
              alt="Digital Art Direction"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/15" />

            {/* Top-Left Card Title */}
            <div className="absolute top-6 left-7">
              <AnimatedText
                ref={cardTitleRef}
                as="h3"
                variant="subHeadline"
                className="text-white text-[32px]"
              >
                Digital Art Direction
              </AnimatedText>
            </div>

            {/* Bottom-Left Card Description */}
            <div className="absolute bottom-6 left-7 max-w-[360px]">
              <AnimatedText
                ref={cardDescRef}
                as="p"
                variant="microCaption"
                className="text-white/95 font-normal text-[14px] leading-[1.25]"
              >
                Defining the visual language, atmosphere, and personality behind
                every digital experience.
              </AnimatedText>
            </div>
          </div>
        </div>
      </section>
    );
  }
);

StudioSection.displayName = "StudioSection";
export default StudioSection;