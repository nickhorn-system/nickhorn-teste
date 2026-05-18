// Centralized WhatsApp configuration.
// Substitua pelo seu número real no formato internacional (DDI + DDD + número), sem símbolos.
// Ex: Brasil 11 98765-4321 => "5511987654321"
export const WHATSAPP_NUMBER = "5538991305206";

export function buildWhatsAppUrl(message: string, phone: string = WHATSAPP_NUMBER) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}