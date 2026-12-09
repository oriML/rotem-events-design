"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { getWhatsAppUrl } from "@/config/site";
import { RibbonSwirlSvg, SparkleStarSvg } from "./Decorations";

const revealVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative py-20 sm:py-28 bg-cream-deep/65 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header — asymmetric editorial alignment */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-20">
          <div className="max-w-2xl">
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: "some" }}
              variants={revealVariants}
              className="font-display text-3xl sm:text-5xl leading-[1.15] text-charcoal"
            >
              כל מה שצריך כדי להפוך חלום לחגיגה
            </motion.h2>
            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: "some" }}
              custom={0.1}
              variants={revealVariants}
              className="mt-4 text-base sm:text-lg text-charcoal-soft leading-relaxed"
            >
              אנחנו משלבים עיצוב חלל, בלונים, מתוקים בהדפסה אישית ופריטי תפאורה
              לכדי שפה ויזואלית אחת שלמה — בדיוק בסגנון ובצבעים שלכם.
            </motion.p>
          </div>

          <RibbonSwirlSvg
            strokeColor="#F48AA8"
            className="hidden md:block w-28 h-14 shrink-0 opacity-85"
          />
        </div>

        {/* Row 1: Asymmetric Editorial Diptych (7 + 5 columns) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* 1. עיצוב אירועים */}
          <motion.article
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: "some" }}
            variants={revealVariants}
            className="lg:col-span-7 group relative rounded-[36px] bg-peach/25 p-6 sm:p-8 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
          >
            <div className="relative w-full aspect-[4/3] frame-editorial overflow-hidden bg-cream shadow-[0_14px_34px_rgba(41,37,43,0.08)]">
              <Image
                src="/assets/עמדת_קבלת_פנים_ברית_1.jpeg"
                alt="עמדת קבלת פנים מעוצבת לברית עם קשת בלונים, דובי ושלט מזמור לתודה"
                fill
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="max-w-lg">
                <h3 className="font-display text-2xl sm:text-3xl text-charcoal">
                  עיצוב אירועים
                </h3>
                <p className="mt-2 text-charcoal-soft leading-relaxed">
                  מימי הולדת, בריתות וחאלאקה ועד חגיגות משפחתיות — תכנון קונספט
                  מלא, עמדות קבלת פנים ועיצוב חלל שיוצר אווירה מרגשת כבר מהכניסה.
                </p>
              </div>
              <a
                href={getWhatsAppUrl("היי! אשמח לשמוע פרטים על עיצוב אירוע")}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center justify-center rounded-full bg-cream text-charcoal px-5 py-2.5 text-sm font-medium border border-charcoal/12 transition-colors hover:bg-charcoal hover:text-cream"
              >
                לתכנון אירוע
              </a>
            </div>
          </motion.article>

          {/* 4. עיצוב בלונים */}
          <motion.article
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: "some" }}
            custom={0.12}
            variants={revealVariants}
            className="lg:col-span-5 group relative rounded-[36px] bg-pink/22 p-6 sm:p-8 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
          >
            <SparkleStarSvg
              fillColor="#FFD76A"
              className="pointer-events-none absolute top-5 left-5 w-7 h-7 z-10 animate-twinkle"
            />
            <div className="relative w-full aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/4.3] frame-arch overflow-hidden bg-cream shadow-[0_14px_34px_rgba(41,37,43,0.08)]">
              <Image
                src="/assets/עיצוב_בלונים_2.jpeg"
                alt="בלון שקוף מעוצב עם פרחים בגווני ורוד ושמנת וסרטי סאטן"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>

            <div className="mt-6">
              <h3 className="font-display text-2xl sm:text-3xl text-charcoal">
                עיצוב בלונים
              </h3>
              <p className="mt-2 text-charcoal-soft leading-relaxed">
                קשתות בלונים אורגניות, בלוני הליום לתקרה, עמדות צילום ומארזי
                בלונים שקופים עם פרחים וסרטים בגוונים שנבחרים בדיוק לאירוע.
              </p>
            </div>
          </motion.article>
        </div>

        {/* Row 2: Staggered Editorial Trio with distinct shapes & color accents */}
        <div className="mt-8 lg:mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* 2. שולחנות מתוקים ומגשי קינוחים */}
          <motion.article
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: "some" }}
            variants={revealVariants}
            className="group rounded-[32px] bg-mint/32 p-6 transition-transform duration-300 hover:-translate-y-1"
          >
            <div className="relative w-full aspect-[4/3] frame-pill-top overflow-hidden bg-cream shadow-[0_12px_28px_rgba(41,37,43,0.07)]">
              <Image
                src="/assets/רולים_מעוצבים_לאירוע_2.jpeg"
                alt="רולדת וניל מעוצבת עם זילוף קצפת עדין על מגש זכוכית"
                fill
                sizes="(max-width: 768px) 100vw, 31vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
            <h3 className="mt-5 font-display text-2xl text-charcoal">
              שולחנות מתוקים ומגשי קינוחים
            </h3>
            <p className="mt-2 text-sm sm:text-base text-charcoal-soft leading-relaxed">
              שולחנות קינוחים מעוצבים, רולדות מפנקות, קאפקייקס ומגשי אירוח
              שמשלבים טעם ביתי מושלם עם נראות חגיגית שגונבת את ההצגה.
            </p>
          </motion.article>

          {/* 3. ממתקים ומיתוג בהדפסה אישית */}
          <motion.article
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: "some" }}
            custom={0.12}
            variants={revealVariants}
            className="group md:mt-10 rounded-[32px] bg-yellow/35 p-6 transition-transform duration-300 hover:-translate-y-1"
          >
            <div className="relative w-full aspect-[4/4.5] rounded-[28px] overflow-hidden bg-cream shadow-[0_12px_28px_rgba(41,37,43,0.07)]">
              <Image
                src="/assets/קינוחים_מעוצבים_עם_הדפסים_מותאמים_לאירוע_1.jpeg"
                alt="נשיקות מרנג עם הדפס אכיל מותאם אישית של דבורים וברכת שנה טובה"
                fill
                sizes="(max-width: 768px) 100vw, 31vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
            <h3 className="mt-5 font-display text-2xl text-charcoal">
              ממתקים ומיתוג בהדפסה אישית
            </h3>
            <p className="mt-2 text-sm sm:text-base text-charcoal-soft leading-relaxed">
              נשיקות מרנג, קאפקייקס ומארזי מתוקים עם הדפסים אכילים בעיצוב אישי
              — שם, גיל, ברכה או איור שמתחברים בול לנושא החגיגה.
            </p>
          </motion.article>

          {/* 5. מעמדים, ספסלים וריהוט מעוצב */}
          <motion.article
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: "some" }}
            custom={0.22}
            variants={revealVariants}
            className="group rounded-[32px] bg-lavender/30 p-6 transition-transform duration-300 hover:-translate-y-1"
          >
            <div className="relative w-full aspect-[4/4.6] frame-arch overflow-hidden bg-cream shadow-[0_12px_28px_rgba(41,37,43,0.07)]">
              <Image
                src="/assets/עמדת_מזמור_לתודה_מעוצבת_חאלאקה.jpeg"
                alt="עמדת מזמור לתודה מעוצבת לחאלאקה עם קשת בלונים בגווני שמנת וכתום פסטל"
                fill
                sizes="(max-width: 768px) 100vw, 31vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
            <h3 className="mt-5 font-display text-2xl text-charcoal">
              מעמדים, ספסלים וריהוט מעוצב
            </h3>
            <p className="mt-2 text-sm sm:text-base text-charcoal-soft leading-relaxed">
              מעמדי קבלת פנים, שלטי מזמור לתודה, קוביות עץ, ספסלים ופריטי
              סטיילינג שמשלימים את פינת הצילום והופכים כל תמונה למזכרת.
            </p>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
