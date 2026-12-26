// "use client";

// import { useRef } from "react";
// import gsap from "gsap";
// import { useGSAP } from "@gsap/react";

// const Image = ({ img, path }) => {
//   const containerRef = useRef(null);

//   useGSAP(
//     () => {
//       gsap.from(containerRef.current, {
//         clipPath: path || "inset(90% 0% 0% 0%)", // change 90% to 100% to start fully hidden
//         duration: 0.7,
//         ease: "power4.inOut",
//         delay:7
//       });
//     },
//     { scope: containerRef, dependencies: [path] }
//   );

//   return (
//     <div
//       ref={containerRef}
//       className="relative image w-full h-[100dvh] overflow-hidden bg-neutral-950"
//     >
//       <img
//         src={img || "/imbalof.png"}
//         alt="Digital Art Direction"
//         className="w-full h-full object-cover"
//       />
//     </div>
//   );
// };

// export default Image;