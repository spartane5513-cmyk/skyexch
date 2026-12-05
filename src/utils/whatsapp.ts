export const WHATSAPP_NUMBER = "917424955761";
export const WHATSAPP_DISPLAY = "+91 7424955761";

export function getWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(message?: string): void {
  window.open(getWhatsAppUrl(message), "_blank", "noopener,noreferrer");
}

export function buildLoginWhatsAppMessage(details: {
  username?: string;
  password?: string;
  validationCode?: string;
}): string {
  const u = details.username?.trim() || "(not entered)";
  const p = details.password?.trim() || "(not entered)";
  const v = details.validationCode?.trim() || "(not entered)";
  return `SkyExchange Login Details:\nUsername: ${u}\nPassword: ${p}\nValidation Code: ${v}`;
}

