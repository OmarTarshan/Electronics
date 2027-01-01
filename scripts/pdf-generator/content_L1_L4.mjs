import {
  SVG_L1_FLOW_AND_MAP,
  SVG_L2_LEVELS_AND_PULLS,
  SVG_L3_GATES_AND_UNIV,
  SVG_L4_SIMPLIFICATION
} from './svgs.mjs';

export const PAGES_L1_L4 = [
  // ==================== LECTURE 1 — PAGE 1 ====================
  {
    pageNum: 1,
    lecTag: 'المحاضرة الأولى · L01',
    lecTitle: 'أنظمة العد والحساب الثنائي (Number Systems)',
    partLabel: 'الجزء الأول: المراجعة المركّزة',
    bodyHtml: `
      <div class="svg-card span-full">
        ${SVG_L1_FLOW_AND_MAP}
        <div class="svg-cap">شكل (1): مسار الإشارة التناظرية/الرقمية (<span class="ltr" dir="ltr">ADC / DAC</span>) وخريطة التحويل الذهبية بين أنظمة العد الأربعة</div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head"><span class="sec-num">1</span><span class="sec-title">التناظري (<span class="ltr" dir="ltr">Analog</span>) مقابل الرقمي (<span class="ltr" dir="ltr">Digital</span>)</span></div>
          <ul class="notes-list">
            <li><span class="k">الإشارة التناظرية (<span class="ltr" dir="ltr">Analog</span>):</span> مدىً <span class="hl-amber">متصل لانهائي</span> من القيم بين حدّين (مثل حرارة الفرن <span class="eq" dir="ltr">64.958 °C</span>، الضغط، الصوت، سرعة الرياح).</li>
            <li><span class="r">الإشارة الرقمية (<span class="ltr" dir="ltr">Digital</span>):</span> خطوات <span class="hl-mint">منفصلة</span> تُمثّل بالثنائي (<span class="eq" dir="ltr">0 / 1</span>)؛ تتميز بسهولة التصميم، الدقة، القابلية للبرمجة، <span class="w">مناعة عالية ضد الضوضاء الكهروستاتيكية</span>، سهولة التخزين، والتصنيع في <span class="ltr" dir="ltr">ICs</span>.</li>
            <li>لربط العالم الحقيقي التناظري بالحاسوب: نضع <span class="k">ADC</span> عند الدخل و<span class="r">DAC</span> عند الخرج (مثل مشغّل <span class="ltr" dir="ltr">CD</span>).</li>
          </ul>
        </div>

        <div>
          <div class="sec-head teal"><span class="sec-num">2</span><span class="sec-title">الوزن الموضعي وأنظمة العد الأربعة</span></div>
          <ul class="notes-list teal-bul">
            <li>قيمة أي رقم تعتمد على 3 عوامل: <span class="k">الرقم نفسه</span> + <span class="r">موضعه</span> + <span class="w">الأساس (<span class="ltr" dir="ltr">Base b</span>)</span>. الخانة اليسرى <span class="ltr" dir="ltr">MSB/MSD</span> واليمنى <span class="ltr" dir="ltr">LSB/LSD</span>.</li>
            <li>بعدد <span class="eq" dir="ltr">n</span> بت نعدّ من <span class="eq" dir="ltr">0</span> إلى <span class="eq" dir="ltr">2<sup>n</sup> − 1</span> (4 بت تعطي 16 حالة: <span class="eq" dir="ltr">0–15</span>).</li>
            <li>لماذا الثنائي في الحاسوب؟ لأن الترانزستورات <span class="hl-mint">ثنائية الاستقرار (<span class="ltr" dir="ltr">Bistable: ON/OFF</span>)</span>. ولماذا <span class="k">Hex</span> بدل <span class="ltr" dir="ltr">Octal</span> في حواسيب 8/16 بت؟ لأن كل رقم هيكس = <span class="eq" dir="ltr">4 bits</span> فيقسم البايت لرقمين بالضبط.</li>
          </ul>
        </div>

        <div class="formula-strip">N = d<sub>n</sub>·b<sup>n</sup> + … + d<sub>0</sub>·b<sup>0</sup> + d<sub>−1</sub>·b<sup>−1</sup> + …</div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head amber"><span class="sec-num">3</span><span class="sec-title">قواعد التحويل الذهبية بين الأنظمة</span></div>
          <table class="pastel-tbl teal">
            <thead><tr><th>التحويل</th><th>الطريقة</th><th>القراءة</th></tr></thead>
            <tbody>
              <tr><td class="c-sky">أي أساس → عشري</td><td>اضرب كل رقم في وزنه <span class="eq" dir="ltr">b<sup>i</sup></span> واجمع</td><td class="c-slate">—</td></tr>
              <tr><td class="c-amber">عشري (صحيح) → <span class="ltr" dir="ltr">b</span></td><td>قسمة متكررة على <span class="eq" dir="ltr">b</span> وتسجيل البواقي</td><td class="c-mint">أسفل ← أعلى</td></tr>
              <tr><td class="c-amber">عشري (كسر) → <span class="ltr" dir="ltr">b</span></td><td>ضرب الكسر فقط في <span class="eq" dir="ltr">b</span> وأخذ الصحيح</td><td class="c-rose">أعلى ← أسفل</td></tr>
              <tr><td class="c-mint">ثنائي ↔ ثماني/هيكس</td><td>تجميع من العلامة: <strong>3 بت</strong> أو <strong>4 بت</strong></td><td class="c-slate">إكمال أصفار</td></tr>
              <tr><td class="c-rose">ثماني ↔ هيكس</td><td>حوّل إلى <strong>ثنائي كوسيط</strong> ثم أعد التجميع</td><td class="c-sky">الأسرع</td></tr>
            </tbody>
          </table>
        </div>

        <div>
          <div class="sec-head"><span class="sec-num">4</span><span class="sec-title">أمثلة تحويل سريعة مُتحقَّق منها</span></div>
          <ul class="notes-list">
            <li><span class="eq" dir="ltr">110.101<sub>2</sub> = 4 + 2 + 0.5 + 0.125 = 6.625<sub>10</sub></span></li>
            <li><span class="eq" dir="ltr">2AF<sub>16</sub> = 2×256 + 10×16 + 15 = 687<sub>10</sub></span></li>
            <li><span class="eq" dir="ltr">349<sub>10</sub> = 101011101<sub>2</sub> = 535<sub>8</sub> = 15D<sub>16</sub></span></li>
            <li><span class="eq" dir="ltr">57.4801<sub>10</sub> ≈ 111001.0111101<sub>2</sub></span> <span class="w">(تصحيح: الصحيح <span class="ltr" dir="ltr">111001<sub>2</sub></span> وليس <span class="ltr" dir="ltr">1110001</span>!)</span></li>
            <li><span class="eq" dir="ltr">0.52<sub>10</sub> ≈ 0.4121<sub>8</sub></span> (بضرب الكسر في 8 أربع مرات).</li>
          </ul>
        </div>

        <div class="trap-box">
          <div class="trap-title">⚠ فخ امتحاني قاتل:</div>
          الرقمان <span class="eq" dir="ltr">8, 9</span> <strong>ممنوعان تماماً</strong> في النظام الثماني (<span class="eq" dir="ltr">0–7</span> فقط)، ولا يوجد حرف بعد <span class="eq" dir="ltr">F</span> في الهيكس!
        </div>
      </div>

      <div class="span-full">
        <table class="pastel-tbl navy">
          <thead><tr><th>النظام</th><th>الأساس</th><th>الرموز المسموحة</th><th>الأوزان الصحيحة</th><th>الأوزان الكسرية</th><th>مثال مرجعي</th></tr></thead>
          <tbody>
            <tr><td class="c-amber">Decimal</td><td>10</td><td class="c-slate"><span class="ltr" dir="ltr">0 – 9</span></td><td><span class="ltr" dir="ltr">1, 10, 100, 1000</span></td><td><span class="ltr" dir="ltr">0.1, 0.01</span></td><td class="c-sky"><span class="ltr" dir="ltr">1457<sub>10</sub></span></td></tr>
            <tr><td class="c-mint">Binary</td><td>2</td><td class="c-slate"><span class="ltr" dir="ltr">0, 1 (bits)</span></td><td><span class="ltr" dir="ltr">1, 2, 4, 8, 16, 32</span></td><td><span class="ltr" dir="ltr">0.5, 0.25, 0.125</span></td><td class="c-sky"><span class="ltr" dir="ltr">110101<sub>2</sub> = 53<sub>10</sub></span></td></tr>
            <tr><td class="c-sky">Octal</td><td>8</td><td class="c-slate"><span class="ltr" dir="ltr">0 – 7</span></td><td><span class="ltr" dir="ltr">1, 8, 64, 512</span></td><td><span class="ltr" dir="ltr">1/8, 1/64</span></td><td class="c-sky"><span class="ltr" dir="ltr">237<sub>8</sub> = 159<sub>10</sub></span></td></tr>
            <tr><td class="c-rose">Hexadecimal</td><td>16</td><td class="c-slate"><span class="ltr" dir="ltr">0–9, A(10)–F(15)</span></td><td><span class="ltr" dir="ltr">1, 16, 256, 4096</span></td><td><span class="ltr" dir="ltr">1/16, 1/256</span></td><td class="c-sky"><span class="ltr" dir="ltr">1056<sub>16</sub> = 10126<sub>8</sub></span></td></tr>
          </tbody>
        </table>
      </div>
    `
  },

  // ==================== LECTURE 1 — PAGE 2 ====================
  {
    pageNum: 2,
    lecTag: 'المحاضرة الأولى · L01',
    lecTitle: 'الحساب الثنائي والمتممات + أسئلة الامتحان السريعة',
    partLabel: 'الجزء الثاني: الحسابات و س/ج',
    bodyHtml: `
      <div class="col-box">
        <div>
          <div class="sec-head teal"><span class="sec-num">5</span><span class="sec-title">الجمع الثنائي والمتمم الأول والثاني</span></div>
          <ul class="notes-list teal-bul">
            <li><span class="r">قواعد الجمع:</span> <span class="eq" dir="ltr">0+0=0</span> | <span class="eq" dir="ltr">0+1=1</span> | <span class="eq" dir="ltr">1+1=0 (Carry 1)</span> | <span class="eq" dir="ltr">1+1+1=1 (Carry 1)</span>.</li>
            <li><span class="k">1's Complement:</span> اقلب كل بت (<span class="eq" dir="ltr">0↔1</span>) بعد تثبيت عدد البتات (مثلاً 8 بت).</li>
            <li><span class="k">2's Complement:</span> أضف <span class="eq" dir="ltr">1</span> إلى الـ <span class="hl-amber">LSB</span> (أقصى خانة يميناً حتى في الكسور! مثال: <span class="eq" dir="ltr">4.625 = 0100.1010 → 1's: 1011.0101 → 2's: 1011.0110</span>).</li>
            <li><span class="r">صيغة المقدار الحقيقي (<span class="ltr" dir="ltr">Sign-Magnitude</span>):</span> الـ <span class="ltr" dir="ltr">MSB</span> للإشارة: <span class="eq" dir="ltr">0 = +</span> و<span class="eq" dir="ltr">1 = −</span> (مثال: <span class="eq" dir="ltr">+19 = 00010011</span> و<span class="eq" dir="ltr">−19 = 10010011</span>).</li>
          </ul>
        </div>

        <div>
          <div class="sec-head amber"><span class="sec-num">6</span><span class="sec-title">خوارزمية الطرح الموقّع بـ <span class="ltr" dir="ltr">2's Complement</span> (8-bit)</span></div>
          <ul class="notes-list">
            <li>احسب <span class="eq" dir="ltr">A − B = A + 2's(B)</span> ثم <span class="w">أهمل أي Carry خارج البت الثامن</span>.</li>
            <li>إذا كان <span class="eq" dir="ltr">MSB = 0</span> ← الناتج <span class="hl-mint">موجب وجاهز</span>. مثال: <span class="eq" dir="ltr">75 − 42 = 01001011 + 11010110 = (1)00100001 = +33</span>.</li>
            <li>إذا كان <span class="eq" dir="ltr">MSB = 1</span> ← الناتج <span class="hl-rose">سالب</span>: خذ <span class="ltr" dir="ltr">2's</span> للناتج ثم ضع <span class="eq" dir="ltr">MSB = 1</span>. مثال: <span class="eq" dir="ltr">−75 − 42 → 10001011 → 2's: 01110101 (117) → 11110101 (−117)</span>.</li>
            <li>لحالة <span class="eq" dir="ltr">−A − (−B)</span>: أعد كتابتها كـ <span class="eq" dir="ltr">B − A</span> (مثال: <span class="eq" dir="ltr">−75 − (−42) = 42 − 75 = 10100001 = −33</span>).</li>
          </ul>
        </div>

        <div class="trap-box">
          <div class="trap-title">⚠ تصحيح مهم في مسائل الكتاب:</div>
          نتيجة طرح <span class="eq" dir="ltr">1101<sub>2</sub> − 1010<sub>2</sub></span> هي <span class="eq" dir="ltr">0011<sub>2</sub> (= 3)</span> لأن <span class="eq" dir="ltr">13 − 10 = 3</span> (طُبعت خطأً <span class="eq" dir="ltr">0010</span> في مفتاح الكتاب).
        </div>
      </div>

      <div class="col-box">
        <div class="qa-banner">أسئلة ومصائد الامتحان السريعة — المحاضرة الأولى (س / ج)</div>

        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q1</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">Which signal is more affected by electrostatic noise: Analog or Digital, and why?</div><div class="qa-ar">أيهما أكثر تأثراً بالضوضاء الكهروستاتيكية: الإشارة التناظرية أم الرقمية؟ ولماذا؟</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span><strong>التناظرية (<span class="ltr" dir="ltr">Analog</span>)</strong> لأن أي تغير صغير بالجهد يغيّر القيمة فوراً، بينما الرقمية تتجاهل الضوضاء الصغيرة طالما بقيت ضمن حدود <span class="ltr" dir="ltr">0</span> أو <span class="ltr" dir="ltr">1</span>.</span></div>
        </div>

        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q2</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">True or False: An ADC outputs an analog voltage, and a CD player is an example of a DAC.</div><div class="qa-ar">صح أم خطأ: محوّل <span class="ltr" dir="ltr">ADC</span> يخرج جهداً تناظرياً، ومشغّل <span class="ltr" dir="ltr">CD</span> مثال على <span class="ltr" dir="ltr">DAC</span>؟</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span>الشق الأول <span class="w">خطأ (False)</span> لأن <span class="ltr" dir="ltr">ADC</span> يخرج إشارة <strong>رقمية</strong>، والشق الثاني <span class="r">صحيح (True)</span> لأن مشغّل <span class="ltr" dir="ltr">CD</span> يحوّل البيانات الرقمية لصوت تناظري عبر <span class="ltr" dir="ltr">DAC</span>.</span></div>
        </div>

        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q3</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">Why is the base written as a subscript? Compare 101<sub>2</sub> versus 101<sub>10</sub>.</div><div class="qa-ar">لماذا نكتب الأساس كدليل سفلي؟ وما قيمة <span class="eq" dir="ltr">101<sub>2</sub></span> مقابل <span class="eq" dir="ltr">101<sub>10</sub></span>؟</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span>لمنع الالتباس (<span class="ltr" dir="ltr">to avoid ambiguity</span>)؛ فـ <span class="eq" dir="ltr">101<sub>2</sub> = 5<sub>10</sub></span> بينما <span class="eq" dir="ltr">101<sub>10</sub></span> تساوي مائة وواحد!</span></div>
        </div>

        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q4</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">What is the fastest method to convert 5A8<sub>16</sub> to Octal?</div><div class="qa-ar">ما أسرع طريقة لتحويل <span class="eq" dir="ltr">5A8<sub>16</sub></span> إلى النظام الثماني؟</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span>فكّ كل رقم هيكس إلى 4 بت: <span class="eq" dir="ltr">0101 1010 1000<sub>2</sub></span> ثم أعد تجميعها ثلاثيات: <span class="eq" dir="ltr">010 110 101 000<sub>2</sub> = 2650<sub>8</sub></span>.</span></div>
        </div>

        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q5</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">How is the sign of the product or quotient determined in signed binary multiplication/division?</div><div class="qa-ar">كيف نحدد إشارة ناتج الضرب أو القسمة الثنائية لعددين موقّعين؟</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span>نضرب/نقسم المقادير فقط، ونجمع بتّي الإشارة ونأخذ الـ <span class="ltr" dir="ltr">LSB</span> (<span class="eq" dir="ltr">0</span> موجب، <span class="eq" dir="ltr">1</span> سالب).</span></div>
        </div>
      </div>
    `
  },

  // ==================== LECTURE 2 — PAGE 3 ====================
  {
    pageNum: 3,
    lecTag: 'المحاضرة الثانية · L02',
    lecTitle: 'مقدمة في الدوائر المنطقية (Introduction to Logic Circuits)',
    partLabel: 'الجزء الأول: المراجعة المركّزة',
    bodyHtml: `
      <div class="svg-card span-full">
        ${SVG_L2_LEVELS_AND_PULLS}
        <div class="svg-cap">شكل (2): نطاقات الجهد وهامش الضوضاء (<span class="ltr" dir="ltr">Noise Margin</span>) لبوابة <span class="ltr" dir="ltr">5V</span>، ومقارنة دائرتي <span class="ltr" dir="ltr">Pull-Down</span> و<span class="ltr" dir="ltr">Pull-Up</span></div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head"><span class="sec-num">1</span><span class="sec-title">الدائرة المنطقية والتوافقية مقابل التتابعية</span></div>
          <ul class="notes-list">
            <li><span class="k">الدائرة المنطقية:</span> تعالج إشارات رقمية (<span class="eq" dir="ltr">0 / 1</span>) وتُبنى من <span class="r">بوابات منطقية (<span class="ltr" dir="ltr">Logic Gates</span>)</span> لكل منها مخرج واحد ومدخل واحد أو أكثر.</li>
            <li><span class="r">التوافقية (<span class="ltr" dir="ltr">Combinational</span>):</span> <span class="hl-mint">بلا ذاكرة</span>؛ الخرج يعتمد <strong>فقط على المداخل الحالية</strong> ويتغير فوراً، وتُوصف بـ <span class="k">Truth Table</span>. أمثلة: البوابات، <span class="ltr" dir="ltr">Half/Full Adder</span>، <span class="ltr" dir="ltr">MUX</span>.</li>
            <li><span class="w">التتابعية (<span class="ltr" dir="ltr">Sequential</span>):</span> <span class="hl-rose">بها ذاكرة وتغذية راجعة</span>؛ الخرج يعتمد على المداخل الحالية والسابقة، وتُوصف بـ <span class="k">State Table</span>. أمثلة: <span class="ltr" dir="ltr">Flip-Flops, Latches, Counters, Shift Registers</span>.</li>
          </ul>
        </div>

        <div>
          <div class="sec-head teal"><span class="sec-num">2</span><span class="sec-title">مستويات الجهد (<span class="ltr" dir="ltr">Logic Levels</span>) ومنحنى النقل</span></div>
          <ul class="notes-list teal-bul">
            <li><span class="k">بوابة <span class="ltr" dir="ltr">5 V</span> القياسية:</span> أقل من <span class="eq" dir="ltr">2 V</span> = <span class="r">Logic 0</span> | أعلى من <span class="eq" dir="ltr">3 V</span> = <span class="r">Logic 1</span> | بين <span class="eq" dir="ltr">2 V–3 V</span> = <span class="w">Undefined Region</span>.</li>
            <li><span class="k">دائرة <span class="ltr" dir="ltr">9 V</span> (مثال المنهج):</span> أقل من <span class="eq" dir="ltr">3 V</span> = <span class="eq" dir="ltr">0</span> | أعلى من <span class="eq" dir="ltr">6 V</span> = <span class="eq" dir="ltr">1</span> | بين <span class="eq" dir="ltr">3 V–6 V</span> = <span class="w">Undefined</span>.</li>
            <li><span class="r">هامش الضوضاء (<span class="ltr" dir="ltr">Noise Margin</span>):</span> المسافة الآمنة التي تبقي الإشارة بعيداً عن المنطقة غير المعرّفة (لذا نختار جهداً قريباً من <span class="eq" dir="ltr">0 V</span> أو <span class="eq" dir="ltr">5 V</span>).</li>
            <li><span class="k">منحنى النقل (<span class="ltr" dir="ltr">Transfer Characteristic</span>):</span> رسم <span class="eq" dir="ltr">V<sub>out</sub></span> مقابل <span class="eq" dir="ltr">V<sub>in</sub></span> باستخدام <span class="hl-amber">Potentiometer</span> وفولتميترين؛ يُظهر منطقة الانتقال الحادة لبوابة <span class="ltr" dir="ltr">NOT</span>.</li>
          </ul>
        </div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head amber"><span class="sec-num">3</span><span class="sec-title">المداخل العائمة (<span class="ltr" dir="ltr">Floating Inputs</span>) ومقاومات الربط</span></div>
          <ul class="notes-list">
            <li><span class="w">المدخل العائم (<span class="ltr" dir="ltr">Floating Input</span>):</span> سلك مدخل غير متصل بشيء؛ <span class="hl-rose">لا يساوي صفراً</span> بل يلتقط الضوضاء ويسبب تذبذباً عشوائياً! <strong>القاعدة: لا تترك أي مدخل عائماً أبداً.</strong></li>
            <li>القيمة الاسمية لمقاومة <span class="ltr" dir="ltr">Pull-Up / Pull-Down</span> هي <span class="hl-mint">10 kΩ</span> (المدى العملي: <span class="eq" dir="ltr">1 kΩ – 100 kΩ</span>).</li>
            <li>تعمل الدائرتان كـ <span class="k">مجزئ جهد (<span class="ltr" dir="ltr">Potential Divider</span>)</span> وتمنعان حدوث <span class="w">قصر كهربائي (<span class="ltr" dir="ltr">Short Circuit</span>)</span> عند ضغط الزر.</li>
          </ul>
        </div>

        <table class="pastel-tbl navy">
          <thead><tr><th>النوع</th><th>حالة السكون (مفتوح)</th><th>عند ضغط الزر</th><th>توصيل المقاومة</th></tr></thead>
          <tbody>
            <tr><td class="c-sky">Pull-Down</td><td class="c-mint">Logic 0 (0V)</td><td class="c-amber">Logic 1 (+5V)</td><td>من المدخل إلى <span class="ltr" dir="ltr">0 V</span></td></tr>
            <tr><td class="c-rose">Pull-Up</td><td class="c-amber">Logic 1 (+5V)</td><td class="c-mint">Logic 0 (0V)</td><td>من <span class="ltr" dir="ltr">+5 V</span> إلى المدخل</td></tr>
          </tbody>
        </table>

        <div class="formula-strip">I = V / R &nbsp; | &nbsp; P = V<sup>2</sup> / R &nbsp; | &nbsp; V<sub>in</sub> (Pull-Up) = V<sub>CC</sub> − I<sub>in</sub>·R</div>

        <div class="trap-box">
          <div class="trap-title">⚠ فخ مقاومة الرفع الضخمة (<span class="ltr" dir="ltr">100 kΩ</span>):</div>
          إذا سحب المدخل <span class="eq" dir="ltr">40 μA</span> عبر <span class="eq" dir="ltr">100 kΩ</span> يكون الهبوط <span class="eq" dir="ltr">4 V</span> فيصبح <span class="eq" dir="ltr">V<sub>in</sub> = 5 − 4 = 1 V</span> (يقرؤه <span class="w">Logic 0 خطأً!</span>)، بينما مع <span class="eq" dir="ltr">10 kΩ</span> يكون <span class="eq" dir="ltr">V<sub>in</sub> = 4.6 V</span> (<span class="r">Logic 1 ✓</span>).
        </div>
      </div>
    `
  },

  // ==================== LECTURE 2 — PAGE 4 ====================
  {
    pageNum: 4,
    lecTag: 'المحاضرة الثانية · L02',
    lecTitle: 'مخطط التوقيت والحسابات + أسئلة الامتحان السريعة',
    partLabel: 'الجزء الثاني: تطبيقات و س/ج',
    bodyHtml: `
      <div class="col-box">
        <div>
          <div class="sec-head teal"><span class="sec-num">4</span><span class="sec-title">مخطط التوقيت (<span class="ltr" dir="ltr">Timing Diagram</span>)</span></div>
          <ul class="notes-list teal-bul">
            <li>رسم للجهد الرقمي (<span class="ltr" dir="ltr">HIGH/LOW</span>) على المحور الرأسي مقابل <span class="k">الزمن</span> على المحور الأفقي، ويُعرض على <span class="r">Dual-Trace Oscilloscope</span> أو <span class="r">Logic Analyzer</span>.</li>
            <li>يُظهر استجابة خرج البوابة لحظياً لتغير المداخل؛ ويمكن إرسال <span class="ltr" dir="ltr">LSB</span> أو <span class="ltr" dir="ltr">MSB</span> أولاً بشرط اتفاق المرسل والمستقبل.</li>
          </ul>
        </div>

        <div>
          <div class="sec-head amber"><span class="sec-num">5</span><span class="sec-title">أنماط المسائل المحلولة في المحاضرة 2</span></div>
          <table class="pastel-tbl teal">
            <thead><tr><th>المسألة</th><th>المعطيات</th><th>الحل السريع المُتحقّق</th></tr></thead>
            <tbody>
              <tr><td class="c-amber">تيار وقدرة <span class="ltr" dir="ltr">Pull-Down</span></td><td><span class="ltr" dir="ltr">5V, 10kΩ</span> vs <span class="ltr" dir="ltr">1kΩ</span></td><td class="t-right"><span class="eq" dir="ltr">10kΩ: 0.5mA, 2.5mW</span><br/><span class="eq" dir="ltr">1kΩ: 5mA, 25mW</span> (هدر 10×)</td></tr>
              <tr><td class="c-sky">اختبار <span class="ltr" dir="ltr">Potentiometer</span></td><td><span class="ltr" dir="ltr">5V</span> على <span class="ltr" dir="ltr">NOT</span> عند <span class="ltr" dir="ltr">30%, 55%, 80%</span></td><td class="t-right"><span class="eq" dir="ltr">1.5V→1</span> | <span class="eq" dir="ltr">2.75V→غير مؤكد</span> | <span class="eq" dir="ltr">4.0V→0</span></td></tr>
              <tr><td class="c-mint">عينات جهد إلى ثنائي</td><td><span class="ltr" dir="ltr">4.8, 0.2, 4.9, 4.7, 0.1, 0.3, 5.0, 4.6V</span></td><td class="t-right"><span class="eq" dir="ltr">10110011<sub>2</sub> = 179<sub>10</sub> = B3<sub>16</sub></span></td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="col-box">
        <div class="qa-banner">أسئلة ومصائد الامتحان السريعة — المحاضرة الثانية (س / ج)</div>

        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q1</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">Is a 4-to-1 Multiplexer a Combinational or Sequential circuit, and why?</div><div class="qa-ar">هل الـ <span class="ltr" dir="ltr">4-to-1 Multiplexer</span> دائرة توافقية أم تتابعية؟ ولماذا؟</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span><strong>توافقية (<span class="ltr" dir="ltr">Combinational</span>)</strong>؛ لأن الخرج يعتمد فقط على مداخل البيانات وخطوط الاختيار الحالية دون أي ذاكرة.</span></div>
        </div>

        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q2</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">A standard 5 V logic gate receives an input of 2.2 V. How is this voltage classified?</div><div class="qa-ar">بوابة <span class="ltr" dir="ltr">5 V</span> استقبلت جهداً <span class="eq" dir="ltr">2.2 V</span>، ما المستوى المنطقي؟</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span><span class="w">Undefined (غير معرّف)</span> لأنه يقع داخل المنطقة المحظورة بين <span class="eq" dir="ltr">2 V</span> و<span class="eq" dir="ltr">3 V</span>.</span></div>
        </div>

        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q3</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">What current flows through a 4.7 kΩ Pull-Up resistor connected to 5 V when the button is pressed?</div><div class="qa-ar">ما التيار المار في مقاومة <span class="ltr" dir="ltr">Pull-Up</span> قيمتها <span class="eq" dir="ltr">4.7 kΩ</span> مع مصدر <span class="eq" dir="ltr">5 V</span> عند ضغط الزر؟</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span><span class="eq" dir="ltr">I = 5 / 4700 ≈ 1.06 mA</span>. وإذا أُزيلت المقاومة يحدث <span class="w">قصر كهربائي (Short Circuit)</span>!</span></div>
        </div>

        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q4</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">Which switch configuration outputs Logic 1 when the button is NOT pressed (idle)?</div><div class="qa-ar">ما التوصيلة التي تجعل الزر غير المضغوط يعطي <span class="ltr" dir="ltr">Logic 1</span>؟</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span><strong>مقاومة الرفع (<span class="ltr" dir="ltr">Pull-Up Resistor</span>)</strong> الموصلة بين <span class="eq" dir="ltr">+5 V</span> والمدخل.</span></div>
        </div>

        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q5</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">Why is 10 kΩ chosen instead of 100 Ω or 1 MΩ for Pull-Up / Pull-Down resistors?</div><div class="qa-ar">لماذا نختار <span class="eq" dir="ltr">10 kΩ</span> بدلاً من <span class="eq" dir="ltr">100 Ω</span> أو <span class="eq" dir="ltr">1 MΩ</span> لمقاومات الربط؟</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span>لأن الصغيرة جداً تهدر تياراً كبيراً عند الضغط، والكبيرة جداً تسبب هبوط جهد <span class="eq" dir="ltr">I·R</span> يمنع المدخل من الوصول لمستوى <span class="ltr" dir="ltr">Logic 1</span>.</span></div>
        </div>
      </div>
    `
  },

  // ==================== LECTURE 3 — PAGE 5 ====================
  {
    pageNum: 5,
    lecTag: 'المحاضرة الثالثة · L03',
    lecTitle: 'البوابات المنطقية والبوابات الشاملة (Logic Gates)',
    partLabel: 'الجزء الأول: المراجعة المركّزة',
    bodyHtml: `
      <div class="svg-card span-full">
        ${SVG_L3_GATES_AND_UNIV}
        <div class="svg-cap">شكل (3): الرموز القياسية للبوابات المنطقية الثمانية وتكافؤ البوابات الشاملة (<span class="ltr" dir="ltr">NAND / NOR</span>) بدفع الفقاعات</div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head"><span class="sec-num">1</span><span class="sec-title">قواعد البوابات الثمانية وقاعدة التكافؤ الفردي/الزوجي</span></div>
          <ul class="notes-list">
            <li><span class="k">AND (<span class="ltr" dir="ltr">A·B</span>):</span> تعطي <span class="eq" dir="ltr">1</span> <strong>فقط لو كل المداخل 1</strong> (مفاتيح على التوالي).</li>
            <li><span class="k">OR (<span class="ltr" dir="ltr">A+B</span>):</span> تعطي <span class="eq" dir="ltr">1</span> لو <strong>أي مدخل 1</strong>، وتذكر <span class="eq" dir="ltr">1+1=1</span> (مفاتيح على التوازي).</li>
            <li><span class="r">NOT (<span class="ltr" dir="ltr">A'</span>) و Buffer (<span class="ltr" dir="ltr">A</span>):</span> الـ <span class="ltr" dir="ltr">Buffer</span> يقوّي الإشارة ويعزل الدوائر، وبوابتا <span class="ltr" dir="ltr">NOT</span> متتاليتان = <span class="ltr" dir="ltr">Buffer</span> (<span class="eq" dir="ltr">A'' = A</span>).</li>
            <li><span class="w">NAND (<span class="ltr" dir="ltr">(AB)'</span>)</span> (<span class="ltr" dir="ltr">7400 / 4011</span>): تعطي <span class="eq" dir="ltr">0</span> فقط لو الكل <span class="eq" dir="ltr">1</span>. <span class="w">NOR (<span class="ltr" dir="ltr">(A+B)'</span>)</span> (<span class="ltr" dir="ltr">7402 / 4001</span>): تعطي <span class="eq" dir="ltr">1</span> فقط لو الكل <span class="eq" dir="ltr">0</span>.</li>
            <li><span class="hl-mint">قاعدة XOR لأي عدد من المداخل:</span> تعطي <span class="eq" dir="ltr">1</span> إذا كان عدد الآحاد <strong>فردياً (<span class="ltr" dir="ltr">Odd</span>: 1 أو 3)</strong>؛ أما <span class="hl-amber">XNOR</span> فتعطي <span class="eq" dir="ltr">1</span> إذا كان عدد الآحاد <strong>زوجياً (<span class="ltr" dir="ltr">Even</span>: 0 أو 2)</strong> وتعمل كـ <span class="k">Equality Detector</span>.</li>
          </ul>
        </div>

        <div class="formula-strip">Precedence: ( ) → NOT (') → AND (·) → OR (+) &nbsp;|&nbsp; Rows = 2<sup>n</sup></div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head teal"><span class="sec-num">2</span><span class="sec-title">جدول الحقيقة الشامل للبوابات ذات المدخلين</span></div>
          <table class="pastel-tbl navy">
            <thead><tr><th>A</th><th>B</th><th>AND</th><th>NAND</th><th>OR</th><th>NOR</th><th>XOR</th><th>XNOR</th></tr></thead>
            <tbody>
              <tr><td>0</td><td>0</td><td>0</td><td class="c-mint">1</td><td>0</td><td class="c-mint">1</td><td>0</td><td class="c-mint">1</td></tr>
              <tr><td>0</td><td>1</td><td>0</td><td class="c-mint">1</td><td class="c-mint">1</td><td>0</td><td class="c-amber">1</td><td>0</td></tr>
              <tr><td>1</td><td>0</td><td>0</td><td class="c-mint">1</td><td class="c-mint">1</td><td>0</td><td class="c-amber">1</td><td>0</td></tr>
              <tr><td>1</td><td>1</td><td class="c-mint">1</td><td>0</td><td class="c-mint">1</td><td>0</td><td>0</td><td class="c-mint">1</td></tr>
            </tbody>
          </table>
        </div>

        <div>
          <div class="sec-head amber"><span class="sec-num">3</span><span class="sec-title">البوابات الشاملة (<span class="ltr" dir="ltr">NAND &amp; NOR</span>) والتحويل ذي المستويين</span></div>
          <ul class="notes-list">
            <li><span class="k">SOP (AND–OR) → NAND–NAND:</span> أضف فقاعتين متقابلتين على كل سلك بين المستويين؛ تصبح الـ <span class="ltr" dir="ltr">AND</span> بوابة <span class="ltr" dir="ltr">NAND</span> والـ <span class="ltr" dir="ltr">OR</span> بمداخل فقاعية أيضاً <span class="ltr" dir="ltr">NAND</span>!</li>
            <li><span class="r">POS (OR–AND) → NOR–NOR:</span> بنفس الطريقة تتحول الـ <span class="ltr" dir="ltr">OR</span> إلى <span class="ltr" dir="ltr">NOR</span> والـ <span class="ltr" dir="ltr">AND</span> ذات المداخل الفقاعية إلى <span class="ltr" dir="ltr">NOR</span>!</li>
          </ul>
        </div>
      </div>
    `
  },

  // ==================== LECTURE 3 — PAGE 6 ====================
  {
    pageNum: 6,
    lecTag: 'المحاضرة الثالثة · L03',
    lecTitle: 'تطبيقات البوابات الشاملة + أسئلة الامتحان السريعة',
    partLabel: 'الجزء الثاني: تطبيقات و س/ج',
    bodyHtml: `
      <div class="col-box">
        <div>
          <div class="sec-head teal"><span class="sec-num">4</span><span class="sec-title">أهم المسائل المحلولة في المحاضرة 3</span></div>
          <table class="pastel-tbl teal">
            <thead><tr><th>المسألة</th><th>النتيجة والخطوة الحاسمة</th></tr></thead>
            <tbody>
              <tr><td class="c-sky">إثبات <span class="ltr" dir="ltr">(X⊕Y)' = X⊙Y</span></td><td class="t-right"><span class="eq" dir="ltr">(XY'+X'Y)' = (X'+Y)(X+Y') = XY+X'Y'</span> ✓</td></tr>
              <tr><td class="c-amber">تقييم <span class="ltr" dir="ltr">D(BC'A+(AB'+C)'+C)</span></td><td class="t-right">عند <span class="eq" dir="ltr">0,0,1,1</span>: <span class="eq" dir="ltr">1·(0 + 0 + 1) = 1</span></td></tr>
              <tr><td class="c-mint"><span class="ltr" dir="ltr">SOP → NAND</span> لـ <span class="ltr" dir="ltr">XZ+Y'Z+X'YZ</span></td><td class="t-right"><span class="eq" dir="ltr">[(XZ)'·(Y'Z)'·(X'YZ)']'</span> (4 بوابات <span class="ltr" dir="ltr">NAND</span> + عواكس)</td></tr>
              <tr><td class="c-rose"><span class="ltr" dir="ltr">POS → NOR</span> لـ <span class="ltr" dir="ltr">(X+Z)(Y'+Z)(X'+Y+Z)</span></td><td class="t-right"><span class="eq" dir="ltr">[(X+Z)'+(Y'+Z)'+(X'+Y+Z)']'</span> (4 بوابات <span class="ltr" dir="ltr">NOR</span>)</td></tr>
              <tr><td class="c-sky">دالة مخفية <span class="ltr" dir="ltr">(AB)'·(A'+B)</span></td><td class="t-right">العمود <span class="eq" dir="ltr">1,1,0,0</span> = <span class="eq" dir="ltr">A'</span> (عاكس واحد فقط!)</td></tr>
            </tbody>
          </table>
        </div>

        <div class="trap-box">
          <div class="trap-title">⚠ فخ ربط المدخل غير المستخدم عند صنع عاكس (<span class="ltr" dir="ltr">NOT</span>):</div>
          في بوابة <span class="k">NAND</span> نربط المدخل غير المستخدم بـ <span class="hl-mint">Logic 1</span> (<span class="eq" dir="ltr">(A·1)' = A'</span>)، أما في <span class="w">NOR</span> فنربطه بـ <span class="hl-rose">Logic 0</span> (<span class="eq" dir="ltr">(A+0)' = A'</span>)!
        </div>
      </div>

      <div class="col-box">
        <div class="qa-banner">أسئلة ومصائد الامتحان السريعة — المحاضرة الثالثة (س / ج)</div>

        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q1</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">How many rows are in a 5-input truth table? What is the 4-input XOR output for (1, 1, 0, 1)?</div><div class="qa-ar">كم صفاً في جدول حقيقة بوابة لها 5 مداخل؟ وما خرج <span class="ltr" dir="ltr">4-input XOR</span> للمدخلات <span class="eq" dir="ltr">1,1,0,1</span>؟</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span>عدد الصفوف <span class="eq" dir="ltr">2<sup>5</sup> = 32</span> صفاً. وخرج الـ <span class="ltr" dir="ltr">XOR</span> = <span class="eq" dir="ltr">1</span> لأن عدد الآحاد = 3 (<strong>فردي</strong>).</span></div>
        </div>

        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q2</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">Which single logic gate is equivalent to an AND gate with bubbled (inverted) inputs?</div><div class="qa-ar">ما البوابة المكافئة لبوابة <span class="ltr" dir="ltr">AND</span> ذات مداخل فقاعية (<span class="ltr" dir="ltr">Bubbled Inputs</span>)؟</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span>بوابة <strong><span class="ltr" dir="ltr">NOR</span></strong> لأن <span class="eq" dir="ltr">A'·B' = (A+B)'</span>، بينما <span class="ltr" dir="ltr">OR</span> بمداخل فقاعية تكافئ <strong><span class="ltr" dir="ltr">NAND</span></strong>.</span></div>
        </div>

        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q3</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">How many 2-input NAND gates are needed to build one OR gate, and how many for F = AB + CD?</div><div class="qa-ar">كم بوابة <span class="ltr" dir="ltr">NAND</span> نحتاج لبناء بوابة <span class="ltr" dir="ltr">OR</span> واحدة؟ وكم لتنفيذ <span class="eq" dir="ltr">F = AB + CD</span>؟</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span>لبوابة <span class="ltr" dir="ltr">OR</span> نحتاج <strong>3</strong> بوابات <span class="ltr" dir="ltr">NAND</span>. ولتنفيذ <span class="eq" dir="ltr">AB + CD = ((AB)'·(CD)')'</span> نحتاج <strong>3</strong> بوابات <span class="ltr" dir="ltr">NAND</span> فقط!</span></div>
        </div>

        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q4</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">What is the difference between the circuits (a' + b)·c and a'·b + c?</div><div class="qa-ar">ما الفرق بين دائرة <span class="eq" dir="ltr">(a'+b)·c</span> ودائرة <span class="eq" dir="ltr">a'·b + c</span>؟</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span>الأولى تنفّذ <span class="ltr" dir="ltr">OR</span> أولاً (بسبب الأقواس) ثم <span class="ltr" dir="ltr">AND</span>؛ الثانية تنفّذ <span class="ltr" dir="ltr">AND</span> أولاً ثم <span class="ltr" dir="ltr">OR</span> — الأقواس تغيّر الدائرة كلياً!</span></div>
        </div>

        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q5</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">What simplified expression is equivalent to F = A'BC' + A'BC + AB' from the truth table?</div><div class="qa-ar">ماذا تكافئ الدالة <span class="eq" dir="ltr">F = A'BC' + A'BC + AB'</span> من جدول الحقيقة؟</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span>تعطي <span class="eq" dir="ltr">1</span> عند الصفوف <span class="eq" dir="ltr">010, 011, 100, 101</span> فقط، أي تكافئ <span class="eq" dir="ltr">F = A ⊕ B</span> (<span class="ltr" dir="ltr">C</span> ليس له تأثير!).</span></div>
        </div>
      </div>
    `
  },

  // ==================== LECTURE 4 — PAGE 7 ====================
  {
    pageNum: 7,
    lecTag: 'المحاضرة الرابعة · L04',
    lecTitle: 'الجبر البولياني وقوانين التبسيط (Boolean Algebra)',
    partLabel: 'الجزء الأول: المراجعة المركّزة',
    bodyHtml: `
      <div class="svg-card span-full">
        ${SVG_L4_SIMPLIFICATION}
        <div class="svg-cap">شكل (4): أثر التبسيط الجبري على تقليل البوابات — مثال جرس السيارة <span class="ltr" dir="ltr">B = KD + HD → D(K + H)</span> (من 3 بوابات إلى بوابتين)</div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head"><span class="sec-num">1</span><span class="sec-title">جدول القوانين الذهبية للجبر البولياني</span></div>
          <table class="pastel-tbl navy">
            <thead><tr><th>الاسم</th><th>صيغة <span class="ltr" dir="ltr">AND (a)</span></th><th>صيغة <span class="ltr" dir="ltr">OR (b)</span></th></tr></thead>
            <tbody>
              <tr><td class="c-slate">الهيمنة <span class="ltr" dir="ltr">Null</span></td><td><span class="eq" dir="ltr">x·0 = 0</span></td><td><span class="eq" dir="ltr">x + 1 = 1</span></td></tr>
              <tr><td class="c-slate">المحايد <span class="ltr" dir="ltr">Identity</span></td><td><span class="eq" dir="ltr">x·1 = x</span></td><td><span class="eq" dir="ltr">x + 0 = x</span></td></tr>
              <tr><td class="c-slate">التماثل <span class="ltr" dir="ltr">Idempotent</span></td><td><span class="eq" dir="ltr">x·x = x</span></td><td><span class="eq" dir="ltr">x + x = x</span></td></tr>
              <tr><td class="c-mint">المتمم <span class="ltr" dir="ltr">Complement</span></td><td><span class="eq" dir="ltr">x·x' = 0</span></td><td><span class="eq" dir="ltr">x + x' = 1</span></td></tr>
              <tr><td class="c-amber">التوزيع <span class="ltr" dir="ltr">12a / 12b</span></td><td><span class="eq" dir="ltr">x(y+z)=xy+xz</span></td><td class="c-amber"><span class="eq" dir="ltr">x+yz=(x+y)(x+z)</span></td></tr>
              <tr><td class="c-sky">الامتصاص <span class="ltr" dir="ltr">Absorption</span></td><td><span class="eq" dir="ltr">x + xy = x</span></td><td><span class="eq" dir="ltr">x(x + y) = x</span></td></tr>
              <tr><td class="c-sky">التوحيد <span class="ltr" dir="ltr">Combining</span></td><td><span class="eq" dir="ltr">xy + xy' = x</span></td><td><span class="eq" dir="ltr">(x+y)(x+y') = x</span></td></tr>
              <tr><td class="c-rose">دي مورجان <span class="ltr" dir="ltr">15</span></td><td class="c-rose"><span class="eq" dir="ltr">(xy)' = x'+y'</span></td><td class="c-rose"><span class="eq" dir="ltr">(x+y)' = x'·y'</span></td></tr>
              <tr><td class="c-mint">الحد الزائد <span class="ltr" dir="ltr">16 / R10</span></td><td class="c-mint"><span class="eq" dir="ltr">x + x'y = x + y</span></td><td class="c-mint"><span class="eq" dir="ltr">x(x' + y) = xy</span></td></tr>
              <tr><td class="c-amber">الإجماع <span class="ltr" dir="ltr">Consensus</span></td><td colspan="2"><span class="eq" dir="ltr">xy + x'z + yz = xy + x'z</span></td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head teal"><span class="sec-num">2</span><span class="sec-title">الثنائية (<span class="ltr" dir="ltr">Duality</span>) ودي مورجان (<span class="ltr" dir="ltr">De Morgan</span>)</span></div>
          <ul class="notes-list teal-bul">
            <li><span class="k">مبدأ الثنائية (<span class="ltr" dir="ltr">Duality</span>):</span> استبدل <span class="eq" dir="ltr">· ↔ +</span> و<span class="eq" dir="ltr">0 ↔ 1</span> <span class="hl-amber">دون عكس الحروف</span> مع الحفاظ على الأقواس! مثال: ثنائي <span class="eq" dir="ltr">A + BC</span> هو <span class="eq" dir="ltr">A(B + C)</span>.</li>
            <li><span class="w">دي مورجان:</span> <span class="hl-rose">«اكسر الشرطة وغيّر الإشارة»</span>. ولاختصار إيجاد المتمم <span class="eq" dir="ltr">F'</span>: خذ <strong>الثنائي ثم اعكس كل حرف</strong> (مثال: <span class="eq" dir="ltr">F = AB + C'D ⇒ F' = (A'+B')(C+D')</span>).</li>
            <li><span class="r">طريقتا الإثبات:</span> <span class="k">الاستقراء التام (<span class="ltr" dir="ltr">Perfect Induction</span>)</span> بجدول الحقيقة، أو <span class="k">المعالجة الجبرية</span> بالقوانين.</li>
            <li><span class="r">من جدول الحقيقة إلى <span class="ltr" dir="ltr">SOP</span>:</span> لكل صف فيه <span class="eq" dir="ltr">Q = 1</span> اكتب حد ضرب (<span class="ltr" dir="ltr">Minterm</span>) يعكس المتغيرات الصفرية، ثم اجمعها بـ <span class="ltr" dir="ltr">OR</span>.</li>
          </ul>
        </div>

        <div class="trap-box">
          <div class="trap-title">⚠ تنبيه منهجي + فخاخ شهيرة:</div>
          خرائط كارنوف (<span class="ltr" dir="ltr">K-Maps</span>) <strong>غير مقررة في المحاضرة 4</strong> — الاعتماد بالكامل على التبسيط الجبري! وتذكّر: <span class="eq" dir="ltr">x + yz = (x+y)(x+z)</span> قانون بولياني خالص لا يوجد في الجبر العادي.
        </div>
      </div>
    `
  },

  // ==================== LECTURE 4 — PAGE 8 ====================
  {
    pageNum: 8,
    lecTag: 'المحاضرة الرابعة · L04',
    lecTitle: 'التبسيطات السريعة (17 مسألة) + أسئلة الامتحان السريعة',
    partLabel: 'الجزء الثاني: تدريبات و س/ج',
    bodyHtml: `
      <div class="span-full">
        <div class="sec-head amber"><span class="sec-num">3</span><span class="sec-title">جدول التبسيطات الـ 17 المقررة في المحاضرة الرابعة (مُتحقّق منها بجدول الحقيقة)</span></div>
        <table class="pastel-tbl teal">
          <thead><tr><th>#</th><th>التعبير</th><th>الناتج</th><th>#</th><th>التعبير</th><th>الناتج</th><th>#</th><th>التعبير</th><th>الناتج</th></tr></thead>
          <tbody>
            <tr><td>1</td><td><span class="eq" dir="ltr">A + AB</span></td><td class="c-mint"><span class="ltr" dir="ltr">A</span></td><td>7</td><td><span class="eq" dir="ltr">(X+Y)(X+Y')</span></td><td class="c-mint"><span class="ltr" dir="ltr">X</span></td><td>13</td><td><span class="eq" dir="ltr">XY + XY'</span></td><td class="c-mint"><span class="ltr" dir="ltr">X</span></td></tr>
            <tr><td>2</td><td><span class="eq" dir="ltr">AB + AB'</span></td><td class="c-mint"><span class="ltr" dir="ltr">A</span></td><td>8</td><td><span class="eq" dir="ltr">X + X'Y</span></td><td class="c-mint"><span class="ltr" dir="ltr">X+Y</span></td><td>14</td><td><span class="eq" dir="ltr">XYZ+X'Y+XYZ'</span></td><td class="c-mint"><span class="ltr" dir="ltr">Y</span></td></tr>
            <tr><td>3</td><td><span class="eq" dir="ltr">A'BC + AC</span></td><td class="c-sky"><span class="ltr" dir="ltr">C(A+B)</span></td><td>9</td><td><span class="eq" dir="ltr">XY+X'Z+YZ</span></td><td class="c-amber"><span class="ltr" dir="ltr">XY+X'Z</span></td><td>15</td><td><span class="eq" dir="ltr">ABC+A'B+ABC'</span></td><td class="c-mint"><span class="ltr" dir="ltr">B</span></td></tr>
            <tr><td>4</td><td><span class="eq" dir="ltr">A'B+ABC'+ABC</span></td><td class="c-mint"><span class="ltr" dir="ltr">B</span></td><td>10</td><td><span class="eq" dir="ltr">A'C'+AC'+ABC</span></td><td class="c-sky"><span class="ltr" dir="ltr">C'+AB</span></td><td>16</td><td><span class="eq" dir="ltr">XZ + X'YZ</span></td><td class="c-sky"><span class="ltr" dir="ltr">Z(X+Y)</span></td></tr>
            <tr><td>5</td><td><span class="eq" dir="ltr">AB+A(CD+CD')</span></td><td class="c-sky"><span class="ltr" dir="ltr">A(B+C)</span></td><td>11</td><td><span class="eq" dir="ltr">AC + A'BC</span></td><td class="c-sky"><span class="ltr" dir="ltr">C(A+B)</span></td><td>17</td><td><span class="eq" dir="ltr">A+A'B+A'B'</span></td><td class="c-rose"><span class="ltr" dir="ltr">1</span></td></tr>
            <tr><td>6</td><td><span class="eq" dir="ltr">(BC'+A'D)(AB'+CD')</span></td><td class="c-rose"><span class="ltr" dir="ltr">0</span></td><td>12</td><td><span class="eq" dir="ltr">X(X'+Y)</span></td><td class="c-mint"><span class="ltr" dir="ltr">XY</span></td><td>★</td><td><span class="eq" dir="ltr">إنذار البنك: HF+HV</span></td><td class="c-amber"><span class="ltr" dir="ltr">H(F+V)</span></td></tr>
          </tbody>
        </table>
      </div>

      <div class="col-box span-full">
        <div class="qa-banner">أسئلة ومصائد الامتحان السريعة — المحاضرة الرابعة (س / ج)</div>
      </div>

      <div class="col-box">
        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q1</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">Find the Dual of the Boolean expression A(B + C') + 0.</div><div class="qa-ar">أوجد الثنائي (<span class="ltr" dir="ltr">Dual</span>) للتعبير <span class="eq" dir="ltr">A(B + C') + 0</span>.</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span>نبدّل <span class="eq" dir="ltr">· ↔ +</span> و<span class="eq" dir="ltr">0 ↔ 1</span> دون عكس الحروف: <span class="eq" dir="ltr">(A + B·C')·1 = A + BC'</span>.</span></div>
        </div>
        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q2</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">Simplify F = A + A'B + A'B'C + A'B'C'D + A'B'C'D'E.</div><div class="qa-ar">بسّط <span class="eq" dir="ltr">F = A + A'B + A'B'C + A'B'C'D + A'B'C'D'E</span>.</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span>بتطبيق <span class="eq" dir="ltr">x + x'y = x + y</span> تكرارياً يسقط كل متمم: <span class="eq" dir="ltr">F = A + B + C + D + E</span>.</span></div>
        </div>
        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q3</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">True or False: An OR gate with one input tied to 1 outputs the other input.</div><div class="qa-ar">صح أم خطأ: بوابة <span class="ltr" dir="ltr">OR</span> أحد مدخليها <span class="eq" dir="ltr">1</span> يكون خرجها مساوياً للمدخل الآخر؟</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span><span class="w">خطأ!</span> لأن <span class="eq" dir="ltr">A + 1 = 1</span> دائماً (الهيمنة)، بينما <span class="eq" dir="ltr">A + 0 = A</span> و<span class="eq" dir="ltr">A·1 = A</span>.</span></div>
        </div>
      </div>

      <div class="col-box">
        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q4</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">Prove that (A + B)' · (A' + B')' = 0 using De Morgan's Theorems.</div><div class="qa-ar">أثبت أن <span class="eq" dir="ltr">(A + B)'·(A' + B')' = 0</span> باستخدام دي مورجان.</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span><span class="eq" dir="ltr">(A'B')·(AB) = (A·A')·(B·B') = 0·0 = 0</span> دائماً ✓.</span></div>
        </div>
        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q5</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">Simplify (x'y' + z)' + z + xy + wz.</div><div class="qa-ar">بسّط <span class="eq" dir="ltr">(x'y' + z)' + z + xy + wz</span>.</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span>نمتص <span class="eq" dir="ltr">z + wz = z</span> ثم دي مورجان: <span class="eq" dir="ltr">(x+y)z' + z + xy = z + x + y + xy = x + y + z</span>.</span></div>
        </div>
        <div class="qa-item">
          <div class="qa-q"><span class="badge-q">Q6</span><div class="qa-q-stack"><div class="qa-en" dir="ltr">Why are parentheses essential when writing B = D(K + H)?</div><div class="qa-ar">لماذا نحتاج الأقواس عند كتابة <span class="eq" dir="ltr">B = D(K + H)</span>؟</div></div></div>
          <div class="qa-a"><span class="badge-a">جـ</span><span>لأن <span class="ltr" dir="ltr">AND</span> لها أولوية على <span class="ltr" dir="ltr">OR</span>، فبدون الأقواس تُقرأ <span class="eq" dir="ltr">DK + H</span> وهي دائرة مختلفة تماماً!</span></div>
        </div>
      </div>
    `
  }
];
