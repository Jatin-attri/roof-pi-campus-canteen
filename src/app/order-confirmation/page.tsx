import type { Metadata } from "next";
import { OrderConfirmationClient } from "@/components/checkout/OrderConfirmationClient";

export const metadata: Metadata = {
  title: "Order Confirmation",
  description:
    "View your Roof Pi order reference token, send your order via WhatsApp, and pay at the counter.",
};

export default function OrderConfirmationPage() {
  return <OrderConfirmationClient />;
}
