export const WHATSAPP_NUMBER = '916369688066';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const CONTACT_EMAIL = 'dharneesh2004dpm@gmail.com';
export const STUDIO_NAME = 'D7Web Studio';

export function buildWhatsAppUrl(message) {
  if (!message) return WHATSAPP_URL;
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}

export const DEMO_LABELS = {
  '/cafe': 'D7 Cafe',
  '/gym': 'D7 Gym',
  '/institute': 'D7 Academy',
  '/clinic': 'D7 Clinic',
  '/interiors': 'D7 Interiors',
  '/store': 'D7 Store',
  '/mart': 'D7 Mart',
  '/studio': 'D7 Studio',
  '/auto': 'D7 Auto',
};
