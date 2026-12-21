"use client"
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {SplitText} from "gsap/SplitText";

const Text=()=>{

    useGSAP(()=>{
    //    let word;
       let split = SplitText.create(".text", { type: "chars" });

  gsap.from(split.chars, {
    opacity: 0,
    duration: 1, 
    ease:"power4.inOut",
    mask: "chars",
      yPercent: 100, 
    //   autoAlpha: 0, 
      stagger: 0.05,
     

  });
    })

return (
    <div className="text-black text-[clamp(1.5rem,4vw,2.5rem)] font-bold tracking-[-0.02em] leading-[1.08]">
      <span className="inline-block text">ENGINEERED</span>
      {/* <span className="inline-block text">FOR</span>
      <span className="inline-block text">GROWTH</span> */}
    </div>
  );


}

export default Text;