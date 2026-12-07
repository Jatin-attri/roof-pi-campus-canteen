"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { AlertCircle, Expand, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { makeCartKey } from "@/lib/cart";
import { formatINR, getDefaultVariant, getItemUnitPrice } from "@/lib/pricing";
import type { MenuItem } from "@/types/menu";

interface MenuCardProps {
  item: MenuItem;
  index?: number;
  onInspect?: (item: MenuItem, selectedVariantId?: string) => void;
}

export function MenuCard({ item, index = 0, onInspect }: MenuCardProps) {
  const { items, addItem, setQuantity } = useCart();
  const defaultVariant = getDefaultVariant(item);
  const [selectedVariantId, setSelectedVariantId] = useState<string | undefined>(
    defaultVariant?.id
  );

  const activePrice = useMemo(
    () => getItemUnitPrice(item, selectedVariantId),
    [item, selectedVariantId]
  );

  const activeCartKey = useMemo(
    () => makeCartKey(item.id, selectedVariantId),
    [item.id, selectedVariantId]
  );

  const cartEntry = useMemo(
    () => items.find((c) => c.cartKey === activeCartKey),
    [items, activeCartKey]
  );

  const currentQty = cartEntry?.quantity ?? 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.28, delay: Math.min(index * 0.025, 0.2) }}
      className={`group flex flex-col overflow-hidden rounded-[26px] border border-[#27312F]/8 bg-[#FFFFFF] shadow-sm transition-shadow hover:shadow-lg ${
        !item.available ? "opacity-70" : ""
      }`}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F1E5D3]">
        <button
          type="button"
          onClick={() => onInspect?.(item, selectedVariantId)}
          aria-label={`View details for ${item.name}`}
          className="relative block h-full w-full text-left focus:outline-none"
        >
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#27312F]/25 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </button>

        {/* Badges */}
        <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap gap-1.5">
          {item.bestseller && (
            <span className="rounded-full bg-[#F4D36C] px-2.5 py-1 text-[11px] font-extrabold tracking-wide text-[#27312F] shadow-sm">
              Bestseller
            </span>
          )}
          {item.featured && !item.bestseller && (
            <span className="rounded-full bg-[#A7DCCB] px-2.5 py-1 text-[11px] font-extrabold tracking-wide text-[#27312F] shadow-sm">
              Campus Pick
            </span>
          )}
          {!item.available && (
            <span className="rounded-full bg-[#27312F] px-2.5 py-1 text-[11px] font-bold text-[#FFFFFF]">
              Unavailable
            </span>
          )}
        </div>

        {onInspect && (
          <button
            type="button"
            onClick={() => onInspect(item, selectedVariantId)}
            aria-label={`Quick view ${item.name}`}
            className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF]/90 text-[#27312F] opacity-0 shadow-sm backdrop-blur transition group-hover:opacity-100 hover:bg-[#FFFFFF]"
          >
            <Expand className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2">
          <button
            type="button"
            onClick={() => onInspect?.(item, selectedVariantId)}
            className="text-left text-base font-bold leading-snug text-[#27312F] transition hover:text-[#27312F]/75 sm:text-lg"
          >
            {item.name}
          </button>
          <span className="shrink-0 rounded-full bg-[#F7F0E4] px-2.5 py-0.5 text-base font-extrabold text-[#27312F]">
            {formatINR(activePrice)}
          </span>
        </div>

        <p className="mt-1.5 text-xs leading-relaxed text-[#77746E] sm:text-sm">
          {item.description}
        </p>

        {item.needsOwnerVerification && item.verificationNote && (
          <div
            className="mt-2.5 flex items-start gap-1.5 rounded-xl bg-[#F4D36C]/20 px-2.5 py-1.5 text-[11px] font-medium text-[#27312F]"
            title={item.verificationNote}
          >
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#77746E]" />
            <span className="line-clamp-2">{item.verificationNote}</span>
          </div>
        )}

        {/* Variant selector */}
        {item.variants && item.variants.length > 0 && (
          <div className="mt-3.5">
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#77746E]">
                Choose Option
              </p>
              {onInspect && (
                <button
                  type="button"
                  onClick={() => onInspect(item, selectedVariantId)}
                  className="text-[11px] font-extrabold text-[#27312F] underline decoration-[#F4D36C] decoration-2 underline-offset-2 hover:opacity-80"
                >
                  Open Options
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {item.variants.map((variant) => {
                const isSelected = variant.id === selectedVariantId;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    disabled={!item.available}
                    onClick={() => setSelectedVariantId(variant.id)}
                    className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                      isSelected
                        ? "bg-[#27312F] text-[#FFFFFF] shadow-sm"
                        : "bg-[#F7F0E4] text-[#27312F] hover:bg-[#F1E5D3]"
                    } disabled:cursor-not-allowed`}
                  >
                    {variant.label} • {formatINR(variant.price)}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Action row */}
        <div className="mt-auto pt-4">
          {!item.available ? (
            <button
              type="button"
              disabled
              className="flex h-11 w-full cursor-not-allowed items-center justify-center rounded-full bg-[#F1E5D3] text-sm font-semibold text-[#77746E]"
            >
              Currently Unavailable
            </button>
          ) : currentQty > 0 ? (
            <motion.div
              initial={{ scale: 0.96 }}
              animate={{ scale: 1 }}
              className="flex h-11 items-center justify-between rounded-full bg-[#27312F] px-2 text-[#FFFFFF] shadow-sm"
            >
              <button
                type="button"
                onClick={() => setQuantity(activeCartKey, currentQty - 1)}
                aria-label={`Decrease ${item.name} quantity`}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF]/15 transition hover:bg-[#FFFFFF]/25"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="text-sm font-extrabold">
                {currentQty} in tray
              </span>
              <button
                type="button"
                onClick={() => setQuantity(activeCartKey, currentQty + 1)}
                aria-label={`Increase ${item.name} quantity`}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F4D36C] text-[#27312F] transition hover:bg-[#F4D36C]/90"
              >
                <Plus className="h-4 w-4" />
              </button>
            </motion.div>
          ) : (
            <motion.button
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={() => addItem(item.id, selectedVariantId, 1)}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#F4D36C] text-sm font-extrabold text-[#27312F] shadow-sm transition hover:bg-[#F4D36C]/85"
            >
              <ShoppingBag className="h-4 w-4" />
              Add to Tray
            </motion.button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
