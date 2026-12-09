"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { getWhatsAppUrl } from "@/config/site";
import {
  BalloonSvg,
  ConfettiClusterSvg,
  RibbonSwirlSvg,
  SparkleStarSvg,
  WhatsAppIcon,
} from "./Decorations";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const parallaxSlow = useTransform(scrollYProgress, [0, 1], [0, -45]);
  const parallaxFast = useTransform(scrollYProgress, [0, 1], [0, -80]);

  const whatsappHref = getWhatsAppUrl();

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28 bg-cream"
    >
      {/* Subtle organic color washes positioned with editorial restraint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-pink/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-28 w-72 h-72 sm:w-88 sm:h-88 rounded-full bg-yellow/25 blur-3xl"
      />

      {/* Floating decorative elements with staggered durations & subtle scroll parallax */}
      <motion.div
        style={{ y: parallaxFast }}
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-24 left-8 z-10"
      >
        <BalloonSvg
          fillColor="#F48AA8"
          className="w-16 h-28 animate-float-slow opacity-90"
        />
      </motion.div>

      <motion.div
        style={{ y: parallaxSlow }}
        aria-hidden="true"
        className="pointer-events-none hidden xl:block absolute top-44 left-24 z-10"
      >
        <BalloonSvg
          fillColor="#FFD76A"
          className="w-12 h-20 animate-float-medium opacity-85"
        />
      </motion.div>

      <motion.div
        style={{ y: parallaxSlow }}
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute bottom-16 right-8 z-10"
      >
        <BalloonSvg
          fillColor="#A9DCCB"
          className="w-14 h-24 animate-float-gentle opacity-85"
        />
      </motion.div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Right column in RTL: Expressive Typography & CTAs */}
          <div className="lg:col-span-6 text-right">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full bg-cream-deep border border-peach/45 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-charcoal/85 mb-5 sm:mb-6 max-w-full"
            >
              <SparkleStarSvg fillColor="#F48AA8" className="w-4 h-4 shrink-0" />
              <span>עיצוב אירועים, מתוקים ממותגים ובלונים בעבודת יד</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-display text-[2.2rem] sm:text-[3.35rem] lg:text-[3.85rem] xl:text-[4.25rem] leading-[1.12] tracking-tight text-charcoal"
            >
              הופכים כל אירוע לחוויה שאי אפשר לשכוח
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.18,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 text-lg sm:text-xl leading-relaxed text-charcoal-soft max-w-xl"
            >
              עיצוב אירועים, מתוקים בהתאמה אישית ופריטים מיוחדים שהופכים כל
              חגיגה לקצת יותר קסומה.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-charcoal text-cream px-7 py-4 text-base sm:text-lg font-medium shadow-[0_12px_28px_rgba(41,37,43,0.18)] transition-all duration-200 hover:bg-pink-deep hover:-translate-y-0.5 active:translate-y-0"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>בואו נעצב את החגיגה שלכם</span>
              </a>

              <a
                href="#portfolio"
                className="inline-flex items-center justify-center rounded-full bg-cream border-2 border-charcoal/20 text-charcoal px-7 py-3.5 text-base sm:text-lg font-medium transition-all duration-200 hover:border-pink hover:bg-pink/12 hover:-translate-y-0.5"
              >
                לגלריית העבודות
              </a>
            </motion.div>

            {/* Playful studio ribbon accent under CTAs */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-8 flex items-center gap-4"
            >
              <RibbonSwirlSvg
                strokeColor="#FFB38A"
                className="w-24 h-12 opacity-90"
              />
              <p className="text-sm text-charcoal-soft/90 leading-snug max-w-xs">
                מימי הולדת אינטימיים בבית ועד בריתות, חאלאקה ושולחנות מתוקים
                בהדפסה אישית.
              </p>
            </motion.div>
          </div>

          {/* Left column in RTL: Asymmetric Layered Editorial Photo Collage */}
          <div className="lg:col-span-6 relative">
            {/* Desktop & Tablet Composition */}
            <div className="relative mx-auto max-w-[460px] sm:max-w-[540px] lg:max-w-none h-[360px] sm:h-[520px] lg:h-[590px]">
              {/* Soft lavender organic backdrop shape */}
              <div
                aria-hidden="true"
                className="absolute top-6 right-8 w-[72%] h-[78%] frame-arch bg-lavender/28 -rotate-3"
              />

              {/* Main Tall Arched Photo */}
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  duration: 0.75,
                  delay: 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute top-0 right-2 sm:right-6 w-[66%] sm:w-[62%] h-[78%] frame-arch overflow-hidden border-[5px] border-cream shadow-[0_24px_54px_rgba(41,37,43,0.14)] z-10"
              >
                <Image
                  src="/assets/עמדת_בלונים_מעוצבת_יומולדת_ילדה_3.jpeg"
                  alt="עמדת יום הולדת מעוצבת לילדה עם בלון פרפר, סוס נדנדה ופפיונים ורודים"
                  fill
                  priority
                  sizes="(max-width: 768px) 65vw, 34vw"
                  className="object-cover"
                />
              </motion.div>

              {/* Secondary Overlapping Landscape Reception Photo */}
              <motion.div
                initial={{ opacity: 0, x: -24, y: 24 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{
                  duration: 0.75,
                  delay: 0.28,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute bottom-2 left-0 sm:left-2 w-[62%] sm:w-[58%] aspect-[4/3] rounded-[28px] overflow-hidden border-[5px] border-cream shadow-[0_20px_48px_rgba(41,37,43,0.16)] -rotate-2 z-20"
              >
                <Image
                  src="/assets/עמדת_קבלת_פנים_ברית_1.jpeg"
                  alt="עמדת קבלת פנים מעוצבת לברית עם קשת בלונים בגווני שמנת וזהב"
                  fill
                  priority
                  sizes="(max-width: 768px) 60vw, 30vw"
                  className="object-cover"
                />
              </motion.div>

              {/* Floating Detail Sticker Photo (Floral Bubble Balloon) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85, rotate: 6 }}
                animate={{ opacity: 1, scale: 1, rotate: 4 }}
                transition={{
                  duration: 0.65,
                  delay: 0.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute top-6 left-1 sm:left-4 w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden border-[5px] border-cream shadow-[0_14px_34px_rgba(41,37,43,0.15)] z-30 bg-cream-deep"
              >
                <Image
                  src="/assets/עיצוב_בלונים_2.jpeg"
                  alt="בלון שקוף מעוצב עם פרחים וסרטי סאטן ורודים"
                  fill
                  sizes="150px"
                  className="object-cover"
                />
              </motion.div>

              {/* Decorative Stars & Confetti around collage */}
              <SparkleStarSvg
                fillColor="#FFD76A"
                className="pointer-events-none absolute -top-3 right-[58%] w-9 h-9 animate-twinkle z-30"
              />
              <SparkleStarSvg
                fillColor="#A9DCCB"
                className="pointer-events-none absolute bottom-16 right-0 w-7 h-7 animate-twinkle z-30"
              />
              <ConfettiClusterSvg className="pointer-events-none hidden sm:block absolute -bottom-8 left-[44%] w-28 h-20 animate-float-gentle z-30" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
