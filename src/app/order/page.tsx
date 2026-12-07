import type { Metadata } from "next";
import { Suspense } from "react";
import { DigitalMenuClient } from "@/components/menu/DigitalMenuClient";

export const metadata: Metadata = {
  title: "QR Order Entry",
  description:
    "Scan a Roof Pi table QR code or general canteen QR to select Dine-in or Takeaway and order online.",
};

function OrderSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-6">
      <div className="h-36 rounded-3xl bg-[#F1E5D3] animate-pulse" />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div key={idx} className="h-80 rounded-3xl bg-[#FFFFFF] animate-pulse" />
        ))}
      </div>
    </div>
  );
}

export default function OrderEntryPage() {
  return (
    <Suspense fallback={<OrderSkeleton />}>
      <DigitalMenuClient qrEntryMode />
    </Suspense>
  );
}
