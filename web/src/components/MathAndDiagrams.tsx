import React, { useMemo } from "react";
import katex from "katex";

export const MathBlock: React.FC<{ latex: string; display?: boolean }> = React.memo(({ latex, display = true }) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: display,
        throwOnError: false,
        strict: false
      });
    } catch {
      return latex;
    }
  }, [latex, display]);

  if (!display) {
    return <span className="mono" dangerouslySetInnerHTML={{ __html: html }} />;
  }
  return <div className="katex-box" dangerouslySetInnerHTML={{ __html: html }} />;
});

export const CircuitDiagram: React.FC<{ id: string }> = React.memo(({ id }) => {
  switch (id) {
    case "analog-vs-digital":
      return (
        <svg viewBox="0 0 560 155" className="w-full" style={{ width: "100%", height: "auto", maxHeight: 170 }}>
          <g stroke="currentColor" strokeOpacity="0.25" strokeWidth="1">
            <line x1="20" y1="80" x2="250" y2="80" />
            <line x1="300" y1="80" x2="540" y2="80" />
          </g>
          <text x="135" y="22" textAnchor="middle" fill="#0EA5E9" fontSize="13" fontWeight="700">Analog (Continuous)</text>
          <path d="M25,80 C55,20 85,20 115,80 C145,140 175,140 205,80 C225,40 240,40 250,70" fill="none" stroke="#0EA5E9" strokeWidth="3" />
          <text x="420" y="22" textAnchor="middle" fill="#059669" fontSize="13" fontWeight="700">Digital (Discrete 0 / 1)</text>
          <path d="M305,115 H345 V45 H395 V115 H435 V45 H495 V115 H535" fill="none" stroke="#059669" strokeWidth="3" />
          <text x="370" y="38" textAnchor="middle" fill="#059669" fontSize="11" fontWeight="700">1</text>
          <text x="415" y="132" textAnchor="middle" fill="#64748B" fontSize="11" fontWeight="700">0</text>
          <text x="465" y="38" textAnchor="middle" fill="#059669" fontSize="11" fontWeight="700">1</text>
        </svg>
      );

    case "comb-vs-seq":
      return (
        <svg viewBox="0 0 580 175" style={{ width: "100%", height: "auto", maxHeight: 190 }}>
          {/* Combinational */}
          <rect x="45" y="38" width="160" height="62" rx="14" fill="rgba(16,185,129,0.12)" stroke="#0EA5E9" strokeWidth="2" />
          <text x="125" y="65" textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="700">Combinational</text>
          <text x="125" y="83" textAnchor="middle" fill="#0EA5E9" fontSize="11">Gates Only (No Memory)</text>
          <line x1="10" y1="69" x2="45" y2="69" stroke="#0EA5E9" strokeWidth="2.2" />
          <line x1="205" y1="69" x2="245" y2="69" stroke="#0EA5E9" strokeWidth="2.2" />
          <text x="20" y="58" fill="currentColor" fontSize="10">Inputs</text>
          <text x="215" y="58" fill="currentColor" fontSize="10">Outputs</text>
          {/* Sequential */}
          <rect x="335" y="25" width="165" height="54" rx="14" fill="rgba(79,70,229,0.12)" stroke="#4F46E5" strokeWidth="2" />
          <text x="417" y="56" textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="700">Combinational Gates</text>
          <rect x="355" y="106" width="125" height="44" rx="12" fill="rgba(5,150,105,0.14)" stroke="#059669" strokeWidth="2" />
          <text x="417" y="132" textAnchor="middle" fill="#059669" fontSize="12" fontWeight="700">Memory (Flip-Flops)</text>
          <line x1="295" y1="45" x2="335" y2="45" stroke="#4F46E5" strokeWidth="2.2" />
          <line x1="500" y1="52" x2="545" y2="52" stroke="#4F46E5" strokeWidth="2.2" />
          <path d="M518,52 V128 H480" fill="none" stroke="#059669" strokeWidth="2" />
          <path d="M355,128 H315 V62 H335" fill="none" stroke="#059669" strokeWidth="2" />
          <text x="417" y="166" textAnchor="middle" fill="#059669" fontSize="10.5" fontWeight="700">Feedback Loop = Sequential</text>
        </svg>
      );

    case "transfer-char":
      return (
        <svg viewBox="0 0 520 185" style={{ width: "100%", height: "auto", maxHeight: 200 }}>
          <rect x="175" y="25" width="90" height="125" fill="rgba(245,158,11,0.18)" />
          <line x1="70" y1="150" x2="460" y2="150" stroke="currentColor" strokeWidth="2" />
          <line x1="70" y1="20" x2="70" y2="150" stroke="currentColor" strokeWidth="2" />
          <path d="M70,38 H185 C215,38 225,142 260,142 H440" fill="none" stroke="#0EA5E9" strokeWidth="3.5" />
          <text x="220" y="20" textAnchor="middle" fill="#D97706" fontSize="11" fontWeight="700">Undefined (2V–3V)</text>
          <text x="445" y="168" textAnchor="end" fill="currentColor" fontSize="11" fontWeight="700">Vin (0V → 5V)</text>
          <text x="58" y="38" textAnchor="end" fill="currentColor" fontSize="11">5V</text>
          <text x="58" y="150" textAnchor="end" fill="currentColor" fontSize="11">0V</text>
          <text x="175" y="167" textAnchor="middle" fill="currentColor" fontSize="10">2V</text>
          <text x="265" y="167" textAnchor="middle" fill="currentColor" fontSize="10">3V</text>
          <text x="360" y="75" fill="#0EA5E9" fontSize="12" fontWeight="700">NOT Gate Transfer Curve</text>
        </svg>
      );

    case "pullup-pulldown":
      return (
        <svg viewBox="0 0 560 185" style={{ width: "100%", height: "auto", maxHeight: 195 }}>
          {/* Pull-down */}
          <text x="140" y="20" textAnchor="middle" fill="#0EA5E9" fontSize="13" fontWeight="700">Pull-Down (Idle = 0)</text>
          <text x="115" y="42" fill="#DC2626" fontSize="11" fontWeight="700">+5V</text>
          <line x1="125" y1="48" x2="125" y2="70" stroke="currentColor" strokeWidth="2" />
          <line x1="125" y1="70" x2="142" y2="85" stroke="#0EA5E9" strokeWidth="2.5" />
          <circle cx="125" cy="92" r="3.5" fill="#0EA5E9" />
          <line x1="125" y1="92" x2="215" y2="92" stroke="#0EA5E9" strokeWidth="2.2" />
          <text x="222" y="96" fill="currentColor" fontSize="11" fontWeight="700">To Gate In</text>
          <rect x="116" y="108" width="18" height="40" rx="4" fill="rgba(59,130,246,0.16)" stroke="#0EA5E9" strokeWidth="2" />
          <line x1="125" y1="92" x2="125" y2="108" stroke="currentColor" strokeWidth="2" />
          <line x1="125" y1="148" x2="125" y2="165" stroke="currentColor" strokeWidth="2" />
          <line x1="112" y1="165" x2="138" y2="165" stroke="currentColor" strokeWidth="2.5" />
          <text x="145" y="132" fill="currentColor" fontSize="11">10 kΩ</text>
          {/* Pull-up */}
          <text x="415" y="20" textAnchor="middle" fill="#059669" fontSize="13" fontWeight="700">Pull-Up (Idle = 1)</text>
          <text x="390" y="42" fill="#DC2626" fontSize="11" fontWeight="700">+5V</text>
          <line x1="400" y1="48" x2="400" y2="58" stroke="currentColor" strokeWidth="2" />
          <rect x="391" y="58" width="18" height="40" rx="4" fill="rgba(5,150,105,0.16)" stroke="#059669" strokeWidth="2" />
          <text x="420" y="82" fill="currentColor" fontSize="11">10 kΩ</text>
          <line x1="400" y1="98" x2="400" y2="112" stroke="currentColor" strokeWidth="2" />
          <circle cx="400" cy="112" r="3.5" fill="#059669" />
          <line x1="400" y1="112" x2="485" y2="112" stroke="#059669" strokeWidth="2.2" />
          <text x="492" y="116" fill="currentColor" fontSize="11" fontWeight="700">To Gate In</text>
          <line x1="400" y1="112" x2="400" y2="130" stroke="currentColor" strokeWidth="2" />
          <line x1="400" y1="130" x2="416" y2="145" stroke="#059669" strokeWidth="2.5" />
          <line x1="400" y1="150" x2="400" y2="165" stroke="currentColor" strokeWidth="2" />
          <line x1="387" y1="165" x2="413" y2="165" stroke="currentColor" strokeWidth="2.5" />
        </svg>
      );

    case "all-gates":
      return (
        <svg viewBox="0 0 600 135" style={{ width: "100%", height: "auto", maxHeight: 155 }}>
          {/* AND */}
          <g transform="translate(15,20)">
            <path d="M15,10 H45 A22,22 0 0,1 45,54 H15 Z" fill="rgba(14,165,233,0.12)" stroke="#0EA5E9" strokeWidth="2.2" />
            <text x="38" y="75" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700">AND (A·B)</text>
          </g>
          {/* OR */}
          <g transform="translate(130,20)">
            <path d="M12,10 Q28,32 12,54 H38 Q62,54 74,32 Q62,10 38,10 Z" fill="rgba(5,150,105,0.12)" stroke="#059669" strokeWidth="2.2" />
            <text x="44" y="75" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700">OR (A+B)</text>
          </g>
          {/* NOT */}
          <g transform="translate(245,20)">
            <polygon points="15,10 55,32 15,54" fill="rgba(217,119,6,0.12)" stroke="#D97706" strokeWidth="2.2" />
            <circle cx="61" cy="32" r="5" fill="none" stroke="#D97706" strokeWidth="2.2" />
            <text x="38" y="75" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700">NOT (A')</text>
          </g>
          {/* NAND */}
          <g transform="translate(355,20)">
            <path d="M12,10 H40 A22,22 0 0,1 40,54 H12 Z" fill="rgba(79,70,229,0.12)" stroke="#4F46E5" strokeWidth="2.2" />
            <circle cx="68" cy="32" r="5" fill="none" stroke="#4F46E5" strokeWidth="2.2" />
            <text x="42" y="75" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700">NAND (AB)'</text>
          </g>
          {/* XOR */}
          <g transform="translate(475,20)">
            <path d="M6,10 Q22,32 6,54" fill="none" stroke="#DC2626" strokeWidth="2.2" />
            <path d="M15,10 Q31,32 15,54 H40 Q64,54 76,32 Q64,10 40,10 Z" fill="rgba(220,38,38,0.12)" stroke="#DC2626" strokeWidth="2.2" />
            <text x="44" y="75" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700">XOR (A⊕B)</text>
          </g>
        </svg>
      );

    case "universal-nand-nor":
      return (
        <svg viewBox="0 0 560 120" style={{ width: "100%", height: "auto", maxHeight: 135 }}>
          <rect x="16" y="18" width="155" height="82" rx="14" fill="rgba(37,99,235,0.1)" stroke="#0EA5E9" strokeWidth="1.8" />
          <text x="93" y="45" textAnchor="middle" fill="#0EA5E9" fontSize="12" fontWeight="700">SOP (AND → OR)</text>
          <text x="93" y="66" textAnchor="middle" fill="currentColor" fontSize="11">+ Double Bubbles</text>
          <text x="93" y="85" textAnchor="middle" fill="#059669" fontSize="12" fontWeight="700">⇒ NAND → NAND</text>

          <rect x="200" y="18" width="155" height="82" rx="14" fill="rgba(79,70,229,0.1)" stroke="#4F46E5" strokeWidth="1.8" />
          <text x="277" y="45" textAnchor="middle" fill="#4F46E5" fontSize="12" fontWeight="700">POS (OR → AND)</text>
          <text x="277" y="66" textAnchor="middle" fill="currentColor" fontSize="11">+ Double Bubbles</text>
          <text x="277" y="85" textAnchor="middle" fill="#059669" fontSize="12" fontWeight="700">⇒ NOR → NOR</text>

          <rect x="384" y="18" width="160" height="82" rx="14" fill="rgba(5,150,105,0.1)" stroke="#059669" strokeWidth="1.8" />
          <text x="464" y="45" textAnchor="middle" fill="#059669" fontSize="12" fontWeight="700">Gate Count</text>
          <text x="464" y="65" textAnchor="middle" fill="currentColor" fontSize="11">NAND: NOT=1, AND=2, OR=3</text>
          <text x="464" y="84" textAnchor="middle" fill="currentColor" fontSize="11">NOR: NOT=1, OR=2, AND=3</text>
        </svg>
      );

    case "boolean-reduction":
      return (
        <svg viewBox="0 0 560 125" style={{ width: "100%", height: "auto", maxHeight: 140 }}>
          <rect x="18" y="20" width="215" height="84" rx="14" fill="rgba(220,38,38,0.09)" stroke="#DC2626" strokeWidth="1.8" />
          <text x="125" y="48" textAnchor="middle" fill="#DC2626" fontSize="13" fontWeight="700">Before: B = KD + HD</text>
          <text x="125" y="72" textAnchor="middle" fill="currentColor" fontSize="11">2 AND gates + 1 OR gate = 3 Gates</text>
          <text x="280" y="68" textAnchor="middle" fill="#0EA5E9" fontSize="22" fontWeight="800">→</text>
          <rect x="325" y="20" width="215" height="84" rx="14" fill="rgba(5,150,105,0.1)" stroke="#059669" strokeWidth="1.8" />
          <text x="432" y="48" textAnchor="middle" fill="#059669" fontSize="13" fontWeight="700">After: B = D(K + H)</text>
          <text x="432" y="72" textAnchor="middle" fill="currentColor" fontSize="11">1 OR gate + 1 AND gate = 2 Gates ✓</text>
        </svg>
      );

    case "bjt-ce-switch":
      return (
        <svg viewBox="0 0 520 190" style={{ width: "100%", height: "auto", maxHeight: 205 }}>
          <text x="260" y="20" textAnchor="middle" fill="#0EA5E9" fontSize="13" fontWeight="700">npn Common-Emitter Switch (NOT Gate)</text>
          <text x="275" y="42" fill="#DC2626" fontSize="12" fontWeight="700">+VCC</text>
          <line x1="270" y1="45" x2="270" y2="56" stroke="currentColor" strokeWidth="2" />
          <rect x="261" y="56" width="18" height="36" rx="4" fill="rgba(37,99,235,0.15)" stroke="#0EA5E9" strokeWidth="2" />
          <text x="288" y="78" fill="currentColor" fontSize="11">RC</text>
          <line x1="270" y1="92" x2="270" y2="112" stroke="currentColor" strokeWidth="2" />
          <circle cx="270" cy="102" r="3.5" fill="#059669" />
          <line x1="270" y1="102" x2="360" y2="102" stroke="#059669" strokeWidth="2.2" />
          <text x="368" y="106" fill="#059669" fontSize="12" fontWeight="700">Vout = VCE</text>
          {/* BJT symbol */}
          <circle cx="255" cy="130" r="24" fill="rgba(37,99,235,0.08)" stroke="currentColor" strokeWidth="1.8" />
          <line x1="245" y1="115" x2="245" y2="145" stroke="currentColor" strokeWidth="3" />
          <line x1="245" y1="123" x2="270" y2="112" stroke="currentColor" strokeWidth="2" />
          <line x1="245" y1="137" x2="270" y2="152" stroke="currentColor" strokeWidth="2" />
          <line x1="270" y1="152" x2="270" y2="174" stroke="currentColor" strokeWidth="2" />
          <line x1="256" y1="174" x2="284" y2="174" stroke="currentColor" strokeWidth="2.5" />
          {/* Base loop */}
          <line x1="130" y1="130" x2="165" y2="130" stroke="currentColor" strokeWidth="2" />
          <rect x="165" y="121" width="42" height="18" rx="4" fill="rgba(217,119,6,0.16)" stroke="#D97706" strokeWidth="2" />
          <text x="186" y="114" textAnchor="middle" fill="currentColor" fontSize="11">RB</text>
          <line x1="207" y1="130" x2="245" y2="130" stroke="currentColor" strokeWidth="2" />
          <text x="90" y="134" fill="#D97706" fontSize="12" fontWeight="700">Vin</text>
        </svg>
      );

    case "bjt-load-line":
      return (
        <svg viewBox="0 0 520 185" style={{ width: "100%", height: "auto", maxHeight: 195 }}>
          <line x1="75" y1="150" x2="455" y2="150" stroke="currentColor" strokeWidth="2" />
          <line x1="75" y1="22" x2="75" y2="150" stroke="currentColor" strokeWidth="2" />
          <line x1="75" y1="38" x2="415" y2="150" stroke="#0EA5E9" strokeWidth="3.2" />
          <circle cx="75" cy="38" r="6" fill="#059669" />
          <text x="90" y="36" fill="#059669" fontSize="11.5" fontWeight="700">Saturation: IC(sat) = VCC/RC (ON)</text>
          <circle cx="245" cy="94" r="6" fill="#D97706" />
          <text x="258" y="88" fill="#D97706" fontSize="11.5" fontWeight="700">Q-Point (Active)</text>
          <circle cx="415" cy="150" r="6" fill="#DC2626" />
          <text x="415" y="170" textAnchor="middle" fill="#DC2626" fontSize="11.5" fontWeight="700">Cut-off: VCE = VCC (OFF)</text>
          <text x="64" y="28" textAnchor="end" fill="currentColor" fontSize="11" fontWeight="700">IC</text>
          <text x="462" y="154" fill="currentColor" fontSize="11" fontWeight="700">VCE</text>
        </svg>
      );

    case "dip-4011-pinout":
      return (
        <svg viewBox="0 0 540 165" style={{ width: "100%", height: "auto", maxHeight: 175 }}>
          <rect x="80" y="42" width="380" height="80" rx="12" fill="rgba(14,165,233,0.12)" stroke="#0EA5E9" strokeWidth="2.2" />
          <path d="M80,68 A14,14 0 0,1 80,96" fill="none" stroke="#0EA5E9" strokeWidth="2.2" />
          <circle cx="102" cy="105" r="4.5" fill="#DC2626" />
          <text x="270" y="86" textAnchor="middle" fill="currentColor" fontSize="15" fontWeight="800">CD4011 • Quad 2-Input NAND (DIP-14)</text>
          {[14, 13, 12, 11, 10, 9, 8].map((pin, idx) => (
            <g key={pin} transform={`translate(${108 + idx * 54}, 18)`}>
              <rect x="-10" y="0" width="20" height="24" rx="4" fill={pin === 14 ? "#DC2626" : "rgba(59,130,246,0.22)"} />
              <text x="0" y="16" textAnchor="middle" fill={pin === 14 ? "#fff" : "currentColor"} fontSize="10.5" fontWeight="700">{pin}</text>
            </g>
          ))}
          {[1, 2, 3, 4, 5, 6, 7].map((pin, idx) => (
            <g key={pin} transform={`translate(${108 + idx * 54}, 122)`}>
              <rect x="-10" y="0" width="20" height="24" rx="4" fill={pin === 7 ? "#059669" : "rgba(59,130,246,0.22)"} />
              <text x="0" y="16" textAnchor="middle" fill={pin === 7 ? "#fff" : "currentColor"} fontSize="10.5" fontWeight="700">{pin}</text>
            </g>
          ))}
          <text x="108" y="12" textAnchor="middle" fill="#DC2626" fontSize="10" fontWeight="700">VDD</text>
          <text x="432" y="160" textAnchor="middle" fill="#059669" fontSize="10" fontWeight="700">VSS (0V)</text>
        </svg>
      );

    case "adder-subtractor-4bit":
    case "mux-4to1":
      return (
        <svg viewBox="0 0 560 150" style={{ width: "100%", height: "auto", maxHeight: 165 }}>
          {id === "adder-subtractor-4bit" ? (
            <>
              <text x="280" y="20" textAnchor="middle" fill="#0EA5E9" fontSize="13" fontWeight="700">4-Bit Adder / Subtractor (Mode M → XOR + C0)</text>
              {[3, 2, 1, 0].map((bit, i) => (
                <g key={bit} transform={`translate(${65 + i * 115}, 42)`}>
                  <rect x="0" y="0" width="84" height="68" rx="12" fill="rgba(14,165,233,0.12)" stroke="#0EA5E9" strokeWidth="2" />
                  <text x="42" y="30" textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="700">FA{bit}</text>
                  <text x="42" y="50" textAnchor="middle" fill="#059669" fontSize="11">A{bit}, B{bit}⊕M</text>
                  <text x="42" y="88" textAnchor="middle" fill="#0EA5E9" fontSize="11" fontWeight="700">S{bit}</text>
                </g>
              ))}
              <text x="530" y="80" textAnchor="end" fill="#DC2626" fontSize="11" fontWeight="700">C0 = M</text>
              <text x="25" y="80" fill="#059669" fontSize="11" fontWeight="700">C4</text>
            </>
          ) : (
            <>
              <polygon points="210,20 350,42 350,108 210,130" fill="rgba(14,165,233,0.12)" stroke="#0EA5E9" strokeWidth="2.4" />
              <text x="278" y="80" textAnchor="middle" fill="currentColor" fontSize="14" fontWeight="800">4:1 MUX</text>
              {[0, 1, 2, 3].map((n) => (
                <g key={n}>
                  <line x1="145" y1={35 + n * 26} x2="210" y2={35 + n * 26} stroke="currentColor" strokeWidth="2" />
                  <text x="135" y={39 + n * 26} textAnchor="end" fill="currentColor" fontSize="11.5" fontWeight="700">I{n}</text>
                </g>
              ))}
              <line x1="350" y1="75" x2="430" y2="75" stroke="#059669" strokeWidth="2.6" />
              <text x="440" y="79" fill="#059669" fontSize="13" fontWeight="700">Y</text>
              <line x1="255" y1="123" x2="255" y2="146" stroke="#D97706" strokeWidth="2" />
              <line x1="300" y1="116" x2="300" y2="146" stroke="#D97706" strokeWidth="2" />
              <text x="242" y="144" fill="#D97706" fontSize="11" fontWeight="700">S1</text>
              <text x="308" y="144" fill="#D97706" fontSize="11" fontWeight="700">S0</text>
            </>
          )}
        </svg>
      );

    default:
      return null;
  }
});
