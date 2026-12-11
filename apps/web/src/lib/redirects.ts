import redirects from "@/redirects.generated.json";

export interface RedirectEntry {
  to?: string;
  status: number; // 301 | 410
}

// Outils gratuits retirés : 301 vers le Benchmark salaire (FR et EN).
const REMOVED_TOOLS: Record<string, RedirectEntry> = Object.fromEntries(
  ["cout-vacance", "cout-recrutement", "mining-team-planner"].flatMap((slug) => [
    [`/ressources/outils/${slug}/`, { to: "/ressources/outils/benchmark-salaire/", status: 301 }],
    [`/en/ressources/outils/${slug}/`, { to: "/en/ressources/outils/benchmark-salaire/", status: 301 }],
  ]),
);
const MAP = { ...(redirects as Record<string, RedirectEntry>), ...REMOVED_TOOLS };

function withTrailingSlash(p: string): string {
  if (p.length > 1 && !p.endsWith("/")) return `${p}/`;
  return p;
}

/** Résout une redirection pour un chemin (tolère l'absence de slash final). */
export function resolveRedirect(pathname: string): RedirectEntry | null {
  return MAP[withTrailingSlash(pathname)] ?? MAP[pathname] ?? null;
}
