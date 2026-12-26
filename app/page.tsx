"use client";

import React, { useRef } from "react";
import Navbar from "./src/componentes/layout/Navbar";
import HeroSection from "./src/componentes/sections/HeroSection";
import StatementSection from "./src/componentes/sections/StatementSection";
import ProjectsSection from "./src/componentes/sections/ProjectSection";
import StudioSection from "./src/componentes/sections/StudioSection";
import BannerTextSection from "./src/componentes/sections/BannerTextSection";
import ProcessSection from "./src/componentes/sections/ProcessSection";
import FooterSection from "./src/componentes/sections/FooterSection";

import Carousel from "./src/componentes/sections/Carousel"; 
import HeroGlass from "./src/componentes/sections/HeroGlass";




import { useState } from "react";
// import Navbar from "@/components/Navbar";
// import SynonysLoader from "./src/componentes/ui/Loading/Loading";

// export default function Page() {
  
  
  
  export default function HomePage() {
  const [loaded, setLoaded] = useState(false);
  // Layout & Hero Refs
  // const navRef = useRef(null);
  const heroSectionRef = useRef(null);
  const heroTitleRef = useRef(null);
  const heroMarqueeRef = useRef(null);

  // Statement Section Refs
  const statementSectionRef = useRef(null);
  const statementTextRef = useRef(null);
  const box1Ref = useRef(null);
  const box2Ref = useRef(null);
  const box3Ref = useRef(null);
  const crtImageRef = useRef(null);

  // Projects & Studio Refs
  const projectsSectionRef = useRef(null);
  const galleryTrackRef = useRef(null);
  const studioSectionRef = useRef(null);
  const studioCardRef = useRef(null);

  // Banner & Pinned Process Refs
  const bannerSectionRef = useRef(null);
  const bannerBrandRef = useRef(null);
  const processSectionRef = useRef(null);
  const processStepTitleRef = useRef(null);
  const processStepBodyRef = useRef(null);

  // Footer Refs
  const footerSectionRef = useRef(null);
  const ticketCardRef = useRef(null);
  const footerWordmarkRef = useRef(null);




  return (
    <main className="w-full bg-white text-black antialiased selection:bg-[#0088FF] selection:text-white">
      {/* <Navbar ref={navRef} /> */}
       {/* return ( */}
    {/* <main className="relative min-h-screen bg-white"> */}
      <Navbar brandVisible={loaded} />

      {/* {!loaded && (
        <SynonysLoader
          onComplete={() => setLoaded(true)}
          boxClassName="bg-[#5B5B9A]"
          textClassName="text-[#5B5B9A]"
        />
      )} */}
{/* <HeroGlass /> */}
      <HeroSection
        ref={heroSectionRef}
        titleRef={heroTitleRef}
        marqueeRef={heroMarqueeRef}
      />

      <StatementSection
        ref={statementSectionRef}
        statementRef={statementTextRef}
        inlineBoxRefs={[box1Ref, box2Ref, box3Ref]}
        centerImageRef={crtImageRef}
      />

      {/* <ProjectsSection
        ref={projectsSectionRef}
        galleryTrackRef={galleryTrackRef}
      /> */}
      <Carousel/>
      <StudioSection
        ref={studioSectionRef}
        cardRef={studioCardRef}
      />

      <BannerTextSection
        ref={bannerSectionRef}
        brandRef={bannerBrandRef}
      />

      <ProcessSection
        ref={processSectionRef}
        stepTitleRef={processStepTitleRef}
        stepBodyRef={processStepBodyRef}
      />

      <FooterSection
        ref={footerSectionRef}
        ticketCardRef={ticketCardRef}
        wordmarkRef={footerWordmarkRef}
      />
    </main>
  );
}