import type { Metadata } from "next";
import { Suspense } from "react";
import { DigitalMenuClient } from "@/components/menu/DigitalMenuClient";

export const metadata: Metadata = {
  title: "Digital Menu",
  description:
    "Browse Tea & Coffee, Sandwiches, Chinese, Pizza, and Indian Meals at Roof Pi Campus Canteen, CRSU Jind.",
};

function MenuSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-6">
      <div className="h-28 rounded-3xl bg-[#F1E5D3] animate-pulse" />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div key={idx} className="h-80 rounded-3xl bg-[#FFFFFF] animate-pulse" />
        ))}
      </div>
    </div>
  );
}

export default function MenuPage() {
  return (
    <Suspense fallback={<MenuSkeleton />}>
      <DigitalMenuClient />
    </Suspense>
  );
}
