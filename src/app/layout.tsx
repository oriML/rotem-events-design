import type { Metadata } from "next";
import { Heebo, Secular_One } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { siteConfig } from "@/config/site";
import "./globals.css";

const secularOne = Secular_One({
  weight: "400",
  subsets: ["hebrew", "latin"],
  variable: "--font-secular-one",
  display: "swap",
});

const heebo = Heebo({
  weight: ["300", "400", "500", "700"],
  subsets: ["hebrew", "latin"],
  variable: "--font-heebo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: `${siteConfig.brandName} | עיצוב אירועים, מתוקים ובלונים בהתאמה אישית`,
  description:
    "עיצוב אירועים, שולחנות מתוקים, ממתקים ומיתוג בהדפסה אישית, עיצוב בלונים ועמדות קבלת פנים שהופכים כל חגיגה לבלתי נשכחת.",
  openGraph: {
    title: `${siteConfig.brandName} | הופכים כל אירוע לחוויה שאי אפשר לשכוח`,
    description:
      "עיצוב אירועים, מתוקים בהתאמה אישית ופריטים מיוחדים שהופכים כל חגיגה לקצת יותר קסומה.",
    locale: "he_IL",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${siteConfig.brandName} – עיצוב אירועים, מתוקים ובלונים`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brandName} | הופכים כל אירוע לחוויה שאי אפשר לשכוח`,
    description:
      "עיצוב אירועים, מתוקים בהתאמה אישית ופריטים מיוחדים שהופכים כל חגיגה לקצת יותר קסומה.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="he"
      dir="rtl"
      className={`${secularOne.variable} ${heebo.variable}`}
    >
      <body className="bg-cream text-charcoal antialiased selection:bg-pink/35 selection:text-charcoal">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
