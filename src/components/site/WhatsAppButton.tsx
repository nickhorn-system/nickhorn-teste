import { MessageCircle } from "lucide-react";
import { WHATSAPP_NUMBER, buildWhatsAppUrl } from "@/lib/whatsapp";

export function WhatsAppButton({ phone = WHATSAPP_NUMBER }: { phone?: string }) {
  const url = buildWhatsAppUrl("Olá, quero saber mais sobre os serviços da NickHorn.", phone);
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="group fixed bottom-6 right-6 z-50"
    >
      <span className="absolute inset-0 -z-10 animate-pulse-glow rounded-full" />
      <span className="glass shadow-glow flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/90 text-white transition-all duration-300 group-hover:scale-110 group-hover:bg-emerald-400">
        <MessageCircle className="h-6 w-6" strokeWidth={2} />
      </span>
    </a>
  );
}
