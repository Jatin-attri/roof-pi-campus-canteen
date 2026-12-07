import Image from "next/image";
import Link from "next/link";
import { MapPin, QrCode, UtensilsCrossed } from "lucide-react";
import { InstagramIcon } from "@/components/shared/SocialIcons";
import { siteConfig } from "@/data/site-config";

export function Footer() {
  return (
    <footer className="border-t border-[#27312F]/10 bg-[#F1E5D3] text-[#27312F] no-print">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 overflow-hidden rounded-2xl border border-[#27312F]/10 bg-[#FFFFFF] shadow-sm">
                <Image
                  src="/logo/roof-pi-logo.jpg"
                  alt="Roof Pi logo"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <h2 className="text-xl font-extrabold tracking-tight">
                  {siteConfig.name}
                </h2>
                <p className="text-sm font-semibold text-[#77746E]">
                  {siteConfig.tagline}
                </p>
              </div>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#77746E]">
              {siteConfig.legalName} — fast, queue-free QR &amp; WhatsApp ordering built for students and staff. Select your food, generate your token, send on WhatsApp, and pay at the counter via cash or UPI.
            </p>
            <div className="flex items-start gap-2 text-sm font-medium text-[#27312F]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EBA18D]" />
              <span>{siteConfig.location}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#27312F]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#77746E]">
              <li>
                <Link href="/" className="hover:text-[#27312F] transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-[#27312F] transition">
                  Digital Menu
                </Link>
              </li>
              <li>
                <Link href="/order" className="hover:text-[#27312F] transition">
                  QR Ordering Entry
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="hover:text-[#27312F] transition">
                  Checkout
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#27312F] transition">
                  About &amp; Staff Workflow
                </Link>
              </li>
            </ul>
          </div>

          {/* Canteen & Social */}
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#27312F]">
              Canteen Tools
            </h3>
            <ul className="mt-4 space-y-3 text-sm font-medium text-[#77746E]">
              <li>
                <Link
                  href="/qr"
                  className="inline-flex items-center gap-2 text-[#27312F] hover:underline"
                >
                  <QrCode className="h-4 w-4 text-[#77746E]" />
                  Table QR Generator
                </Link>
              </li>
              <li>
                <Link
                  href="/menu"
                  className="inline-flex items-center gap-2 text-[#27312F] hover:underline"
                >
                  <UtensilsCrossed className="h-4 w-4 text-[#77746E]" />
                  Order Food Now
                </Link>
              </li>
              <li>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] px-4 py-2 text-sm font-bold text-[#27312F] shadow-sm transition hover:bg-[#F7F0E4]"
                >
                  <InstagramIcon className="h-4 w-4 text-[#EBA18D]" />
                  {siteConfig.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#27312F]/10 pt-6 text-xs text-[#77746E] sm:flex-row sm:items-center">
          <p>
            © 2026 {siteConfig.legalName} • CRSU, Jind, Haryana.
          </p>
          <p>
            No-login digital menu • Pay at Counter (Cash or UPI) • Order via WhatsApp
          </p>
        </div>
      </div>
    </footer>
  );
}
