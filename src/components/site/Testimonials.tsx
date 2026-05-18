import { motion } from "framer-motion";

const items = [
  {
    quote: "A NickHorn entregou em 8 semanas o que duas agências não conseguiram em 6 meses. Padrão de execução absurdo.",
    author: "Marina Costa",
    role: "CEO, Layer Capital",
  },
  {
    quote: "Cuidaram de tudo: design, infra, integrações com IA e Stripe. Nosso churn caiu 32% no primeiro trimestre.",
    author: "Rafael Andrade",
    role: "CTO, Northwave",
  },
  {
    quote: "Trabalho técnico impecável. Cada detalhe pensado, cada microinteração polida. Parece app de big tech.",
    author: "Júlia Menezes",
    role: "Head of Product, Forma",
  },
];

export function Testimonials() {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-muted-foreground">Clientes</p>
          <h2 className="font-display text-4xl font-bold text-gradient sm:text-5xl">
            Falam por nós.
          </h2>
        </motion.div>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {items.map((t, i) => (
            <motion.figure
              key={t.author}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="glass shadow-card group flex h-full flex-col rounded-2xl p-7"
            >
              <div className="font-display text-4xl leading-none text-white/30">"</div>
              <blockquote className="mt-2 flex-1 text-base leading-relaxed text-foreground/90">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 border-t border-white/10 pt-4">
                <div className="text-sm font-semibold text-foreground">{t.author}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
