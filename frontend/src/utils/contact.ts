import { BUSINESS_VERIFIED } from '../data/verifiedData';

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Hello K.M Borewells & K.M Enterprises, I would like to enquire about your borewell services or C.R.I. Pumps.';
  return `https://wa.me/${BUSINESS_VERIFIED.whatsappNumber}?text=${encodeURIComponent(
    message || defaultMsg
  )}`;
}

export function formatPhoneHref(phone: string): string {
  return `tel:+91${phone.replace(/\D/g, '')}`;
}
