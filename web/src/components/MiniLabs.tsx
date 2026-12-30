import React, { useMemo, useState } from "react";
import type { Lang, MiniLabType } from "../types";
import { Cpu, Zap, CheckCircle2, AlertTriangle } from "lucide-react";

interface MiniLabProps {
  type: MiniLabType;
  lang: Lang;
}

export const MiniLab: React.FC<MiniLabProps> = ({ type, lang }) => {
  switch (type) {
    case "base-converter":
      return <BaseConverterLab lang={lang} />;
    case "pullup-voltage":
      return <PullUpLab lang={lang} />;
    case "gate-sandbox":
      return <GateSandboxLab lang={lang} />;
    case "truth-table-checker":
      return <TruthTableCheckerLab lang={lang} />;
    case "bjt-loadline":
      return <BjtLoadLineLab lang={lang} />;
    case "dip-4011":
      return <Dip4011Lab lang={lang} />;
    case "adder-mux":
      return <AdderMuxLab lang={lang} />;
  }
};

/* ---------- L01: Base Converter & 2's Complement ---------- */
const BaseConverterLab: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [inputBase, setInputBase] = useState<number>(10);
  const [raw, setRaw] = useState<string>("57");

  const parsed = useMemo(() => {
    const clean = raw.trim().toUpperCase();
    if (!clean) return null;
    const validators: Record<number, RegExp> = {
      2: /^[01]+$/,
      8: /^[0-7]+$/,
      10: /^[0-9]+$/,
      16: /^[0-9A-F]+$/
    };
    if (!validators[inputBase].test(clean)) return NaN;
    const val = parseInt(clean, inputBase);
    return Number.isSafeInteger(val) && val <= 65535 ? val : NaN;
  }, [raw, inputBase]);

  const bin8 = parsed !== null && !Number.isNaN(parsed) && parsed <= 255
    ? parsed.toString(2).padStart(8, "0")
    : null;
  const onesComp = bin8 ? bin8.split("").map((b) => (b === "0" ? "1" : "0")).join("") : null;
  const twosComp = parsed !== null && !Number.isNaN(parsed) && parsed <= 255
    ? ((~parsed + 1) & 0xff).toString(2).padStart(8, "0")
    : null;

  return (
    <div className="neu-card" style={{ padding: 22 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
        <span className="badge badge-blue"><Cpu size={14} /> {lang === "ar" ? "أداة تفاعلية • محوّل الأنظمة العددية" : "Interactive Tool • Base Converter"}</span>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 16 }}>
        {[10, 2, 8, 16].map((b) => (
          <button
            key={b}
            type="button"
            className={`btn-neu ${inputBase === b ? "active" : ""}`}
            onClick={() => {
              if (parsed !== null && !Number.isNaN(parsed)) {
                setRaw(parsed.toString(b).toUpperCase());
              }
              setInputBase(b);
            }}
          >
            {b === 10 ? "Decimal (10)" : b === 2 ? "Binary (2)" : b === 8 ? "Octal (8)" : "Hex (16)"}
          </button>
        ))}
      </div>
      <input
        className="neu-input mono"
        value={raw}
        onChange={(e) => setRaw(e.target.value)}
        placeholder={lang === "ar" ? "أدخل رقماً صحيحاً (حتى 65535)..." : "Enter an integer (up to 65535)..."}
      />
      {Number.isNaN(parsed) ? (
        <p style={{ color: "var(--danger)", marginTop: 12, fontWeight: 700 }}>
          {lang === "ar" ? "الرقم غير صالح لهذا الأساس (أو أكبر من 65535)." : "Invalid digits for this base (or > 65535)."}
        </p>
      ) : parsed !== null ? (
        <>
          <div className="grid-4" style={{ marginTop: 16 }}>
            {[
              { label: "Decimal (10)", val: parsed.toString(10) },
              { label: "Binary (2)", val: parsed.toString(2) },
              { label: "Octal (8)", val: parsed.toString(8) },
              { label: "Hex (16)", val: parsed.toString(16).toUpperCase() }
            ].map((item) => (
              <div key={item.label} className="neu-inset" style={{ padding: 12, textAlign: "center" }}>
                <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: 700 }}>{item.label}</div>
                <div className="mono" style={{ fontSize: "1.1rem", fontWeight: 800, marginTop: 4, color: "var(--blue-1)" }}>{item.val}</div>
              </div>
            ))}
          </div>
          {bin8 && (
            <div className="grid-3" style={{ marginTop: 12 }}>
              <div className="neu-sm" style={{ padding: 10, textAlign: "center" }}>
                <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>8-bit Binary</div>
                <div className="mono" style={{ fontWeight: 700 }}>{bin8}</div>
              </div>
              <div className="neu-sm" style={{ padding: 10, textAlign: "center" }}>
                <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>1's Complement</div>
                <div className="mono" style={{ fontWeight: 700 }}>{onesComp}</div>
              </div>
              <div className="neu-sm" style={{ padding: 10, textAlign: "center" }}>
                <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>2's Complement</div>
                <div className="mono" style={{ fontWeight: 700, color: "var(--success)" }}>{twosComp}</div>
              </div>
            </div>
          )}
        </>
      ) : null}
    </div>
  );
};

/* ---------- L02: Pull-Up / Pull-Down Voltage Calculator ---------- */
const PullUpLab: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [supply, setSupply] = useState<5 | 9>(5);
  const [mode, setMode] = useState<"pull-up" | "pull-down">("pull-up");
  const [pressed, setPressed] = useState<boolean>(false);
  const [rKohm, setRKohm] = useState<number>(10);
  const [leakUa, setLeakUa] = useState<number>(40);

  const lowMax = supply === 5 ? 2 : 3;
  const highMin = supply === 5 ? 3 : 6;

  const vin = useMemo(() => {
    if (mode === "pull-up") {
      if (pressed) return 0;
      return Math.max(0, supply - (leakUa * 1e-6) * (rKohm * 1e3));
    } else {
      if (pressed) return supply;
      return Math.min(supply, (leakUa * 1e-6) * (rKohm * 1e3));
    }
  }, [supply, mode, pressed, rKohm, leakUa]);

  const pressedCurrentMa = supply / rKohm;
  const pressedPowerMw = (supply * supply) / rKohm;
  const level = vin < lowMax ? "0" : vin > highMin ? "1" : "undefined";

  return (
    <div className="neu-card" style={{ padding: 22 }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 10, marginBottom: 14 }}>
        <span className="badge badge-blue"><Zap size={14} /> {lang === "ar" ? "أداة تفاعلية • حاسبة Pull-up / Pull-down" : "Interactive Tool • Pull-Up / Pull-Down Calculator"}</span>
        <div style={{ display: "flex", gap: 8 }}>
          <button type="button" className={`btn-neu ${supply === 5 ? "active" : ""}`} onClick={() => setSupply(5)}>5V</button>
          <button type="button" className={`btn-neu ${supply === 9 ? "active" : ""}`} onClick={() => setSupply(9)}>9V</button>
        </div>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 16 }}>
        <button type="button" className={`btn-neu ${mode === "pull-up" ? "active" : ""}`} onClick={() => setMode("pull-up")}>Pull-Up</button>
        <button type="button" className={`btn-neu ${mode === "pull-down" ? "active" : ""}`} onClick={() => setMode("pull-down")}>Pull-Down</button>
        <button type="button" className={pressed ? "btn-primary" : "btn-neu"} onClick={() => setPressed((p) => !p)}>
          {pressed ? (lang === "ar" ? "الزر: مضغوط (Pressed)" : "Button: Pressed") : (lang === "ar" ? "الزر: حر (Released)" : "Button: Released")}
        </button>
      </div>

      <div className="grid-2" style={{ marginBottom: 16 }}>
        <label className="neu-inset" style={{ padding: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", fontWeight: 700 }}>
            <span>{lang === "ar" ? "قيمة المقاومة R" : "Resistor R"}</span>
            <span className="mono">{rKohm} kΩ</span>
          </div>
          <input type="range" min={1} max={100} step={1} value={rKohm} onChange={(e) => setRKohm(Number(e.target.value))} style={{ width: "100%", marginTop: 8 }} />
        </label>
        <label className="neu-inset" style={{ padding: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", fontWeight: 700 }}>
            <span>{lang === "ar" ? "تيار تسرب الدخل I_in" : "Input Current I_in"}</span>
            <span className="mono">{leakUa} μA</span>
          </div>
          <input type="range" min={0} max={80} step={5} value={leakUa} onChange={(e) => setLeakUa(Number(e.target.value))} style={{ width: "100%", marginTop: 8 }} />
        </label>
      </div>

      <div className="grid-4">
        <div className="neu-sm" style={{ padding: 12, textAlign: "center" }}>
          <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>Vin</div>
          <div className="mono" style={{ fontSize: "1.15rem", fontWeight: 800 }}>{vin.toFixed(2)} V</div>
        </div>
        <div className="neu-sm" style={{ padding: 12, textAlign: "center" }}>
          <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{lang === "ar" ? "المستوى المنطقي" : "Logic Level"}</div>
          <div style={{ marginTop: 4 }}>
            <span className={`badge ${level === "1" ? "badge-green" : level === "0" ? "badge-blue" : "badge-amber"}`}>
              {level === "undefined" ? "Undefined!" : `Logic ${level}`}
            </span>
          </div>
        </div>
        <div className="neu-sm" style={{ padding: 12, textAlign: "center" }}>
          <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{lang === "ar" ? "تيار الضغط" : "Pressed I"}</div>
          <div className="mono" style={{ fontSize: "1.05rem", fontWeight: 800 }}>{pressedCurrentMa.toFixed(2)} mA</div>
        </div>
        <div className="neu-sm" style={{ padding: 12, textAlign: "center" }}>
          <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{lang === "ar" ? "قدرة الضغط" : "Pressed P"}</div>
          <div className="mono" style={{ fontSize: "1.05rem", fontWeight: 800 }}>{pressedPowerMw.toFixed(2)} mW</div>
        </div>
      </div>
    </div>
  );
};

/* ---------- L03: Logic Gate Sandbox ---------- */
type GateName = "AND" | "OR" | "NOT" | "BUF" | "NAND" | "NOR" | "XOR" | "XNOR";

const GATE_INFO: Record<GateName, { expr: string; fn: (a: number, b: number) => number; unary?: boolean }> = {
  AND: { expr: "X = A · B", fn: (a, b) => a & b },
  OR: { expr: "X = A + B", fn: (a, b) => a | b },
  NOT: { expr: "X = A'", fn: (a) => (a ? 0 : 1), unary: true },
  BUF: { expr: "X = A", fn: (a) => a, unary: true },
  NAND: { expr: "X = (A · B)'", fn: (a, b) => (a & b ? 0 : 1) },
  NOR: { expr: "X = (A + B)'", fn: (a, b) => (a | b ? 0 : 1) },
  XOR: { expr: "X = A ⊕ B", fn: (a, b) => a ^ b },
  XNOR: { expr: "X = (A ⊕ B)'", fn: (a, b) => (a ^ b ? 0 : 1) }
};

const GateSandboxLab: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [gate, setGate] = useState<GateName>("NAND");
  const [a, setA] = useState<number>(1);
  const [b, setB] = useState<number>(1);
  const info = GATE_INFO[gate];
  const out = info.fn(a, b);
  const rows = info.unary ? [[0], [1]] : [[0, 0], [0, 1], [1, 0], [1, 1]];

  return (
    <div className="neu-card" style={{ padding: 22 }}>
      <div style={{ marginBottom: 14 }}>
        <span className="badge badge-blue"><Cpu size={14} /> {lang === "ar" ? "أداة تفاعلية • محاكي البوابات المنطقية" : "Interactive Tool • Logic Gate Sandbox"}</span>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
        {(Object.keys(GATE_INFO) as GateName[]).map((g) => (
          <button key={g} type="button" className={`btn-neu mono ${gate === g ? "active" : ""}`} onClick={() => setGate(g)}>
            {g}
          </button>
        ))}
      </div>
      <div className="grid-2" style={{ alignItems: "center" }}>
        <div className="neu-inset" style={{ padding: 18, display: "flex", flexDirection: "column", gap: 14, alignItems: "center" }}>
          <div className="mono" style={{ fontWeight: 800, color: "var(--blue-1)", fontSize: "1.1rem" }}>{gate}: {info.expr}</div>
          <div style={{ display: "flex", gap: 12 }}>
            <button type="button" className={a ? "btn-primary mono" : "btn-neu mono"} onClick={() => setA(a ? 0 : 1)}>A = {a}</button>
            {!info.unary && (
              <button type="button" className={b ? "btn-primary mono" : "btn-neu mono"} onClick={() => setB(b ? 0 : 1)}>B = {b}</button>
            )}
          </div>
          <div className="neu-sm" style={{ padding: "12px 24px", textAlign: "center" }}>
            <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{lang === "ar" ? "الخرج (Output X)" : "Output X"}</div>
            <div className="mono" style={{ fontSize: "1.6rem", fontWeight: 800, color: out ? "var(--success)" : "var(--danger)" }}>
              {out} ({out ? "HIGH" : "LOW"})
            </div>
          </div>
        </div>
        <div className="data-table-wrap">
          <table className="data-table mono">
            <thead>
              <tr>
                <th>A</th>
                {!info.unary && <th>B</th>}
                <th>X ({gate})</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => {
                const isActive = info.unary ? r[0] === a : r[0] === a && r[1] === b;
                const val = info.fn(r[0], r[1] ?? 0);
                return (
                  <tr key={i} style={{ background: isActive ? "var(--blue-soft)" : undefined, fontWeight: isActive ? 800 : 500 }}>
                    <td>{r[0]}</td>
                    {!info.unary && <td>{r[1]}</td>}
                    <td style={{ color: val ? "var(--success)" : "var(--text-muted)" }}>{val}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

/* ---------- L04: Boolean Truth-Table Equivalence Checker ---------- */
function evalBoolExpr(expr: string, vars: Record<string, number>): number {
  let s = expr.replace(/\s+/g, "").toUpperCase();
  if (!s || /[^A-C01'()*+^]/.test(s)) throw new Error("Invalid");
  // Insert implicit AND between adjacent tokens: AB, A(, )A, 'A, '(, 1A
  s = s.replace(/([A-C01')]+)(?=[A-C01(])/g, (m) => m); // handled below cleanly
  let out = "";
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    const next = s[i + 1];
    out += c;
    if (next) {
      const prevEnds = /[A-C01')]/.test(c);
      const nextStarts = /[A-C01(]/.test(next);
      if (prevEnds && nextStarts) out += "*";
    }
  }
  // Recursive descent parser: OR (+) -> XOR (^) -> AND (*) -> POSTFIX NOT (') -> ATOM
  let pos = 0;
  const parseOr = (): number => {
    let v = parseXor();
    while (out[pos] === "+") { pos++; v = v | parseXor(); }
    return v;
  };
  const parseXor = (): number => {
    let v = parseAnd();
    while (out[pos] === "^") { pos++; v = v ^ parseAnd(); }
    return v;
  };
  const parseAnd = (): number => {
    let v = parsePostfix();
    while (out[pos] === "*") { pos++; v = v & parsePostfix(); }
    return v;
  };
  const parsePostfix = (): number => {
    let v = parseAtom();
    while (out[pos] === "'") { pos++; v = v ? 0 : 1; }
    return v;
  };
  const parseAtom = (): number => {
    const ch = out[pos];
    if (ch === "(") {
      pos++;
      const v = parseOr();
      if (out[pos] !== ")") throw new Error("Unclosed");
      pos++;
      return v;
    }
    if (ch === "0" || ch === "1") { pos++; return Number(ch); }
    if (ch === "A" || ch === "B" || ch === "C") { pos++; return vars[ch]; }
    throw new Error("Unexpected");
  };
  const res = parseOr();
  if (pos !== out.length) throw new Error("Trailing");
  return res;
}

const PRESETS = [
  { label: "Redundant Literal", e1: "A + A'B", e2: "A + B" },
  { label: "De Morgan", e1: "(AB)'", e2: "A' + B'" },
  { label: "Consensus", e1: "AB + A'C + BC", e2: "AB + A'C" },
  { label: "L04 Problem 4", e1: "A'C' + ABC + AC'", e2: "C' + AB" }
];

const TruthTableCheckerLab: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [e1, setE1] = useState("A + A'B");
  const [e2, setE2] = useState("A + B");

  const result = useMemo(() => {
    try {
      const usesC = /C/i.test(e1 + e2);
      const combos = usesC
        ? [[0,0,0],[0,0,1],[0,1,0],[0,1,1],[1,0,0],[1,0,1],[1,1,0],[1,1,1]]
        : [[0,0,0],[0,1,0],[1,0,0],[1,1,0]];
      const rows = combos.map(([A, B, C]) => {
        const r1 = evalBoolExpr(e1, { A, B, C });
        const r2 = evalBoolExpr(e2, { A, B, C });
        return { A, B, C, r1, r2, match: r1 === r2 };
      });
      return { ok: true as const, usesC, rows, equivalent: rows.every((r) => r.match) };
    } catch {
      return { ok: false as const };
    }
  }, [e1, e2]);

  return (
    <div className="neu-card" style={{ padding: 22 }}>
      <div style={{ marginBottom: 12 }}>
        <span className="badge badge-blue"><Cpu size={14} /> {lang === "ar" ? "أداة تفاعلية • مدقّق التكافؤ بجدول الحقيقة" : "Interactive Tool • Boolean Truth-Table Checker"}</span>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 14 }}>
        {PRESETS.map((p) => (
          <button key={p.label} type="button" className="btn-neu" onClick={() => { setE1(p.e1); setE2(p.e2); }}>{p.label}</button>
        ))}
      </div>
      <div className="grid-2" style={{ marginBottom: 14 }}>
        <div>
          <label style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--text-muted)" }}>F₁ (A, B, C | +, *, ', ^)</label>
          <input className="neu-input mono" style={{ marginTop: 4 }} value={e1} onChange={(e) => setE1(e.target.value)} />
        </div>
        <div>
          <label style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--text-muted)" }}>F₂</label>
          <input className="neu-input mono" style={{ marginTop: 4 }} value={e2} onChange={(e) => setE2(e.target.value)} />
        </div>
      </div>

      {!result.ok ? (
        <p style={{ color: "var(--danger)", fontWeight: 700 }}>
          {lang === "ar" ? "صيغة غير صالحة — استخدم A, B, C والعمليات + و * و ' والأقواس." : "Invalid syntax — use A, B, C with +, *, ', ^, and parentheses."}
        </p>
      ) : (
        <>
          <div style={{ marginBottom: 12 }}>
            {result.equivalent ? (
              <span className="badge badge-green"><CheckCircle2 size={15} /> {lang === "ar" ? "متكافئان 100% بالاستقراء التام (Perfect Induction ✓)" : "100% Equivalent by Perfect Induction ✓"}</span>
            ) : (
              <span className="badge badge-red"><AlertTriangle size={15} /> {lang === "ar" ? "غير متكافئين — لاحظ الصفوف المختلفة" : "Not Equivalent — see highlighted rows"}</span>
            )}
          </div>
          <div className="data-table-wrap">
            <table className="data-table mono">
              <thead>
                <tr>
                  <th>A</th><th>B</th>{result.usesC && <th>C</th>}<th>F₁</th><th>F₂</th>
                </tr>
              </thead>
              <tbody>
                {result.rows.map((r, i) => (
                  <tr key={i} style={{ background: !r.match ? "var(--danger-bg)" : undefined }}>
                    <td>{r.A}</td><td>{r.B}</td>{result.usesC && <td>{r.C}</td>}<td>{r.r1}</td><td>{r.r2}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};

/* ---------- L05: BJT DC Load-Line Slider ---------- */
const BjtLoadLineLab: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [vcc, setVcc] = useState(10);
  const [rcK, setRcK] = useState(1);
  const [beta, setBeta] = useState(200);
  const [rbK, setRbK] = useState(47);
  const [vin, setVin] = useState(5);

  const icSatMa = vcc / rcK;
  const ibMinUa = (icSatMa * 1000) / beta;
  const rbMaxK = vin > 0.7 ? ((vin - 0.7) / (ibMinUa * 1e-6)) / 1000 : 0;

  let region: "Cut-off" | "Active" | "Saturation" = "Cut-off";
  let ibUa = 0;
  let icMa = 0;
  let vce = vcc;

  if (vin < 0.7) {
    region = "Cut-off";
    ibUa = 0;
    icMa = 0;
    vce = vcc;
  } else {
    ibUa = ((vin - 0.7) / (rbK * 1000)) * 1e6;
    const icCalc = (beta * ibUa) / 1000;
    if (icCalc >= icSatMa) {
      region = "Saturation";
      vce = 0.2;
      icMa = Math.max(0, (vcc - vce) / rcK);
    } else {
      region = "Active";
      icMa = icCalc;
      vce = Math.max(0.2, vcc - icMa * rcK);
    }
  }
  const powerMw = vce * icMa;

  // Map Q-point onto SVG line from (55, 25) to (315, 145)
  const fracVce = Math.min(1, Math.max(0, vce / vcc));
  const qx = 55 + fracVce * 260;
  const qy = 25 + fracVce * 120;

  return (
    <div className="neu-card" style={{ padding: 22 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, marginBottom: 14 }}>
        <span className="badge badge-blue"><Zap size={14} /> {lang === "ar" ? "أداة تفاعلية • محاكي خط الحمل BJT" : "Interactive Tool • BJT DC Load-Line Simulator"}</span>
        <span className={`badge ${region === "Saturation" ? "badge-green" : region === "Cut-off" ? "badge-red" : "badge-amber"}`}>
          {region === "Saturation" ? (lang === "ar" ? "تشبع (Saturation — ON)" : "Saturation (ON)") : region === "Cut-off" ? (lang === "ar" ? "قطع (Cut-off — OFF)" : "Cut-off (OFF)") : (lang === "ar" ? "المنطقة الفعالة (Active)" : "Active Region")}
        </span>
      </div>

      <div className="grid-2" style={{ alignItems: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[
            { label: "Vin (V)", val: vin, min: 0, max: 10, step: 0.5, set: setVin },
            { label: "VCC (V)", val: vcc, min: 5, max: 20, step: 1, set: setVcc },
            { label: "RC (kΩ)", val: rcK, min: 0.5, max: 5, step: 0.5, set: setRcK },
            { label: "RB (kΩ)", val: rbK, min: 5, max: 200, step: 5, set: setRbK },
            { label: "β (hFE)", val: beta, min: 50, max: 300, step: 10, set: setBeta }
          ].map((s) => (
            <label key={s.label} className="neu-inset" style={{ padding: "8px 12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.82rem", fontWeight: 700 }}>
                <span className="mono">{s.label}</span>
                <span className="mono" style={{ color: "var(--blue-1)" }}>{s.val}</span>
              </div>
              <input type="range" min={s.min} max={s.max} step={s.step} value={s.val} onChange={(e) => s.set(Number(e.target.value))} style={{ width: "100%" }} />
            </label>
          ))}
        </div>

        <div>
          <div dir="ltr" className="neu-inset diagram-ltr-wrap" style={{ padding: 12, marginBottom: 12, direction: "ltr" }}>
            <svg direction="ltr" viewBox="0 0 360 175" preserveAspectRatio="xMidYMid meet" style={{ width: "100%", height: "auto", direction: "ltr" }}>
              <line x1="55" y1="145" x2="335" y2="145" stroke="currentColor" strokeWidth="2" />
              <line x1="55" y1="18" x2="55" y2="145" stroke="currentColor" strokeWidth="2" />
              <line x1="55" y1="25" x2="315" y2="145" stroke="#0EA5E9" strokeWidth="3" />
              <circle cx={qx} cy={qy} r="7.5" fill={region === "Saturation" ? "#059669" : region === "Cut-off" ? "#DC2626" : "#D97706"} stroke="#fff" strokeWidth="2" />
              <text x="50" y="28" textAnchor="end" fill="#059669" fontSize="10" fontWeight="700">{icSatMa.toFixed(1)}mA</text>
              <text x="315" y="162" textAnchor="middle" fill="#DC2626" fontSize="10" fontWeight="700">{vcc}V</text>
              <text x={Math.min(245, qx + 10)} y={Math.max(24, qy - 10)} textAnchor="start" fill="currentColor" fontSize="10.5" fontWeight="800">Q ({vce.toFixed(1)}V, {icMa.toFixed(1)}mA)</text>
            </svg>
          </div>
          <div className="grid-2" style={{ gap: 10 }}>
            <div className="neu-sm" style={{ padding: 10, textAlign: "center" }}>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>IB / IB(min)</div>
              <div className="mono" style={{ fontWeight: 800, fontSize: "0.92rem" }}>{ibUa.toFixed(0)} / {ibMinUa.toFixed(0)} μA</div>
            </div>
            <div className="neu-sm" style={{ padding: 10, textAlign: "center" }}>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>RB(max) / P</div>
              <div className="mono" style={{ fontWeight: 800, fontSize: "0.92rem" }}>{rbMaxK.toFixed(1)} kΩ • {powerMw.toFixed(1)} mW</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------- L06: 4011 DIP-14 Interactive Pinout ---------- */
const PIN_4011: Record<number, { fn: string; ar: string; role: "power" | "gnd" | "in" | "out" }> = {
  1: { fn: "Gate A — Input 1", ar: "البوابة A — مدخل 1", role: "in" },
  2: { fn: "Gate A — Input 2", ar: "البوابة A — مدخل 2", role: "in" },
  3: { fn: "Gate A — Output (1·2)'", ar: "البوابة A — خرج (1·2)'", role: "out" },
  4: { fn: "Gate B — Output (5·6)'", ar: "البوابة B — خرج (5·6)'", role: "out" },
  5: { fn: "Gate B — Input 1", ar: "البوابة B — مدخل 1", role: "in" },
  6: { fn: "Gate B — Input 2", ar: "البوابة B — مدخل 2", role: "in" },
  7: { fn: "VSS (0 V / Ground)", ar: "الأرضي VSS (0 V)", role: "gnd" },
  8: { fn: "Gate C — Input 1", ar: "البوابة C — مدخل 1", role: "in" },
  9: { fn: "Gate C — Input 2", ar: "البوابة C — مدخل 2", role: "in" },
  10: { fn: "Gate C — Output (8·9)'", ar: "البوابة C — خرج (8·9)'", role: "out" },
  11: { fn: "Gate D — Output (12·13)'", ar: "البوابة D — خرج (12·13)'", role: "out" },
  12: { fn: "Gate D — Input 1", ar: "البوابة D — مدخل 1", role: "in" },
  13: { fn: "Gate D — Input 2", ar: "البوابة D — مدخل 2", role: "in" },
  14: { fn: "VDD (+Supply)", ar: "التغذية الموجبة VDD", role: "power" }
};

const Dip4011Lab: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [selectedPin, setSelectedPin] = useState<number>(14);
  const info = PIN_4011[selectedPin];
  const opp = 14 + 1 - selectedPin;

  return (
    <div className="neu-card" style={{ padding: 22 }}>
      <div style={{ marginBottom: 14 }}>
        <span className="badge badge-blue"><Cpu size={14} /> {lang === "ar" ? "أداة تفاعلية • فاحص أرجل الشريحة 4011 (DIP-14)" : "Interactive Tool • CD4011 DIP-14 Pinout Explorer"}</span>
      </div>
      <p style={{ fontSize: "0.88rem", color: "var(--text-muted)", marginTop: 0 }}>
        {lang === "ar" ? "اضغط على أي رجل من 1 إلى 14 لمعرفة وظيفتها والرجل المقابلة لها (N + 1 − p):" : "Click any pin (1–14) to inspect its function and opposite pin (N + 1 − p):"}
      </p>
      <div className="neu-inset" style={{ padding: 16, overflowX: "auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, minmax(40px, 1fr))", gap: 8, marginBottom: 10 }}>
          {[14, 13, 12, 11, 10, 9, 8].map((p) => (
            <button key={p} type="button" onClick={() => setSelectedPin(p)} className={`btn-neu mono ${selectedPin === p ? "active" : ""}`} style={{ padding: "8px 4px" }}>
              {p}
            </button>
          ))}
        </div>
        <div style={{ textAlign: "center", padding: "14px 10px", borderRadius: 12, background: "var(--blue-soft)", fontWeight: 800, marginBottom: 10 }} className="mono">
          ◐ CD4011 CMOS Quad 2-Input NAND (Notch Left)
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, minmax(40px, 1fr))", gap: 8 }}>
          {[1, 2, 3, 4, 5, 6, 7].map((p) => (
            <button key={p} type="button" onClick={() => setSelectedPin(p)} className={`btn-neu mono ${selectedPin === p ? "active" : ""}`} style={{ padding: "8px 4px" }}>
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="grid-2" style={{ marginTop: 14 }}>
        <div className="neu-sm" style={{ padding: 14 }}>
          <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{lang === "ar" ? `وظيفة الرجل ${selectedPin}` : `Pin ${selectedPin} Function`}</div>
          <div style={{ fontWeight: 800, fontSize: "1.02rem", marginTop: 4, color: "var(--blue-1)" }}>
            {lang === "ar" ? info.ar : info.fn}
          </div>
        </div>
        <div className="neu-sm" style={{ padding: 14 }}>
          <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{lang === "ar" ? "الرجل المقابلة (N + 1 − p)" : "Opposite Pin (N + 1 − p)"}</div>
          <div className="mono" style={{ fontWeight: 800, fontSize: "1.02rem", marginTop: 4, color: "var(--success)" }}>
            14 + 1 − {selectedPin} = Pin {opp}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------- L07: Full Adder & 4:1 MUX Lab ---------- */
const AdderMuxLab: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [tab, setTab] = useState<"fa" | "mux">("fa");
  const [x, setX] = useState(1);
  const [y, setY] = useState(1);
  const [cin, setCin] = useState(0);

  const [s1, setS1] = useState(0);
  const [s0, setS0] = useState(1);
  const [inputs, setInputs] = useState([1, 0, 1, 1]);

  const sum = x ^ y ^ cin;
  const cout = (x & y) | (cin & (x ^ y));
  const selIdx = s1 * 2 + s0;
  const muxOut = inputs[selIdx];

  return (
    <div className="neu-card" style={{ padding: 22 }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 10, marginBottom: 14 }}>
        <span className="badge badge-blue"><Cpu size={14} /> {lang === "ar" ? "أداة تفاعلية • الجامع الكامل و 4:1 MUX" : "Interactive Tool • Full Adder & 4:1 MUX"}</span>
        <div style={{ display: "flex", gap: 8 }}>
          <button type="button" className={`btn-neu ${tab === "fa" ? "active" : ""}`} onClick={() => setTab("fa")}>Full Adder</button>
          <button type="button" className={`btn-neu ${tab === "mux" ? "active" : ""}`} onClick={() => setTab("mux")}>4:1 MUX (74153)</button>
        </div>
      </div>

      {tab === "fa" ? (
        <div className="grid-2" style={{ alignItems: "center" }}>
          <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
            <button type="button" className={x ? "btn-primary mono" : "btn-neu mono"} onClick={() => setX(x ? 0 : 1)}>X = {x}</button>
            <button type="button" className={y ? "btn-primary mono" : "btn-neu mono"} onClick={() => setY(y ? 0 : 1)}>Y = {y}</button>
            <button type="button" className={cin ? "btn-primary mono" : "btn-neu mono"} onClick={() => setCin(cin ? 0 : 1)}>Cin = {cin}</button>
          </div>
          <div className="grid-2">
            <div className="neu-inset" style={{ padding: 14, textAlign: "center" }}>
              <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>Sum (X ⊕ Y ⊕ Cin)</div>
              <div className="mono" style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--blue-1)" }}>{sum}</div>
            </div>
            <div className="neu-inset" style={{ padding: 14, textAlign: "center" }}>
              <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>Carry Out (Cout)</div>
              <div className="mono" style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--success)" }}>{cout}</div>
            </div>
          </div>
        </div>
      ) : (
        <div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 14, alignItems: "center" }}>
            <span style={{ fontWeight: 700, fontSize: "0.86rem" }}>Select:</span>
            <button type="button" className={s1 ? "btn-primary mono" : "btn-neu mono"} onClick={() => setS1(s1 ? 0 : 1)}>S1 = {s1}</button>
            <button type="button" className={s0 ? "btn-primary mono" : "btn-neu mono"} onClick={() => setS0(s0 ? 0 : 1)}>S0 = {s0}</button>
            <span className="badge badge-amber mono">Channel I{selIdx}</span>
          </div>
          <div className="grid-4" style={{ marginBottom: 14 }}>
            {inputs.map((v, i) => (
              <button
                key={i}
                type="button"
                className={`btn-neu mono ${selIdx === i ? "active" : ""}`}
                onClick={() => setInputs((prev) => prev.map((val, idx) => (idx === i ? (val ? 0 : 1) : val)))}
              >
                I{i} = {v}
              </button>
            ))}
          </div>
          <div className="neu-inset" style={{ padding: 14, textAlign: "center" }}>
            <span style={{ color: "var(--text-muted)", fontWeight: 700 }}>Output Y = I{selIdx} = </span>
            <span className="mono" style={{ fontSize: "1.4rem", fontWeight: 800, color: muxOut ? "var(--success)" : "var(--danger)" }}>{muxOut}</span>
          </div>
        </div>
      )}
    </div>
  );
};
