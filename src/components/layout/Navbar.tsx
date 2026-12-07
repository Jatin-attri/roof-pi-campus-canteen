"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, QrCode, ShoppingBag, X } from "lucide-react";
import { InstagramIcon } from "@/components/shared/SocialIcons";
import { siteConfig } from "@/data/site-config";
import { useCart } from "@/hooks/use-cart";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const pathname = usePathname();
  const { itemCount, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#27312F]/10 bg-[#F7F0E4]/95 backdrop-blur-md no-print">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 group"
          aria-label="Roof Pi Home"
        >
          <div className="relative h-10 w-10 overflow-hidden rounded-2xl border border-[#27312F]/10 bg-[#F1E5D3] shadow-sm transition-transform group-hover:scale-105">
            <Image
              src="/logo/roof-pi-logo.jpg"
              alt="Roof Pi official logo"
              fill
              sizes="40px"
              priority
              className="object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-extrabold tracking-tight text-[#27312F] leading-none">
              {siteConfig.name}
            </span>
            <span className="text-[11px] font-medium text-[#77746E] mt-0.5">
              CRSU Campus Canteen
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-[#27312F] text-[#FFFFFF]"
                    : "text-[#27312F] hover:bg-[#F1E5D3]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-[#27312F] transition hover:bg-[#F1E5D3]"
          >
            <InstagramIcon className="h-4 w-4 text-[#EBA18D]" />
            <span>Instagram</span>
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={openCart}
            aria-label={`Open order tray with ${itemCount} items`}
            className="relative flex h-11 items-center gap-2 rounded-full border border-[#27312F]/12 bg-[#FFFFFF] px-3.5 text-sm font-bold text-[#27312F] shadow-sm transition hover:border-[#27312F]/30 hover:bg-[#F1E5D3]/60"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Tray</span>
            <AnimatePresence mode="popLayout">
              <motion.span
                key={itemCount}
                initial={{ scale: 0.75, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.75, opacity: 0 }}
                transition={{ duration: 0.18 }}
                className={`flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-xs font-extrabold ${
                  itemCount > 0
                    ? "bg-[#F4D36C] text-[#27312F]"
                    : "bg-[#F1E5D3] text-[#77746E]"
                }`}
              >
                {itemCount}
              </motion.span>
            </AnimatePresence>
          </button>

          <Link
            href="/menu"
            className="hidden sm:inline-flex h-11 items-center justify-center rounded-full bg-[#27312F] px-5 text-sm font-bold text-[#FFFFFF] shadow-sm transition hover:bg-[#27312F]/90 active:scale-[0.98]"
          >
            Order Now
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#27312F]/12 bg-[#FFFFFF] text-[#27312F] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-[#27312F]/10 bg-[#FFFFFF] md:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {navLinks.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-2xl px-4 py-3 text-base font-semibold transition ${
                      active
                        ? "bg-[#27312F] text-[#FFFFFF]"
                        : "text-[#27312F] hover:bg-[#F7F0E4]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/qr"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-2xl px-4 py-3 text-base font-semibold text-[#27312F] hover:bg-[#F7F0E4]"
              >
                <QrCode className="h-4 w-4 text-[#77746E]" />
                Table QR Codes
              </Link>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-2xl px-4 py-3 text-base font-semibold text-[#27312F] hover:bg-[#F7F0E4]"
              >
                <InstagramIcon className="h-4 w-4 text-[#EBA18D]" />
                Instagram ({siteConfig.instagramHandle})
              </a>
              <div className="pt-2">
                <Link
                  href="/menu"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-12 w-full items-center justify-center rounded-full bg-[#27312F] text-base font-bold text-[#FFFFFF]"
                >
                  Order Now
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
