import QRCode from "qrcode";
import { siteConfig } from "@/data/site-config";

export function buildOrderUrl(baseUrl: string = siteConfig.baseUrl, tableId?: string): string {
  const cleanBase = baseUrl.trim().replace(/\/+$/, "");
  if (tableId) {
    return `${cleanBase}/order?table=${encodeURIComponent(tableId)}`;
  }
  return `${cleanBase}/order`;
}

export async function generateQrDataUrl(targetUrl: string): Promise<string> {
  return QRCode.toDataURL(targetUrl, {
    width: 480,
    margin: 2,
    color: {
      dark: "#27312F",
      light: "#FFFFFF",
    },
    errorCorrectionLevel: "H",
  });
}

/**
 * Renders a branded, printable PNG card containing the Roof Pi identity,
 * QR code, table label, and "Scan to Order" instructions.
 */
export async function renderBrandedQrCardPng(options: {
  targetUrl: string;
  title: string;
  subtitle: string;
  badge: string;
}): Promise<string> {
  const qrDataUrl = await generateQrDataUrl(options.targetUrl);

  const canvas = document.createElement("canvas");
  canvas.width = 720;
  canvas.height = 960;
  const ctx = canvas.getContext("2d");
  if (!ctx) return qrDataUrl;

  // Warm cream card background
  ctx.fillStyle = "#F7F0E4";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle pastel header stripe
  const grad = ctx.createLinearGradient(0, 0, canvas.width, 0);
  grad.addColorStop(0, "#F4D36C");
  grad.addColorStop(0.35, "#A7DCCB");
  grad.addColorStop(0.7, "#B8DCEB");
  grad.addColorStop(1, "#EBA18D");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, 18);

  // White inner card
  ctx.fillStyle = "#FFFFFF";
  roundRect(ctx, 48, 56, 624, 848, 36);
  ctx.fill();

  // Brand title
  ctx.fillStyle = "#27312F";
  ctx.font = "bold 44px system-ui, -apple-system, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("ROOF PI", 360, 134);

  ctx.fillStyle = "#77746E";
  ctx.font = "500 22px system-ui, -apple-system, sans-serif";
  ctx.fillText("Scan. Select. Send. Enjoy.", 360, 172);

  // Badge pill
  ctx.fillStyle = "#F4D36C";
  roundRect(ctx, 210, 204, 300, 52, 26);
  ctx.fill();
  ctx.fillStyle = "#27312F";
  ctx.font = "bold 24px system-ui, -apple-system, sans-serif";
  ctx.fillText(options.badge, 360, 238);

  // QR Image
  const qrImg = await loadImage(qrDataUrl);
  ctx.drawImage(qrImg, 140, 286, 440, 440);

  // Callout
  ctx.fillStyle = "#27312F";
  ctx.font = "bold 32px system-ui, -apple-system, sans-serif";
  ctx.fillText(options.title, 360, 774);

  ctx.fillStyle = "#77746E";
  ctx.font = "500 20px system-ui, -apple-system, sans-serif";
  ctx.fillText(options.subtitle, 360, 814);

  ctx.fillStyle = "#77746E";
  ctx.font = "500 17px system-ui, -apple-system, sans-serif";
  ctx.fillText("CRSU Campus, Jind • Pay at Counter (Cash / UPI)", 360, 864);

  return canvas.toDataURL("image/png");
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}
