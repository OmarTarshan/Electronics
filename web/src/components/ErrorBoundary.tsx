import React from "react";

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: "" };
  }

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    const msg = error instanceof Error ? error.message : String(error ?? "Unknown error");
    return { hasError: true, errorMessage: msg };
  }

  componentDidCatch(error: unknown) {
    console.error("[PHYS201 ErrorBoundary]", error);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleResetAndReload = () => {
    try {
      window.localStorage.removeItem("phys201_student_progress_v1");
      window.localStorage.removeItem("phys201_student_prefs_v1");
    } catch {
      // ignore storage errors
    }
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 20,
          background: "var(--bg, #f8fafc)",
          color: "var(--text, #0f172a)"
        }}
      >
        <div
          className="neu-card"
          style={{
            maxWidth: 460,
            width: "100%",
            padding: 24,
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            gap: 14
          }}
        >
          <h2 style={{ margin: 0, fontSize: "1.2rem", fontWeight: 800 }}>
            حدث خطأ غير متوقع أثناء تحميل الصفحة
          </h2>
          <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--text-muted, #475569)", lineHeight: 1.6 }}>
            يمكنك إعادة تحميل الصفحة أو مسح البيانات المحلية المؤقتة وإعادة التحميل بأمان.
          </p>
          {this.state.errorMessage && (
            <code
              dir="ltr"
              className="mono"
              style={{
                fontSize: "0.78rem",
                padding: "8px 10px",
                borderRadius: 8,
                background: "var(--recessed, #f1f5f9)",
                wordBreak: "break-word"
              }}
            >
              {this.state.errorMessage}
            </code>
          )}
          <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
            <button type="button" className="btn-primary" onClick={this.handleReload}>
              إعادة التحميل
            </button>
            <button type="button" className="btn-outline" onClick={this.handleResetAndReload}>
              مسح الكاش وإعادة التحميل
            </button>
          </div>
        </div>
      </div>
    );
  }
}
