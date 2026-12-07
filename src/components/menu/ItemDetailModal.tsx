"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Minus, Plus, ShoppingBag, X } from "lucide-react";
import { categories } from "@/data/categories";
import { useCart } from "@/hooks/use-cart";
import {
  calculateLineTotal,
  formatINR,
  getDefaultVariant,
  getItemUnitPrice,
} from "@/lib/pricing";
import type { MenuItem } from "@/types/menu";

interface ItemDetailModalProps {
  item: MenuItem | null;
  initialVariantId?: string;
  onClose: () => void;
}

export function ItemDetailModal({
  item,
  initialVariantId,
  onClose,
}: ItemDetailModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <ItemDetailDialogBody
          key={`${item.id}::${initialVariantId ?? "default"}`}
          item={item}
          initialVariantId={initialVariantId}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  );
}

function ItemDetailDialogBody({
  item,
  initialVariantId,
  onClose,
}: {
  item: MenuItem;
  initialVariantId?: string;
  onClose: () => void;
}) {
  const { addItem } = useCart();
  const [selectedVariantId, setSelectedVariantId] = useState<string | undefined>(
    initialVariantId ?? getDefaultVariant(item)?.id
  );
  const [qty, setQty] = useState(1);

  const categoryInfo = categories.find((c) => c.id === item.category);
  const unitPrice = getItemUnitPrice(item, selectedVariantId);
  const totalPrice = calculateLineTotal(unitPrice, qty);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4 no-print"
      role="dialog"
      aria-modal="true"
      aria-label={item.name}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#27312F]/45 backdrop-blur-[2px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.96 }}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
        className="relative z-10 w-full max-w-lg overflow-hidden rounded-t-[32px] bg-[#FFFFFF] shadow-2xl sm:rounded-[32px]"
      >
        {/* Image */}
        <div className="relative aspect-[16/10] w-full bg-[#F1E5D3]">
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 640px) 100vw, 512px"
            className="object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close item details"
            className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFFFF]/90 text-[#27312F] shadow-md backdrop-blur transition hover:bg-[#FFFFFF]"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="absolute bottom-3 left-4 flex flex-wrap gap-1.5">
            {categoryInfo && (
              <span className="rounded-full bg-[#FFFFFF]/95 px-3 py-1 text-xs font-extrabold text-[#27312F] shadow-sm">
                {categoryInfo.name}
              </span>
            )}
            {item.bestseller && (
              <span className="rounded-full bg-[#F4D36C] px-3 py-1 text-xs font-extrabold text-[#27312F] shadow-sm">
                Bestseller
              </span>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-xl font-extrabold text-[#27312F] sm:text-2xl">
              {item.name}
            </h2>
            <span className="shrink-0 text-xl font-extrabold text-[#27312F]">
              {formatINR(unitPrice)}
            </span>
          </div>

          <p className="text-sm leading-relaxed text-[#77746E]">
            {item.description}
          </p>

          {item.needsOwnerVerification && item.verificationNote && (
            <div className="flex items-start gap-2 rounded-2xl bg-[#F4D36C]/20 p-3 text-xs font-medium text-[#27312F]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#77746E]" />
              <span>{item.verificationNote}</span>
            </div>
          )}

          {item.variants && item.variants.length > 0 && (
            <div>
              <p className="mb-2 text-xs font-extrabold uppercase tracking-wider text-[#77746E]">
                Select Option
              </p>
              <div className="flex flex-wrap gap-2">
                {item.variants.map((variant) => {
                  const active = variant.id === selectedVariantId;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`rounded-full px-4 py-2 text-xs font-extrabold transition ${
                        active
                          ? "bg-[#27312F] text-[#FFFFFF] shadow-sm"
                          : "bg-[#F7F0E4] text-[#27312F] hover:bg-[#F1E5D3]"
                      }`}
                    >
                      {variant.label} • {formatINR(variant.price)}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="flex items-center gap-3 pt-2">
            <div className="inline-flex h-12 items-center rounded-full border border-[#27312F]/15 bg-[#F7F0E4] px-1.5">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#27312F] transition hover:bg-[#FFFFFF]"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="min-w-8 text-center text-sm font-extrabold text-[#27312F]">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#27312F] transition hover:bg-[#FFFFFF]"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              disabled={!item.available}
              onClick={() => {
                addItem(item.id, selectedVariantId, qty);
                onClose();
              }}
              className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#27312F] px-5 text-sm font-extrabold text-[#FFFFFF] shadow-md transition hover:bg-[#27312F]/90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ShoppingBag className="h-4 w-4 text-[#F4D36C]" />
              {item.available
                ? `Add to Tray • ${formatINR(totalPrice)}`
                : "Currently Unavailable"}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
