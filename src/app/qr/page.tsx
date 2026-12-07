import type { Metadata } from "next";
import { QrManagerClient } from "@/components/qr/QrManagerClient";

export const metadata: Metadata = {
  title: "Table QR Codes",
  description:
    "Generate, preview, download as PNG, and print Roof Pi table and general ordering QR codes.",
};

export default function QrPage() {
  return <QrManagerClient />;
}
