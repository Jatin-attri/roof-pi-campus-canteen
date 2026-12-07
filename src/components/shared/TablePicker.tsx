"use client";

import { useState } from "react";
import { canteenTables, tableZones } from "@/data/tables";

interface TablePickerProps {
  selectedTableId?: string;
  onSelect: (tableId: string) => void;
  compact?: boolean;
}

export function TablePicker({
  selectedTableId,
  onSelect,
  compact = false,
}: TablePickerProps) {
  const selectedTableObj = canteenTables.find((t) => t.id === selectedTableId);
  const [activeZone, setActiveZone] = useState<string>(
    selectedTableObj?.zone ?? "All"
  );

  const visibleTables =
    activeZone === "All"
      ? canteenTables
      : canteenTables.filter((t) => t.zone === activeZone);

  return (
    <div className="space-y-3">
      {/* Zone Filter Pills */}
      <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
        <button
          type="button"
          onClick={() => setActiveZone("All")}
          className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold transition ${
            activeZone === "All"
              ? "bg-[#27312F] text-[#FFFFFF]"
              : "bg-[#F7F0E4] text-[#77746E] hover:text-[#27312F]"
          }`}
        >
          All ({canteenTables.length})
        </button>
        {tableZones.map((zone) => (
          <button
            key={zone}
            type="button"
            onClick={() => setActiveZone(zone)}
            className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold transition ${
              activeZone === zone
                ? "bg-[#27312F] text-[#FFFFFF]"
                : "bg-[#F7F0E4] text-[#77746E] hover:text-[#27312F]"
            }`}
          >
            {zone}
          </button>
        ))}
      </div>

      {/* Tap-to-Select Table Grid */}
      <div
        className={`grid gap-2 ${
          compact
            ? "grid-cols-4 sm:grid-cols-6"
            : "grid-cols-4 sm:grid-cols-6 md:grid-cols-8"
        }`}
      >
        {visibleTables.map((table) => {
          const isSelected = table.id === selectedTableId;
          return (
            <button
              key={table.id}
              type="button"
              onClick={() => onSelect(table.id)}
              title={`${table.label} (${table.zone})`}
              className={`flex h-10 flex-col items-center justify-center rounded-xl border text-xs font-extrabold transition ${
                isSelected
                  ? "border-[#27312F] bg-[#F4D36C] text-[#27312F] shadow-sm scale-[1.02]"
                  : "border-[#27312F]/12 bg-[#F7F0E4]/60 text-[#27312F] hover:bg-[#F1E5D3]"
              }`}
            >
              {table.id}
            </button>
          );
        })}
      </div>
    </div>
  );
}
