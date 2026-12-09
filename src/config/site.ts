export const siteConfig = {
  brandName: process.env.NEXT_PUBLIC_BRAND_NAME || "רותם עיצובים",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  tagline: "עיצוב אירועים, מתוקים בהתאמה אישית ובלונים",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "972533011779",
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
    customMessage || siteConfig.whatsappDefaultMessage,
  );
  return `https://wa.me/${cleanNumber}?text=${text}`;
}
