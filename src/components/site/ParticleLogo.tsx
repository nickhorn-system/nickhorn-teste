import { useEffect, useRef } from "react";
import logoSrc from "@/assets/nickhorn-logo.png";

interface Particle {
  x: number; y: number;
  tx: number; ty: number;
  vx: number; vy: number;
  size: number;
  alpha: number;
}

interface Props {
  height?: number;
  src?: string;
}

export function ParticleLogo({ height = 320, src = logoSrc }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: -9999, y: -9999, active: false });
  const explodingRef = useRef(false);
  const explodeTimeRef = useRef(0);
  const visibleRef = useRef(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let cleanup: (() => void) | null = null;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = src;

    const build = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);

      const off = document.createElement("canvas");
      off.width = width;
      off.height = height;
      const octx = off.getContext("2d")!;

      // contain logo within available area
      const logoH = height * 0.92;
      const ratio = img.width / img.height;
      let drawH = logoH;
      let drawW = logoH * ratio;
      if (drawW > width * 0.9) {
        drawW = width * 0.9;
        drawH = drawW / ratio;
      }
      const dx = (width - drawW) / 2;
      const dy = (height - drawH) / 2;
      octx.drawImage(img, dx, dy, drawW, drawH);

      const data = octx.getImageData(0, 0, width, height).data;
      const step = Math.max(3, Math.floor(width / 280));
      const targets: { x: number; y: number }[] = [];
      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const idx = (y * width + x) * 4;
          const a = data[idx + 3];
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          // mark dark/opaque pixels (logo is black on transparent/white)
          const lum = (r + g + b) / 3;
          if (a > 100 && lum < 140) targets.push({ x, y });
        }
      }

      particlesRef.current = targets.map((t) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        tx: t.x,
        ty: t.y,
        vx: 0,
        vy: 0,
        size: Math.random() * 1.4 + 0.7,
        alpha: Math.random() * 0.5 + 0.5,
      }));
    };

    const start = () => {
      build();
      const onResize = () => build();
      window.addEventListener("resize", onResize);

      const onMove = (e: MouseEvent) => {
        const rect = canvas.getBoundingClientRect();
        mouseRef.current.x = e.clientX - rect.left;
        mouseRef.current.y = e.clientY - rect.top;
        mouseRef.current.active = true;
      };
      const onLeave = () => { mouseRef.current.active = false; };
      const onClick = () => {
        explodingRef.current = true;
        explodeTimeRef.current = performance.now();
        for (const p of particlesRef.current) {
          const angle = Math.random() * Math.PI * 2;
          const force = Math.random() * 18 + 8;
          p.vx = Math.cos(angle) * force;
          p.vy = Math.sin(angle) * force;
        }
      };
      canvas.addEventListener("mousemove", onMove);
      canvas.addEventListener("mouseleave", onLeave);
      canvas.addEventListener("click", onClick);

      let raf = 0;
      const tick = () => {
        if (!visibleRef.current) {
          raf = requestAnimationFrame(tick);
          return;
        }
        ctx.clearRect(0, 0, width, height);
        const m = mouseRef.current;
        const exploding = explodingRef.current;
        if (exploding && performance.now() - explodeTimeRef.current > 1200) {
          explodingRef.current = false;
        }

        for (const p of particlesRef.current) {
          const dx2 = p.tx - p.x;
          const dy2 = p.ty - p.y;
          p.vx += dx2 * 0.04;
          p.vy += dy2 * 0.04;

          if (m.active && !exploding) {
            const mdx = p.x - m.x;
            const mdy = p.y - m.y;
            const dist2 = mdx * mdx + mdy * mdy;
            if (dist2 < 90 * 90) {
              const dist = Math.sqrt(dist2) || 1;
              const force = (90 - dist) / 90;
              p.vx += (mdx / dist) * force * 2.4;
              p.vy += (mdy / dist) * force * 2.4;
            }
          }

          p.vx *= 0.82;
          p.vy *= 0.82;
          p.x += p.vx;
          p.y += p.vy;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${p.alpha})`;
          ctx.fill();
        }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);

      cleanup = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", onResize);
        canvas.removeEventListener("mousemove", onMove);
        canvas.removeEventListener("mouseleave", onLeave);
        canvas.removeEventListener("click", onClick);
        io.disconnect();
      };

      const io = new IntersectionObserver(
        ([entry]) => { visibleRef.current = entry.isIntersecting; },
        { threshold: 0 }
      );
      io.observe(canvas);
    };

    if (img.complete) start();
    else img.onload = start;

    return () => { cleanup?.(); };
  }, [src, height]);

  return (
    <canvas
      ref={canvasRef}
      className="block w-full cursor-pointer select-none"
      aria-label="NickHorn"
    />
  );
}
