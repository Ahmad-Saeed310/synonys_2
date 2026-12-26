"use client";

// import Image from 'next/image'

import React, { forwardRef } from "react";
import AnimatedText from "../ui/AnimatedIext";

import Image from "../ui/Components/test";

import Text from "../ui/Components/text";

// import Image from "../ui/Components/test";

const StatementSection = forwardRef(
  (
    {
      statementRef,
      inlineBoxRefs = [],
      centerImageRef,
      captionLeftRef,
      captionRightRef,
    },
    ref,
  ) => {
    return (
      <section
        ref={ref}
        id="about"
        className="relative w-full min-h-screen  pt-36 pb-12 px-12 flex flex-col justify-between"
      >
        {/* Large Editorial Statement with Inline Reveal Slots */}
        <div className="max-w-[1320px] mx-auto w-full">
          <Text variant="statement">
            at <strong className="font-bold">SYNONYS</strong>, we bring{" "}
            {/* <span
              ref={inlineBoxRefs[0]}
              className="inline-block align-middle w-[165px] h-[54px] bg-black mx-2 -mt-2"
            />{" "} */}
            <div className="relative inline-block overflow-hidden align-middle  w-[13vw] h-[9vh] mx-2 -mt-2">
              <Image
                src="/graphic.png"
                alt="Inline Image"
                fill
                className="object-cover"
              />
            </div>
            {/* <Image src="/graphic.png" alt="Inline Image"  width={300} height={300} className="inline-block align-middle w-[165px] h-[54px] mx-2 -mt-2" /> */}
            {/* <span
              ref={inlineBoxRefs[0]}
              className="inline-block align-middle w-[165px] h-[54px] bg-black mx-2 -mt-2"
            />{" "} */}
            <strong className="font-bold">graphic design</strong>
            <br />
            <strong className="font-bold">thinking</strong> and{" "}
            <strong className="font-bold">digital craftsmanship</strong>{" "}
            {/* <span
              ref={inlineBoxRefs[1]}
              className="inline-block align-middle w-[165px] h-[54px] bg-black mx-2 -mt-2"

            /> */}
            {/* <div className="bg-red-300 inline-block bg-auto align-middle w-[13vw] h-[9vh] mx-2 -mt-2">

                        <Image src="/craft.png"  width={300} height={300} alt="Inline Image" className="inline-block bg-auto align-middle w-[13vw] h-[9vh] mx-2 -mt-2" />
            </div> */}
            <div className="relative inline-block overflow-hidden align-middle  w-[13vw] h-[9vh] mx-2 -mt-2">
              <Image
                src="/craft.png"
                alt="Inline Image"
                fill
                // className="object-cover"
              />
            </div>
            <br />
            together to create websites that don&apos;t just
            <br />
            communicate{" "}
            {/* <span
              ref={inlineBoxRefs[2]}
              className="inline-block align-middle w-[165px] h-[54px] bg-black mx-2 -mt-2"
            />{" "} */}
            <div className="relative inline-block overflow-hidden align-middle bg-red-300 w-[13vw] h-[9vh] mx-2 -mt-2">
              <Image
                src="/impression.png"
                alt="Inline Image"
                fill={true}
                // className="object-cover"
              />
            </div>
            <strong className="font-bold">leave an impression.</strong>
          </Text>
        </div>

        {/* Bottom Area: Left Caption + Centered CRT Monitor Card + Right Motto */}
        <div className="relative w-full mt-14 flex items-end justify-between">
          {/* <Text
            ref={captionLeftRef}
            variant="subHeadline"
            className="text-[18px] leading-[1.1] max-w-[230px]"
          >
            Animation of text coming
            <br />
            out of images
          </Text> */}

          {/* Center Media Container */}
          <div
            // ref={centerImageRef}
            className="w-[440px] h-[300px] bg-transparent overflow-hidden shadow-sm mx-auto"
          >
            {/* <img
              src="goodApple.png"
              alt="Retro CRT monitor on mid-century desk"
              className="w-full h-full object-cover"
            /> */}

            <Image
              src="/goodApple.png"
              fill={true}
              alt="Retro CRT monitor on mid-century desk"
              // className=" object-cover"
            />
          </div>

          <Text variant="microBold">
            HERE TO MAKE
            <br />
            AN IMPRESSION
          </Text>
        </div>
      </section>
    );
  },
);

StatementSection.displayName = "StatementSection";
export default StatementSection;
