import {
  SVG_L5_BJT_SWITCH,
  SVG_L6_FAMILIES_AND_MEM,
  SVG_L7_ADDERS_BLOCKS
} from './svgs.mjs';

export const PAGES_L5_L7 = [
  // ==================== LECTURE 5 — PAGE 9 ====================
  {
    pageNum: 9,
    lecTag: 'المحاضرة الخامسة · L05',
    lecTitle: 'الترانزستور ثنائي القطب كمفتاح إلكتروني (BJT Switch)',
    partLabel: 'الجزء الأول: المراجعة المركّزة',
    bodyHtml: `
      <div class="svg-card span-full">
        ${SVG_L5_BJT_SWITCH}
        <div class="svg-cap">شكل (5): دائرة مفتاح <span class="ltr" dir="ltr">NPN BJT</span> (عاكس <span class="ltr" dir="ltr">NOT</span>) وخط الحمل المستمر (<span class="ltr" dir="ltr">DC Load Line</span>) بين القطع (<span class="ltr" dir="ltr">Cutoff</span>) والتشبع (<span class="ltr" dir="ltr">Saturation</span>)</div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head"><span class="sec-num">1</span><span class="sec-title">تركيب <span class="ltr" dir="ltr">NPN BJT</span> ومنحنيات الباعث المشترك (<span class="ltr" dir="ltr">CE</span>)</span></div>
          <ul class="notes-list">
            <li>ثلاثة أطراف: <span class="k">Emitter (E)</span>، <span class="k">Base (B)</span>، <span class="k">Collector (C)</span>. يُسمى <span class="hl-mint">Bipolar</span> لأن التيار تحمله <strong>الإلكترونات والفجوات معاً</strong>.</li>
            <li>القاعدة <span class="hl-amber">رقيقة جداً وقليلة التطعيم</span> ليتحكم تيار قاعدة صغير <span class="eq" dir="ltr">I<sub>B</sub></span> في تيار مجمّع كبير <span class="eq" dir="ltr">I<sub>C</sub> = β·I<sub>B</sub></span> (<span class="eq" dir="ltr">I<sub>E</sub> = I<sub>B</sub> + I<sub>C</sub></span>).</li>
            <li><span class="r">خصائص الدخل:</span> <span class="eq" dir="ltr">I<sub>B</sub></span> مقابل <span class="eq" dir="ltr">V<sub>BE</sub></span> (كالدايود: يبدأ التوصيل عند <span class="eq" dir="ltr">V<sub>BE</sub> ≈ 0.7 V</span>، ومقاومة الدخل <span class="eq" dir="ltr">R<sub>in</sub> = ΔV<sub>BE</sub>/ΔI<sub>B</sub></span> صغيرة).</li>
            <li><span class="r">خصائص الخرج:</span> <span class="eq" dir="ltr">I<sub>C</sub></span> مقابل <span class="eq" dir="ltr">V<sub>CE</sub></span> (أفقية تقريباً في الفعّالة، ومقاومة الخرج <span class="eq" dir="ltr">R<sub>out</sub> = ΔV<sub>CE</sub>/ΔI<sub>C</sub></span> كبيرة).</li>
          </ul>
        </div>

        <div class="formula-strip">I<sub>C(sat)</sub> = V<sub>CC</sub> / R<sub>C</sub> &nbsp;|&nbsp; I<sub>B(min)</sub> = I<sub>C(sat)</sub> / β &nbsp;|&nbsp; R<sub>B(max)</sub> = (V<sub>in</sub> − 0.7) / I<sub>B(min)</sub></div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head teal"><span class="sec-num">2</span><span class="sec-title">مناطق التشغيل الثلاث والترانزستور كعاكس <span class="ltr" dir="ltr">NOT</span></span></div>
          <table class="pastel-tbl navy">
            <thead><tr><th>المنطقة</th><th>I<sub>B</sub></th><th>I<sub>C</sub></th><th>V<sub>CE</sub></th><th>الحالة</th></tr></thead>
            <tbody>
              <tr><td class="c-sky">Cutoff</td><td><span class="eq" dir="ltr">0</span></td><td><span class="eq" dir="ltr">≈ 0</span></td><td><span class="eq" dir="ltr">≈ V<sub>CC</sub></span></td><td class="c-sky">مفتاح مفتوح (OFF)</td></tr>
              <tr><td class="c-amber">Active</td><td><span class="eq" dir="ltr">&lt; I<sub>B(min)</sub></span></td><td><span class="eq" dir="ltr">β·I<sub>B</sub></span></td><td><span class="eq" dir="ltr">0..V<sub>CC</sub></span></td><td class="c-amber">مكبّر (تناظري)</td></tr>
              <tr><td class="c-mint">Saturation</td><td><span class="eq" dir="ltr">≥ I<sub>B(min)</sub></span></td><td><span class="eq" dir="ltr">V<sub>CC</sub>/R<sub>C</sub></span></td><td><span class="eq" dir="ltr">≈ 0.2 V</span></td><td class="c-mint">مفتاح مغلق (ON)</td></tr>
            </tbody>
          </table>
        </div>

        <div class="trap-box">
          <div class="trap-title">⚠ شرط التشبع (<span class="ltr" dir="ltr">I<sub>B</sub></span>) + فخ زيادة تيار القاعدة:</div>
          لضمان التشبع يجب <span class="eq" dir="ltr">I<sub>B</sub> ≥ I<sub>C(sat)</sub>/β</span>، لذا نختار <span class="hl-amber">R<sub>B</sub> أصغر قليلاً من R<sub>B(max)</sub></span>! وفي التشبع <span class="w">لا يزداد I<sub>C</sub> بزيادة I<sub>B</sub></span> لأنه مقيد بـ <span class="eq" dir="ltr">V<sub>CC</sub>/R<sub>C</sub></span>.
        </div>
      </div>
    `
  },

  // ==================== LECTURE 5 — PAGE 10 ====================
  {
    pageNum: 10,
    lecTag: 'المحاضرة الخامسة · L05',
    lecTitle: 'تصميم المفتاح والقدرة + أسئلة الامتحان السريعة',
    partLabel: 'الجزء الثاني: مسائل و س/ج',
    bodyHtml: `
      <div class="col-box">
        <div>
          <div class="sec-head amber"><span class="sec-num">3</span><span class="sec-title">خلاصة المسائل المحلولة في المحاضرة 5</span></div>
          <table class="pastel-tbl teal">
            <thead><tr><th>المسألة</th><th>المعطيات</th><th>النتيجة المُتحقّق منها</th></tr></thead>
            <tbody>
              <tr><td class="c-sky">طرفا خط الحمل</td><td><span class="ltr" dir="ltr">V<sub>CC</sub>=7V, R<sub>C</sub>=1.2kΩ</span></td><td class="t-right">القطع <span class="eq" dir="ltr">7 V</span> | التشبع <span class="eq" dir="ltr">5.83 mA</span></td></tr>
              <tr><td class="c-amber">نقطة <span class="ltr" dir="ltr">Q-Point</span></td><td><span class="ltr" dir="ltr">V<sub>BB</sub>=10V, R<sub>B</sub>=47kΩ, R<sub>C</sub>=330Ω, V<sub>CC</sub>=20V, β=200</span></td><td class="t-right"><span class="eq" dir="ltr">I<sub>B</sub>=198μA, I<sub>C</sub>=39.6mA</span><br/><span class="eq" dir="ltr">V<sub>CE</sub>=6.93V</span> (فعّالة)</td></tr>
              <tr><td class="c-mint">تصميم <span class="ltr" dir="ltr">R<sub>B(max)</sub></span></td><td><span class="ltr" dir="ltr">V<sub>CC</sub>=10V, R<sub>C</sub>=1kΩ, β=200, V<sub>in</sub>=5V</span></td><td class="t-right"><span class="eq" dir="ltr">I<sub>C(sat)</sub>=10mA, I<sub>B(min)</sub>=50μA</span><br/><span class="eq" dir="ltr">R<sub>B(max)</sub> = 4.3/50μA = 86 kΩ</span></td></tr>
              <tr><td class="c-rose">حمل <span class="ltr" dir="ltr">200 mA</span></td><td><span class="ltr" dir="ltr">β=200, V<sub>in</sub>=5V</span></td><td class="t-right"><span class="eq" dir="ltr">I<sub>B</sub>=1mA → R<sub>B</sub>=4.3 kΩ</span></td></tr>
              <tr><td class="c-sky">القدرة المهدرة</td><td><span class="ltr" dir="ltr">V<sub>CC</sub>=10V, R<sub>C</sub>=1kΩ</span></td><td class="t-right">OFF: <span class="eq" dir="ltr">0mW</span> | ON: <span class="eq" dir="ltr">1.96mW</span><br/>المنتصف: <span class="eq" dir="ltr">25mW</span> (أكبر 13×!)</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="col-box">
        <div class="qa-banner">أسئلة ومصائد الامتحان السريعة — المحاضرة الخامسة (س / ج)</div>

        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q1</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">How does a Common-Emitter BJT switch operate as a digital NOT gate (Inverter)?</div><div class="qa-ar">كيف يعمل مفتاح الترانزستور كبوابة <span class="ltr" dir="ltr">NOT</span>؟</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span>عند <span class="eq" dir="ltr">V<sub>in</sub> = 0 V</span> يدخل القطع (<span class="ltr" dir="ltr">OFF</span>) فيصبح <span class="eq" dir="ltr">V<sub>out</sub> = V<sub>CC</sub> (1)</span>؛ وعند <span class="eq" dir="ltr">V<sub>in</sub> = HIGH</span> يتشبع (<span class="ltr" dir="ltr">ON</span>) فيصبح <span class="eq" dir="ltr">V<sub>out</sub> ≈ 0 V (0)</span>.</span></div>
        </div>

        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q2</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">Why is transistor power dissipation negligible in switching mode compared to amplifier mode?</div><div class="qa-ar">لماذا نهدر قدرة ضئيلة جداً في وضع المفتاح مقارنة بالمكبّر؟</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span>لأن <span class="eq" dir="ltr">P = V<sub>CE</sub>·I<sub>C</sub></span>؛ في القطع <span class="eq" dir="ltr">I<sub>C</sub> ≈ 0</span> وفي التشبع <span class="eq" dir="ltr">V<sub>CE</sub> ≈ 0.2 V</span>، فتكون القدرة شبه منعدمة مقارنة بمنتصف خط الحمل.</span></div>
        </div>

        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q3</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">For a BJT inverter with V<sub>CC</sub>=5V, R<sub>C</sub>=1kΩ, R<sub>B</sub>=10kΩ, β=100, and V<sub>in</sub>=5V, is it saturated?</div><div class="qa-ar">عاكس به <span class="eq" dir="ltr">V<sub>CC</sub>=5V, R<sub>C</sub>=1kΩ, R<sub>B</sub>=10kΩ, β=100</span> عند <span class="eq" dir="ltr">V<sub>in</sub>=5V</span>: هل هو مشبع؟</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span><span class="eq" dir="ltr">I<sub>B</sub> = 4.3/10k = 0.43 mA</span> بينما <span class="eq" dir="ltr">I<sub>B(min)</sub> = 5mA/100 = 0.05 mA</span>؛ إذن <span class="r">مشبع تماماً</span> (8.6 ضعف الحد الأدنى) و<span class="eq" dir="ltr">V<sub>out</sub> ≈ 0.2 V</span>.</span></div>
        </div>

        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q4</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">What is V<sub>CE</sub> of a BJT switch in Cutoff with a 9 V supply (V<sub>CC</sub> = 9 V)?</div><div class="qa-ar">ما قيمة <span class="eq" dir="ltr">V<sub>CE</sub></span> لمفتاح في حالة <span class="ltr" dir="ltr">Cutoff</span> مع مصدر <span class="eq" dir="ltr">V<sub>CC</sub> = 9 V</span>؟</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span><span class="eq" dir="ltr">V<sub>CE</sub> = V<sub>CC</sub> = 9 V</span> لأن <span class="eq" dir="ltr">I<sub>C</sub> = 0</span> فلا يوجد هبوط جهد على <span class="eq" dir="ltr">R<sub>C</sub></span>.</span></div>
        </div>
      </div>
    `
  },

  // ==================== LECTURE 6 — PAGE 11 ====================
  {
    pageNum: 11,
    lecTag: 'المحاضرة السادسة · L06',
    lecTitle: 'الدوائر المتكاملة ووسائط التخزين (ICs & Memory)',
    partLabel: 'الجزء الأول: المراجعة المركّزة',
    bodyHtml: `
      <div class="svg-card span-full">
        ${SVG_L6_FAMILIES_AND_MEM}
        <div class="svg-cap">شكل (6): مقارنة عائلات المنطق الرقمي (<span class="ltr" dir="ltr">TTL / ECL / CMOS</span>) وتسلسل وحدة الذاكرة (<span class="ltr" dir="ltr">RAM / ROM</span>) ووسائط التخزين</div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head"><span class="sec-num">1</span><span class="sec-title">الدائرة المتكاملة (<span class="ltr" dir="ltr">IC</span>)، التغليف، ودرجات التكامل</span></div>
          <ul class="notes-list">
            <li>تُصنّع المكونات على شريحة سيليكون واحدة (<span class="k">Die</span>) متصلة بأسلاك ذهبية للأرجل، ونعاملها كـ <span class="r">Black Box</span>. التغليف: <span class="ltr" dir="ltr">SIP, DIP, Flatpack, Metal Can</span>.</li>
            <li><span class="hl-amber">قاعدة ترقيم DIP:</span> الثلمة (<span class="ltr" dir="ltr">Notch</span>) يساراً ← الرجل <span class="eq" dir="ltr">1</span> أسفل اليسار، والعدّ <strong>عكس عقارب الساعة</strong>. الرجل المقابلة لـ <span class="eq" dir="ltr">p</span> هي <span class="eq" dir="ltr">N + 1 − p</span>.</li>
            <li><span class="k">التكامل:</span> <span class="eq" dir="ltr">SSI (3–30)</span> | <span class="eq" dir="ltr">MSI (30–300)</span> | <span class="eq" dir="ltr">LSI (300–3000)</span> | <span class="eq" dir="ltr">VLSI (&gt;3000)</span> بوابة/شريحة.</li>
            <li><span class="r">المميزات:</span> حجم صغير، رخص، سرعة، طاقة قليلة، موثوقية عالية، سهولة استبدال. <span class="w">القيود:</span> لا ملفات/محولات (<span class="ltr" dir="ltr">Inductors</span>)، قدرة محدودة (<span class="eq" dir="ltr">&lt;10 W</span>)، لا تُصلَح بل تُستبدل.</li>
          </ul>
        </div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head teal"><span class="sec-num">2</span><span class="sec-title">الدوائر الخطية (<span class="ltr" dir="ltr">Linear ICs</span>) وشريحة <span class="ltr" dir="ltr">CD4011</span></span></div>
          <ul class="notes-list teal-bul">
            <li><span class="k">Op-Amp:</span> مكبر تفاضلي عالي الكسب؛ بالتغذية السالبة (<span class="ltr" dir="ltr">R<sub>f</sub></span>) يستقر الكسب: العاكس <span class="eq" dir="ltr">A = −R<sub>f</sub>/R<sub>in</sub></span> (فرق طور <span class="eq" dir="ltr">180°</span>)، وغير العاكس <span class="eq" dir="ltr">A = 1 + R<sub>f</sub>/R<sub>in</sub></span> (بنفس الطور).</li>
            <li><span class="r">دوائر خطية أخرى:</span> <span class="k">Regulator</span> (تثبيت الجهد)، <span class="k">Timer</span> (تأخير بعدّ نبضات <span class="eq" dir="ltr">Delay = Pulses × T</span>)، <span class="k">Analog MUX</span> (<span class="ltr" dir="ltr">TDM</span>)، و<span class="k">Comparator</span> (<span class="eq" dir="ltr">A &gt; B ⇒ +5V</span>).</li>
            <li><span class="hl-mint">شريحة CD4011 (CMOS):</span> تحتوي <strong>4 بوابات <span class="ltr" dir="ltr">2-input NAND</span></strong> في غلاف <span class="ltr" dir="ltr">14-pin DIP</span>؛ التغذية <span class="eq" dir="ltr">V<sub>DD</sub> = Pin 14</span> والأرضي <span class="eq" dir="ltr">V<sub>SS</sub> = Pin 7</span>.</li>
          </ul>
        </div>

        <div class="formula-strip">DIP Opposite = N + 1 − p &nbsp;|&nbsp; Words = 2<sup>k</sup> &nbsp;|&nbsp; A<sub>inv</sub> = −R<sub>f</sub>/R<sub>in</sub></div>
      </div>
    `
  },

  // ==================== LECTURE 6 — PAGE 12 ====================
  {
    pageNum: 12,
    lecTag: 'المحاضرة السادسة · L06',
    lecTitle: 'مقارنة الذاكرة والوسائط + أسئلة الامتحان السريعة',
    partLabel: 'الجزء الثاني: مقارنات و س/ج',
    bodyHtml: `
      <div class="col-box">
        <div>
          <div class="sec-head amber"><span class="sec-num">3</span><span class="sec-title">مقارنة أنواع الذاكرة (<span class="ltr" dir="ltr">RAM / ROM</span>) ووسائط التخزين</span></div>
          <table class="pastel-tbl navy">
            <thead><tr><th>النوع</th><th>العملية</th><th>التطاير / المسح</th></tr></thead>
            <tbody>
              <tr><td class="c-rose">RAM</td><td>قراءة وكتابة</td><td><strong>متطايرة (<span class="ltr" dir="ltr">Volatile</span>)</strong> تفقد البيانات بانقطاع الكهرباء</td></tr>
              <tr><td class="c-mint">ROM</td><td>قراءة فقط</td><td>غير متطايرة (ثابتة من المصنع)</td></tr>
              <tr><td class="c-amber">PROM</td><td>برمجة مرة واحدة</td><td>بحرق الفيوزات (<span class="ltr" dir="ltr">Blowing Fuses</span>)</td></tr>
              <tr><td class="c-sky">EPROM</td><td>إعادة برمجة</td><td>تُمسح بالأشعة فوق البنفسجية (<span class="ltr" dir="ltr">UV Light</span>)</td></tr>
              <tr><td class="c-mint">EEPROM / Flash</td><td>إعادة برمجة</td><td>تُمسح <strong>كهربائياً</strong> (<span class="ltr" dir="ltr">Electrically</span>)</td></tr>
            </tbody>
          </table>
        </div>

        <div class="trap-box">
          <div class="trap-title">⚠ حساب سعة الذاكرة السريع:</div>
          <span class="eq" dir="ltr">k</span> خط عنوان تعنون <span class="eq" dir="ltr">2<sup>k</sup></span> كلمة! مثال: <span class="eq" dir="ltr">4 GB = 2<sup>2</sup> × 2<sup>30</sup> = 2<sup>32</sup></span> بايت ← تحتاج <strong>32 خط عنوان</strong>. ومثال <span class="eq" dir="ltr">10</span> خطوط عنوان و<span class="eq" dir="ltr">8-bit</span> تعطي <span class="eq" dir="ltr">1024</span> كلمة = <span class="eq" dir="ltr">8192 bit</span>.
        </div>
      </div>

      <div class="col-box">
        <div class="qa-banner">أسئلة ومصائد الامتحان السريعة — المحاضرة السادسة (س / ج)</div>

        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q1</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">On a 20-pin DIP IC, which pin is directly opposite to Pin 6?</div><div class="qa-ar">في شريحة <span class="ltr" dir="ltr">20-pin DIP</span>، ما الرجل المقابلة مباشرة للرجل <span class="eq" dir="ltr">6</span>؟</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span>بتطبيق <span class="eq" dir="ltr">N + 1 − p = 20 + 1 − 6 = 15</span>.</span></div>
        </div>

        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q2</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">Which logic family is fastest, and which consumes the lowest static power? Why?</div><div class="qa-ar">أي عائلة منطقية هي الأسرع؟ وأيها الأقل استهلاكاً للطاقة؟ ولماذا؟</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span><strong><span class="ltr" dir="ltr">ECL</span> الأسرع</strong> لأن ترانزستوراتها غير مشبعة؛ و<strong><span class="ltr" dir="ltr">CMOS</span> الأقل طاقة</strong> لتكامل <span class="ltr" dir="ltr">N-MOS</span> و<span class="ltr" dir="ltr">P-MOS</span>.</span></div>
        </div>

        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q3</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">How many 4011 CMOS Quad NAND IC chips are needed to build three 2-input OR gates?</div><div class="qa-ar">كم شريحة <span class="ltr" dir="ltr">4011</span> نحتاج لبناء 3 بوابات <span class="ltr" dir="ltr">OR</span>؟</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span>كل بوابة <span class="ltr" dir="ltr">OR</span> تحتاج 3 بوابات <span class="ltr" dir="ltr">NAND</span> ← المجموع <span class="eq" dir="ltr">9</span> بوابات؛ وبما أن الشريحة بها 4 بوابات ← نحتاج <strong>3 شرائح <span class="ltr" dir="ltr">4011</span></strong> (ويتبقى 3 بوابات احتياطية).</span></div>
        </div>

        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q4</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">An inverting Op-Amp has R<sub>in</sub> = 10 kΩ, R<sub>f</sub> = 100 kΩ, and V<sub>in</sub> = 0.2 V. Find V<sub>out</sub>.</div><div class="qa-ar">مكبر عمليات عاكس فيه <span class="eq" dir="ltr">R<sub>in</sub>=10kΩ, R<sub>f</sub>=100kΩ, V<sub>in</sub>=0.2V</span>، أوجد <span class="eq" dir="ltr">V<sub>out</sub></span>.</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span>الكسب <span class="eq" dir="ltr">A = −100/10 = −10</span> إذن <span class="eq" dir="ltr">V<sub>out</sub> = −2 V</span> (ولو غير عاكس: <span class="eq" dir="ltr">A = 11 ⇒ V<sub>out</sub> = 2.2 V</span>).</span></div>
        </div>

        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q5</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">Why are high-power amplifiers (>10 W) and large inductors not fabricated inside ICs?</div><div class="qa-ar">لماذا لا تُصنّع مكبرات القدرة الضخمة داخل <span class="ltr" dir="ltr">ICs</span>؟</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span>لأن القدرة العالية تتطلب حجماً مادياً كبيراً لتشتيت الحرارة، بينما الـ <span class="ltr" dir="ltr">IC</span> صغيرة ومحدودة بأقل من <span class="eq" dir="ltr">10 W</span>.</span></div>
        </div>
      </div>
    `
  },

  // ==================== LECTURE 7 — PAGE 13 ====================
  {
    pageNum: 13,
    lecTag: 'المحاضرة السابعة · L07',
    lecTitle: 'الدوائر التوافقية: الجوامع، الطوارح، PLDs، و MUX/Decoder',
    partLabel: 'الجزء الأول: المراجعة المركّزة',
    bodyHtml: `
      <div class="svg-card span-full">
        ${SVG_L7_ADDERS_BLOCKS}
        <div class="svg-cap">شكل (7): الجامع النصفي والكامل (<span class="ltr" dir="ltr">2 HA + OR</span>)، سلسلة <span class="ltr" dir="ltr">Ripple-Carry Adder</span>، وكتل <span class="ltr" dir="ltr">MUX / Decoder / PLDs</span></div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head"><span class="sec-num">1</span><span class="sec-title">الجامع النصفي والكامل (<span class="ltr" dir="ltr">Half &amp; Full Adder</span>)</span></div>
          <ul class="notes-list">
            <li><span class="k">Half Adder (2→2):</span> <span class="eq" dir="ltr">S = A ⊕ B = A'B + AB'</span>، <span class="eq" dir="ltr">C = A·B</span> (لا يقبل <span class="ltr" dir="ltr">C<sub>in</sub></span>).</li>
            <li><span class="k">Full Adder (3→2):</span> <span class="eq" dir="ltr">S = Σm(1,2,4,7) = A ⊕ B ⊕ C<sub>in</sub></span> (عدد الآحاد <strong>فردي</strong>: 1 أو 3)، وبفك <span class="ltr" dir="ltr">SOP</span>: <span class="eq" dir="ltr">A'B'C<sub>in</sub> + A'BC<sub>in</sub>' + AB'C<sub>in</sub>' + ABC<sub>in</sub></span>.</li>
            <li><span class="r">حمل الخرج (<span class="ltr" dir="ltr">C<sub>out</sub></span>):</span> <span class="eq" dir="ltr">C<sub>out</sub> = Σm(3,5,6,7) = AB + AC<sub>in</sub> + BC<sub>in</sub> = AB + C<sub>in</sub>(A ⊕ B)</span> (يخرج <span class="eq" dir="ltr">1</span> عند وجود <strong>مدخلين أو أكثر = 1</strong>).</li>
            <li><span class="hl-amber">قواعد ذهبية للجامع الكامل:</span> <span class="eq" dir="ltr">FA = 2 HA + OR</span> | لجمع عددين بـ <span class="eq" dir="ltr">n</span> بت نحتاج <strong><span class="eq" dir="ltr">n Full Adders</span></strong> (بجعل <span class="eq" dir="ltr">C<sub>0</sub> = 0</span>) وأقصى ناتج طوله <strong><span class="eq" dir="ltr">(n + 1)</span> بت</strong>!</li>
          </ul>
        </div>

        <div>
          <div class="sec-head amber"><span class="sec-num">2</span><span class="sec-title">الطوارح والجامع/الطارح (<span class="ltr" dir="ltr">Adder/Subtractor</span>)</span></div>
          <ul class="notes-list">
            <li><span class="k">Half Subtractor:</span> <span class="eq" dir="ltr">D = X ⊕ Y</span>، <span class="eq" dir="ltr">B = X'Y</span>. <span class="k">Full Subtractor:</span> <span class="eq" dir="ltr">D = A ⊕ B ⊕ B<sub>in</sub></span>، <span class="eq" dir="ltr">B<sub>out</sub> = A'B + A'B<sub>in</sub> + BB<sub>in</sub></span>.</li>
            <li><span class="r">4-Bit Adder/Subtractor:</span> نضع بوابات <span class="ltr" dir="ltr">XOR</span> على <span class="ltr" dir="ltr">B</span> مع خط تحكم <span class="eq" dir="ltr">M</span> و<span class="eq" dir="ltr">C<sub>0</sub> = M</span>: عند <span class="eq" dir="ltr">M=0 ⇒ A+B</span>، وعند <span class="eq" dir="ltr">M=1 ⇒ A+B'+1 = A−B</span>.</li>
          </ul>
        </div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head teal"><span class="sec-num">3</span><span class="sec-title">مقارنة <span class="ltr" dir="ltr">PLDs</span> والكتل التوافقية (<span class="ltr" dir="ltr">Decoder / MUX</span>)</span></div>
          <table class="pastel-tbl navy">
            <thead><tr><th>الكتلة</th><th>المداخل → المخارج</th><th>المعادلة / الوظيفة الجوهرية</th></tr></thead>
            <tbody>
              <tr><td class="c-amber">PROM / PAL / PLA</td><td><span class="ltr" dir="ltr">AND → OR</span></td><td class="t-right"><span class="ltr" dir="ltr">PROM</span> (AND ثابت) | <span class="ltr" dir="ltr">PAL</span> (OR ثابت) | <span class="ltr" dir="ltr">PLA</span> (كلاهما قابل للبرمجة ويشارك الحدود)</td></tr>
              <tr><td class="c-mint">Decoder</td><td><span class="ltr" dir="ltr">n → 2<sup>n</sup></span></td><td class="t-right">مخرج واحد نشط (<span class="ltr" dir="ltr">Minterm</span>)؛ <span class="ltr" dir="ltr">Decoder + OR</span> ينفّذ أي <span class="ltr" dir="ltr">Σm</span></td></tr>
              <tr><td class="c-sky">7-Segment</td><td><span class="ltr" dir="ltr">4 BCD → a..g</span></td><td class="t-right"><span class="eq" dir="ltr">a = A+C+BD+B'D'</span> | <span class="eq" dir="ltr">g = A+BC'+CD'+B'C</span></td></tr>
              <tr><td class="c-rose">Encoder</td><td><span class="ltr" dir="ltr">2<sup>n</sup> → n</span></td><td class="t-right">عكس المفكك؛ <span class="ltr" dir="ltr">4→2</span>: <span class="eq" dir="ltr">X=D<sub>2</sub>+D<sub>3</sub>, Y=D<sub>1</sub>+D<sub>3</sub></span></td></tr>
              <tr><td class="c-sky">MUX / DEMUX</td><td><span class="ltr" dir="ltr">2<sup>n</sup>→1 / 1→2<sup>n</sup></span></td><td class="t-right"><span class="eq" dir="ltr">n</span> خط اختيار؛ <span class="ltr" dir="ltr">2→1</span>: <span class="eq" dir="ltr">Y = S'I<sub>0</sub> + SI<sub>1</sub></span></td></tr>
            </tbody>
          </table>
        </div>

        <div class="trap-box">
          <div class="trap-title">⚠ فخ بناء <span class="ltr" dir="ltr">4×16 Decoder</span> من <span class="ltr" dir="ltr">2×4</span>:</div>
          نحتاج <strong>5 مفككات</strong> (4 للصف السفلي + 1 خامس لتمكينها عبر <span class="ltr" dir="ltr">Enable</span>)، وليس 4 فقط!
        </div>
      </div>
    `
  },

  // ==================== LECTURE 7 — PAGE 14 ====================
  {
    pageNum: 14,
    lecTag: 'المحاضرة السابعة · L07',
    lecTitle: 'جدول الجامع الكامل والتطبيقات + أسئلة الامتحان السريعة',
    partLabel: 'الجزء الثاني: جداول و س/ج',
    bodyHtml: `
      <div class="col-box">
        <div>
          <div class="sec-head teal"><span class="sec-num">4</span><span class="sec-title">جدول الحقيقة للجامع الكامل (<span class="ltr" dir="ltr">Full Adder</span>)</span></div>
          <table class="pastel-tbl teal">
            <thead><tr><th>A</th><th>B</th><th>C<sub>in</sub></th><th>Sum</th><th>C<sub>out</sub></th><th>الملاحظة</th></tr></thead>
            <tbody>
              <tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td class="c-slate">0 آحاد</td></tr>
              <tr><td>0</td><td>0</td><td>1</td><td class="c-mint">1</td><td>0</td><td class="c-mint">فردي (1)</td></tr>
              <tr><td>0</td><td>1</td><td>0</td><td class="c-mint">1</td><td>0</td><td class="c-mint">فردي (1)</td></tr>
              <tr><td>0</td><td>1</td><td>1</td><td>0</td><td class="c-amber">1</td><td class="c-amber">≥ 2 آحاد</td></tr>
              <tr><td>1</td><td>0</td><td>0</td><td class="c-mint">1</td><td>0</td><td class="c-mint">فردي (1)</td></tr>
              <tr><td>1</td><td>0</td><td>1</td><td>0</td><td class="c-amber">1</td><td class="c-amber">≥ 2 آحاد</td></tr>
              <tr><td>1</td><td>1</td><td>0</td><td>0</td><td class="c-amber">1</td><td class="c-amber">≥ 2 آحاد</td></tr>
              <tr><td>1</td><td>1</td><td>1</td><td class="c-mint">1</td><td class="c-amber">1</td><td class="c-rose">3 آحاد</td></tr>
            </tbody>
          </table>
        </div>

        <div class="trap-box">
          <div class="trap-title">★ مسائل محلولة سريعة (L07):</div>
          • <span class="eq" dir="ltr">1011 + 0110 = 1 0001<sub>2</sub> (= 17)</span> (<span class="eq" dir="ltr">C<sub>4</sub>=1</span>).<br/>
          • طرح بـ <span class="eq" dir="ltr">M=1</span>: <span class="eq" dir="ltr">0111 − 0101 = 0111+1010+1 = (1)0010 (= 2)</span>.<br/>
          • <span class="eq" dir="ltr">F(A,B,C)=Σm(1,2,6,7)</span> بـ <span class="ltr" dir="ltr">4×1 MUX</span> (<span class="eq" dir="ltr">S<sub>1</sub>=A, S<sub>0</sub>=B</span>): <span class="eq" dir="ltr">I<sub>0</sub>=C, I<sub>1</sub>=C', I<sub>2</sub>=0, I<sub>3</sub>=1</span>.
        </div>
      </div>

      <div class="col-box">
        <div class="qa-banner">أسئلة ومصائد الامتحان السريعة — المحاضرة السابعة (س / ج)</div>

        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q1</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">How many select lines are required for a 32-to-1 Multiplexer (MUX)?</div><div class="qa-ar">كم خط اختيار (<span class="ltr" dir="ltr">Select Lines</span>) يحتاجه <span class="ltr" dir="ltr">32-to-1 MUX</span>؟</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span><strong>5 خطوط اختيار</strong> لأن <span class="eq" dir="ltr">2<sup>5</sup> = 32</span>.</span></div>
        </div>

        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q2</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">Which PLD has a fixed AND array, and which PLD offers the highest flexibility?</div><div class="qa-ar">أي نوع من الـ <span class="ltr" dir="ltr">PLDs</span> يمتلك مصفوفة <span class="ltr" dir="ltr">AND</span> ثابتة؟ وأيها الأكثر مرونة؟</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span><strong><span class="ltr" dir="ltr">PROM</span></strong> له مصفوفة <span class="ltr" dir="ltr">AND</span> ثابتة (مفكك شفرة)، و<strong><span class="ltr" dir="ltr">PLA</span></strong> الأكثر مرونة لأن كلتا المصفوفتين قابلتان للبرمجة.</span></div>
        </div>

        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q3</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">How do you implement a Full Adder using a 3-to-8 Decoder and two OR gates?</div><div class="qa-ar">كيف ننفّذ <span class="ltr" dir="ltr">Full Adder</span> باستخدام <span class="ltr" dir="ltr">3-to-8 Decoder</span> وبوابتي <span class="ltr" dir="ltr">OR</span>؟</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span>نصل مخارج المفكك <span class="eq" dir="ltr">1, 2, 4, 7</span> ببوابة <span class="ltr" dir="ltr">OR</span> لإنتاج <span class="eq" dir="ltr">S</span>، والمخارج <span class="eq" dir="ltr">3, 5, 6, 7</span> ببوابة <span class="ltr" dir="ltr">OR</span> ثانية لإنتاج <span class="eq" dir="ltr">C<sub>out</sub></span>.</span></div>
        </div>

        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q4</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">In a Full Subtractor with A = 0, B = 1, B<sub>in</sub> = 1, find Difference (D) and Borrow-out (B<sub>out</sub>).</div><div class="qa-ar">في <span class="ltr" dir="ltr">Full Subtractor</span> عند <span class="eq" dir="ltr">A=0, B=1, B<sub>in</sub>=1</span>: ما قيمتا <span class="eq" dir="ltr">D</span> و<span class="eq" dir="ltr">B<sub>out</sub></span>؟</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span><span class="eq" dir="ltr">0 − 1 − 1 = −2</span> ← نستلف 2 فنحصل على <span class="eq" dir="ltr">D = 0</span> و<span class="eq" dir="ltr">B<sub>out</sub> = 1</span>.</span></div>
        </div>

        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q5</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">In an 8-to-3 Binary Encoder, what is the 3-bit output (X, Y, Z) when input D<sub>5</sub> is active?</div><div class="qa-ar">في مشفّر <span class="ltr" dir="ltr">8-to-3 Encoder</span>، ما الخرج عند تنشيط <span class="eq" dir="ltr">D<sub>5</sub></span>؟</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span><span class="eq" dir="ltr">X=D<sub>4</sub>+D<sub>5</sub>+D<sub>6</sub>+D<sub>7</sub>=1</span>، <span class="eq" dir="ltr">Y=D<sub>2</sub>+D<sub>3</sub>+D<sub>6</sub>+D<sub>7</sub>=0</span>، <span class="eq" dir="ltr">Z=D<sub>1</sub>+D<sub>3</sub>+D<sub>5</sub>+D<sub>7</sub>=1</span> ← الخرج <span class="eq" dir="ltr">101<sub>2</sub> (= 5)</span>.</span></div>
        </div>
      </div>
    `
  }
];
