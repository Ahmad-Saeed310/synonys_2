"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const LETTERS = ["S", "Y", "N", "O", "N", "Y", "S"];

// Reveal order: O -> both Ys -> both Ns -> both Ss
const REVEAL_GROUPS = [
  [3],    // O
  [1, 5], // Y, Y
  [2, 4], // N, N
  [0, 6], // S, S
];

export default function SynonysLoader({
  onComplete,
  boxClassName = "bg-black",
  textClassName = "text-black",
  bgClassName = "bg-white",
  className = "",
}) {
  const containerRef = useRef(null);
  const colsRef = useRef([]);
  const boxesRef = useRef([]);

  useGSAP(
    () => {
      const cols = colsRef.current.filter(Boolean);
      const boxes = boxesRef.current.filter(Boolean);

      // Start state: columns hidden above at y: -100, boxes fully covering letters
      gsap.set(cols, { opacity: 0, y: -10 });
      gsap.set(boxes, { scaleY: 1, transformOrigin: "top center" });

      // 1. Continuous staggered vertical movement (-100 <-> 100) on each column
      const moveTweens = cols.map((col, i) =>
        gsap.to(col, {
          opacity: 1,
          y: 10,
          duration: 0.45,
          delay: i * 0.06,
          ease: "power4.inOut",
          repeat: -1,
          yoyo: true,
        })
      );

      // 2. Reveal timeline starting on the 3rd movement
      const revealTl = gsap.timeline({
        delay: 0.45 * 2.5,
        onComplete: () => {
          gsap.to(containerRef.current, {
            opacity: 0,
            duration: 0.5,
            delay: 0.45,
            ease: "power4.inOut",
            onComplete: () => {
              if (containerRef.current) {
                containerRef.current.style.pointerEvents = "none";
              }
              onComplete?.();
            },
          });
        },
      });

      // Stop movement, settle to y: 0, and collapse the box upward with power4.inOut
      REVEAL_GROUPS.forEach((group, idx) => {
        const position = idx === 0 ? 0 : "-=0.1";

        revealTl.add(() => {
          group.forEach((i) => {
            moveTweens[i]?.kill();
            gsap.to(cols[i], {
              opacity: 1,
              y: 0,
              duration: 0.55,
              ease: "power4.inOut",
            });
          });
        }, position);

        const targetBoxes = group.map((i) => boxes[i]).filter(Boolean);
        revealTl.to(
          targetBoxes,
          {
            scaleY: 0,
            duration: 0.55,
            ease: "power4.inOut",
          },
          position
        );
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 z-[9999] flex items-center justify-center ${bgClassName} ${className}`.trim()}
      aria-label="Loading synonys"
    >
      <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
        {LETTERS.map((letter, index) => (
          <div
            key={`${letter}-${index}`}
            ref={(el) => {
              colsRef.current[index] = el;
            }}
            className="relative flex h-16 w-12 items-center justify-center will-change-transform sm:h-24 sm:w-16 md:h-28 md:w-20"
          >
            {/* Letter always stays right behind its box */}
            <span
              className={`select-none text-4xl font-black tracking-tight sm:text-6xl md:text-7xl ${textClassName}`}
            >
              {letter}
            </span>

            {/* Covering box collapses upward to reveal the letter */}
            <div
              ref={(el) => {
                boxesRef.current[index] = el;
              }}
              className={`absolute inset-0 will-change-transform ${boxClassName}`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}