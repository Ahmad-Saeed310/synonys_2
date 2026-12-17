"use client";

import React, { forwardRef } from "react";
import "../../../globals.css"
const BlueMarquee = forwardRef(
  (
    {
      items = ["ENGINEERED", "FOR", "GROWTH"],
      repeat = 6,
      blurMiddle = true,
      blurAmount = "backdrop-blur-[6px]",
      className = "",
    },
    ref
  ) => {
    const repeatedItems = Array.from({ length: repeat }, () => items).flat();

    return (
      <div
        ref={ref}
        className={`relative w-full overflow-hidden bg-[#0088FF] py-2.5 text-white select-none ${className}`}
      >
        {/* Scrolling Track */}
        <div className="flex w-max animate-marquee text-[17px] font-bold tracking-[-0.02em] uppercase">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {repeatedItems.map((word, idx) => (
                <span key={`${copy}-${idx}`} className="px-8 whitespace-nowrap">
                  {word}
                </span>
              ))}
            </div>
          ))}
        </div>

        {/* Feathered Center Blur Overlay */}
        {blurMiddle && (
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 left-1/2 w-[42%] -translate-x-1/2 bg-[#0088FF]/20 ${blurAmount} mask-[linear-gradient(to_right,transparent_0%,black_25%,black_75%,transparent_100%)]`}
          />
        )}
      </div>
    );
  }
);

BlueMarquee.displayName = "BlueMarquee";
export default BlueMarquee;