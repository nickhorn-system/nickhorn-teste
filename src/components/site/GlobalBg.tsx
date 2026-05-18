export function GlobalBg() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* solid base */}
      <div className="absolute inset-0 bg-background" />

      {/* static glow gradients — no filter, no animation = no jank */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: [
            "radial-gradient(60rem 60rem at 12% -10%, rgba(255,255,255,0.10), transparent 60%)",
            "radial-gradient(55rem 55rem at 95% 20%, rgba(200,200,220,0.07), transparent 60%)",
            "radial-gradient(70rem 70rem at 50% 110%, rgba(255,255,255,0.06), transparent 60%)",
          ].join(","),
        }}
      />

      {/* faint grid with radial mask */}
      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 80%)",
        }}
      />

      {/* starfield — pure CSS radial dots, GPU-cheap */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: [
            "radial-gradient(1px 1px at 20% 30%, rgba(255,255,255,0.6), transparent 50%)",
            "radial-gradient(1px 1px at 75% 15%, rgba(255,255,255,0.5), transparent 50%)",
            "radial-gradient(1.5px 1.5px at 40% 70%, rgba(255,255,255,0.7), transparent 50%)",
            "radial-gradient(1px 1px at 85% 80%, rgba(255,255,255,0.5), transparent 50%)",
            "radial-gradient(1px 1px at 10% 85%, rgba(255,255,255,0.4), transparent 50%)",
            "radial-gradient(1.5px 1.5px at 60% 40%, rgba(255,255,255,0.6), transparent 50%)",
            "radial-gradient(1px 1px at 30% 55%, rgba(255,255,255,0.4), transparent 50%)",
            "radial-gradient(1px 1px at 95% 50%, rgba(255,255,255,0.5), transparent 50%)",
          ].join(","),
          backgroundSize: "600px 600px",
          animation: "starDrift 90s linear infinite",
        }}
      />

      {/* twinkling accents */}
      <div className="absolute left-[18%] top-[22%] h-[3px] w-[3px] rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)] animate-twinkle" />
      <div className="absolute left-[72%] top-[38%] h-[2px] w-[2px] rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.8)] animate-twinkle [animation-delay:1.2s]" />
      <div className="absolute left-[45%] top-[68%] h-[2px] w-[2px] rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.8)] animate-twinkle [animation-delay:2.4s]" />
      <div className="absolute left-[88%] top-[12%] h-[2px] w-[2px] rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.8)] animate-twinkle [animation-delay:3.6s]" />

      {/* slow orbital glows — single transform per element, GPU friendly */}
      <div className="absolute -left-40 top-1/4 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(120,150,255,0.08),transparent_60%)] animate-orbit-slow" />
      <div className="absolute -right-40 bottom-1/4 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(255,180,200,0.06),transparent_60%)] animate-orbit-slow [animation-direction:reverse] [animation-duration:50s]" />

      {/* aurora ribbon */}
      <div className="absolute inset-x-0 top-[40%] h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

      {/* horizon line accents */}
      <div className="absolute inset-x-0 top-[18%] h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="absolute inset-x-0 bottom-[12%] h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />

      {/* vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.7))]" />
    </div>
  );
}
