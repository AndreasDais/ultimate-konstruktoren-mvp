/**
 * Pausebrytar for nye KI-berekningar.
 *
 * Pilar er lagt på is (23.12.2026). Når brytaren er på, skal ingen rute kalle
 * Anthropic. Lagra rapportar kan framleis opnast og eksporterast.
 * Set til false og rull ut på nytt for å opne att.
 */
export const CALCULATIONS_PAUSED: boolean = true;

export type PauseLanguage = "en" | "nb" | "nn";

const PAUSE_MESSAGE: Record<PauseLanguage, string> = {
  en: "Pilar is paused. New calculations are not available right now. Existing reports can still be opened.",
  nb: "Pilar er satt på pause. Nye beregninger er ikke tilgjengelige nå. Eksisterende rapporter kan fortsatt åpnes.",
  nn: "Pilar er sett på pause. Nye berekningar er ikkje tilgjengelege no. Eksisterande rapportar kan framleis opnast.",
};

export function calculationPauseMessage(language: PauseLanguage): string {
  return PAUSE_MESSAGE[language];
}

/** Same val som resten av appen: intl-modus gir engelsk, elles nb/nn. */
export function pauseLanguageFrom(
  uiMode: string | undefined,
  locale: string | undefined,
): PauseLanguage {
  if (uiMode === "intl") return "en";
  return locale === "nn" ? "nn" : "nb";
}

const STARTS_CALCULATION = new Set([
  "/api/input-agent",
  "/api/init-run",
  "/api/agent-a",
  "/api/agent-b",
  "/api/agent-c",
  "/api/agent-d",
]);

/**
 * Ruter som berre finst for å køyre ei ny berekning. /api/agent-e og
 * /api/explain er ikkje med: dei leverer òg lagra innhald, og stoppar sjølve
 * rett før KI-kallet.
 */
export function isPausedCalculationPath(pathname: string): boolean {
  return CALCULATIONS_PAUSED && STARTS_CALCULATION.has(pathname.replace(/\/+$/, ""));
}
