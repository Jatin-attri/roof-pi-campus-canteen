import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  MapPin,
  QrCode,
  Tag,
} from "lucide-react";
import { InstagramIcon } from "@/components/shared/SocialIcons";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "About & Canteen Workflow",
  description:
    "About Roof Pi Campus Canteen at Chaudhary Ranbir Singh University (CRSU), Jind, and the WhatsApp Business receptionist workflow.",
};

const whatsappLabels = [
  { name: "New Orders", color: "bg-[#B8DCEB]/50 text-[#27312F]" },
  { name: "Payment Pending", color: "bg-[#F4D36C]/50 text-[#27312F]" },
  { name: "Paid / Confirmed", color: "bg-[#A7DCCB]/55 text-[#27312F]" },
  { name: "Preparing", color: "bg-[#F1E5D3] text-[#27312F]" },
  { name: "Completed", color: "bg-[#27312F] text-[#FFFFFF]" },
  { name: "Cancelled", color: "bg-[#EBA18D]/45 text-[#27312F]" },
];

const receptionistSteps = [
  "Receptionist checks incoming WhatsApp Business order messages.",
  "Verifies the order token (e.g., RP-K7M4Q9), food items, variants, and total.",
  "Checks for any duplicate active tokens on the counter device.",
  "Customer visits the counter and shows their order token.",
  "Receptionist collects cash or verifies UPI payment.",
  "Receptionist applies the Paid / Confirmed label in WhatsApp Business.",
  "Receptionist communicates the confirmed order verbally to the chef.",
  "Chef prepares the food only after payment confirmation.",
  "Receptionist calls out the order token when food is ready.",
  "Staff marks the conversation with the Completed label.",
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 space-y-12">
      {/* Intro Hero */}
      <section className="grid items-center gap-8 rounded-[32px] border border-[#27312F]/10 bg-[#FFFFFF] p-6 shadow-sm sm:p-10 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F0E4] px-3.5 py-1.5 text-xs font-bold text-[#27312F]">
            <MapPin className="h-3.5 w-3.5 text-[#EBA18D]" />
            {siteConfig.location}
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#27312F] sm:text-4xl">
            About {siteConfig.legalName}
          </h1>
          <p className="text-sm leading-relaxed text-[#77746E] sm:text-base">
            Roof Pi is the campus canteen at Chaudhary Ranbir Singh University (CRSU), Jind, Haryana. Built to serve students and faculty fresh chai, coffee, sandwiches, dosas, burgers, snacks, Chinese favourites, pizzas, thick shakes, mocktails, and homestyle Indian meals without long counter queues or handwritten slips.
          </p>
          <p className="text-sm leading-relaxed text-[#77746E] sm:text-base">
            With our QR-to-WhatsApp ordering system, students simply scan a table or entry QR code, choose their meal, generate an instant reference token, send the order to Roof Pi&apos;s WhatsApp Business counter, and pay via Cash or UPI when picking up or confirming.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/menu"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#27312F] px-6 text-sm font-bold text-[#FFFFFF]"
            >
              Explore Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/qr"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[#27312F]/15 bg-[#F7F0E4] px-6 text-sm font-bold text-[#27312F]"
            >
              <QrCode className="h-4 w-4" />
              Table QR Utility
            </Link>
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[#27312F]/15 bg-[#FFFFFF] px-5 text-sm font-bold text-[#27312F]"
            >
              <InstagramIcon className="h-4 w-4 text-[#EBA18D]" />
              {siteConfig.instagramHandle}
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative mx-auto aspect-square max-w-xs overflow-hidden rounded-[28px] border border-[#27312F]/10 bg-[#F1E5D3] shadow-md">
            <Image
              src="/logo/roof-pi-logo.jpg"
              alt="Roof Pi campus canteen brand emblem"
              fill
              sizes="320px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Receptionist Workflow */}
      <section className="rounded-[32px] border border-[#27312F]/10 bg-[#FFFFFF] p-6 shadow-sm sm:p-10 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4D36C]/35 px-3 py-1 text-xs font-extrabold text-[#27312F]">
              <ClipboardList className="h-3.5 w-3.5" />
              Counter Operations Guide
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#27312F] sm:text-3xl">
              Receptionist Workflow — WhatsApp Business
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-[#77746E]">
              Version 1 runs completely through the existing WhatsApp Business app on the counter device — no separate admin login or database required.
            </p>
          </div>
        </div>

        {/* Recommended Labels */}
        <div className="rounded-3xl bg-[#F7F0E4] p-5 sm:p-6">
          <div className="flex items-center gap-2 text-sm font-extrabold text-[#27312F]">
            <Tag className="h-4 w-4" />
            Recommended WhatsApp Business Labels
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {whatsappLabels.map((label, idx) => (
              <span
                key={label.name}
                className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold ${label.color}`}
              >
                {idx + 1}. {label.name}
              </span>
            ))}
          </div>
        </div>

        {/* 10-step process */}
        <div className="grid gap-3 sm:grid-cols-2">
          {receptionistSteps.map((stepText, idx) => (
            <div
              key={stepText}
              className="flex items-start gap-3 rounded-2xl border border-[#27312F]/8 bg-[#F7F0E4]/50 p-4"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#27312F] text-xs font-extrabold text-[#FFFFFF]">
                {idx + 1}
              </span>
              <p className="text-sm font-semibold text-[#27312F] pt-0.5">
                {stepText}
              </p>
            </div>
          ))}
        </div>

        <div className="flex items-start gap-2.5 rounded-2xl bg-[#A7DCCB]/25 p-4 text-xs font-semibold text-[#27312F]">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            Kitchen Rule: The chef prepares an order only after the receptionist confirms Cash or UPI payment at the counter.
          </p>
        </div>
      </section>
    </div>
  );
}
