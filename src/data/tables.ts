export interface CanteenTable {
  id: string;
  label: string;
  zone: string;
  active: boolean;
}

/**
 * Valid Roof Pi canteen table identifiers for QR ordering (/order?table=T01).
 * Only identifiers in this list are accepted during QR detection and checkout.
 */
export const canteenTables: CanteenTable[] = [
  { id: "T01", label: "Table 01", zone: "Indoor Main", active: true },
  { id: "T02", label: "Table 02", zone: "Indoor Main", active: true },
  { id: "T03", label: "Table 03", zone: "Indoor Main", active: true },
  { id: "T04", label: "Table 04", zone: "Indoor Main", active: true },
  { id: "T05", label: "Table 05", zone: "Indoor Main", active: true },
  { id: "T06", label: "Table 06", zone: "Indoor Main", active: true },
  { id: "T07", label: "Table 07", zone: "Window Side", active: true },
  { id: "T08", label: "Table 08", zone: "Window Side", active: true },
  { id: "T09", label: "Table 09", zone: "Window Side", active: true },
  { id: "T10", label: "Table 10", zone: "Window Side", active: true },
  { id: "T11", label: "Table 11", zone: "High Stools", active: true },
  { id: "T12", label: "Table 12", zone: "High Stools", active: true },
  { id: "T13", label: "Table 13", zone: "High Stools", active: true },
  { id: "T14", label: "Table 14", zone: "High Stools", active: true },
  { id: "T15", label: "Table 15", zone: "Rooftop Lounge", active: true },
  { id: "T16", label: "Table 16", zone: "Rooftop Lounge", active: true },
  { id: "T17", label: "Table 17", zone: "Rooftop Lounge", active: true },
  { id: "T18", label: "Table 18", zone: "Rooftop Lounge", active: true },
  { id: "T19", label: "Table 19", zone: "Rooftop Lounge", active: true },
  { id: "T20", label: "Table 20", zone: "Courtyard Seating", active: true },
  { id: "T21", label: "Table 21", zone: "Courtyard Seating", active: true },
  { id: "T22", label: "Table 22", zone: "Courtyard Seating", active: true },
  { id: "T23", label: "Table 23", zone: "Counter Booths", active: true },
  { id: "T24", label: "Table 24", zone: "Counter Booths", active: true },
];

export const tableZones = Array.from(
  new Set(canteenTables.map((t) => t.zone))
);

export function findValidTable(rawTableId?: string | null): CanteenTable | null {
  if (!rawTableId) return null;
  const normalized = rawTableId.trim().toUpperCase();
  return canteenTables.find((t) => t.id === normalized && t.active) ?? null;
}
