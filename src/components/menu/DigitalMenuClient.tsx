"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Search,
  ShoppingBag,
  Store,
  Utensils,
  X,
} from "lucide-react";
import { categories } from "@/data/categories";
import { menuItems } from "@/data/menu";
import { canteenTables, findValidTable } from "@/data/tables";
import { useCart } from "@/hooks/use-cart";
import { formatINR } from "@/lib/pricing";
import { ItemDetailModal } from "@/components/menu/ItemDetailModal";
import { MenuCard } from "@/components/menu/MenuCard";
import { TablePicker } from "@/components/shared/TablePicker";
import type { CategoryId, MenuItem } from "@/types/menu";

interface DigitalMenuClientProps {
  qrEntryMode?: boolean;
}

export function DigitalMenuClient({ qrEntryMode = false }: DigitalMenuClientProps) {
  const searchParams = useSearchParams();
  const rawCategory = searchParams.get("category");
  const rawTable = searchParams.get("table");

  const {
    itemCount,
    grandTotal,
    openCart,
    orderContext,
    setOrderTypeContext,
    applyTableFromQuery,
  } = useCart();

  const [categoryOverride, setSelectedCategory] = useState<CategoryId | "all" | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [inspectState, setInspectState] = useState<{
    item: MenuItem;
    variantId?: string;
  } | null>(null);

  const urlCategory =
    rawCategory &&
    categories.some((cat) => cat.id === (rawCategory as CategoryId))
      ? (rawCategory as CategoryId)
      : null;

  const selectedCategory: CategoryId | "all" =
    categoryOverride ?? urlCategory ?? "all";

  const invalidTableParam =
    rawTable && !findValidTable(rawTable) ? rawTable : null;

  useEffect(() => {
    if (rawTable) {
      applyTableFromQuery(rawTable);
    }
  }, [rawTable, applyTableFromQuery]);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return menuItems.filter((item) => {
      const matchesCat =
        selectedCategory === "all" || item.category === selectedCategory;
      if (!matchesCat) return false;
      if (!query) return true;
      return (
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      );
    });
  }, [selectedCategory, searchQuery]);

  const groupedByCategory = useMemo(() => {
    if (selectedCategory !== "all" || searchQuery.trim()) {
      return null;
    }
    return categories
      .map((cat) => ({
        category: cat,
        items: menuItems.filter((item) => item.category === cat.id),
      }))
      .filter((group) => group.items.length > 0);
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen pb-28 sm:pb-24">
      {/* Header & QR Context Banner */}
      <section className="border-b border-[#27312F]/10 bg-[#F1E5D3]/65 py-7 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFFFF] px-3 py-1 text-xs font-bold text-[#27312F] shadow-sm">
                <MapPin className="h-3.5 w-3.5 text-[#EBA18D]" />
                Roof Pi Digital Menu • CRSU Jind
              </span>
              <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#27312F] sm:text-4xl">
                {qrEntryMode ? "Scan. Select. Send. Enjoy." : "Explore the Roof Pi Menu"}
              </h1>
              <p className="mt-1.5 max-w-2xl text-sm text-[#77746E] sm:text-base">
                Pick your food across {categories.length} categories, customise sizes or styles, and send your token directly to Roof Pi WhatsApp. Pay at the counter via cash or UPI.
              </p>
            </div>
          </div>

          {/* Invalid QR Table Warning */}
          {invalidTableParam && (
            <div className="flex items-start gap-3 rounded-2xl border border-[#EBA18D] bg-[#FFFFFF] p-4 text-sm text-[#27312F] shadow-sm">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#EBA18D]" />
              <div>
                <p className="font-bold">
                  Table code &ldquo;{invalidTableParam}&rdquo; is not a recognized Roof Pi table.
                </p>
                <p className="mt-0.5 text-xs text-[#77746E]">
                  Please select Dine-in with a valid table number below or choose Takeaway.
                </p>
              </div>
            </div>
          )}

          {/* Table / Order Type Context Bar */}
          {(qrEntryMode || orderContext.qrDetected) && (
            <div className="rounded-3xl border border-[#27312F]/10 bg-[#FFFFFF] p-4 shadow-sm sm:p-6 space-y-4">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#A7DCCB]/40 text-[#27312F]">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-[#27312F]">
                      {orderContext.orderType === "dine-in" && orderContext.tableId
                        ? `Ordering for Dine-in • ${orderContext.tableId}`
                        : orderContext.orderType === "takeaway"
                          ? "Ordering for Takeaway"
                          : "Choose Dine-in or Takeaway"}
                    </p>
                    <p className="text-xs text-[#77746E]">
                      {orderContext.qrDetected && orderContext.tableId
                        ? "Table automatically detected from your QR code. Verify or switch below."
                        : "Select Dine-in (tap your table) or Takeaway."}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      setOrderTypeContext(
                        "dine-in",
                        orderContext.tableId ?? canteenTables[0].id,
                        false
                      )
                    }
                    className={`inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-xs font-bold transition ${
                      orderContext.orderType === "dine-in"
                        ? "bg-[#27312F] text-[#FFFFFF]"
                        : "bg-[#F7F0E4] text-[#27312F] hover:bg-[#F1E5D3]"
                    }`}
                  >
                    <Utensils className="h-3.5 w-3.5" />
                    Dine-in
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrderTypeContext("takeaway", undefined, false)}
                    className={`inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-xs font-bold transition ${
                      orderContext.orderType === "takeaway"
                        ? "bg-[#27312F] text-[#FFFFFF]"
                        : "bg-[#F7F0E4] text-[#27312F] hover:bg-[#F1E5D3]"
                    }`}
                  >
                    <Store className="h-3.5 w-3.5" />
                    Takeaway
                  </button>
                </div>
              </div>

              {orderContext.orderType === "dine-in" && (
                <div className="border-t border-[#27312F]/8 pt-3.5">
                  <TablePicker
                    selectedTableId={orderContext.tableId}
                    onSelect={(tid) => setOrderTypeContext("dine-in", tid, false)}
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Sticky Filter & Search Bar */}
      <div className="sticky top-16 z-30 border-b border-[#27312F]/10 bg-[#F7F0E4]/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 py-3.5 sm:px-6 lg:px-8 space-y-3">
          {/* Search Input */}
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#77746E]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search burgers, fries, pasta, Oreo shake, mojito, pizza, thali..."
              aria-label="Search menu items"
              className="h-11 w-full rounded-full border border-[#27312F]/12 bg-[#FFFFFF] pr-10 pl-11 text-sm font-medium text-[#27312F] placeholder:text-[#77746E] shadow-sm focus:border-[#27312F]/40 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-[#77746E] hover:bg-[#F1E5D3]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Category Pills */}
          <div
            className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5"
            role="tablist"
            aria-label="Menu categories"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
              className={`relative shrink-0 rounded-full px-4 py-2 text-xs font-extrabold transition sm:text-sm ${
                selectedCategory === "all"
                  ? "text-[#FFFFFF]"
                  : "bg-[#FFFFFF] text-[#27312F] border border-[#27312F]/10 hover:bg-[#F1E5D3]"
              }`}
            >
              {selectedCategory === "all" && (
                <motion.span
                  layoutId="active-category-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#27312F]"
                />
              )}
              <span className="relative z-10">All Items ({menuItems.length})</span>
            </button>

            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              const count = menuItems.filter((m) => m.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`relative shrink-0 rounded-full px-4 py-2 text-xs font-extrabold transition sm:text-sm ${
                    active
                      ? "text-[#FFFFFF]"
                      : "bg-[#FFFFFF] text-[#27312F] border border-[#27312F]/10 hover:bg-[#F1E5D3]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="active-category-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#27312F]"
                    />
                  )}
                  <span className="relative z-10">
                    {cat.name} ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Menu Grid */}
      <section className="mx-auto max-w-7xl px-4 pt-7 sm:px-6 lg:px-8">
        {filteredItems.length === 0 ? (
          <div className="mx-auto max-w-md rounded-3xl border border-[#27312F]/10 bg-[#FFFFFF] p-8 text-center shadow-sm">
            <h2 className="text-lg font-extrabold text-[#27312F]">
              No matching dishes found
            </h2>
            <p className="mt-1.5 text-sm text-[#77746E]">
              Try searching for another item like &ldquo;Oreo Shake&rdquo;, &ldquo;Paneer Burger&rdquo;, or &ldquo;Mojito&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
              className="mt-5 rounded-full bg-[#27312F] px-6 py-2.5 text-sm font-bold text-[#FFFFFF]"
            >
              Reset Filters
            </button>
          </div>
        ) : groupedByCategory ? (
          <div className="space-y-12">
            {groupedByCategory.map((group) => (
              <div key={group.category.id} id={group.category.id}>
                <div className="mb-5 flex flex-wrap items-end justify-between gap-2 border-b border-[#27312F]/10 pb-3">
                  <div>
                    <h2 className="text-2xl font-extrabold tracking-tight text-[#27312F]">
                      {group.category.name}
                    </h2>
                    <p className="text-sm text-[#77746E]">
                      {group.category.description}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${group.category.badgeBg}`}
                  >
                    {group.items.length} items
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((item, idx) => (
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
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, idx) => (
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
        )}
      </section>

      {/* Persistent Bottom Cart Bar */}
      <AnimatePresence>
        {itemCount > 0 && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            className="fixed right-0 bottom-0 left-0 z-40 p-3 sm:p-4 pointer-events-none no-print"
          >
            <div className="mx-auto max-w-3xl pointer-events-auto">
              <div className="flex items-center justify-between gap-3 rounded-full border border-[#27312F]/15 bg-[#27312F] p-2 pl-5 text-[#FFFFFF] shadow-2xl">
                <button
                  type="button"
                  onClick={openCart}
                  className="flex items-center gap-3 text-left"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F4D36C] text-[#27312F]">
                    <ShoppingBag className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#FFFFFF]/75">
                      {itemCount} {itemCount === 1 ? "item" : "items"} in tray
                      {orderContext.orderType === "dine-in" && orderContext.tableId
                        ? ` • ${orderContext.tableId}`
                        : ""}
                    </p>
                    <p className="text-base font-extrabold">
                      {formatINR(grandTotal)}
                    </p>
                  </div>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={openCart}
                    className="hidden sm:inline-flex h-11 items-center rounded-full bg-[#FFFFFF]/15 px-4 text-xs font-bold text-[#FFFFFF] transition hover:bg-[#FFFFFF]/25"
                  >
                    Edit Tray
                  </button>
                  <Link
                    href="/checkout"
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-[#F4D36C] px-5 text-sm font-extrabold text-[#27312F] transition hover:bg-[#F4D36C]/90"
                  >
                    Checkout
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ItemDetailModal
        item={inspectState?.item ?? null}
        initialVariantId={inspectState?.variantId}
        onClose={() => setInspectState(null)}
      />
    </div>
  );
}
