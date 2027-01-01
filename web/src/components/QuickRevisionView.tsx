import React, { useMemo, useState } from "react";
import type { Lang } from "../types";
import { courseData, t } from "../data";
import { MathBlock } from "./MathAndDiagrams";
import { BiDiText, isLtrTableCell } from "./BiDiText";
import { PdfCanvasViewer } from "./PdfCanvasViewer";
import { AlertTriangle, Flame, Lightbulb, Zap } from "lucide-react";

interface QuickRevisionViewProps {
  lang: Lang;
  onOpenLecture: (lectureId: string) => void;
}

export const QuickRevisionView: React.FC<QuickRevisionViewProps> = ({ lang, onOpenLecture }) => {
  const [lecFilter, setLecFilter] = useState<string>("ALL");
  const [cramOnly, setCramOnly] = useState<boolean>(false);

  const lectures = useMemo(
    () => (lecFilter === "ALL" ? courseData.lectures : courseData.lectures.filter((l) => l.id === lecFilter)),
    [lecFilter]
  );

  const activePdf = useMemo(() => {
    if (lecFilter === "ALL") {
      return {
        url: `${import.meta.env.BASE_URL}quick-revision/quick-rev-all.pdf`,
        downloadName: "PHYS201-Quick-Revision-All-7-Lectures.pdf",
        title:
          lang === "ar"
            ? "الملخص السريع الشامل ليلة الامتحان (كل المحاضرات 1–7) — PDF"
            : "Master Full-Course Quick Revision (Lectures 1–7) — PDF"
      };
    }
    const lec = courseData.lectures.find((l) => l.id === lecFilter);
    const padNum = lec ? String(lec.number).padStart(2, "0") : "01";
    return {
      url: `${import.meta.env.BASE_URL}quick-revision/quick-rev-${padNum}.pdf`,
      downloadName: `PHYS201-Lecture-${padNum}-Quick-Revision.pdf`,
      title:
        lang === "ar"
          ? `المراجعة السريعة — المحاضرة ${lec?.number ?? 1} (${lecFilter}) — PDF`
          : `Quick Revision — Lecture ${lec?.number ?? 1} (${lecFilter}) — PDF`
    };
  }, [lecFilter, lang]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {/* Header & Filter Bar */}
      <div className="neu-card" style={{ padding: 18, display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div>
            <h2 style={{ margin: "0 0 4px", fontSize: "1.28rem", display: "flex", alignItems: "center", gap: 8 }}>
              <Zap size={20} color="var(--section-accent)" />
              {lang === "ar" ? "الملخص السريع ليلة الامتحان (7 محاضرات)" : "One-Page Quick Exam Revision (All 7 Lectures)"}
            </h2>
            <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--text-muted)", fontWeight: 600 }}>
              {lang === "ar"
                ? "الخلاصة المركزة، التعريفات، المقارنات، ومصائد الامتحان لجميع المحاضرات في صفحة واحدة سريعة."
                : "High-yield summaries, definitions, comparisons, and exam traps across all 7 lectures."}
            </p>
          </div>
          <button type="button" className={cramOnly ? "btn-primary" : "btn-outline"} onClick={() => setCramOnly((c) => !c)}>
            <Flame size={15} />
            {cramOnly
              ? lang === "ar" ? "وضع الاختصار الفائق مفعّل" : "Ultra-Compact Cram ON"
              : lang === "ar" ? "تفعيل الاختصار الفائق" : "Ultra-Compact Cram"}
          </button>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <button type="button" className={`btn-outline ${lecFilter === "ALL" ? "active" : ""}`} onClick={() => setLecFilter("ALL")}>
            {lang === "ar" ? "كل المحاضرات (7)" : "All 7 Lectures"}
          </button>
          {courseData.lectures.map((l) => (
            <button key={l.id} type="button" className={`btn-outline mono ${lecFilter === l.id ? "active" : ""}`} onClick={() => setLecFilter(l.id)}>
              {l.id}
            </button>
          ))}
        </div>
      </div>

      {/* Dynamic Quick Revision PDF Viewer & Download Bar */}
      <PdfCanvasViewer
        url={activePdf.url}
        downloadName={activePdf.downloadName}
        title={activePdf.title}
        defaultOpen={false}
        lang={lang}
      />

      {/* Lecture Cram Sheets */}
      {lectures.map((lec) => {
        const lecFormulas = courseData.formulas.filter((f) => f.lectureId === lec.id);
        return (
          <section key={lec.id} className="neu-card" style={{ padding: 20, display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, paddingBottom: 10, borderBottom: "2px solid var(--border-ink)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span className="lecture-dark-pill mono">{lec.id}</span>
                <h3 style={{ margin: 0, fontSize: "1.12rem" }}><BiDiText text={t(lec.title, lang)} lang={lang} /></h3>
              </div>
              <button type="button" className="btn-outline" style={{ padding: "6px 12px", fontSize: "0.82rem" }} onClick={() => onOpenLecture(lec.id)}>
                {lang === "ar" ? "فتح المحاضرة الكاملة" : "Open Full Lecture"}
              </button>
            </div>

            {lec.callouts.map((c, idx) => (
              <div key={idx} className={`callout ${c.type}`}>
                <div style={{ display: "flex", alignItems: "center", gap: 7, fontWeight: 800, marginBottom: 4, fontSize: "0.94rem" }}>
                  {c.type === "key_idea" ? <Lightbulb size={16} /> : <AlertTriangle size={16} />}
                  <span><BiDiText text={t(c.title, lang)} lang={lang} /></span>
                </div>
                <p style={{ margin: 0, fontSize: "0.91rem", lineHeight: 1.65 }}>
                  <BiDiText text={t(c.body, lang)} lang={lang} />
                </p>
              </div>
            ))}

            <div>
              <h4 style={{ margin: "0 0 8px", color: "var(--section-accent)" }}>
                {lang === "ar" ? "النقاط الجوهرية" : "Key Takeaways"}
              </h4>
              <ul style={{ margin: 0, paddingInlineStart: 20, display: "flex", flexDirection: "column", gap: 6, lineHeight: 1.7, fontSize: "0.94rem", color: "var(--text-body)" }}>
                {lec.revision.summary.map((s, i) => (
                  <li key={i}><BiDiText text={t(s, lang)} lang={lang} /></li>
                ))}
              </ul>
            </div>

            {lecFormulas.length > 0 && (
              <div className="grid-2">
                {lecFormulas.map((f) => (
                  <div key={f.id} className="neu-sm" style={{ padding: 12 }}>
                    <div style={{ fontWeight: 800, fontSize: "0.9rem", marginBottom: 6 }}>
                      <BiDiText text={t(f.name, lang)} lang={lang} />
                    </div>
                    <MathBlock latex={f.latex} />
                  </div>
                ))}
              </div>
            )}

            <div className="callout-trap">
              <strong style={{ display: "block", marginBottom: 6 }}>
                {lang === "ar" ? "أخطاء شائعة تجنّبها في الامتحان:" : "Common Exam Mistakes:"}
              </strong>
              <ul style={{ margin: 0, paddingInlineStart: 18, fontSize: "0.9rem", lineHeight: 1.65 }}>
                {lec.revision.commonMistakes.map((m, i) => (
                  <li key={i}><BiDiText text={t(m, lang)} lang={lang} /></li>
                ))}
              </ul>
            </div>

            {!cramOnly && (
              <>
                <div className="grid-2">
                  {lec.revision.definitions.map((d, i) => (
                    <div key={i} className="neu-sm" style={{ padding: 12 }}>
                      <div className="mono" style={{ fontWeight: 800, color: "var(--section-accent)", fontSize: "0.9rem", marginBottom: 3 }}>
                        {d.term}
                      </div>
                      <div style={{ fontSize: "0.9rem", lineHeight: 1.6 }}>
                        <BiDiText text={lang === "ar" ? d.ar : d.en} lang={lang} />
                      </div>
                    </div>
                  ))}
                </div>

                {lec.revision.comparisons.map((cmp, ci) => (
                  <div key={ci}>
                    <div style={{ fontWeight: 800, fontSize: "0.94rem", marginBottom: 6 }}>
                      <BiDiText text={t(cmp.title, lang)} lang={lang} />
                    </div>
                    <div className="data-table-wrap">
                      <table className="data-table">
                        <thead>
                          <tr>
                            {(lang === "ar" ? cmp.headers.ar : cmp.headers.en).map((h, hi) => (
                              <th key={hi}><BiDiText text={h} lang={lang} /></th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {cmp.rows.map((r, ri) => (
                            <tr key={ri}>
                              {(lang === "ar" ? r.ar : r.en).map((cell, cidx) => {
                                const ltr = isLtrTableCell(cell);
                                return (
                                  <td key={cidx} dir={ltr ? "ltr" : undefined} className={ltr ? "mono" : undefined}>
                                    {ltr ? cell : <BiDiText text={cell} lang={lang} />}
                                  </td>
                                );
                              })}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
              </>
            )}
          </section>
        );
      })}
    </div>
  );
};
