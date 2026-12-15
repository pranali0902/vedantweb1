"use client";

import { useEffect, useRef } from "react";

type Particle = { angle: number; radius: number; speed: number; size: number; hue: number; phase: number };

export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const particles: Particle[] = Array.from({ length: 1300 }, () => ({
      angle: Math.random() * Math.PI * 2,
      radius: .08 + Math.random() * .95,
      speed: .000025 + Math.random() * .00008,
      size: .45 + Math.random() * 1.05,
      hue: 172 + Math.random() * 62,
      phase: Math.random() * Math.PI * 2,
    }));
    let width = 0;
    let height = 0;
    let frame = 0;
    let animation = 0;
    let pointerX = 0;
    let pointerY = 0;

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);
    };
    const onPointer = (event: MouseEvent) => {
      pointerX = ((event.clientX / window.innerWidth) - .5) * 18;
      pointerY = ((event.clientY / window.innerHeight) - .5) * 18;
    };
    const draw = () => {
      context.fillStyle = "rgba(2,5,15,.24)";
      context.fillRect(0, 0, width, height);
      const cx = width / 2 + pointerX;
      const cy = height / 2 + pointerY;
      const rx = width * .48;
      const ry = height * .73;

      for (const particle of particles) {
        const angle = particle.angle + frame * particle.speed;
        const spread = particle.radius + Math.sin(frame * .006 + particle.phase) * .012;
        const x = cx + Math.cos(angle) * rx * spread;
        const y = cy + Math.sin(angle) * ry * spread;
        const alpha = Math.min(.8, .16 + particle.radius * .52);
        context.strokeStyle = `hsla(${particle.hue},95%,65%,${alpha})`;
        context.lineWidth = particle.size;
        context.beginPath();
        context.moveTo(x, y);
        context.lineTo(x + Math.cos(angle) * 2.2, y + Math.sin(angle) * 2.2);
        context.stroke();
      }
      const pupil = context.createRadialGradient(cx, cy, 8, cx, cy, Math.min(width, height) * .19);
      pupil.addColorStop(0, "rgba(2,5,15,.96)");
      pupil.addColorStop(1, "rgba(2,5,15,0)");
      context.fillStyle = pupil;
      context.fillRect(0, 0, width, height);
      frame += 1;
      if (!reducedMotion) animation = window.requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onPointer, { passive: true });
    return () => {
      window.cancelAnimationFrame(animation);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onPointer);
    };
  }, []);

  return <canvas className="hero-particles" ref={canvasRef} aria-hidden="true" />;
}
