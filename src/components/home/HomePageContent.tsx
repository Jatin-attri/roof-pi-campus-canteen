"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  QrCode,
  Sparkles,
  Ticket,
  UtensilsCrossed,
  Wallet,
} from "lucide-react";
import { categories } from "@/data/categories";
import { menuItems } from "@/data/menu";
import { siteConfig } from "@/data/site-config";
import { canteenTables } from "@/data/tables";
import { getItemPriceLabel } from "@/lib/pricing";
import { ItemDetailModal } from "@/components/menu/ItemDetailModal";
import { MenuCard } from "@/components/menu/MenuCard";
import { InstagramIcon } from "@/components/shared/SocialIcons";
import type { CategoryId, MenuItem } from "@/types/menu";

const steps = [
  {
    step: "01",
    title: "Scan the QR Code",
    description:
      "Scan your table QR or the canteen entry QR to open Roof Pi right on your phone.",
    icon: QrCode,
    bg: "bg-[#F4D36C]/35",
  },
  {
    step: "02",
    title: "Select Food & Details",
    description:
      "Pick chai, dosas, burgers, snacks, Chinese bowls, pizzas, shakes or mocktails and choose Dine-in or Takeaway.",
    icon: Sparkles,
    bg: "bg-[#A7DCCB]/40",
  },
  {
    step: "03",
    title: "Generate Token & Send",
    description:
      "Get your unique order token (e.g. RP-K7M4Q9) and tap Send in WhatsApp Business.",
    icon: MessageCircle,
    bg: "bg-[#B8DCEB]/45",
  },
  {
    step: "04",
    title: "Pay & Collect",
    description:
      "Pay cash or UPI at the counter, show your token, and collect when your token is called.",
    icon: Wallet,
    bg: "bg-[#EBA18D]/35",
  },
];

const benefits = [
  {
    title: "Skip Counter Queues",
    description:
      "Order straight from your table or before walking up to the counter between lectures.",
    icon: Clock,
    accent: "bg-[#F4D36C]/30",
  },
  {
    title: "Zero Handwritten Confusion",
    description:
      "Clear digital item lists with exact variants and prices sent straight to Roof Pi WhatsApp.",
    icon: CheckCircle2,
    accent: "bg-[#A7DCCB]/35",
  },
  {
    title: "Instant Token Calling",
    description:
      "Every order gets a readable RP-XXXXXX reference so you know exactly when your food is ready.",
    icon: Ticket,
    accent: "bg-[#B8DCEB]/40",
  },
  {
    title: "Pay at Counter (Cash / UPI)",
    description:
      "No online payment gateway fees or login walls. Simply pay at the Roof Pi counter.",
    icon: Wallet,
    accent: "bg-[#EBA18D]/30",
  },
];

export function HomePageContent() {
  const [inspectState, setInspectState] = useState<{
    item: MenuItem;
    variantId?: string;
  } | null>(null);
  const [previewCategory, setPreviewCategory] = useState<CategoryId>("dosa");

  const bestsellers = menuItems.filter((item) => item.bestseller).slice(0, 6);
  const featuredItems = menuItems.filter((item) => item.featured).slice(0, 6);
  const previewItems = menuItems.filter((m) => m.category === previewCategory);

  return (
    <div className="pb-16">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-8 pb-14 sm:pt-12 sm:pb-20">
        <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#F4D36C]/20 blur-3xl" />
        <div className="pointer-events-none absolute top-16 right-0 h-80 w-80 rounded-full bg-[#A7DCCB]/25 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-[#EBA18D]/15 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#27312F]/10 bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-bold text-[#27312F] shadow-sm">
                <MapPin className="h-3.5 w-3.5 text-[#EBA18D]" />
                <span>CRSU Campus, Jind, Haryana</span>
                <span className="text-[#77746E]">•</span>
                <span className="text-[#77746E]">{siteConfig.tagline}</span>
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-[#27312F] sm:text-5xl lg:text-6xl leading-[1.06]">
                Your Campus Cravings,{" "}
                <span className="relative inline-block">
                  <span className="relative z-10">Just a Tap Away.</span>
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="origin-left absolute right-0 bottom-1 left-0 -z-0 h-3.5 rounded-full bg-[#F4D36C]/75"
                  />
                </span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#77746E] sm:text-lg">
                Fresh food, delicious flavours and effortless ordering. Skip the queue and order your favourites from Roof Pi.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/menu"
                  className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-[#27312F] px-7 text-base font-bold text-[#FFFFFF] shadow-md transition hover:bg-[#27312F]/90 active:scale-[0.98]"
                >
                  Explore Menu
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#how-it-works"
                  className="inline-flex h-13 items-center justify-center rounded-full border border-[#27312F]/15 bg-[#FFFFFF] px-7 text-base font-bold text-[#27312F] shadow-sm transition hover:bg-[#F1E5D3]"
                >
                  How It Works
                </a>
              </div>

              {/* Quick Category Chips */}
              <div className="flex flex-wrap gap-2 pt-1">
                {categories.slice(0, 6).map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/menu?category=${cat.id}`}
                    className="rounded-full border border-[#27312F]/10 bg-[#FFFFFF]/80 px-3.5 py-1.5 text-xs font-bold text-[#27312F] transition hover:bg-[#F4D36C]/45"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>

              {/* Quick campus trust bar */}
              <div className="grid grid-cols-3 gap-3 pt-1 max-w-md">
                <div className="rounded-2xl border border-[#27312F]/6 bg-[#FFFFFF] p-3 text-center shadow-sm">
                  <p className="text-lg font-extrabold text-[#27312F]">
                    {menuItems.length}
                  </p>
                  <p className="text-[11px] font-semibold text-[#77746E]">
                    Menu Products
                  </p>
                </div>
                <div className="rounded-2xl border border-[#27312F]/6 bg-[#FFFFFF] p-3 text-center shadow-sm">
                  <p className="text-lg font-extrabold text-[#27312F]">
                    {categories.length}
                  </p>
                  <p className="text-[11px] font-semibold text-[#77746E]">
                    Categories
                  </p>
                </div>
                <div className="rounded-2xl border border-[#27312F]/6 bg-[#FFFFFF] p-3 text-center shadow-sm">
                  <p className="text-lg font-extrabold text-[#27312F]">
                    {canteenTables.length}
                  </p>
                  <p className="text-[11px] font-semibold text-[#77746E]">
                    QR Tables
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Hero Food Collage */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="lg:col-span-6"
            >
              <div className="relative rounded-[32px] border border-[#27312F]/10 bg-[#FFFFFF] p-3 shadow-xl">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px] bg-[#F1E5D3]">
                  <Image
                    src="/food/hero-spread.png"
                    alt="Roof Pi campus cafe spread featuring pizza, grilled sandwiches, cold coffee, and veg noodles"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 }}
                    className="absolute top-3 right-3 rounded-2xl border border-[#27312F]/10 bg-[#FFFFFF]/95 px-3.5 py-2 text-right shadow-md backdrop-blur-sm"
                  >
                    <p className="text-[11px] font-bold text-[#77746E]">
                      Chai starting at
                    </p>
                    <p className="text-base font-extrabold text-[#27312F]">
                      ₹15 • Pay at Counter
                    </p>
                  </motion.div>
                </div>

                {/* Subtle brand caption bar */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#F7F0E4] px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="relative h-10 w-10 overflow-hidden rounded-xl border border-[#27312F]/10 bg-[#FFFFFF]">
                      <Image
                        src="/logo/roof-pi-logo.jpg"
                        alt="Roof Pi symbol"
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-extrabold text-[#27312F]">
                        Freshly Prepared on Campus
                      </p>
                      <p className="text-xs text-[#77746E]">
                        Dosa • Burgers • Pizza • Shakes • Mocktails • Chinese
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/menu"
                    className="rounded-full bg-[#F4D36C] px-4 py-2 text-xs font-extrabold text-[#27312F] transition hover:bg-[#F4D36C]/85"
                  >
                    Order Now
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. POPULAR CATEGORIES (ALL 10) */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#77746E]">
                Browse by Craving
              </span>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#27312F] sm:text-3xl">
                Popular Categories ({categories.length})
              </h2>
            </div>
            <Link
              href="/menu"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#27312F] hover:underline"
            >
              View full menu <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {categories.map((cat, idx) => {
              const count = menuItems.filter((m) => m.category === cat.id).length;
              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.25, delay: Math.min(idx * 0.03, 0.2) }}
                >
                  <Link
                    href={`/menu?category=${cat.id}`}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#27312F]/8 bg-[#FFFFFF] p-3 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#F1E5D3]">
                      <Image
                        src={cat.image}
                        alt={cat.name}
                        fill
                        sizes="(max-width: 640px) 50vw, 20vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="mt-3 px-1 pb-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-extrabold text-[#27312F] sm:text-base">
                          {cat.name}
                        </h3>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${cat.badgeBg}`}
                        >
                          {count}
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs text-[#77746E]">
                        {cat.description}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. FEATURED FOOD */}
      <section className="py-10 sm:py-14 bg-[#F1E5D3]/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#77746E]">
                Chef&apos;s Highlights
              </span>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#27312F] sm:text-3xl">
                Featured Food
              </h2>
            </div>
            <Link
              href="/menu"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFFFF] px-4 py-2 text-sm font-bold text-[#27312F] shadow-sm transition hover:bg-[#F7F0E4]"
            >
              Order All Items <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredItems.map((item, idx) => (
              <MenuCard
                key={item.id}
                item={item}
                index={idx}
                onInspect={(it, variantId) =>
                  setInspectState({ item: it, variantId })
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. BESTSELLING PRODUCTS */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#77746E]">
                Campus Favourites
              </span>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#27312F] sm:text-3xl">
                Bestselling Products
              </h2>
            </div>
            <Link
              href="/menu"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#27312F] hover:underline"
            >
              See complete menu <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {bestsellers.map((item, idx) => (
              <MenuCard
                key={item.id}
                item={item}
                index={idx}
                onInspect={(it, variantId) =>
                  setInspectState({ item: it, variantId })
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. COMPLETE MENU PREVIEW */}
      <section className="py-10 sm:py-14 bg-[#F1E5D3]/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[32px] border border-[#27312F]/10 bg-[#FFFFFF] p-6 shadow-sm sm:p-9 space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#77746E]">
                  <UtensilsCrossed className="h-3.5 w-3.5 text-[#EBA18D]" />
                  All {menuItems.length} Dishes
                </span>
                <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#27312F] sm:text-3xl">
                  Complete Menu Preview
                </h2>
              </div>
              <Link
                href="/menu"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#27312F] px-5 text-sm font-bold text-[#FFFFFF] transition hover:bg-[#27312F]/90"
              >
                Open Full Ordering Menu
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
              {categories.map((cat) => {
                const active = previewCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setPreviewCategory(cat.id)}
                    className={`shrink-0 rounded-full px-4 py-2 text-xs font-extrabold transition ${
                      active
                        ? "bg-[#27312F] text-[#FFFFFF]"
                        : "bg-[#F7F0E4] text-[#27312F] hover:bg-[#F1E5D3]"
                    }`}
                  >
                    {cat.name}
                  </button>
                );
              })}
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {previewItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setInspectState({ item })}
                  className="flex items-center gap-3.5 rounded-2xl border border-[#27312F]/8 bg-[#F7F0E4]/55 p-3 text-left transition hover:bg-[#F7F0E4]"
                >
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#F1E5D3]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-extrabold text-[#27312F]">
                      {item.name}
                    </p>
                    <p className="truncate text-xs text-[#77746E]">
                      {item.variants
                        ? item.variants.map((v) => v.label).join(" • ")
                        : item.description}
                    </p>
                  </div>
                  <span className="shrink-0 text-sm font-extrabold text-[#27312F]">
                    {getItemPriceLabel(item)}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. HOW ORDERING WORKS */}
      <section id="how-it-works" className="py-12 sm:py-16 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[32px] border border-[#27312F]/10 bg-[#FFFFFF] p-6 shadow-sm sm:p-10">
            <div className="max-w-2xl">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#77746E]">
                {siteConfig.tagline}
              </span>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#27312F] sm:text-3xl">
                How Ordering Works
              </h2>
              <p className="mt-2 text-sm text-[#77746E] sm:text-base">
                Simple enough for everyone at CRSU — no account creation, no app install, and no handwritten paper slips.
              </p>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.step}
                    className="flex flex-col rounded-3xl bg-[#F7F0E4] p-5 transition hover:-translate-y-0.5 hover:shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl ${s.bg} text-[#27312F]`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-sm font-extrabold text-[#77746E]">
                        {s.step}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-extrabold text-[#27312F]">
                      {s.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#77746E]">
                      {s.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. WHY ORDER ONLINE */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#77746E]">
              Built for CRSU Campus
            </span>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#27312F] sm:text-3xl">
              Why Order Online at Roof Pi?
            </h2>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  className="rounded-3xl border border-[#27312F]/8 bg-[#FFFFFF] p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl ${b.accent} text-[#27312F]`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-extrabold text-[#27312F]">
                    {b.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#77746E]">
                    {b.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. ABOUT ROOF PI (CAMPUS CAFE INTRODUCTION) */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 rounded-[32px] border border-[#27312F]/10 bg-[#FFFFFF] p-6 shadow-sm sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#A7DCCB]/35 px-3 py-1 text-xs font-extrabold text-[#27312F]">
                <MapPin className="h-3.5 w-3.5" />
                {siteConfig.location}
              </span>
              <h2 className="text-2xl font-extrabold text-[#27312F] sm:text-3xl">
                About {siteConfig.legalName}
              </h2>
              <p className="text-sm leading-relaxed text-[#77746E] sm:text-base">
                Located right inside Chaudhary Ranbir Singh University (CRSU), Jind, Roof Pi serves fresh chai, filter-style coffee, crispy dosas, burgers, pizzas, Indo-Chinese plates, thick shakes, and homestyle meals. Our QR-to-WhatsApp ordering flow replaces handwritten paper chits with clear order tokens so you spend less time waiting in line.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/about"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#F7F0E4] px-5 text-sm font-bold text-[#27312F] transition hover:bg-[#F1E5D3]"
                >
                  Read Counter &amp; Staff Workflow
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/qr"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-[#27312F]/15 px-5 text-sm font-bold text-[#27312F] transition hover:bg-[#F7F0E4]"
                >
                  <QrCode className="h-4 w-4" />
                  View Table QR Studio
                </Link>
              </div>
            </div>
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative h-44 w-44 overflow-hidden rounded-3xl border border-[#27312F]/10 bg-[#F1E5D3] shadow-md sm:h-52 sm:w-52">
                <Image
                  src="/logo/roof-pi-logo.jpg"
                  alt="Roof Pi campus canteen official logo"
                  fill
                  sizes="208px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. INSTAGRAM SECTION */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[32px] border border-[#27312F]/10 bg-[#F1E5D3] p-6 sm:flex-row sm:items-center sm:p-10">
            <div className="flex items-center gap-4 sm:gap-6">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-[#27312F]/10 bg-[#FFFFFF] shadow-sm sm:h-20 sm:w-20">
                <Image
                  src="/logo/roof-pi-logo.jpg"
                  alt="Roof Pi Instagram profile"
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFFFF] px-3 py-1 text-xs font-bold text-[#27312F]">
                  <InstagramIcon className="h-3.5 w-3.5 text-[#EBA18D]" />
                  {siteConfig.instagramHandle}
                </span>
                <h2 className="mt-2 text-2xl font-extrabold text-[#27312F]">
                  Follow Roof Pi on Instagram
                </h2>
                <p className="mt-1 max-w-xl text-sm text-[#77746E]">
                  Catch campus moments, updates, and daily canteen vibes straight from Roof Pi at CRSU, Jind.
                </p>
              </div>
            </div>

            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-[#27312F] px-6 text-sm font-bold text-[#FFFFFF] shadow-sm transition hover:bg-[#27312F]/90"
            >
              <InstagramIcon className="h-4 w-4 text-[#EBA18D]" />
              Visit Instagram
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <ItemDetailModal
        item={inspectState?.item ?? null}
        initialVariantId={inspectState?.variantId}
        onClose={() => setInspectState(null)}
      />
    </div>
  );
}
