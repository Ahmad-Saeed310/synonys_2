"use client";

import React, { forwardRef } from "react";
import Link from "next/link";
import AnimatedText from "../ui/AnimatedIext";
import BlueMarquee from "../ui/BlueMarquee";

import TearTicket from '../ui/TearTicket';

const NAV_ITEMS = ["Work", "Capabilities", "Studio", "Insights", "Contact"];
const SOCIAL_ITEMS = ["Instagram", "Behance", "LinkedIn", "Awwwards"];

const FooterSection = forwardRef(
  ({ ticketCardRef, marqueeRef, wordmarkRef }, ref) => {
    return (
      <footer
        ref={ref}
        id="contact"
        className="w-full bg-white pt-28 pb-10 flex flex-col justify-between overflow-hidden"
      >
        {/* Top Centered Exhibition Ticket Card */}
        <div className="w-full flex justify-center pb-20 px-12">
          <div
            ref={ticketCardRef}
            className="w-[50vw] h-[50vh] bg-red-300  flex items-center justify-center shadow-xl"
          >
            {/* Tilted Ticket Graphic */}
            {/* <div className="w-full h-full bg-[#222225] rounded-2xl p-4 flex items-stretch justify-between rotate-[2.5deg] border border-white/10 text-white">
              {/* Left Gallery Preview */}
              {/* <div className="w-[62%] flex flex-col justify-between pr-3">
                <div className="w-full h-[78%] rounded-xl overflow-hidden bg-neutral-800">
                  <img
                    src="/images/gallery-ticket.jpg"
                    alt="Spectrum Rooftop Gallery"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between text-[12px] pt-2 px-1">
                  <span className="font-semibold">Spectrum</span>
                  <span className="text-white/50 text-[11px]">14 Nov</span>
                </div>
              </div> */}

              {/* Dotted Perforation Divider */}
              {/* <div className="border-l-2 border-dotted border-black/70 my-1" /> */}

              {/* Right Ticket Stub */}
              {/* <div className="w-[34%] pl-3 py-2 flex flex-col justify-between">
                <div>
                  <p className="font-semibold text-[15px] leading-tight">
                    Admit one
                  </p>
                  <p className="text-[11px] text-white/50 mt-2 leading-snug">
                    Rooftop gallery
                    <br />
                    Until 30 Nov
                  </p>
                </div>
                <p className="text-[11px] text-white/50">No. 284619</p>
              </div> */}
            {/* </div> */}
            {/* import TearTicket from './TearTicket'; */}

<TearTicket
  image="/spectrum.jpg"
  imageAlt="Visitors in a walkway of coloured glass"
  stub={
    <div>
      <h3>Admit one</h3>
      <p>Rooftop gallery · Until 30 Nov</p>
      <span>No. 284619</span>
    </div>
  }
  orientation="horizontal"
  scrim
  imageRadius={8}
  onTear={() => markAsUsed(ticket.id)}
  width={460}
  height={250}
  stubSize={150}
  radius={16}
  holes={12}
  holeSize={6}
  notch={3}
  roughness={0}
  tearAngle={30}
  stretch={30}
  resistance={0.45}
  rotate={4}
  tilt
  tiltMax={9}
  tiltReach={260}
  parallax={6}
  perspective={1000}
  background="#1c1c1e"
  color="#f5f5f5"
  border
  borderWidth={1}
  recenter
>
  <span>Spectrum</span>
</TearTicket> 
          </div>
        </div>

        {/* Full-Width Electric Blue Marquee */}
        <BlueMarquee
          ref={marqueeRef}
          items={["ENGINEERED", "FOR", "GROWTH"]}
          repeat={2}
        />

        {/* Bottom Mega-Footer */}
        <div className="w-full px-12 pt-10 flex items-end justify-between">
          {/* Left Navigation Stack */}
          <ul className="space-y-0.5">
            {NAV_ITEMS.map((item) => (
              <li key={item}>
                <Link href={`#${item.toLowerCase()}`}>
                  <AnimatedText
                    as="span"
                    variant="subHeadline"
                    className="text-[22px] leading-[1.05] hover:opacity-60 transition-opacity"
                  >
                    {item}
                  </AnimatedText>
                </Link>
              </li>
            ))}
          </ul>

          {/* Center Giant Brand Wordmark + Legal Row */}
          <div className="flex flex-col items-start">
            <AnimatedText ref={wordmarkRef} as="div" variant="heroDisplay" mask>
              SYNONYS
            </AnimatedText>
            <div className="w-full flex items-center justify-between pt-3 text-[12px] font-bold text-black">
              <span>We make the digital space a little less predictable.</span>
              <span>&copy; 2026 SYNONYS. ALL RIGHTS RESERVED.</span>
            </div>
          </div>

          {/* Right Social Links Stack */}
          <ul className="space-y-0.5 text-right">
            {SOCIAL_ITEMS.map((social) => (
              <li key={social}>
                <a
                  href={`https://${social.toLowerCase()}.com`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <AnimatedText
                    as="span"
                    variant="subHeadline"
                    className="text-[22px] leading-[1.05] hover:opacity-60 transition-opacity"
                  >
                    {social}
                  </AnimatedText>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    );
  }
);

FooterSection.displayName = "FooterSection";
export default FooterSection;