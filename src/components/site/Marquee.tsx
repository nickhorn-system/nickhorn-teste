const items = [
  "React", "Next.js", "TypeScript", "Node.js", "Python", "PostgreSQL",
  "Supabase", "AWS", "Vercel", "OpenAI", "Stripe", "Tailwind", "Flutter",
  "React Native", "GraphQL", "Docker", "Redis", "Figma",
];

export function Marquee() {
  const row = [...items, ...items];
  return (
    <section className="relative border-y border-white/5 bg-black/40 py-10">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-background to-transparent" />
      <div className="overflow-hidden">
        <div className="flex animate-marquee gap-12 whitespace-nowrap">
          {row.map((t, i) => (
            <span key={i} className="font-display text-2xl font-medium text-white/30 transition-colors hover:text-white/80">
              {t}
              <span className="ml-12 text-white/10">/</span>
            </span>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .animate-marquee { animation: marquee 40s linear infinite; }
      `}</style>
    </section>
  );
}
