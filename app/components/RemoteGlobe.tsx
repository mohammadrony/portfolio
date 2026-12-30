'use client';

import { useEffect, useRef } from 'react';
import createGlobe from 'cobe';
import { useReducedMotion } from 'framer-motion';

const CLOUD_REGIONS: [number, number][] = [
  [40.7128, -74.006], // US (New York)
  [49.2827, -123.1207], // Canada (Vancouver)
  [-23.5505, -46.6333], // South America (Sao Paulo)
  [50.1109, 8.6821], // Europe (Frankfurt)
  [55.7558, 37.6173], // Russia (Moscow)
  [21.4225, 39.8262], // Makkah
  [-1.2921, 36.8219], // Africa (Nairobi)
  [23.8103, 90.4125], // Bangladesh (Dhaka)
  [31.2304, 121.4737], // China (Shanghai)
  [-33.8688, 151.2093], // Australia (Sydney)
];

const EMERALD_PRIMARY: [number, number, number] = [15 / 255, 107 / 255, 67 / 255];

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
      markerColor: EMERALD_PRIMARY,
      glowColor: [0.9, 0.97, 0.93],
      markerElevation: 0.015,
      markers: CLOUD_REGIONS.map((location) => ({
        location,
        size: 0.06,
        color: EMERALD_PRIMARY,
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
