import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "Quanto tempo leva para desenvolver um aplicativo?", a: "MVPs ficam prontos em 6 a 10 semanas. Produtos completos, entre 3 e 6 meses, dependendo do escopo." },
  { q: "Vocês trabalham com empresas de qual porte?", a: "Atendemos de startups em fase pré-seed a empresas consolidadas. Adaptamos o processo ao estágio do seu negócio." },
  { q: "Como funciona a cobrança?", a: "Trabalhamos por escopo fechado, sprints mensais ou modelo híbrido. Tudo definido na proposta após o diagnóstico." },
  { q: "O código é meu depois do projeto?", a: "Sim. 100% do código, infra e contas ficam no seu nome. Sem dependência, sem amarra técnica." },
  { q: "Vocês oferecem suporte pós-lançamento?", a: "Sim. Mantemos contratos de evolução e monitoria 24/7 com SLA garantido para sistemas críticos." },
];

export function FAQ() {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-4xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-muted-foreground">FAQ</p>
          <h2 className="font-display text-4xl font-bold text-gradient sm:text-5xl">
            Perguntas frequentes.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-12"
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="glass overflow-hidden rounded-2xl border border-white/10 px-6 data-[state=open]:bg-white/[0.03]"
              >
                <AccordionTrigger className="py-5 text-left font-display text-base font-medium text-foreground hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
