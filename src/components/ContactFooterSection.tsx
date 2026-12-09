"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import {
  BalloonSvg,
  ConfettiClusterSvg,
  SparkleStarSvg,
  WhatsAppIcon,
} from "./Decorations";

export function ContactFooterSection() {
  const whatsappHref = getWhatsAppUrl(
    "היי! יש לנו סיבה לחגוג ונשמח לתכנן איתכם אירוע מיוחד 🎉"
  );

  return (
    <div id="contact" className="relative bg-charcoal text-cream overflow-hidden">
      {/* Celebratory floating accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute top-14 right-10 opacity-90"
      >
        <BalloonSvg
          fillColor="#F48AA8"
          stringColor="#FFF9F2"
          className="w-16 h-28 animate-float-slow"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute top-24 left-12 opacity-90"
      >
        <BalloonSvg
          fillColor="#FFD76A"
          stringColor="#FFF9F2"
          className="w-14 h-24 animate-float-medium"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute bottom-36 left-28 opacity-85"
      >
        <BalloonSvg
          fillColor="#A9DCCB"
          stringColor="#FFF9F2"
          className="w-11 h-20 animate-float-gentle"
        />
      </div>

      {/* Closing CTA Band */}
      <section className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center justify-center gap-3 mb-6">
            <SparkleStarSvg
              fillColor="#FFD76A"
              className="w-6 h-6 animate-twinkle"
            />
            <span className="text-sm sm:text-base font-medium text-peach">
              בואו נהפוך את הרעיון שלכם למציאות
            </span>
            <SparkleStarSvg
              fillColor="#F48AA8"
              className="w-6 h-6 animate-twinkle"
            />
          </div>

          <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.14] text-cream">
            יש לכם סיבה לחגוג? בואו נעשה את זה מיוחד!
          </h2>

          <p className="mt-5 text-base sm:text-xl text-cream/80 leading-relaxed max-w-2xl mx-auto">
            ספרו לנו איזה אירוע מתקרב, מה הכיוון או אפילו רק את התאריך —
            ואנחנו נדאג להפוך אותו לחגיגה צבעונית, אישית ומרגשת.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-pink text-charcoal px-8 py-4 text-lg font-bold shadow-[0_14px_34px_rgba(244,138,168,0.32)] transition-all duration-200 hover:bg-yellow hover:-translate-y-0.5 active:translate-y-0"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>שלחו לנו הודעה בוואטסאפ</span>
            </a>
          </div>

          <div className="mt-8 flex justify-center">
            <ConfettiClusterSvg className="w-32 h-20 opacity-85" />
          </div>
        </motion.div>
      </section>

      {/* Clean Minimal Footer */}
      <footer className="relative z-10 border-t border-cream/12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-sm text-cream/70">
          <a
            href="#top"
            aria-label={siteConfig.brandName}
            className="inline-flex items-center rounded-2xl bg-cream px-3.5 py-1.5 shadow-sm transition-transform hover:scale-[1.02]"
          >
            <Image
              src="/logo.png"
              alt={siteConfig.brandName}
              width={1536}
              height={1024}
              className="h-10 w-auto object-contain"
            />
          </a>

          <nav
            aria-label="ניווט תחתון"
            className="flex flex-wrap items-center justify-center gap-6"
          >
            {siteConfig.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-cream"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <p className="text-xs text-cream/55">
            © {new Date().getFullYear()} {siteConfig.brandName}
          </p>
        </div>
      </footer>
    </div>
  );
}
