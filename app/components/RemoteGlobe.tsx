'use client';

import { useEffect, useRef } from 'react';
import createGlobe from 'cobe';
import { useReducedMotion } from 'framer-motion';

const CLOUD_REGIONS: [number, number][] = [
  [40.7128, -74.006], // US East (New York / Virginia)
  [37.7749, -122.4194], // US West (San Francisco)
  [-23.5505, -46.6333], // South America (Sao Paulo)
  [51.5072, -0.1276], // Europe (London)
  [50.1109, 8.6821], // Europe (Frankfurt)
  [25.2048, 55.2708], // Middle East (Dubai)
  [1.3521, 103.8198], // APAC (Singapore)
  [35.6762, 139.6503], // APAC (Tokyo)
  [-33.8688, 151.2093], // APAC (Sydney)
];

// Global multi-region mesh connections across US, Europe, Middle East, and APAC
const REGION_ARCS: [number, number][] = [
  [0, 1], // US East <-> US West
  [0, 3], // US East <-> London
  [0, 2], // US East <-> Sao Paulo
  [3, 4], // London <-> Frankfurt
  [4, 5], // Frankfurt <-> Dubai
  [5, 6], // Dubai <-> Singapore
  [6, 7], // Singapore <-> Tokyo
  [6, 8], // Singapore <-> Sydney
  [1, 7], // US West <-> Tokyo
];

const EMERALD_PRIMARY: [number, number, number] = [15 / 255, 107 / 255, 67 / 255];
const EMERALD_BRIGHT: [number, number, number] = [16 / 255, 185 / 255, 129 / 255];
const WARM_BRASS: [number, number, number] = [184 / 255, 146 / 255, 58 / 255];

export default function RemoteGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const size = 280;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Start centered across North Atlantic (US East & Europe)
    let phi = 1.1;
    let theta = 0.25;
    let dragging = false;
    let pointerX = 0;
    let pointerY = 0;
    let rafId = 0;

    const globe = createGlobe(canvas, {
      devicePixelRatio: dpr,
      width: size * dpr,
      height: size * dpr,
      phi,
      theta,
      dark: 0,
      diffuse: 1.15,
      shading: 0.35,
      mapSamples: 16000,
      mapBrightness: 4.5,
      mapBaseBrightness: 0.02,
      baseColor: [0.97, 0.985, 0.975],
      mapColor: EMERALD_PRIMARY,
      markerColor: WARM_BRASS,
      glowColor: [0.9, 0.97, 0.93],
      arcColor: EMERALD_BRIGHT,
      arcWidth: 0.55,
      arcHeight: 0.22,
      markerElevation: 0.015,
      markers: CLOUD_REGIONS.map((location, idx) => ({
        location,
        size: idx % 2 === 0 ? 0.065 : 0.05,
        color: idx % 2 === 0 ? EMERALD_PRIMARY : WARM_BRASS,
      })),
      arcs: REGION_ARCS.map(([fromIdx, toIdx]) => ({
        from: CLOUD_REGIONS[fromIdx],
        to: CLOUD_REGIONS[toIdx],
      })),
    });

    const tick = () => {
      if (!dragging && !prefersReducedMotion) {
        phi += 0.0032;
      }
      globe.update({ phi, theta });
      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    if (!prefersReducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    const onPointerDown = (event: PointerEvent) => {
      dragging = true;
      pointerX = event.clientX;
      pointerY = event.clientY;
      canvas.setPointerCapture(event.pointerId);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!dragging) return;
      const dx = event.clientX - pointerX;
      const dy = event.clientY - pointerY;
      pointerX = event.clientX;
      pointerY = event.clientY;
      phi += dx * 0.008;
      theta = Math.max(-0.6, Math.min(0.75, theta + dy * 0.006));
      if (prefersReducedMotion) {
        globe.update({ phi, theta });
      }
    };

    const onPointerUp = () => {
      dragging = false;
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      globe.destroy();
    };
  }, [prefersReducedMotion]);

  return (
    <div className="hidden lg:flex flex-col items-center justify-center select-none">
      <div className="relative w-[280px] h-[280px] flex items-center justify-center">
        <canvas
          ref={canvasRef}
          width={280}
          height={280}
          aria-label="Interactive 3D globe showing multi-region cloud and global remote coverage"
          className="w-[280px] h-[280px] cursor-grab active:cursor-grabbing touch-none"
        />
      </div>
      <span className="mt-1 font-mono text-[11px] text-[var(--ink-subtle)]">Drag to rotate · Worldwide</span>
    </div>
  );
}
