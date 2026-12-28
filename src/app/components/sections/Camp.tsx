"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Star } from "lucide-react";
import { motion } from "framer-motion";

import { useLanguage } from "@/context/LanguageContext";

const destinationImages = [
  "/images/camp-1.jfif",
  "/images/camp-2.jfif",
  "/images/camp-3.jfif",
];

const ratings = ["4.9", "4.8", "4.9"];

export default function Camp() {
  const { t } = useLanguage();

  return (
    <section id="camp" className="bg-white px-6 py-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="text-sm font-bold uppercase tracking-widest text-green-600">
            {t.camp.badge}
          </span>

          <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            {t.camp.title}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-500">
            {t.camp.description}
          </p>
        </motion.div>

        {/* Destination Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {t.camp.destinations.map((destination, index) => (
            <motion.article
              key={destination.name}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Image */}
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={destinationImages[index]}
                  alt={destination.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <span className="absolute left-5 top-5 rounded-full bg-white px-4 py-2 text-xs font-bold text-green-700 shadow-md">
                  {destination.category}
                </span>

                <div className="absolute bottom-5 right-5 flex items-center gap-1 rounded-full bg-white px-3 py-2 text-sm font-bold text-gray-900 shadow-md">
                  <Star size={15} className="fill-yellow-400 text-yellow-400" />
                  {ratings[index]}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="mb-4 flex items-center gap-2 text-sm text-gray-500">
                  <MapPin size={16} className="text-green-600" />
                  {destination.location}
                </div>

                <h3 className="text-xl font-bold text-gray-900">
                  {destination.name}
                </h3>

                <p className="mt-3 min-h-20 text-sm leading-7 text-gray-500">
                  {destination.description}
                </p>

                <Link
                  href="#guide"
                  className="mt-6 inline-flex items-center gap-2 font-bold text-green-600 transition-all hover:gap-4"
                >
                  {t.camp.discover}
                  <ArrowRight size={18} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
