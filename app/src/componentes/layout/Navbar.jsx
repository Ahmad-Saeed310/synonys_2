"use client";

import React, { forwardRef } from "react";
import Link from "next/link";

const Navbar = forwardRef(({ className = "" }, ref) => {
  return (
    <header
      ref={ref}
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-12 py-7 bg-transparent pointer-events-none ${className}`}
    >
      {/* Left Brand Mark */}
      <Link
        href="/"
        className="pointer-events-auto flex items-center gap-2 text-[#5B5B9A] font-medium text-[22px] tracking-[-0.03em]"
      >
        {/* Custom Geometric Mark Placeholder */}
        <svg
          width="26"
          height="24"
          viewBox="0 0 26 24"
          fill="none"
          className="text-[#4B4B7C]"
        >
          <path
            d="M11 2H17V9H23V15H17V22H11V15H3V9H11V2Z"
            fill="currentColor"
            fillOpacity="0.85"
          />
        </svg>
        <span className="flex items-center">
          SYN
          <span className="inline-block mx-[1px] text-[#5B5B9A] font-black text-[20px]">
            +
          </span>
          NYS
        </span>
      </Link>

      {/* Right Navigation Links */}
      <nav className="pointer-events-auto flex items-center gap-9 text-[#FF1E1E] text-[13px] font-medium tracking-[0.02em] uppercase">
        <Link href="#about" className="hover:opacity-70 transition-opacity">
          ABOUT
        </Link>
        <Link
          href="#work"
          className="inline-flex items-center gap-1 hover:opacity-70 transition-opacity"
        >
          EXPLORE OUR WORK
          <span className="text-[14px] leading-none">↗</span>
        </Link>
        <Link href="#contact" className="hover:opacity-70 transition-opacity">
          CONTACT US
        </Link>
      </nav>
    </header>
  );
});

Navbar.displayName = "Navbar";
export default Navbar;