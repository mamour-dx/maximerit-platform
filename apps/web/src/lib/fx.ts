import { XOF_PER_EUR } from "@/lib/tools";

/** Taux de change pour les équivalents EUR / USD affichés sous les estimations en XOF. */
export interface Fx {
  xofPerEur: number; // parité fixe BCEAO
  usdPerEur: number; // taux BCE (via Frankfurter), actualisé au plus une fois par jour
  date: string; // date du taux USD
  live: boolean; // false = taux de secours (service injoignable)
}

/** Taux de secours, uniquement si le service est injoignable (signalé « indicatif » à l'écran). */
const FALLBACK: Fx = { xofPerEur: XOF_PER_EUR, usdPerEur: 1.09, date: "2026-12-02", live: false };

export async function getFx(): Promise<Fx> {
  try {
    const res = await fetch("https://api.frankfurter.dev/v1/latest?base=EUR&symbols=USD", {
      next: { revalidate: 86_400 },
      signal: AbortSignal.timeout(3_000),
    });
    if (!res.ok) return FALLBACK;
    const j = (await res.json()) as { date?: string; rates?: { USD?: number } };
    const usd = j.rates?.USD;
    if (typeof usd !== "number" || !(usd > 0.5 && usd < 2)) return FALLBACK; // garde-fou contre une valeur aberrante
    return { xofPerEur: XOF_PER_EUR, usdPerEur: usd, date: j.date ?? FALLBACK.date, live: true };
  } catch {
    return FALLBACK;
  }
}
