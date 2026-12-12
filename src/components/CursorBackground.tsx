"use client";

import React, { useEffect, useRef } from "react";

interface RibbonLine {
  friction: number;
  spring: number;
  nodes: { x: number; y: number; vx: number; vy: number }[];
  color: string;
  width: number;
}

export default function CursorBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    const mouse = { x: width * 0.5, y: height * 0.38 };
    const spotlight = { x: width * 0.5, y: height * 0.38 };

    // Multi-strand harmonic silk ribbons that weave around the cursor
    const NUM_NODES = 32;
    const STRAND_CONFIGS = [
      { color: "#f46c38", spring: 0.42, friction: 0.52, width: 2.2 }, // Sawad Orange
      { color: "#ff8c42", spring: 0.38, friction: 0.54, width: 1.8 }, // Warm Amber
      { color: "#c5ff41", spring: 0.34, friction: 0.56, width: 2.0 }, // Sawad Lime
      { color: "#2dd4bf", spring: 0.30, friction: 0.58, width: 1.6 }, // Mint Aqua
      { color: "#fb7185", spring: 0.26, friction: 0.60, width: 1.5 }, // Coral Rose
    ];

    const ribbons: RibbonLine[] = STRAND_CONFIGS.map((cfg) => ({
      spring: cfg.spring,
      friction: cfg.friction,
      color: cfg.color,
      width: cfg.width,
      nodes: Array.from({ length: NUM_NODES }, () => ({
        x: mouse.x,
        y: mouse.y,
        vx: 0,
        vy: 0,
      })),
    }));

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    let phase = 0;

    const render = () => {
      phase += 0.035;
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle Interactive Grid + Spotlight Mask near Cursor
      spotlight.x += (mouse.x - spotlight.x) * 0.12;
      spotlight.y += (mouse.y - spotlight.y) * 0.12;

      const spotGrad = ctx.createRadialGradient(
        spotlight.x,
        spotlight.y,
        10,
        spotlight.x,
        spotlight.y,
        300
      );
      spotGrad.addColorStop(0, "rgba(244, 108, 56, 0.15)");
      spotGrad.addColorStop(0.5, "rgba(197, 255, 65, 0.06)");
      spotGrad.addColorStop(1, "rgba(244, 108, 56, 0)");

      ctx.fillStyle = spotGrad;
      ctx.beginPath();
      ctx.arc(spotlight.x, spotlight.y, 300, 0, Math.PI * 2);
      ctx.fill();

      // 2. Update & Draw Multi-Strand Harmonic Silk Ribbons
      for (let rIdx = 0; rIdx < ribbons.length; rIdx++) {
        const ribbon = ribbons[rIdx];
        const nodes = ribbon.nodes;

        // Head node tracks mouse with a subtle harmonic wave offset per strand
        const waveOffsetX = Math.cos(phase + rIdx * 1.1) * 8;
        const waveOffsetY = Math.sin(phase + rIdx * 1.1) * 8;

        let spring = ribbon.spring;
        for (let i = 0; i < NUM_NODES; i++) {
          const node = nodes[i];
          if (i === 0) {
            node.vx =
              (node.vx + (mouse.x + waveOffsetX - node.x) * spring) *
              ribbon.friction;
            node.vy =
              (node.vy + (mouse.y + waveOffsetY - node.y) * spring) *
              ribbon.friction;
          } else {
            const prev = nodes[i - 1];
            node.vx = (node.vx + (prev.x - node.x) * spring) * ribbon.friction;
            node.vy = (node.vy + (prev.y - node.y) * spring) * ribbon.friction;
            node.vx += prev.vx * 0.18;
            node.vy += prev.vy * 0.18;
          }
          node.x += node.vx;
          node.y += node.vy;
          spring *= 0.985;
        }

        // Draw smooth continuous bezier curve through the strand's nodes
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(nodes[0].x, nodes[0].y);

        for (let i = 1; i < NUM_NODES - 2; i++) {
          const xc = (nodes[i].x + nodes[i + 1].x) * 0.5;
          const yc = (nodes[i].y + nodes[i + 1].y) * 0.5;
          ctx.quadraticCurveTo(nodes[i].x, nodes[i].y, xc, yc);
        }

        const nLast = nodes[NUM_NODES - 2];
        const nEnd = nodes[NUM_NODES - 1];
        ctx.quadraticCurveTo(nLast.x, nLast.y, nEnd.x, nEnd.y);

        ctx.strokeStyle = ribbon.color;
        ctx.lineWidth = ribbon.width;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.globalAlpha = 0.65;
        ctx.shadowColor = ribbon.color;
        ctx.shadowBlur = 10;
        ctx.stroke();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] w-full h-full"
    />
  );
}
