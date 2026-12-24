"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const LETTERS = ["S", "Y", "N", "O", "N", "Y", "S"];
const CENTER_INDEX = 3; // "O"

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
      const centerCol = cols[CENTER_INDEX];

      if (!centerCol) return;

      // Measure each column's exact horizontal offset back to the center "O"
      const centerRect = centerCol.getBoundingClientRect();
      const centerX = centerRect.left + centerRect.width / 2;
      const offsetsToCenter = cols.map((col) => {
        const r = col.getBoundingClientRect();
        return centerX - (r.left + r.width / 2);
      });

      const otherCols = cols.filter((_, i) => i !== CENTER_INDEX);

      // Start state: center box ready to unfold, side boxes tucked cleanly behind it
      gsap.set(centerCol, {
        x: 0,
        y: 0,
        opacity: 1,
        scaleY: 0,
        transformOrigin: "top top",
      });
      gsap.set(otherCols, {
        x: (i) => {
          const originalIdx = i >= CENTER_INDEX ? i + 1 : i;
          return offsetsToCenter[originalIdx];
        },
        y: 0,
        opacity: 0,
        scaleY: 0.4,
        transformOrigin: "center center",
      });
      gsap.set(boxes, {
        clipPath: "inset(0% 0% 0% 0%)",
      });

      const tl = gsap.timeline({
        onComplete: () => {
          const target = document.querySelector(targetSelector);

          if (!target || !word) {
            gsap.to(containerRef.current, {
              opacity: 0,
              duration: 0.5,
              ease: "power3.inOut",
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
            delay: 0.2,
            onComplete: () => {
              if (containerRef.current) {
                containerRef.current.style.pointerEvents = "none";
              }
              onComplete?.();
            },
          });

          dockTl
            .to(bg, { opacity: 0, duration: 0.6, ease: "power2.inOut" }, 0)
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
            .to(cols, { color: "#5B5B9A", duration: 0.6, ease: "power2.inOut" }, 0);
        },
      });

      // 1. Center box ("O") unfolds smoothly along Y
      tl.to(centerCol, {
        scaleY: 1,
        duration: 0.45,
        ease: "power3.out",
      });

      // 2. Side boxes glide out from behind center while unfolding to full height
      tl.to(
        otherCols,
        {
          opacity: 1,
          x: 0,
          scaleY: 1,
          duration: 0.6,
          ease: "power4.inOut",
          // stagger: {
          //   each: 0.055,
          //   from: "center",
          // },
        },
        "-=0.18"
      );

      // 3. First fluid wave -> settle cleanly at y: 0
      tl.to(
        cols,
        {
          y: -66,
          scale: 1.1,
          duration: 0.3,
          ease: "sine.inOut",
          yoyo: true,
          repeat: 1,
          stagger: {
            each: 0.045,
            from: "start",
          },
        },
        "+=0.08"
      );

      // Short intentional beat between wave sets
      tl.to({}, { duration: 0.8 });

      // 4. Two fluid waves -> settle cleanly at y: 0
      tl.to(cols, {
        scale: 1.3,
        y: -66,
        duration: 0.18,
        ease: "sine.inOut",
        yoyo: true,
        
        repeat: 3, // 2 full up-down waves
        stagger: {
          each: 0.045,
          from: "start",
        },
      });

      // Short beat before reveal
      tl.to({}, { duration: 0.14 });

      // 5. Curtain reveal (no squishing): O -> both Ys -> both Ns -> both Ss
      REVEAL_GROUPS.forEach((group, idx) => {
        const targetBoxes = group.map((i) => boxes[i]).filter(Boolean);
        tl.to(
          targetBoxes,
          {
            clipPath: "inset(0% 0% 100% 0%)",
            duration: 0.5,
            ease: "power4.inOut",
          },
          idx === 0 ? "+=0.02" : "-=0.22"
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
            style={{ zIndex: index === CENTER_INDEX ? 10 : 5 - Math.abs(index - CENTER_INDEX) }}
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
              className={`absolute inset-0 will-change-[clip-path] ${boxClassName}`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}