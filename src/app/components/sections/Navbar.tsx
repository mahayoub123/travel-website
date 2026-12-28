"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "How Hilink Work?", href: "#guide" },
  { label: "Services", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact Us", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 z-50 w-full">
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6 lg:px-16 xl:px-20">
        <Link
          href="#home"
          className="text-3xl font-extrabold tracking-tight text-green-600"
        >
          hilink<span className="text-orange-500">.</span>
        </Link>

        <div className="hidden items-center gap-10 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-semibold text-gray-700 transition-colors hover:text-green-600"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <Link
          href="#contact"
          className="hidden rounded-full bg-green-600 px-7 py-3 text-sm font-semibold text-white transition-all hover:bg-green-700 lg:block"
        >
          Download App
        </Link>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="rounded-lg p-2 text-gray-800 transition-colors hover:bg-gray-100 lg:hidden"
        >
          {isOpen ? <X size={27} /> : <Menu size={27} />}
        </button>
      </nav>

      {isOpen && (
        <div className="mx-6 rounded-2xl bg-white p-6 shadow-xl lg:hidden">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="font-semibold text-gray-700 transition-colors hover:text-green-600"
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="rounded-full bg-green-600 px-6 py-3 text-center font-semibold text-white"
            >
              Download App
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
