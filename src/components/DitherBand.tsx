import React from "react";

interface DitherBandProps {
  /** Solid color the transition fades INTO (e.g. #faf7ec cream paper) */
  bottomColor?: string;
  /** Solid color on the top side; omit or pass "transparent" to let the artwork bleed right through! */
  topColor?: string;
  /** Reverse vertically (solid on top, transparent/dither fading down into sunset artwork) */
  flip?: boolean;
  /** Height in pixels */
  height?: number;
  className?: string;
}

/**
 * True organic 4x4 Bayer ordered pixel dither transition.
 * Using `topColor="transparent"` lets the actual multi-tone alpine grass
 * and sunset sky pixels show right through the stepped pixel blocks.
 */
export function DitherBand({
  topColor = "transparent",
  bottomColor = "#faf7ec",
  flip = false,
  height = 64,
  className = "",
}: DitherBandProps) {
  // 8x8 tileable ordered Bayer dither ramp (8 stepped rows from sparse -> solid)
  const tile = 8;
  const rows: number[][] = [
    // row 0: very sparse dots (12.5%)
    [0, 0, 0, 0, 0, 0, 1, 0],
    // row 1: scattered pairs (25%)
    [0, 1, 0, 0, 0, 1, 0, 0],
    // row 2: airy crosshatch (37.5%)
    [0, 0, 1, 0, 1, 0, 0, 1],
    // row 3: 50% checkerboard
    [1, 0, 1, 0, 1, 0, 1, 0],
    // row 4: offset 50% checkerboard
    [0, 1, 0, 1, 0, 1, 0, 1],
    // row 5: dense weave (62.5%)
    [1, 1, 0, 1, 1, 0, 1, 0],
    // row 6: mostly solid (87.5%)
    [1, 1, 1, 0, 1, 1, 1, 1],
    // row 7: solid paper edge (100%)
    [1, 1, 1, 1, 1, 1, 1, 1],
  ];

  const orderedRows = flip ? [...rows].reverse() : rows;
  const pxW = tile;
  const pxH = height / orderedRows.length;
  const patternW = pxW * 8;
  const id = `bayer-${bottomColor.replace("#", "")}-${topColor.replace("#", "")}-${flip ? "f" : "n"}`;

  return (
    <div
      className={`w-full overflow-hidden leading-none select-none pointer-events-none ${className}`}
      style={{ height }}
      aria-hidden="true"
    >
      <svg
        className="w-full h-full block"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={id}
            width={patternW}
            height={height}
            patternUnits="userSpaceOnUse"
          >
            {topColor !== "transparent" && (
              <rect width={patternW} height={height} fill={topColor} />
            )}
            {orderedRows.map((row, y) =>
              row.map((val, x) =>
                val === 1 ? (
                  <rect
                    key={`${x}-${y}`}
                    x={x * pxW}
                    y={y * pxH}
                    width={pxW}
                    height={Math.ceil(pxH)}
                    fill={bottomColor}
                  />
                ) : null
              )
            )}
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
    </div>
  );
}
