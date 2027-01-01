// Custom crisp inline SVG engineering diagrams for PHYS 201 (Lectures 1–7)
// All SVGs explicitly enforce LTR coordinates and clean labels with zero overlaps.

export const SVG_L1_FLOW_AND_MAP = `
<svg viewBox="0 0 700 135" width="680" xmlns="http://www.w3.org/2000/svg" style="font-family:'Segoe UI',sans-serif">
  <defs>
    <marker id="arB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L10,5 L0,9 z" fill="#0b3b5b"/></marker>
    <marker id="arT" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L10,5 L0,9 z" fill="#0f766e"/></marker>
  </defs>
  <!-- Left: ADC -> Digital -> DAC -->
  <rect x="4" y="4" width="335" height="127" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="171" y="21" text-anchor="middle" font-size="11" font-weight="800" fill="#0b3b5b">Analog ↔ Digital System Flow</text>
  <rect x="12" y="44" width="62" height="44" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="43" y="63" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">Analog</text>
  <text x="43" y="76" text-anchor="middle" font-size="8.2" fill="#78350f">Temp/Sound</text>
  <line x1="74" y1="66" x2="92" y2="66" stroke="#0b3b5b" stroke-width="1.8" marker-end="url(#arB)"/>
  <rect x="94" y="44" width="54" height="44" rx="6" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.5"/>
  <text x="121" y="65" text-anchor="middle" font-size="11" font-weight="900" fill="#1e3a8a">ADC</text>
  <text x="121" y="78" text-anchor="middle" font-size="7.8" fill="#1d4ed8">Digitize</text>
  <line x1="148" y1="66" x2="166" y2="66" stroke="#0b3b5b" stroke-width="1.8" marker-end="url(#arB)"/>
  <rect x="168" y="38" width="80" height="56" rx="7" fill="#0f2942" stroke="#0d9488" stroke-width="1.8"/>
  <text x="208" y="62" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">Digital CPU</text>
  <text x="208" y="78" text-anchor="middle" font-size="9" font-family="Consolas,monospace" fill="#5eead4">10110101₂</text>
  <line x1="248" y1="66" x2="266" y2="66" stroke="#0b3b5b" stroke-width="1.8" marker-end="url(#arB)"/>
  <rect x="268" y="44" width="62" height="44" rx="6" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.5"/>
  <text x="299" y="65" text-anchor="middle" font-size="11" font-weight="900" fill="#115e59">DAC</text>
  <text x="299" y="78" text-anchor="middle" font-size="7.8" fill="#0f766e">CD / Audio</text>
  <text x="171" y="116" text-anchor="middle" font-size="8.6" font-weight="700" fill="#be123c">Noise Immunity: Small noise corrupts Analog, ignored by Digital!</text>

  <!-- Right: Base Conversion Map -->
  <rect x="350" y="4" width="346" height="127" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="523" y="21" text-anchor="middle" font-size="11" font-weight="800" fill="#0b3b5b">Number Base Conversion Map</text>
  <rect x="366" y="48" width="76" height="36" rx="7" fill="#fee2e2" stroke="#be123c" stroke-width="1.6"/>
  <text x="404" y="70" text-anchor="middle" font-size="10.5" font-weight="800" fill="#881337">Decimal (10)</text>
  <rect x="486" y="48" width="76" height="36" rx="7" fill="#0f2942" stroke="#0d9488" stroke-width="1.8"/>
  <text x="524" y="70" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fde047">Binary (2)</text>
  <rect x="610" y="28" width="74" height="32" rx="7" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
  <text x="647" y="48" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">Octal (8)</text>
  <rect x="610" y="78" width="74" height="32" rx="7" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.5"/>
  <text x="647" y="98" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">Hex (16)</text>

  <!-- Arrows -->
  <line x1="442" y1="58" x2="484" y2="58" stroke="#be123c" stroke-width="1.6" marker-end="url(#arB)"/>
  <text x="463" y="53" text-anchor="middle" font-size="7.8" font-weight="800" fill="#be123c">÷2 / ×2</text>
  <line x1="484" y1="74" x2="444" y2="74" stroke="#0f766e" stroke-width="1.6" marker-end="url(#arT)"/>
  <text x="463" y="85" text-anchor="middle" font-size="7.8" font-weight="800" fill="#0f766e">Σ weights</text>

  <line x1="562" y1="58" x2="608" y2="44" stroke="#15803d" stroke-width="1.6" marker-end="url(#arT)" marker-start="url(#arT)"/>
  <text x="583" y="44" text-anchor="middle" font-size="8" font-weight="800" fill="#15803d">3 bits</text>
  <line x1="562" y1="74" x2="608" y2="92" stroke="#1d4ed8" stroke-width="1.6" marker-end="url(#arB)" marker-start="url(#arB)"/>
  <text x="583" y="97" text-anchor="middle" font-size="8" font-weight="800" fill="#1d4ed8">4 bits</text>
  <text x="523" y="121" text-anchor="middle" font-size="8.4" font-weight="700" fill="#0f766e">Octal ↔ Hex Shortcut: Always go through Binary!</text>
</svg>`;

export const SVG_L2_LEVELS_AND_PULLS = `
<svg viewBox="0 0 700 155" width="680" xmlns="http://www.w3.org/2000/svg" style="font-family:'Segoe UI',sans-serif">
  <!-- Left: 5V Logic Bands & Noise Margin -->
  <rect x="4" y="4" width="230" height="147" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="119" y="19" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0b3b5b">5V Logic Bands &amp; Noise Margin</text>
  <rect x="44" y="28" width="110" height="38" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="99" y="51" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">Logic 1 (HIGH)</text>
  <rect x="44" y="66" width="110" height="30" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="99" y="85" text-anchor="middle" font-size="9.2" font-weight="800" fill="#92400e">Undefined (2–3V)</text>
  <rect x="44" y="96" width="110" height="44" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>
  <text x="99" y="122" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">Logic 0 (LOW)</text>
  <text x="38" y="34" text-anchor="end" font-size="9" font-weight="700">5V</text>
  <text x="38" y="70" text-anchor="end" font-size="9" font-weight="700">3V</text>
  <text x="38" y="100" text-anchor="end" font-size="9" font-weight="700">2V</text>
  <text x="38" y="140" text-anchor="end" font-size="9" font-weight="700">0V</text>
  <!-- Noise margin brackets -->
  <line x1="160" y1="30" x2="160" y2="64" stroke="#16a34a" stroke-width="2"/>
  <text x="165" y="45" font-size="8" font-weight="800" fill="#15803d">HIGH Noise</text>
  <text x="165" y="56" font-size="8" font-weight="800" fill="#15803d">Margin (~2V)</text>
  <line x1="160" y1="98" x2="160" y2="138" stroke="#1d4ed8" stroke-width="2"/>
  <text x="165" y="116" font-size="8" font-weight="800" fill="#1d4ed8">LOW Noise</text>
  <text x="165" y="127" font-size="8" font-weight="800" fill="#1d4ed8">Margin (~2V)</text>

  <!-- Middle: Pull-Down -->
  <rect x="244" y="4" width="220" height="147" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="354" y="19" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0b3b5b">Pull-Down (Idle = 0, Press = 1)</text>
  <text x="302" y="36" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">+5V</text>
  <line x1="302" y1="40" x2="302" y2="54" stroke="#0f172a" stroke-width="1.8"/>
  <circle cx="302" cy="54" r="2.5" fill="#0f172a"/>
  <line x1="302" y1="54" x2="315" y2="67" stroke="#1d4ed8" stroke-width="1.8"/>
  <circle cx="302" cy="73" r="2.5" fill="#0f172a"/>
  <text x="322" y="64" font-size="8.5" font-weight="700" fill="#1d4ed8">Button</text>
  <line x1="302" y1="73" x2="302" y2="95" stroke="#0f172a" stroke-width="1.8"/>
  <circle cx="302" cy="84" r="3" fill="#0d9488"/>
  <line x1="302" y1="84" x2="375" y2="84" stroke="#0d9488" stroke-width="1.8"/>
  <rect x="375" y="72" width="76" height="24" rx="5" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.4"/>
  <text x="413" y="88" text-anchor="middle" font-size="9" font-weight="800" fill="#115e59">Gate Input</text>
  <rect x="294" y="95" width="16" height="32" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
  <text x="270" y="114" font-size="8.5" font-weight="800" fill="#92400e">10kΩ</text>
  <line x1="302" y1="127" x2="302" y2="140" stroke="#0f172a" stroke-width="1.8"/>
  <line x1="291" y1="140" x2="313" y2="140" stroke="#0f172a" stroke-width="2"/>
  <text x="336" y="143" font-size="8.5" font-weight="700">0V (GND)</text>

  <!-- Right: Pull-Up -->
  <rect x="474" y="4" width="222" height="147" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="585" y="19" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0b3b5b">Pull-Up (Idle = 1, Press = 0)</text>
  <text x="532" y="36" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">+5V</text>
  <line x1="532" y1="40" x2="532" y2="48" stroke="#0f172a" stroke-width="1.8"/>
  <rect x="524" y="48" width="16" height="32" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
  <text x="500" y="67" font-size="8.5" font-weight="800" fill="#92400e">10kΩ</text>
  <line x1="532" y1="80" x2="532" y2="100" stroke="#0f172a" stroke-width="1.8"/>
  <circle cx="532" cy="90" r="3" fill="#0d9488"/>
  <line x1="532" y1="90" x2="606" y2="90" stroke="#0d9488" stroke-width="1.8"/>
  <rect x="606" y="78" width="76" height="24" rx="5" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.4"/>
  <text x="644" y="94" text-anchor="middle" font-size="9" font-weight="800" fill="#115e59">Gate Input</text>
  <circle cx="532" cy="100" r="2.5" fill="#0f172a"/>
  <line x1="532" y1="100" x2="545" y2="113" stroke="#1d4ed8" stroke-width="1.8"/>
  <circle cx="532" cy="119" r="2.5" fill="#0f172a"/>
  <text x="552" y="112" font-size="8.5" font-weight="700" fill="#1d4ed8">Button</text>
  <line x1="532" y1="119" x2="532" y2="140" stroke="#0f172a" stroke-width="1.8"/>
  <line x1="521" y1="140" x2="543" y2="140" stroke="#0f172a" stroke-width="2"/>
  <text x="566" y="143" font-size="8.5" font-weight="700">0V (GND)</text>
</svg>`;

export const SVG_L3_GATES_AND_UNIV = `
<svg viewBox="0 0 700 155" width="680" xmlns="http://www.w3.org/2000/svg" style="font-family:'Segoe UI',sans-serif">
  <!-- Row 1: 4 Basic Gates -->
  <g transform="translate(12,6)">
    <line x1="0" y1="12" x2="20" y2="12" stroke="#0f172a" stroke-width="1.6"/><line x1="0" y1="30" x2="20" y2="30" stroke="#0f172a" stroke-width="1.6"/>
    <path d="M20,4 L42,4 A17,17 0 0,1 42,38 L20,38 Z" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>
    <line x1="59" y1="21" x2="78" y2="21" stroke="#0f172a" stroke-width="1.6"/>
    <text x="40" y="53" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f2942">AND (A·B)</text>
  </g>
  <g transform="translate(108,6)">
    <line x1="0" y1="12" x2="22" y2="12" stroke="#0f172a" stroke-width="1.6"/><line x1="0" y1="30" x2="22" y2="30" stroke="#0f172a" stroke-width="1.6"/>
    <path d="M18,4 Q28,21 18,38 L38,38 Q56,38 64,21 Q56,4 38,4 Z" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>
    <line x1="64" y1="21" x2="82" y2="21" stroke="#0f172a" stroke-width="1.6"/>
    <text x="42" y="53" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f2942">OR (A+B)</text>
  </g>
  <g transform="translate(206,6)">
    <line x1="0" y1="21" x2="18" y2="21" stroke="#0f172a" stroke-width="1.6"/>
    <polygon points="18,6 52,21 18,36" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>
    <circle cx="56" cy="21" r="4" fill="#fff" stroke="#1d4ed8" stroke-width="1.8"/>
    <line x1="60" y1="21" x2="78" y2="21" stroke="#0f172a" stroke-width="1.6"/>
    <text x="39" y="53" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f2942">NOT (A')</text>
  </g>
  <g transform="translate(302,6)">
    <line x1="0" y1="21" x2="18" y2="21" stroke="#0f172a" stroke-width="1.6"/>
    <polygon points="18,6 54,21 18,36" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.8"/>
    <line x1="54" y1="21" x2="76" y2="21" stroke="#0f172a" stroke-width="1.6"/>
    <text x="38" y="53" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f766e">Buffer (A)</text>
  </g>

  <!-- Row 2: NAND, NOR, XOR, XNOR -->
  <g transform="translate(12,80)">
    <line x1="0" y1="12" x2="20" y2="12" stroke="#0f172a" stroke-width="1.6"/><line x1="0" y1="30" x2="20" y2="30" stroke="#0f172a" stroke-width="1.6"/>
    <path d="M20,4 L40,4 A17,17 0 0,1 40,38 L20,38 Z" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
    <circle cx="61" cy="21" r="4" fill="#fff" stroke="#b45309" stroke-width="1.8"/>
    <line x1="65" y1="21" x2="80" y2="21" stroke="#0f172a" stroke-width="1.6"/>
    <text x="41" y="53" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">NAND (AB)'</text>
  </g>
  <g transform="translate(108,80)">
    <line x1="0" y1="12" x2="22" y2="12" stroke="#0f172a" stroke-width="1.6"/><line x1="0" y1="30" x2="22" y2="30" stroke="#0f172a" stroke-width="1.6"/>
    <path d="M18,4 Q28,21 18,38 L36,38 Q53,38 60,21 Q53,4 36,4 Z" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
    <circle cx="64" cy="21" r="4" fill="#fff" stroke="#b45309" stroke-width="1.8"/>
    <line x1="68" y1="21" x2="82" y2="21" stroke="#0f172a" stroke-width="1.6"/>
    <text x="42" y="53" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">NOR (A+B)'</text>
  </g>
  <g transform="translate(206,80)">
    <line x1="0" y1="12" x2="18" y2="12" stroke="#0f172a" stroke-width="1.6"/><line x1="0" y1="30" x2="18" y2="30" stroke="#0f172a" stroke-width="1.6"/>
    <path d="M13,4 Q23,21 13,38" fill="none" stroke="#0f766e" stroke-width="1.8"/>
    <path d="M19,4 Q29,21 19,38 L38,38 Q55,38 63,21 Q55,4 38,4 Z" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.8"/>
    <line x1="63" y1="21" x2="80" y2="21" stroke="#0f172a" stroke-width="1.6"/>
    <text x="40" y="53" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f766e">XOR (A⊕B)</text>
  </g>
  <g transform="translate(302,80)">
    <line x1="0" y1="12" x2="18" y2="12" stroke="#0f172a" stroke-width="1.6"/><line x1="0" y1="30" x2="18" y2="30" stroke="#0f172a" stroke-width="1.6"/>
    <path d="M13,4 Q23,21 13,38" fill="none" stroke="#0f766e" stroke-width="1.8"/>
    <path d="M19,4 Q29,21 19,38 L36,38 Q52,38 59,21 Q52,4 36,4 Z" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.8"/>
    <circle cx="63" cy="21" r="4" fill="#fff" stroke="#0f766e" stroke-width="1.8"/>
    <line x1="67" y1="21" x2="80" y2="21" stroke="#0f172a" stroke-width="1.6"/>
    <text x="40" y="53" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f766e">XNOR (A⊙B)</text>
  </g>

  <!-- Right Box: Universal Gate Equivalences -->
  <rect x="402" y="6" width="292" height="143" rx="8" fill="#ffffff" stroke="#0d9488" stroke-width="1.5"/>
  <text x="548" y="23" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0b3b5b">Universal Equivalences (Bubble Pushing)</text>
  <text x="414" y="46" font-size="9.2" font-weight="800" fill="#be123c">1) NAND  ≡  Inverted-Input OR   [(AB)' = A'+B']</text>
  <text x="414" y="67" font-size="9.2" font-weight="800" fill="#1d4ed8">2) NOR   ≡  Inverted-Input AND  [(A+B)' = A'B']</text>
  <text x="414" y="88" font-size="9.2" font-weight="800" fill="#0f766e">3) SOP (AND–OR)  ⇒  2-Level NAND–NAND</text>
  <text x="414" y="109" font-size="9.2" font-weight="800" fill="#b45309">4) POS (OR–AND)  ⇒  2-Level NOR–NOR</text>
  <rect x="414" y="120" width="268" height="22" rx="5" fill="#fef9c3" stroke="#eab308"/>
  <text x="548" y="135" text-anchor="middle" font-size="8.6" font-weight="800" fill="#713f12">NAND: NOT=1, AND=2, OR=3  |  NOR: NOT=1, OR=2, AND=3</text>
</svg>`;

export const SVG_L4_SIMPLIFICATION = `
<svg viewBox="0 0 700 120" width="680" xmlns="http://www.w3.org/2000/svg" style="font-family:'Segoe UI',sans-serif">
  <defs><marker id="ar4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#be123c"/></marker></defs>
  <!-- Before: B = KD + HD (3 gates) -->
  <rect x="4" y="4" width="305" height="112" rx="8" fill="#fff1f2" stroke="#fda4af" stroke-width="1.3"/>
  <text x="156" y="19" text-anchor="middle" font-size="10" font-weight="800" fill="#9f1239">Before Simplification: B = KD + HD (3 Gates)</text>
  <text x="18" y="43" font-size="9.5" font-weight="800">K</text><line x1="28" y1="40" x2="72" y2="40" stroke="#0f172a" stroke-width="1.6"/>
  <text x="18" y="59" font-size="9.5" font-weight="800">D</text><line x1="28" y1="56" x2="72" y2="56" stroke="#0f172a" stroke-width="1.6"/>
  <path d="M72,32 L92,32 A16,16 0 0,1 92,64 L72,64 Z" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.6"/>
  <text x="18" y="83" font-size="9.5" font-weight="800">H</text><line x1="28" y1="80" x2="72" y2="80" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="48" y1="56" x2="48" y2="96" stroke="#0f172a" stroke-width="1.4"/><line x1="48" y1="96" x2="72" y2="96" stroke="#0f172a" stroke-width="1.4"/>
  <path d="M72,72 L92,72 A16,16 0 0,1 92,104 L72,104 Z" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.6"/>
  <line x1="108" y1="48" x2="155" y2="48" stroke="#0f172a" stroke-width="1.6"/><line x1="155" y1="48" x2="155" y2="62" stroke="#0f172a" stroke-width="1.6"/><line x1="155" y1="62" x2="178" y2="62" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="108" y1="88" x2="155" y2="88" stroke="#0f172a" stroke-width="1.6"/><line x1="155" y1="88" x2="155" y2="76" stroke="#0f172a" stroke-width="1.6"/><line x1="155" y1="76" x2="178" y2="76" stroke="#0f172a" stroke-width="1.6"/>
  <path d="M174,52 Q184,69 174,86 L196,86 Q214,86 222,69 Q214,52 196,52 Z" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
  <line x1="222" y1="69" x2="256" y2="69" stroke="#0f172a" stroke-width="1.8"/>
  <text x="262" y="73" font-size="10.5" font-weight="900" fill="#9f1239">B</text>

  <!-- Arrow -->
  <line x1="316" y1="60" x2="374" y2="60" stroke="#be123c" stroke-width="2.4" marker-end="url(#ar4)"/>
  <text x="345" y="51" text-anchor="middle" font-size="8.4" font-weight="800" fill="#be123c">Distributive</text>
  <text x="345" y="74" text-anchor="middle" font-size="8.4" font-weight="800" fill="#0f766e">Law (12a)</text>

  <!-- After: B = D(K + H) (2 gates) -->
  <rect x="382" y="4" width="314" height="112" rx="8" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.4"/>
  <text x="539" y="19" text-anchor="middle" font-size="10" font-weight="800" fill="#065f46">After Simplification: B = D(K + H) (2 Gates Only!)</text>
  <text x="400" y="49" font-size="9.5" font-weight="800">K</text><line x1="412" y1="45" x2="462" y2="45" stroke="#0f172a" stroke-width="1.6"/>
  <text x="400" y="69" font-size="9.5" font-weight="800">H</text><line x1="412" y1="65" x2="462" y2="65" stroke="#0f172a" stroke-width="1.6"/>
  <path d="M458,36 Q468,55 458,74 L480,74 Q498,74 506,55 Q498,36 480,36 Z" fill="#fef3c7" stroke="#d97706" stroke-width="1.7"/>
  <line x1="506" y1="55" x2="562" y2="55" stroke="#0f172a" stroke-width="1.7"/>
  <text x="400" y="96" font-size="9.5" font-weight="800">D</text><line x1="412" y1="92" x2="540" y2="92" stroke="#0f172a" stroke-width="1.7"/>
  <line x1="540" y1="92" x2="540" y2="75" stroke="#0f172a" stroke-width="1.7"/><line x1="540" y1="75" x2="562" y2="75" stroke="#0f172a" stroke-width="1.7"/>
  <path d="M562,46 L588,46 A19,19 0 0,1 588,84 L562,84 Z" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>
  <line x1="607" y1="65" x2="646" y2="65" stroke="#0f172a" stroke-width="1.8"/>
  <text x="654" y="69" font-size="10.5" font-weight="900" fill="#065f46">B</text>
</svg>`;

export const SVG_L5_BJT_SWITCH = `
<svg viewBox="0 0 700 155" width="680" xmlns="http://www.w3.org/2000/svg" style="font-family:'Segoe UI',sans-serif">
  <!-- Left: NPN CE Switch Circuit -->
  <rect x="4" y="4" width="235" height="147" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="121" y="19" text-anchor="middle" font-size="10" font-weight="800" fill="#0b3b5b">NPN BJT Switch (Inverter)</text>
  <text x="148" y="34" text-anchor="middle" font-size="9.2" font-weight="800" fill="#dc2626">+VCC</text>
  <line x1="148" y1="38" x2="148" y2="46" stroke="#0f172a" stroke-width="1.7"/>
  <rect x="141" y="46" width="14" height="28" fill="#fef3c7" stroke="#b45309" stroke-width="1.4"/>
  <text x="160" y="63" font-size="8.5" font-weight="800" fill="#92400e">RC</text>
  <line x1="148" y1="74" x2="148" y2="92" stroke="#0f172a" stroke-width="1.7"/>
  <circle cx="148" cy="83" r="2.8" fill="#0f766e"/>
  <line x1="148" y1="83" x2="195" y2="83" stroke="#0f766e" stroke-width="1.7"/>
  <text x="200" y="86" font-size="9" font-weight="800" fill="#0f766e">Vout</text>
  <!-- BJT symbol -->
  <circle cx="136" cy="105" r="19" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.6"/>
  <line x1="128" y1="93" x2="128" y2="117" stroke="#0f172a" stroke-width="2.4"/>
  <line x1="128" y1="99" x2="148" y2="92" stroke="#0f172a" stroke-width="1.7"/>
  <line x1="128" y1="111" x2="148" y2="120" stroke="#0f172a" stroke-width="1.7"/>
  <polygon points="145,115 148,120 142,120" fill="#0f172a"/>
  <line x1="148" y1="120" x2="148" y2="138" stroke="#0f172a" stroke-width="1.7"/>
  <line x1="138" y1="138" x2="158" y2="138" stroke="#0f172a" stroke-width="2"/>
  <text x="163" y="141" font-size="8" font-weight="700">GND</text>
  <!-- Base input -->
  <line x1="94" y1="105" x2="128" y2="105" stroke="#0f172a" stroke-width="1.7"/>
  <rect x="64" y="98" width="30" height="14" fill="#fef3c7" stroke="#b45309" stroke-width="1.4"/>
  <text x="79" y="94" text-anchor="middle" font-size="8.5" font-weight="800" fill="#92400e">RB</text>
  <line x1="42" y1="105" x2="64" y2="105" stroke="#0f172a" stroke-width="1.7"/>
  <text x="24" y="108" text-anchor="middle" font-size="9" font-weight="800" fill="#1d4ed8">Vin</text>
  <text x="108" y="128" font-size="8" font-weight="700" fill="#be123c">VBE≈0.7V</text>

  <!-- Right: DC Load Line (Cutoff vs Saturation) -->
  <rect x="248" y="4" width="448" height="147" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="472" y="19" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0b3b5b">DC Load Line: Cutoff (OFF) vs. Saturation (ON)</text>
  <line x1="292" y1="132" x2="505" y2="132" stroke="#0f172a" stroke-width="1.8"/>
  <line x1="292" y1="132" x2="292" y2="30" stroke="#0f172a" stroke-width="1.8"/>
  <text x="505" y="145" text-anchor="end" font-size="9" font-weight="800">VCE (V)</text>
  <text x="286" y="34" text-anchor="end" font-size="9" font-weight="800">IC</text>
  <rect x="293" y="32" width="16" height="99" fill="#dcfce7" opacity="0.8"/>
  <rect x="293" y="120" width="205" height="11" fill="#dbeafe" opacity="0.8"/>
  <line x1="292" y1="42" x2="472" y2="132" stroke="#dc2626" stroke-width="2.2"/>
  <circle cx="292" cy="42" r="4.2" fill="#15803d"/>
  <text x="302" y="41" font-size="8.8" font-weight="800" fill="#15803d">Saturation (ON): IC(sat)=VCC/RC</text>
  <circle cx="382" cy="87" r="4.2" fill="#d97706"/>
  <text x="392" y="84" font-size="8.5" font-weight="800" fill="#b45309">Q-Point (Active/Amp)</text>
  <circle cx="472" cy="132" r="4.2" fill="#1d4ed8"/>
  <text x="380" y="127" font-size="8.6" font-weight="800" fill="#1e3a8a">Cut-off (OFF): VCE=VCC</text>

  <!-- Right mini summary -->
  <rect x="520" y="32" width="166" height="106" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="603" y="48" text-anchor="middle" font-size="9" font-weight="800" fill="#0f2942">Switch States</text>
  <text x="528" y="66" font-size="8.2" font-weight="800" fill="#15803d">● ON (Saturation):</text>
  <text x="534" y="79" font-size="8" fill="#334155">IB ≥ IC(sat)/β, VCE≈0.2V</text>
  <text x="528" y="98" font-size="8.2" font-weight="800" fill="#1d4ed8">● OFF (Cut-off):</text>
  <text x="534" y="111" font-size="8" fill="#334155">IB = 0, IC ≈ 0, VCE = VCC</text>
  <text x="603" y="130" text-anchor="middle" font-size="8.2" font-weight="800" fill="#be123c">Low Power in Both Ends!</text>
</svg>`;

export const SVG_L6_FAMILIES_AND_MEM = `
<svg viewBox="0 0 700 142" width="680" xmlns="http://www.w3.org/2000/svg" style="font-family:'Segoe UI',sans-serif">
  <!-- Left: TTL vs ECL vs CMOS Visual -->
  <rect x="4" y="4" width="338" height="134" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="173" y="19" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0b3b5b">Digital Logic Families Comparison</text>
  <rect x="14" y="28" width="100" height="98" rx="6" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/>
  <text x="64" y="44" text-anchor="middle" font-size="10" font-weight="900" fill="#1e3a8a">TTL</text>
  <text x="64" y="59" text-anchor="middle" font-size="8" font-weight="700" fill="#334155">Bipolar (BJT)</text>
  <text x="64" y="75" text-anchor="middle" font-size="8" fill="#1e40af">Saturated/Cutoff</text>
  <text x="64" y="92" text-anchor="middle" font-size="8.2" font-weight="800" fill="#15803d">✓ Noise Immune</text>
  <text x="64" y="110" text-anchor="middle" font-size="8" fill="#475569">e.g. 7400 Series</text>

  <rect x="123" y="28" width="100" height="98" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="173" y="44" text-anchor="middle" font-size="10" font-weight="900" fill="#92400e">ECL</text>
  <text x="173" y="59" text-anchor="middle" font-size="8" font-weight="700" fill="#334155">Bipolar (BJT)</text>
  <text x="173" y="75" text-anchor="middle" font-size="8" fill="#b45309">Unsaturated!</text>
  <text x="173" y="92" text-anchor="middle" font-size="8.2" font-weight="800" fill="#be123c">★ FASTEST</text>
  <text x="173" y="110" text-anchor="middle" font-size="7.8" fill="#991b1b">More noise effect</text>

  <rect x="232" y="28" width="100" height="98" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="1.4"/>
  <text x="282" y="44" text-anchor="middle" font-size="10" font-weight="900" fill="#14532d">CMOS</text>
  <text x="282" y="59" text-anchor="middle" font-size="8" font-weight="700" fill="#334155">N-MOS + P-MOS</text>
  <text x="282" y="75" text-anchor="middle" font-size="8.2" font-weight="800" fill="#15803d">★ Lowest Power</text>
  <text x="282" y="92" text-anchor="middle" font-size="8" fill="#14532d">High Density</text>
  <text x="282" y="110" text-anchor="middle" font-size="8" fill="#475569">e.g. CD4011</text>

  <!-- Right: Memory Hierarchy -->
  <rect x="352" y="4" width="344" height="134" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="524" y="19" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0b3b5b">Memory &amp; Storage Hierarchy</text>
  <rect x="464" y="26" width="120" height="22" rx="5" fill="#0f2942"/>
  <text x="524" y="40" text-anchor="middle" font-size="8.8" font-weight="800" fill="#fde047">Memory (2ᵏ Words)</text>
  <line x1="490" y1="48" x2="435" y2="62" stroke="#0f172a" stroke-width="1.4"/>
  <line x1="558" y1="48" x2="610" y2="62" stroke="#0f172a" stroke-width="1.4"/>
  <rect x="364" y="62" width="142" height="32" rx="5" fill="#ffe4e6" stroke="#be123c" stroke-width="1.3"/>
  <text x="435" y="76" text-anchor="middle" font-size="9" font-weight="800" fill="#9f1239">RAM (Read/Write)</text>
  <text x="435" y="88" text-anchor="middle" font-size="7.8" fill="#881337">Volatile (loses data)</text>
  <rect x="520" y="62" width="166" height="32" rx="5" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.3"/>
  <text x="603" y="76" text-anchor="middle" font-size="9" font-weight="800" fill="#115e59">ROM (Read-Only, Fixed)</text>
  <text x="603" y="88" text-anchor="middle" font-size="7.6" fill="#0f766e">PROM • EPROM(UV) • EEPROM</text>
  <rect x="364" y="102" width="322" height="28" rx="5" fill="#f1f5f9" stroke="#64748b" stroke-width="1.2"/>
  <text x="525" y="114" text-anchor="middle" font-size="8.4" font-weight="800" fill="#0f2942">Storage Media: Semiconductor (SSD/Flash) | Magnetic (HDD) | Optical (CD/DVD)</text>
  <text x="525" y="125" text-anchor="middle" font-size="7.6" fill="#475569">1 KB = 2¹⁰ B  •  1 MB = 2²⁰ B  •  1 GB = 2³⁰ B  •  k Address Lines → 2ᵏ Words</text>
</svg>`;

export const SVG_L7_ADDERS_BLOCKS = `
<svg viewBox="0 0 700 155" width="680" xmlns="http://www.w3.org/2000/svg" style="font-family:'Segoe UI',sans-serif">
  <defs><marker id="ar7r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L10,5 L0,9 z" fill="#dc2626"/></marker></defs>
  <!-- Left: Half Adder -->
  <rect x="4" y="4" width="166" height="147" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="87" y="19" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0b3b5b">Half Adder (HA)</text>
  <text x="14" y="47" font-size="9" font-weight="800">A</text><line x1="24" y1="44" x2="64" y2="44" stroke="#0f172a" stroke-width="1.5"/>
  <text x="14" y="67" font-size="9" font-weight="800">B</text><line x1="24" y1="64" x2="64" y2="64" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="38" y1="44" x2="38" y2="104" stroke="#0f172a" stroke-width="1.3"/><line x1="38" y1="104" x2="66" y2="104" stroke="#0f172a" stroke-width="1.3"/>
  <line x1="48" y1="64" x2="48" y2="122" stroke="#0f172a" stroke-width="1.3"/><line x1="48" y1="122" x2="66" y2="122" stroke="#0f172a" stroke-width="1.3"/>
  <path d="M60,36 Q68,54 60,72" fill="none" stroke="#0f766e" stroke-width="1.7"/>
  <path d="M65,36 Q73,54 65,72 L83,72 Q98,72 104,54 Q98,36 83,36 Z" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.7"/>
  <line x1="104" y1="54" x2="122" y2="54" stroke="#0f172a" stroke-width="1.5"/>
  <text x="125" y="57" font-size="8.6" font-weight="800" fill="#0f766e">S=A⊕B</text>
  <path d="M66,96 L84,96 A17,17 0 0,1 84,130 L66,130 Z" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.7"/>
  <line x1="101" y1="113" x2="122" y2="113" stroke="#0f172a" stroke-width="1.5"/>
  <text x="125" y="116" font-size="8.6" font-weight="800" fill="#1d4ed8">C=AB</text>

  <!-- Center: Full Adder = 2 HA + OR -->
  <rect x="178" y="4" width="252" height="147" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="304" y="19" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0b3b5b">Full Adder = 2 HA + OR Gate</text>
  <text x="188" y="47" font-size="8.8" font-weight="800">A</text><line x1="199" y1="44" x2="220" y2="44" stroke="#0f172a" stroke-width="1.5"/>
  <text x="188" y="69" font-size="8.8" font-weight="800">B</text><line x1="199" y1="66" x2="220" y2="66" stroke="#0f172a" stroke-width="1.5"/>
  <text x="184" y="103" font-size="8.5" font-weight="800">Cin</text><line x1="201" y1="100" x2="278" y2="100" stroke="#0f172a" stroke-width="1.5"/>
  <rect x="220" y="34" width="44" height="44" rx="5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.6"/>
  <text x="242" y="60" text-anchor="middle" font-size="9.5" font-weight="900" fill="#1e3a8a">HA 1</text>
  <line x1="264" y1="46" x2="292" y2="46" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="278" y1="100" x2="278" y2="68" stroke="#0f172a" stroke-width="1.5"/><line x1="278" y1="68" x2="292" y2="68" stroke="#0f172a" stroke-width="1.5"/>
  <rect x="292" y="36" width="44" height="44" rx="5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.6"/>
  <text x="314" y="62" text-anchor="middle" font-size="9.5" font-weight="900" fill="#1e3a8a">HA 2</text>
  <line x1="336" y1="48" x2="394" y2="48" stroke="#0f766e" stroke-width="1.8"/>
  <text x="398" y="51" font-size="9" font-weight="800" fill="#0f766e">Sum</text>
  <line x1="264" y1="68" x2="270" y2="68" stroke="#0f172a" stroke-width="1.4"/><line x1="270" y1="68" x2="270" y2="128" stroke="#0f172a" stroke-width="1.4"/><line x1="270" y1="128" x2="356" y2="128" stroke="#0f172a" stroke-width="1.4"/>
  <line x1="336" y1="70" x2="345" y2="70" stroke="#0f172a" stroke-width="1.4"/><line x1="345" y1="70" x2="345" y2="112" stroke="#0f172a" stroke-width="1.4"/><line x1="345" y1="112" x2="356" y2="112" stroke="#0f172a" stroke-width="1.4"/>
  <path d="M353,104 Q360,120 353,136 L370,136 Q385,136 392,120 Q385,104 370,104 Z" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
  <line x1="392" y1="120" x2="402" y2="120" stroke="#0f172a" stroke-width="1.6"/>
  <text x="404" y="123" font-size="8.8" font-weight="800" fill="#b45309">Cout</text>

  <!-- Right: 4-Bit Ripple-Carry + MUX/Decoder/PLD -->
  <rect x="438" y="4" width="258" height="147" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="567" y="19" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0b3b5b">n-Bit Ripple Adder &amp; MSI/PLD Blocks</text>
  <!-- 3 compact FA chain -->
  ${[0,1,2].map((i)=>{
    const x = 468 + (2-i)*68;
    return `<rect x="${x}" y="30" width="44" height="28" rx="4" fill="#0f2942"/>
            <text x="${x+22}" y="48" text-anchor="middle" font-size="8.8" font-weight="800" fill="#fde047">FA ${i}</text>`;
  }).join('')}
  <line x1="668" y1="44" x2="650" y2="44" stroke="#dc2626" stroke-width="1.6" marker-end="url(#ar7r)"/>
  <text x="670" y="39" font-size="7.5" font-weight="800" fill="#dc2626">C0=0</text>
  <line x1="604" y1="44" x2="582" y2="44" stroke="#dc2626" stroke-width="1.6" marker-end="url(#ar7r)"/>
  <line x1="536" y1="44" x2="514" y2="44" stroke="#dc2626" stroke-width="1.6" marker-end="url(#ar7r)"/>
  <line x1="468" y1="44" x2="448" y2="44" stroke="#dc2626" stroke-width="1.6" marker-end="url(#ar7r)"/>
  <text x="454" y="34" text-anchor="middle" font-size="7.4" font-weight="800" fill="#dc2626">Cout</text>

  <!-- MUX, Decoder, PLD mini blocks -->
  <rect x="448" y="74" width="74" height="66" rx="5" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.3"/>
  <text x="485" y="90" text-anchor="middle" font-size="8.6" font-weight="900" fill="#0c4a6e">MUX</text>
  <text x="485" y="104" text-anchor="middle" font-size="7.6" fill="#0369a1">2ⁿ in → 1 out</text>
  <text x="485" y="117" text-anchor="middle" font-size="7.5" font-weight="700" fill="#0f2942">n Select lines</text>
  <text x="485" y="131" text-anchor="middle" font-size="7.4" fill="#be123c">IC 74153/150</text>

  <rect x="530" y="74" width="74" height="66" rx="5" fill="#dcfce7" stroke="#15803d" stroke-width="1.3"/>
  <text x="567" y="90" text-anchor="middle" font-size="8.6" font-weight="900" fill="#14532d">Decoder</text>
  <text x="567" y="104" text-anchor="middle" font-size="7.6" fill="#15803d">n in → 2ⁿ out</text>
  <text x="567" y="117" text-anchor="middle" font-size="7.5" font-weight="700" fill="#0f2942">1 Active Minterm</text>
  <text x="567" y="131" text-anchor="middle" font-size="7.4" fill="#be123c">+ OR = Any F</text>

  <rect x="612" y="74" width="76" height="66" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
  <text x="650" y="90" text-anchor="middle" font-size="8.6" font-weight="900" fill="#92400e">PLDs</text>
  <text x="650" y="103" text-anchor="middle" font-size="7.4" font-weight="700" fill="#78350f">PROM: Fix AND</text>
  <text x="650" y="116" text-anchor="middle" font-size="7.4" font-weight="700" fill="#78350f">PAL: Fix OR</text>
  <text x="650" y="129" text-anchor="middle" font-size="7.4" font-weight="800" fill="#be123c">PLA: Both Prog</text>
</svg>`;
