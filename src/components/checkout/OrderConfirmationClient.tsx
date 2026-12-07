"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  Info,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { useCart } from "@/hooks/use-cart";
import { calculateLineTotal, formatINR } from "@/lib/pricing";
import { buildWhatsAppLink } from "@/lib/whatsapp";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.78 1.21 5.46 0 9.91-4.45 9.91-9.91C21.94 6.45 17.5 2 12.04 2zm5.79 14.01c-.24.68-1.42 1.31-1.97 1.39-.5.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.98-1.28-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.04-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.36 1.46.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.07.12.07.72-.17 1.4z" />
    </svg>
  );
}

const nextSteps = [
  "Send your order through WhatsApp.",
  "Visit the counter and show your order token.",
  "Pay using cash or UPI.",
  "The receptionist verifies payment.",
  "The receptionist communicates your order to the chef.",
  "Collect your food when your token is announced.",
];

export function OrderConfirmationClient() {
  const { activeOrder, hydrated, showToast } = useCart();
  const [copiedToken, setCopiedToken] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const whatsapp = useMemo(() => {
    if (!activeOrder) return null;
    return buildWhatsAppLink(activeOrder);
  }, [activeOrder]);

  const handleCopyToken = async () => {
    if (!activeOrder) return;
    try {
      await navigator.clipboard.writeText(activeOrder.token);
      setCopiedToken(true);
      showToast(`Copied ${activeOrder.token}`);
      window.setTimeout(() => setCopiedToken(false), 2200);
    } catch {
      showToast("Copy failed — please note down your token.");
    }
  };

  const handleCopyMessage = async () => {
    if (!whatsapp?.message) return;
    try {
      await navigator.clipboard.writeText(whatsapp.message);
      setCopiedMessage(true);
      showToast("Order message copied");
      window.setTimeout(() => setCopiedMessage(false), 2200);
    } catch {
      showToast("Could not copy message");
    }
  };

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <div className="h-[460px] rounded-[32px] bg-[#FFFFFF] animate-pulse" />
      </div>
    );
  }

  if (!activeOrder || !whatsapp) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <div className="rounded-[32px] border border-[#27312F]/10 bg-[#FFFFFF] p-8 shadow-sm sm:p-10">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#F1E5D3] text-[#27312F]">
            <ShoppingBag className="h-8 w-8 text-[#77746E]" />
          </div>
          <h1 className="text-2xl font-extrabold text-[#27312F]">
            No active order reference found
          </h1>
          <p className="mt-2 text-sm text-[#77746E]">
            Place an order from the Roof Pi menu to generate your order token and send it via WhatsApp.
          </p>
          <Link
            href="/menu"
            className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-[#27312F] px-7 text-sm font-bold text-[#FFFFFF]"
          >
            Go to Digital Menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="overflow-hidden rounded-[32px] border border-[#27312F]/10 bg-[#FFFFFF] shadow-xl"
      >
        {/* Top Banner */}
        <div className="bg-[#27312F] px-6 py-8 text-center text-[#FFFFFF] sm:px-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#F4D36C]">
            {siteConfig.name}
          </p>
          <p className="mt-2 text-xs font-bold uppercase tracking-widest text-[#FFFFFF]/80">
            YOUR ORDER REFERENCE
          </p>

          <motion.div
            initial={{ scale: 0.92 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="mt-3 inline-flex items-center gap-3 rounded-2xl bg-[#FFFFFF] px-6 py-3.5 text-[#27312F] shadow-md"
          >
            <span className="font-mono text-3xl font-extrabold tracking-wider sm:text-4xl">
              {activeOrder.token}
            </span>
          </motion.div>

          <h1 className="mt-4 flex items-center justify-center gap-2 text-lg font-bold text-[#A7DCCB]">
            <Sparkles className="h-5 w-5" />
            Your order details are ready!
          </h1>
          <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-[#FFFFFF]/75">
            Important: Your order is only submitted after you tap{" "}
            <strong className="text-[#FFFFFF]">Send</strong> inside WhatsApp.
          </p>
        </div>

        {/* Body */}
        <div className="space-y-6 p-6 sm:p-9">
          {!whatsapp.isConfigured && (
            <div className="rounded-2xl border border-[#EBA18D] bg-[#EBA18D]/15 p-4 text-sm text-[#27312F]">
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#C85A44]" />
                <div>
                  <p className="font-extrabold">
                    WhatsApp Business Number Not Configured Yet
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#27312F]/85">
                    Set{" "}
                    <code className="rounded bg-[#FFFFFF] px-1.5 py-0.5 font-mono text-[11px]">
                      NEXT_PUBLIC_WHATSAPP_NUMBER
                    </code>{" "}
                    in <code className="font-mono text-[11px]">.env.local</code> or Vercel Environment Variables. You can copy the formatted message below and show token{" "}
                    <strong>{activeOrder.token}</strong> at the counter.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Primary Actions */}
          <div className="flex flex-col gap-3 sm:flex-row">
            {whatsapp.isConfigured && whatsapp.url ? (
              <a
                href={whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-14 flex-1 items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 text-base font-extrabold text-[#FFFFFF] shadow-md transition hover:bg-[#20BD5A] active:scale-[0.99]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Send Order on WhatsApp
                <ExternalLink className="h-4 w-4 opacity-80" />
              </a>
            ) : (
              <button
                type="button"
                onClick={handleCopyMessage}
                className="flex h-14 flex-1 items-center justify-center gap-2.5 rounded-full bg-[#27312F] px-6 text-base font-extrabold text-[#FFFFFF] shadow-md transition hover:bg-[#27312F]/90"
              >
                {copiedMessage ? (
                  <Check className="h-5 w-5 text-[#A7DCCB]" />
                ) : (
                  <Copy className="h-5 w-5" />
                )}
                {copiedMessage ? "Order Message Copied" : "Copy WhatsApp Message"}
              </button>
            )}

            <button
              type="button"
              onClick={handleCopyToken}
              className="flex h-14 items-center justify-center gap-2 rounded-full border border-[#27312F]/15 bg-[#F7F0E4] px-6 text-sm font-extrabold text-[#27312F] transition hover:bg-[#F1E5D3]"
            >
              {copiedToken ? (
                <Check className="h-4 w-4 text-[#27312F]" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
              {copiedToken ? "Token Copied!" : "Copy Order Token"}
            </button>
          </div>

          {/* 6 Steps */}
          <div className="rounded-3xl bg-[#F7F0E4] p-5 sm:p-6">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#27312F]">
              What To Do Next
            </h2>
            <ol className="mt-3.5 space-y-2.5">
              {nextSteps.map((stepText, idx) => (
                <li
                  key={stepText}
                  className="flex items-start gap-3 text-sm font-semibold text-[#27312F]"
                >
                  <span className="flex h-6 min-w-14 shrink-0 items-center justify-center rounded-full bg-[#F4D36C] px-2 text-[11px] font-extrabold text-[#27312F]">
                    STEP {idx + 1}
                  </span>
                  <span className="pt-0.5">{stepText}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Order Details Summary */}
          <div className="rounded-3xl border border-[#27312F]/10 p-5 sm:p-6 space-y-4">
            <div className="grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold text-[#77746E]">Customer</p>
                <p className="font-bold text-[#27312F]">
                  {activeOrder.customer.name} ({activeOrder.customer.mobile})
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#77746E]">
                  Order Type
                </p>
                <p className="font-bold text-[#27312F]">
                  {activeOrder.customer.orderType === "dine-in"
                    ? `Dine-in • ${activeOrder.customer.tableId}`
                    : "Takeaway"}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#77746E]">
                  Payment Method
                </p>
                <p className="font-bold text-[#27312F]">
                  Pay at Counter (Cash / UPI)
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#77746E]">
                  Payment Status
                </p>
                <p className="inline-flex items-center rounded-full bg-[#F4D36C]/40 px-2.5 py-0.5 text-xs font-extrabold text-[#27312F]">
                  Pending (Pay at Counter)
                </p>
              </div>
            </div>

            {activeOrder.customer.specialInstructions && (
              <div className="rounded-2xl bg-[#F7F0E4] px-4 py-2.5 text-xs text-[#27312F]">
                <span className="font-bold">Special Note: </span>
                {activeOrder.customer.specialInstructions}
              </div>
            )}

            <div className="border-t border-[#27312F]/10 pt-4">
              <p className="mb-2.5 text-xs font-extrabold uppercase tracking-wider text-[#77746E]">
                Items Ordered
              </p>
              <ul className="space-y-2 text-sm">
                {activeOrder.items.map((item) => (
                  <li
                    key={item.cartKey}
                    className="flex items-center justify-between gap-2"
                  >
                    <span className="font-medium text-[#27312F]">
                      {item.quantity} × {item.name}
                      {item.variantLabel ? ` (${item.variantLabel})` : ""}
                    </span>
                    <span className="font-bold text-[#27312F]">
                      {formatINR(
                        calculateLineTotal(item.unitPrice, item.quantity)
                      )}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center justify-between border-t border-[#27312F]/10 pt-3">
                <span className="text-base font-extrabold text-[#27312F]">
                  Total Amount
                </span>
                <span className="text-xl font-extrabold text-[#27312F]">
                  {formatINR(activeOrder.totalAmount)}
                </span>
              </div>
            </div>
          </div>

          {/* Transparent Technical Note */}
          <div className="flex items-start gap-2.5 rounded-2xl bg-[#B8DCEB]/25 p-4 text-xs leading-relaxed text-[#27312F]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#27312F]" />
            <p>
              <strong>Note:</strong> This website generates your order token locally without a central database. Reception staff will check active tokens in WhatsApp and verify Cash/UPI payment at the counter before kitchen preparation begins.
            </p>
          </div>

          <div className="flex justify-center pt-1">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#27312F] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Menu
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
