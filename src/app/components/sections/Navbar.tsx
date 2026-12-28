"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Compass, Languages } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { useLanguage } from "@/context/LanguageContext";

const navLinks = [
  { key: "home", href: "#home" },
  { key: "destinations", href: "#camp" },
  { key: "features", href: "#features" },
  { key: "guide", href: "#guide" },
  { key: "contact", href: "#contact" },
] as const;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const { language, toggleLanguage, t } = useLanguage();

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur-md">
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6 lg:px-16 xl:px-20">
        {/* Logo */}
        <Link href="#home" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-600 text-white">
            <Compass size={24} />
          </div>

          <span className="text-2xl font-extrabold tracking-tight text-gray-900">
            hilink<span className="text-orange-500">.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              className="text-sm font-semibold text-gray-700 transition-colors hover:text-green-600"
            >
              {t.nav[link.key]}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-4 lg:flex">
          {/* Language Toggle */}
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={
              language === "en" ? "Switch to German" : "Auf Englisch wechseln"
            }
            className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2.5 text-sm font-bold text-gray-700 transition-all hover:border-green-600 hover:text-green-600"
          >
            <Languages size={17} />
            {language === "en" ? "DE" : "EN"}
          </button>

          {/* Download Button */}
          <Link
            href="#pricing"
            className="rounded-full bg-green-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-green-600/20 transition-all hover:-translate-y-0.5 hover:bg-green-700"
          >
            {t.nav.download}
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={
              language === "en" ? "Switch to German" : "Auf Englisch wechseln"
            }
            className="flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3 py-2 text-sm font-bold text-gray-700 transition-colors hover:border-green-600 hover:text-green-600"
          >
            <Languages size={17} />
            {language === "en" ? "DE" : "EN"}
          </button>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="rounded-xl p-2 text-gray-800 transition-colors hover:bg-gray-100"
          >
            {isOpen ? <X size={27} /> : <Menu size={27} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="mx-5 overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 shadow-xl lg:hidden"
          >
            <div className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <Link
                  key={link.key}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="font-semibold text-gray-700 transition-colors hover:text-green-600"
                >
                  {t.nav[link.key]}
                </Link>
              ))}

              <Link
                href="#pricing"
                onClick={() => setIsOpen(false)}
                className="rounded-full bg-green-600 px-6 py-3 text-center font-semibold text-white transition-colors hover:bg-green-700"
              >
                {t.nav.download}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
