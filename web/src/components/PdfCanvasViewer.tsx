import React, { useEffect, useRef, useState } from "react";
import * as pdfjsLib from "pdfjs-dist";
import type { PDFDocumentProxy, RenderTask } from "pdfjs-dist/types/src/display/api";
import type { Lang } from "../types";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Loader2,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut
} from "lucide-react";

let sharedWorker: Worker | null = null;
function ensurePdfWorker() {
  if (typeof window === "undefined") return;
  if (!sharedWorker) {
    sharedWorker = new Worker(
      new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url),
      { type: "module" }
    );
    pdfjsLib.GlobalWorkerOptions.workerPort = sharedWorker;
  }
}

interface PdfCanvasViewerProps {
  url: string;
  downloadName: string;
  accentColor?: string;
  defaultOpen?: boolean;
  lang: Lang;
}

export const PdfCanvasViewer: React.FC<PdfCanvasViewerProps> = ({
  url,
  downloadName,
  accentColor = "var(--section-accent)",
  defaultOpen = false,
  lang
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const renderTaskRef = useRef<RenderTask | null>(null);

  const [isOpen, setIsOpen] = useState<boolean>(defaultOpen);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [pageNum, setPageNum] = useState(1);
  const [numPages, setNumPages] = useState(0);
  const [scale, setScale] = useState<number | "fit">("fit");
  const [loadingDoc, setLoadingDoc] = useState(false);
  const [renderingPage, setRenderingPage] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Reset when switching lecture PDF
  useEffect(() => {
    setIsOpen(defaultOpen);
    setIsExpanded(false);
    setPdfDoc(null);
    setPageNum(1);
    setNumPages(0);
    setErrorMsg(null);
  }, [url, defaultOpen]);

  // Fetch PDF bytes ONLY when expanded (lazy-loaded!)
  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    let activeTask: ReturnType<typeof pdfjsLib.getDocument> | null = null;
    const controller = new AbortController();

    setLoadingDoc(true);
    setErrorMsg(null);
    setPdfDoc(null);
    setPageNum(1);
    setNumPages(0);

    const loadPdf = async () => {
      try {
        ensurePdfWorker();
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const buf = await res.arrayBuffer();
        const bytes = new Uint8Array(buf);
        if (
          bytes.length < 5 ||
          bytes[0] !== 0x25 ||
          bytes[1] !== 0x50 ||
          bytes[2] !== 0x44 ||
          bytes[3] !== 0x46
        ) {
          throw new Error("Invalid PDF binary");
        }
        if (cancelled) return;

        activeTask = pdfjsLib.getDocument({ data: bytes });
        const doc = await activeTask.promise;
        if (cancelled) {
          doc.cleanup();
          return;
        }
        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setLoadingDoc(false);
      } catch (err: unknown) {
        if (cancelled || (err as { name?: string })?.name === "AbortError") return;
        setErrorMsg(
          lang === "ar"
            ? "تعذّر عرض الملف مباشرة داخل الصفحة. استخدم زر «تبويب جديد» أو «تحميل» في الشريط أعلاه."
            : "Could not render the PDF inline. Use the New Tab or Download buttons in the toolbar above."
        );
        setLoadingDoc(false);
      }
    };

    loadPdf();

    return () => {
      cancelled = true;
      controller.abort();
      if (activeTask) activeTask.destroy();
    };
  }, [url, isOpen, lang]);

  useEffect(() => {
    return () => {
      if (pdfDoc) pdfDoc.cleanup();
    };
  }, [pdfDoc]);

  // Render active page to canvas
  useEffect(() => {
    if (!isOpen || !pdfDoc || !canvasRef.current) return;
    let cancelled = false;

    const renderPage = async () => {
      setRenderingPage(true);
      try {
        if (renderTaskRef.current) {
          try {
            renderTaskRef.current.cancel();
          } catch {
            // ignore
          }
          renderTaskRef.current = null;
        }

        const page = await pdfDoc.getPage(pageNum);
        if (cancelled || !canvasRef.current) return;

        const baseViewport = page.getViewport({ scale: 1 });
        let effectiveScale = 1.15;
        if (scale === "fit" && containerRef.current) {
          const availW = Math.max(280, containerRef.current.clientWidth - 28);
          effectiveScale = Math.min(2.2, availW / baseViewport.width);
        } else if (typeof scale === "number") {
          effectiveScale = scale;
        }

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale: effectiveScale });
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        canvas.width = Math.floor(viewport.width * dpr);
        canvas.height = Math.floor(viewport.height * dpr);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const task = page.render({ canvas, canvasContext: ctx, viewport });
        renderTaskRef.current = task;
        await task.promise;
      } catch (err: unknown) {
        if ((err as { name?: string })?.name !== "RenderingCancelledException" && !cancelled) {
          setErrorMsg(
            lang === "ar"
              ? "حدث خطأ أثناء رسم الصفحة. استخدم زر «تبويب جديد» في الشريط أعلاه."
              : "Error rendering page. Use the New Tab button in the toolbar above."
          );
        }
      } finally {
        if (!cancelled) setRenderingPage(false);
      }
    };

    renderPage();

    return () => {
      cancelled = true;
      if (renderTaskRef.current) {
        try {
          renderTaskRef.current.cancel();
        } catch {
          // ignore
        }
      }
    };
  }, [isOpen, pdfDoc, pageNum, scale, isExpanded, lang]);

  const zoomOut = () => setScale((s) => Math.max(0.6, +(typeof s === "number" ? s - 0.2 : 0.9).toFixed(2)));
  const zoomIn = () => setScale((s) => Math.min(2.4, +(typeof s === "number" ? s + 0.2 : 1.4).toFixed(2)));
  const zoomLabel = scale === "fit" ? (lang === "ar" ? "ملاءمة" : "Fit") : `${Math.round(scale * 100)}%`;

  return (
    <div className={`neu-card ${isExpanded && isOpen ? "pdf-fullscreen" : ""}`} style={{ overflow: "hidden" }}>
      {/* SINGLE UNIFIED TOP TOOLBAR (Zero duplicate buttons anywhere!) */}
      <div className="pdf-toolbar">
        {/* Start Side (Right in RTL): Icon + Label + Compact Show/Hide Toggle */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <FileText size={18} color={accentColor} />
            <strong style={{ fontSize: "0.94rem", color: "var(--text)" }}>
              {lang === "ar" ? "ملف المحاضرة الأصلي — PDF" : "Original Lecture PDF"}
            </strong>
          </div>
          <button
            type="button"
            className={isOpen ? "btn-outline active" : "btn-primary"}
            style={{
              padding: "5px 12px",
              fontSize: "0.82rem",
              background: isOpen ? undefined : accentColor
            }}
            onClick={() => {
              if (isOpen) setIsExpanded(false);
              setIsOpen((v) => !v);
            }}
          >
            {isOpen ? <EyeOff size={14} /> : <Eye size={14} />}
            <span>{isOpen ? (lang === "ar" ? "إخفاء" : "Hide") : (lang === "ar" ? "عرض" : "View")}</span>
          </button>
        </div>

        {/* Center (Visible ONLY when expanded): Page Nav Pill + Zoom Pill + Expand */}
        {isOpen && (
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            {/* Page Navigation Pill Group */}
            <div className="pdf-pill-group">
              <button
                type="button"
                className="pdf-pill-btn"
                disabled={loadingDoc || pageNum <= 1}
                onClick={() => setPageNum((p) => Math.max(1, p - 1))}
                title={lang === "ar" ? "الصفحة السابقة" : "Previous page"}
              >
                {lang === "ar" ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
              </button>
              <span className="mono" style={{ padding: "0 8px", fontWeight: 800, fontSize: "0.82rem" }}>
                {numPages > 0 ? `${pageNum} / ${numPages}` : "— / —"}
              </span>
              <button
                type="button"
                className="pdf-pill-btn"
                disabled={loadingDoc || pageNum >= numPages}
                onClick={() => setPageNum((p) => Math.min(numPages, p + 1))}
                title={lang === "ar" ? "الصفحة التالية" : "Next page"}
              >
                {lang === "ar" ? <ChevronLeft size={15} /> : <ChevronRight size={15} />}
              </button>
            </div>

            {/* Zoom Pill Group */}
            <div className="pdf-pill-group">
              <button type="button" className="pdf-pill-btn" onClick={zoomOut} title={lang === "ar" ? "تصغير" : "Zoom out"}>
                <ZoomOut size={14} />
              </button>
              <button
                type="button"
                className="pdf-pill-btn mono"
                style={{ padding: "0 8px", fontSize: "0.78rem", fontWeight: 800 }}
                onClick={() => setScale("fit")}
                title={lang === "ar" ? "ملاءمة العرض" : "Fit Width"}
              >
                {zoomLabel}
              </button>
              <button type="button" className="pdf-pill-btn" onClick={zoomIn} title={lang === "ar" ? "تكبير" : "Zoom in"}>
                <ZoomIn size={14} />
              </button>
            </div>

            {/* Fullscreen / Expand Toggle */}
            <button
              type="button"
              className="btn-outline"
              style={{ padding: "5px 9px" }}
              onClick={() => setIsExpanded((e) => !e)}
              title={isExpanded ? (lang === "ar" ? "تصغير العارض" : "Exit Fullscreen") : (lang === "ar" ? "توسيع العارض" : "Expand Viewer")}
            >
              {isExpanded ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
            </button>
          </div>
        )}

        {/* End Side (Left in RTL): ONE New Tab icon-button + ONE Download button */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            style={{ padding: "5px 10px", textDecoration: "none", fontSize: "0.82rem" }}
            title={lang === "ar" ? "فتح في تبويب جديد" : "Open in New Tab"}
          >
            <ExternalLink size={14} />
            <span>{lang === "ar" ? "تبويب جديد" : "New Tab"}</span>
          </a>
          <a
            href={url}
            download={downloadName}
            className="btn-primary"
            style={{ padding: "5px 12px", textDecoration: "none", fontSize: "0.82rem", background: accentColor }}
          >
            <Download size={14} />
            <span>{lang === "ar" ? "تحميل" : "Download"}</span>
          </a>
        </div>
      </div>

      {/* Canvas Viewport (rendered cleanly underneath when expanded) */}
      {isOpen && (
        <div
          ref={containerRef}
          style={{
            padding: 16,
            minHeight: isExpanded ? "calc(100vh - 80px)" : 420,
            maxHeight: isExpanded ? "calc(100vh - 80px)" : "74vh",
            overflow: "auto",
            background: "var(--recessed)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: loadingDoc || errorMsg ? "center" : "flex-start"
          }}
        >
          {loadingDoc && (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, color: "var(--text-muted)", padding: 40 }}>
              <Loader2 size={28} className="spin-icon" />
              <span style={{ fontWeight: 700 }}>{lang === "ar" ? "جاري تحميل ملف المحاضرة..." : "Loading lecture PDF..."}</span>
            </div>
          )}

          {errorMsg && !loadingDoc && (
            <p style={{ color: "var(--danger)", fontWeight: 700, textAlign: "center", maxWidth: 440, margin: 0 }}>
              {errorMsg}
            </p>
          )}

          <canvas
            ref={canvasRef}
            data-pdf-canvas="true"
            style={{
              display: loadingDoc || errorMsg ? "none" : "block",
              borderRadius: 8,
              border: "2px solid var(--border-ink)",
              boxShadow: "4px 4px 0 var(--shadow-ink)",
              background: "#ffffff",
              opacity: renderingPage ? 0.65 : 1,
              transition: "opacity 0.12s ease"
            }}
          />
        </div>
      )}
    </div>
  );
};
