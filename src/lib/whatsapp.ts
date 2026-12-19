export const STORE_PHONE_DISPLAY = '9844976373';
export const STORE_PHONE_E164 = '919844976373';
export const STORE_TEL_URL = `tel:+${STORE_PHONE_E164}`;
export const STORE_INSTAGRAM_HANDLE = '@sridharaquarium';
export const STORE_INSTAGRAM_URL = 'https://www.instagram.com/sridharaquarium/';
export const STORE_MAPS_QUERY =
  'Sridhar Aquarium, MCC A Block, Church Road, Davangere, Karnataka 577004';
export const STORE_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(STORE_MAPS_QUERY)}`;
export const STORE_MAPS_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent('MCC A Block, Church Road, Davangere, Karnataka 577004')}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

export function createWhatsAppUrl(message: string): string {
  return `https://wa.me/${STORE_PHONE_E164}?text=${encodeURIComponent(message)}`;
}

export function getGeneralWhatsAppUrl(): string {
  return createWhatsAppUrl(
    'Hello Sridhar Aquarium! I would like to enquire about your aquarium fish, tanks, and services.'
  );
}

export function getProductWhatsAppUrl(productName: string, category?: string): string {
  const categoryPart = category ? ` (${category})` : '';
  return createWhatsAppUrl(
    `Hello Sridhar Aquarium! I am interested in "${productName}"${categoryPart}. Please share availability, current pricing, and delivery details.`
  );
}

export function getCategoryWhatsAppUrl(categoryName: string): string {
  return createWhatsAppUrl(
    `Hello Sridhar Aquarium! I would like to explore your "${categoryName}" collection. Please share available options and details.`
  );
}

export function getCustomSetupWhatsAppUrl(setupTitle: string): string {
  return createWhatsAppUrl(
    `Hello Sridhar Aquarium! I would like to enquire about "${setupTitle}". Please let me know how we can discuss dimensions, design, and installation.`
  );
}

export function getDeliveryWhatsAppUrl(): string {
  return createWhatsAppUrl(
    'Hello Sridhar Aquarium! I would like to check aquarium delivery availability and estimated dispatch details for my city.'
  );
}

export function getReviewWhatsAppUrl(): string {
  return createWhatsAppUrl(
    'Hello Sridhar Aquarium! I would like to share my feedback and photos of my aquarium purchase/setup.'
  );
}
