"use client"
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";

const Text = ({ children, classname }) => {

  const texttypes = [
    { classes: "text-black text-[clamp(1.5rem,4vw,2.5rem)] font-bold tracking-[-0.02em] leading-[1.08]" },
  ]

  useGSAP(() => {
    //    let word;
    let split = SplitText.create(".text", { type: "chars", mask: "chars" });

    gsap.from(split.chars, {
      opacity: 0,
      duration: 1,
      delay: 9,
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
  })

  return (
    // <div className="text-black text-[clamp(1.5rem,4vw,2.5rem)] font-bold tracking-[-0.02em] leading-[1.08]">
    //   <span className="inline-block text">ENGINEERED</span>
    //   {/* <span className="inline-block text">FOR</span>
    //   <span className="inline-block text">GROWTH</span> */}
    // </div>
    <div className={`${classname}` || texttypes[0].classes}>{children}</div>
  );


}

export default Text;