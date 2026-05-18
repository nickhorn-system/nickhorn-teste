import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Activity, MessageSquare, Sparkles, TrendingUp, Bot, Wallet } from "lucide-react";

// ─── App screens that cycle inside the phone ──────────────────────────────
function DashboardScreen() {
  return (
    <div className="flex h-full flex-col gap-3 p-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[10px] uppercase tracking-widest text-white/40">Saldo</div>
          <div className="font-display text-2xl font-semibold tracking-tight text-white">R$ 184.320</div>
        </div>
        <div className="grid h-9 w-9 place-items-center rounded-full bg-white/10">
          <Wallet className="h-4 w-4 text-white" />
        </div>
      </div>
      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
        <div className="mb-2 flex items-center justify-between text-[10px] text-white/50">
          <span>Receita · 7d</span>
          <span className="text-emerald-300">+18.4%</span>
        </div>
        <svg viewBox="0 0 200 60" className="h-14 w-full">
          <defs>
            <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.6)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>
          </defs>
          <motion.path
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            d="M0,45 C20,40 35,30 55,32 C80,34 95,12 120,18 C145,24 165,6 200,10"
            fill="none"
            stroke="white"
            strokeWidth="1.5"
          />
          <path d="M0,45 C20,40 35,30 55,32 C80,34 95,12 120,18 C145,24 165,6 200,10 L200,60 L0,60 Z" fill="url(#g1)" opacity="0.25" />
        </svg>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {[
          { l: "Conversões", v: "2.4k", c: "text-emerald-300" },
          { l: "Churn", v: "1.1%", c: "text-rose-300" },
        ].map((s) => (
          <div key={s.l} className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
            <div className="text-[9px] uppercase tracking-wider text-white/40">{s.l}</div>
            <div className={`font-display text-sm font-semibold ${s.c}`}>{s.v}</div>
          </div>
        ))}
      </div>
      <div className="mt-auto space-y-1.5">
        {["Pagamento Stripe", "Webhook recebido", "Deploy enviado"].map((t, i) => (
          <motion.div
            key={t}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + i * 0.15 }}
            className="flex items-center gap-2 rounded-lg border border-white/5 bg-white/[0.02] px-2.5 py-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(74,222,128,0.8)]" />
            <span className="text-[10px] text-white/70">{t}</span>
            <span className="ml-auto text-[9px] text-white/30">agora</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function ChatScreen() {
  const messages = [
    { from: "bot", text: "Olá! Sou o assistente IA da NickHorn." },
    { from: "me", text: "Quero automatizar meus leads." },
    { from: "bot", text: "Integro WhatsApp + CRM em 7 dias 🚀" },
  ];
  return (
    <div className="flex h-full flex-col p-4">
      <div className="mb-3 flex items-center gap-2">
        <div className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-white to-neutral-400">
          <Bot className="h-4 w-4 text-black" />
        </div>
        <div>
          <div className="text-xs font-semibold text-white">Nick AI</div>
          <div className="text-[9px] text-emerald-300">● online</div>
        </div>
      </div>
      <div className="flex-1 space-y-2 overflow-hidden">
        {messages.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.4 }}
            className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-3 py-2 text-[11px] ${
                m.from === "me" ? "bg-white text-black" : "border border-white/10 bg-white/[0.05] text-white/85"
              }`}
            >
              {m.text}
            </div>
          </motion.div>
        ))}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="flex items-center gap-1 px-2"
        >
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
              className="h-1.5 w-1.5 rounded-full bg-white/40"
            />
          ))}
        </motion.div>
      </div>
      <div className="mt-2 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2">
        <span className="text-[10px] text-white/40">Digite uma mensagem…</span>
        <Sparkles className="ml-auto h-3 w-3 text-white/60" />
      </div>
    </div>
  );
}

function AnalyticsScreen() {
  return (
    <div className="flex h-full flex-col p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="text-xs font-semibold text-white">Analytics</div>
        <Activity className="h-3.5 w-3.5 text-white/60" />
      </div>
      <div className="grid grid-cols-7 items-end gap-1.5 rounded-2xl border border-white/10 bg-white/[0.03] p-3">
        {[40, 65, 35, 80, 55, 95, 70].map((h, i) => (
          <motion.div
            key={i}
            initial={{ height: 0 }}
            animate={{ height: `${h}%` }}
            transition={{ delay: i * 0.08, duration: 0.6, ease: "easeOut" }}
            className="w-full rounded-md bg-gradient-to-t from-white/20 to-white"
            style={{ minHeight: 4 }}
          />
        ))}
      </div>
      <div className="mt-3 space-y-2">
        {[
          { l: "Visitantes únicos", v: "12.4k", t: TrendingUp },
          { l: "Mensagens IA", v: "3.8k", t: MessageSquare },
          { l: "Conversão", v: "8.2%", t: Sparkles },
        ].map((r) => (
          <div key={r.l} className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-2.5">
            <div className="grid h-7 w-7 place-items-center rounded-lg bg-white/10">
              <r.t className="h-3.5 w-3.5 text-white" />
            </div>
            <div className="flex-1">
              <div className="text-[9px] text-white/40">{r.l}</div>
              <div className="text-xs font-semibold text-white">{r.v}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const SCREENS = [
  { key: "dash", label: "Dashboard", Comp: DashboardScreen, time: "9:41" },
  { key: "chat", label: "Nick AI", Comp: ChatScreen, time: "9:42" },
  { key: "analytics", label: "Analytics", Comp: AnalyticsScreen, time: "9:43" },
];

function LivePhone() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % SCREENS.length), 4200);
    return () => clearInterval(t);
  }, []);
  const Screen = SCREENS[idx].Comp;
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 15 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto"
      style={{ perspective: 1200 }}
    >
      {/* glow */}
      <div className="absolute -inset-20 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.15),transparent_60%)]" />

      <div className="relative h-[600px] w-[300px] rounded-[48px] border border-white/15 bg-gradient-to-b from-neutral-800 via-neutral-900 to-black p-2.5 shadow-[0_50px_120px_-30px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.12)]">
        {/* side buttons */}
        <div className="absolute -left-[3px] top-28 h-12 w-[3px] rounded-l-sm bg-neutral-700" />
        <div className="absolute -left-[3px] top-44 h-20 w-[3px] rounded-l-sm bg-neutral-700" />
        <div className="absolute -right-[3px] top-36 h-16 w-[3px] rounded-r-sm bg-neutral-700" />

        <div className="relative h-full w-full overflow-hidden rounded-[40px] bg-black">
          {/* dynamic island */}
          <div className="absolute left-1/2 top-2.5 z-20 h-7 w-28 -translate-x-1/2 rounded-full bg-black" />

          {/* status bar */}
          <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-7 pt-3 text-[10px] font-medium text-white">
            <span>{SCREENS[idx].time}</span>
            <span className="flex items-center gap-1">
              <span className="h-1 w-1 rounded-full bg-white" />
              <span className="h-1 w-2 rounded-full bg-white" />
              <span className="h-1 w-3 rounded-full bg-white/60" />
              <span className="ml-1 rounded-sm border border-white/60 px-1 text-[8px]">87</span>
            </span>
          </div>

          {/* screen content */}
          <div className="absolute inset-0 pt-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={SCREENS[idx].key}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full"
              >
                <Screen />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* home indicator */}
          <div className="absolute bottom-2 left-1/2 z-10 h-1 w-28 -translate-x-1/2 rounded-full bg-white/40" />

          {/* reflection */}
          <div className="pointer-events-none absolute -inset-x-10 -top-10 h-44 rotate-12 bg-gradient-to-b from-white/10 to-transparent blur-2xl" />
        </div>
      </div>

      {/* screen tabs */}
      <div className="mt-6 flex items-center justify-center gap-2">
        {SCREENS.map((s, i) => (
          <button
            key={s.key}
            onClick={() => setIdx(i)}
            className={`rounded-full px-3 py-1 text-[10px] uppercase tracking-widest transition-all ${
              i === idx ? "bg-white text-black" : "border border-white/15 text-white/50 hover:text-white"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
    </motion.div>
  );
}

export function Showcase() {
  return (
    <section id="showcase" className="relative overflow-hidden py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-muted-foreground">Software ao vivo</p>
          <h2 className="font-display text-4xl font-bold text-gradient sm:text-5xl lg:text-6xl">
            Produtos reais, rodando agora no seu bolso.
          </h2>
          <p className="mt-6 max-w-md text-lg text-muted-foreground">
            Dashboards financeiros, agentes de IA conversacionais e analytics em tempo real.
            Tudo construído sob medida, com a fluidez que seu cliente espera de um app de classe mundial.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-muted-foreground">
            {[
              "Animações 60fps e transições refinadas",
              "Backend serverless escalável por padrão",
              "Integração com Stripe, OpenAI, WhatsApp e mais",
            ].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(74,222,128,0.6)]" />
                {t}
              </li>
            ))}
          </ul>
        </motion.div>

        <LivePhone />
      </div>
    </section>
  );
}