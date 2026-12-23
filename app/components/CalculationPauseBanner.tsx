"use client";

import { usePathname } from "next/navigation";
import { useLocale } from "@/lib/locale-context";
import {
  CALCULATIONS_PAUSED,
  calculationPauseMessage,
  pauseLanguageFrom,
} from "@/lib/calculation-pause";
import { EN_FORCE_ROUTES, NO_FORCE_ROUTES } from "./ConditionalAppFooter";
import type { HeaderUiMode } from "./Header";

/** Pausemelding øvst på alle offentlege sider. Følgjer språkvalet i footeren. */
export default function CalculationPauseBanner({
  uiMode,
}: {
  uiMode: HeaderUiMode;
}) {
  const pathname = usePathname();
  const { locale } = useLocale();
  if (!CALCULATIONS_PAUSED || pathname.startsWith("/admin")) return null;

  const effectiveUiMode = EN_FORCE_ROUTES.has(pathname)
    ? "intl"
    : NO_FORCE_ROUTES.has(pathname)
      ? "no"
      : uiMode;

  return (
    <div
      role="status"
      className="border-b px-4 py-3 text-center text-sm print:hidden"
      style={{
        background: "var(--warn-bg)",
        borderColor: "var(--warn-border)",
        color: "var(--fg)",
      }}
    >
      {calculationPauseMessage(pauseLanguageFrom(effectiveUiMode, locale))}
    </div>
  );
}
