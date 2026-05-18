import { motion } from "framer-motion";
import { Smartphone, Globe, Workflow, Plug, Brain, Palette } from "lucide-react";

const services = [
  { icon: Smartphone, title: "Desenvolvimento de Aplicativos", desc: "Apps nativos e cross-platform com performance e design impecáveis." },
  { icon: Globe, title: "Sistemas Web", desc: "Plataformas web robustas, escaláveis e com UX premium." },
  { icon: Workflow, title: "Automação de Processos", desc: "Fluxos inteligentes que eliminam trabalho manual e geram receita." },
  { icon: Plug, title: "APIs Inteligentes", desc: "Integrações sólidas, documentadas e prontas para escalar." },
  { icon: Brain, title: "Integração com IA", desc: "Modelos de IA acoplados ao seu negócio com resultados reais." },
  { icon: Palette, title: "UX/UI Design", desc: "Interfaces que vendem, encantam e mantêm o usuário voltando." },
];

export function Services() {
  return (
    <section id="servicos" className="relative py-32">
      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-muted-foreground">Serviços</p>
          <h2 className="font-display text-4xl font-bold text-gradient sm:text-5xl">
            Soluções construídas para escalar.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Do conceito ao produto em produção — entregamos o stack completo com a mesma exigência de qualidade.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-card/50 p-7 transition-all duration-500 hover:border-white/25 hover:bg-card"
            >
              <div className="absolute -inset-px rounded-2xl bg-[radial-gradient(circle_at_var(--x,50%)_var(--y,0%),rgba(255,255,255,0.08),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-white/5 text-foreground transition-all duration-500 group-hover:bg-white group-hover:text-background">
                  <s.icon className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                <div className="mt-6 inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors group-hover:text-foreground">
                  Saiba mais <span className="transition-transform group-hover:translate-x-1">→</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
