"use client";
import React, { forwardRef } from "react";
import Link from "next/link";
import { StaggerBlurEffect } from "../ui/stagger-blur-effect";

const Navbar = forwardRef(({ className = "", brandVisible = true }, ref) => {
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
        <img
          src="/logo.png"
          alt="Brand Mark"
          className={`w-8 h-8 transition-opacity duration-300 ${
            brandVisible ? "opacity-100" : "opacity-0"
          }`}
        />
        <span
          data-nav-brand
          className={`flex items-center transition-opacity duration-200 ${
            brandVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          SYN
          <span className="inline-block mx-[1px] text-[#5B5B9A] font-black text-[20px]">
            +
          </span>
          NYS
        </span>
      </Link>

      {/* Right Navigation Links */}
      <nav className="pointer-events-auto flex items-center gap-9 text-stone-900 text-[2vh] font-medium tracking-[0.02em] uppercase">
        <Link href="#about" className="hover:opacity-70 transition-opacity text-[2vh]">
          <StaggerBlurEffect>ABOUT</StaggerBlurEffect>
        </Link>
        <Link
          href="#work"
          className="inline-flex items-center gap-1 hover:opacity-70 transition-opacity"
        >
          <StaggerBlurEffect>EXPLORE OUR WORK ↗</StaggerBlurEffect>
        </Link>
        <Link href="#contact" className="hover:opacity-70 transition-opacity">
          <StaggerBlurEffect>CONTACT US</StaggerBlurEffect>
        </Link>
      </nav>
    </header>
  );
});

Navbar.displayName = "Navbar";
export default Navbar;