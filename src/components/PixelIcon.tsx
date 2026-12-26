import React from "react";

/**
 * Custom pixel avatar matching Monojit:
 * voluminous curly black hair, glasses, navy blazer, white collared shirt.
 */
export function PixelAvatar({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 14 14"
      className={`${className} shrink-0 pixel-art`}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Sky backdrop */}
      <rect width="14" height="14" fill="#6eb2fa" />
      <rect y="11" width="14" height="3" fill="#6b8c45" />

      {/* Smart tapered curly black hair (shorter on sides) */}
      <rect x="4" y="1" width="6" height="2" fill="#14181f" />
      <rect x="3" y="2" width="8" height="2" fill="#14181f" />
      <rect x="3" y="4" width="1" height="2" fill="#14181f" />
      <rect x="10" y="4" width="1" height="2" fill="#14181f" />
      <rect x="4" y="2" width="2" height="1" fill="#2b313c" />
      <rect x="7" y="2" width="2" height="1" fill="#2b313c" />

      {/* Face (subtly dusky warm natural skin tone) */}
      <rect x="4" y="4" width="6" height="5" fill="#c48b67" />
      <rect x="5" y="8" width="4" height="1" fill="#aa7351" />
      {/* Neck */}
      <rect x="6" y="9" width="2" height="1" fill="#aa7351" />
      {/* Subtle 1px crisp dark rim & glasses glint */}
      <rect x="4" y="5" width="3" height="2" fill="#1a1f28" />
      <rect x="7" y="5" width="3" height="2" fill="#1a1f28" />
      <rect x="4" y="5" width="2" height="1" fill="#e8f4ff" opacity="0.85" />
      <rect x="8" y="5" width="2" height="1" fill="#e8f4ff" opacity="0.85" />
      <rect x="5" y="6" width="1" height="1" fill="#11151b" />
      <rect x="8" y="6" width="1" height="1" fill="#11151b" />
      {/* Bridge */}
      <rect x="6" y="5" width="2" height="1" fill="#1a1f28" />

      {/* Subtle smile */}
      <rect x="6" y="8" width="2" height="1" fill="#8b5539" />

      {/* Navy blazer + crisp white collared shirt */}
      <rect x="2" y="10" width="10" height="4" fill="#1b263b" />
      <rect x="5" y="10" width="4" height="4" fill="#f8f9fa" />
      <rect x="6" y="10" width="2" height="1" fill="#c98d66" />
      <rect x="4" y="10" width="1" height="2" fill="#273652" />
      <rect x="9" y="10" width="1" height="2" fill="#273652" />
    </svg>
  );
}

export function PixelMenuIcon({ open }: { open: boolean }) {
  if (open) {
    return (
      <svg
        viewBox="0 0 11 11"
        className="w-4 h-4"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="2" height="2" fill="currentColor" />
        <rect x="7" y="2" width="2" height="2" fill="currentColor" />
        <rect x="4" y="4" width="3" height="3" fill="currentColor" />
        <rect x="2" y="7" width="2" height="2" fill="currentColor" />
        <rect x="7" y="7" width="2" height="2" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 12 10"
      className="w-4 h-4"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="1" y="1" width="10" height="2" fill="currentColor" />
      <rect x="1" y="4" width="10" height="2" fill="currentColor" />
      <rect x="1" y="7" width="10" height="2" fill="currentColor" />
    </svg>
  );
}

export function PixelGithubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export function PixelLinkedinIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}
