export const siteConfig = {
  brandName: process.env.NEXT_PUBLIC_BRAND_NAME || "סטודיו לעיצוב אירועים",
  tagline: "עיצוב אירועים, מתוקים בהתאמה אישית ובלונים",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "972500000000",
  whatsappDefaultMessage:
    "היי! ראיתי את האתר ואשמח לשמוע פרטים על עיצוב אירוע 🎉",
  navLinks: [
    { href: "#services", label: "מה אנחנו יוצרים" },
    { href: "#portfolio", label: "גלריית עבודות" },
    { href: "#personal-touch", label: "הנגיעה האישית" },
    { href: "#contact", label: "צרו קשר" },
  ],
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const cleanNumber = siteConfig.whatsappNumber.replace(/[^\d]/g, "");
  const text = encodeURIComponent(
    customMessage || siteConfig.whatsappDefaultMessage
  );
  return `https://wa.me/${cleanNumber}?text=${text}`;
}
