"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
<<<<<<< HEAD
import { SplitText, ScrollTrigger } from "gsap/all";
import { useRef } from "react";
=======
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(SplitText,useGSAP,ScrollTrigger);

import {useRef} from "react";
>>>>>>> 41baf656c71b94607ab2d505c67e3e6edc309b43

gsap.registerPlugin(SplitText, useGSAP, ScrollTrigger);

<<<<<<< HEAD
const VARIANT_STYLES = {
  heroDisplay:
    "font-black uppercase tracking-[-0.05em] leading-[0.85] text-[clamp(5.5rem,14.5vw,8rem)] text-black",
  statement:
    "tracking-[-0.03em] leading-[1.08] text-[clamp(2.25rem,4.3vw,4.15rem)] text-black",
  sectionTitle:
    "font-bold tracking-[-0.04em] leading-none text-[clamp(2.5rem,4.2vw,4rem)] text-black",
  subHeadline:
    "font-bold tracking-[-0.03em] leading-[1.08] text-[clamp(1.25rem,1.85vw,1.75rem)] text-black",
  microBold:
    "font-bold uppercase tracking-[-0.07em] leading-[0.9] text-[4vh] text-black",
  microCaption:
    "font-semibold tracking-[-0.01em] leading-[1.15] text-[10px] text-black",
  bannerLine:
    "tracking-[-0.035em] leading-[1.05] text-[clamp(2.5rem,4.5vw,4.35rem)] text-black uppercase",
  processStep:
    "font-bold tracking-[-0.035em] leading-none text-[clamp(2.25rem,3.6vw,3.5rem)] text-black",
  processBody:
    "font-normal tracking-[-0.02em] leading-[1.28] text-[clamp(1.35rem,2.1vw,2rem)] text-black",
};

const Text = ({ children, className = "", variant }) => {
  const textRef = useRef(null);
  const combinedClasses = `${VARIANT_STYLES[variant] || ""} ${className}`.trim();

  useGSAP(
    () => {
      const el = textRef.current;
      if (!el) return;
=======
  const textRef = useRef(null);

  const texttypes = [
    { classes: "text-black text-[clamp(1.5rem,4vw,2.5rem)] font-bold tracking-[-0.02em] leading-[1.08]" },
  ]

  useGSAP(() => {
    //    let word;
    let split = SplitText.create(textRef.current, { type: "words", mask: "words" });

    gsap.from(split.words, {
      opacity: 0,
      duration: 1,
      delay: .3,
      ease: "power4.inOut",
      // mask: "chars",
      yPercent: 100,
      //   autoAlpha: 0,    
      stagger: 0.05,
      scrollTrigger: {
        trigger: ".text",
        start: "top 90%",
        end: "bottom 20%",
        toggleActions: "play none none reverse",
        markers:"true"
      },
>>>>>>> 41baf656c71b94607ab2d505c67e3e6edc309b43

      const split = SplitText.create(el, {
        type: "words",
        mask: "words",
      });

<<<<<<< HEAD
      gsap.from(split.words, {
        opacity: 0,
        yPercent: 100,
        duration: 1,
        ease: "power4.inOut",
        stagger: 0.05,
        scrollTrigger: {
          trigger: el,
          markers:"true",
          start: "top 90%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
          // markers: true, // uncomment to debug trigger positions
        },
      });

      return () => split.revert();
    },
    { scope: textRef }
=======
    });
  },
{scope: textRef.current})

  return (
    // <div className="text-black text-[clamp(1.5rem,4vw,2.5rem)] font-bold tracking-[-0.02em] leading-[1.08]">
    //   <span className="inline-block text">ENGINEERED</span>
    //   {/* <span className="inline-block text">FOR</span>
    //   <span className="inline-block text">GROWTH</span> */}
    // </div>
    <div  ref={textRef} className={`${classname}` || texttypes[0].classes}>{children}</div>
>>>>>>> 41baf656c71b94607ab2d505c67e3e6edc309b43
  );

  return (
    <div ref={textRef} className={combinedClasses}>
      {children}
    </div>
  );
};

export default Text;