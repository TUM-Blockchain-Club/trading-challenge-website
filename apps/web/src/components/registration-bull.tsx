"use client";

import { animate, useInView } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useMotionPreference } from "./use-motion-preference";

const width = 1200;
const height = width / 2;
const flight = .28;
const sweep = .5;

// Sample the lit dots once. The full-resolution illustration stays behind
// the particles so the last frame retains every contour of the bull.
function sampleBull(context: CanvasRenderingContext2D, image: HTMLImageElement) {
  context.drawImage(image, 0, 0, width, height);
  const { data } = context.getImageData(0, 0, width, height);
  context.clearRect(0, 0, width, height);
  const dots = [];
  for (let y = 0; y < height; y += 5) {
    for (let x = 0; x < width; x += 5) {
      const i = (y * width + x) * 4;
      const red = data[i], blue = data[i + 2];
      if (Math.max(red, blue) < 95) continue;
      dots.push({
        x, y,
        color: red > blue * 1.4 ? "#ff5865" : blue > red ? "#bb97ff" : "#ffb5ce",
        start: (1 - x / width) * sweep + (Math.random() - .5) * .06,
        dx: 180 + Math.random() * 440,
        dy: (Math.random() - .5) * 240,
        depth: (Math.random() - .5) * 800,
      });
    }
  }
  return dots;
}

function lightEye(context: CanvasRenderingContext2D, intensity: number) {
  context.save();
  context.translate(width * .171, height * .476);
  context.globalAlpha = intensity;
  const glow = context.createRadialGradient(0, 0, 0, 0, 0, 66);
  glow.addColorStop(0, "white");
  glow.addColorStop(.14, "#ff9caa");
  glow.addColorStop(.38, "#ff183478");
  glow.addColorStop(1, "#ff183400");
  context.fillStyle = glow;
  context.fillRect(-66, -66, 132, 132);
  context.scale(2.6, .08);
  context.fillRect(-66, -66, 132, 132);
  context.restore();
}

export function RegistrationBull() {
  const image = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const dots = useRef<ReturnType<typeof sampleBull> | null>(null);
  const visible = useInView(image, { amount: .35 });
  const reducedMotion = useMotionPreference();
  const [ready, setReady] = useState(false);
  const [replay, setReplay] = useState(0);

  useEffect(() => {
    const bull = image.current;
    if (!visible || !ready || reducedMotion || !bull) return;
    const context = canvas.current?.getContext("2d");
    if (!context) return;
    const particles = dots.current ??= sampleBull(context, bull);

    const reset = () => {
      bull.style.removeProperty("mask-image");
      context.clearRect(0, 0, width, height);
    };

    const animation = animate(0, 1, {
      duration: 2.8,
      ease: "linear",
      onUpdate(progress) {
        const front = (1 - (progress - flight) / sweep) * 100;
        const dim = 1 - .66 * Math.min(1, progress / .1);
        bull.style.maskImage = `linear-gradient(90deg, rgba(0,0,0,${dim}) ${front - 9}%, black ${front + 9}%)`;
        context.clearRect(0, 0, width, height);
        for (const dot of particles) {
          const t = (progress - dot.start) / flight;
          if (t <= 0 || t >= 1.25) continue;
          // Project each incoming point toward its position on the image plane.
          const distance = Math.max(0, 1 - t) ** 2;
          const scale = width / (width + dot.depth * distance);
          const x = width / 2 + (dot.x - width / 2 + dot.dx * distance) * scale;
          const y = height / 2 + (dot.y - height / 2 + dot.dy * distance) * scale;
          const size = scale * (1.4 + t * 1.4);
          context.fillStyle = dot.color;
          context.globalAlpha = Math.min(t, 1, (1.25 - t) * 4);
          context.fillRect(x, y, size, size);
          context.globalAlpha *= .36;
          context.fillRect(x + size, y, dot.dx * distance * .055, size * .65);
        }
        if (progress > .68) lightEye(context, Math.sin((progress - .68) * Math.PI / .32) ** 2);
      },
      onComplete: reset,
    });
    return () => {
      animation.stop();
      reset();
    };
  }, [ready, reducedMotion, replay, visible]);

  return (
    <div className="market-field">
      <Image ref={image} src="/point-bull.webp" alt="" width={1774} height={887} unoptimized
        onLoad={() => setReady(true)} className="w-full mix-blend-screen" />
      {ready && !reducedMotion && (
        <>
          <canvas ref={canvas} aria-hidden="true" width={width} height={height}
            className="pointer-events-none absolute inset-0 size-full mix-blend-screen" />
          <button type="button" aria-label="Replay bull animation" onClick={() => setReplay(n => n + 1)}
            className="group absolute inset-0 cursor-pointer outline-offset-[-3px]">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
              strokeLinecap="round" strokeLinejoin="round"
              className="absolute top-2 right-2 size-5 text-(--muted) transition-colors group-hover:text-(--momentum) group-focus-visible:text-(--momentum) lg:top-4 lg:right-4">
              <path d="M3 11a9 9 0 1 1 2.6 7.4M3 5v6h6" />
            </svg>
          </button>
        </>
      )}
    </div>
  );
}
