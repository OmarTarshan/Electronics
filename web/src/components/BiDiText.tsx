import React, { useMemo } from "react";
import type { Lang } from "../types";

const LTR_RUN_REGEX =
  /([A-Za-z0-9(+\-−][A-Za-z0-9₀-₉⁰-⁹ⁿ'’".,:/\\+\-−×÷=<>≤≥≈≠⊕⊙·•μΩ°→←↔()[\]\s]*[A-Za-z0-9₀-₉⁰-⁹ⁿ'’%)Ω°]|[+\-−]?[A-Za-z0-9]+[₀-₉⁰-⁹ⁿ'’]*)/g;

export function isLtrTableCell(cell: string): boolean {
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
