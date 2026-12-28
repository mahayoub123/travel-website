"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export default function Guide() {
  const { t } = useLanguage();

  return (
    <section
      id="guide"
      className="overflow-hidden bg-white px-6 py-24 sm:px-10 lg:px-16"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        {/* Images */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto w-full max-w-xl"
        >
          <div className="relative h-[480px] overflow-hidden rounded-[2.5rem]">
            <Image
              src="/images/guide.jfif"
              alt="Beautiful outdoor adventure"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="absolute -bottom-10 -right-5 h-64 w-48 overflow-hidden rounded-3xl border-8 border-white shadow-xl sm:-right-10">
            <Image
              src="/images/guide-1.jfif"
              alt="Nature exploration"
              fill
              sizes="200px"
              className="object-cover"
            />
          </div>

          {/* Floating Card */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -left-5 top-10 max-w-[220px] rounded-2xl bg-white p-5 shadow-xl sm:-left-10"
          >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-green-600">
              <MapPin size={21} />
            </div>

            <h3 className="font-bold text-gray-900">{t.guide.floatingTitle}</h3>

            <p className="mt-2 text-sm text-gray-500">
              {t.guide.floatingDescription}
            </p>
          </motion.div>

          <div className="absolute -bottom-5 left-5 rounded-2xl bg-green-600 px-5 py-4 text-white shadow-xl sm:left-10">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={20} />
              <span className="text-sm font-bold">{t.guide.spirit}</span>
            </div>
          </div>
        </motion.div>

        {/* Guide Content */}
        <motion.div
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="pt-6 lg:pt-0"
        >
          <span className="text-sm font-bold uppercase tracking-widest text-green-600">
            {t.guide.badge}
          </span>

          <h2 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl">
            {t.guide.title}
          </h2>

          <p className="mt-6 leading-8 text-gray-500">{t.guide.description}</p>

          {/* Steps */}
          <div className="mt-9 space-y-7">
            {t.guide.steps.map((step, index) => (
              <div key={step.title} className="flex gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-green-100 font-extrabold text-green-700">
                  0{index + 1}
                </div>

                <div>
                  <h3 className="font-bold text-gray-900">{step.title}</h3>

                  <p className="mt-2 text-sm leading-7 text-gray-500">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <Link
            href="#camp"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-green-600 px-7 py-4 font-semibold text-white shadow-lg shadow-green-600/20 transition-all hover:-translate-y-1 hover:bg-green-700"
          >
            {t.guide.button}
            <ArrowRight size={19} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
