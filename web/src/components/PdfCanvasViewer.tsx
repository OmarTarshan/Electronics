import React, { useCallback, useEffect, useRef, useState } from "react";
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

type PdfJsModule = typeof import("pdfjs-dist");
let pdfjsPromise: Promise<PdfJsModule> | null = null;
let sharedWorker: Worker | null = null;

async function loadPdfJs(): Promise<PdfJsModule> {
  if (!pdfjsPromise) {
    pdfjsPromise = import("pdfjs-dist");
  }
  const pdfjsLib = await pdfjsPromise;
  if (typeof window !== "undefined" && !sharedWorker) {
    try {
      sharedWorker = new Worker(
        new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url),
        { type: "module" }
      );
      pdfjsLib.GlobalWorkerOptions.workerPort = sharedWorker;
    } catch {
      // Fallback: let pdfjs-dist run without dedicated module worker on restricted WebViews
    }
  }
  return pdfjsLib;
}

interface PdfPageSlotProps {
  pdfDoc: PDFDocumentProxy;
  pageNumber: number;
  scaleMode: number | "fit";
  containerWidth: number;
  defaultAspect: number;
  scrollRoot: HTMLDivElement | null;
  registerEl: (pageNumber: number, el: HTMLDivElement | null) => void;
}

const PdfPageSlot: React.FC<PdfPageSlotProps> = React.memo(
  ({ pdfDoc, pageNumber, scaleMode, containerWidth, defaultAspect, scrollRoot, registerEl }) => {
    const slotRef = useRef<HTMLDivElement | null>(null);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const renderTaskRef = useRef<RenderTask | null>(null);

    const [shouldRender, setShouldRender] = useState(pageNumber <= 2);
    const [renderedKey, setRenderedKey] = useState<string>("");
    const [dims, setDims] = useState<{ w: number; h: number }>(() => {
      const w = Math.max(260, containerWidth - 36);
      return { w, h: Math.round(w * defaultAspect) };
    });

    // Observe when this page enters within 400px of the scroll viewport
    useEffect(() => {
      const el = slotRef.current;
      if (!el) return;
      if (shouldRender) return;

      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            setShouldRender(true);
            observer.disconnect();
          }
        },
        {
          root: scrollRoot,
          rootMargin: "400px 0px"
        }
      );

      observer.observe(el);
      return () => observer.disconnect();
    }, [scrollRoot, shouldRender]);

    // Render page with crisp HiDPI transform when visible or when zoom/width changes
    useEffect(() => {
      if (!shouldRender || !canvasRef.current) return;
      const targetKey = `${pageNumber}-${scaleMode}-${containerWidth}`;
      if (renderedKey === targetKey) return;

      let cancelled = false;

      const render = async () => {
        try {
          if (renderTaskRef.current) {
            try {
              renderTaskRef.current.cancel();
            } catch {
              // ignore cancel
            }
            renderTaskRef.current = null;
          }

          const page = await pdfDoc.getPage(pageNumber);
          if (cancelled || !canvasRef.current) return;

          const baseViewport = page.getViewport({ scale: 1 });
          const availW = Math.min(860, Math.max(260, containerWidth - 36));
          const effectiveScale =
            scaleMode === "fit"
              ? Math.min(1.65, availW / baseViewport.width)
              : scaleMode;

          const viewport = page.getViewport({ scale: effectiveScale });
          const outputScale = Math.min(window.devicePixelRatio || 1, 2);

          const cssW = Math.floor(viewport.width);
          const cssH = Math.floor(viewport.height);
          setDims({ w: cssW, h: cssH });

          const canvas = canvasRef.current;
          const ctx = canvas.getContext("2d");
          if (!ctx) return;

          canvas.width = Math.floor(viewport.width * outputScale);
          canvas.height = Math.floor(viewport.height * outputScale);
          canvas.style.width = `${cssW}px`;
          canvas.style.height = `${cssH}px`;

          ctx.direction = "ltr";
          const transform = outputScale !== 1 ? [outputScale, 0, 0, outputScale, 0, 0] : undefined;
          const task = page.render({
            canvas,
            canvasContext: ctx,
            viewport,
            transform
          });
          renderTaskRef.current = task;
          await task.promise;

          if (!cancelled) {
            setRenderedKey(targetKey);
          }
        } catch (err: unknown) {
          if ((err as { name?: string })?.name !== "RenderingCancelledException") {
            // Silently ignore cancellation; other errors leave placeholder
          }
        }
      };

      render();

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
    }, [shouldRender, pdfDoc, pageNumber, scaleMode, containerWidth, renderedKey]);

    const setRefs = useCallback(
      (el: HTMLDivElement | null) => {
        slotRef.current = el;
        registerEl(pageNumber, el);
      },
      [pageNumber, registerEl]
    );

    return (
      <div
        ref={setRefs}
        data-pdf-page={pageNumber}
        style={{
          position: "relative",
          minWidth: dims.w,
          minHeight: dims.h,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#ffffff",
          borderRadius: 8,
          border: "2px solid var(--border-ink)",
          boxShadow: "4px 4px 0 var(--shadow-ink)",
          overflow: "hidden",
          flexShrink: 0
        }}
      >
        <canvas
          ref={canvasRef}
          dir="ltr"
          data-pdf-canvas="true"
          style={{ display: "block", background: "#ffffff", direction: "ltr" }}
        />
        <span
          className="mono"
          style={{
            position: "absolute",
            bottom: 8,
            right: 10,
            padding: "2px 8px",
            borderRadius: 6,
            background: "rgba(15, 23, 42, 0.78)",
            color: "#ffffff",
            fontSize: "0.72rem",
            fontWeight: 700,
            pointerEvents: "none"
          }}
        >
          {pageNumber}
        </span>
      </div>
    );
  }
);

interface PdfCanvasViewerProps {
  url: string;
  downloadName: string;
  title?: string;
  accentColor?: string;
  defaultOpen?: boolean;
  openTrigger?: number;
  lang: Lang;
}

export const PdfCanvasViewer: React.FC<PdfCanvasViewerProps> = ({
  url,
  downloadName,
  title,
  accentColor = "var(--section-accent)",
  defaultOpen = false,
  openTrigger,
  lang
}) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const pageElsRef = useRef<Map<number, HTMLDivElement>>(new Map());

  const [isOpen, setIsOpen] = useState<boolean>(defaultOpen);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [numPages, setNumPages] = useState(0);
  const [defaultAspect, setDefaultAspect] = useState(0.65);
  const [scale, setScale] = useState<number | "fit">("fit");
  const [containerWidth, setContainerWidth] = useState(760);
  const [loadingDoc, setLoadingDoc] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const registerPageEl = useCallback((pageNum: number, el: HTMLDivElement | null) => {
    if (el) pageElsRef.current.set(pageNum, el);
    else pageElsRef.current.delete(pageNum);
  }, []);

  // Smoothly swap PDF in place without collapsing the viewer when URL changes
  useEffect(() => {
    setPdfDoc(null);
    setCurrentPage(1);
    setNumPages(0);
    setErrorMsg(null);
    pageElsRef.current.clear();
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [url]);

  // Allow parent switcher buttons to open the viewer smoothly on explicit click
  useEffect(() => {
    if (openTrigger && openTrigger > 0) {
      setIsOpen(true);
    }
  }, [openTrigger]);

  // Track scroll container width cleanly for Fit Width
  useEffect(() => {
    if (!isOpen) return;
    const el = scrollRef.current;
    if (!el) return;

    const updateWidth = () => {
      const w = el.clientWidth;
      if (w > 100) setContainerWidth(w);
    };
    updateWidth();

    const ro = new ResizeObserver(() => updateWidth());
    ro.observe(el);
    return () => ro.disconnect();
  }, [isOpen, isExpanded]);

  // Fetch PDF bytes + initialize with local standard_fonts & cmaps
  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    let activeTask: { promise: Promise<PDFDocumentProxy>; destroy: () => Promise<void> } | null = null;
    const controller = new AbortController();

    setLoadingDoc(true);
    setErrorMsg(null);
    setPdfDoc(null);
    setCurrentPage(1);
    setNumPages(0);

    const loadPdf = async () => {
      try {
        const pdfjsLib = await loadPdfJs();
        if (cancelled) return;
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

        const standardFontDataUrl = new URL("pdfjs/standard_fonts/", document.baseURI).href;
        const cMapUrl = new URL("pdfjs/cmaps/", document.baseURI).href;
        activeTask = pdfjsLib.getDocument({
          data: bytes,
          cMapUrl,
          cMapPacked: true,
          standardFontDataUrl,
          useSystemFonts: true,
          disableFontFace: false
        });
        const doc = await activeTask.promise;
        if (cancelled) {
          doc.cleanup();
          return;
        }
        // Sample page 1 aspect ratio for crisp placeholder sizing
        try {
          const p1 = await doc.getPage(1);
          const vp = p1.getViewport({ scale: 1 });
          if (!cancelled && vp.width > 0) {
            setDefaultAspect(vp.height / vp.width);
          }
        } catch {
          // fallback aspect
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

  // Auto-update current page counter as user scrolls naturally
  const handleScroll = useCallback(() => {
    const container = scrollRef.current;
    if (!container || numPages === 0) return;
    const midY = container.scrollTop + container.clientHeight * 0.35;
    let bestPage = 1;
    let bestDist = Infinity;

    pageElsRef.current.forEach((el, pNum) => {
      const top = el.offsetTop;
      const center = top + el.offsetHeight * 0.4;
      const dist = Math.abs(center - midY);
      if (dist < bestDist) {
        bestDist = dist;
        bestPage = pNum;
      }
    });
    setCurrentPage(bestPage);
  }, [numPages]);

  const jumpToPage = (targetPage: number) => {
    const clamped = Math.max(1, Math.min(numPages, targetPage));
    setCurrentPage(clamped);
    const el = pageElsRef.current.get(clamped);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const applyZoomWithScrollAnchor = (updater: (prev: "fit" | number) => "fit" | number) => {
    const el = scrollRef.current;
    const ratio = el && el.scrollHeight > 0 ? (el.scrollTop + el.clientHeight * 0.25) / el.scrollHeight : 0;
    setScale(updater);
    if (el && ratio > 0) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (scrollRef.current) {
            scrollRef.current.scrollTop = Math.max(0, ratio * scrollRef.current.scrollHeight - scrollRef.current.clientHeight * 0.25);
          }
        });
      });
    }
  };

  const zoomOut = () => applyZoomWithScrollAnchor((s) => Math.max(0.6, +(typeof s === "number" ? s - 0.15 : 0.85).toFixed(2)));
  const zoomIn = () => applyZoomWithScrollAnchor((s) => Math.min(2.2, +(typeof s === "number" ? s + 0.15 : 1.15).toFixed(2)));
  const zoomLabel = scale === "fit" ? "100%" : `${Math.round(scale * 100)}%`;

  return (
    <div className={`neu-card ${isExpanded && isOpen ? "pdf-fullscreen" : ""}`} style={{ overflow: "hidden" }}>
      {/* SINGLE STICKY UNIFIED TOP TOOLBAR */}
      <div className="pdf-toolbar">
        {/* Start Side (Right in RTL): Icon + Label + Compact Show/Hide Toggle */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <FileText size={18} color={accentColor} />
            <strong style={{ fontSize: "0.94rem", color: "var(--text)" }}>
              {title ?? (lang === "ar" ? "ملف المحاضرة الأصلي — PDF" : "Original Lecture PDF")}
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

        {/* Center (Visible ONLY when expanded): Page Nav + Zoom + Expand */}
        {isOpen && (
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <div className="pdf-pill-group">
              <button
                type="button"
                className="pdf-pill-btn"
                disabled={loadingDoc || currentPage <= 1}
                onClick={() => jumpToPage(currentPage - 1)}
                title={lang === "ar" ? "الصفحة السابقة" : "Previous page"}
              >
                {lang === "ar" ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
              </button>
              <span className="mono" style={{ padding: "0 8px", fontWeight: 800, fontSize: "0.82rem" }}>
                {numPages > 0 ? `${currentPage} / ${numPages}` : "— / —"}
              </span>
              <button
                type="button"
                className="pdf-pill-btn"
                disabled={loadingDoc || currentPage >= numPages}
                onClick={() => jumpToPage(currentPage + 1)}
                title={lang === "ar" ? "الصفحة التالية" : "Next page"}
              >
                {lang === "ar" ? <ChevronLeft size={15} /> : <ChevronRight size={15} />}
              </button>
            </div>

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

        {/* End Side (Left in RTL): ONE New Tab + ONE Download */}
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

      {/* Continuous Vertical Scroll PDF Viewport */}
      {isOpen && (
        <div
          ref={scrollRef}
          dir="ltr"
          className="pdf-viewer-canvas-wrap"
          onScroll={handleScroll}
          style={{
            position: "relative",
            direction: "ltr",
            padding: 18,
            height: isExpanded ? "90vh" : "78vh",
            minHeight: 420,
            overflowY: "auto",
            overflowX: "auto",
            background: "var(--recessed)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 18
          }}
        >
          {loadingDoc && (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, color: "var(--text-muted)", padding: 60 }}>
              <Loader2 size={28} className="spin-icon" />
              <span style={{ fontWeight: 700 }}>{lang === "ar" ? "جاري تحميل ملف المحاضرة..." : "Loading lecture PDF..."}</span>
            </div>
          )}

          {errorMsg && !loadingDoc && (
            <p style={{ color: "var(--danger)", fontWeight: 700, textAlign: "center", maxWidth: 440, margin: "40px auto" }}>
              {errorMsg}
            </p>
          )}

          {!loadingDoc &&
            !errorMsg &&
            pdfDoc &&
            Array.from({ length: numPages }, (_, idx) => idx + 1).map((pNum) => (
              <PdfPageSlot
                key={`${url}-p${pNum}`}
                pdfDoc={pdfDoc}
                pageNumber={pNum}
                scaleMode={scale}
                containerWidth={containerWidth}
                defaultAspect={defaultAspect}
                scrollRoot={scrollRef.current}
                registerEl={registerPageEl}
              />
            ))}
        </div>
      )}
    </div>
  );
};
