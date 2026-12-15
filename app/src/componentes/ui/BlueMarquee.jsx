"use client";

import React, { forwardRef } from "react";

const BlueMarquee = forwardRef(
  ({ items = ["ENGINEERED", "FOR", "GROWTH"], repeat = 2, className = "" }, ref) => {
    const repeatedItems = Array.from({ length: repeat }, () => items).flat();

    return (
      <div
        ref={ref}
        className={`w-full bg-[#0088FF] text-white py-2.5 px-12 select-none overflow-hidden ${className}`}
      >
        <div className="w-full flex items-center justify-between font-bold text-[17px] tracking-[-0.02em] uppercase">
          {repeatedItems.map((word, idx) => (
            <span key={idx} className="whitespace-nowrap">
              {word}
            </span>
          ))}
        </div>
      </div>
    );
  }
);

BlueMarquee.displayName = "BlueMarquee";
export default BlueMarquee;