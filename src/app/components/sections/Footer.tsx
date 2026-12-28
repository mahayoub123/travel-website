"use client";

import Link from "next/link";
import {
  Compass,
  Globe,
  Users,
  MessageCircle,
  MapPin,
  Mail,
  Phone,
  ArrowUpRight,
} from "lucide-react";

import { useLanguage } from "@/context/LanguageContext";

const footerLinks = [
  { key: "home", href: "#home" },
  { key: "destinations", href: "#camp" },
  { key: "features", href: "#features" },
  { key: "guide", href: "#guide" },
] as const;

const socialLinks = [
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: Users,
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: Globe,
  },
  {
    label: "Twitter",
    href: "https://twitter.com",
    icon: MessageCircle,
  },
];

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer
      id="contact"
      className="bg-gray-950 px-6 pb-8 pt-20 text-white sm:px-10 lg:px-16"
    >
      <div className="mx-auto grid max-w-7xl gap-12 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <Link href="#home" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-600">
              <Compass size={23} />
            </div>

            <span className="text-2xl font-extrabold tracking-tight">
              hilink<span className="text-orange-500">.</span>
            </span>
          </Link>

          <p className="mt-6 max-w-xs leading-8 text-gray-400">
            {t.footer.description}
          </p>

          {/* Social Links */}
          <div className="mt-7 flex gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="rounded-full bg-white/10 p-3 text-gray-300 transition-colors hover:bg-green-600 hover:text-white"
                >
                  <Icon size={19} />
                </a>
              );
            })}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-7 text-lg font-bold">{t.footer.quickLinks}</h3>

          <ul className="space-y-5">
            {footerLinks.map((link) => (
              <li key={link.key}>
                <Link
                  href={link.href}
                  className="text-gray-400 transition-colors hover:text-green-400"
                >
                  {t.nav[link.key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Explore */}
        <div>
          <h3 className="mb-7 text-lg font-bold">{t.footer.explore}</h3>

          <ul className="space-y-5 text-gray-400">
            <li>{t.footer.mountain}</li>
            <li>{t.footer.camping}</li>
            <li>{t.footer.trails}</li>
            <li>{t.footer.experiences}</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-7 text-lg font-bold">{t.footer.contact}</h3>

          <ul className="space-y-6 text-gray-400">
            <li className="flex items-start gap-3">
              <MapPin size={19} className="mt-1 shrink-0 text-green-500" />
              <span>{t.footer.location}</span>
            </li>

            <li className="flex items-center gap-3">
              <Mail size={19} className="shrink-0 text-green-500" />
              <a
                href="mailto:hello@example.com"
                className="transition-colors hover:text-green-400"
              >
                hello@example.com
              </a>
            </li>

            <li className="flex items-center gap-3">
              <Phone size={19} className="shrink-0 text-green-500" />
              <a
                href="tel:+10000000000"
                className="transition-colors hover:text-green-400"
              >
                +1 000 000 0000
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="mx-auto mt-16 flex max-w-7xl flex-col items-center justify-between gap-5 border-t border-white/10 pt-8 text-center sm:flex-row sm:text-left">
        <p className="text-sm text-gray-500">
          © 2026 HiLink. {t.footer.rights}
        </p>

        <Link
          href="#home"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-400 transition-colors hover:text-green-400"
        >
          {t.footer.backToTop}
          <ArrowUpRight size={17} />
        </Link>
      </div>
    </footer>
  );
}
