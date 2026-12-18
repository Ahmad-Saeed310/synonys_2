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
  targetSelector = "[data-nav-brand]",
  boxClassName = "bg-black",
  textClassName = "text-black",
  bgClassName = "bg-white",
  className = "",
}) {
  const containerRef = useRef(null);
  const bgRef = useRef(null);
  const wordRef = useRef(null);
  const colsRef = useRef([]);
  const boxesRef = useRef([]);

  useGSAP(
    () => {
      const cols = colsRef.current.filter(Boolean);
      const boxes = boxesRef.current.filter(Boolean);
      const word = wordRef.current;
      const bg = bgRef.current;

      // Start state: columns at y: -50, boxes covering letters
      gsap.set(cols, { opacity: 1, y: -50 });
      gsap.set(boxes, { scaleY: 1, transformOrigin: "top center" });

      // 1. Continuous staggered vertical movement (-50 <-> 50)
      const moveTweens = cols.map((col, i) =>
        gsap.to(col, {
          opacity: 1,
          y: 50,
          duration: 0.25,
          delay: i * 0.06,
          ease: "power1.inOut",
          repeat: -1,
          yoyo: true,
        })
      );

      // 2. Stop -> Settle -> Reveal -> Fly to Navbar
      const revealTl = gsap.timeline({
        delay: 0.45 * 2.5,
        onComplete: () => {
          const target = document.querySelector(targetSelector);

          if (!target || !word) {
            gsap.to(containerRef.current, {
              opacity: 0,
              duration: 0.5,
              ease: "power4.inOut",
              onComplete: () => onComplete?.(),
            });
            return;
          }

          const wordRect = word.getBoundingClientRect();
          const targetRect = target.getBoundingClientRect();

          const dx =
            targetRect.left + targetRect.width / 2 - (wordRect.left + wordRect.width / 2);
          const dy =
            targetRect.top + targetRect.height / 2 - (wordRect.top + wordRect.height / 2);
          const targetScale = targetRect.width / Math.max(wordRect.width, 1);

          const dockTl = gsap.timeline({
            delay: 0.25,
            onComplete: () => {
              if (containerRef.current) {
                containerRef.current.style.pointerEvents = "none";
              }
              onComplete?.();
            },
          });

          dockTl
            .to(
              bg,
              {
                opacity: 0,
                duration: 0.65,
                ease: "power3.inOut",
              },
              0
            )
            .to(
              word,
              {
                x: dx,
                y: dy,
                scale: targetScale,
                color: "#5B5B9A",
                duration: 0.85,
                ease: "power4.inOut",
              },
              0
            )
            .to(
              cols,
              {
                color: "#5B5B9A",
                duration: 0.65,
                ease: "power3.inOut",
              },
              0
            );
        },
      });

      // Step A: Stop all movement and wait until every column settles at y: 0
      revealTl
        .add(() => {
          moveTweens.forEach((t) => t.kill());
        })
        .to(cols, {
          opacity: 1,
          y: 0,
          duration: 0.45,
          ease: "power4.inOut",
        });

      // Step B: Only AFTER settling completes, reveal the letters in order
      REVEAL_GROUPS.forEach((group, idx) => {
        const targetBoxes = group.map((i) => boxes[i]).filter(Boolean);
        revealTl.to(
          targetBoxes,
          {
            scaleY: 0,
            duration: 0.55,
            ease: "power4.inOut",
          },
          idx === 0 ? "+=0.05" : "-=0.1"
        );
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 z-[9999] flex items-center justify-center ${className}`.trim()}
      aria-label="Loading synonys"
    >
      <div ref={bgRef} className={`absolute inset-0 ${bgClassName}`} />

      <div
        ref={wordRef}
        className="relative z-10 flex items-center gap-2 will-change-transform sm:gap-3 md:gap-4"
      >
        {LETTERS.map((letter, index) => (
          <div
            key={`${letter}-${index}`}
            ref={(el) => {
              colsRef.current[index] = el;
            }}
            className="relative flex h-16 w-12 items-center justify-center will-change-transform sm:h-24 sm:w-16 md:h-28 md:w-20"
          >
            <span
              className={`select-none text-4xl font-black tracking-tight sm:text-6xl md:text-7xl ${textClassName}`}
            >
              {letter}
            </span>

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