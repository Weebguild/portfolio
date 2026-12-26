"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { SITE, type FeaturedApp } from "@/data/site";

gsap.registerPlugin(ScrollTrigger);

function AppWindowPreview({ app }: { app: FeaturedApp }) {
  if (app.windowTheme === "atlas") {
    return (
      <div className="relative h-[280px] sm:h-[340px] bg-gradient-to-b from-[#6eb2fa] via-[#9fd0ff] to-[#d9eeff] flex items-center justify-center gap-5 sm:gap-8 px-6 overflow-hidden">
        {/* Crisp pixel clouds */}
        <div className="absolute top-7 left-10 w-20 h-5 bg-[#fbf7ec]/90" />
        <div className="absolute top-4 left-14 w-10 h-3 bg-[#fbf7ec]/90" />
        <div className="absolute top-12 right-12 w-16 h-4 bg-[#fbf7ec]/85" />

        {/* Left tilted app phone */}
        <div className="relative -rotate-6 translate-y-3 w-[124px] sm:w-[148px] h-[222px] sm:h-[258px] bg-[#141c24] p-2 pixel-panel-dark">
          <div className="w-full h-full bg-[#fbf7ec] p-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="w-8 h-2.5 bg-[#1b5e4b]" />
                <span className="w-2.5 h-2.5 bg-[#e69f28]" />
              </div>
              <div className="font-[family-name:var(--font-pixel)] text-sm font-bold text-[#141c24] leading-tight">
                daily notes
              </div>
              <div className="mt-2 space-y-1.5">
                <div className="w-full h-2 bg-[#141c24]/15" />
                <div className="w-4/5 h-2 bg-[#141c24]/15" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="p-2 bg-[#e6f2ee] pixel-box">
                <div className="w-2/3 h-2 bg-[#1b5e4b] mb-1.5" />
                <div className="w-full h-1.5 bg-[#1b5e4b]/35" />
              </div>
              <div className="h-8 bg-[#141c24] flex items-center justify-center">
                <span className="font-[family-name:var(--font-pixel)] text-[11px] text-[#fbf7ec] lowercase">
                  open sync
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right tilted app phone */}
        <div className="relative rotate-6 -translate-y-1 w-[124px] sm:w-[148px] h-[222px] sm:h-[258px] bg-[#141c24] p-2 pixel-panel-dark">
          <div className="w-full h-full bg-[#f2ecdc] p-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="w-5 h-5 bg-[#1b5e4b]" />
                <span className="font-sans text-[10px] font-bold text-[#1b5e4b]">+24%</span>
              </div>
              <div className="font-[family-name:var(--font-pixel)] text-sm font-bold text-[#141c24] leading-tight">
                streak: 18d
              </div>
            </div>
            <div className="grid grid-cols-5 gap-1 items-end h-20 pt-2">
              {[38, 62, 50, 88, 74].map((h, i) => (
                <div
                  key={i}
                  className={i === 3 ? "bg-[#e69f28]" : "bg-[#1b5e4b]"}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <div className="h-8 bg-[#fbf7ec] pixel-box" />
              <div className="h-8 bg-[#1b5e4b]/20 pixel-box" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-[280px] sm:h-[340px] bg-[#1b263b] p-5 sm:p-8 flex items-center justify-center overflow-hidden">
      {/* Dark sleek telemetry dashboard inside the OS window */}
      <div className="w-full h-full bg-[#141c24] pixel-panel-dark p-4 sm:p-5 flex flex-col justify-between text-[#fbf7ec]">
        <div className="flex items-center justify-between pb-3 border-b border-[#fbf7ec]/12">
          <div className="flex items-center gap-2.5">
            <span className="w-3 h-3 bg-[#e69f28]" />
            <span className="font-[family-name:var(--font-pixel)] text-sm lowercase">
              {app.tagline}
            </span>
          </div>
          <span className="px-2 py-0.5 bg-[#1b5e4b] font-sans text-[11px] font-semibold text-[#fbf7ec]">
            live
          </span>
        </div>

        <div className="grid grid-cols-12 gap-4 my-auto py-3">
          <div className="col-span-5 flex flex-col justify-between gap-3">
            <div className="bg-[#1e2936] p-3 border border-[#fbf7ec]/10">
              <div className="text-[10px] text-[#fbf7ec]/55 uppercase tracking-wider">latency</div>
              <div className="font-[family-name:var(--font-pixel)] text-2xl sm:text-3xl text-[#e69f28] mt-1">
                24ms
              </div>
            </div>
            <div className="bg-[#1e2936] p-3 border border-[#fbf7ec]/10">
              <div className="text-[10px] text-[#fbf7ec]/55 uppercase tracking-wider">requests</div>
              <div className="font-[family-name:var(--font-pixel)] text-2xl sm:text-3xl text-[#6ee7b7] mt-1">
                14.2k
              </div>
            </div>
          </div>

          <div className="col-span-7 bg-[#1e2936] p-3.5 border border-[#fbf7ec]/10 flex flex-col justify-between">
            <div className="text-[10px] text-[#fbf7ec]/55 uppercase tracking-wider">
              throughput (last 12h)
            </div>
            <div className="grid grid-cols-10 gap-1.5 items-end h-28 pt-2">
              {[35, 52, 44, 68, 58, 86, 72, 94, 78, 88].map((h, i) => (
                <div
                  key={i}
                  className={i >= 7 ? "bg-[#e69f28]" : "bg-[#2a7f66]"}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FeaturedAppsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".app-card-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.16,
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
      id="featured"
      ref={sectionRef}
      className="paper-bg py-22 sm:py-30 px-5 sm:px-6"
    >
      <div className="max-w-[960px] mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-[family-name:var(--font-pixel)] text-[clamp(2.4rem,5.5vw,3.8rem)] font-semibold leading-[1.1] lowercase text-[#141c24]">
            featured builds
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#4b5563] max-w-[540px] mx-auto">
            a couple of projects i've spent real time on.
          </p>
        </div>

        <div className="space-y-14 sm:space-y-16">
          {SITE.featuredApps.map((app) => (
            <article
              key={app.id}
              className="app-card-reveal bg-[#fbf7ec] pixel-panel overflow-hidden"
            >
              {/* Crisp OS Title Bar */}
              <div className="bg-[#141c24] text-[#fbf7ec] px-4 py-2.5 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-3 h-3 inline-block shrink-0"
                    style={{ backgroundColor: app.accent }}
                  />
                  <span className="font-[family-name:var(--font-pixel)] text-sm sm:text-base lowercase tracking-wide">
                    {app.domain}
                  </span>
                </div>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 bg-[#fbf7ec]/28" />
                  <span className="w-2.5 h-2.5 bg-[#fbf7ec]/28" />
                  <span className="w-2.5 h-2.5 bg-[#e69f28]" />
                </div>
              </div>

              <AppWindowPreview app={app} />

              <div className="p-6 sm:p-8 border-t-2 border-[#141c24]">
                <div className="flex flex-wrap items-center gap-2.5 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#141c24] text-[#fbf7ec] font-sans font-semibold text-xs lowercase">
                    <span
                      className="w-2 h-2 inline-block"
                      style={{ backgroundColor: app.accent }}
                    />
                    {app.role}
                  </span>
                  {app.stats.map((stat) => (
                    <span
                      key={stat}
                      className="px-3 py-1 bg-[#f2ecdc] pixel-box font-sans font-medium text-xs lowercase text-[#141c24]"
                    >
                      {stat}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                  <div>
                    <h3 className="font-[family-name:var(--font-pixel)] text-3xl sm:text-4xl font-bold lowercase text-[#141c24]">
                      {app.title}
                    </h3>
                    <p className="mt-2.5 text-base text-[#4b5563] max-w-[560px] leading-relaxed">
                      {app.description}
                    </p>
                  </div>

                  <a
                    href={app.href}
                    className="pixel-btn shrink-0 bg-[#fbf7ec] text-[#141c24] px-5 py-2.5 text-base"
                  >
                    {app.domain}
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
