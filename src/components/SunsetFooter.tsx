"use client";

import { useState } from "react";
import { ArrowUp, Check, Copy, Mail } from "lucide-react";
import { SITE } from "@/data/site";
import { DitherBand } from "./DitherBand";
import { PixelGithubIcon, PixelLinkedinIcon } from "./PixelIcon";

const FIREFLIES = [
  { left: "14%", top: "68%", dur: "5.8s", delay: "0.2s", size: 5 },
  { left: "26%", top: "78%", dur: "7.2s", delay: "1.1s", size: 4 },
  { left: "40%", top: "74%", dur: "6.4s", delay: "2.2s", size: 5 },
  { left: "62%", top: "72%", dur: "5.4s", delay: "0.6s", size: 5 },
  { left: "78%", top: "80%", dur: "7.6s", delay: "1.6s", size: 4 },
  { left: "88%", top: "66%", dur: "6.0s", delay: "2.8s", size: 5 },
  { left: "52%", top: "62%", dur: "6.9s", delay: "1.9s", size: 4 },
];

export function SunsetFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
    } catch {
      // ignore restricted clipboard errors
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer
      id="contact"
      className="relative w-full overflow-hidden bg-[#9898ff]"
    >
      {/* Organic Bayer dither from solid cream paper #faf7ec melting directly into the real sunset sky pixels */}
      <div className="relative z-20 -mt-px">
        <DitherBand topColor="transparent" bottomColor="#faf7ec" flip height={64} />
      </div>

      {/* True lossless chunky pixel-art sunset alpine valley */}
      <div className="absolute inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/art/valley-sunset-px.png"
          alt="Chunky 16-bit pixel-art alpine valley re-lit at golden-hour sunset"
          className="w-full h-full object-cover object-[center_56%] pixel-art select-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[36%] bg-gradient-to-b from-[#9898ff]/20 to-transparent pointer-events-none"
        />
      </div>

      {/* Ambient warm glowing fireflies floating at dusk */}
      <div className="absolute inset-0 z-[5] pointer-events-none overflow-hidden" aria-hidden="true">
        {FIREFLIES.map((f, i) => (
          <span
            key={i}
            className="absolute bg-[#ffd166] shadow-[0_0_10px_2px_rgba(255,209,102,0.75)] animate-firefly"
            style={{
              left: f.left,
              top: f.top,
              width: f.size,
              height: f.size,
              ["--dur" as string]: f.dur,
              ["--delay" as string]: f.delay,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-[960px] mx-auto px-5 sm:px-6 pt-24 sm:pt-28 pb-10">
        {/* Big bold single-line sunset headline */}
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="font-[family-name:var(--font-pixel)] text-[clamp(2.2rem,5.4vw,4rem)] font-bold leading-[1.08] lowercase text-[#141c24] drop-shadow-[0_2px_0_rgba(251,247,236,0.5)]">
            {SITE.footer.headingPrefix}{" "}
            <span className="inline-block bg-[#141c24] text-[#e69f28] px-4 py-0.5 pixel-panel-dark mt-2 sm:mt-0">
              {SITE.footer.headingHighlight}
            </span>
          </h2>
        </div>

        {/* Contact card */}
        <div className="max-w-[580px] mx-auto bg-[#fbf7ec]/96 backdrop-blur-xs pixel-panel p-7 sm:p-9 text-center">
          <p className="text-base sm:text-[1.08rem] text-[#4b5563] leading-relaxed">
            {SITE.footer.cardIntro}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <a
              href={SITE.socials.email.href}
              className="pixel-btn bg-[#1b5e4b] text-[#fbf7ec] px-6 py-3 text-lg"
            >
              <Mail className="w-4 h-4" />
              send an email
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-live="polite"
              className="pixel-btn bg-[#141c24] text-[#fbf7ec] px-6 py-3 text-lg"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#e69f28]" />
                  copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  copy email
                </>
              )}
            </button>
          </div>

          <a
            href={SITE.socials.email.href}
            className="inline-block mt-5 text-sm sm:text-base font-medium text-[#141c24] underline decoration-2 underline-offset-4 hover:text-[#1b5e4b] transition-colors"
          >
            {SITE.email}
          </a>

          <hr className="my-7 border-t-2 border-[#141c24]/12" />

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={SITE.socials.github.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#f2ecdc] pixel-box font-sans font-semibold text-sm lowercase text-[#141c24] hover:bg-[#1b5e4b] hover:text-[#fbf7ec] transition-colors"
            >
              <PixelGithubIcon className="w-4 h-4" />
              {SITE.socials.github.label}
            </a>
            <a
              href={SITE.socials.linkedin.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#f2ecdc] pixel-box font-sans font-semibold text-sm lowercase text-[#141c24] hover:bg-[#1b5e4b] hover:text-[#fbf7ec] transition-colors"
            >
              <PixelLinkedinIcon className="w-4 h-4" />
              {SITE.socials.linkedin.label}
            </a>
            <a
              href={SITE.socials.email.href}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#f2ecdc] pixel-box font-sans font-semibold text-sm lowercase text-[#141c24] hover:bg-[#1b5e4b] hover:text-[#fbf7ec] transition-colors"
            >
              <Mail className="w-4 h-4" />
              {SITE.socials.email.label}
            </a>
          </div>
        </div>

        {/* Bottom floating bar */}
        <div className="mt-16 sm:mt-20 bg-[#fbf7ec]/96 backdrop-blur-xs pixel-panel px-4 py-3 flex items-center justify-between gap-4">
          <span className="font-[family-name:var(--font-pixel)] text-base font-semibold lowercase text-[#141c24]">
            {SITE.footer.madeBy} · {SITE.year}
          </span>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-[family-name:var(--font-pixel)] text-base font-semibold lowercase text-[#141c24] hover:text-[#1b5e4b] transition-colors"
          >
            back to top <ArrowUp className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
