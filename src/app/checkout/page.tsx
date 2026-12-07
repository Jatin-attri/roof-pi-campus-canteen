import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckoutClient } from "@/components/checkout/CheckoutClient";

export const metadata: Metadata = {
  title: "Checkout",
  description:
    "Enter your name, mobile number, and dine-in or takeaway details to generate your Roof Pi order reference.",
};

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="h-96 rounded-3xl bg-[#FFFFFF] animate-pulse" />
        </div>
      }
    >
      <CheckoutClient />
    </Suspense>
  );
}
