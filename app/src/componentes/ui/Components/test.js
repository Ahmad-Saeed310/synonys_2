"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const Image = ({ src }) => {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      gsap.from(containerRef.current, {
        clipPath: "inset(90% 0% 0% 0%)", // change 90% to 100% to start fully hidden
        duration: 0.7,
        ease: "power4.inOut",
        // delay:7
        scrollTrigger:{
          trigger:containerRef.current,
          start:"top 70%",
          markers:true,
          toggleActions: "play none none reverse",
        }
      });
    },
    { scope: containerRef }
  );

  return (
    // <div
    //   ref={containerRef}
    //   className="relative image w-full h-[100dvh] overflow-hidden bg-neutral-950"
    // >
      <img
       ref={containerRef}
        src={src}
        // alt="Digital Art Direction"
        // className="w-full h-full object-cover"
      />
    // </div>
  );
};

export default Image;