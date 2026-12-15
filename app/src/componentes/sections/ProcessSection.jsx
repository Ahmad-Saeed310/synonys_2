"use client";

import React, { forwardRef } from "react";
import AnimatedText from "@/components/ui/AnimatedText";

const ProcessSection = forwardRef(
  (
    {
      stepTitleRef,
      stepBodyRef,
      noteRef,
      stepNumber = "01",
      stepTitle = "Discover",
      description = "First, we listen. We understand your brand, audience, objectives, and ambitions before making a single design decision.",
    },
    ref
  ) => {
    return (
      <section
        ref={ref}
        className="w-full h-screen min-h-[720px] bg-white pt-32 pb-16 px-12 flex flex-col justify-between"
      >
        {/* Top-Left Step Heading */}
        <div>
          <AnimatedText ref={stepTitleRef} as="h2" variant="processStep" mask>
            {stepNumber} — {stepTitle}
          </AnimatedText>
        </div>

        {/* Lower-Center Description Block */}
        <div className="w-full flex flex-col items-center">
          <div className="max-w-[820px] w-full">
            <AnimatedText ref={stepBodyRef} as="p" variant="processBody">
              {description}
            </AnimatedText>
          </div>

          {/* Animation Cue / Step Indicator */}
          <div className="max-w-[820px] w-full flex justify-end mt-12">
            <AnimatedText
              ref={noteRef}
              as="span"
              variant="bannerLine"
              className="text-[28px] font-normal tracking-[-0.02em]"
            >
              PIN THE PAGE AND ANIMATE EACH <span className="tracking-widest">,,,,,,</span> INDIVIDUALLY
            </AnimatedText>
          </div>
        </div>
      </section>
    );
  }
);

ProcessSection.displayName = "ProcessSection";
export default ProcessSection;