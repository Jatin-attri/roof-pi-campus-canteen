"use client";

import { useEffect, useMemo, useState } from "react";
import { Download, ExternalLink, Printer, QrCode } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { canteenTables, tableZones } from "@/data/tables";
import {
  buildOrderUrl,
  generateQrDataUrl,
  renderBrandedQrCardPng,
} from "@/lib/qr";

interface QrEntry {
  id: string;
  zone: string;
  badge: string;
  title: string;
  subtitle: string;
  targetUrl: string;
  qrDataUrl?: string;
}

export function QrManagerClient() {
  const [baseUrl, setBaseUrl] = useState<string>(siteConfig.baseUrl);
  const [zoneFilter, setZoneFilter] = useState<string>("All");
  const [entries, setEntries] = useState<QrEntry[]>([]);

  const targetDefs = useMemo(() => {
    const cleanBase = baseUrl.trim().replace(/\/+$/, "") || siteConfig.baseUrl;
    const general: QrEntry = {
      id: "GENERAL",
      zone: "General",
      badge: "ENTRANCE / COUNTER",
      title: "Scan to Order",
      subtitle: "Choose Dine-in or Takeaway",
      targetUrl: buildOrderUrl(cleanBase),
    };
    const tables: QrEntry[] = canteenTables.map((t) => ({
      id: t.id,
      zone: t.zone,
      badge: `${t.id} • ${t.zone.toUpperCase()}`,
      title: `Scan to Order (${t.label})`,
      subtitle: "Table auto-selected for Dine-in",
      targetUrl: buildOrderUrl(cleanBase, t.id),
    }));
    return [general, ...tables];
  }, [baseUrl]);

  useEffect(() => {
    let active = true;
    async function generateAll() {
      const results = await Promise.all(
        targetDefs.map(async (def) => ({
          ...def,
          qrDataUrl: await generateQrDataUrl(def.targetUrl),
        }))
      );
      if (active) setEntries(results);
    }
    generateAll();
    return () => {
      active = false;
    };
  }, [targetDefs]);

  const visibleEntries = useMemo(() => {
    if (zoneFilter === "All") return entries;
    return entries.filter((e) => e.zone === zoneFilter);
  }, [entries, zoneFilter]);

  const handleDownloadPng = async (entry: QrEntry) => {
    const dataUrl = await renderBrandedQrCardPng({
      targetUrl: entry.targetUrl,
      title: entry.title,
      subtitle: entry.subtitle,
      badge: entry.badge,
    });
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = `roof-pi-qr-${entry.id.toLowerCase()}.png`;
    link.click();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 space-y-8">
      {/* Control Header */}
      <div className="rounded-[28px] border border-[#27312F]/10 bg-[#FFFFFF] p-6 shadow-sm sm:p-8 no-print space-y-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4D36C]/40 px-3 py-1 text-xs font-extrabold text-[#27312F]">
              <QrCode className="h-3.5 w-3.5" />
              Roof Pi Owner Utility ({canteenTables.length} Tables + Entrance)
            </span>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-[#27312F] sm:text-3xl">
              QR Code Management &amp; Print Studio
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-[#77746E]">
              Download branded PNG cards or print table stickers for all {canteenTables.length} Roof Pi tables. All QR codes point to your configured production domain.
            </p>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#27312F] px-6 text-sm font-bold text-[#FFFFFF] shadow-sm transition hover:bg-[#27312F]/90"
          >
            <Printer className="h-4 w-4" />
            Print Visible QR Cards ({visibleEntries.length})
          </button>
        </div>

        <div className="grid gap-4 lg:grid-cols-2 lg:items-end">
          <div>
            <label
              htmlFor="qr-base-url"
              className="block text-xs font-extrabold uppercase tracking-wider text-[#77746E]"
            >
              Production Website Base URL (Default from NEXT_PUBLIC_SITE_URL)
            </label>
            <input
              id="qr-base-url"
              type="url"
              value={baseUrl}
              onChange={(e) => setBaseUrl(e.target.value)}
              placeholder="https://roofpi.vercel.app"
              className="mt-1.5 h-11 w-full rounded-2xl border border-[#27312F]/15 bg-[#F7F0E4] px-4 font-mono text-sm font-medium text-[#27312F] focus:border-[#27312F] focus:bg-[#FFFFFF] focus:outline-none"
            />
          </div>

          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5">
            {["All", "General", ...tableZones].map((zone) => (
              <button
                key={zone}
                type="button"
                onClick={() => setZoneFilter(zone)}
                className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-extrabold transition ${
                  zoneFilter === zone
                    ? "bg-[#27312F] text-[#FFFFFF]"
                    : "bg-[#F7F0E4] text-[#27312F] hover:bg-[#F1E5D3]"
                }`}
              >
                {zone}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* QR Grid */}
      <div className="print-grid grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleEntries.map((entry) => (
          <div
            key={entry.id}
            className="print-card flex flex-col items-center rounded-[28px] border border-[#27312F]/10 bg-[#FFFFFF] p-6 text-center shadow-sm transition hover:shadow-md"
          >
            <div className="h-1.5 w-24 rounded-full bg-gradient-to-r from-[#F4D36C] via-[#A7DCCB] to-[#EBA18D]" />
            <p className="mt-4 text-lg font-extrabold tracking-tight text-[#27312F]">
              {siteConfig.name}
            </p>
            <p className="text-xs font-medium text-[#77746E]">
              {siteConfig.tagline}
            </p>

            <span className="mt-3 rounded-full bg-[#F4D36C]/45 px-3.5 py-1 text-xs font-extrabold text-[#27312F]">
              {entry.badge}
            </span>

            <div className="my-4 rounded-2xl border border-[#27312F]/8 bg-[#FFFFFF] p-3">
              {entry.qrDataUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={entry.qrDataUrl}
                  alt={`QR code for ${entry.title}`}
                  className="h-48 w-48"
                />
              ) : (
                <div className="h-48 w-48 rounded-xl bg-[#F7F0E4] animate-pulse" />
              )}
            </div>

            <h2 className="text-base font-extrabold text-[#27312F]">
              {entry.title}
            </h2>
            <p className="mt-0.5 text-xs text-[#77746E]">{entry.subtitle}</p>
            <p className="mt-2 max-w-full truncate rounded-lg bg-[#F7F0E4] px-2.5 py-1 font-mono text-[10px] text-[#77746E]">
              {entry.targetUrl}
            </p>

            <div className="mt-4 flex w-full gap-2 no-print">
              <button
                type="button"
                onClick={() => handleDownloadPng(entry)}
                className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#27312F] px-4 text-xs font-bold text-[#FFFFFF] transition hover:bg-[#27312F]/90"
              >
                <Download className="h-3.5 w-3.5" />
                Download PNG
              </button>
              <a
                href={entry.id === "GENERAL" ? "/order" : `/order?table=${entry.id}`}
                className="flex h-10 items-center justify-center gap-1 rounded-full border border-[#27312F]/15 bg-[#F7F0E4] px-3.5 text-xs font-bold text-[#27312F] transition hover:bg-[#F1E5D3]"
                title="Test QR destination locally"
              >
                Test
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
