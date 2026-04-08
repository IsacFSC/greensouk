"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import WhatsAppStoreButton from "@/components/WhatsAppStoreButton";
import Image from "next/image";

const navLinks = [
  { href: "/", label: "Início" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/sobre", label: "Sobre" },
  { href: "/contato", label: "Contato" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <nav
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-black/55 shadow-lg backdrop-blur-md"
            : "bg-teal-950 shadow-none backdrop-blur-none"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between md:h-22">
            {/* Logo */}
            <Link
              href="/"
              className="group col block items-center justify-center gap-2.5"
            >
              <Image
                src="/brand/logo-greensouk.jpg"
                alt="Grãos, castanhas e vitaminas naturais"
                width={50}
                height={50}
                className="mx-auto rounded-full object-cover"
              />
              {/* <span className="font-quicksand text-brand-accent group-hover:text-brand-secondary text-3xl font-bold transition-colors">               Green
                <span className="text-3xl text-teal-100 group-hover:text-teal-300">
                  Souk
                </span>
              </span> */}
              <span className="bg-brand-light text-brand-primary hidden items-center rounded-full px-2 py-0.5 text-xs font-medium sm:inline-flex">
                Mercado Natural
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden items-center gap-8 lg:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group relative text-[15px] font-medium transition-colors ${
                    pathname === link.href
                      ? "text-emerald-300"
                      : "text-gray-300 hover:text-emerald-300"
                  }`}
                >
                  {link.label}
                  <span
                    className={`bg-brand-accent absolute -bottom-1 left-0 h-0.5 transition-all duration-300 ${
                      pathname === link.href
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden items-center gap-3 lg:flex">
              <WhatsAppStoreButton
                label="Fale no WhatsApp"
                className="px-4 py-2 text-sm"
                placement="down"
                align="right"
              />
            </div>

            {/* Nome da loja principal*/}
            <div className="mx-auto flex items-baseline justify-center lg:hidden">
              <span className="font-national-park justify-baseline text-[16px] font-bold text-white">
                G
              </span>
              <span className="font-baloo2 justify-baseline text-[22px] font-semibold text-white">
                r
              </span>
              <span className="font-national-park justify-baseline text-[20px] font-semibold text-white">
                ee
              </span>
              <span className="font-baloo2 justify-baseline text-[22px] font-semibold text-white">
                n
              </span>
              <span className="text-md font-quicksand font-semibold text-green-200">
                SOUK
              </span>
            </div>
            {/* Mobile Toggle */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              aria-label="Menu"
              className="hover:text-brand-primary hover:bg-brand-light rounded-lg p-2 text-gray-50 transition-colors lg:hidden"
            >
              {isMobileOpen ? (
                <svg
                  className="h-8 w-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="h-8 w-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`overflow-hidden border-t border-gray-100 bg-emerald-700 transition-all duration-300 lg:hidden ${
            isMobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="space-y-1 px-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? "bg-emerald-800 text-green-200"
                    : "text-white hover:text-emerald-300"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2">
              <WhatsAppStoreButton
                label="Fale no WhatsApp"
                className="w-full justify-center py-3 text-sm"
                placement="up"
                align="center"
              />
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
