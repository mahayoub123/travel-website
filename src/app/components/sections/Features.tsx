"use client";

import { Compass, Map, Mountain, ShieldCheck } from "lucide-react";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const featureIcons = [Compass, Map, Mountain, ShieldCheck];

export default function Features() {
  const { t } = useLanguage();

  return (
    <section
      id="features"
      className="bg-[#f8fafc] px-6 py-24 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="text-sm font-bold uppercase tracking-widest text-green-600">
            {t.features.badge}
          </span>

          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            {t.features.title}
          </h2>

          <p className="mt-5 leading-8 text-gray-500">
            {t.features.description}
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.features.items.map((feature, index) => {
            const Icon = featureIcons[index];

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
                className="group rounded-3xl border border-gray-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-8 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-600 transition-colors group-hover:bg-green-600 group-hover:text-white">
                    <Icon size={27} />
                  </div>

                  <span className="text-sm font-bold text-gray-300">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-gray-900">
                  {feature.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-500">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
