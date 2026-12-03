/**
 * Beispielrechnung für den ROI-Rechner. Läuft identisch auf dem Server (Startwerte im HTML)
 * und im Browser (Interaktion). Es werden keine Daten gespeichert oder übertragen.
 */
export interface RoiInput {
  /** Was ein zusätzlicher Auftrag/Kunde durchschnittlich bringt (CHF) */
  orderValue: number;
  /** Einmalpreis des Pakets (CHF) */
  packagePrice: number;
  /** Monatlicher Preis des Care-Abos (CHF), 0 = ohne Abo */
  careMonthly: number;
}

export interface RoiResult {
  /** Zusätzliche Aufträge, bis der Einmalpreis gedeckt ist */
  ordersToBreakEven: number;
  /** Gesamtkosten im ersten Jahr (Paket + 12 Monate Abo) */
  firstYearCost: number;
  /** Zusätzliche Aufträge, um das erste Jahr inkl. Abo zu decken */
  ordersFirstYear: number;
  /** Kumulierte Kosten pro Monat: Index 0 = Start (nur Paket), 1–12 = nach Monat n */
  months: { month: number; cost: number; orders: number }[];
}

export function calculateRoi({ orderValue, packagePrice, careMonthly }: RoiInput): RoiResult {
  const value = Math.max(1, orderValue);
  const months = Array.from({ length: 13 }, (_, month) => {
    const cost = packagePrice + careMonthly * month;
    return { month, cost, orders: Math.ceil(cost / value) };
  });
  const firstYearCost = months[12].cost;
  return {
    ordersToBreakEven: Math.ceil(packagePrice / value),
    firstYearCost,
    ordersFirstYear: Math.ceil(firstYearCost / value),
    months,
  };
}
