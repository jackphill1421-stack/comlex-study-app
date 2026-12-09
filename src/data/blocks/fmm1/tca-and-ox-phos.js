// Source: FMM1/Biochemistry.zip › TCA and Ox Phos- (Monday, 8-17 9am).pptx — Amanda Parker (23 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const tcaSvg = `
<svg viewBox="0 0 680 440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pyruvate dehydrogenase makes acetyl-CoA, which enters the TCA cycle at citrate synthase; the cycle shows each intermediate, where NADH, FADH2, GTP and CO2 are made, and the regulated enzymes citrate synthase, isocitrate dehydrogenase and alpha-ketoglutarate dehydrogenase">
<style>
.tc-t{fill:var(--ink);font-size:13px;font-weight:700}
.tc-s{fill:var(--muted);font-size:11px}
.tc-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.tc-m{fill:var(--ink);font-size:12px}
.tc-o{fill:var(--c6);font-size:11px;font-weight:700}
.tc-r{fill:var(--c1);font-size:11px;font-weight:700}
</style>
<defs><marker id="tc-a" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 Z" fill="var(--ink)"/></marker></defs>
<text class="tc-t" x="340" y="18" text-anchor="middle">PDH and the TCA cycle (mitochondrial matrix)</text>
<text class="tc-m" x="300" y="44" text-anchor="middle">Pyruvate</text>
<line x1="300" y1="50" x2="300" y2="80" stroke="var(--ink)" stroke-width="2" marker-end="url(#tc-a)"/>
<text class="tc-r" x="310" y="62">PDH complex (irreversible)</text>
<text class="tc-o" x="310" y="76">NADH + CO₂</text>
<text class="tc-b" x="300" y="94" text-anchor="middle">Acetyl-CoA (2C)</text>
<line x1="300" y1="100" x2="330" y2="128" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#tc-a)"/>
<circle cx="300" cy="270" r="130" fill="none" stroke="var(--line)" stroke-width="2"/>
<text class="tc-b" x="350" y="140">Citrate (6C)</text>
<text class="tc-r" x="440" y="128">citrate synthase</text>
<text class="tc-b" x="440" y="190">Isocitrate</text>
<text class="tc-s" x="440" y="204">(aconitase)</text>
<text class="tc-r" x="470" y="236">isocitrate DH</text>
<text class="tc-s" x="470" y="250">RATE-LIMITING</text>
<text class="tc-o" x="470" y="264">NADH + CO₂</text>
<text class="tc-b" x="440" y="300">α-Ketoglutarate (5C)</text>
<text class="tc-r" x="450" y="336">α-KG dehydrogenase</text>
<text class="tc-o" x="450" y="350">NADH + CO₂</text>
<text class="tc-s" x="450" y="364">(TPP, lipoate, CoA, FAD, NAD)</text>
<text class="tc-b" x="350" y="412">Succinyl-CoA (4C)</text>
<text class="tc-o" x="240" y="430" text-anchor="middle">GTP (substrate level)</text>
<text class="tc-b" x="150" y="400" text-anchor="end">Succinate</text>
<text class="tc-s" x="150" y="372" text-anchor="end">succinate DH = complex II</text>
<text class="tc-o" x="150" y="358" text-anchor="end">FADH₂</text>
<text class="tc-b" x="160" y="300" text-anchor="end">Fumarate</text>
<text class="tc-s" x="160" y="272" text-anchor="end">fumarase (+H₂O)</text>
<text class="tc-b" x="160" y="226" text-anchor="end">Malate</text>
<text class="tc-s" x="160" y="196" text-anchor="end">malate DH</text>
<text class="tc-o" x="160" y="182" text-anchor="end">NADH</text>
<text class="tc-b" x="240" y="140" text-anchor="end">Oxaloacetate (4C)</text>
<path d="M412,206 A130,130 0 0 1 430,268" fill="none" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#tc-a)"/>
<path d="M406,356 A130,130 0 0 1 358,388" fill="none" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#tc-a)"/>
<path d="M232,382 A130,130 0 0 1 188,340" fill="none" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#tc-a)"/>
<path d="M172,236 A130,130 0 0 1 206,180" fill="none" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#tc-a)"/>
<text class="tc-m" x="300" y="258" text-anchor="middle">Per acetyl-CoA:</text>
<text class="tc-s" x="300" y="274" text-anchor="middle">3 NADH + 1 FADH₂ + 1 GTP + 2 CO₂</text>
<text class="tc-s" x="300" y="290" text-anchor="middle">≈ 10 ATP</text>
<text class="tc-s" x="20" y="60">Regulators (+ / −)</text>
<text class="tc-s" x="20" y="76">CS: − citrate, ATP, NADH</text>
<text class="tc-s" x="20" y="90">IDH: + ADP, Ca²⁺ · − ATP, NADH</text>
<text class="tc-s" x="20" y="104">α-KGDH: + Ca²⁺ · − NADH, succ-CoA</text>
</svg>`

const etcSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Electron transport chain on the inner mitochondrial membrane: complex I accepts NADH, complex II accepts FADH2 from succinate, coenzyme Q carries electrons to complex III, cytochrome c to complex IV which reduces oxygen to water; complexes I, III and IV pump protons; ATP synthase uses the gradient; inhibitors at each step">
<style>
.et-t{fill:var(--ink);font-size:13px;font-weight:700}
.et-s{fill:var(--muted);font-size:11px}
.et-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.et-m{fill:var(--ink);font-size:12px}
.et-r{fill:var(--c1);font-size:11px;font-weight:700}
.et-c{stroke:var(--ink);stroke-width:1.2}
</style>
<defs><marker id="et-a" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 Z" fill="var(--ink)"/></marker></defs>
<text class="et-t" x="340" y="18" text-anchor="middle">Electron transport and ATP synthase (inner membrane)</text>
<text class="et-s" x="20" y="44">INTERMEMBRANE SPACE (H⁺ high)</text>
<rect x="14" y="96" width="652" height="70" fill="var(--fill1)" stroke="var(--line)"/>
<text class="et-s" x="20" y="200">MATRIX</text>
<rect class="et-c" x="40" y="84" width="80" height="94" rx="10" fill="var(--fill2)"/>
<text class="et-b" x="80" y="128" text-anchor="middle">I</text>
<text class="et-s" x="80" y="144" text-anchor="middle">FMN, Fe-S</text>
<rect class="et-c" x="140" y="128" width="64" height="50" rx="10" fill="var(--fill3)"/>
<text class="et-b" x="172" y="146" text-anchor="middle">II</text>
<text class="et-s" x="172" y="162" text-anchor="middle">SDH, FAD</text>
<ellipse class="et-c" cx="236" cy="130" rx="20" ry="14" fill="var(--fill5)"/>
<text class="et-b" x="236" y="134" text-anchor="middle">Q</text>
<rect class="et-c" x="270" y="84" width="80" height="94" rx="10" fill="var(--fill4)"/>
<text class="et-b" x="310" y="128" text-anchor="middle">III</text>
<text class="et-s" x="310" y="144" text-anchor="middle">cyt b-c₁</text>
<circle class="et-c" cx="380" cy="86" r="16" fill="var(--fill5)"/>
<text class="et-s" x="380" y="90" text-anchor="middle">cyt c</text>
<rect class="et-c" x="410" y="84" width="80" height="94" rx="10" fill="var(--fill2)"/>
<text class="et-b" x="450" y="128" text-anchor="middle">IV</text>
<text class="et-s" x="450" y="144" text-anchor="middle">Cu, heme a₃</text>
<rect class="et-c" x="540" y="84" width="80" height="94" rx="10" fill="var(--fill3)"/>
<text class="et-b" x="580" y="122" text-anchor="middle">ATP</text>
<text class="et-b" x="580" y="138" text-anchor="middle">synthase</text>
<text class="et-s" x="580" y="154" text-anchor="middle">F₀F₁</text>
<line x1="80" y1="84" x2="80" y2="56" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#et-a)"/>
<text class="et-s" x="88" y="66">4H⁺</text>
<line x1="310" y1="84" x2="310" y2="56" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#et-a)"/>
<text class="et-s" x="318" y="66">4H⁺</text>
<line x1="450" y1="84" x2="450" y2="56" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#et-a)"/>
<text class="et-s" x="458" y="66">2H⁺</text>
<line x1="580" y1="56" x2="580" y2="80" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#et-a)"/>
<text class="et-s" x="588" y="66">H⁺ back in</text>
<text class="et-m" x="72" y="214" text-anchor="middle">NADH → NAD⁺</text>
<line x1="80" y1="202" x2="80" y2="182" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#et-a)"/>
<text class="et-m" x="180" y="214" text-anchor="middle">Succinate</text>
<line x1="172" y1="202" x2="172" y2="182" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#et-a)"/>
<text class="et-m" x="450" y="214" text-anchor="middle">½O₂ + 2H⁺ → H₂O</text>
<line x1="450" y1="182" x2="450" y2="202" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#et-a)"/>
<text class="et-m" x="580" y="214" text-anchor="middle">ADP + Pi → ATP</text>
<line x1="580" y1="182" x2="580" y2="202" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#et-a)"/>
<line x1="120" y1="112" x2="214" y2="126" stroke="var(--c6)" stroke-width="2" marker-end="url(#et-a)"/>
<line x1="204" y1="140" x2="216" y2="136" stroke="var(--c6)" stroke-width="2" marker-end="url(#et-a)"/>
<line x1="256" y1="128" x2="268" y2="124" stroke="var(--c6)" stroke-width="2" marker-end="url(#et-a)"/>
<line x1="350" y1="96" x2="364" y2="90" stroke="var(--c6)" stroke-width="2" marker-end="url(#et-a)"/>
<line x1="396" y1="90" x2="408" y2="96" stroke="var(--c6)" stroke-width="2" marker-end="url(#et-a)"/>
<text class="et-b" x="20" y="250">Inhibitors (beyond lecture except cyanide):</text>
<text class="et-r" x="40" y="270" text-anchor="middle">I</text>
<text class="et-s" x="52" y="270">rotenone</text>
<text class="et-r" x="200" y="270" text-anchor="middle">III</text>
<text class="et-s" x="214" y="270">antimycin A</text>
<text class="et-r" x="340" y="270" text-anchor="middle">IV</text>
<text class="et-s" x="354" y="270">CYANIDE, CO, azide, H₂S</text>
<text class="et-r" x="540" y="270" text-anchor="middle">F₀</text>
<text class="et-s" x="554" y="270">oligomycin</text>
<text class="et-s" x="20" y="294">Uncouplers (H⁺ leaks back without making ATP → heat): 2,4-dinitrophenol, aspirin overdose, thermogenin (UCP1, brown fat)</text>
<text class="et-s" x="20" y="314">NADH → ~2.5 ATP (enters at I) · FADH₂ → ~1.5 ATP (enters at II, skips the complex I pump)</text>
</svg>`

export default {
  summary: [
    '**Pyruvate dehydrogenase (PDH) complex** (mitochondrial matrix): pyruvate + NAD⁺ + CoA → **acetyl-CoA + CO₂ + NADH**. **Irreversible**, so acetyl-CoA can\'t make glucose. 3 enzymes (E1–E3) and **5 coenzymes: TPP (B1), lipoic acid, CoA (B5), FAD (B2), NAD (B3)**. Phosphorylation by **PDH kinase** (activated by acetyl-CoA, NADH) **inactivates** it; **Ca²⁺** activates the phosphatase.',
    '**Arsenite** binds **lipoic acid** → blocks **PDH and α-KGDH** → lactic acidosis. **PDH deficiency** (X-linked **E1α**) is the most common biochemical cause of **congenital lactic acidosis**, with neurodegeneration. Treat with a **ketogenic diet** (fat; **lysine, leucine**).',
    '**TCA cycle:** per acetyl-CoA → **3 NADH, 1 FADH₂, 1 GTP, 2 CO₂** (~10 ATP). Regulated at **citrate synthase**, **isocitrate dehydrogenase** (rate-limiting by board convention) and **α-ketoglutarate dehydrogenase** (needs the same 5 coenzymes as PDH): inhibited by **NADH/ATP/succinyl-CoA**, activated by **ADP and Ca²⁺**. Intermediates feed biosynthesis and must be replaced (**anaplerosis**).',
    '**ETC:** NADH → **complex I**; FADH₂ (succinate) → **complex II**; → **CoQ → III → cyt c → IV → O₂**. Complexes **I, III, IV pump protons**; **ATP synthase** uses the gradient. **Cyanide** blocks **complex IV**: treat with **hydroxocobalamin**, or **nitrite** (makes metHb) + **thiosulfate** (→ thiocyanate). Smoke inhalation = CO + CN.',
    '**Lactic acidemia** results whenever NADH can\'t be reoxidized or pyruvate can\'t enter the TCA cycle: hypoxia, ETC poisons, PDH or TCA defects, mtDNA defects. **Leigh syndrome**: the most common pediatric mitochondrial disease (ETC or PDH defects): psychomotor regression, hypotonia, ataxia, dystonia, lactic acidosis.',
  ],
  sections: [
    {
      id: 'pdh',
      title: 'Pyruvate dehydrogenase complex',
      nodes: [
        {
          type: 'p',
          text: 'Glycolysis ends in the cytosol with pyruvate. To extract the rest of its energy, pyruvate is carried into the **mitochondrial matrix** (the lecture calls it a monocarboxylate transporter; the dedicated inner-membrane carrier is the mitochondrial pyruvate carrier) and **oxidatively decarboxylated** by the **PDH complex**. The CO₂ release makes the reaction **irreversible**. That one fact explains why **acetyl-CoA (and therefore even-chain fat) cannot be used for gluconeogenesis**.',
        },
        {
          type: 'p',
          text: '**Pyruvate + NAD⁺ + CoA → acetyl-CoA + CO₂ + NADH**',
        },
        {
          type: 'table',
          title: 'The complex: 3 enzymes, 5 coenzymes, 2 regulatory enzymes',
          head: ['Component', 'Job', 'Coenzyme (vitamin)'],
          rows: [
            ['**E1** – pyruvate decarboxylase (pyruvate dehydrogenase)', 'Decarboxylates pyruvate; hydroxyethyl group on TPP', '**Thiamine pyrophosphate (B1)**'],
            ['**E2** – dihydrolipoyl transacetylase', 'Transfers the acetyl group via lipoic acid to CoA → **acetyl-CoA**', '**Lipoic acid** (not a vitamin); **CoA (B5, pantothenate)**'],
            ['**E3** – dihydrolipoyl dehydrogenase', 'Reoxidizes lipoamide; electrons to FAD then **NAD⁺ → NADH**', '**FAD (B2)**, **NAD⁺ (B3, niacin)**'],
            ['PDH kinase / PDH phosphatase', 'Turn the complex **off / on**', '—'],
          ],
        },
        { type: 'callout', variant: 'mnemonic', title: '"Tender Loving Care For Nancy"', text: '**T**PP (B1) · **L**ipoic acid · **C**oA (B5) · **F**AD (B2) · **N**AD (B3), in order of use. The **same five** are used by **α-ketoglutarate dehydrogenase** and branched-chain α-ketoacid dehydrogenase (maple syrup urine disease).', beyondLecture: true },
        { type: 'slide', n: 7, caption: 'Mechanism of the PDH complex: E1 (TPP), E2 (lipoamide, CoA), E3 (FAD, NAD⁺).', identify: ['E1: decarboxylation, CO₂ released', 'Hydroxyethyl-TPP', 'E2: acetyl-lipoamide → acetyl-CoA', 'E3: FADH₂ → NADH', 'Lipoic acid\'s adjacent thiols'] },
        {
          type: 'list',
          title: 'Sources of acetyl-CoA',
          items: [
            '**Pyruvate** (from glucose, **lactate**, alanine) via PDH.',
            '**β-Oxidation** of fatty acids; degradation of the **ketone bodies** β-hydroxybutyrate and acetoacetate.',
            '**Acetate** from the diet or from **ethanol** oxidation.',
            '**Amino acids** such as **leucine** and **isoleucine**.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Thiamine deficiency',
          text: 'Without **TPP**, PDH and α-KGDH stall, so cells that depend on aerobic glucose oxidation (**brain, heart**) fail: **Wernicke encephalopathy** (confusion, ophthalmoplegia, ataxia), **wet beriberi** (high-output heart failure), **dry beriberi** (neuropathy). In malnourished or alcoholic patients, give **thiamine before glucose**: a glucose load drives pyruvate into a blocked PDH.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'pdh-clinical',
      title: 'PDH regulation, arsenic and PDH deficiency',
      nodes: [
        {
          type: 'p',
          text: 'PDH is regulated by **phosphorylation: phosphorylated = inactive**. Logic: if the cell already has plenty of the products (**acetyl-CoA, NADH, ATP**), there\'s no need to burn more pyruvate, so the **kinase** shuts PDH off. If substrate (**pyruvate**) or energy demand (**ADP**) is high, the kinase is inhibited and PDH stays active.',
        },
        {
          type: 'table',
          title: 'PDH control',
          head: ['Regulator', 'Effect', 'Why'],
          rows: [
            ['**PDH kinase**', 'Phosphorylates → **inactive**. **Activated by acetyl-CoA, NADH** (and ATP); **inhibited by pyruvate, ADP**', 'Products say "enough"; substrate and ADP say "need more"'],
            ['**PDH phosphatase**', 'Dephosphorylates → **active**. **Activated by Ca²⁺** (and insulin in liver and adipose; beyond lecture)', '**Ca²⁺ signals muscle contraction** (at least in heart): energy needed now'],
            ['Product inhibition', 'Acetyl-CoA and NADH directly inhibit the active complex', 'Immediate feedback'],
          ],
        },
        { type: 'slide', n: 10, caption: 'PDH regulation by kinase and phosphatase.', identify: ['PDH kinase: + ATP, acetyl-CoA, NADH; − pyruvate, ADP', 'Phosphorylated PDH = inactive', 'PDH phosphatase: + Ca²⁺', 'Dephosphorylated PDH = active'] },
        {
          type: 'p',
          text: '**Arsenic poisoning:** **arsenite** (trivalent, the more toxic form) binds the **two adjacent thiols of lipoic acid**, so the coenzyme can no longer work. Both lipoate-dependent enzymes stop: **PDH and α-KGDH**. Pyruvate, and therefore **lactate**, accumulate → **lactic acidosis**, plus **GI inflammation and necrosis**, **cerebral edema and hemorrhage**, and **myocardial damage**.',
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Arsenate doesn\'t simply "inhibit G3PDH"',
          text: 'Slide 8 says arsenate "mimics phosphate, inhibits G3PDH." **Arsenate** substitutes for Pi in the **glyceraldehyde-3-phosphate dehydrogenase** reaction, forming **1-arseno-3-phosphoglycerate**, which **hydrolyzes spontaneously**. Glycolysis keeps running, but the **phosphoglycerate kinase ATP is never made**: arsenate **uncouples** glycolysis from ATP production rather than blocking it. ("G3PDH" can also mean glycerol-3-phosphate dehydrogenase, a different enzyme.)',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Arsenic exposure clues',
          text: 'Contaminated **well water**, pesticides, wood preservatives. Acute: vomiting, **rice-water diarrhea**, **garlic breath**, QT prolongation. Chronic: hyperpigmentation, hyperkeratosis of palms/soles, **Mees lines**; elevated levels in **hair and nails** (keratin thiols). Treat with **dimercaprol** or **DMSA** (thiol chelators).',
          beyondLecture: true,
        },
        {
          type: 'p',
          text: '**PDH deficiency:** an **X-linked** defect in the **α subunit of E1** is the **most common biochemical cause of congenital lactic acidosis**. Pyruvate can\'t become acetyl-CoA, so it is shunted to **lactate** (LDH) and **alanine**. The **brain** suffers most: it depends on the TCA cycle for most of its energy and is very sensitive to acidosis. Findings: **neurodegeneration**, **muscle spasticity**, hypotonia, seizures; the **neonatal form** causes early death.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Dietary management (the lecture\'s question)',
          text: 'Bypass PDH by supplying acetyl-CoA from sources that don\'t go through pyruvate: a **ketogenic diet** (**high fat, low carbohydrate**) and the **purely ketogenic amino acids lysine and leucine**. Carbohydrate makes it worse (more pyruvate → more lactate). A trial of **thiamine** helps some patients (thiamine-responsive E1 variants), and **dichloroacetate** (inhibits PDH kinase) has been used.',
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Lecture case',
          text: 'Term male, normal delivery, then **seizures, tachypnea, lethargy**, **hypotonia, hyporeflexia**, **severe neonatal lactic acidosis**, PDH activity 30% of control in fibroblasts; episodes of hyperventilation and seizure-like activity during breastfeeding (milk lactose → glucose → pyruvate), **failure to thrive** and **motor delay**. Plan: ketogenic diet as above.',
        },
      ],
    },
    {
      id: 'tca',
      title: 'TCA cycle',
      nodes: [
        {
          type: 'p',
          text: 'The TCA cycle oxidizes the two carbons of acetyl-CoA to **2 CO₂** and captures the electrons in **NADH and FADH₂** for the ETC. Oxaloacetate is regenerated each turn, so it acts catalytically: a small amount of OAA can process a large amount of acetyl-CoA. **OAA concentration is limiting**, and its formation from malate depends on the **NAD⁺/NADH ratio**. The TCA cycle generates **more than two-thirds of the ATP** from fuel oxidation.',
        },
        { type: 'svg', title: 'The cycle at a glance', svg: tcaSvg },
        {
          type: 'table',
          title: 'Steps',
          head: ['Step', 'Enzyme', 'Product / note'],
          rows: [
            ['Acetyl-CoA + OAA → **citrate**', '**Citrate synthase** (condensation)', 'Inhibited by **citrate** (product), ATP, NADH, succinyl-CoA'],
            ['Citrate → isocitrate', 'Aconitase', 'Fe-S enzyme; **fluoroacetate** (rat poison) blocks it (beyond)'],
            ['Isocitrate → **α-ketoglutarate**', '**Isocitrate dehydrogenase**', '**NADH + CO₂**; CO₂ release makes it **irreversible**. **+ ADP, Ca²⁺; − ATP, NADH**'],
            ['α-KG → **succinyl-CoA**', '**α-Ketoglutarate dehydrogenase** complex', '**NADH + CO₂**; coenzymes **TPP, lipoic acid, FAD, NAD⁺, CoA**; **− NADH, succinyl-CoA; + Ca²⁺ (ADP)**'],
            ['Succinyl-CoA → succinate', 'Succinyl-CoA synthetase', '**GTP (ATP)** by **substrate-level phosphorylation**'],
            ['Succinate → fumarate', '**Succinate dehydrogenase** (= complex II, inner membrane)', '**FADH₂**'],
            ['Fumarate → malate', 'Fumarase', '+ H₂O'],
            ['Malate → **oxaloacetate**', 'Malate dehydrogenase', '**NADH**'],
          ],
        },
        { type: 'callout', variant: 'mnemonic', title: 'Order of intermediates', text: '"**C**itrate **I**s **K**rebs\' **S**tarting **S**ubstrate **F**or **M**aking **O**xaloacetate": Citrate, Isocitrate, α-Ketoglutarate, Succinyl-CoA, Succinate, Fumarate, Malate, Oxaloacetate.', beyondLecture: true },
        { type: 'slide', n: 15, caption: 'Inputs, outputs and regulation of the TCA cycle.', identify: ['2 C in (acetyl-CoA), 2 CO₂ out', '3 NADH, 1 FADH₂, 1 GTP per turn', 'Isocitrate DH: − NADH, ATP; + ADP, Ca²⁺', 'α-KGDH: − NADH, succinyl-CoA; + Ca²⁺', 'Citrate synthase: − citrate'] },
        {
          type: 'callout',
          variant: 'warn',
          title: '"Key regulatory enzyme": isocitrate DH vs α-KGDH',
          text: 'Slide 14 labels **α-ketoglutarate dehydrogenase** the "key regulatory enzyme of TCA." It is heavily regulated, but the standard board answer for the **rate-limiting enzyme of the TCA cycle** is **isocitrate dehydrogenase** (activated by ADP and Ca²⁺, inhibited by ATP and NADH). Know both are regulated; pick **isocitrate DH** if asked for "rate-limiting."',
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why Ca²⁺ and ADP activate, NADH inhibits',
          text: 'The cycle exists to feed the ETC. When the ETC is busy (ATP used → **ADP ↑**, NADH reoxidized → **NAD⁺ ↑**) the cycle speeds up. When the ETC is backed up (**NADH ↑**, **ATP ↑**), the dehydrogenases lack NAD⁺ and slow down. **Ca²⁺** from muscle contraction anticipates the demand and turns on PDH, IDH and α-KGDH together. In short: **the TCA cycle runs only as fast as the ETC reoxidizes NADH** (which is why O₂ lack stops it).',
        },
      ],
    },
    {
      id: 'intermediates',
      title: 'TCA intermediates: building blocks and anaplerosis',
      nodes: [
        {
          type: 'p',
          text: 'The cycle is also a hub. Its intermediates are drawn off as **precursors for biosynthesis**. Each one removed takes four carbons that would have regenerated oxaloacetate, so the cycle would slow and stop. Reactions that **replenish** intermediates are called **anaplerotic** ("filling up").',
        },
        {
          type: 'table',
          title: 'What leaves and what refills',
          head: ['Intermediate', 'Drawn off for (cataplerotic)', 'Refilled by (anaplerotic)'],
          rows: [
            ['**Citrate**', '**Fatty acid and cholesterol synthesis** (exported → acetyl-CoA in cytosol)', '—'],
            ['**α-Ketoglutarate**', '**Glutamate** → glutamine, proline, arginine; neurotransmitters', 'Glutamate (glutamate dehydrogenase, transamination)'],
            ['**Succinyl-CoA**', '**Heme** synthesis (+ glycine → ALA)', '**Propionyl-CoA** (odd-chain FA, Val, Ile, Met, Thr) via B12'],
            ['**Oxaloacetate / malate**', '**Gluconeogenesis**; **aspartate** → purines, pyrimidines, urea cycle', '**Pyruvate carboxylase** (biotin; activated by acetyl-CoA): the main anaplerotic reaction; aspartate transamination'],
            ['**Fumarate**', '—', 'Urea cycle, phenylalanine/tyrosine breakdown'],
          ],
        },
        { type: 'slide', n: 17, caption: 'TCA intermediates as biosynthetic precursors.', identify: ['Citrate → fatty acids, sterols', 'α-KG → glutamate', 'Succinyl-CoA → heme', 'OAA → aspartate, glucose', 'Pyruvate carboxylase refills OAA'] },
      ],
    },
    {
      id: 'etc',
      title: 'Electron transport and oxidative phosphorylation',
      nodes: [
        {
          type: 'p',
          text: 'NADH and FADH₂ hand their electrons to a chain of carriers in the **inner mitochondrial membrane**, each with a higher affinity for electrons, ending at **O₂ → H₂O**. The energy released as electrons fall "downhill" is used by **complexes I, III and IV** to **pump protons** into the intermembrane space. Protons flowing back through **ATP synthase** turn its rotor and make ATP (chemiosmotic coupling).',
        },
        { type: 'svg', title: 'The chain, pumps and poisons', svg: etcSvg },
        {
          type: 'table',
          title: 'Components',
          head: ['Complex', 'Name', 'Carriers', 'Pumps H⁺?'],
          rows: [
            ['**I**', 'NADH:CoQ oxidoreductase', '**FMN**, Fe-S', '**Yes** (4)'],
            ['**II**', '**Succinate dehydrogenase** (also a TCA enzyme)', '**FAD**, Fe-S', '**No**'],
            ['**CoQ** (ubiquinone)', 'Mobile lipid carrier', 'Also receives electrons from **ETF:Q oxidoreductase** (β-oxidation FADH₂) and **glycerol-3-P dehydrogenase** (shuttle)', '—'],
            ['**III**', 'Cytochrome b-c₁ complex', 'Hemes (**Fe**), Fe-S', '**Yes** (4)'],
            ['**Cyt c**', 'Mobile, water-soluble', 'Heme Fe', '—'],
            ['**IV**', '**Cytochrome c oxidase**', '**Cu_A, Cu_B, heme a and a₃ (Fe)**', '**Yes** (2); reduces **O₂ → H₂O**'],
            ['**V**', 'ATP synthase (F₀F₁)', 'Proton channel (F₀) + catalytic head (F₁)', 'Uses the gradient'],
          ],
        },
        { type: 'slide', n: 19, caption: 'Electron transfer and proton pumping.', identify: ['NADH → complex I', 'FADH₂ enters at complex II', 'H⁺ pumped to intermembrane space', 'ATP synthase uses the gradient'] },
        { type: 'slide', n: 20, caption: 'Another view: CoQ collects electrons from several sources.', identify: ['Complex I (FMN, Fe-S)', 'Succinate DH (II)', 'Glycerol-3-P dehydrogenase', 'ETF:Q oxidoreductase', 'CoQH₂ → complex III', 'Cytochrome c oxidase (Cu_B, heme a₃)'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why FADH₂ is worth less than NADH',
          text: 'Electrons from FADH₂ enter at **CoQ** (via complex II or ETF), **skipping complex I** and its 4 pumped protons. Fewer protons → **~1.5 ATP per FADH₂** vs **~2.5 per NADH**.',
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'NAD⁺/NADH: two different pools',
          text: 'The **cytosol** keeps NAD⁺/NADH very high (**60–700**) so glycolysis\'s GAPDH step always has NAD⁺. The **mitochondria** keep it near **7–8**: more reduced, supplying NADH to the ETC. NADH itself can\'t cross the inner membrane; its electrons enter by the malate-aspartate and glycerol-3-phosphate **shuttles**.',
        },
        {
          type: 'table',
          title: 'ETC inhibitors and uncouplers',
          head: ['Agent', 'Site', 'Effect'],
          rows: [
            ['**Cyanide, CO, azide, H₂S**', '**Complex IV**', 'Electron flow stops → **no O₂ use**, no ATP; **lactic acidosis**'],
            ['Rotenone', 'Complex I', 'Blocks NADH oxidation (beyond)'],
            ['Antimycin A', 'Complex III', 'Blocks electron flow (beyond)'],
            ['Oligomycin', 'ATP synthase F₀', 'Gradient builds, flow stops (beyond)'],
            ['**2,4-DNP**, high-dose **aspirin**, **thermogenin (UCP1)**', 'Uncouplers: protons leak back across the membrane', 'O₂ use ↑, **ATP ↓**, **heat ↑** (hyperthermia in salicylate toxicity; brown fat in newborns) (beyond)'],
          ],
        },
      ],
    },
    {
      id: 'cyanide',
      title: 'Cyanide poisoning',
      nodes: [
        {
          type: 'p',
          text: 'Cyanide binds **cytochrome c oxidase (complex IV)**, so electrons can\'t reach O₂. Oxidative phosphorylation stops, cells switch to anaerobic glycolysis, and **lactate** rises. Tissues can\'t extract O₂, so **venous blood stays well oxygenated** (bright red), and the patient is hypoxic at the cellular level despite a normal PaO₂ (beyond lecture).',
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Where exactly cyanide binds',
          text: 'Slide 21 says cyanide "binds to Cu(I)." Cyanide binds the **heme a₃–Cu_B** oxygen-binding center of complex IV. Boards usually describe it as binding the **ferric iron (Fe³⁺) of cytochrome a₃**. Both metals are part of the same site; use the Fe³⁺/a₃ wording on exams.',
        },
        {
          type: 'list',
          items: [
            '**Smoke inhalation** (house fires; burning plastics, wool, silk) often causes **both CO and CN** poisoning.',
            '**Hydroxocobalamin (Cyanokit, vitamin B12a):** its cobalt (Co³⁺) binds CN → **cyanocobalamin**, excreted in urine. First choice in smoke inhalation.',
            '**Sodium nitrite:** oxidizes Hb to **methemoglobin (Fe³⁺)**, which has a high affinity for CN and pulls it off cytochrome oxidase (**cyanmethemoglobin**).',
            '**Sodium thiosulfate:** donates sulfur so **rhodanese** converts CN to **thiocyanate**, which the kidney excretes.',
            { text: 'Avoid **nitrites in smoke inhalation**: the patient already has carboxyhemoglobin, and adding methemoglobin further lowers O₂ delivery. Other sources: **nitroprusside** infusions, amygdalin (apricot pits), industrial exposure. Classic clue: **bitter almond** odor.', beyondLecture: true },
          ],
        },
      ],
    },
    {
      id: 'lactic-leigh',
      title: 'Lactic acidemia and Leigh syndrome',
      nodes: [
        {
          type: 'p',
          text: 'Lactate accumulates whenever pyruvate can\'t be oxidized in mitochondria, or whenever NADH can\'t be reoxidized by the ETC (so cytosolic NADH is recycled by LDH: pyruvate → lactate).',
        },
        { type: 'slide', n: 22, caption: 'Pathways leading to lactic acidemia.', identify: ['Anoxia, ischemia, cyanide, CO → ETC blocked', 'PDH deficiency', 'TCA enzyme defects', 'mtDNA defects in complexes I, III, IV, ATP synthase', 'NADH ↑ → pyruvate → lactate'] },
        {
          type: 'table',
          title: 'Causes of lactic acidemia (lecture slide)',
          head: ['Cause', 'Mechanism'],
          rows: [
            ['**Anoxia, ischemia, cyanide, CO**', 'ETC stops → glycolysis runs anaerobically for ATP → lactate'],
            ['**PDH deficiency / inhibition** (arsenic, thiamine deficiency)', 'Pyruvate can\'t become acetyl-CoA'],
            ['**TCA enzyme defects** (nuclear-encoded)', 'Acetyl-CoA backs up → PDH inhibited → pyruvate and lactate ↑'],
            ['**mtDNA defects** (subunits of I, III, IV, ATP synthase)', 'Less electron transport and ATP synthesis'],
            ['Decreased NADH/FADH₂ oxidation (any cause)', 'Pyruvate → lactate; fatty acids → triglyceride (fatty liver)'],
          ],
        },
        {
          type: 'p',
          text: '**Leigh syndrome (subacute necrotizing encephalomyelopathy)** is a progressive, severe neurological disorder caused by a broad range of mutations (**ETC complexes, PDH**, mtDNA or nuclear genes) that impair mitochondrial ATP production. It is the **most common pediatric presentation of mitochondrial disease** (~1 in 40,000 births); typical lifespan **6–7 years**.',
        },
        {
          type: 'list',
          title: 'Clinical hallmarks',
          items: [
            '**Psychomotor delay or regression** (often after an illness)',
            '**Respiratory difficulty** (brainstem involvement)',
            '**Hypotonia**, weakness, **tremor**, **truncal ataxia**, **dystonia**',
            '**Lactic acidosis** (blood and CSF)',
            { text: 'MRI: **symmetric lesions of the basal ganglia and brainstem**. Inheritance depends on the gene: maternal (mtDNA, e.g., MT-ATP6), autosomal recessive (e.g., SURF1) or X-linked (PDHA1).', beyondLecture: true },
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Mitochondrial inheritance',
          text: 'mtDNA disorders pass from **mother to all children**; fathers don\'t transmit. Severity varies because of **heteroplasmy** (mixed normal and mutant mtDNA). Other examples: **MELAS** (stroke-like episodes, lactic acidosis), **MERRF** (myoclonic epilepsy, **ragged red fibers**), **LHON** (bilateral vision loss).',
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Why can\'t acetyl-CoA be used for net glucose synthesis?',
      choices: [
        { text: 'Acetyl-CoA is trapped in the cytosol', why: 'It is made in the matrix; location isn\'t the problem.' },
        { text: 'The PDH reaction is irreversible, and the TCA cycle loses both acetyl carbons as CO₂', why: 'Correct.' },
        { text: 'Acetyl-CoA inhibits pyruvate carboxylase', why: 'It activates pyruvate carboxylase.' },
        { text: 'Acetyl-CoA lacks a phosphate', why: 'Irrelevant to carbon balance.' },
        { text: 'Gluconeogenesis occurs only in the kidney', why: 'Mostly liver; and the issue is carbon, not site.' },
      ],
      answer: 1,
      explanation: 'PDH releases CO₂ and is **irreversible**; no net OAA forms from acetyl-CoA in the TCA cycle. So **even-chain fat can\'t make glucose**.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which coenzyme of the PDH complex is NOT derived from a vitamin?',
      choices: [
        { text: 'Thiamine pyrophosphate', why: 'From B1.' },
        { text: 'Lipoic acid', why: 'Correct. Synthesized in the body.' },
        { text: 'Coenzyme A', why: 'From pantothenic acid (B5).' },
        { text: 'FAD', why: 'From riboflavin (B2).' },
        { text: 'NAD⁺', why: 'From niacin (B3).' },
      ],
      answer: 1,
      explanation: 'All PDH coenzymes except **lipoic acid** come from vitamins (B1, B5, B2, B3).',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which change activates PDH kinase and therefore inactivates PDH?',
      choices: [
        { text: 'High pyruvate', why: 'Pyruvate inhibits the kinase (keeping PDH active).' },
        { text: 'High ADP', why: 'ADP inhibits the kinase.' },
        { text: 'High acetyl-CoA and NADH', why: 'Correct. Products signal "enough."' },
        { text: 'High Ca²⁺', why: 'Ca²⁺ activates the phosphatase (PDH active).' },
        { text: 'High NAD⁺', why: 'NAD⁺ is a substrate; a high NAD⁺/NADH ratio favors PDH activity.' },
      ],
      answer: 2,
      explanation: '**Acetyl-CoA and NADH** (and ATP) activate **PDH kinase** → phosphorylated, **inactive** PDH.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Arsenite causes lactic acidosis mainly by:',
      choices: [
        { text: 'Inhibiting complex IV', why: 'That is cyanide.' },
        { text: 'Binding the thiol groups of lipoic acid in PDH and α-ketoglutarate dehydrogenase', why: 'Correct.' },
        { text: 'Substituting for phosphate in glycolysis', why: 'That is arsenate (pentavalent), which uncouples glycolytic ATP.' },
        { text: 'Destroying thiamine', why: 'Not arsenic\'s mechanism.' },
        { text: 'Uncoupling the proton gradient', why: 'That is 2,4-DNP or aspirin.' },
      ],
      answer: 1,
      explanation: '**Arsenite** chelates the adjacent **–SH** groups of **lipoic acid** → PDH and α-KGDH fail → pyruvate → lactate.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'PDH deficiency (the most common biochemical cause of congenital lactic acidosis) is most often caused by a defect in:',
      choices: [
        { text: 'An autosomal recessive E3 subunit', why: 'E3 defects exist but are rare; the common form is X-linked E1α.' },
        { text: 'The X-linked E1α subunit', why: 'Correct.' },
        { text: 'Mitochondrial DNA', why: 'PDH subunits are nuclear-encoded.' },
        { text: 'PDH phosphatase', why: 'Rare.' },
        { text: 'Lipoic acid synthesis', why: 'Rare; not the classic cause.' },
      ],
      answer: 1,
      explanation: '**PDHA1 (E1α), X-linked**: pyruvate → lactate and alanine; brain is hit hardest.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which diet is recommended for a child with PDH deficiency?',
      choices: [
        { text: 'High carbohydrate, low fat', why: 'Carbohydrate makes more pyruvate → more lactate.' },
        { text: 'Ketogenic: high fat, low carbohydrate, with lysine and leucine', why: 'Correct. These supply acetyl-CoA without going through PDH.' },
        { text: 'High protein with alanine supplements', why: 'Alanine → pyruvate; worsens the block.' },
        { text: 'Galactose-free', why: 'For galactosemia.' },
        { text: 'Fructose-free', why: 'For HFI.' },
      ],
      answer: 1,
      explanation: '**Fats** and **purely ketogenic amino acids (lysine, leucine)** make acetyl-CoA directly, bypassing PDH.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Per acetyl-CoA oxidized in the TCA cycle, the products are:',
      choices: [
        { text: '2 NADH, 2 FADH₂, 2 ATP', why: 'Wrong counts.' },
        { text: '3 NADH, 1 FADH₂, 1 GTP, 2 CO₂', why: 'Correct.' },
        { text: '1 NADH, 1 FADH₂, 3 CO₂', why: 'Only 2 CO₂ per acetyl group.' },
        { text: '4 NADH, 1 GTP', why: 'FADH₂ is made at succinate DH.' },
        { text: '3 NADPH, 1 ATP', why: 'The TCA cycle makes NADH, not NADPH.' },
      ],
      answer: 1,
      explanation: 'IDH, α-KGDH and malate DH → **3 NADH**; succinate DH → **FADH₂**; succinyl-CoA synthetase → **GTP**; **2 CO₂** (≈10 ATP).',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which TCA enzyme is also complex II of the electron transport chain?',
      choices: [
        { text: 'Malate dehydrogenase', why: 'Soluble matrix enzyme.' },
        { text: 'Succinate dehydrogenase', why: 'Correct. Embedded in the inner membrane; FAD → CoQ.' },
        { text: 'Isocitrate dehydrogenase', why: 'Matrix enzyme making NADH.' },
        { text: 'Citrate synthase', why: 'Makes citrate.' },
        { text: 'Aconitase', why: 'Isomerizes citrate.' },
      ],
      answer: 1,
      explanation: '**Succinate dehydrogenase** = complex II: its FADH₂ passes electrons to **CoQ** without pumping protons.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'α-Ketoglutarate dehydrogenase requires the same coenzymes as:',
      choices: [
        { text: 'Pyruvate carboxylase', why: 'Uses biotin.' },
        { text: 'The pyruvate dehydrogenase complex', why: 'Correct. TPP, lipoic acid, CoA, FAD, NAD⁺.' },
        { text: 'Transketolase', why: 'Uses only TPP.' },
        { text: 'Methylmalonyl-CoA mutase', why: 'Uses B12.' },
        { text: 'Glycogen phosphorylase', why: 'Uses PLP.' },
      ],
      answer: 1,
      explanation: 'Both are α-keto acid dehydrogenase complexes with the **same five coenzymes**; both are blocked by **arsenite** and impaired by **thiamine deficiency**.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Which statement about ETC complexes is correct?',
      choices: [
        { text: 'Complex II pumps four protons', why: 'Complex II pumps none.' },
        { text: 'Complexes I, III and IV pump protons; complex IV reduces O₂ to water', why: 'Correct.' },
        { text: 'Cytochrome c is a lipid-soluble carrier in the membrane core', why: 'CoQ is lipid-soluble; cyt c is a water-soluble peripheral protein.' },
        { text: 'FADH₂ enters at complex I', why: 'FADH₂ electrons enter at CoQ (via complex II/ETF).' },
        { text: 'ATP synthase pumps protons out using ATP under normal conditions', why: 'It normally uses the gradient to make ATP.' },
      ],
      answer: 1,
      explanation: '**I, III, IV** pump H⁺; **IV** (cytochrome c oxidase) delivers electrons to **O₂**.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which reaction is the main anaplerotic source of oxaloacetate?',
      choices: [
        { text: 'Pyruvate dehydrogenase', why: 'Makes acetyl-CoA, which doesn\'t add net carbon to the cycle.' },
        { text: 'Pyruvate carboxylase (biotin; activated by acetyl-CoA)', why: 'Correct.' },
        { text: 'Citrate lyase', why: 'Removes citrate carbons for fat synthesis (cataplerotic).' },
        { text: 'PEPCK', why: 'Removes OAA for gluconeogenesis.' },
        { text: 'Lactate dehydrogenase', why: 'Interconverts pyruvate and lactate.' },
      ],
      answer: 1,
      explanation: '**Pyruvate carboxylase** makes OAA from pyruvate. High acetyl-CoA activates it, so OAA rises when acetyl-CoA needs a partner.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which treatment for cyanide poisoning works by forming methemoglobin?',
      choices: [
        { text: 'Hydroxocobalamin', why: 'Binds cyanide directly via cobalt → cyanocobalamin.' },
        { text: 'Sodium thiosulfate', why: 'Sulfur donor for rhodanese → thiocyanate.' },
        { text: 'Sodium nitrite', why: 'Correct. MetHb (Fe³⁺) binds cyanide.' },
        { text: '100% oxygen', why: 'Supportive; doesn\'t remove cyanide from complex IV.' },
        { text: 'Methylene blue', why: 'Reverses methemoglobinemia.' },
      ],
      answer: 2,
      explanation: '**Nitrite** → methemoglobin, which has high affinity for CN⁻ and pulls it off **cytochrome a₃**. **Thiosulfate** then helps detoxify it to thiocyanate.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A firefighter is pulled from a burning apartment building filled with smoke from burning furniture. He is confused and hypotensive. Arterial pH 7.18, lactate 12 mmol/L. Pulse oximetry reads 98% and the central venous blood gas shows an unusually high O₂ saturation. Carboxyhemoglobin is 14%. Which is the best antidote?',
      choices: [
        { text: 'Sodium nitrite', why: 'Methemoglobin would further reduce O₂ carrying capacity in a patient who already has carboxyhemoglobin.' },
        { text: 'Hydroxocobalamin', why: 'Correct. Binds cyanide without impairing O₂ transport.' },
        { text: 'Methylene blue', why: 'Treats methemoglobinemia, not cyanide.' },
        { text: 'Dimercaprol', why: 'For arsenic, lead and mercury.' },
        { text: 'Atropine', why: 'For organophosphates.' },
      ],
      answer: 1,
      explanation: 'Smoke = **CO + CN**. Severe lactic acidosis with high venous O₂ suggests **cyanide**. **Hydroxocobalamin** is preferred; **nitrites** are risky when CO already limits O₂ delivery.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A term newborn boy develops seizures, tachypnea and lethargy shortly after birth. He is hypotonic and hyporeflexic but not dysmorphic. Lactate is 9 mmol/L with a normal lactate:pyruvate ratio. Fibroblast PDH activity is 30% of control. His symptoms worsen after breastfeeding. Which enzyme is most likely defective, and how is it inherited?',
      choices: [
        { text: 'Pyruvate carboxylase; autosomal recessive', why: 'Possible cause of lactic acidosis, but PDH activity here is low.' },
        { text: 'E1α subunit of PDH; X-linked', why: 'Correct.' },
        { text: 'Complex I; maternal (mtDNA)', why: 'ETC defects raise the lactate:pyruvate ratio; PDH activity would be normal.' },
        { text: 'Glucose-6-phosphatase; autosomal recessive', why: 'Von Gierke: hypoglycemia and hepatomegaly.' },
        { text: 'Lipoic acid synthase; autosomal recessive', why: 'Rare; E1α is the classic cause.' },
      ],
      answer: 1,
      explanation: 'Low PDH activity + **congenital lactic acidosis** in a boy = **X-linked E1α** deficiency. Carbohydrate (lactose) worsens it. A normal lactate:pyruvate ratio points to PDH rather than the ETC (beyond lecture).',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 45-year-old man with alcohol use disorder arrives confused with nystagmus and a broad-based gait. Before he receives IV dextrose, the team gives another medication first. Which enzyme complex is the reason?',
      choices: [
        { text: 'Pyruvate carboxylase', why: 'Biotin-dependent; not the concern.' },
        { text: 'Pyruvate dehydrogenase (TPP-dependent)', why: 'Correct. Glucose loading with no thiamine worsens Wernicke encephalopathy.' },
        { text: 'Cytochrome c oxidase', why: 'Not vitamin-dependent in this way.' },
        { text: 'Methylmalonyl-CoA mutase', why: 'B12; not acute.' },
        { text: 'Glucose-6-phosphatase', why: 'Not relevant.' },
      ],
      answer: 1,
      explanation: '**Thiamine (TPP)** is needed by **PDH** and α-KGDH. Glucose without thiamine pushes pyruvate into a blocked PDH → worse neuronal energy failure. **Give thiamine first.**',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A 52-year-old farmer who drinks from a private well has 2 years of thickened skin on his palms and soles, patchy hyperpigmentation, and white transverse lines across his fingernails. After a large exposure he develops vomiting, diarrhea and a high anion gap metabolic acidosis with elevated lactate. Which coenzyme is most directly targeted?',
      choices: [
        { text: 'Thiamine pyrophosphate', why: 'Arsenic targets thiols, not TPP.' },
        { text: 'Lipoic acid', why: 'Correct. Arsenite binds its adjacent thiols in PDH and α-KGDH.' },
        { text: 'Biotin', why: 'Not arsenic\'s target.' },
        { text: 'Coenzyme Q', why: 'Not the target.' },
        { text: 'Heme a₃', why: 'Cyanide/CO target.' },
      ],
      answer: 1,
      explanation: 'Chronic arsenic (well water): hyperkeratosis, hyperpigmentation, **Mees lines**. **Arsenite → lipoic acid** → PDH/α-KGDH block → **lactic acidosis**.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 2-year-old girl regresses in motor skills after a viral illness and now has hypotonia, truncal ataxia, dystonic posturing and irregular breathing. Blood and CSF lactate are elevated. MRI shows symmetric lesions in the basal ganglia and brainstem. Which is the most likely diagnosis?',
      choices: [
        { text: 'Leigh syndrome', why: 'Correct. The most common pediatric mitochondrial disease.' },
        { text: 'Pompe disease', why: 'Cardiomegaly and hypotonia; no basal ganglia lesions.' },
        { text: 'Von Gierke disease', why: 'Hypoglycemia and hepatomegaly.' },
        { text: 'Tay-Sachs disease', why: 'Cherry-red spot, no lactic acidosis.' },
        { text: 'MCAD deficiency', why: 'Fasting hypoketotic hypoglycemia; not lactic acidosis with these MRI findings.' },
      ],
      answer: 0,
      explanation: '**Leigh syndrome**: psychomotor regression, hypotonia, ataxia, dystonia, respiratory difficulty, **lactic acidosis**, symmetric basal ganglia/brainstem lesions; caused by **ETC or PDH** defects.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'During a hard sprint, which change in the cardiac and skeletal myocyte most directly increases flux through PDH and the TCA cycle together?',
      choices: [
        { text: 'Rising NADH/NAD⁺ ratio', why: 'High NADH inhibits PDH, IDH and α-KGDH.' },
        { text: 'Rising mitochondrial Ca²⁺ (and ADP)', why: 'Correct. Ca²⁺ activates PDH phosphatase, IDH and α-KGDH.' },
        { text: 'Rising acetyl-CoA', why: 'Activates PDH kinase (inhibits PDH).' },
        { text: 'Rising ATP', why: 'ATP inhibits PDH and IDH.' },
        { text: 'Rising succinyl-CoA', why: 'Inhibits α-KGDH and citrate synthase.' },
      ],
      answer: 1,
      explanation: '**Ca²⁺** released for contraction turns on **PDH phosphatase, isocitrate DH and α-KGDH**; **ADP** activates IDH and inhibits PDH kinase. Supply rises with demand.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 16-year-old takes a large overdose of aspirin. She is hyperthermic, tachypneic and diaphoretic, with a mixed respiratory alkalosis and anion gap metabolic acidosis. What explains her hyperthermia?',
      choices: [
        { text: 'Inhibition of complex IV', why: 'That stops O₂ use; it doesn\'t generate heat.' },
        { text: 'Uncoupling of oxidative phosphorylation: protons leak back, so energy is released as heat instead of ATP', why: 'Correct.' },
        { text: 'Inhibition of ATP synthase', why: 'Oligomycin-like inhibition stops electron flow; it doesn\'t make heat.' },
        { text: 'Increased PDH kinase activity', why: 'Not the mechanism.' },
        { text: 'Inhibition of hypothalamic prostaglandins', why: 'That lowers fever at therapeutic doses; toxicity causes hyperthermia by uncoupling.' },
      ],
      answer: 1,
      explanation: 'High-dose salicylate **uncouples** oxidative phosphorylation: O₂ use ↑, ATP ↓, **heat ↑**. Lactate also rises.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A 25-year-old woman has recurrent stroke-like episodes, seizures and exercise intolerance; lactate is elevated. Her mother has short stature and hearing loss; her father is healthy. Her brother is mildly affected. Biopsy shows ragged red fibers. What explains the variable severity among family members?',
      choices: [
        { text: 'X-linked inheritance with lyonization', why: 'Her brother being mildly affected and transmission through the mother is better explained by mtDNA heteroplasmy.' },
        { text: 'Heteroplasmy: different proportions of mutant mtDNA in different people and tissues', why: 'Correct. MELAS-type mitochondrial disease.' },
        { text: 'Anticipation from trinucleotide repeat expansion', why: 'Seen in Huntington, myotonic dystrophy, fragile X.' },
        { text: 'Autosomal dominant inheritance with incomplete penetrance', why: 'Doesn\'t explain exclusive maternal transmission.' },
        { text: 'Uniparental disomy', why: 'Prader-Willi/Angelman mechanism.' },
      ],
      answer: 1,
      explanation: 'mtDNA disorders are **maternally inherited**; **heteroplasmy** produces **variable expression** across relatives and tissues. MELAS: stroke-like episodes, lactic acidosis, ragged red fibers.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
