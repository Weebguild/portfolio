"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { SITE } from "@/data/site";

interface DustPuff {
  mesh: THREE.Mesh;
  life: number;
  maxLife: number;
  vx: number;
  vy: number;
}

export function VoxelCharacter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const targetXRef = useRef<number>(0);
  const currentXRef = useRef<number>(0);
  const waveTimerRef = useRef<number>(0);
  const jumpRef = useRef<number>(0);
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const bubbleRef = useRef<HTMLDivElement>(null);
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [bubblePop, setBubblePop] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  const handleSayHi = () => {
    waveTimerRef.current = 1.65;
    jumpRef.current = 1.0;
    setGreetingIndex((i) => (i + 1) % SITE.hero.altGreetings.length);
    setBubblePop(true);
    setTimeout(() => setBubblePop(false), 320);
  };

  useEffect(() => {
    const onExternalWave = () => {
      waveTimerRef.current = 1.65;
      jumpRef.current = 1.0;
      setGreetingIndex((i) => (i + 1) % SITE.hero.altGreetings.length);
      setBubblePop(true);
      setTimeout(() => setBubblePop(false), 320);
    };
    window.addEventListener("monojit:wave", onExternalWave);
    return () => window.removeEventListener("monojit:wave", onExternalWave);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true, // Smooth voxel silhouette edges at large display size
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Pulled-back camera so the character has charming compact scale on the meadow like the inspo site
    const camera = new THREE.PerspectiveCamera(
      32,
      container.clientWidth / container.clientHeight,
      0.1,
      50
    );
    camera.position.set(0, 2.2, 8.6);
    camera.lookAt(0, 0.95, 0);

    // Punchy outdoor alpine lighting: sky-blue top + green meadow bounce + strong sun key + rim light
    const hemi = new THREE.HemisphereLight(0xaee0ff, 0x8bc34a, 1.45);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfff5d6, 2.35);
    sun.position.set(5, 8.5, 6.5);
    scene.add(sun);

    const fill = new THREE.DirectionalLight(0x88ccff, 0.85);
    fill.position.set(-5, 3, 3.5);
    scene.add(fill);

    const rim = new THREE.DirectionalLight(0xfff8e1, 1.35);
    rim.position.set(-2.5, 5.5, -5);
    scene.add(rim);

    // Crisp procedural 16x16 pixel fabric/surface texture generator (zero blurry mipmaps!)
    const makePixelTexture = (
      baseHex: number,
      altHex: number,
      mode: "weave" | "stripe" | "speck"
    ) => {
      const canvas = document.createElement("canvas");
      canvas.width = 16;
      canvas.height = 16;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        const base = `#${baseHex.toString(16).padStart(6, "0")}`;
        const alt = `#${altHex.toString(16).padStart(6, "0")}`;
        ctx.fillStyle = base;
        ctx.fillRect(0, 0, 16, 16);
        ctx.fillStyle = alt;
        if (mode === "weave") {
          for (let y = 0; y < 16; y += 2) {
            for (let x = (y % 4 === 0 ? 0 : 1); x < 16; x += 2) {
              ctx.fillRect(x, y, 1, 1);
            }
          }
        } else if (mode === "stripe") {
          for (let y = 0; y < 16; y += 4) {
            ctx.fillRect(0, y, 16, 1);
          }
        } else {
          const pts = [[2,3],[7,1],[11,5],[4,9],[13,11],[8,14],[1,12],[14,2],[6,6],[10,10]];
          for (const [x, y] of pts) ctx.fillRect(x, y, 1, 1);
        }
      }
      const tex = new THREE.CanvasTexture(canvas);
      tex.magFilter = THREE.NearestFilter;
      tex.minFilter = THREE.NearestFilter;
      tex.generateMipmaps = false;
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    };

    // Rich crisp material builder so colors pop with optional pixel textures
    const makeVoxel = (
      w: number,
      h: number,
      d: number,
      color: number,
      x: number,
      y: number,
      z: number,
      options?: {
        opacity?: number;
        roughness?: number;
        emissive?: number;
        emissiveIntensity?: number;
        map?: THREE.Texture;
      }
    ) => {
      const geo = new THREE.BoxGeometry(w, h, d);
      const mat = new THREE.MeshStandardMaterial({
        color: options?.map ? 0xffffff : color,
        ...(options?.map ? { map: options.map } : {}),
        roughness: options?.roughness ?? 0.58,
        metalness: 0.05,
        emissive: options?.emissive ?? 0x000000,
        emissiveIntensity: options?.emissiveIntensity ?? 0,
        transparent: options?.opacity !== undefined,
        opacity: options?.opacity ?? 1,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      return mesh;
    };

    // Soft grounded contact shadow on the alpine meadow
    const shadowGeo = new THREE.CircleGeometry(0.68, 24);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x2c4215,
      transparent: true,
      opacity: 0.4,
      depthWrite: false,
    });
    const shadow = new THREE.Mesh(shadowGeo, shadowMat);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(0, 0.01, 0);
    scene.add(shadow);

    // Tactile pixel hover marker ring showing where Monojit will walk
    const hoverRingGeo = new THREE.RingGeometry(0.28, 0.36, 8);
    const hoverRingMat = new THREE.MeshBasicMaterial({
      color: 0xfaf7ec,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    const hoverRing = new THREE.Mesh(hoverRingGeo, hoverRingMat);
    hoverRing.rotation.x = -Math.PI / 2;
    hoverRing.position.set(0, 0.025, 0);
    scene.add(hoverRing);

    // Tiny fluttering pixel butterfly near the meadow
    const butterfly = new THREE.Group();
    const wingMat = new THREE.MeshBasicMaterial({ color: 0xffd166 });
    const leftWing = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.08, 0.02), wingMat);
    leftWing.position.set(-0.06, 0, 0);
    const rightWing = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.08, 0.02), wingMat);
    rightWing.position.set(0.06, 0, 0);
    butterfly.add(leftWing, rightWing);
    butterfly.position.set(1.6, 1.3, 0.8);
    scene.add(butterfly);

    // Pixel dust puff pool for walking/jumping on the meadow
    const dustGroup = new THREE.Group();
    scene.add(dustGroup);
    const dustPuffs: DustPuff[] = [];
    const dustGeo = new THREE.BoxGeometry(0.11, 0.11, 0.11);

    const spawnDust = (x: number, y: number, count = 2) => {
      for (let i = 0; i < count; i++) {
        const mat = new THREE.MeshBasicMaterial({
          color: Math.random() > 0.4 ? 0xfaf7ec : 0xc7d996,
          transparent: true,
          opacity: 0.85,
        });
        const mesh = new THREE.Mesh(dustGeo, mat);
        mesh.position.set(
          x + (Math.random() - 0.5) * 0.42,
          y + 0.06,
          (Math.random() - 0.5) * 0.25
        );
        dustGroup.add(mesh);
        dustPuffs.push({
          mesh,
          life: 0,
          maxLife: 0.42 + Math.random() * 0.25,
          vx: (Math.random() - 0.5) * 0.7,
          vy: 0.45 + Math.random() * 0.55,
        });
      }
    };

    // Sunlit vibrant palette: subtly dusky warm natural skin tone, rich royal-navy blazer, crisp bright white shirt & AF1s, clean cool-grey pants
    const C = {
      hairDark: 0x1a202c,
      hairMid: 0x2f3a4f,
      hairTip: 0x45536e,
      skin: 0xc48b67,
      skinShadow: 0xaa7351,
      eye: 0x0d1016,
      lip: 0x91543d,
      glasses: 0x19202b,
      lens: 0xd8f0ff,
      blazer: 0x1f3459,
      blazerLapel: 0x2f4d80,
      blazerPocket: 0x152540,
      shirt: 0xffffff,
      button: 0xd0d8e2,
      belt: 0x1c2129,
      buckle: 0xe2e8f0,
      pants: 0x8e98a6,
      pantsShadow: 0x6f7987,
      af1White: 0xffffff,
      af1Sole: 0xf1f5f9,
      af1Grey: 0xc2cbd6,
      af1Dubrae: 0xe2e8f0,
    };

    // Procedural handcrafted pixel fabric textures (clean solid tailored pants — no stripes!)
    const texBlazer = makePixelTexture(C.blazer, 0x284370, "weave");
    const texLapel = makePixelTexture(C.blazerLapel, 0x3b5f9c, "weave");
    const texHair = makePixelTexture(C.hairDark, 0x2d384c, "speck");

    const character = new THREE.Group();
    character.scale.setScalar(0.76);
    scene.add(character);

    // Helper to build a tailored leg with grey trousers + chunky white AF1 sneaker
    const buildLeg = (side: -1 | 1) => {
      const leg = new THREE.Group();
      leg.position.set(side * 0.19, 0.84, 0);

      // Clean smooth grey trouser leg (no stripes or crease lines)
      leg.add(makeVoxel(0.3, 0.56, 0.31, C.pants, 0, -0.28, 0));
      // Subtle ankle cuff above sneaker
      leg.add(makeVoxel(0.31, 0.08, 0.32, C.pantsShadow, 0, -0.58, 0));

      // White Air Force 1 (AF1) sneaker — gleaming crisp white
      leg.add(makeVoxel(0.31, 0.13, 0.45, C.af1White, 0, -0.68, 0.06, { roughness: 0.28, emissive: 0xffffff, emissiveIntensity: 0.1 }));
      leg.add(makeVoxel(0.28, 0.09, 0.16, C.af1White, 0, -0.7, 0.25, { roughness: 0.28, emissive: 0xffffff, emissiveIntensity: 0.1 }));
      leg.add(makeVoxel(0.33, 0.075, 0.49, C.af1Sole, 0, -0.785, 0.07, { roughness: 0.45, emissive: 0xffffff, emissiveIntensity: 0.06 }));
      leg.add(makeVoxel(0.33, 0.025, 0.49, C.af1Grey, 0, -0.825, 0.07, { roughness: 0.65 }));
      leg.add(makeVoxel(0.03, 0.05, 0.2, C.af1Grey, side * 0.155, -0.68, 0.04));
      leg.add(makeVoxel(0.2, 0.07, 0.04, C.af1Grey, 0, -0.66, -0.16));
      leg.add(makeVoxel(0.14, 0.05, 0.12, C.af1White, 0, -0.61, 0.08, { roughness: 0.3, emissive: 0xffffff, emissiveIntensity: 0.08 }));
      leg.add(makeVoxel(0.08, 0.03, 0.04, C.af1Dubrae, 0, -0.64, 0.21, { roughness: 0.2 }));

      return leg;
    };

    const leftLegPivot = buildLeg(-1);
    const rightLegPivot = buildLeg(1);
    character.add(leftLegPivot, rightLegPivot);

    // Waist / belt bridge
    const waist = new THREE.Group();
    waist.position.set(0, 0.86, 0);
    waist.add(makeVoxel(0.72, 0.11, 0.36, C.pants, 0, 0, 0));
    waist.add(makeVoxel(0.74, 0.07, 0.38, C.belt, 0, 0.04, 0));
    waist.add(makeVoxel(0.12, 0.07, 0.05, C.buckle, 0, 0.04, 0.19));
    character.add(waist);

    // Torso: sharp royal-navy blazer + clean crisp white collared shirt (zero z-fighting!)
    const torso = new THREE.Group();
    torso.position.set(0, 1.34, 0);
    // Main navy blazer body (pixel-weave texture, front face z = +0.22)
    torso.add(makeVoxel(0.84, 0.88, 0.44, C.blazer, 0, 0, 0, { map: texBlazer }));
    // Clean white shirt placket (front face z = +0.255, clear of blazer +0.22)
    torso.add(makeVoxel(0.28, 0.84, 0.05, C.shirt, 0, 0.02, 0.23, { roughness: 0.4 }));
    // Crisp symmetrical white shirt collar wrapping neatly around neck (sits cleanly above torso y = +0.44)
    torso.add(makeVoxel(0.44, 0.1, 0.32, C.shirt, 0, 0.49, 0.01, { roughness: 0.4 }));
    // Clean white collar points clearly in front of shirt placket (z = +0.265, zero overlap with lapels)
    torso.add(makeVoxel(0.11, 0.08, 0.04, C.shirt, -0.09, 0.43, 0.265, { roughness: 0.4 }));
    torso.add(makeVoxel(0.11, 0.08, 0.04, C.shirt, 0.09, 0.43, 0.265, { roughness: 0.4 }));
    // Tiny crisp shirt buttons clearly proud of shirt placket (z = +0.275)
    torso.add(makeVoxel(0.04, 0.04, 0.025, C.button, 0, 0.24, 0.268));
    torso.add(makeVoxel(0.04, 0.04, 0.025, C.button, 0, 0.06, 0.268));
    torso.add(makeVoxel(0.04, 0.04, 0.025, C.button, 0, -0.12, 0.268));
    // Clean blazer lapels framing outside the shirt (x = ±0.23, front face z = +0.275, never touching collar points)
    torso.add(makeVoxel(0.15, 0.56, 0.06, C.blazerLapel, -0.23, 0.15, 0.245, { map: texLapel }));
    torso.add(makeVoxel(0.15, 0.56, 0.06, C.blazerLapel, 0.23, 0.15, 0.245, { map: texLapel }));
    // Chest welt pocket clearly proud of blazer front
    torso.add(makeVoxel(0.16, 0.045, 0.03, C.blazerPocket, 0.28, 0.14, 0.25));
    // Lower blazer hem (slightly wider so no coplanar seam)
    torso.add(makeVoxel(0.28, 0.11, 0.46, C.blazer, -0.29, -0.44, 0));
    torso.add(makeVoxel(0.28, 0.11, 0.46, C.blazer, 0.29, -0.44, 0));
    // Clean blazer back emblem texture with crisp legible "IEM" lettering
    const makeBackIEMTexture = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 256;
      canvas.height = 256;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        // Rich royal-navy blazer back matching the front
        ctx.fillStyle = "#1f3459";
        ctx.fillRect(0, 0, 256, 256);
        // Subtle weave texture
        ctx.fillStyle = "#284370";
        for (let y = 0; y < 256; y += 16) {
          for (let x = (y % 32 === 0 ? 0 : 8); x < 256; x += 16) {
            ctx.fillRect(x, y, 8, 8);
          }
        }
        // Crisp white embroidered "IEM" lettering centered cleanly
        ctx.fillStyle = "#ffffff";
        ctx.font = "900 88px 'Courier New', monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("IEM", 128, 120);
        // Subtle clean amber underline accent bar
        ctx.fillStyle = "#e69f28";
        ctx.fillRect(58, 168, 140, 12);
      }
      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.magFilter = THREE.LinearFilter;
      tex.minFilter = THREE.LinearFilter;
      return tex;
    };

    const texBackIEM = makeBackIEMTexture();

    // Back blazer panel (strictly behind body z = -0.22 -> sits at z = -0.226 facing outward)
    const backEmblemGeo = new THREE.PlaneGeometry(0.76, 0.78);
    const backEmblemMat = new THREE.MeshStandardMaterial({
      map: texBackIEM,
      roughness: 0.58,
      metalness: 0.05,
    });
    const backEmblem = new THREE.Mesh(backEmblemGeo, backEmblemMat);
    backEmblem.position.set(0, 0.02, -0.226);
    backEmblem.rotation.y = Math.PI;
    torso.add(backEmblem);

    // Back blazer collar cleanly behind white collar band (z = -0.19)
    torso.add(makeVoxel(0.56, 0.11, 0.08, C.blazerLapel, 0, 0.47, -0.195));
    character.add(torso);

    // Arms: navy blazer sleeves + peeking white shirt cuff + warm hands
    const buildArm = (side: -1 | 1) => {
      const arm = new THREE.Group();
      arm.position.set(side * 0.56, 1.66, 0);
      // Blazer shoulder cap
      arm.add(makeVoxel(0.27, 0.24, 0.3, C.blazerLapel, 0, -0.05, 0));
      // Blazer sleeve
      arm.add(makeVoxel(0.25, 0.52, 0.27, C.blazer, 0, -0.34, 0));
      // Crisp white shirt cuff peeking out
      arm.add(makeVoxel(0.23, 0.08, 0.25, C.shirt, 0, -0.61, 0));
      // Hand
      arm.add(makeVoxel(0.2, 0.17, 0.2, C.skin, 0, -0.71, 0));
      return arm;
    };

    const leftArmPivot = buildArm(-1);
    const rightArmPivot = buildArm(1);
    character.add(leftArmPivot, rightArmPivot);

    // Helper for softly rounded voxel blocks (huge upgrade over harsh raw cubes!)
    const makeRounded = (
      w: number,
      h: number,
      d: number,
      color: number,
      x: number,
      y: number,
      z: number,
      radius = 0.08,
      options?: { roughness?: number; metalness?: number }
    ) => {
      const geo = new RoundedBoxGeometry(w, h, d, 3, radius);
      const mat = new THREE.MeshStandardMaterial({
        color,
        roughness: options?.roughness ?? 0.56,
        metalness: options?.metalness ?? 0.04,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      return mesh;
    };

    // Reimagined head group: clean, friendly, slightly wider rounded-voxel proportions
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.82, 0);

    // Subtle tapered neck blending naturally into white shirt collar
    headGroup.add(makeRounded(0.26, 0.16, 0.24, C.skinShadow, 0, 0.03, 0, 0.05));

    // Main sculpted head (slightly wider & gently rounded like a modern MagicaVoxel / indie game character)
    headGroup.add(makeRounded(0.84, 0.72, 0.76, C.skin, 0, 0.43, 0, 0.14, { roughness: 0.52 }));

    // Cute softly rounded ears
    headGroup.add(makeRounded(0.11, 0.18, 0.14, C.skin, -0.44, 0.39, -0.02, 0.05));
    headGroup.add(makeRounded(0.11, 0.18, 0.14, C.skin, 0.44, 0.39, -0.02, 0.05));

    // Soft barely-there cheek warmth (keeps the face lively & charming without over-detailing)
    const cheekMat = new THREE.MeshBasicMaterial({
      color: 0xd97b66,
      transparent: true,
      opacity: 0.18,
    });
    const cheekGeo = new THREE.PlaneGeometry(0.14, 0.075);
    const leftCheek = new THREE.Mesh(cheekGeo, cheekMat);
    leftCheek.position.set(-0.24, 0.29, 0.382);
    const rightCheek = new THREE.Mesh(cheekGeo, cheekMat);
    rightCheek.position.set(0.24, 0.29, 0.382);
    headGroup.add(leftCheek, rightCheek);

    // Clean, friendly minimal smile
    headGroup.add(makeRounded(0.16, 0.038, 0.025, C.lip, 0, 0.22, 0.382, 0.015));

    // Expressive dark eyes with tiny crisp catchlight sparkles (blinks smoothly!)
    const makeEye = (x: number) => {
      const eye = new THREE.Group();
      eye.position.set(x, 0.41, 0.382);
      eye.add(makeRounded(0.088, 0.105, 0.025, C.eye, 0, 0, 0, 0.02, { roughness: 0.2 }));
      const glint = new THREE.Mesh(
        new THREE.BoxGeometry(0.026, 0.026, 0.012),
        new THREE.MeshBasicMaterial({ color: 0xffffff })
      );
      glint.position.set(0.018, 0.026, 0.014);
      eye.add(glint);
      return eye;
    };
    const leftEye = makeEye(-0.18);
    const rightEye = makeEye(0.18);
    headGroup.add(leftEye, rightEye);

    // Crisp minimal thin glasses with proper temples wrapping cleanly back to the ears
    const glasses = new THREE.Group();
    glasses.position.set(0, 0.41, 0.405);
    const frameThick = 0.026;
    const frameDepth = 0.028;
    // Left lens frame
    glasses.add(makeVoxel(0.25, frameThick, frameDepth, C.glasses, -0.18, 0.082, 0, { roughness: 0.35 }));
    glasses.add(makeVoxel(0.25, frameThick, frameDepth, C.glasses, -0.18, -0.082, 0, { roughness: 0.35 }));
    glasses.add(makeVoxel(frameThick, 0.19, frameDepth, C.glasses, -0.295, 0, 0, { roughness: 0.35 }));
    glasses.add(makeVoxel(frameThick, 0.19, frameDepth, C.glasses, -0.065, 0, 0, { roughness: 0.35 }));
    glasses.add(makeVoxel(0.21, 0.14, 0.01, C.lens, -0.18, 0, -0.008, { opacity: 0.16, roughness: 0.12 }));
    // Right lens frame
    glasses.add(makeVoxel(0.25, frameThick, frameDepth, C.glasses, 0.18, 0.082, 0, { roughness: 0.35 }));
    glasses.add(makeVoxel(0.25, frameThick, frameDepth, C.glasses, 0.18, -0.082, 0, { roughness: 0.35 }));
    glasses.add(makeVoxel(frameThick, 0.19, frameDepth, C.glasses, 0.065, 0, 0, { roughness: 0.35 }));
    glasses.add(makeVoxel(frameThick, 0.19, frameDepth, C.glasses, 0.295, 0, 0, { roughness: 0.35 }));
    glasses.add(makeVoxel(0.21, 0.14, 0.01, C.lens, 0.18, 0, -0.008, { opacity: 0.16, roughness: 0.12 }));
    // Center bridge
    glasses.add(makeVoxel(0.11, frameThick, frameDepth, C.glasses, 0, 0.028, 0, { roughness: 0.35 }));
    // Clean temples stretching back over ears
    glasses.add(makeVoxel(0.026, 0.026, 0.44, C.glasses, -0.43, 0.03, -0.22, { roughness: 0.35 }));
    glasses.add(makeVoxel(0.026, 0.026, 0.44, C.glasses, 0.43, 0.03, -0.22, { roughness: 0.35 }));
    glasses.add(makeVoxel(0.14, 0.026, 0.026, C.glasses, -0.36, 0.03, 0, { roughness: 0.35 }));
    glasses.add(makeVoxel(0.14, 0.026, 0.026, C.glasses, 0.36, 0.03, 0, { roughness: 0.35 }));
    headGroup.add(glasses);

    // Reimagined hair: sculpted, softly rounded modern wavy crown (cohesive, organic, zero boxy tiers!)
    const hair = new THREE.Group();
    const hRough = { roughness: 0.62 };
    // Smooth rounded main hair cap enveloping the upper skull naturally
    hair.add(makeRounded(0.89, 0.34, 0.81, C.hairDark, 0, 0.67, -0.03, 0.15, hRough));
    // Clean rounded back wrap covering the rear of the head seamlessly
    hair.add(makeRounded(0.85, 0.48, 0.32, C.hairDark, 0, 0.49, -0.26, 0.14, hRough));
    // Short clean tapered sides hugging above the ears
    hair.add(makeRounded(0.11, 0.24, 0.46, C.hairDark, -0.41, 0.56, -0.09, 0.05, hRough));
    hair.add(makeRounded(0.11, 0.24, 0.46, C.hairDark, 0.41, 0.56, -0.09, 0.05, hRough));
    // Soft organic top wavy puffs (gentle height variation, looks effortless & natural!)
    hair.add(makeRounded(0.42, 0.22, 0.42, C.hairMid, -0.17, 0.82, 0.06, 0.1, hRough));
    hair.add(makeRounded(0.38, 0.2, 0.38, C.hairDark, 0.2, 0.8, 0.02, 0.1, hRough));
    hair.add(makeRounded(0.36, 0.19, 0.34, C.hairTip, -0.02, 0.84, -0.16, 0.09, hRough));
    // Natural forehead swoop resting gently above the glasses (never covering them!)
    const fringeLeft = makeRounded(0.36, 0.14, 0.24, C.hairMid, -0.16, 0.69, 0.3, 0.065, hRough);
    fringeLeft.rotation.z = -0.14;
    hair.add(fringeLeft);
    const fringeRight = makeRounded(0.28, 0.12, 0.2, C.hairDark, 0.22, 0.68, 0.29, 0.055, hRough);
    fringeRight.rotation.z = 0.12;
    hair.add(fringeRight);
    headGroup.add(hair);

    character.add(headGroup);

    // Loop with performance.now() (zero deprecation warnings)
    let lastTime = performance.now();
    const startTime = lastTime;
    let rafId = 0;
    let blinkTimer = 2.6;
    let dustTimer = 0;
    let wanderDir: -1 | 1 = 1;
    let patrolWait = 1.8;
    let turnaroundTimer = 0;
    let facingAngle = 0;
    const projectedPos = new THREE.Vector3();

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const onPointerMove = (e: PointerEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove);

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const t = (now - startTime) / 1000;

      const diff = targetXRef.current - currentXRef.current;
      const isWalking = Math.abs(diff) > 0.05;
      if (isWalking) {
        turnaroundTimer = 0;
        const speed = 2.1;
        const step = Math.sign(diff) * Math.min(Math.abs(diff), speed * dt);
        currentXRef.current += step;
        // Always walk naturally facing the direction of travel (clean 3/4 side view!)
        const walkAngle = diff > 0 ? Math.PI * 0.36 : -Math.PI * 0.36;
        facingAngle += (walkAngle - facingAngle) * 0.14;

        dustTimer -= dt;
        if (dustTimer <= 0) {
          spawnDust(currentXRef.current, 0, 1);
          dustTimer = 0.18;
        }
      } else if (turnaroundTimer > 0) {
        // Playful pause at the edge of the meadow turning his back so "IEM" is clearly visible!
        turnaroundTimer -= dt;
        const backTarget = wanderDir > 0 ? Math.PI : -Math.PI;
        facingAngle += (backTarget - facingAngle) * 0.12;
        if (turnaroundTimer <= 0) {
          // Turn around and stroll all the way to the opposite edge
          wanderDir = wanderDir > 0 ? -1 : 1;
          targetXRef.current = wanderDir * 2.55;
        }
      } else {
        // Normal idle facing visitor
        facingAngle += (mouseRef.current.x * 0.2 - facingAngle) * 0.08;
        patrolWait -= dt;
        if (patrolWait <= 0) {
          // If he just finished walking to either edge, show the "IEM" back briefly before reversing!
          if (Math.abs(currentXRef.current) > 2.2) {
            turnaroundTimer = 1.45;
            patrolWait = 0.8;
          } else {
            // Start strolling cleanly across the full walking area
            targetXRef.current = wanderDir * 2.55;
            patrolWait = 2.4;
          }
        }
      }

      character.position.x = currentXRef.current;
      shadow.position.x = currentXRef.current;
      character.rotation.y = facingAngle;

      // Happy jump impulse when clicked
      let jumpY = 0;
      if (jumpRef.current > 0) {
        const prev = jumpRef.current;
        jumpRef.current = Math.max(0, jumpRef.current - dt * 2.3);
        jumpY = Math.sin(jumpRef.current * Math.PI) * 0.52;
        if (prev > 0 && jumpRef.current === 0) {
          spawnDust(currentXRef.current, 0, 5);
        }
      }

      // Walk stride vs relaxed idle breathing & weight shift
      if (isWalking) {
        const stride = Math.sin(t * 11) * 0.52;
        leftLegPivot.rotation.x = stride;
        rightLegPivot.rotation.x = -stride;
        leftArmPivot.rotation.x = -stride * 0.6;
        if (waveTimerRef.current <= 0) rightArmPivot.rotation.x = stride * 0.6;
        character.position.y = Math.abs(Math.sin(t * 11)) * 0.07 + jumpY;
        character.rotation.z *= 0.8;
        torso.scale.set(1, 1, 1);
      } else {
        leftLegPivot.rotation.x *= 0.85;
        rightLegPivot.rotation.x *= 0.85;
        leftArmPivot.rotation.x = Math.sin(t * 2.1) * 0.05;
        if (waveTimerRef.current <= 0) {
          rightArmPivot.rotation.x = -Math.sin(t * 2.1) * 0.05;
        }
        character.position.y = Math.sin(t * 2.3) * 0.025 + jumpY;
        // Subtle idle weight shift & breathing shoulders
        character.rotation.z = Math.sin(t * 1.1) * 0.022;
        const breath = 1 + Math.sin(t * 2.3) * 0.018;
        torso.scale.set(breath, 1 + Math.sin(t * 2.3) * 0.01, 1);
      }

      // Hover walk-target marker ring on meadow
      const hoverX = Math.max(-3.0, Math.min(3.0, mouseRef.current.x * 3.1));
      hoverRing.position.x += (hoverX - hoverRing.position.x) * 0.2;
      const distToChar = Math.abs(hoverX - currentXRef.current);
      hoverRingMat.opacity += (((distToChar > 0.7 ? 0.65 : 0) - hoverRingMat.opacity) * 0.14);
      hoverRing.rotation.z = t * 0.8;

      // Fluttering pixel butterfly orbiting gently near the meadow
      butterfly.position.x = Math.sin(t * 0.55) * 2.2 + 0.4;
      butterfly.position.y = 1.25 + Math.sin(t * 1.8) * 0.35 + Math.cos(t * 0.9) * 0.2;
      butterfly.position.z = 0.6 + Math.cos(t * 0.55) * 0.5;
      butterfly.rotation.y = Math.cos(t * 0.55) > 0 ? 0.4 : -0.4;
      const flap = Math.sin(t * 22) * 0.7;
      leftWing.rotation.y = flap;
      rightWing.rotation.y = -flap;

      // Wave animation
      if (waveTimerRef.current > 0) {
        waveTimerRef.current = Math.max(0, waveTimerRef.current - dt);
        rightArmPivot.rotation.z = -2.42 + Math.sin(t * 15) * 0.34;
        rightArmPivot.rotation.x = -0.22;
      } else {
        rightArmPivot.rotation.z *= 0.84;
      }

      // Subtle head tracking + blink
      headGroup.rotation.y = mouseRef.current.x * 0.2;
      headGroup.rotation.x = mouseRef.current.y * 0.08 + Math.sin(t * 2.2) * 0.022;

      blinkTimer -= dt;
      if (blinkTimer < 0.12 && blinkTimer > 0) {
        leftEye.scale.y = 0.12;
        rightEye.scale.y = 0.12;
      } else {
        leftEye.scale.y = 1;
        rightEye.scale.y = 1;
        if (blinkTimer <= 0) blinkTimer = 2.9 + Math.random() * 2.4;
      }

      // Update pixel dust puffs
      for (let i = dustPuffs.length - 1; i >= 0; i--) {
        const p = dustPuffs[i];
        p.life += dt;
        const progress = p.life / p.maxLife;
        if (progress >= 1) {
          dustGroup.remove(p.mesh);
          (p.mesh.material as THREE.Material).dispose();
          dustPuffs.splice(i, 1);
          continue;
        }
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y += p.vy * dt;
        p.vy *= 0.92;
        const sc = 1 - progress * 0.7;
        p.mesh.scale.set(sc, sc, sc);
        (p.mesh.material as THREE.MeshBasicMaterial).opacity = (1 - progress) * 0.85;
      }

      // Scale shadow to match compact character
      const sScale = Math.max(0.5, (1 - jumpY * 0.42) * 0.78);
      shadow.scale.set(sScale, sScale, 1);

      renderer.render(scene, camera);

      // Pin speech bubble directly above the compact curly hair top
      if (bubbleRef.current) {
        projectedPos.set(currentXRef.current, 2.38 + character.position.y, 0);
        projectedPos.project(camera);
        const x = (projectedPos.x * 0.5 + 0.5) * container.clientWidth;
        const y = (-projectedPos.y * 0.5 + 0.5) * container.clientHeight;
        bubbleRef.current.style.left = `${x}px`;
        bubbleRef.current.style.top = `${y}px`;
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleMeadowClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const worldX = (relX - 0.5) * 6.4;

    if (Math.abs(worldX - currentXRef.current) < 0.8) {
      handleSayHi();
      return;
    }

    targetXRef.current = Math.max(-3.0, Math.min(3.0, worldX));
  };

  if (webglFailed) return null;

  return (
    <div
      ref={containerRef}
      onClick={handleMeadowClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") handleSayHi();
      }}
      aria-label="Interactive 3D voxel Monojit in a navy blazer, white shirt, grey pants, and white AF1 sneakers. Click him to say hi, or click the grass to walk."
      className="relative w-full h-[250px] sm:h-[290px] md:h-[320px] cursor-pointer select-none"
    >
      {/* Floating pixel speech bubble pinned over curly hair */}
      <div
        ref={bubbleRef}
        aria-live="polite"
        style={{ left: "50%", top: "20%" }}
        className={`pointer-events-none absolute z-20 inline-flex w-fit -translate-x-1/2 -translate-y-full px-4 py-1.5 bg-[#fbf7ec] pixel-panel transition-transform duration-150 ${
          bubblePop ? "scale-110" : "scale-100"
        }`}
      >
        <span className="font-[family-name:var(--font-pixel)] text-base font-semibold lowercase text-[#141c24] whitespace-nowrap">
          {SITE.hero.altGreetings[greetingIndex]}
        </span>
        <span
          aria-hidden="true"
          className="absolute left-1/2 -bottom-[7px] -translate-x-1/2 w-2.5 h-2 bg-[#fbf7ec] border-x-2 border-b-2 border-[#141c24]"
        />
      </div>

      {/* Subtle hint pill cleanly anchored at bottom edge */}
      <div className="pointer-events-none absolute bottom-3 left-1/2 z-10 inline-flex w-fit -translate-x-1/2 px-3.5 py-1 bg-[#fbf7ec]/92 pixel-box text-xs font-sans font-medium lowercase text-[#141c24]/85 whitespace-nowrap">
        click grass to walk · click monojit to say hi
      </div>
    </div>
  );
}
