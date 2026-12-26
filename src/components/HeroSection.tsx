"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight } from "lucide-react";
import { SITE } from "@/data/site";
import { VoxelCharacter } from "./VoxelCharacter";
import { DitherBand } from "./DitherBand";

gsap.registerPlugin(ScrollTrigger);

const BIRDS = [
  { top: "19%", dur: "20s", delay: "-4s", scale: 1.0, dir: "right" as const, opacity: 0.92, color: "#141c24" },
  { top: "24%", dur: "21s", delay: "-6s", scale: 0.78, dir: "right" as const, opacity: 0.95, color: "#fbf7ec" },
  { top: "36%", dur: "25s", delay: "-10s", scale: 0.88, dir: "left" as const, opacity: 0.95, color: "#fbf7ec" },
  { top: "15%", dur: "28s", delay: "-15s", scale: 0.65, dir: "left" as const, opacity: 0.75, color: "#141c24" },
];

function PixelBirdSvg({
  className = "w-7 h-4",
  color = "#141c24",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 11 5"
      className={`${className} pixel-art`}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Tiny pixel body */}
      <rect x="4" y="2" width="3" height="2" fill={color} />
      {/* Flapping pixel wings */}
      <g className="animate-wing">
        <rect x="2" y="1" width="2" height="1" fill={color} />
        <rect x="0" y="0" width="2" height="1" fill={color} />
        <rect x="7" y="1" width="2" height="1" fill={color} />
        <rect x="9" y="0" width="2" height="1" fill={color} />
      </g>
    </svg>
  );
}

const POLLEN_SPECS = [
  { left: "12%", top: "64%", dur: "7.2s", delay: "0s", size: 4 },
  { left: "24%", top: "74%", dur: "6.1s", delay: "1.4s", size: 5 },
  { left: "38%", top: "68%", dur: "8.4s", delay: "0.7s", size: 4 },
  { left: "58%", top: "72%", dur: "6.8s", delay: "2.1s", size: 5 },
  { left: "73%", top: "62%", dur: "7.9s", delay: "0.4s", size: 4 },
  { left: "86%", top: "76%", dur: "6.4s", delay: "1.8s", size: 5 },
  { left: "48%", top: "80%", dur: "8.1s", delay: "3.0s", size: 4 },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 26,
        opacity: 0,
        duration: 0.78,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });

      // Gentle depth parallax on the crisp pixel alpine valley
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative w-full min-h-[84svh] md:min-h-[88svh] flex flex-col justify-between overflow-hidden bg-[#5bcbff]"
    >
      {/* True lossless chunky pixel-art daytime alpine valley */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0 will-change-transform"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/art/valley-day-px.png"
          alt="Chunky 16-bit pixel-art alpine valley with snow-capped peaks, pine forests, cottages, and sunlit meadow"
          className="w-full h-full object-cover object-[center_52%] pixel-art select-none"
        />
        {/* Clean open azure sky — no dark tint */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[28%] bg-gradient-to-b from-[#66c2ff]/12 to-transparent pointer-events-none"
        />
      </div>

      {/* Pixelated birds gliding gently across the bright alpine sky */}
      <div className="absolute inset-0 z-[4] pointer-events-none overflow-hidden" aria-hidden="true">
        {BIRDS.map((b, idx) => (
          <div
            key={idx}
            className={`absolute left-0 ${
              b.dir === "right" ? "animate-bird-right" : "animate-bird-left"
            }`}
            style={{
              top: b.top,
              opacity: b.opacity,
              ["--bird-dur" as string]: b.dur,
              ["--bird-delay" as string]: b.delay,
            }}
          >
            <div style={{ transform: `scale(${b.scale})` }}>
              <PixelBirdSvg color={b.color} />
            </div>
          </div>
        ))}
      </div>

      {/* Ambient sunlit pollen drifting across the alpine meadow */}
      <div className="absolute inset-0 z-[5] pointer-events-none overflow-hidden" aria-hidden="true">
        {POLLEN_SPECS.map((p, idx) => (
          <span
            key={idx}
            className="absolute bg-[#fff8d6] animate-pollen"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              ["--dur" as string]: p.dur,
              ["--delay" as string]: p.delay,
            }}
          />
        ))}
      </div>

      {/* Top Spacer + Big Bold Display Headline in Open Sky */}
      <div className="relative z-10 pt-28 sm:pt-32 max-w-[920px] mx-auto px-5 sm:px-6 text-center">
        <h1 className="hero-stagger font-[family-name:var(--font-pixel)] text-[clamp(3.1rem,8.4vw,5.8rem)] font-semibold leading-[1.12] tracking-[-0.01em] pt-1 lowercase text-[#141c24] drop-shadow-[0_3px_0_rgba(251,247,236,0.78)]">
          {SITE.hero.headline}
        </h1>

        <p className="hero-stagger mt-5 text-base sm:text-lg md:text-[1.28rem] leading-relaxed text-[#141c24]/92 max-w-[580px] mx-auto font-medium drop-shadow-[0_1px_0_rgba(251,247,236,0.75)]">
          {SITE.subtitle}
        </p>

        <div className="hero-stagger mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={SITE.hero.primaryCta.href}
            className="pixel-btn bg-[#141c24] text-[#fbf7ec] px-6 py-3.5 text-lg sm:text-xl"
          >
            {SITE.hero.primaryCta.label}
            <ArrowDown className="w-5 h-5" />
          </a>
          <a
            href={SITE.hero.secondaryCta.href}
            className="pixel-btn bg-[#fbf7ec] text-[#141c24] px-6 py-3.5 text-lg sm:text-xl"
          >
            {SITE.hero.secondaryCta.label}
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>

      {/* Bottom composition: Detailed 3D Voxel Monojit standing on the meadow + organic Bayer dither directly over real grass */}
      <div className="relative z-10 w-full mt-2 sm:mt-4">
        <div className="max-w-[1040px] mx-auto px-2 pb-12">
          <VoxelCharacter />
        </div>
        {/* Transparent-top Bayer dither lets the real multi-tone meadow & wildflowers bleed right through! */}
        <div className="absolute inset-x-0 bottom-0 z-20">
          <DitherBand topColor="transparent" bottomColor="#faf7ec" height={64} />
        </div>
      </div>
    </section>
  );
}
