"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE } from "@/data/site";

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-reveal", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="paper-bg pt-18 pb-26 sm:pt-26 sm:pb-34 px-5 sm:px-6"
    >
      <div className="max-w-[820px] mx-auto">
        <div className="about-reveal mb-12">
          <h2 className="font-[family-name:var(--font-pixel)] text-[clamp(2.4rem,5.5vw,3.6rem)] font-bold leading-[1.04] lowercase text-[#141c24]">
            {SITE.about.heading}
          </h2>
          <div className="mt-6 space-y-4 text-base sm:text-[1.14rem] leading-relaxed text-[#4b5563]">
            {SITE.about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>

        <div className="about-reveal bg-[#f2ecdc] pixel-panel p-7 sm:p-9">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-3 h-3 bg-[#1b5e4b] inline-block" />
              <h3 className="font-[family-name:var(--font-pixel)] text-2xl font-bold lowercase text-[#141c24]">
                right now
              </h3>
            </div>
            <ul className="space-y-3">
              {SITE.about.nowItems.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-base text-[#141c24]/92"
                >
                  <span
                    className="w-2 h-2 bg-[#e69f28] mt-2 shrink-0 inline-block"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <hr className="my-8 border-t-2 border-[#141c24]/12" />

          <div>
            <h3 className="font-[family-name:var(--font-pixel)] text-2xl font-bold lowercase text-[#141c24] mb-4">
              stack &amp; tools
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {SITE.about.tools.map((tool) => (
                <span
                  key={tool}
                  className="px-3.5 py-1.5 bg-[#fbf7ec] pixel-box font-sans font-semibold text-sm lowercase text-[#141c24] hover:bg-[#1b5e4b] hover:text-[#fbf7ec] transition-colors"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
