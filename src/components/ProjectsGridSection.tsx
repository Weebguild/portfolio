"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { SITE, type ProjectItem } from "@/data/site";

gsap.registerPlugin(ScrollTrigger);

function LaptopScreenArt({ project }: { project: ProjectItem }) {
  const { bg, surface, ink, accent } = project.palette;

  if (project.visualType === "terminal") {
    return (
      <div className="space-y-1.5 font-mono text-[10px] sm:text-[11px] leading-relaxed opacity-90">
        <div style={{ color: accent }}>$ shellsmith init --alpine</div>
        <div>✓ detected next.js + typescript</div>
        <div>✓ linked voxel preview engine</div>
        <div className="inline-block w-2 h-3.5 align-middle" style={{ backgroundColor: accent }} />
      </div>
    );
  }

  if (project.visualType === "dashboard") {
    return (
      <div className="grid grid-cols-6 gap-1.5 items-end h-14 mt-2">
        {[42, 70, 52, 92, 65, 84].map((h, i) => (
          <div
            key={i}
            style={{
              height: `${h}%`,
              backgroundColor: i === 3 ? accent : `${ink}24`,
            }}
          />
        ))}
      </div>
    );
  }

  if (project.visualType === "canvas") {
    return (
      <div className="flex items-center justify-center h-14 mt-2">
        <div className="relative flex items-end gap-1.5">
          <div className="w-6 h-6" style={{ backgroundColor: "#2a7f66" }} />
          <div className="w-9 h-10" style={{ backgroundColor: accent }} />
          <div className="w-5 h-5" style={{ backgroundColor: "#e69f28" }} />
        </div>
      </div>
    );
  }

  if (project.visualType === "grid") {
    return (
      <div className="grid grid-cols-3 gap-1.5 mt-2">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="h-5"
            style={{
              backgroundColor: i === 1 || i === 4 ? accent : surface,
              border: `1px solid ${ink}22`,
            }}
          />
        ))}
      </div>
    );
  }

  if (project.visualType === "utility") {
    return (
      <div className="space-y-1.5 mt-2">
        {["worker-01", "sync-job"].map((name, i) => (
          <div
            key={name}
            className="px-2 py-1 flex items-center justify-between text-[10px] font-mono"
            style={{ backgroundColor: surface, border: `1px solid ${ink}18` }}
          >
            <span>{name}</span>
            <span style={{ color: i === 0 ? "#1b5e4b" : accent }}>● ok</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="mt-2 space-y-1.5">
      <div className="h-2.5 w-4/5" style={{ backgroundColor: bg === "#f4eedc" ? "#141c2420" : `${ink}20` }} />
      <div className="h-2.5 w-3/5" style={{ backgroundColor: accent }} />
    </div>
  );
}

function PixelLaptopCard({ project }: { project: ProjectItem }) {
  const { bg, surface, ink, accent } = project.palette;

  return (
    <a
      href={project.href}
      className="laptop-reveal group block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1b5e4b]"
    >
      {/* Pixel Laptop Lid / Bezel */}
      <div className="relative bg-[#141c24] p-2.5 sm:p-3 pixel-panel-dark transition-transform duration-200 group-hover:-translate-y-2">
        <div className="flex justify-center mb-1.5" aria-hidden="true">
          <span className="w-1.5 h-1.5 bg-[#4b5563]" />
        </div>

        {/* Screen */}
        <div
          className="relative aspect-[16/10] w-full overflow-hidden p-4 sm:p-5 flex flex-col justify-between"
          style={{ backgroundColor: bg, color: ink }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 inline-block" style={{ backgroundColor: accent }} />
              <span className="font-sans text-[11px] font-semibold lowercase opacity-75">
                {project.category}
              </span>
            </div>
            <span
              className="px-2 py-0.5 text-[10px] font-sans font-semibold lowercase"
              style={{ backgroundColor: surface, color: ink, border: `1px solid ${ink}22` }}
            >
              {project.metric}
            </span>
          </div>

          <div className="my-auto py-1">
            <div
              className="font-[family-name:var(--font-pixel)] text-2xl sm:text-[1.75rem] font-bold lowercase leading-tight"
              style={{ color: ink }}
            >
              {project.title}
            </div>
            <LaptopScreenArt project={project} />
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-current/15">
            <span className="text-[11px] font-medium opacity-70 truncate pr-2">
              {project.summary}
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-75 group-hover:opacity-100" />
          </div>
        </div>
      </div>

      {/* Stepped Pixel Laptop Base / Hinge */}
      <div className="px-1 transition-transform duration-200 group-hover:-translate-y-2">
        <div className="mx-auto w-[96%] h-2.5 bg-[#2a3644] border-x-2 border-b-2 border-[#141c24] flex justify-center">
          <div className="w-16 h-1.5 bg-[#141c24]/75" />
        </div>
        <div className="mx-auto w-[86%] h-1.5 bg-[#141c24]" />
      </div>

      {/* Title + Metadata */}
      <div className="mt-4 flex items-baseline justify-between gap-2 px-1">
        <h3 className="font-[family-name:var(--font-pixel)] text-2xl font-bold lowercase text-[#141c24] group-hover:text-[#1b5e4b] transition-colors">
          {project.title}
        </h3>
        <p className="text-xs sm:text-sm font-medium text-[#4b5563] lowercase whitespace-nowrap">
          {project.category} · {project.role} · {project.year}
        </p>
      </div>
    </a>
  );
}

export function ProjectsGridSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".laptop-reveal", {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="paper-bg py-18 sm:py-26 px-5 sm:px-6"
    >
      <div className="max-w-[960px] mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-[family-name:var(--font-pixel)] text-[clamp(2.4rem,5.5vw,3.8rem)] font-bold leading-[1.02] lowercase text-[#141c24]">
            selected work
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#4b5563] max-w-[540px] mx-auto">
            a mix of full-stack apps, creative frontends, and sharp little developer tools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-9 gap-y-14">
          {SITE.projects.map((project) => (
            <PixelLaptopCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
