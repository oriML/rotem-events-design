"use client";

import Image from "next/image";
import { motion } from "motion/react";
import {
  ConfettiClusterSvg,
  RibbonSwirlSvg,
  ScallopDivider,
  SparkleStarSvg,
} from "./Decorations";

const pillars = [
  {
    title: "יחס אישי וליווי צמוד",
    text: "מקשיבים לחלום, לצבעים ולסגנון שלכם ובונים יחד חגיגה שמרגישה ממש שלכם.",
    dotColor: "bg-pink",
  },
  {
    title: "יצירה בהתאמה אישית",
    text: "מהדפסים אכילים על נשיקות וקאפקייקס ועד סרטי סאטן וגווני בלונים — שום דבר לא משוכפל.",
    dotColor: "bg-yellow",
  },
  {
    title: "הקפדה על הפרטים הקטנים",
    text: "הזווית של הפפיון, גובה המעמד ושילוב הטקסטורות — הפרטים הקטנים הם מה שיוצר את הוואו.",
    dotColor: "bg-mint",
  },
  {
    title: "דמיון שהופך למציאות",
    text: "משלבים יצירתיות משוחררת עם תכנון מדויק והקמה מסודרת, כדי שתוכלו פשוט ליהנות מהאירוע.",
    dotColor: "bg-lavender",
  },
];

export function PersonalTouchSection() {
  return (
    <section id="personal-touch" className="relative bg-cream">
      <ScallopDivider fill="#F6EDE2" />

      <div className="relative bg-cream-deep pt-16 sm:pt-24 overflow-hidden">
        {/* Soft studio pastel wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 left-10 w-80 h-80 rounded-full bg-pink/16 blur-3xl"
        />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 pb-16 sm:pb-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Editorial Visual Composition (Right in RTL) */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 relative mx-auto w-full max-w-md lg:max-w-none"
            >
              <div className="relative h-[430px] sm:h-[500px]">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-6 top-6 bottom-6 rounded-[40px] bg-peach/30 rotate-2"
                />

                {/* Main Portrait Photo */}
                <div className="absolute top-0 right-0 w-[74%] h-[82%] frame-arch overflow-hidden border-[5px] border-cream shadow-[0_20px_46px_rgba(41,37,43,0.13)] z-10">
                  <Image
                    src="/assets/עמדה_מעוצבת_יומולדת_שנה.jpeg"
                    alt="עמדת יום הולדת שנה מעוצבת בפפיונים ורודים ובלון ספרה 1"
                    fill
                    sizes="(max-width: 1024px) 75vw, 32vw"
                    className="object-cover"
                  />
                </div>

                {/* Overlapping Custom Cupcakes Detail Photo */}
                <div className="absolute bottom-0 left-0 w-[56%] aspect-[4/4.3] rounded-[28px] overflow-hidden border-[5px] border-cream shadow-[0_18px_40px_rgba(41,37,43,0.15)] -rotate-3 z-20">
                  <Image
                    src="/assets/קינוחים_מעוצבים_1.jpeg"
                    alt="קאפקייקס מעוצבים עם הדפסי פפיונים ורודים ואות אישית"
                    fill
                    sizes="(max-width: 1024px) 52vw, 22vw"
                    className="object-cover"
                  />
                </div>

                <SparkleStarSvg
                  fillColor="#FFD76A"
                  className="pointer-events-none absolute top-4 left-6 w-9 h-9 animate-twinkle z-30"
                />
                <ConfettiClusterSvg className="pointer-events-none absolute -bottom-6 right-4 w-24 h-16 animate-float-gentle z-30" />
              </div>
            </motion.div>

            {/* Editorial Copy & Pillars (Left in RTL) */}
            <div className="lg:col-span-7 text-right">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <RibbonSwirlSvg
                  strokeColor="#B8A6E8"
                  className="w-24 h-12 mb-4"
                />
                <h2 className="font-display text-3xl sm:text-5xl leading-[1.15] text-charcoal">
                  כי לכל חגיגה מגיע להיות מיוחדת.
                </h2>
                <p className="mt-5 text-base sm:text-lg text-charcoal-soft leading-relaxed max-w-2xl">
                  מאחורי כל קשת בלונים, שולחן מתוקים ונשיקת מרנג ממותגת יש
                  מחשבה, יד עדינה והמון אהבה לרגעים שמרגשים אנשים. אנחנו לא
                  עובדים לפי תבנית — אנחנו מעצבים במיוחד לסיפור שלכם.
                </p>
              </motion.div>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7 border-t border-charcoal/10 pt-8">
                {pillars.map((pillar, index) => (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex items-start gap-3.5"
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-2 w-3.5 h-3.5 rounded-full shrink-0 ${pillar.dotColor}`}
                    />
                    <div>
                      <h3 className="font-display text-xl text-charcoal">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm sm:text-base text-charcoal-soft leading-relaxed">
                        {pillar.text}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <ScallopDivider fill="#29252B" className="relative z-10" />
      </div>
    </section>
  );
}
