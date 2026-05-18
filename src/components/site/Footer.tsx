import logo from "@/assets/nickhorn-logo.png";

const social = [
  { label: "Instagram", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "GitHub", href: "#" },
  { label: "X / Twitter", href: "#" },
];
const cols = [
  { title: "Empresa", links: ["Sobre", "Carreira", "Manifesto"] },
  { title: "Serviços", links: ["Apps", "Web", "Automações", "IA"] },
  { title: "Contato", links: ["WhatsApp", "Email", "Agendar call"] },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-black/60 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <a href="#top" className="flex items-center gap-2.5">
              <img src={logo} alt="NickHorn" className="h-9 w-9 invert" />
              <span className="font-display text-xl font-semibold tracking-tight">NickHorn</span>
            </a>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Engenharia de software, automações e inteligência artificial com padrão premium.
            </p>
            <div className="mt-6 flex gap-2">
              {social.map((s) => (
                <a key={s.label} href={s.href} className="glass rounded-full px-4 py-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground">
                  {s.label}
                </a>
              ))}
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{c.title}</div>
              <ul className="mt-4 space-y-2">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-foreground/80 transition-colors hover:text-foreground">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <div>© {new Date().getFullYear()} NickHorn. Todos os direitos reservados.</div>
          <div className="flex gap-5">
            <a href="#" className="hover:text-foreground">Privacidade</a>
            <a href="#" className="hover:text-foreground">Termos</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
