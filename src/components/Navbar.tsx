"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUp,
  Check,
  Copy,
  ExternalLink,
  Hand,
  Mail,
  Search,
  Sparkles,
} from "lucide-react";
import { SITE } from "@/data/site";
import {
  PixelAvatar,
  PixelGithubIcon,
  PixelLinkedinIcon,
  PixelMenuIcon,
} from "./PixelIcon";

interface CommandItem {
  id: string;
  label: string;
  hint: string;
  group: "navigate" | "actions";
  icon: React.ReactNode;
  run: () => void;
}

const SECTION_IDS = ["featured", "work", "about", "contact"] as const;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollPct, setScrollPct] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Scroll progress + elevation + active section scroll-spy
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);

      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0);

      // Determine active section using viewport trigger line
      const probe = y + window.innerHeight * 0.34;
      let current = "";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Global Cmd+K / Ctrl+K + Escape shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMenuOpen(false);
        setCmdOpen((v) => !v);
        setQuery("");
        setActiveIndex(0);
      } else if (e.key === "Escape") {
        setMenuOpen(false);
        setCmdOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (cmdOpen) {
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [cmdOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen || cmdOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, cmdOpen]);

  const jumpTo = (href: string) => {
    setCmdOpen(false);
    setMenuOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
    } catch {
      // ignore restricted clipboard
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const commands: CommandItem[] = useMemo(
    () => [
      {
        id: "top",
        label: "back to top",
        hint: "hero",
        group: "navigate",
        icon: <ArrowUp className="w-4 h-4" />,
        run: () => jumpTo("#top"),
      },
      {
        id: "featured",
        label: "featured builds",
        hint: "#featured",
        group: "navigate",
        icon: <Sparkles className="w-4 h-4" />,
        run: () => jumpTo("#featured"),
      },
      {
        id: "work",
        label: "selected work",
        hint: "#work",
        group: "navigate",
        icon: <span className="w-2.5 h-2.5 bg-[#1b5e4b] inline-block" />,
        run: () => jumpTo("#work"),
      },
      {
        id: "about",
        label: "story & stack",
        hint: "#about",
        group: "navigate",
        icon: <span className="w-2.5 h-2.5 bg-[#e69f28] inline-block" />,
        run: () => jumpTo("#about"),
      },
      {
        id: "contact",
        label: "contact / say hi",
        hint: "#contact",
        group: "navigate",
        icon: <Mail className="w-4 h-4" />,
        run: () => jumpTo("#contact"),
      },
      {
        id: "copy-email",
        label: copied ? "email copied!" : "copy email address",
        hint: SITE.email,
        group: "actions",
        icon: copied ? <Check className="w-4 h-4 text-[#1b5e4b]" /> : <Copy className="w-4 h-4" />,
        run: () => {
          void copyEmail();
        },
      },
      {
        id: "wave",
        label: "wave at monojit",
        hint: "easter egg",
        group: "actions",
        icon: <Hand className="w-4 h-4" />,
        run: () => {
          setCmdOpen(false);
          window.scrollTo({ top: 0, behavior: "smooth" });
          setTimeout(() => {
            window.dispatchEvent(new CustomEvent("monojit:wave"));
          }, 350);
        },
      },
      {
        id: "github",
        label: "open github",
        hint: "external",
        group: "actions",
        icon: <PixelGithubIcon className="w-4 h-4" />,
        run: () => {
          setCmdOpen(false);
          window.open(SITE.socials.github.href, "_blank", "noreferrer");
        },
      },
      {
        id: "linkedin",
        label: "open linkedin",
        hint: "external",
        group: "actions",
        icon: <PixelLinkedinIcon className="w-4 h-4" />,
        run: () => {
          setCmdOpen(false);
          window.open(SITE.socials.linkedin.href, "_blank", "noreferrer");
        },
      },
    ],
    [copied]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)
    );
  }, [commands, query]);

  const handlePaletteKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) =>
        filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].run();
    }
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 z-50 flex justify-center px-4 pointer-events-none transition-all duration-200 ${
          scrolled ? "top-3" : "top-4"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className={`pointer-events-auto relative w-full max-w-[960px] flex items-center justify-between pixel-panel transition-all duration-200 ${
            scrolled
              ? "bg-[#fbf7ec]/98 px-3.5 py-2"
              : "bg-[#fbf7ec]/90 backdrop-blur-sm px-4 py-2.5"
          }`}
        >
          {/* Alpine Day -> Dusk scroll trail bar with amber sun dot */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-0 h-[3px] transition-[width] duration-75"
            style={{
              width: `${scrollPct}%`,
              background: "linear-gradient(90deg, #5bcbff 0%, #1b5e4b 52%, #e69f28 100%)",
            }}
          >
            {scrollPct > 1 && (
              <span className="absolute right-0 -top-[2px] w-[7px] h-[7px] bg-[#e69f28] border border-[#141c24]" />
            )}
          </div>

          {/* Left: custom pixel Monojit avatar + brand name */}
          <a
            href="#top"
            onClick={() => {
              setMenuOpen(false);
              setCmdOpen(false);
            }}
            className="flex items-center gap-3 group"
          >
            <span className="block pixel-box bg-[#5bcbff] overflow-hidden">
              <PixelAvatar className="w-8 h-8 transition-transform duration-150 group-hover:scale-105" />
            </span>
            <span className="font-[family-name:var(--font-pixel)] text-xl sm:text-[1.35rem] font-semibold tracking-normal leading-[1.2] lowercase text-[#141c24]">
              {SITE.brand}
            </span>
          </a>

          {/* Center: desktop nav links with crisp dark ink, pixel-square dividers & scroll-spy */}
          <div className="hidden md:flex items-center gap-2.5">
            {SITE.navLinks.slice(0, 3).map((link, idx) => {
              const id = link.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <div key={link.href} className="flex items-center gap-2.5">
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className={`w-1.5 h-1.5 inline-block shrink-0 ${
                        idx % 2 === 1 ? "bg-[#1b5e4b]" : "bg-[#e69f28]"
                      }`}
                    />
                  )}
                  <a
                    href={link.href}
                    className={`inline-flex items-center gap-2 px-3 py-1 font-[family-name:var(--font-pixel)] text-base font-semibold lowercase transition-colors ${
                      isActive
                        ? "bg-[#f2ecdc] text-[#141c24] pixel-box"
                        : "text-[#141c24] hover:text-[#1b5e4b]"
                    }`}
                  >
                    {isActive && (
                      <span
                        className="w-2 h-2 bg-[#1b5e4b] inline-block shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    {link.label}
                  </a>
                </div>
              );
            })}
          </div>

          {/* Right: GitHub + LinkedIn icon buttons + primary CTA on desktop | hamburger on mobile */}
          <div className="flex items-center gap-2">
            <a
              href={SITE.socials.github.href}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              title="GitHub · Weebguild"
              className="hidden sm:inline-flex items-center justify-center w-9 h-9 bg-[#f2ecdc] text-[#141c24] pixel-box hover:bg-[#141c24] hover:text-[#fbf7ec] transition-colors"
            >
              <PixelGithubIcon className="w-4 h-4" />
            </a>
            <a
              href={SITE.socials.linkedin.href}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              title="LinkedIn · Monojit Lahiri"
              className="hidden sm:inline-flex items-center justify-center w-9 h-9 bg-[#f2ecdc] text-[#141c24] pixel-box hover:bg-[#1b5e4b] hover:text-[#fbf7ec] transition-colors"
            >
              <PixelLinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="hidden sm:inline-flex pixel-btn bg-[#1b5e4b] text-[#fbf7ec] px-4 py-1.5 text-base ml-1"
            >
              say hi →
            </a>

            {/* Hamburger shown only on mobile/tablet where desktop links collapse */}
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "close menu" : "open menu"}
              aria-expanded={menuOpen}
              className="md:hidden pixel-btn bg-[#141c24] text-[#fbf7ec] w-10 h-10 p-0"
            >
              <PixelMenuIcon open={menuOpen} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile full-screen overlay menu */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-40 paper-bg flex flex-col items-center justify-center px-6 pt-20 pb-12"
        >
          <div className="flex flex-col items-center gap-6">
            {SITE.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-[family-name:var(--font-pixel)] text-5xl font-bold lowercase text-[#141c24] hover:text-[#1b5e4b] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => void copyEmail()}
              className="mt-2 pixel-btn bg-[#f2ecdc] text-[#141c24] px-5 py-2.5 text-lg"
            >
              {copied ? <Check className="w-4 h-4 text-[#1b5e4b]" /> : <Copy className="w-4 h-4" />}
              {copied ? "email copied!" : "copy email"}
            </button>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="pixel-btn bg-[#1b5e4b] text-[#fbf7ec] px-7 py-3 text-xl"
            >
              get in touch →
            </a>
          </div>
          <p className="mt-12 text-xs font-medium text-[#4b5563] lowercase tracking-wide">
            {SITE.fullName.toLowerCase()}
          </p>
        </div>
      )}

      {/* Retro-OS Quick Jump Command Palette (⌘K / Ctrl+K) */}
      {cmdOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Quick jump command palette"
          onClick={() => setCmdOpen(false)}
          className="fixed inset-0 z-[60] bg-[#141c24]/45 backdrop-blur-[2px] flex items-start justify-center px-4 pt-24 sm:pt-32"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[520px] bg-[#fbf7ec] pixel-panel overflow-hidden"
          >
            {/* OS Window title bar */}
            <div className="bg-[#141c24] text-[#fbf7ec] px-3.5 py-2 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-[#e69f28] inline-block" />
                <span className="font-[family-name:var(--font-pixel)] text-sm lowercase">
                  quick jump · monojit
                </span>
              </div>
              <button
                type="button"
                onClick={() => setCmdOpen(false)}
                className="text-[11px] font-mono text-[#fbf7ec]/75 hover:text-[#fbf7ec] cursor-pointer"
              >
                esc
              </button>
            </div>

            {/* Search Input */}
            <div className="flex items-center gap-2.5 px-4 py-3 border-b-2 border-[#141c24]/15 bg-[#f2ecdc]">
              <Search className="w-4 h-4 text-[#4b5563] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handlePaletteKey}
                placeholder="jump to a section or action..."
                className="w-full bg-transparent text-sm sm:text-base text-[#141c24] placeholder:text-[#4b5563]/70 focus:outline-none"
              />
            </div>

            {/* Filtered Commands */}
            <div className="max-h-[320px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-8 text-center text-sm text-[#4b5563]">
                  no matching commands
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.run}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 text-left cursor-pointer transition-colors ${
                        selected
                          ? "bg-[#1b5e4b] text-[#fbf7ec]"
                          : "text-[#141c24] hover:bg-[#f2ecdc]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="w-5 flex items-center justify-center shrink-0">
                          {item.icon}
                        </span>
                        <span className="font-[family-name:var(--font-pixel)] text-base font-medium lowercase">
                          {item.label}
                        </span>
                      </span>
                      <span
                        className={`flex items-center gap-1.5 text-xs font-mono ${
                          selected ? "text-[#fbf7ec]/80" : "text-[#4b5563]"
                        }`}
                      >
                        {item.hint === "external" && <ExternalLink className="w-3 h-3" />}
                        {item.hint}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer hints */}
            <div className="px-4 py-2 border-t border-[#141c24]/12 bg-[#f2ecdc]/70 flex items-center justify-between text-[11px] font-mono text-[#4b5563]">
              <span>↑↓ navigate · ↵ select</span>
              <span>⌘K toggle</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
