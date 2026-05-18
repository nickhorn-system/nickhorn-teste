import { useState } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2, Send, MessageCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { buildWhatsAppUrl, WHATSAPP_NUMBER } from "@/lib/whatsapp";

const schema = z.object({
  name: z.string().trim().min(2, "Informe seu nome").max(80),
  email: z.string().trim().email("E-mail inválido").max(160),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  budget: z.string().trim().max(60).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Conte um pouco mais sobre o projeto (mín. 10 caracteres)").max(1200),
});

type FormState = z.infer<typeof schema>;
const initial: FormState = { name: "", email: "", company: "", budget: "", message: "" };

const budgets = ["Até R$ 10k", "R$ 10k – 30k", "R$ 30k – 80k", "R$ 80k+"];

export function Contact() {
  const [data, setData] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [loading, setLoading] = useState(false);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setData((d) => ({ ...d, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const fieldErrors: Partial<Record<keyof FormState, string>> = {};
      for (const issue of parsed.error.issues) {
        const k = issue.path[0] as keyof FormState;
        if (!fieldErrors[k]) fieldErrors[k] = issue.message;
      }
      setErrors(fieldErrors);
      toast.error("Revise os campos destacados.");
      return;
    }
    setLoading(true);
    const v = parsed.data;
    const lines = [
      "*Novo contato — NickHorn*",
      "",
      `*Nome:* ${v.name}`,
      `*E-mail:* ${v.email}`,
      v.company ? `*Empresa:* ${v.company}` : null,
      v.budget ? `*Orçamento:* ${v.budget}` : null,
      "",
      "*Projeto:*",
      v.message,
    ].filter(Boolean) as string[];
    const url = buildWhatsAppUrl(lines.join("\n"));
    const win = window.open(url, "_blank", "noopener,noreferrer");
    setTimeout(() => {
      setLoading(false);
      if (!win) {
        toast.error("Habilite pop-ups para abrir o WhatsApp.");
      } else {
        toast.success("Abrindo o WhatsApp com sua mensagem pronta…");
        setData(initial);
      }
    }, 400);
  }

  const placeholderConfigured = false;

  return (
    <section id="contato" className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16"
        >
          {/* Left: copy */}
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Vamos construir</p>
            <h2 className="mt-4 font-display text-4xl font-bold text-gradient sm:text-6xl">
              Pronto para tirar do papel?
            </h2>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">
              Conte sobre o seu projeto. Em até 24h respondemos com um diagnóstico técnico e proposta personalizada — direto no seu WhatsApp.
            </p>

            <ul className="mt-10 space-y-4 text-sm text-muted-foreground">
              {[
                "Resposta em menos de 24h",
                "NDA disponível antes da conversa",
                "Diagnóstico técnico gratuito",
              ].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-foreground" />
                  {t}
                </li>
              ))}
            </ul>

            <a
              href={buildWhatsAppUrl("Olá NickHorn, quero conversar sobre um projeto.")}
              target="_blank"
              rel="noopener noreferrer"
              className="glass mt-10 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm text-foreground transition-all hover:bg-white/10"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              Prefere ir direto pro WhatsApp?
            </a>
          </div>

          {/* Right: form */}
          <form
            onSubmit={onSubmit}
            noValidate
            className="glass shadow-card relative overflow-hidden rounded-3xl p-8 sm:p-10"
          >
            <div className="pointer-events-none absolute -top-24 right-0 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
            <div className="relative space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="name" label="Nome" error={errors.name}>
                  <Input
                    id="name"
                    value={data.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="Seu nome"
                    autoComplete="name"
                    maxLength={80}
                  />
                </Field>
                <Field id="email" label="E-mail" error={errors.email}>
                  <Input
                    id="email"
                    type="email"
                    value={data.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="voce@empresa.com"
                    autoComplete="email"
                    maxLength={160}
                  />
                </Field>
              </div>

              <Field id="company" label="Empresa (opcional)" error={errors.company}>
                <Input
                  id="company"
                  value={data.company}
                  onChange={(e) => update("company", e.target.value)}
                  placeholder="Nome da empresa"
                  autoComplete="organization"
                  maxLength={120}
                />
              </Field>

              <div>
                <Label className="mb-2 block text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Orçamento estimado
                </Label>
                <div className="flex flex-wrap gap-2">
                  {budgets.map((b) => {
                    const active = data.budget === b;
                    return (
                      <button
                        type="button"
                        key={b}
                        onClick={() => update("budget", active ? "" : b)}
                        className={`rounded-full border px-4 py-2 text-xs transition-all ${
                          active
                            ? "border-foreground bg-foreground text-background"
                            : "border-white/10 text-muted-foreground hover:border-white/30 hover:text-foreground"
                        }`}
                      >
                        {b}
                      </button>
                    );
                  })}
                </div>
              </div>

              <Field id="message" label="Sobre o projeto" error={errors.message}>
                <Textarea
                  id="message"
                  value={data.message}
                  onChange={(e) => update("message", e.target.value)}
                  placeholder="Conte o que você quer construir, prazos e contexto…"
                  rows={5}
                  maxLength={1200}
                />
              </Field>

              <button
                type="submit"
                disabled={loading}
                className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-foreground px-7 py-4 text-sm font-medium text-background shadow-glow transition-transform hover:scale-[1.01] disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Abrindo WhatsApp…
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" /> Enviar para o WhatsApp
                  </>
                )}
              </button>

              {placeholderConfigured && (
                <p className="text-center text-[11px] text-muted-foreground/70">
                  Configure o número em <code className="text-foreground/80">src/lib/whatsapp.ts</code>.
                </p>
              )}
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <Label
        htmlFor={id}
        className="mb-2 block text-xs uppercase tracking-[0.2em] text-muted-foreground"
      >
        {label}
      </Label>
      {children}
      {error && <p className="mt-1.5 text-xs text-red-400/90">{error}</p>}
    </div>
  );
}