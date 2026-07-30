"use client";

import { useCallback } from "react";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import type { Engine } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";
import { useReducedMotion } from "motion/react";

export function ParticleField({ className = "nova-particles" }: { className?: string }) {
  const reducedMotion = useReducedMotion();
  const initialize = useCallback(async (engine: Engine) => loadSlim(engine), []);

  if (reducedMotion) return null;

  return (
    <ParticlesProvider init={initialize}>
      <Particles
        className={className}
        aria-hidden="true"
        options={{
          fullScreen: { enable: false },
          fpsLimit: 45,
          detectRetina: true,
          background: { color: { value: "transparent" } },
          particles: {
            color: { value: ["#7c3aed", "#2563eb", "#db2777", "#0891b2"] },
            links: { enable: true, color: "#7c3aed", distance: 150, opacity: 0.16, width: 0.8 },
            move: { enable: true, speed: 0.32, direction: "none", outModes: { default: "bounce" } },
            number: { value: 64, density: { enable: true, width: 1200, height: 800 } },
            opacity: { value: { min: 0.3, max: 0.68 } },
            shape: { type: "circle" },
            size: { value: { min: 1.2, max: 3.2 } },
          },
          interactivity: {
            events: { onHover: { enable: true, mode: "grab" }, resize: { enable: true } },
            modes: { grab: { distance: 120, links: { opacity: 0.18 } } },
          },
        }}
      />
    </ParticlesProvider>
  );
}
