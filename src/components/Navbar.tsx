"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { WhatsAppIcon } from "./Decorations";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const whatsappHref = getWhatsAppUrl();

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-cream/92 backdrop-blur-md shadow-[0_8px_30px_rgba(41,37,43,0.06)] py-3 border-b border-charcoal/8"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 group focus-visible:rounded-xl"
        >
          <span
            className="relative flex items-center justify-center w-9 h-9 rounded-full bg-pink/25 border border-pink/40 transition-transform duration-300 group-hover:scale-105"
            aria-hidden="true"
          >
            <span className="w-3.5 h-4 rounded-full bg-pink -translate-x-0.5 -translate-y-0.5 rotate-6" />
            <span className="w-3 h-3.5 rounded-full bg-yellow translate-x-1 translate-y-0.5 -rotate-12 -mr-1.5" />
          </span>
          <span className="font-display text-lg sm:text-2xl tracking-tight text-charcoal whitespace-nowrap">
            {siteConfig.brandName}
          </span>
        </a>

        <nav
          aria-label="ניווט ראשי"
          className="hidden lg:flex items-center gap-8 text-[15px] font-medium text-charcoal/85 whitespace-nowrap"
        >
          {siteConfig.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 transition-colors hover:text-charcoal after:content-[''] after:absolute after:bottom-0 after:right-0 after:h-[2.5px] after:w-0 after:rounded-full after:bg-pink after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-charcoal text-cream px-5 py-2.5 text-sm font-medium whitespace-nowrap transition-all duration-200 hover:bg-pink-deep hover:-translate-y-0.5 shadow-[0_6px_18px_rgba(41,37,43,0.14)]"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>דברו איתנו בוואטסאפ</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "סגור תפריט" : "פתח תפריט"}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-cream-deep/90 text-charcoal border border-charcoal/10 transition-colors hover:bg-pink/20"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="lg:hidden absolute top-full inset-x-0 bg-cream border-b border-charcoal/10 shadow-[0_18px_40px_rgba(41,37,43,0.1)]"
          >
            <nav
              aria-label="ניווט מובייל"
              className="px-6 py-6 flex flex-col gap-4"
            >
              {siteConfig.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-display text-xl text-charcoal py-1.5 border-b border-charcoal/8 hover:text-pink-deep transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2.5 rounded-full bg-charcoal text-cream px-6 py-3.5 text-base font-medium hover:bg-pink-deep transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>שלחו לנו הודעה בוואטסאפ</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
