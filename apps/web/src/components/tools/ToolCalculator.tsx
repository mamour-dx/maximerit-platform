"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { pushEvent } from "@/lib/analytics";
import type { Fx } from "@/lib/fx";
import {
  salaryBenchmark, isToolError, DISCIPLINES, ROLES, LIMITS, SMIG_MONTHLY, TOOL_DISCLAIMER, TOOL_SOURCES,
  type ToolSlug, type Lang,
} from "@/lib/tools";

const inputCls = "field";

const COUNTRIES = {
  fr: [["SN", "Sénégal"], ["CI", "Côte d'Ivoire"], ["ML", "Mali"], ["BF", "Burkina Faso"], ["GN", "Guinée"], ["MR", "Mauritanie"], ["GH", "Ghana"]],
  en: [["SN", "Senegal"], ["CI", "Ivory Coast"], ["ML", "Mali"], ["BF", "Burkina Faso"], ["GN", "Guinea"], ["MR", "Mauritania"], ["GH", "Ghana"]],
} as const;

const COPY = {
  fr: {
    role: "Métier", country: "Pays d'exercice", years: "Années d'expérience",
    calc: "Estimer le salaire", sources: "Sources et hypothèses", note: "Estimation indicative",
    annual: "Salaire annuel brut estimé", monthly: "Équivalent mensuel brut", median: "médiane",
    smig: (x: string, v: string) => <>Soit environ <strong>{x} × le SMIG</strong> du pays (SMIG indicatif ≈ {v}/mois).</>,
    noSmig: "Pas de SMIG de référence fiable pour ce pays dans nos sources.",
    reliability: "Fiabilité de l'estimation",
    relMoyenne: "moyenne — métier de géologue, ancré sur une source publique (échantillon limité)",
    relFaible: "faible — extrapolation Maximerit à partir de la géologie, faute de données publiques",
    fxNote: (live: boolean, date: string) => `EUR : parité fixe BCEAO (1 € = 655,957 FCFA). USD : taux BCE du ${date}${live ? "" : " (indicatif, service de change indisponible)"}.`,
    scope: "Salaire brut de marché local, hors primes de site, avantages et cotisations employeur ; hors profils expatriés.",
  },
  en: {
    role: "Role", country: "Country of work", years: "Years of experience",
    calc: "Estimate the salary", sources: "Sources and assumptions", note: "Indicative estimate",
    annual: "Estimated gross annual salary", monthly: "Gross monthly equivalent", median: "median",
    smig: (x: string, v: string) => <>Around <strong>{x}× the minimum wage</strong> (SMIG) of the country (indicative SMIG ≈ {v}/month).</>,
    noSmig: "No reliable minimum-wage reference for this country in our sources.",
    reliability: "Estimate reliability",
    relMoyenne: "medium — geologist role, anchored on a public source (limited sample)",
    relFaible: "low — Maximerit extrapolation from geology, for lack of public data",
    fxNote: (live: boolean, date: string) => `EUR: fixed BCEAO peg (€1 = 655.957 CFA francs). USD: ECB rate of ${date}${live ? "" : " (indicative, exchange service unavailable)"}.`,
    scope: "Gross local-market pay, excluding site allowances, benefits and employer contributions; not for expatriate profiles.",
  },
} as const;

export function ToolCalculator({ tool, lang = "fr", fx }: { tool: ToolSlug; lang?: Lang; fx?: Fx }) {
  const [result, setResult] = useState<React.ReactNode>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const t = COPY[lang];
  const money = (n: number) => `${new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(n).replace(/[  ]/g, " ")} FCFA`;

  const foreign = (xof: number) => {
    if (!fx) return null;
    const eur = xof / fx.xofPerEur;
    const usd = eur * fx.usdPerEur;
    const f = (n: number, cur: "EUR" | "USD") => new Intl.NumberFormat(lang === "en" ? "en-GB" : "fr-FR", { style: "currency", currency: cur, maximumFractionDigits: 0 }).format(Math.round(n / 10) * 10);
    return `${f(eur, "EUR")} · ${f(usd, "USD")}`;
  };

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const r = salaryBenchmark({ role: String(f.get("role")), country: String(f.get("country")), yearsExperience: Number(f.get("yearsExperience")) }, lang);
    if (isToolError(r)) { setResult(null); setErrors(r.errors); return; }
    setErrors([]);
    pushEvent("use_tool", { tool });
    setResult(
      <div className="grid gap-3">
        <p>
          <span className="!mt-0 font-semibold">{t.annual}</span>{" "}
          <strong>{money(r.min)} – {money(r.max)}</strong> ({t.median} {money(r.median)}).
        </p>
        <p>
          <span className="!mt-0 font-semibold">{t.monthly}</span>{" "}
          {money(r.monthly.min)} – {money(r.monthly.max)} ({t.median} {money(r.monthly.median)}).
        </p>
        {fx ? (
          <p className="!mt-0 text-xs text-muted">
            ≈ {foreign(r.median)} / {lang === "en" ? "yr" : "an"} (≈ {foreign(r.monthly.median)} / {lang === "en" ? "mo" : "mois"}, {t.median}). {t.fxNote(fx.live, fx.date)}
          </p>
        ) : null}
        <p className="!mt-0">{r.smig ? t.smig(lang === "fr" ? String(r.smig.multiple).replace(".", ",") : String(r.smig.multiple), money(SMIG_MONTHLY[String(f.get("country"))])) : t.noSmig}</p>
        <p className="!mt-0"><strong>{t.reliability} :</strong> {r.reliability === "moyenne" ? t.relMoyenne : t.relFaible}.</p>
        <p className="!mt-0 text-muted">{t.scope} {r.methodology}</p>
      </div>,
    );
  }

  return (
    <div>
      <form onSubmit={onSubmit} className="grid gap-3">
        <label className="grid gap-1 text-sm font-medium">{t.role}
          <select name="role" className={inputCls} defaultValue="exploration-geologist">
            {DISCIPLINES.map((d) => (
              <optgroup key={d.slug} label={lang === "en" ? d.en : d.fr}>
                {ROLES.filter((r) => r.discipline === d.slug).map((r) => <option key={r.slug} value={r.slug}>{lang === "en" ? r.en : r.fr}</option>)}
              </optgroup>
            ))}
          </select>
        </label>
        <label className="grid gap-1 text-sm font-medium">{t.country}
          <select name="country" className={inputCls}>{COUNTRIES[lang].map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
        </label>
        <label className="grid gap-1 text-sm font-medium">{t.years}
          <input name="yearsExperience" type="number" inputMode="numeric" min={LIMITS.yearsExperience.min} max={LIMITS.yearsExperience.max} required defaultValue={5} className={inputCls} />
        </label>
        <Button type="submit" className="mt-1 py-3">{t.calc}</Button>
      </form>
      {errors.length > 0 && <p role="alert" className="mt-4 text-sm text-brand">{errors.join(" · ")}</p>}
      {result && <div role="status" className="mt-5 rounded-[var(--radius)] border border-brand/25 bg-brand-soft/40 p-5 text-sm leading-relaxed [&_span]:mt-2 [&_span]:block">{result}</div>}
      <aside className="mt-5 grid gap-3 rounded-[var(--radius)] border border-border bg-surface p-4 text-xs leading-relaxed text-muted">
        <p><strong className="text-foreground">{t.note}.</strong> {TOOL_DISCLAIMER[lang]}</p>
        <details>
          <summary className="cursor-pointer font-semibold text-foreground">{t.sources}</summary>
          <ul className="mt-2 grid list-disc gap-1.5 pl-5">
            {(TOOL_SOURCES[tool]?.[lang] ?? []).map((src) => <li key={src}>{src}</li>)}
          </ul>
        </details>
      </aside>
    </div>
  );
}
