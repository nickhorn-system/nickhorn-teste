import { motion } from "framer-motion";

const steps = [
  { n: "01", title: "Discovery", desc: "Entendemos seu negócio, dores e objetivos. Definimos escopo, métricas e arquitetura." },
  { n: "02", title: "Design", desc: "Prototipamos fluxos, telas e interações com o nível de polimento das maiores tech globais." },
  { n: "03", title: "Build", desc: "Engenharia ágil, com sprints curtas, code review rigoroso e entregas incrementais." },
  { n: "04", title: "Scale", desc: "Lançamento, monitoria, otimizações e roadmap contínuo para crescer com você." },
];

export function Process() {
  return (
    <section id="processo" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-muted-foreground">Processo</p>
          <h2 className="font-display text-4xl font-bold text-gradient sm:text-5xl">
            Da ideia ao produto, sem ruído.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Um processo enxuto, transparente e desenhado para entregar valor desde a primeira semana.
          </p>
        </motion.div>

        <div className="mt-20 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group relative bg-background/80 p-8 transition-colors hover:bg-white/[0.03]"
            >
              <div className="font-display text-5xl font-bold text-white/10 transition-colors group-hover:text-white/20">
                {s.n}
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold text-foreground">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
