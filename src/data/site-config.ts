export const WHATSAPP_PLACEHOLDER = "REPLACE_WITH_OFFICIAL_ROOF_PI_NUMBER";
export const DEFAULT_ROOF_PI_WHATSAPP = "917404136589";

const rawWhatsappNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || DEFAULT_ROOF_PI_WHATSAPP;

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") ||
  "https://roofpi.vercel.app";

export const siteConfig = {
  name: process.env.NEXT_PUBLIC_BUSINESS_NAME?.trim() || "ROOF PI",
  legalName: "Roof Pi Campus Canteen",
  tagline: "Scan. Select. Send. Enjoy.",
  location: "Chaudhary Ranbir Singh University (CRSU), Jind, Haryana, India",
  shortLocation: "CRSU Campus, Jind, Haryana",
  instagramUrl:
    process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim() ||
    "https://www.instagram.com/roofpiecafe/",
  instagramHandle: "@roofpiecafe",
  whatsappNumber: rawWhatsappNumber,
  whatsappDisplay: "+91 74041 36589",
  baseUrl: rawSiteUrl,
  currencySymbol: "₹",
  paymentNote:
    "Place your order online and pay at the Roof Pi counter using cash or UPI.",
} as const;

/**
 * Validates that the configured WhatsApp number is a real international digits-only number
 * and not the default setup placeholder.
 */
export function isWhatsAppConfigured(number: string = siteConfig.whatsappNumber): boolean {
  if (!number || number === WHATSAPP_PLACEHOLDER) {
    return false;
  }
  return /^[1-9]\d{9,14}$/.test(number);
}
