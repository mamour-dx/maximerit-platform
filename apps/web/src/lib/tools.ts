// Outil d'acquisition B2B — Benchmark salaire (moteur PUR, testable). Résultats INDICATIFS, méthodologie
// explicite (cahier §12). Réglages centralisés ici pour ajustement facile par l'équipe.

export interface ToolError { errors: string[] }
export type Lang = "fr" | "en";

/** Devise de référence : franc CFA ouest-africain (XOF / FCFA). Parité fixe BCEAO : 1 EUR = 655,957 XOF. */
export const CURRENCY = "XOF";
export const XOF_PER_EUR = 655.957;

/** Bornes de saisie (garde-fous contre les valeurs aberrantes). */
export const LIMITS = { yearsExperience: { min: 0, max: 50 } } as const;

/** Avertissement affiché sous chaque outil. */
export const TOOL_DISCLAIMER = {
  fr: "Résultats fournis à titre purement indicatif : ce sont des estimations fondées sur des hypothèses simplifiées, pas des données officielles ni un engagement de Maximerit. Les salaires et coûts réels varient selon l'employeur, la convention collective, le site, la période et le contexte du marché. Ils ne constituent ni un conseil juridique, fiscal, social ou RH, ni une offre de rémunération. Maximerit décline toute responsabilité quant à l'usage de ces résultats ; vérifiez-les auprès de vos conseils avant toute décision.",
  en: "Results are provided for information only: they are estimates based on simplified assumptions, not official data or a commitment from Maximerit. Actual salaries and costs vary with the employer, collective agreement, site, period and market conditions. They are not legal, tax, employment or HR advice, nor a pay offer. Maximerit accepts no liability for how these results are used; check them with your advisers before any decision.",
} as const;

/** Sources et références de cadrage. Les hypothèses propres à Maximerit sont signalées comme telles. */
export const TOOL_SOURCES: Record<string, { fr: string[]; en: string[] }> = {
  "benchmark-salaire": {
    fr: [
      "Ancrage : Paylab (paylab.com), « Géologue » au Sénégal — fourchette brute de 65 800 à 432 900 XOF/mois, médiane ≈ 179 260 XOF/mois à 5 ans d'expérience. Données déclaratives, échantillon limité. Seuls les métiers de géologue reposent sur cet ancrage.",
      "Autres métiers : extrapolations Maximerit à partir de la géologie (coefficient par discipline : exploitation ×1,1 ; finance ×1,2 ; leadership ×2,5 ; puis ajustement par métier), faute de données publiques fiables. Fiabilité faible, en particulier pour les postes de direction.",
      "Coefficients pays indexés sur le rapport des salaires minimaux (SMIG). SMIG indicatifs retenus : Côte d'Ivoire ≈ 75 000, Sénégal ≈ 66 000 (sources entre ≈ 63 000 et ≈ 70 000), Burkina Faso ≈ 52 000 (source unique), Mali ≈ 45 000 XOF/mois ; sources secondaires, à vérifier auprès des textes officiels. Guinée, Mauritanie, Ghana : coefficient neutre, sans donnée.",
      "Ordre de grandeur de contrôle : Paylab situe les salaires du secteur minier au Burkina Faso entre ≈ 192 000 et ≈ 468 000 XOF/mois.",
      "Salaires bruts de marché local ; les rémunérations d'expatriés, primes de site, avantages en nature et cotisations employeur ne sont pas inclus. Parité BCEAO : 1 EUR = 655,957 XOF ; montants hors XOF (GN, MR, GH) en équivalent XOF.",
      "Fourchette de −15 % à +20 % autour de la médiane ; résultat arrondi aux 5 000 XOF. En attendant le baromètre salaires Mining Maximerit fondé sur des données collectées.",
    ],
    en: [
      "Anchor: Paylab (paylab.com), « Geologist » in Senegal — gross range of 65,800 to 432,900 XOF/month, median ≈ 179,260 XOF/month at 5 years' experience. Self-reported data, limited sample. Only the geologist roles rest on this anchor.",
      "Other roles: Maximerit extrapolations from geology (discipline coefficient: operations ×1.1; finance ×1.2; leadership ×2.5; then a per-role adjustment), for lack of reliable public data. Low reliability, especially for senior management.",
      "Country coefficients indexed on the ratio of minimum wages (SMIG). Indicative SMIGs used: Côte d'Ivoire ≈ 75,000, Senegal ≈ 66,000 (sources between ≈ 63,000 and ≈ 70,000), Burkina Faso ≈ 52,000 (single source), Mali ≈ 45,000 XOF/month; secondary sources, to be checked against official texts. Guinea, Mauritania, Ghana: neutral coefficient, no data.",
      "Sanity check: Paylab puts mining-sector salaries in Burkina Faso between ≈ 192,000 and ≈ 468,000 XOF/month.",
      "Gross local-market salaries; expatriate packages, site allowances, benefits in kind and employer contributions are not included. BCEAO peg: 1 EUR = 655.957 XOF; non-XOF amounts (GN, MR, GH) shown as XOF equivalents.",
      "Range of −15% to +20% around the median; result rounded to the nearest 5,000 XOF. Pending the Maximerit Mining salary barometer built on collected data.",
    ],
  },
};

// ---------- Benchmark salaire ----------
export interface Discipline { slug: string; fr: string; en: string }
export const DISCIPLINES: Discipline[] = [
  { slug: "geologie-exploration", fr: "Géologie & Exploration", en: "Geology & Exploration" },
  { slug: "exploitation-operations", fr: "Exploitation & Opérations", en: "Exploitation & Operations" },
  { slug: "finance-miniere", fr: "Finance", en: "Finance" },
  { slug: "leadership-executive-search", fr: "Leadership & Executive Search", en: "Leadership & Executive Search" },
];

/** Métiers (taxonomie Mining). `mult` = ajustement du métier au sein de sa discipline (extrapolation Maximerit, 1 par défaut). */
export interface Role { slug: string; discipline: string; fr: string; en: string; mult: number }
export const ROLES: Role[] = [
  { slug: "exploration-geologist", discipline: "geologie-exploration", fr: "Géologue d'exploration", en: "Exploration Geologist", mult: 1 },
  { slug: "mine-geologist", discipline: "geologie-exploration", fr: "Géologue de mine", en: "Mine Geologist", mult: 1 },
  { slug: "resource-geologist", discipline: "geologie-exploration", fr: "Géologue ressources", en: "Resource Geologist", mult: 1 },
  { slug: "senior-geologist", discipline: "geologie-exploration", fr: "Géologue senior", en: "Senior Geologist", mult: 1.3 },
  { slug: "geophysicien", discipline: "geologie-exploration", fr: "Géophysicien", en: "Geophysicist", mult: 1 },
  { slug: "hydrogeologue", discipline: "geologie-exploration", fr: "Hydrogéologue", en: "Hydrogeologist", mult: 1 },
  { slug: "geotechnicien", discipline: "geologie-exploration", fr: "Géotechnicien", en: "Geotechnical Engineer", mult: 0.9 },
  { slug: "mining-engineer", discipline: "exploitation-operations", fr: "Ingénieur minier", en: "Mining Engineer", mult: 1 },
  { slug: "mine-planning-engineer", discipline: "exploitation-operations", fr: "Ingénieur planification minière", en: "Mine Planning Engineer", mult: 1 },
  { slug: "process-engineer", discipline: "exploitation-operations", fr: "Ingénieur procédés", en: "Process Engineer", mult: 1 },
  { slug: "metallurgist", discipline: "exploitation-operations", fr: "Métallurgiste", en: "Metallurgist", mult: 1 },
  { slug: "maintenance-manager", discipline: "exploitation-operations", fr: "Responsable maintenance", en: "Maintenance Manager", mult: 1 },
  { slug: "hse-manager", discipline: "exploitation-operations", fr: "Responsable QHSE", en: "QHSE Manager", mult: 1 },
  { slug: "mine-manager", discipline: "exploitation-operations", fr: "Directeur de mine", en: "Mine Manager", mult: 1.6 },
  { slug: "cfo-mining", discipline: "finance-miniere", fr: "Directeur financier (CFO)", en: "CFO", mult: 1.5 },
  { slug: "finance-manager-mining", discipline: "finance-miniere", fr: "Finance Manager", en: "Finance Manager", mult: 1 },
  { slug: "financial-controller-mining", discipline: "finance-miniere", fr: "Contrôleur financier", en: "Financial Controller", mult: 1 },
  { slug: "cost-controller-mining", discipline: "finance-miniere", fr: "Cost Controller", en: "Cost Controller", mult: 1 },
  { slug: "chief-accountant-mining", discipline: "finance-miniere", fr: "Chef comptable", en: "Chief Accountant", mult: 0.9 },
  { slug: "accountant-mining", discipline: "finance-miniere", fr: "Comptable", en: "Accountant", mult: 0.7 },
  { slug: "project-finance-mining", discipline: "finance-miniere", fr: "Project Finance", en: "Project Finance", mult: 1 },
  { slug: "general-manager", discipline: "leadership-executive-search", fr: "General Manager", en: "General Manager", mult: 1 },
  { slug: "country-manager", discipline: "leadership-executive-search", fr: "Country Manager", en: "Country Manager", mult: 1 },
  { slug: "operations-director", discipline: "leadership-executive-search", fr: "Directeur des opérations", en: "Operations Director", mult: 1 },
  { slug: "technical-director", discipline: "leadership-executive-search", fr: "Directeur technique", en: "Technical Director", mult: 1 },
  { slug: "hr-director-mining", discipline: "leadership-executive-search", fr: "Directeur RH", en: "HR Director", mult: 0.8 },
];

// Salaire annuel brut indicatif en XOF, profil basé localement (pas expatrié), à 0 an d'expérience, Sénégal = 1.
// Ancrage sourcé : géologue au Sénégal, médiane ≈ 179 260 XOF/mois brut à 5 ans d'expérience (Paylab) → ≈ 2,15 M/an,
// soit ≈ 1,87 M/an à 0 an avec la progression de +3 %/an utilisée plus bas. Les autres disciplines sont des
// EXTRAPOLATIONS Maximerit (coefficients ci-dessous), faute de données publiques fiables.
const GEOLOGY_BASE = 1_870_000;
const DISCIPLINE_MULT: Record<string, number> = {
  "geologie-exploration": 1,
  "exploitation-operations": 1.1,
  "finance-miniere": 1.2,
  "leadership-executive-search": 2.5,
};
/** Les métiers de géologue reposent sur l'ancrage Paylab ; tous les autres sont des extrapolations. */
const ANCHORED_ROLES = new Set(["exploration-geologist", "mine-geologist", "resource-geologist"]);

// Coefficient pays, indexé sur le rapport des salaires minimaux (SMIG).
// Guinée, Mauritanie, Ghana : pas de donnée exploitable → coefficient neutre (1).
const COUNTRY_MULT: Record<string, number> = { SN: 1, CI: 1.1, ML: 0.7, BF: 0.8, GN: 1, MR: 1, GH: 1 };
/** SMIG mensuel indicatif en XOF (sources secondaires, parfois divergentes) — contexte uniquement. */
export const SMIG_MONTHLY: Record<string, number> = { CI: 75_000, SN: 66_000, BF: 52_000, ML: 45_000 };

export interface BenchmarkInput { role: string; country: string; yearsExperience: number }
export interface BenchmarkResult {
  min: number; median: number; max: number; // annuel brut, XOF
  monthly: { min: number; median: number; max: number };
  smig?: { value: number; multiple: number };
  reliability: "moyenne" | "faible";
  methodology: string;
}
export function salaryBenchmark(i: BenchmarkInput, lang: Lang = "fr"): BenchmarkResult | ToolError {
  const errors: string[] = [];
  const role = ROLES.find((r) => r.slug === i.role);
  if (!role) errors.push(lang === "en" ? "unknown Mining role" : "métier Mining inconnu");
  if (!COUNTRY_MULT[i.country]) errors.push(lang === "en" ? "country outside priority scope" : "pays hors périmètre prioritaire");
  const { min: yMin, max: yMax } = LIMITS.yearsExperience;
  if (!(i.yearsExperience >= yMin && i.yearsExperience <= yMax)) errors.push(lang === "en" ? `years of experience must be between ${yMin} and ${yMax}` : `années d'expérience attendues entre ${yMin} et ${yMax}`);
  if (errors.length || !role) return { errors };
  const seniority = 1 + Math.min(i.yearsExperience, 20) * 0.03; // +3 %/an, plafonné à 20 ans
  const round5k = (n: number) => Math.round(n / 5000) * 5000;
  const base = GEOLOGY_BASE * DISCIPLINE_MULT[role.discipline] * role.mult;
  const median = round5k(base * COUNTRY_MULT[i.country] * seniority);
  const min = round5k(median * 0.85);
  const max = round5k(median * 1.2);
  const monthly = (n: number) => round5k(n / 12);
  const smigValue = SMIG_MONTHLY[i.country];
  const methodology = lang === "en"
    ? "Estimate of gross annual pay, in XOF, for a locally based profile: base × discipline and role coefficients × country coefficient × seniority (+3%/yr, capped at 20 yrs). Range −15% / +20%."
    : "Estimation du salaire annuel brut, en XOF, d'un profil basé localement : base × coefficients discipline et métier × coefficient pays × ancienneté (+3 %/an, plafond 20 ans). Fourchette −15 % / +20 %.";
  return {
    min, median, max,
    monthly: { min: monthly(min), median: monthly(median), max: monthly(max) },
    smig: smigValue ? { value: smigValue, multiple: Math.round((median / 12 / smigValue) * 10) / 10 } : undefined,
    reliability: ANCHORED_ROLES.has(role.slug) ? "moyenne" : "faible",
    methodology,
  };
}

export function isToolError(r: unknown): r is ToolError {
  return !!r && typeof r === "object" && Array.isArray((r as ToolError).errors);
}

export const TOOLS = {
  "benchmark-salaire": { title: "Benchmark salaire", titleEn: "Salary benchmark" },
} as const;
export type ToolSlug = keyof typeof TOOLS;
