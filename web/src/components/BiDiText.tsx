import React, { useMemo } from "react";
import type { Lang } from "../types";

/**
 * Matches inline LTR runs inside Arabic text:
 * - English words/phrases with apostrophes/hyphens/slashes/parens (e.g. "1's Complement", "2's Complement", "Pull-down", "Op-Amp", "IC(sat) = VCC/RC")
 * - Numbers with subscripts/superscripts/units/operators (e.g. "(2AF)₁₆ = 687₁₀", "57₁₀ = 111001₂", "10 kΩ", "40 μA", "A + A'B = A + B", "A → B")
 */
const LTR_RUN_REGEX =
  /([A-Za-z0-9(+\-−][A-Za-z0-9₀-₉⁰-⁹ⁿ'’".,:/\\+\-−×÷=<>≤≥≈≠⊕⊙·•μΩ°→←↔()[\]\s]*[A-Za-z0-9₀-₉⁰-⁹ⁿ'’%)Ω°]|[+\-−]?[A-Za-z0-9]+[₀-₉⁰-⁹ⁿ'’]*)/g;

export function isLtrTableCell(cell: string): boolean {
  // If cell contains no Arabic letters, render it cleanly LTR
  return !/[\u0600-\u06FF]/.test(cell);
}

export const BiDiText: React.FC<{ text: string; lang?: Lang }> = React.memo(({ text, lang = "ar" }) => {
  const nodes = useMemo(() => {
    if (lang === "en" || !/[\u0600-\u06FF]/.test(text)) {
      return text;
    }
    const parts: React.ReactNode[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    LTR_RUN_REGEX.lastIndex = 0;

    while ((match = LTR_RUN_REGEX.exec(text)) !== null) {
      const start = match.index;
      const raw = match[0];
      // Trim trailing spaces outside the <bdi>
      const trimmedEnd = raw.trimEnd();
      const trimmedStart = trimmedEnd.trimStart();
      const leadSpaces = raw.length - raw.trimStart().length;
      const tokenStart = start + leadSpaces;
      const tokenEnd = tokenStart + trimmedStart.length;

      if (tokenStart > lastIndex) {
        parts.push(text.slice(lastIndex, tokenStart));
      }
      if (trimmedStart) {
        parts.push(
          <bdi key={tokenStart} dir="ltr" className="bidi-ltr">
            {trimmedStart}
          </bdi>
        );
      }
      lastIndex = tokenEnd;
    }

    if (lastIndex < text.length) {
      parts.push(text.slice(lastIndex));
    }
    return parts;
  }, [text, lang]);

  return <>{nodes}</>;
});
