"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { menuItems } from "@/data/menu";
import { useCart } from "@/hooks/use-cart";
import { calculateLineTotal, formatINR } from "@/lib/pricing";

export function CartDrawer() {
  const {
    items,
    itemCount,
    grandTotal,
    isCartOpen,
    closeCart,
    setQuantity,
    removeItem,
    changeVariant,
    orderContext,
  } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end no-print" role="dialog" aria-modal="true" aria-label="Your Roof Pi order tray">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-[#27312F]/40 backdrop-blur-[2px]"
          />

          {/* Drawer panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F7F0E4] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#27312F]/10 bg-[#FFFFFF] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F4D36C]/35 text-[#27312F]">
                  <ShoppingBag className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#27312F]">Your Tray</h2>
                  <p className="text-xs text-[#77746E]">
                    {itemCount} {itemCount === 1 ? "item" : "items"} selected
                    {orderContext.qrDetected && orderContext.tableId
                      ? ` • Table ${orderContext.tableId}`
                      : ""}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close tray"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#27312F]/10 bg-[#F7F0E4] text-[#27312F] transition hover:bg-[#F1E5D3]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-4 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center rounded-3xl bg-[#FFFFFF] p-8 text-center shadow-sm">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#F1E5D3] text-[#27312F]">
                    <ShoppingBag className="h-8 w-8 text-[#77746E]" />
                  </div>
                  <h3 className="text-lg font-bold text-[#27312F]">
                    Your tray is empty
                  </h3>
                  <p className="mt-1.5 max-w-xs text-sm text-[#77746E]">
                    Browse fresh chai, sandwiches, Chinese bowls, pizzas, and Indian meals from Roof Pi.
                  </p>
                  <Link
                    href="/menu"
                    onClick={closeCart}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#27312F] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition hover:bg-[#27312F]/90"
                  >
                    Explore Menu
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <ul className="space-y-3">
                  {items.map((item) => {
                    const sourceItem = menuItems.find(
                      (m) => m.id === item.menuItemId
                    );
                    const lineTotal = calculateLineTotal(
                      item.unitPrice,
                      item.quantity
                    );

                    return (
                      <li
                        key={item.cartKey}
                        className="rounded-2xl border border-[#27312F]/8 bg-[#FFFFFF] p-3.5 shadow-sm"
                      >
                        <div className="flex gap-3">
                          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#F1E5D3]">
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              sizes="80px"
                              className="object-cover"
                            />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="text-sm font-bold leading-snug text-[#27312F]">
                                {item.name}
                              </h3>
                              <button
                                type="button"
                                onClick={() => removeItem(item.cartKey)}
                                aria-label={`Remove ${item.name}`}
                                className="rounded-lg p-1 text-[#77746E] transition hover:bg-[#EBA18D]/20 hover:text-[#27312F]"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>

                            <p className="mt-0.5 text-xs text-[#77746E]">
                              {formatINR(item.unitPrice)} each
                            </p>

                            {/* Variant switcher inside cart */}
                            {sourceItem?.variants && sourceItem.variants.length > 0 && (
                              <div className="mt-2 flex flex-wrap gap-1.5">
                                {sourceItem.variants.map((variant) => {
                                  const active = variant.id === item.variantId;
                                  return (
                                    <button
                                      key={variant.id}
                                      type="button"
                                      onClick={() =>
                                        changeVariant(item.cartKey, variant.id)
                                      }
                                      className={`rounded-full px-2.5 py-1 text-xs font-semibold transition ${
                                        active
                                          ? "bg-[#27312F] text-[#FFFFFF]"
                                          : "bg-[#F1E5D3] text-[#27312F] hover:bg-[#F4D36C]/50"
                                      }`}
                                    >
                                      {variant.label} ({formatINR(variant.price)})
                                    </button>
                                  );
                                })}
                              </div>
                            )}

                            <div className="mt-3 flex items-center justify-between">
                              <div className="inline-flex items-center rounded-full border border-[#27312F]/15 bg-[#F7F0E4] p-0.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setQuantity(item.cartKey, item.quantity - 1)
                                  }
                                  aria-label={`Decrease quantity of ${item.name}`}
                                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#27312F] transition hover:bg-[#FFFFFF]"
                                >
                                  <Minus className="h-3.5 w-3.5" />
                                </button>
                                <span className="min-w-7 text-center text-sm font-bold text-[#27312F]">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setQuantity(item.cartKey, item.quantity + 1)
                                  }
                                  aria-label={`Increase quantity of ${item.name}`}
                                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#27312F] transition hover:bg-[#FFFFFF]"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                </button>
                              </div>

                              <span className="text-base font-extrabold text-[#27312F]">
                                {formatINR(lineTotal)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-[#27312F]/10 bg-[#FFFFFF] p-5 space-y-3">
                <div className="flex items-center justify-between text-sm text-[#77746E]">
                  <span>Pay at Counter (Cash / UPI)</span>
                  <span>No online fee</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-base font-bold text-[#27312F]">
                    Grand Total
                  </span>
                  <span className="text-2xl font-extrabold text-[#27312F]">
                    {formatINR(grandTotal)}
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2">
                  <Link
                    href="/menu"
                    onClick={closeCart}
                    className="flex h-12 items-center justify-center rounded-full border border-[#27312F]/15 bg-[#F7F0E4] px-4 text-sm font-semibold text-[#27312F] transition hover:bg-[#F1E5D3]"
                  >
                    Continue Shopping
                  </Link>
                  <Link
                    href="/checkout"
                    onClick={closeCart}
                    className="flex h-12 items-center justify-center gap-2 rounded-full bg-[#27312F] px-5 text-sm font-bold text-[#FFFFFF] shadow-md transition hover:bg-[#27312F]/90"
                  >
                    Checkout
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
