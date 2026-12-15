"use client";

import React, { forwardRef } from "react";
import AnimatedText from "@/components/ui/AnimatedText";

const DEFAULT_PROJECTS = [
  { id: 1, title: "Abstract Ribbon", image: "/images/project-1.jpg", curve: "left" },
  { id: 2, title: "Plaster", image: "/images/project-2.jpg", curve: "none" },
  { id: 3, title: "Iridescent Bust", image: "/images/project-3.jpg", curve: "none" },
  { id: 4, title: "Editorial Frame", image: "/images/project-4.jpg", curve: "right" },
];

const ProjectsSection = forwardRef(
  ({ headerRef, galleryTrackRef, activeTitleRef, projects = DEFAULT_PROJECTS }, ref) => {
    return (
      <section ref={ref} id="work" className="w-full bg-white pt-28">
        {/* Top 3-Column Editorial Header */}
        <div
          ref={headerRef}
          className="w-full px-12 pb-12 grid grid-cols-12 items-start gap-6"
        >
          <div className="col-span-5">
            <AnimatedText as="h2" variant="sectionTitle">
              Selected work
            </AnimatedText>
          </div>

          <div className="col-span-4">
            <AnimatedText as="p" variant="subHeadline">
              Selected experiments.
              <br />
              Real-world ambitions.
            </AnimatedText>
          </div>

          <div className="col-span-3 flex justify-end">
            <AnimatedText
              as="p"
              variant="microCaption"
              className="text-right max-w-[260px]"
            >
              A collection of ideas, identities, and digital experiences brought
              to life through curiosity, precision, and a refusal to settle for
              the obvious.
            </AnimatedText>
          </div>
        </div>

        {/* Dark Showcase Stage */}
        <div className="relative w-full h-[640px] bg-[#161419] overflow-hidden flex flex-col justify-between pt-20 pb-8">
          {/* Card Strip */}
          <div
            ref={galleryTrackRef}
            className="w-full flex items-center justify-between gap-5 px-4"
          >
            {projects.map((project) => (
              <div
                key={project.id}
                className={`relative h-[430px] flex-1 overflow-hidden bg-neutral-900 ${
                  project.curve === "left"
                    ? "rounded-tl-[110px]"
                    : project.curve === "right"
                    ? "-skew-y-6 rounded-br-[90px]"
                    : ""
                }`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* Active Project Label */}
          <div className="w-full text-center mt-4">
            <AnimatedText
              ref={activeTitleRef}
              as="h3"
              variant="subHeadline"
              className="text-white text-[22px]"
            >
              Plaster
            </AnimatedText>
          </div>
        </div>
      </section>
    );
  }
);

ProjectsSection.displayName = "ProjectsSection";
export default ProjectsSection;