"use client";

// text test
import Text from "../ui/Components/text";

import { useRef } from "react";
import React, { forwardRef } from "react";
<<<<<<< HEAD
// import AnimatedText from "../ui/AnimatedIext";
=======
// import Text from "../ui/AnimatedIext";
>>>>>>> 41baf656c71b94607ab2d505c67e3e6edc309b43
import BlueMarquee from "../ui/BlueMarquee";

import GlassLogoIcon from "../ui/carousel/GlassProvider";

// Large in Hero

const HeroSection = forwardRef(
  (
    { titleRef, marqueeRef, bottomLeftRef, bottomCenterRef, bottomRightRef },
    ref,
  ) => {
    //  const logoRef = useRef(null);
    const heroContentRef = useRef(null);
    return (
      <section
        // ref={ref}
        ref={heroContentRef}
        className="relative w-full h-[100dvh]  flex flex-col justify-between pt-28 pb-10 overflow-hidden"
      >
        {/* Top Spacer to keep center vertically balanced */}
        <div className="h" />

        {/* <GlassLogoIcon className="absolute" size={"50vh"} /> */}

        <GlassLogoIcon
          targetRef={heroContentRef}
          size={260}
          refraction={1.25}
          dispersion={0.85}
          reflection={1.35}
          spin={0.35}
          liveCapture={true}
          captureInterval={2}
          followCursor
          followDuration={0.5}
        />
        {/* Center Band: Blue Bar + Overlapping Display Wordmark */}
        <div className="relative w-full flex items-center justify-center my-auto">
          <BlueMarquee
            ref={marqueeRef}
            items={[
              "ENGINEERED",
              "FOR",
              "GROWTH",
              "ENGINEERED",
              "FOR",
              "GROWTH",
            ]}
            repeat={1}
            className="z-10"
          />
          <div className="absolute inset-0  z-20 flex items-center justify-center pointer-events-none">
            <Text  variant="heroDisplay" classname="text-black text text-[20vh] font-bold tracking-[-0.02em] leading-[1.08]">
              SYNONYS
            </Text>
            {/* <Text ref={titleRef} as="h1" variant="heroDisplay" mask>
              SYNONYS
            </Text> */}
          </div>
        </div>

        {/* Bottom Metadata Row */}
        <div className="w-full px-12 flex items-end justify-between">
<<<<<<< HEAD
          <Text  variant="microBold"   >
=======
          <Text classname="text-black text-[4vh] text font-bold tracking-[-0.02em] leading-[1.08]">   
>>>>>>> 41baf656c71b94607ab2d505c67e3e6edc309b43
            NOT HERE
            <br />
            TO FIT IN
          </Text>

          <Text
<<<<<<< HEAD
            ref={bottomCenterRef}
            variant="microCaption"
            // className="text-[11px] tracking-[0.01em]"
            stagger={0.07}
            mask
=======
           classname="text-black text-[2vh]  font-bold tracking-[-0.02em] leading-[1.08]"
>>>>>>> 41baf656c71b94607ab2d505c67e3e6edc309b43
          >
            INDEPENDENT DIGITAL DESIGN STUDIO &bull; EST. 2026
          </Text>

          {/* <Text
            ref={bottomRightRef}
            variant="microBold"
            className="text-right"
            mask
            stagger={0.07}
          >
            HERE TO MAKE
            {/* <br /> 
            AN IMPRESSION
          </Text> */}
<<<<<<< HEAD
           <Text  variant="microBold">
=======
           <Text  classname="text-black text-[4vh] text font-bold tracking-[-0.02em] leading-[1.08]">
>>>>>>> 41baf656c71b94607ab2d505c67e3e6edc309b43
              HERE TO MAKE <br/> AN IMPRESSION
            </Text>
        </div>
      </section>
    );
  },
);

HeroSection.displayName = "HeroSection";
export default HeroSection;
