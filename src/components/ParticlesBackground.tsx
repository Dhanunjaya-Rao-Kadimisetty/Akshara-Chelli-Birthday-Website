"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  color: string;
  type: "bokeh" | "balloon";
  balloonColorIndex?: number;
  swaySeed: number;
  swaySpeed: number;
  swayAmount: number;
}

const BALLOON_COLORS = [
  "rgba(255, 202, 212, 0.7)", // Pastel Pink
  "rgba(183, 110, 121, 0.7)", // Rose Gold
  "rgba(255, 245, 230, 0.7)", // Warm Cream
  "rgba(212, 175, 55, 0.6)",  // Liquid Gold
  "rgba(255, 229, 236, 0.7)", // Soft Rose
];

export default function ParticlesBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];

    // Resize canvas
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Helper to generate particle
    const createParticle = (yPos: number, forceType?: "bokeh" | "balloon"): Particle => {
      const type = forceType || (Math.random() > 0.85 ? "balloon" : "bokeh");
      const x = Math.random() * canvas.width;
      const swaySeed = Math.random() * 100;

      if (type === "balloon") {
        const size = 25 + Math.random() * 20; // Balloon width
        return {
          x,
          y: yPos,
          size,
          speedY: -(0.5 + Math.random() * 0.8),
          speedX: 0,
          opacity: 0.6 + Math.random() * 0.3,
          color: BALLOON_COLORS[Math.floor(Math.random() * BALLOON_COLORS.length)],
          type,
          swaySeed,
          swaySpeed: 0.01 + Math.random() * 0.01,
          swayAmount: 1 + Math.random() * 2,
        };
      } else {
        const size = 4 + Math.random() * 15; // Bokeh bubble size
        return {
          x,
          y: yPos,
          size,
          speedY: -(0.2 + Math.random() * 0.4),
          speedX: 0,
          opacity: 0.15 + Math.random() * 0.35,
          color: Math.random() > 0.5 ? "rgba(255, 229, 236, 0.4)" : "rgba(212, 175, 55, 0.3)",
          type,
          swaySeed,
          swaySpeed: 0.01 + Math.random() * 0.02,
          swayAmount: 0.5 + Math.random() * 1.5,
        };
      }
    };

    // Initialize particles
    const initParticles = () => {
      particles = [];
      const particleCount = Math.min(60, Math.floor(window.innerWidth / 20));
      for (let i = 0; i < particleCount; i++) {
        // Distribute them vertically across the initial screen
        particles.push(createParticle(Math.random() * canvas.height));
      }
    };
    initParticles();

    // Draw balloon
    const drawBalloon = (
      c: CanvasRenderingContext2D,
      x: number,
      y: number,
      w: number,
      color: string,
      opacity: number
    ) => {
      const h = w * 1.25; // Balloon height
      
      c.save();
      c.globalAlpha = opacity;
      
      // Balloon string
      c.beginPath();
      c.moveTo(x, y + h);
      c.bezierCurveTo(x - 5, y + h + 20, x + 5, y + h + 40, x - 2, y + h + 60);
      c.strokeStyle = "rgba(183, 110, 121, 0.3)";
      c.lineWidth = 1.5;
      c.stroke();

      // Balloon body
      c.beginPath();
      c.moveTo(x, y);
      // Left side curve
      c.bezierCurveTo(x - w, y, x - w, y + h, x, y + h);
      // Right side curve
      c.bezierCurveTo(x + w, y + h, x + w, y, x, y);
      c.fillStyle = color;
      c.fill();

      // Small tie triangle at bottom
      c.beginPath();
      c.moveTo(x, y + h);
      c.lineTo(x - w * 0.15, y + h + 5);
      c.lineTo(x + w * 0.15, y + h + 5);
      c.closePath();
      c.fillStyle = color;
      c.fill();

      // Highlights (3D gloss effect)
      c.beginPath();
      c.ellipse(x - w * 0.35, y + h * 0.3, w * 0.15, h * 0.15, Math.PI / 4, 0, Math.PI * 2);
      c.fillStyle = "rgba(255, 255, 255, 0.4)";
      c.fill();

      c.restore();
    };

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, idx) => {
        // Move particle
        p.swaySeed += p.swaySpeed;
        const currentSway = Math.sin(p.swaySeed) * p.swayAmount;
        p.y += p.speedY;
        p.x += currentSway * 0.2;

        // Render
        if (p.type === "balloon") {
          drawBalloon(ctx, p.x, p.y, p.size, p.color, p.opacity);
        } else {
          // Render bokeh bubble
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.save();
          ctx.globalAlpha = p.opacity;
          ctx.fill();
          ctx.restore();
        }

        // Reset if offscreen
        if (p.y + p.size * 2 < 0) {
          particles[idx] = createParticle(canvas.height + 50);
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-10 opacity-70 dark:opacity-40"
    />
  );
}
