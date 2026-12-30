"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, MapPin, Play } from "lucide-react";
import { motion } from "framer-motion";

import { useLanguage } from "@/context/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#f8fafc] px-6 pb-16 pt-32 sm:px-10 lg:px-16"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
            <MapPin size={16} />
            {t.hero.badge}
          </div>

          <h1 className="max-w-2xl text-5xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-6xl xl:text-7xl">
            {t.hero.title}
            <span className="text-green-600">.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
            {t.hero.description}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="#camp"
              className="inline-flex items-center gap-3 rounded-full bg-green-600 px-7 py-4 font-semibold text-white shadow-lg shadow-green-600/20 transition-all hover:-translate-y-1 hover:bg-green-700"
            >
              {t.hero.explore}
              <ArrowDown size={19} />
            </Link>

            <Link
              href="#guide"
              className="inline-flex items-center gap-3 rounded-full border border-gray-200 bg-white px-7 py-4 font-semibold text-gray-800 transition-all hover:border-green-600 hover:text-green-600"
            >
              <Play size={17} />
              {t.hero.watch}
            </Link>
          </div>

          {/* Statistics */}
          <div className="mt-14 grid max-w-xl grid-cols-3 gap-5 border-t border-gray-200 pt-8">
            <div>
              <h3 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
                50+
              </h3>
              <p className="mt-2 text-xs leading-5 text-gray-500 sm:text-sm">
                {t.hero.destinations}
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
                10K+
              </h3>
              <p className="mt-2 text-xs leading-5 text-gray-500 sm:text-sm">
                {t.hero.travelers}
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
                4.9/5
              </h3>
              <p className="mt-2 text-xs leading-5 text-gray-500 sm:text-sm">
                {t.hero.rating}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative mx-auto w-full max-w-xl"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-2xl">
            <Image
              src="/images/mountain.png"
              alt="Beautiful mountain landscape"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>

          {/* Floating Card */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -bottom-7 -left-5 max-w-[250px] rounded-2xl bg-white p-5 shadow-xl sm:-left-12"
          >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-green-600">
              <MapPin size={21} />
            </div>

            <h3 className="font-bold text-gray-900">{t.hero.floatingTitle}</h3>

            <p className="mt-2 text-sm text-gray-500">
              {t.hero.floatingDescription}
            </p>
          </motion.div>
        </motion.div>
      </div>

      <div className="mx-auto mt-20 flex max-w-7xl items-center justify-center gap-3 text-sm font-medium text-gray-500">
        <ArrowDown size={17} className="animate-bounce text-green-600" />
        {t.hero.scroll}
      </div>
    </section>
  );
}
