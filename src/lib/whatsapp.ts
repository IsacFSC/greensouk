export const WHATSAPP_NUMBER = "5567981460154";
export const WHATSAPP_STORE_1 = "5567981460154";
export const WHATSAPP_STORE_2 = "5567999779718";

export function buildWhatsAppUrl(
  phone: string,
  message: string = "Olá! Vim pelo site e gostaria de mais informações.",
): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encoded}`;
}

export function buildProductWhatsAppUrl(
  productName: string,
  price: string,
): string {
  const message = `Olá! Tenho interesse no produto *${productName}* (${price}). Poderia me passar mais informações?`;
  return buildWhatsAppUrl(WHATSAPP_NUMBER, message);
}
