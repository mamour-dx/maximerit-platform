import { describe, it, expect } from "vitest";
import { salaryBenchmark, isToolError, ROLES, DISCIPLINES } from "@/lib/tools";

describe("salaryBenchmark", () => {
  it("médiane = base × discipline × métier × pays × ancienneté ; fourchette −15/+20 %", () => {
    const r = salaryBenchmark({ role: "exploration-geologist", country: "SN", yearsExperience: 0 });
    expect(isToolError(r)).toBe(false);
    if (!isToolError(r)) {
      expect(r.median).toBe(1_870_000);
      expect(r.min).toBe(1_590_000);
      expect(r.max).toBe(2_245_000);
      expect(r.monthly.median).toBe(155_000);
    }
    const r10 = salaryBenchmark({ role: "exploration-geologist", country: "SN", yearsExperience: 10 });
    if (!isToolError(r10)) expect(r10.median).toBe(2_430_000); // ×1.3
  });
  it("ancrage sourcé : géologue SN à 5 ans ≈ médiane Paylab (≈ 2,15 M/an)", () => {
    const r = salaryBenchmark({ role: "mine-geologist", country: "SN", yearsExperience: 5 });
    if (!isToolError(r)) {
      expect(Math.abs(r.median - 179_260 * 12)).toBeLessThan(25_000);
      expect(r.reliability).toBe("moyenne");
    }
  });
  it("les métiers hors géologie sont signalés à fiabilité faible", () => {
    const r = salaryBenchmark({ role: "cfo-mining", country: "CI", yearsExperience: 10 });
    if (!isToolError(r)) expect(r.reliability).toBe("faible");
  });
  it("applique le coefficient pays et donne le multiple du SMIG quand il existe", () => {
    const sn = salaryBenchmark({ role: "exploration-geologist", country: "SN", yearsExperience: 5 });
    const ml = salaryBenchmark({ role: "exploration-geologist", country: "ML", yearsExperience: 5 });
    const gn = salaryBenchmark({ role: "exploration-geologist", country: "GN", yearsExperience: 5 });
    if (!isToolError(sn) && !isToolError(ml) && !isToolError(gn)) {
      expect(ml.median).toBeLessThan(sn.median);
      expect(sn.smig?.multiple).toBeGreaterThan(1);
      expect(gn.smig).toBeUndefined();
    }
  });
  it("rejette métier/pays inconnus et ancienneté hors bornes", () => {
    expect(isToolError(salaryBenchmark({ role: "x", country: "SN", yearsExperience: 5 }))).toBe(true);
    expect(isToolError(salaryBenchmark({ role: "cfo-mining", country: "US", yearsExperience: 5 }))).toBe(true);
    expect(isToolError(salaryBenchmark({ role: "cfo-mining", country: "SN", yearsExperience: 80 }))).toBe(true);
    expect(isToolError(salaryBenchmark({ role: "cfo-mining", country: "SN", yearsExperience: -1 }))).toBe(true);
  });
  it("chaque métier appartient à une discipline connue", () => {
    const known = new Set(DISCIPLINES.map((d) => d.slug));
    expect(ROLES.every((r) => known.has(r.discipline))).toBe(true);
  });
});
