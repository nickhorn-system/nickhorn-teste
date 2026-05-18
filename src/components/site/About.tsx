import { motion } from "framer-motion";
import { Sparkles, Cpu, Layers } from "lucide-react";

const stats = [
  { value: "120+", label: "Projetos entregues" },
  { value: "8 anos", label: "De experiência técnica" },
  { value: "24/7", label: "Suporte e monitoria" },
];

const pillars = [
  { icon: Sparkles, title: "Design obsessivo", desc: "Cada pixel, cada microinteração tratada como produto premium." },
  { icon: Cpu, title: "Engenharia sólida", desc: "Arquiteturas escaláveis, código limpo e performance de outro nível." },
  { icon: Layers, title: "Visão de produto", desc: "Estratégia, UX e tecnologia trabalhando como uma única engrenagem." },
];

export function About() {
  return (
    <section id="sobre" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-muted-foreground">Sobre nós</p>
            <h2 className="font-display text-4xl font-bold leading-tight text-gradient sm:text-5xl">
              Tecnologia construída como obra de engenharia.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              A NickHorn nasceu para ocupar o espaço entre o que as empresas precisam e o que o mercado consegue entregar.
              Desenvolvemos aplicativos modernos, automações inteligentes, sistemas críticos e integrações com IA — tudo
              com a mesma disciplina visual e técnica das maiores empresas de tecnologia do mundo.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-6">
              {stats.map((s) => (
                <div key={s.label} className="border-l border-white/10 pl-4">
                  <div className="font-display text-2xl font-bold text-foreground">{s.value}</div>
                  <div className="mt-1 text-xs text-muted-foreground">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="space-y-4">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="glass shadow-card group rounded-2xl p-6 transition-all hover:bg-white/[0.04]"
              >
                <div className="flex items-start gap-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/5 text-foreground transition-transform group-hover:scale-110">
                    <p.icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-foreground">{p.title}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">{p.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
