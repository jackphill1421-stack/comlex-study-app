// Source: FMM1/Biochemistry.zip › Fatty Acid Oxidation - preparatory lecture DSR (Thursday, 8-13 9AM).pptx — Amanda Parker (28 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const shuttleSvg = `
<svg viewBox="0 0 680 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fatty acid activation and the carnitine shuttle: acyl-CoA synthetase, CPT I on the outer membrane inhibited by malonyl-CoA, carnitine-acylcarnitine translocase, CPT II in the matrix, then the four steps of beta-oxidation">
<style>
.cs-t{fill:var(--ink);font-size:13px;font-weight:700}
.cs-s{fill:var(--muted);font-size:11px}
.cs-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.cs-m{fill:var(--ink);font-size:12px}
.cs-r{fill:var(--c1);font-size:11px;font-weight:700}
.cs-box{stroke:var(--line);stroke-width:1.2}
</style>
<defs><marker id="cs-a" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 Z" fill="var(--ink)"/></marker></defs>
<text class="cs-t" x="340" y="18" text-anchor="middle">Getting a long-chain fatty acid into the matrix (the rate-limiting step)</text>
<text class="cs-s" x="20" y="44">CYTOSOL</text>
<rect x="236" y="30" width="16" height="150" fill="var(--fill2)" stroke="var(--line)"/>
<text class="cs-s" x="244" y="196" text-anchor="middle">outer</text>
<rect x="380" y="30" width="16" height="150" fill="var(--fill3)" stroke="var(--line)"/>
<text class="cs-s" x="388" y="196" text-anchor="middle">inner</text>
<text class="cs-s" x="410" y="44">MATRIX</text>
<text class="cs-m" x="20" y="74">Fatty acid (≥ C14)</text>
<line x1="70" y1="82" x2="70" y2="106" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#cs-a)"/>
<text class="cs-s" x="78" y="98">① acyl-CoA synthetase</text>
<text class="cs-s" x="78" y="110">ATP → AMP + PPi</text>
<text class="cs-m" x="20" y="128">Fatty acyl-CoA</text>
<line x1="120" y1="124" x2="296" y2="124" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#cs-a)"/>
<text class="cs-b" x="258" y="112">② CPT I</text>
<text class="cs-r" x="20" y="160">malonyl-CoA ⊣ CPT I</text>
<text class="cs-s" x="20" y="174">(fed state, insulin → ACC)</text>
<text class="cs-m" x="258" y="146">acyl-</text>
<text class="cs-m" x="258" y="160">carnitine</text>
<line x1="318" y1="152" x2="420" y2="152" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#cs-a)"/>
<text class="cs-s" x="296" y="178">③ translocase</text>
<text class="cs-b" x="426" y="146">④ CPT II</text>
<text class="cs-m" x="426" y="164">→ fatty acyl-CoA + carnitine (recycled)</text>
<text class="cs-s" x="410" y="80">Medium-chain FAs (C6–C12) cross without</text>
<text class="cs-s" x="410" y="94">carnitine; activated in the matrix</text>
<text class="cs-s" x="410" y="108">(MC acyl-CoA synthetase, liver/kidney)</text>
<text class="cs-t" x="340" y="226" text-anchor="middle">β-Oxidation spiral (each turn removes 2 carbons)</text>
<rect class="cs-box" x="20" y="240" width="150" height="66" rx="8" fill="var(--fill1)"/>
<text class="cs-b" x="95" y="258" text-anchor="middle">1. OXIDIZE</text>
<text class="cs-s" x="95" y="274" text-anchor="middle">acyl-CoA dehydrogenase</text>
<text class="cs-s" x="95" y="288" text-anchor="middle">FAD → FADH₂; trans C2=C3</text>
<text class="cs-s" x="95" y="300" text-anchor="middle">(VLCAD/LCAD/MCAD/SCAD)</text>
<line x1="170" y1="273" x2="188" y2="273" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#cs-a)"/>
<rect class="cs-box" x="190" y="240" width="140" height="66" rx="8" fill="var(--fill1)"/>
<text class="cs-b" x="260" y="258" text-anchor="middle">2. HYDRATE</text>
<text class="cs-s" x="260" y="274" text-anchor="middle">enoyl-CoA hydratase</text>
<text class="cs-s" x="260" y="288" text-anchor="middle">+H₂O → 3-hydroxy</text>
<line x1="330" y1="273" x2="348" y2="273" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#cs-a)"/>
<rect class="cs-box" x="350" y="240" width="150" height="66" rx="8" fill="var(--fill1)"/>
<text class="cs-b" x="425" y="258" text-anchor="middle">3. OXIDIZE</text>
<text class="cs-s" x="425" y="274" text-anchor="middle">3-hydroxyacyl-CoA DH</text>
<text class="cs-s" x="425" y="288" text-anchor="middle">NAD⁺ → NADH; 3-keto</text>
<line x1="500" y1="273" x2="518" y2="273" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#cs-a)"/>
<rect class="cs-box" x="520" y="240" width="146" height="66" rx="8" fill="var(--fill2)"/>
<text class="cs-b" x="593" y="258" text-anchor="middle">4. CLEAVE</text>
<text class="cs-s" x="593" y="274" text-anchor="middle">thiolase + CoA-SH</text>
<text class="cs-s" x="593" y="288" text-anchor="middle">→ acetyl-CoA + acyl-CoA</text>
<text class="cs-s" x="593" y="300" text-anchor="middle">(2 C shorter)</text>
<path d="M593,306 C593,340 95,340 95,312" fill="none" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#cs-a)"/>
<text class="cs-s" x="340" y="352" text-anchor="middle">repeat until done</text>
<text class="cs-s" x="340" y="372" text-anchor="middle">Each turn: 1 FADH₂ + 1 NADH + 1 acetyl-CoA. Even chain → all acetyl-CoA (no net glucose).</text>
<text class="cs-s" x="340" y="388" text-anchor="middle">Odd chain → last turn leaves propionyl-CoA (3 C) → succinyl-CoA → can make glucose.</text>
</svg>`

const ketoSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ketone bodies: made in liver mitochondria from acetyl-CoA via HMG-CoA synthase and lyase into acetoacetate and beta-hydroxybutyrate; used by brain, heart and muscle via thiophorase (SCOT), which the liver lacks">
<style>
.kb-t{fill:var(--ink);font-size:13px;font-weight:700}
.kb-s{fill:var(--muted);font-size:11px}
.kb-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.kb-m{fill:var(--ink);font-size:12px}
.kb-e{fill:var(--c6);font-size:11px;font-weight:700}
</style>
<defs><marker id="kb-a" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 Z" fill="var(--ink)"/></marker></defs>
<text class="kb-t" x="340" y="18" text-anchor="middle">Ketone bodies: liver makes them, other tissues burn them</text>
<rect x="14" y="30" width="300" height="290" rx="12" fill="var(--fill2)" stroke="var(--line)"/>
<text class="kb-b" x="164" y="50" text-anchor="middle">LIVER mitochondria</text>
<text class="kb-m" x="164" y="74" text-anchor="middle">2 Acetyl-CoA (from β-oxidation)</text>
<line x1="164" y1="80" x2="164" y2="100" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#kb-a)"/>
<text class="kb-s" x="172" y="94">thiolase</text>
<text class="kb-m" x="164" y="114" text-anchor="middle">Acetoacetyl-CoA</text>
<line x1="164" y1="120" x2="164" y2="140" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#kb-a)"/>
<text class="kb-e" x="172" y="134">HMG-CoA synthase (rate-limiting)</text>
<text class="kb-m" x="164" y="154" text-anchor="middle">HMG-CoA</text>
<line x1="164" y1="160" x2="164" y2="180" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#kb-a)"/>
<text class="kb-s" x="172" y="174">HMG-CoA lyase</text>
<text class="kb-b" x="164" y="196" text-anchor="middle">Acetoacetate</text>
<line x1="140" y1="202" x2="80" y2="240" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#kb-a)"/>
<text class="kb-s" x="30" y="222">spontaneous</text>
<text class="kb-b" x="70" y="256" text-anchor="middle">Acetone</text>
<text class="kb-s" x="70" y="272" text-anchor="middle">fruity breath</text>
<line x1="190" y1="202" x2="230" y2="240" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#kb-a)"/>
<text class="kb-s" x="214" y="222">NADH</text>
<text class="kb-b" x="230" y="256" text-anchor="middle">β-Hydroxybutyrate</text>
<text class="kb-s" x="164" y="300" text-anchor="middle">No SCOT here: the liver cannot use ketones</text>
<line x1="314" y1="196" x2="384" y2="196" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#kb-a)"/>
<line x1="314" y1="252" x2="384" y2="252" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#kb-a)"/>
<text class="kb-s" x="349" y="186" text-anchor="middle">blood</text>
<rect x="388" y="30" width="278" height="290" rx="12" fill="var(--fill3)" stroke="var(--line)"/>
<text class="kb-b" x="527" y="50" text-anchor="middle">BRAIN, HEART, MUSCLE, KIDNEY</text>
<text class="kb-m" x="527" y="256" text-anchor="middle">β-Hydroxybutyrate</text>
<line x1="527" y1="242" x2="527" y2="208" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#kb-a)"/>
<text class="kb-s" x="535" y="230">→ NADH</text>
<text class="kb-m" x="527" y="200" text-anchor="middle">Acetoacetate</text>
<line x1="527" y1="186" x2="527" y2="150" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#kb-a)"/>
<text class="kb-e" x="535" y="166">thiophorase (SCOT)</text>
<text class="kb-s" x="535" y="178">succinyl-CoA → succinate</text>
<text class="kb-m" x="527" y="142" text-anchor="middle">Acetoacetyl-CoA</text>
<line x1="527" y1="128" x2="527" y2="98" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#kb-a)"/>
<text class="kb-s" x="535" y="118">thiolase</text>
<text class="kb-b" x="527" y="88" text-anchor="middle">2 Acetyl-CoA → TCA</text>
<text class="kb-s" x="527" y="292" text-anchor="middle">RBCs can't use ketones (no mitochondria)</text>
</svg>`

export default {
  summary: [
    '**Mobilization:** in fasting/stress, **epinephrine** (major) and glucagon (minor in humans) activate adipose lipases (**ATGL → hormone-sensitive lipase → MAG lipase**), releasing **fatty acids** (carried on albumin) and **glycerol** (→ liver → gluconeogenesis). **Insulin inhibits HSL.**',
    '**Transport is the rate-limiting step:** FA → **fatty acyl-CoA** (acyl-CoA synthetase) → **CPT I** (outer membrane; **inhibited by malonyl-CoA**) → acylcarnitine → **translocase** → **CPT II** → acyl-CoA in the matrix. **Medium-chain FAs bypass carnitine**; **very-long-chain FAs** start in **peroxisomes**.',
    '**β-Oxidation** repeats **oxidize (FAD) → hydrate → oxidize (NAD⁺) → cleave (thiolase)**: each turn makes **1 FADH₂ + 1 NADH + 1 acetyl-CoA**. Acyl-CoA dehydrogenases are chain-length specific (**VLCAD, LCAD, MCAD, SCAD**). Unsaturated FAs need an **isomerase** and yield less energy.',
    '**Odd-chain FAs** end in **propionyl-CoA** → (biotin) **methylmalonyl-CoA** → (**B12**) **succinyl-CoA**, so they **can make glucose**. Even-chain FAs cannot. **α-oxidation** (peroxisome) handles branched FAs; **ω-oxidation** (liver/kidney ER) is a minor route.',
    '**Ketone bodies** (acetoacetate, β-hydroxybutyrate; acetone exhaled) are made in **liver mitochondria** (**HMG-CoA synthase**) when acetyl-CoA exceeds the TCA cycle\'s capacity (starvation, low-carb diet, untreated diabetes). Brain, heart and muscle use them via **thiophorase (SCOT)**; the **liver lacks SCOT**.',
  ],
  sections: [
    {
      id: 'basics',
      title: 'Fatty acid basics: why and when',
      nodes: [
        {
          type: 'p',
          text: 'Fatty acids are the body\'s densest fuel. Their carbons are almost fully **reduced** (–CH₂–), so oxidizing them releases more energy per gram (~9 kcal/g vs ~4 for carbohydrate), and they are stored **anhydrous** in triacylglycerol (TAG). They are oxidized when glucose must be saved: **fasting, prolonged exercise, starvation, low-carbohydrate intake**, and when insulin is absent.',
        },
        {
          type: 'table',
          title: 'Classification by chain length',
          head: ['Class', 'Carbons', 'Notes'],
          rows: [
            ['**Very long chain (VLCFA)**', '> C20', 'Begin oxidation in **peroxisomes**'],
            ['**Long chain (LCFA)**', 'C12–C20', 'Need the **carnitine shuttle**; palmitate (C16) is the classic example'],
            ['**Medium chain (MCFA)**', 'C6–C12', 'Enter mitochondria **without carnitine**'],
            ['**Short chain (SCFA)**', 'C2–C4', '**Acetic (C2), propionic (C3), butyric (C4)**; colonic bacteria make them from fiber; butyrate fuels colonocytes (beyond lecture)'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Naming',
          text: 'Carbons are numbered from the **carboxyl** carbon (C1). **C2 = α**, **C3 = β** (the carbon oxidized in β-oxidation), and the last carbon = **ω**. An **ω-3** fatty acid has its first double bond 3 carbons from the ω end (e.g., EPA, 20:5).',
        },
      ],
    },
    {
      id: 'mobilization',
      title: 'Mobilization from adipose',
      nodes: [
        {
          type: 'p',
          text: 'TAG is broken down in three steps, each removing one fatty acid: **adipose triglyceride lipase (ATGL)** (TAG → DAG), **hormone-sensitive lipase (HSL)** (DAG → MAG) and **monoacylglycerol lipase** (MAG → glycerol + FA). HSL is the hormonally regulated step.',
        },
        {
          type: 'list',
          items: [
            '**Epinephrine/norepinephrine** (β-adrenergic → cAMP → **PKA**) phosphorylate and activate **HSL** (and perilipin, which uncovers the droplet). **Epinephrine plays the major role; glucagon a minor one** in humans.',
            '**Insulin** inhibits lipolysis (activates phosphodiesterase → ↓ cAMP; activates the phosphatase).',
            'Fatty acids leave in blood bound to **albumin**; **glycerol** dissolves in plasma.',
          ],
        },
        { type: 'slide', n: 8, caption: 'Hormonal control of fat mobilization in the adipocyte.', identify: ['Epinephrine (major) → cAMP → PKA', 'Adipose triglyceride lipase', 'Hormone-sensitive lipase', 'Monoacylglycerol lipase', 'Fatty acids + glycerol to blood'] },
        {
          type: 'p',
          text: '**Glycerol** goes to the **liver**, where **glycerol kinase** phosphorylates it to **glycerol-3-P**, then **glycerol-3-P dehydrogenase** oxidizes it to **DHAP**, a glycolytic intermediate. From there it can enter **gluconeogenesis**, **glycolysis**, or be used to make fat again.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Adipose has no glycerol kinase',
          text: 'Adipocytes **lack glycerol kinase**, so they can\'t reuse the glycerol they release; it must go to the liver (and kidney, which also has the enzyme; the slide says "liver only"). To re-esterify fatty acids, adipose needs **glycerol-3-P from glucose (DHAP)**, which requires insulin-driven **GLUT4** uptake. That is why fat storage depends on insulin.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'transport',
      title: 'Activation and the carnitine shuttle',
      nodes: [
        {
          type: 'p',
          text: 'β-Oxidation happens in the **mitochondrial matrix**, but long-chain acyl-CoA can\'t cross the **inner membrane**. The cell solves this by temporarily swapping CoA for **carnitine**. This transfer is the **rate-limiting step** of fatty acid oxidation and the point of regulation.',
        },
        { type: 'svg', title: 'Shuttle and spiral', svg: shuttleSvg },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Acyl-CoA synthetase** (outer mitochondrial membrane/cytosol side): FA + CoA + **ATP → acyl-CoA + AMP + PPi** (2 high-energy bonds). Fatty acyl-CoA crosses the outer membrane.',
            '**Carnitine palmitoyltransferase I (CPT I)**: swaps CoA for carnitine → **fatty acylcarnitine**. Needed for **C14 and longer**. **Inhibited by malonyl-CoA.**',
            '**Carnitine:acylcarnitine translocase**: moves acylcarnitine into the matrix in exchange for free carnitine.',
            '**CPT II** (matrix side of the inner membrane): swaps carnitine back for CoA → **fatty acyl-CoA** ready for β-oxidation; carnitine is recycled.',
          ],
        },
        { type: 'slide', n: 11, caption: 'Carnitine transport enzymes (steps 1–5 on the slide).', identify: ['Acyl-CoA synthetase (ATP → AMP + PPi)', 'CPT I (outer membrane)', 'Carnitine:acylcarnitine translocase', 'CPT II (inner membrane)', 'Fatty acyl-CoA in the matrix'] },
        {
          type: 'list',
          title: 'Carnitine',
          items: [
            'From the **diet** (meat, dairy) and **made from lysine** (and methionine) in **liver and kidney**.',
            'Need ~15 mg/day; average intake is 24–145 mg/day.',
            '**Nutritional carnitine deficiency is rare**: malnutrition, **liver disease**, increased requirement (**trauma, burns, pregnancy**), **hemodialysis** (lost in dialysate). Treatment: increase intake.',
            { text: 'Deficiency of carnitine or CPT → **hypoketotic hypoglycemia** on fasting, muscle weakness and cramps, **rhabdomyolysis** with exercise (CPT II), cardiomyopathy. That is the next FA lecture (disorders).', beyondLecture: true },
          ],
        },
        {
          type: 'p',
          text: '**Medium-chain fatty acids (C6–C12)** don\'t need the shuttle: they cross into the matrix and are activated there by a **medium-chain acyl-CoA synthetase** (liver and kidney mitochondria). **Very-long-chain fatty acids (C24–C26)** are activated by a VLC synthetase found **only in peroxisomes** and shortened there.',
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Slide wording: "shorter use MCT transporter"',
          text: 'Slide 11 says FAs shorter than C14 "use MCT transporter." The standard explanation, shown on slides 12 and 14, is that **medium-chain fatty acids enter the matrix without carnitine** and are activated **inside** it. That is why **MCT oil** (medium-chain triglycerides) is used as a fuel in long-chain FA oxidation and carnitine disorders.',
        },
        { type: 'slide', n: 13, caption: 'β-Oxidation in peroxisomes for very-long-chain FAs.', identify: ['VLCFA (C24–C26) enter the peroxisome', 'First step uses an oxidase: FADH₂ → H₂O₂ (no ATP)', 'Shortened to C6–C4 (medium/short chain)', 'Exported to mitochondria (carnitine esters)'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Peroxisome disorders',
          text: '**Zellweger syndrome** (no functional peroxisomes) and **X-linked adrenoleukodystrophy** (ABCD1 transporter for VLCFA) → **VLCFA accumulate** → demyelination, adrenal insufficiency. **Refsum disease** (α-oxidation defect) → **phytanic acid** accumulates.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'beta',
      title: 'β-Oxidation',
      nodes: [
        {
          type: 'p',
          text: 'β-Oxidation is fatty acid synthesis in reverse, done in the opposite compartment with different carriers (CoA, FAD, NAD⁺ instead of ACP and NADPH). Each turn oxidizes the **β-carbon (C3)** to a ketone and then splits the chain between C2 and C3, releasing **acetyl-CoA** and an acyl-CoA two carbons shorter.',
        },
        {
          type: 'table',
          title: 'Four steps per turn',
          head: ['Step', 'Enzyme', 'Reaction', 'Cofactor/product'],
          rows: [
            ['1. **Oxidation**', '**Acyl-CoA dehydrogenase** (chain-length specific)', 'Forms a **trans** double bond between C2 and C3', '**FAD → FADH₂**'],
            ['2. **Hydration**', 'Enoyl-CoA hydratase', 'Adds water → **3-hydroxyacyl-CoA**', 'H₂O'],
            ['3. **Oxidation**', '3-Hydroxyacyl-CoA dehydrogenase', 'OH → **ketone** (3-ketoacyl-CoA)', '**NAD⁺ → NADH**'],
            ['4. **Thiolysis**', '**Thiolase** (β-ketothiolase)', 'Cleaves off **acetyl-CoA**; the remainder is already a CoA thioester', 'CoA-SH; **saves the ATP** that re-activation would need'],
          ],
        },
        { type: 'slide', n: 15, caption: 'Steps 1–2: acyl-CoA dehydrogenase (FAD) and hydration.', identify: ['Trans-Δ² double bond', 'FAD → FADH₂', 'Chain-length specific dehydrogenases', 'Hydration → 3-hydroxyacyl-CoA'] },
        { type: 'slide', n: 16, caption: 'Steps 3–4: oxidation (NAD⁺) and thiolase cleavage.', identify: ['3-Hydroxyacyl-CoA → 3-ketoacyl-CoA (NADH)', 'Thiolase + CoA', 'Acetyl-CoA to TCA', 'Acyl-CoA (n−2) repeats the cycle'] },
        {
          type: 'table',
          title: 'Acyl-CoA dehydrogenases (lecture ranges)',
          head: ['Enzyme', 'Chain length'],
          rows: [
            ['**VLCAD**', 'C14–C20'],
            ['**LCAD**', 'C12–C18'],
            ['**MCAD**', 'C4–C12 (deficiency = the most common FA oxidation disorder)'],
            ['**SCAD**', 'C4–C8'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Unsaturated fatty acids yield less energy',
          text: 'Natural double bonds are **cis** and sit in the wrong position for the hydratase. An **isomerase** converts the cis-Δ³ bond to **trans-Δ²**, the same product step 1 would have made. Because step 1 is **skipped**, that turn produces **no FADH₂** (~1.5 ATP less). (A double bond at an even position also needs **2,4-dienoyl-CoA reductase**, which consumes NADPH; beyond lecture.)',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Palmitate ATP count',
          text: 'Palmitate (C16): **7 turns** → **8 acetyl-CoA + 7 FADH₂ + 7 NADH**. 8 × 10 + 7 × 1.5 + 7 × 2.5 = **108 ATP**, minus **2** for activation (ATP → AMP) = **106 ATP**.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'regulation',
      title: 'Regulation: malonyl-CoA',
      nodes: [
        {
          type: 'p',
          text: 'Synthesis and oxidation must never run together, or the cell would burn ATP making fat and immediately breaking it down. **Malonyl-CoA**, the first committed intermediate of fatty acid **synthesis**, is also the brake on **oxidation**.',
        },
        {
          type: 'list',
          items: [
            '**Fed (insulin):** insulin activates **acetyl-CoA carboxylase (ACC)** → **malonyl-CoA ↑** → **CPT I inhibited** → new fatty acids stay in the cytosol for TAG synthesis instead of entering mitochondria.',
            '**Fasting (glucagon, epinephrine):** PKA (and AMPK) phosphorylate and **inactivate ACC** → malonyl-CoA ↓ → **CPT I active** → β-oxidation runs.',
            'β-Oxidation is also slowed when **NADH/NAD⁺** and **acetyl-CoA/CoA** ratios are high (product inhibition of the dehydrogenases and thiolase).',
          ],
        },
        { type: 'slide', n: 24, caption: 'Regulation of ketone body synthesis: high fat burning → ketones + gluconeogenesis.', identify: ['① ↑ fatty acids', '② ↑ CPT I (↓ malonyl-CoA)', '③ ↑ ATP, NADH from β-oxidation', '④ NADH drives OAA → malate (for gluconeogenesis)', '⑤ Excess acetyl-CoA → ketone bodies'] },
      ],
    },
    {
      id: 'odd-alpha-omega',
      title: 'Odd-chain, branched and ω-oxidation',
      nodes: [
        {
          type: 'p',
          text: 'When an **odd-numbered** chain gets down to 5 carbons, the last thiolase step produces **acetyl-CoA (2 C) + propionyl-CoA (3 C)**. Propionyl-CoA is converted to **succinyl-CoA**, a TCA intermediate that can become **oxaloacetate and then glucose**. This is the **only part of a fatty acid that is gluconeogenic** (plus the glycerol backbone of TAG).',
        },
        {
          type: 'table',
          title: 'Propionyl-CoA → succinyl-CoA ("short but VERY important")',
          head: ['Step', 'Enzyme', 'Cofactor'],
          rows: [
            ['Propionyl-CoA (3C) → D-methylmalonyl-CoA (4C)', '**Propionyl-CoA carboxylase**', '**Biotin**, ATP, CO₂'],
            ['D- → L-methylmalonyl-CoA', 'Methylmalonyl-CoA racemase (epimerase)', '—'],
            ['L-methylmalonyl-CoA → **succinyl-CoA**', '**Methylmalonyl-CoA mutase**', '**Vitamin B12** (adenosylcobalamin)'],
          ],
        },
        { type: 'slide', n: 18, caption: 'Odd-chain FAs: propionyl-CoA → succinyl-CoA.', identify: ['Propionyl-CoA carboxylase (biotin)', 'D-methylmalonyl-CoA', 'Racemase', 'Methylmalonyl-CoA mutase (B12)', 'Succinyl-CoA → TCA'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Methylmalonic acid and B12',
          text: '**B12 deficiency** → methylmalonyl-CoA can\'t become succinyl-CoA → **↑ methylmalonic acid** (and ↑ homocysteine). **Folate deficiency** raises homocysteine only. So **MMA distinguishes B12 from folate deficiency**. Propionyl-CoA also comes from **Val, Ile, Met, Thr** ("VOMIT") and cholesterol side chains; inherited defects cause **propionic acidemia** (carboxylase) and **methylmalonic acidemia** (mutase).',
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Other oxidation routes',
          head: ['Route', 'Where', 'Substrate', 'Note'],
          rows: [
            ['**α-Oxidation**', '**Peroxisome**', '**Branched-chain** FAs (e.g., **phytanic acid** from dairy, ruminant meat, fermented foods, fatty fish)', 'A methyl group on the β-carbon blocks β-oxidation; α-oxidation removes one carbon first. The lecture says don\'t memorize the pathway. Defect: **Refsum disease** (beyond)'],
            ['**ω-Oxidation**', '**ER of liver and kidney**', 'C10–C12 FAs', 'Oxidizes the **ω (last) carbon** → **dicarboxylic acids**. Minor route; increases when β-oxidation is blocked (**dicarboxylic aciduria** in MCAD deficiency; beyond)'],
          ],
        },
      ],
    },
    {
      id: 'ketones',
      title: 'Ketone bodies',
      nodes: [
        {
          type: 'p',
          text: '**Why make ketones?** The brain can\'t use fatty acids, and glucose must be saved. In prolonged fasting, the liver converts fat-derived acetyl-CoA into small, **water-soluble** ketones that travel without a carrier, cross the blood–brain barrier, and can replace much of the brain\'s glucose. That **spares muscle protein** that would otherwise be broken down for gluconeogenesis.',
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why acetyl-CoA overflows into ketones',
          text: 'During fasting, β-oxidation floods the liver with **acetyl-CoA, NADH and ATP**. The high **NADH** pushes **oxaloacetate → malate**, and malate leaves for **gluconeogenesis**. With little OAA left, acetyl-CoA can\'t condense into citrate, so the TCA cycle slows. The excess acetyl-CoA is diverted into **ketone bodies**. So **gluconeogenesis and ketogenesis rise together** in fasting and untreated diabetes.',
        },
        { type: 'svg', title: 'Synthesis and use', svg: ketoSvg },
        {
          type: 'list',
          title: 'Synthesis (liver mitochondrial matrix)',
          items: [
            '2 acetyl-CoA → **acetoacetyl-CoA** (thiolase).',
            '+ acetyl-CoA → **HMG-CoA** (**mitochondrial HMG-CoA synthase**: rate-limiting; induced by fasting). Cytosolic HMG-CoA (via HMG-CoA **reductase**) goes to cholesterol instead.',
            '**HMG-CoA lyase** → **acetoacetate** + acetyl-CoA.',
            'Acetoacetate → **β-hydroxybutyrate** (β-HB dehydrogenase, uses NADH) or spontaneously → **acetone** (exhaled; **fruity breath**).',
            'Triggers: **low carbohydrate intake, starvation, untreated diabetes**; also alcoholism.',
          ],
        },
        { type: 'slide', n: 22, caption: 'Synthesis of ketone bodies in liver mitochondria.', identify: ['HMG-CoA synthase', 'HMG-CoA lyase', 'Acetoacetate (detected by urine strips)', 'β-Hydroxybutyrate (blood testing)', 'Acetone (breath odor)'] },
        {
          type: 'list',
          title: 'Use (extrahepatic mitochondria: brain, heart, skeletal muscle, kidney)',
          items: [
            'β-HB → acetoacetate (makes NADH).',
            '**Succinyl-CoA:acetoacetate CoA transferase (thiophorase, SCOT)** transfers CoA from succinyl-CoA → **acetoacetyl-CoA**.',
            'Thiolase → **2 acetyl-CoA** → TCA cycle.',
            '**The liver lacks SCOT**, so it makes ketones but **cannot use them**. **RBCs** have no mitochondria and can\'t use them either.',
          ],
        },
        { type: 'slide', n: 23, caption: 'Ketone transport and degradation: liver to peripheral tissues.', identify: ['Liver: HMG-CoA → acetoacetate → β-HB', 'Blood transport', 'Thiophorase (SCOT) in peripheral tissue', 'Acetoacetyl-CoA → 2 acetyl-CoA'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Testing for ketones',
          text: 'Urine **nitroprusside** strips detect **acetoacetate** (and acetone) but **not β-hydroxybutyrate**. In **DKA** (and especially **alcoholic ketoacidosis**), high NADH shifts the balance toward **β-HB**, so the urine strip can **underestimate** ketosis. Measure **serum β-HB** instead. As treatment restores NAD⁺, β-HB converts back to acetoacetate and the urine test can paradoxically turn *more* positive.',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Fed, fasting, starvation',
          text: 'The lecture closes with the same organ maps covered in the Feed-Fast Cycle lecture: in **starvation**, muscle and heart burn **fatty acids and ketones**, the brain shifts to **ketones**, and the liver runs **gluconeogenesis** fueled by fat oxidation.',
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'What is the rate-limiting step of long-chain fatty acid oxidation?',
      choices: [
        { text: 'Acyl-CoA dehydrogenase', why: 'The first step of β-oxidation itself, not the regulated step.' },
        { text: 'Transfer into the mitochondria via CPT I', why: 'Correct. CPT I is inhibited by malonyl-CoA.' },
        { text: 'Thiolase', why: 'The last step of each turn; not rate-limiting.' },
        { text: 'Hormone-sensitive lipase', why: 'Controls release from adipose, not oxidation inside cells.' },
        { text: 'HMG-CoA synthase', why: 'Rate-limiting for ketogenesis, not FA oxidation.' },
      ],
      answer: 1,
      explanation: '**CPT I** controls entry of long-chain acyl groups into the matrix and is the regulated, rate-limiting step (inhibited by **malonyl-CoA**).',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'After a carbohydrate-rich meal, why doesn\'t the liver oxidize the fatty acids it is synthesizing?',
      choices: [
        { text: 'Insulin degrades carnitine', why: 'Insulin doesn\'t degrade carnitine.' },
        { text: 'Malonyl-CoA from acetyl-CoA carboxylase inhibits CPT I', why: 'Correct.' },
        { text: 'β-Oxidation enzymes are absent from the fed liver', why: 'They are present; entry is blocked.' },
        { text: 'Glucagon inhibits CPT II', why: 'Glucagon is low after a meal, and CPT II isn\'t the regulated step.' },
        { text: 'High NAD⁺ blocks thiolase', why: 'High NADH, not NAD⁺, slows β-oxidation.' },
      ],
      answer: 1,
      explanation: 'Insulin → **ACC active** → **malonyl-CoA** → **CPT I inhibited**. New FAs can\'t enter mitochondria, which prevents a futile cycle.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which hormone plays the major role in stimulating lipolysis in human adipose tissue?',
      choices: [
        { text: 'Insulin', why: 'Insulin inhibits lipolysis.' },
        { text: 'Glucagon', why: 'The lecture notes glucagon plays a minor role in humans.' },
        { text: 'Epinephrine', why: 'Correct. β-adrenergic → cAMP → PKA → HSL.' },
        { text: 'Aldosterone', why: 'Regulates sodium.' },
        { text: 'Thyroxine', why: 'Increases metabolic rate but is not the main acute lipolytic signal.' },
      ],
      answer: 2,
      explanation: '**Epinephrine** (and NE) via **cAMP/PKA** activates **hormone-sensitive lipase**; glucagon contributes little in human adipose.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which fatty acids can enter mitochondria without the carnitine shuttle?',
      choices: [
        { text: 'Very-long-chain (C24–C26)', why: 'They are oxidized first in peroxisomes.' },
        { text: 'Long-chain (C16–C18)', why: 'They require CPT I/II.' },
        { text: 'Medium-chain (C6–C12)', why: 'Correct. Activated inside the matrix.' },
        { text: 'Branched-chain (phytanic acid)', why: 'Start with α-oxidation in peroxisomes.' },
        { text: 'All fatty acids require carnitine', why: 'Medium- and short-chain FAs do not.' },
      ],
      answer: 2,
      explanation: '**MCFAs** cross the inner membrane and are activated by a **medium-chain acyl-CoA synthetase** in the matrix. This is the basis of **MCT oil** therapy.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'In one turn of β-oxidation, which reduced cofactors are produced?',
      choices: [
        { text: '2 NADH', why: 'The first oxidation uses FAD, not NAD⁺.' },
        { text: '1 FADH₂ and 1 NADH', why: 'Correct. Acyl-CoA dehydrogenase (FAD) and 3-hydroxyacyl-CoA dehydrogenase (NAD⁺).' },
        { text: '1 NADPH', why: 'NADPH is used in synthesis, not made in β-oxidation.' },
        { text: '2 FADH₂', why: 'Only the first oxidation uses FAD.' },
        { text: 'None; β-oxidation only makes acetyl-CoA', why: 'Each turn yields FADH₂ and NADH as well.' },
      ],
      answer: 1,
      explanation: '**Oxidize (FAD) → hydrate → oxidize (NAD⁺) → cleave** = 1 FADH₂ + 1 NADH + 1 acetyl-CoA per turn.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Why can even-chain fatty acids NOT be converted to net glucose?',
      choices: [
        { text: 'They are oxidized only in peroxisomes', why: 'Most are oxidized in mitochondria.' },
        { text: 'They yield only acetyl-CoA, and pyruvate dehydrogenase is irreversible', why: 'Correct. The 2 acetyl carbons are lost as CO₂ in the TCA cycle.' },
        { text: 'Glucagon blocks their oxidation', why: 'Glucagon promotes their oxidation.' },
        { text: 'They lack a glycerol backbone', why: 'The glycerol is separate; the question is about the FA itself.' },
        { text: 'Acetyl-CoA inhibits gluconeogenesis', why: 'Acetyl-CoA actually activates pyruvate carboxylase.' },
      ],
      answer: 1,
      explanation: 'Acetyl-CoA can\'t become pyruvate, and passing through the TCA cycle gives **no net OAA**. Only **odd-chain** FAs (propionyl-CoA) and **glycerol** are gluconeogenic.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Conversion of methylmalonyl-CoA to succinyl-CoA requires which vitamin?',
      choices: [
        { text: 'Biotin', why: 'Biotin is for the preceding step, propionyl-CoA carboxylase.' },
        { text: 'Vitamin B12 (adenosylcobalamin)', why: 'Correct. Methylmalonyl-CoA mutase.' },
        { text: 'Thiamine', why: 'TPP is for PDH, α-KGDH, transketolase.' },
        { text: 'Folate', why: 'Folate is for one-carbon transfers, not this step.' },
        { text: 'Niacin', why: 'Niacin makes NAD⁺.' },
      ],
      answer: 1,
      explanation: '**Methylmalonyl-CoA mutase** requires **B12**. Its failure raises **methylmalonic acid**, a marker of B12 deficiency.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Where does oxidation of very-long-chain fatty acids (C24–C26) begin?',
      choices: [
        { text: 'Mitochondrial matrix', why: 'They are first shortened elsewhere.' },
        { text: 'Peroxisomes', why: 'Correct. Shortened to C6–C4, then exported to mitochondria.' },
        { text: 'Smooth ER', why: 'ω-Oxidation occurs there.' },
        { text: 'Cytosol', why: 'FA synthesis occurs in the cytosol.' },
        { text: 'Lysosomes', why: 'Lysosomes degrade complex lipids, not VLCFA by β-oxidation.' },
      ],
      answer: 1,
      explanation: '**VLCFA** are activated by a peroxisome-only synthetase and shortened in **peroxisomes** before finishing in mitochondria.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'What is the rate-limiting enzyme of ketone body synthesis, and where is it?',
      choices: [
        { text: 'HMG-CoA reductase in the cytosol', why: 'That is cholesterol synthesis (ER/cytosol).' },
        { text: 'Mitochondrial HMG-CoA synthase in the liver', why: 'Correct.' },
        { text: 'Thiophorase in muscle', why: 'Thiophorase is for ketone use, not synthesis.' },
        { text: 'β-Hydroxybutyrate dehydrogenase in brain', why: 'Interconverts ketones; not rate-limiting synthesis.' },
        { text: 'Acetyl-CoA carboxylase in adipose', why: 'Fatty acid synthesis.' },
      ],
      answer: 1,
      explanation: '**Mitochondrial HMG-CoA synthase** commits acetyl-CoA to ketogenesis in **liver** mitochondria.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Why can\'t the liver use the ketone bodies it produces?',
      choices: [
        { text: 'It lacks HMG-CoA lyase', why: 'The liver needs lyase to make ketones.' },
        { text: 'It lacks succinyl-CoA:acetoacetate CoA transferase (thiophorase/SCOT)', why: 'Correct.' },
        { text: 'Ketones are bound to albumin', why: 'Ketones are water-soluble and travel free.' },
        { text: 'The liver has no mitochondria', why: 'Hepatocytes are rich in mitochondria.' },
        { text: 'Insulin blocks hepatic uptake', why: 'Not the mechanism.' },
      ],
      answer: 1,
      explanation: 'Without **SCOT**, acetoacetate can\'t be reactivated to acetoacetyl-CoA, so the liver exports ketones for other tissues.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Why do unsaturated fatty acids yield less ATP than saturated fatty acids of the same length?',
      choices: [
        { text: 'They can\'t enter mitochondria', why: 'They use the same carnitine shuttle.' },
        { text: 'The existing double bond means the FAD-linked acyl-CoA dehydrogenase step is skipped for that turn', why: 'Correct. An isomerase converts cis to trans instead, so no FADH₂.' },
        { text: 'They produce propionyl-CoA', why: 'That depends on odd chain length, not saturation.' },
        { text: 'They require extra ATP for thiolase', why: 'Thiolase doesn\'t use ATP.' },
        { text: 'They are oxidized only by ω-oxidation', why: 'They are oxidized by β-oxidation.' },
      ],
      answer: 1,
      explanation: 'An **isomerase** creates the trans-Δ² intermediate directly, bypassing acyl-CoA dehydrogenase, so **one less FADH₂**.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Glycerol released from adipose TAG is primarily metabolized where, and why?',
      choices: [
        { text: 'In adipose, by glycerol kinase', why: 'Adipose lacks glycerol kinase.' },
        { text: 'In liver (and kidney), which have glycerol kinase, forming glycerol-3-P → DHAP', why: 'Correct.' },
        { text: 'In muscle, as a direct ATP source', why: 'Muscle lacks significant glycerol kinase.' },
        { text: 'In the brain, crossing the BBB', why: 'Not the main fate.' },
        { text: 'In RBCs, via glycolysis', why: 'RBCs don\'t take up glycerol meaningfully.' },
      ],
      answer: 1,
      explanation: '**Glycerol kinase** (liver, kidney) → glycerol-3-P → **DHAP** → gluconeogenesis, glycolysis or TAG synthesis.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 22-year-old with type 1 diabetes ran out of insulin 3 days ago. She is tachypneic with fruity-smelling breath. Glucose is 520 mg/dL, pH 7.12, anion gap 26. Urine dipstick ketones are only "small," but serum β-hydroxybutyrate is markedly elevated. Why does the urine test underestimate her ketosis?',
      choices: [
        { text: 'Acetone is not excreted in urine', why: 'Irrelevant to the discrepancy; the strip detects acetoacetate.' },
        { text: 'The nitroprusside strip detects acetoacetate, not β-hydroxybutyrate, which predominates when NADH is high', why: 'Correct.' },
        { text: 'The kidney reabsorbs all ketones', why: 'Ketones are excreted heavily in DKA.' },
        { text: 'Ketones are bound to albumin', why: 'They travel free in plasma.' },
        { text: 'Hyperglycemia interferes with the strip', why: 'Not the reason.' },
      ],
      answer: 1,
      explanation: 'High **NADH/NAD⁺** pushes acetoacetate → **β-HB**, which the **nitroprusside** test misses. Measure serum β-HB.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A 58-year-old vegan woman has fatigue, macrocytic anemia, and numbness and loss of vibration sense in her feet. Serum homocysteine and methylmalonic acid are both elevated. Which step of fatty acid metabolism is impaired?',
      choices: [
        { text: 'Propionyl-CoA carboxylase', why: 'Needs biotin; biotin deficiency wouldn\'t cause macrocytic anemia.' },
        { text: 'Methylmalonyl-CoA mutase', why: 'Correct. B12 deficiency.' },
        { text: 'CPT I', why: 'Not vitamin-dependent in this way.' },
        { text: 'Acyl-CoA dehydrogenase', why: 'Uses FAD (riboflavin).' },
        { text: 'HMG-CoA synthase', why: 'No vitamin cofactor link.' },
      ],
      answer: 1,
      explanation: '**B12 deficiency**: ↑ **MMA** (mutase) + ↑ homocysteine (methionine synthase). Neuropathy (subacute combined degeneration) occurs with B12, not folate, deficiency.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A patient on long-term hemodialysis has muscle weakness and fatigue. Muscle biopsy shows lipid accumulation in fibers. Plasma free carnitine is low. Which process is most directly impaired?',
      choices: [
        { text: 'Activation of fatty acids to acyl-CoA', why: 'Acyl-CoA synthetase doesn\'t need carnitine.' },
        { text: 'Transport of long-chain acyl groups into mitochondria', why: 'Correct. Carnitine is lost in dialysate.' },
        { text: 'Oxidation of medium-chain fatty acids', why: 'MCFAs bypass carnitine.' },
        { text: 'Ketone use by muscle', why: 'SCOT doesn\'t require carnitine.' },
        { text: 'Lipolysis in adipose', why: 'HSL doesn\'t need carnitine.' },
      ],
      answer: 1,
      explanation: '**Hemodialysis** removes carnitine → long-chain FAs can\'t enter mitochondria → **lipid accumulates** in muscle and energy falls. Treat with carnitine.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 30-year-old man fasts for 4 days. Which change in his hepatocytes most directly explains the rise in his blood ketone bodies?',
      choices: [
        { text: 'Increased malonyl-CoA', why: 'Malonyl-CoA falls in fasting, releasing CPT I.' },
        { text: 'Oxaloacetate diverted to gluconeogenesis, so acetyl-CoA from β-oxidation can\'t enter the TCA cycle', why: 'Correct.' },
        { text: 'Increased thiophorase activity in liver', why: 'Liver lacks thiophorase.' },
        { text: 'Increased insulin secretion', why: 'Insulin falls in fasting.' },
        { text: 'Increased glycolysis supplying acetyl-CoA', why: 'Liver glycolysis is suppressed in fasting.' },
      ],
      answer: 1,
      explanation: 'β-Oxidation ↑ (acetyl-CoA, NADH ↑); **NADH and gluconeogenesis drain OAA** → TCA can\'t take the acetyl-CoA → **ketogenesis**.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'An infant with a long-chain fatty acid oxidation disorder is switched to a formula where most fat is medium-chain triglycerides (MCT oil). Why does this help?',
      choices: [
        { text: 'MCFAs are converted directly to glucose', why: 'Even-chain MCFAs yield acetyl-CoA, not glucose.' },
        { text: 'MCFAs enter mitochondria without CPT I/carnitine and use different dehydrogenases', why: 'Correct.' },
        { text: 'MCFAs inhibit ketone production', why: 'They are ketogenic.' },
        { text: 'MCFAs are oxidized in peroxisomes only', why: 'They are oxidized in mitochondria.' },
        { text: 'MCFAs increase malonyl-CoA', why: 'Not the mechanism.' },
      ],
      answer: 1,
      explanation: 'MCFAs **bypass the carnitine shuttle** and are oxidized by **MCAD/SCAD**, providing fuel around a long-chain defect (not useful in MCAD deficiency).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A marathon runner at mile 20 has depleted muscle glycogen. Her blood shows high fatty acids and glycerol. Which hormone change in adipose is mainly responsible?',
      choices: [
        { text: 'Increased insulin activating lipoprotein lipase', why: 'Insulin falls during prolonged exercise; LPL is for storage.' },
        { text: 'Increased epinephrine raising cAMP and activating hormone-sensitive lipase', why: 'Correct.' },
        { text: 'Increased glucagon as the sole driver', why: 'Glucagon plays a minor role in human adipose.' },
        { text: 'Decreased cortisol', why: 'Cortisol rises with prolonged exercise.' },
        { text: 'Increased malonyl-CoA', why: 'Malonyl-CoA regulates oxidation, not lipolysis.' },
      ],
      answer: 1,
      explanation: '**Epinephrine** → β-receptors → **cAMP → PKA → HSL** (with ATGL, MGL) → fatty acids + glycerol.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A newborn has poor feeding, vomiting and lethargy after the first protein feeds. Labs: metabolic acidosis with a high anion gap, hyperammonemia, and elevated propionic acid and 3-hydroxypropionate. Methylmalonic acid is normal. Which enzyme is deficient?',
      choices: [
        { text: 'Methylmalonyl-CoA mutase', why: 'Would raise methylmalonic acid.' },
        { text: 'Propionyl-CoA carboxylase', why: 'Correct. Propionic acidemia (biotin-dependent enzyme).' },
        { text: 'MCAD', why: 'Causes hypoketotic hypoglycemia with fasting, not propionic acid.' },
        { text: 'HMG-CoA lyase', why: 'Causes hypoketotic hypoglycemia with organic aciduria, but not propionic acid.' },
        { text: 'CPT II', why: 'Exercise-induced rhabdomyolysis or neonatal hypoketotic hypoglycemia.' },
      ],
      answer: 1,
      explanation: 'Propionyl-CoA (from odd-chain FAs and **Val, Ile, Met, Thr**) can\'t be carboxylated → **propionic acidemia**; MMA would be normal because the block is upstream.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A 4-year-old boy has progressive behavioral changes, declining school performance and spasticity. He is also hyperpigmented with low cortisol. MRI shows symmetric posterior white matter demyelination. Plasma very-long-chain fatty acids are elevated. Where is the primary metabolic defect?',
      choices: [
        { text: 'Mitochondrial CPT I', why: 'Would affect long-chain FAs, not VLCFA, with fasting hypoglycemia.' },
        { text: 'Peroxisomal import/oxidation of VLCFA', why: 'Correct. X-linked adrenoleukodystrophy (ABCD1).' },
        { text: 'Lysosomal glycogen breakdown', why: 'Pompe disease.' },
        { text: 'Hepatic ketone synthesis', why: 'Would cause hypoketotic hypoglycemia.' },
        { text: 'ω-Oxidation in the ER', why: 'A minor route; not this disease.' },
      ],
      answer: 1,
      explanation: '**VLCFA** begin oxidation in **peroxisomes**. In **X-ALD**, the ABCD1 transporter is defective → VLCFA accumulate in white matter and adrenal cortex.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
