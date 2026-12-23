import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  calculationPauseMessage,
  isPausedCalculationPath,
  pauseLanguageFrom,
} from "@/lib/calculation-pause";

describe("calculation pause", () => {
  it.each(["input-agent", "init-run", "agent-a", "agent-b", "agent-c", "agent-d"])(
    "stoppar /api/%s, og mellomvara dekkjer ruta",
    (route) => {
      expect(isPausedCalculationPath(`/api/${route}`)).toBe(true);
      expect(isPausedCalculationPath(`/api/${route}/`)).toBe(true);
      expect(readFileSync("middleware.ts", "utf8")).toContain(`"/api/${route}",`);
    },
  );

  it.each(["/api/agent-e", "/api/explain", "/api/runs/x", "/api/rapport/x/pdf", "/rapport/x"])(
    "slepper lagra innhald gjennom: %s",
    (path) => expect(isPausedCalculationPath(path)).toBe(false),
  );

  it("sjekkar pausen før KI-kallet i ruter som òg leverer lagra innhald", () => {
    const e = readFileSync("app/api/agent-e/route.ts", "utf8");
    const calls = [...e.matchAll(/await callRapportor\(/g)];
    expect(calls).toHaveLength(2);
    for (const call of calls) {
      const before = e.slice(0, call.index);
      expect(before.lastIndexOf("if (CALCULATIONS_PAUSED)")).toBeGreaterThan(
        before.lastIndexOf("if (cachedReport)"),
      );
    }
    const x = readFileSync("app/api/explain/route.ts", "utf8");
    expect(x.indexOf("if (CALCULATIONS_PAUSED)")).toBeGreaterThan(-1);
    expect(x.indexOf("if (CALCULATIONS_PAUSED)")).toBeLessThan(x.indexOf("await explainWithLlm("));
  });

  it("vel språk som resten av appen", () => {
    expect(pauseLanguageFrom("intl", "nn")).toBe("en");
    expect(pauseLanguageFrom("no", "nn")).toBe("nn");
    expect(pauseLanguageFrom(undefined, undefined)).toBe("nb");
    expect(calculationPauseMessage("nn")).toContain("ikkje");
  });
});
