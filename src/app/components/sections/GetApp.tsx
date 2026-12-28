"use client";

import Image from "next/image";
import Link from "next/link";
import { Apple, Smartphone, ArrowRight } from "lucide-react";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export default function GetApp() {
  const { t } = useLanguage();

  return (
    <section
      id="pricing"
      className="overflow-hidden px-6 py-20 sm:px-10 lg:px-16"
    >
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 overflow-hidden rounded-[2.5rem] bg-green-600 px-8 py-16 text-white sm:px-12 lg:grid-cols-2 lg:px-20">
        {/* Background Decoration */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full border-[40px] border-white/10" />

        <div className="pointer-events-none absolute -bottom-32 left-1/3 h-80 w-80 rounded-full border-[40px] border-white/10" />

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative z-10"
        >
          <span className="inline-block rounded-full bg-white/15 px-4 py-2 text-sm font-semibold">
            {t.app.badge}
          </span>

          <h2 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            {t.app.title}
          </h2>

          <p className="mt-6 max-w-xl leading-8 text-green-50">
            {t.app.description}
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="#contact"
              className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-4 font-bold text-green-700 transition-all hover:-translate-y-1 hover:bg-green-50"
            >
              <Apple size={21} />
              {t.app.download}
              <ArrowRight size={17} />
            </Link>

            <Link
              href="#guide"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-4 font-semibold text-white transition-colors hover:bg-white/10"
            >
              {t.app.learn}
            </Link>
          </div>

          <p className="mt-6 text-sm text-green-100">{t.app.available}</p>
        </motion.div>

        {/* App Image */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-10 mx-auto w-full max-w-sm"
        >
          <div className="relative mx-auto aspect-[3/4] max-h-[500px] overflow-hidden rounded-[2rem] border-8 border-white/20 bg-white/10 shadow-2xl">
            <Image
              src="/images/app-screen.jpg"
              alt="HiLink mobile application"
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover"
            />
          </div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -bottom-5 -left-5 rounded-2xl bg-white p-5 text-gray-900 shadow-xl sm:-left-10"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-600">
                <Smartphone size={23} />
              </div>

              <div>
                <h3 className="font-bold">{t.app.appName}</h3>

                <p className="mt-1 text-xs text-gray-500">
                  {t.app.appDescription}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
