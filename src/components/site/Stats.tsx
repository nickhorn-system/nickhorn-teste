import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.floor(v).toLocaleString("pt-BR") + suffix);
  useEffect(() => {
    if (inView) animate(mv, to, { duration: 2, ease: [0.16, 1, 0.3, 1] });
  }, [inView, to, mv]);
  return <motion.span ref={ref}>{rounded}</motion.span>;
}

const stats = [
  { value: 120, suffix: "+", label: "Projetos entregues" },
  { value: 98, suffix: "%", label: "Satisfação dos clientes" },
  { value: 8, suffix: " anos", label: "De experiência" },
  { value: 24, suffix: "/7", label: "Suporte disponível" },
];

export function Stats() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/5 lg:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="bg-background/80 p-8 text-center">
              <div className="font-display text-4xl font-bold text-gradient sm:text-5xl">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
