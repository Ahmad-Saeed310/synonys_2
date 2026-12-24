"use client"
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(SplitText,useGSAP,ScrollTrigger);

import {useRef} from "react";

const Text = ({ children, classname }) => {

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
  );


}

export default Text;