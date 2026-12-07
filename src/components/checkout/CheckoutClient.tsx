"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  ShoppingBag,
  Store,
  Utensils,
  Wallet,
} from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { canteenTables, findValidTable } from "@/data/tables";
import { useCart } from "@/hooks/use-cart";
import { generateOrderToken } from "@/lib/order-token";
import { calculateLineTotal, formatINR } from "@/lib/pricing";
import {
  normalizeIndianMobile,
  validateCustomerDetails,
  type ValidationErrors,
} from "@/lib/validation";
import { TablePicker } from "@/components/shared/TablePicker";
import type { OrderRecord, OrderType } from "@/types/order";

export function CheckoutClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawTable = searchParams.get("table");

  const {
    items,
    grandTotal,
    hydrated,
    orderContext,
    setOrderTypeContext,
    applyTableFromQuery,
    saveActiveOrder,
    clearCart,
  } = useCart();

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [userOrderType, setOrderType] = useState<OrderType | null>(null);
  const [userTableId, setTableId] = useState<string | null>(null);
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Prevents duplicate token generation on rapid clicks or re-renders
  const submittedTokenRef = useRef<string | null>(null);

  useEffect(() => {
    if (rawTable) {
      applyTableFromQuery(rawTable);
    }
  }, [rawTable, applyTableFromQuery]);

  const orderType: OrderType = userOrderType ?? orderContext.orderType;
  const tableId: string =
    userTableId ??
    (orderType === "dine-in" ? orderContext.tableId ?? "" : "");

  const handleOrderTypeChange = (nextType: OrderType) => {
    setOrderType(nextType);
    setErrors((prev) => ({ ...prev, orderType: undefined, tableId: undefined }));
    if (nextType === "takeaway") {
      setOrderTypeContext("takeaway", undefined, false);
    } else {
      const valid = findValidTable(tableId) ?? canteenTables[0];
      setTableId(valid.id);
      setOrderTypeContext("dine-in", valid.id, false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0 || isSubmitting) return;

    const normalizedMobile = normalizeIndianMobile(mobile);
    const details = {
      name: name.trim(),
      mobile: normalizedMobile,
      orderType,
      tableId: orderType === "dine-in" ? tableId : undefined,
      specialInstructions: specialInstructions.trim() || undefined,
    };

    const validationErrors = validateCustomerDetails(details);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    if (!submittedTokenRef.current) {
      submittedTokenRef.current = generateOrderToken();
    }

    const order: OrderRecord = {
      token: submittedTokenRef.current,
      createdAt: new Date().toISOString(),
      customer: details,
      items: [...items],
      totalAmount: grandTotal,
    };

    saveActiveOrder(order);
    clearCart();
    router.push("/order-confirmation");
  };

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-96 rounded-3xl bg-[#FFFFFF] animate-pulse" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center sm:px-6">
        <div className="rounded-[32px] border border-[#27312F]/10 bg-[#FFFFFF] p-8 shadow-sm sm:p-10">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#F1E5D3] text-[#27312F]">
            <ShoppingBag className="h-8 w-8 text-[#77746E]" />
          </div>
          <h1 className="text-2xl font-extrabold text-[#27312F]">
            Your tray is empty
          </h1>
          <p className="mt-2 text-sm text-[#77746E]">
            Add items from the Roof Pi digital menu before checking out.
          </p>
          <Link
            href="/menu"
            className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-[#27312F] px-7 text-sm font-bold text-[#FFFFFF] shadow-sm transition hover:bg-[#27312F]/90"
          >
            Browse Menu
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mb-6">
        <Link
          href="/menu"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#77746E] transition hover:text-[#27312F]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Menu
        </Link>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#27312F] sm:text-4xl">
          Checkout
        </h1>
        <p className="mt-1 text-sm text-[#77746E]">
          No account or login needed. Enter your details to generate your order token and send via WhatsApp.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-6 lg:col-span-7"
        >
          {/* Customer Details Card */}
          <div className="rounded-[28px] border border-[#27312F]/10 bg-[#FFFFFF] p-6 shadow-sm sm:p-7 space-y-5">
            <h2 className="text-lg font-extrabold text-[#27312F]">
              1. Student / Customer Details
            </h2>

            <div>
              <label
                htmlFor="customer-name"
                className="block text-sm font-bold text-[#27312F]"
              >
                Your Name <span className="text-[#EBA18D]">*</span>
              </label>
              <input
                id="customer-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                }}
                placeholder="e.g., Jatin Attri"
                className="mt-1.5 h-12 w-full rounded-2xl border border-[#27312F]/15 bg-[#F7F0E4]/60 px-4 text-sm font-medium text-[#27312F] placeholder:text-[#77746E] focus:border-[#27312F] focus:bg-[#FFFFFF] focus:outline-none"
              />
              {errors.name && (
                <p className="mt-1.5 text-xs font-semibold text-[#C85A44]">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="customer-mobile"
                className="block text-sm font-bold text-[#27312F]"
              >
                Mobile Number (10 digits) <span className="text-[#EBA18D]">*</span>
              </label>
              <input
                id="customer-mobile"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                value={mobile}
                onChange={(e) => {
                  setMobile(e.target.value);
                  if (errors.mobile)
                    setErrors((p) => ({ ...p, mobile: undefined }));
                }}
                placeholder="e.g., 9876543210"
                className="mt-1.5 h-12 w-full rounded-2xl border border-[#27312F]/15 bg-[#F7F0E4]/60 px-4 text-sm font-medium text-[#27312F] placeholder:text-[#77746E] focus:border-[#27312F] focus:bg-[#FFFFFF] focus:outline-none"
              />
              {errors.mobile && (
                <p className="mt-1.5 text-xs font-semibold text-[#C85A44]">
                  {errors.mobile}
                </p>
              )}
            </div>
          </div>

          {/* Order Type & Table Card */}
          <div className="rounded-[28px] border border-[#27312F]/10 bg-[#FFFFFF] p-6 shadow-sm sm:p-7 space-y-5">
            <h2 className="text-lg font-extrabold text-[#27312F]">
              2. Order Type
            </h2>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleOrderTypeChange("dine-in")}
                className={`flex flex-col items-start gap-1.5 rounded-2xl border p-4 text-left transition ${
                  orderType === "dine-in"
                    ? "border-[#27312F] bg-[#F4D36C]/30 shadow-sm"
                    : "border-[#27312F]/12 bg-[#F7F0E4]/50 hover:bg-[#F1E5D3]"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <Utensils className="h-5 w-5 text-[#27312F]" />
                  {orderType === "dine-in" && (
                    <CheckCircle2 className="h-4 w-4 text-[#27312F]" />
                  )}
                </div>
                <span className="text-sm font-extrabold text-[#27312F]">
                  Dine-in
                </span>
                <span className="text-xs text-[#77746E]">
                  Eat at a Roof Pi table
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleOrderTypeChange("takeaway")}
                className={`flex flex-col items-start gap-1.5 rounded-2xl border p-4 text-left transition ${
                  orderType === "takeaway"
                    ? "border-[#27312F] bg-[#A7DCCB]/35 shadow-sm"
                    : "border-[#27312F]/12 bg-[#F7F0E4]/50 hover:bg-[#F1E5D3]"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <Store className="h-5 w-5 text-[#27312F]" />
                  {orderType === "takeaway" && (
                    <CheckCircle2 className="h-4 w-4 text-[#27312F]" />
                  )}
                </div>
                <span className="text-sm font-extrabold text-[#27312F]">
                  Takeaway
                </span>
                <span className="text-xs text-[#77746E]">
                  Pack &amp; pick up at counter
                </span>
              </button>
            </div>

            {orderType === "dine-in" && (
              <div className="pt-1 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="table-select"
                    className="block text-sm font-bold text-[#27312F]"
                  >
                    Table Number ({tableId || "Select below"}){" "}
                    <span className="text-[#EBA18D]">*</span>
                  </label>
                  {orderContext.qrDetected && tableId === orderContext.tableId && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#A7DCCB]/35 px-3 py-1 text-xs font-bold text-[#27312F]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Auto-detected ({tableId})
                    </span>
                  )}
                </div>

                <TablePicker
                  compact
                  selectedTableId={tableId}
                  onSelect={(tid) => {
                    setTableId(tid);
                    setOrderTypeContext("dine-in", tid, false);
                    if (errors.tableId)
                      setErrors((p) => ({ ...p, tableId: undefined }));
                  }}
                />

                <select
                  id="table-select"
                  aria-label="Table number dropdown"
                  value={tableId}
                  onChange={(e) => {
                    setTableId(e.target.value);
                    setOrderTypeContext("dine-in", e.target.value, false);
                    if (errors.tableId)
                      setErrors((p) => ({ ...p, tableId: undefined }));
                  }}
                  className="h-11 w-full rounded-2xl border border-[#27312F]/15 bg-[#F7F0E4]/60 px-4 text-sm font-bold text-[#27312F] focus:border-[#27312F] focus:bg-[#FFFFFF] focus:outline-none"
                >
                  <option value="" disabled>
                    Or pick from full table list (T01–T24)
                  </option>
                  {canteenTables.map((table) => (
                    <option key={table.id} value={table.id}>
                      {table.id} — {table.label} ({table.zone})
                    </option>
                  ))}
                </select>
                {errors.tableId && (
                  <p className="text-xs font-semibold text-[#C85A44]">
                    {errors.tableId}
                  </p>
                )}
              </div>
            )}

            <div>
              <label
                htmlFor="special-instructions"
                className="block text-sm font-bold text-[#27312F]"
              >
                Special Instructions{" "}
                <span className="font-normal text-[#77746E]">(Optional)</span>
              </label>
              <textarea
                id="special-instructions"
                rows={2}
                maxLength={200}
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                placeholder="e.g., Less spicy, extra green chutney, less ice..."
                className="mt-1.5 w-full rounded-2xl border border-[#27312F]/15 bg-[#F7F0E4]/60 p-3.5 text-sm font-medium text-[#27312F] placeholder:text-[#77746E] focus:border-[#27312F] focus:bg-[#FFFFFF] focus:outline-none"
              />
              {errors.specialInstructions && (
                <p className="mt-1 text-xs font-semibold text-[#C85A44]">
                  {errors.specialInstructions}
                </p>
              )}
            </div>
          </div>

          {/* Payment Info Card */}
          <div className="rounded-[28px] border border-[#27312F]/10 bg-[#F1E5D3] p-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FFFFFF] text-[#27312F] shadow-sm">
                <Wallet className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-extrabold text-[#27312F]">
                  3. Payment: Pay at Counter
                </h2>
                <p className="text-xs font-semibold text-[#77746E]">
                  Cash or UPI accepted at the Roof Pi counter
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#27312F]">
              {siteConfig.paymentNote} No money is collected online on this website.
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#77746E]">
              <ShieldCheck className="h-4 w-4 text-[#27312F]" />
              <span>
                Your details are only formatted into your WhatsApp order message.
              </span>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-[#27312F] px-6 text-base font-extrabold text-[#FFFFFF] shadow-lg transition hover:bg-[#27312F]/90 active:scale-[0.99] disabled:opacity-60"
          >
            Generate Order Token &amp; Continue
            <ArrowRight className="h-5 w-5" />
          </button>
        </form>

        {/* Order Summary Sidebar */}
        <aside className="lg:col-span-5">
          <div className="sticky top-24 rounded-[28px] border border-[#27312F]/10 bg-[#FFFFFF] p-6 shadow-sm">
            <h2 className="text-lg font-extrabold text-[#27312F]">
              Order Summary
            </h2>
            <ul className="mt-4 divide-y divide-[#27312F]/8">
              {items.map((item) => (
                <li
                  key={item.cartKey}
                  className="flex items-center gap-3 py-3.5"
                >
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-[#F1E5D3]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-[#27312F]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#77746E]">
                      {item.quantity} × {formatINR(item.unitPrice)}
                      {item.variantLabel ? ` • ${item.variantLabel}` : ""}
                    </p>
                  </div>
                  <span className="text-sm font-extrabold text-[#27312F]">
                    {formatINR(calculateLineTotal(item.unitPrice, item.quantity))}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2 border-t border-[#27312F]/10 pt-4 text-sm">
              <div className="flex justify-between text-[#77746E]">
                <span>Payment Method</span>
                <span className="font-semibold text-[#27312F]">
                  Pay at Counter
                </span>
              </div>
              <div className="flex justify-between text-lg font-extrabold text-[#27312F] pt-1">
                <span>Total Amount</span>
                <span>{formatINR(grandTotal)}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
