import { isWhatsAppConfigured, siteConfig } from "@/data/site-config";
import { calculateLineTotal, formatINR } from "@/lib/pricing";
import type { OrderRecord } from "@/types/order";

export function buildWhatsAppOrderMessage(order: OrderRecord): string {
  const orderTypeLabel =
    order.customer.orderType === "dine-in" ? "Dine-in" : "Takeaway";

  const lines: string[] = [
    `NEW FOOD ORDER — ${siteConfig.name}`,
    "",
    `Order Token: ${order.token}`,
    "",
    `Customer Name: ${order.customer.name.trim()}`,
    `Mobile: ${order.customer.mobile}`,
    `Order Type: ${orderTypeLabel}`,
  ];

  if (order.customer.orderType === "dine-in" && order.customer.tableId) {
    lines.push(`Table: ${order.customer.tableId}`);
  }

  lines.push("", "ORDER DETAILS:");

  for (const item of order.items) {
    const variantSuffix = item.variantLabel ? ` (${item.variantLabel})` : "";
    const lineTotal = calculateLineTotal(item.unitPrice, item.quantity);
    lines.push(
      `${item.quantity} × ${item.name}${variantSuffix} — ${formatINR(lineTotal)}`
    );
  }

  if (order.customer.specialInstructions?.trim()) {
    lines.push("", `Note: ${order.customer.specialInstructions.trim()}`);
  }

  lines.push(
    "",
    `Total Amount: ${formatINR(order.totalAmount)}`,
    "",
    "Payment Method: Pay at Counter",
    "Payment Status: Pending",
    "",
    "Please confirm this order."
  );

  return lines.join("\n");
}

export interface WhatsAppLinkResult {
  url: string | null;
  isConfigured: boolean;
  message: string;
}

export function buildWhatsAppLink(
  order: OrderRecord,
  phoneNumber: string = siteConfig.whatsappNumber
): WhatsAppLinkResult {
  const message = buildWhatsAppOrderMessage(order);
  const configured = isWhatsAppConfigured(phoneNumber);

  if (!configured) {
    return {
      url: null,
      isConfigured: false,
      message,
    };
  }

  const encodedText = encodeURIComponent(message);
  return {
    url: `https://wa.me/${phoneNumber}?text=${encodedText}`,
    isConfigured: true,
    message,
  };
}
