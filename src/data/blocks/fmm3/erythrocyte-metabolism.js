// Source: FMM3/Biochemistry_export (1).zip › Erythrocyte metabolism LG (Monday, 10-5 10AM).pptx — FMM3 Biochemistry (30 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const rbcSvg = `<svg viewBox="0 0 680 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Erythrocyte metabolism. Glycolysis runs from glucose to glucose-6-phosphate, fructose-1,6-bisphosphate, glyceraldehyde-3-phosphate, 1,3-bisphosphoglycerate, 3-phosphoglycerate, phosphoenolpyruvate and pyruvate, then to lactate by lactate dehydrogenase, which regenerates NAD plus; net 2 ATP per glucose by substrate-level phosphorylation at phosphoglycerate kinase and pyruvate kinase. Branches: glucose-6-phosphate enters the pentose phosphate pathway, where G6PD makes NADPH that keeps glutathione reduced to destroy peroxides; 1,3-bisphosphoglycerate is diverted by bisphosphoglycerate mutase to 2,3-BPG, the Rapoport-Luebering shunt, which skips an ATP and lowers hemoglobin oxygen affinity; NADH from GAPDH drives cytochrome b5 (methemoglobin) reductase to reduce ferric back to ferrous iron. Pyruvate kinase deficiency lowers ATP and raises 2,3-BPG."><defs><marker id="ry-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L8 4 L0 8 z" fill="var(--muted)"/></marker></defs><style>.ry-t{fill:var(--ink);font-size:13px;font-weight:700}.ry-n{fill:var(--ink);font-size:12px;font-weight:700}.ry-e{fill:var(--muted);font-size:10.5px}.ry-v{fill:var(--ink);font-size:11.5px}.ry-r{font-size:11.5px;font-weight:700}</style>
<text class="ry-t" x="340" y="18" text-anchor="middle">The RBC: no mitochondria, four jobs</text>
<rect x="145" y="28" width="110" height="24" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="ry-n" x="200" y="44" text-anchor="middle">Glucose</text>
<rect x="145" y="72" width="110" height="24" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="ry-n" x="200" y="88" text-anchor="middle">G6P</text>
<rect x="145" y="116" width="110" height="24" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="ry-n" x="200" y="132" text-anchor="middle">F-1,6-BP</text>
<rect x="145" y="160" width="110" height="24" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="ry-n" x="200" y="176" text-anchor="middle">G3P</text>
<rect x="145" y="204" width="110" height="24" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="ry-n" x="200" y="220" text-anchor="middle">1,3-BPG</text>
<rect x="145" y="248" width="110" height="24" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="ry-n" x="200" y="264" text-anchor="middle">3-PG</text>
<rect x="145" y="292" width="110" height="24" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="ry-n" x="200" y="308" text-anchor="middle">PEP</text>
<rect x="145" y="336" width="110" height="24" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="ry-n" x="200" y="352" text-anchor="middle">Pyruvate</text>
<line x1="200" y1="52" x2="200" y2="72" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ry-ar)"/>
<text class="ry-e" x="138" y="66.0" text-anchor="end">hexokinase (−ATP)</text>
<line x1="200" y1="96" x2="200" y2="116" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ry-ar)"/>
<text class="ry-e" x="138" y="110.0" text-anchor="end">PFK-1 (−ATP)</text>
<line x1="200" y1="140" x2="200" y2="160" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ry-ar)"/>
<text class="ry-e" x="138" y="154.0" text-anchor="end">aldolase</text>
<line x1="200" y1="184" x2="200" y2="204" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ry-ar)"/>
<text class="ry-e" x="138" y="198.0" text-anchor="end">GAPDH: NAD⁺ → NADH</text>
<line x1="200" y1="228" x2="200" y2="248" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ry-ar)"/>
<text class="ry-e" x="138" y="242.0" text-anchor="end">PGK (+ATP)</text>
<line x1="200" y1="272" x2="200" y2="292" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ry-ar)"/>
<text class="ry-e" x="138" y="286.0" text-anchor="end">enolase</text>
<line x1="200" y1="316" x2="200" y2="336" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ry-ar)"/>
<text class="ry-e" x="138" y="330.0" text-anchor="end">pyruvate kinase (+ATP)</text>
<rect x="300" y="336" width="90" height="24" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="ry-n" x="345" y="352" text-anchor="middle">Lactate</text>
<line x1="255" y1="348" x2="298" y2="348" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ry-ar)"/>
<text class="ry-e" x="276" y="376" text-anchor="middle">LDH: NADH → NAD⁺</text>
<text class="ry-e" x="276" y="390" text-anchor="middle">(keeps glycolysis running)</text>
<rect x="300" y="60" width="170" height="48" rx="8" fill="var(--fill3)" stroke="var(--line)"/>
<text class="ry-n" x="385" y="80" text-anchor="middle">Pentose phosphate</text>
<text class="ry-v" x="385" y="96" text-anchor="middle">G6PD: NADP⁺ → NADPH</text>
<line x1="255" y1="84" x2="298" y2="84" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ry-ar)"/>
<text class="ry-v" x="484" y="74" text-anchor="start">NADPH keeps GSH reduced</text>
<text class="ry-v" x="484" y="90" text-anchor="start">GSH destroys H₂O₂ and oxidants</text>
<text class="ry-r" style="fill:var(--c3)" x="484" y="106" text-anchor="start">G6PD ↓ → Heinz bodies, bite cells</text>
<rect x="300" y="142" width="170" height="48" rx="8" fill="var(--fill2)" stroke="var(--line)"/>
<text class="ry-n" x="385" y="162" text-anchor="middle">MetHb reductase</text>
<text class="ry-e" x="385" y="178" text-anchor="middle">(cytochrome b5 reductase)</text>
<line x1="258" y1="186" x2="298" y2="176" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ry-ar)"/>
<text class="ry-v" x="484" y="160" text-anchor="start">uses NADH from GAPDH</text>
<text class="ry-v" x="484" y="176" text-anchor="start">Fe³⁺ (metHb) → Fe²⁺ (binds O₂)</text>
<rect x="300" y="224" width="120" height="28" rx="8" fill="var(--fill4)" stroke="var(--line)"/>
<text class="ry-n" x="360" y="243" text-anchor="middle">2,3-BPG</text>
<line x1="256" y1="220" x2="298" y2="232" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ry-ar)"/>
<line x1="298" y1="246" x2="256" y2="258" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ry-ar)"/>
<text class="ry-r" style="fill:var(--c4)" x="430" y="230" text-anchor="start">Rapoport–Luebering shunt:</text>
<text class="ry-v" x="430" y="246" text-anchor="start">skips PGK, so no ATP here;</text>
<text class="ry-v" x="430" y="262" text-anchor="start">binds deoxy-Hb → right shift</text>
<text class="ry-e" x="430" y="278" text-anchor="start">(↑ in anemia, hypoxemia, altitude)</text>
<rect x="300" y="290" width="360" height="36" rx="8" fill="var(--fill1)" stroke="var(--line)"/>
<text class="ry-v" x="312" y="305" text-anchor="start">PK deficiency: ↓ ATP → pumps fail → rigid cells, splenic removal</text>
<text class="ry-v" x="312" y="320" text-anchor="start">Upstream 1,3-BPG piles up → ↑ 2,3-BPG → better O₂ unloading</text>
</svg>`;

export default {
  summary: [
    '**The RBC has no nucleus and no mitochondria**: no TCA cycle, no oxidative phosphorylation, so it lives on **anaerobic glycolysis** (net **2 ATP/glucose**, substrate-level; **LDH** regenerates NAD⁺). Four metabolic jobs: **ATP** (glycolysis), **oxidative protection** (pentose phosphate pathway → NADPH → reduced glutathione), **keeping iron Fe²⁺** (methemoglobin reductase), **O₂ unloading** (**Rapoport–Luebering shunt → 2,3-BPG**).',
    '**G6PD deficiency** (X-linked recessive): ↓NADPH → ↓reduced glutathione → oxidant damage → **Heinz bodies** (denatured Hb) and **bite cells**, episodic **hemolysis** after **sulfa drugs, dapsone, primaquine, fava beans, infection**. **PK deficiency** (autosomal recessive): ↓ATP → pumps fail → rigid cells removed by the spleen → **non-spherocytic hemolytic anemia**, with **↑2,3-BPG** (upstream backup) improving O₂ delivery.',
    '**Methemoglobin** = Fe³⁺ Hb, which cannot carry O₂. Classic case: **benzocaine** spray → cyanosis, **SpO₂ ~85% not fixed by O₂**, **chocolate-brown blood**, **normal PaO₂** (answer: Fe²⁺ → Fe³⁺ oxidation). **2,3-BPG** binds **deoxy-Hb** → **right shift**; ↑ in **anemia, chronic hypoxemia, high altitude**.',
    '**CBC**: MCV **80–100 fL** (micro/normo/macrocytic), MCH, MCHC (hypochromic if low), **RDW** (↑ = anisocytosis). **Reticulocytes 0.5–2.5%**: ↑ = marrow responding (blood loss, **hemolysis**); low/normal with anemia = **production** problem (iron, B12/folate, marrow disease, chronic disease).',
    '**Hemolysis labs**: ↓Hb, ↑**LDH**, ↓**haptoglobin**, ↑**indirect bilirubin**, ↑reticulocytes; jaundice, splenomegaly, **pigment gallstones**. **Hereditary spherocytosis**: **ankyrin/spectrin** cytoskeleton defects → **spherocytes** (no central pallor), splenic destruction.',
  ],
  sections: [
    {
      id: 'unique',
      title: 'Why RBC metabolism is unique',
      nodes: [
        {
          type: 'list',
          items: [
            'Functions: deliver **O₂** to tissues, carry **CO₂** to the lungs, help maintain **blood pH** (Hb buffering; carbonic anhydrase).',
            '**Erythropoiesis**: hemocytoblasts in red marrow, driven by **erythropoietin** (kidney) in response to tissue O₂ demand; lifespan **~120 days**.',
            '**No nucleus** (cannot make new proteins) and **no mitochondria** (no TCA, no oxidative phosphorylation, no β-oxidation): **glucose is the only fuel**, through **anaerobic glycolysis**.',
            'ATP is needed for **membrane integrity**, **ion gradients** (Na⁺/K⁺-ATPase, Ca²⁺ pump) and **deformability** through capillaries and splenic cords.',
            'Constant **oxidative stress** from carrying O₂ → needs **NADPH** from the **pentose phosphate pathway**.',
          ],
        },
        {
          type: 'table',
          head: ['Requirement', 'Major pathway', 'Product used'],
          rows: [
            ['**ATP production**', '**Anaerobic glycolysis**', 'ATP (PGK, PK steps); NADH'],
            ['**Oxidative protection**', '**Pentose phosphate pathway**', '**NADPH** → reduced glutathione'],
            ['**Maintain Fe²⁺**', '**Methemoglobin reductase**', 'NADH (cytochrome b5 reductase); minor NADPH system'],
            ['**O₂ unloading**', '**Rapoport–Luebering shunt**', '**2,3-BPG**'],
          ],
        },
        { type: 'svg', title: 'RBC metabolic map', svg: rbcSvg },
        { type: 'slide', n: 6, caption: 'Metabolic pathways in the RBC: glycolysis with its branches (pentose phosphate pathway, Rapoport–Luebering shunt, methemoglobin reduction).', identify: ['Glycolysis', 'Pentose phosphate pathway', '2,3-BPG shunt', 'MetHb reductase'] },
      ],
    },
    {
      id: 'glycolysis',
      title: 'Glycolysis and pyruvate kinase deficiency',
      nodes: [
        { type: 'slide', n: 7, caption: 'Anaerobic glycolysis: net 2 ATP per glucose by substrate-level phosphorylation; lactate dehydrogenase regenerates NAD⁺ so GAPDH can keep running.', identify: ['Glucose', 'Pyruvate', 'Lactate', 'NADH/NAD⁺ recycling'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why LDH is essential in the RBC',
          items: [
            'GAPDH needs **NAD⁺**. Without mitochondria, the RBC cannot reoxidize NADH through the electron transport chain.',
            '**LDH** converts pyruvate → **lactate**, oxidizing NADH back to NAD⁺. Lactate leaves the cell (to the liver: **Cori cycle**, beyond).',
          ],
        },
        {
          type: 'list',
          items: [
            '**Pyruvate kinase deficiency**: **autosomal recessive**; residual activity 5–25% slows glycolysis → **↓ATP**.',
            'Without ATP, **ion pumps fail** → cells dehydrate, become **rigid** → removed by the **spleen** (extravascular hemolysis).',
            'Effects are **restricted to the RBC** (other cells have mitochondria and other PK isoforms) → mild-to-severe **hereditary non-spherocytic hemolytic anemia**; most patients need no treatment.',
            'Intermediates **upstream** of PK back up, including 1,3-BPG → **↑2,3-BPG** → better O₂ off-loading (patients tolerate anemia well).',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'PK vs G6PD at a glance (beyond lecture)',
          items: [
            '**PK**: AR, **chronic** hemolysis from birth, **echinocytes (burr cells)** on smear, ↑2,3-BPG; splenectomy can help severe cases.',
            '**G6PD**: X-linked, **episodic** hemolysis with oxidant triggers, Heinz bodies/bite cells; protective against **falciparum malaria**.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'ppp',
      title: 'Pentose phosphate pathway and G6PD deficiency',
      nodes: [
        { type: 'slide', n: 9, caption: 'Pentose phosphate pathway in the RBC: G6PD makes NADPH, which keeps glutathione reduced; reduced glutathione destroys oxidizing agents.', identify: ['Glucose-6-phosphate', 'G6PD', 'NADPH', 'Reduced glutathione', 'Oxidized glutathione'] },
        {
          type: 'list',
          items: [
            'NADPH from the PPP is required to **maintain reduced glutathione (GSH)** (glutathione reductase) and to keep **sulfhydryl groups** in Hb and other proteins reduced.',
            'GSH + H₂O₂ → H₂O + GSSG (**glutathione peroxidase**, selenium-dependent, beyond).',
            'The RBC has **no other source of NADPH**: G6PD is the rate-limiting enzyme.',
          ],
        },
        { type: 'slide', n: 10, caption: 'G6PD deficiency: ↓NADPH → ↓reduced glutathione → oxidative damage; triggers and findings (Heinz bodies, bite cells, hemolytic anemia).', identify: ['↓ NADPH', '↓ Reduced glutathione', 'Heinz bodies', 'Bite cells'] },
        {
          type: 'table',
          head: ['G6PD deficiency', 'Details'],
          rows: [
            ['**Inheritance**', '**X-linked recessive** (mostly males)'],
            ['**Mechanism**', '↓NADPH → ↓GSH → oxidants denature Hb → **Heinz bodies**; splenic macrophages bite them out → **bite cells**'],
            ['**Triggers**', '**Sulfa drugs** (TMP-SMX), **dapsone**, **primaquine**, **fava beans**, **infection** (most common), also nitrofurantoin, rasburicase (beyond)'],
            ['**Findings**', 'Episodic hemolytic anemia (intravascular: dark urine), **Heinz bodies**, **bite cells**'],
          ],
        },
      ],
    },
    {
      id: 'methb',
      title: 'Methemoglobin reductase and 2,3-BPG',
      nodes: [
        {
          type: 'list',
          items: [
            'Normal Hb iron is **ferrous (Fe²⁺)**. Oxidation to **ferric (Fe³⁺)** = **methemoglobin**, which **cannot bind O₂** normally (and shifts the remaining hemes left).',
            'RBCs continuously reduce Fe³⁺ back to Fe²⁺ with **methemoglobin reductase**.',
          ],
        },
        { type: 'slide', n: 11, caption: 'Methemoglobin reductase reduces Fe³⁺ back to Fe²⁺; the pathway shown uses NADPH from G6PD.', identify: ['Fe³⁺ (MetHb)', 'Fe²⁺', 'NADPH', 'Methemoglobin reductase'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Two reductase systems (beyond lecture)',
          items: [
            'The **main** physiologic system is **NADH-cytochrome b5 reductase**, fed by **NADH from GAPDH** in glycolysis (~95% of daily metHb reduction).',
            'The **NADPH-methemoglobin reductase** (shown on the slide) is normally minor, but it is the one **methylene blue** uses: methylene blue is reduced by NADPH to leukomethylene blue, which reduces metHb.',
            'So **methylene blue fails (and can cause hemolysis) in G6PD deficiency**: no NADPH. Use **ascorbic acid** or exchange transfusion instead.',
          ],
          beyondLecture: true,
        },
        {
          type: 'table',
          head: ['Clue', 'Methemoglobinemia'],
          rows: [
            ['**Causes**', '**Topical anesthetics (benzocaine, lidocaine)**, **dapsone**, nitrites/nitrates (well water in infants), primaquine; congenital cyt b5 reductase deficiency'],
            ['**SpO₂**', '**~85%** and does **not** improve with O₂ ("saturation gap")'],
            ['**PaO₂**', '**Normal** (dissolved O₂ is fine)'],
            ['**Blood**', '**Chocolate-brown**; cyanosis'],
            ['**Treatment**', '**Methylene blue** (not in G6PD deficiency); vitamin C'],
          ],
        },
        { type: 'slide', n: 13, caption: 'Rapoport–Luebering shunt: ↑2,3-BPG binds deoxyhemoglobin, lowers O₂ affinity and shifts the curve right; increased in anemia, chronic hypoxemia and high altitude.', identify: ['Normal curve', 'Right-shifted curve (↑2,3-BPG)'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'How the shunt works',
          items: [
            '**Bisphosphoglycerate mutase** converts 1,3-BPG → **2,3-BPG**; a phosphatase returns it to 3-PG.',
            'The detour **skips phosphoglycerate kinase**, so it costs the cell **1 ATP** per molecule diverted: the RBC trades ATP for better O₂ delivery.',
            '2,3-BPG binds the central cavity of **deoxy-Hb (T state)** between β chains, stabilizing it → **right shift (↑P50)**. **HbF** binds 2,3-BPG poorly (γ chains) → higher affinity → O₂ moves from mother to fetus (beyond).',
            '**Why ↑2,3-BPG in PK deficiency?** The PK block backs up glycolytic intermediates above it, including 1,3-BPG, so more enters the shunt.',
          ],
        },
      ],
    },
    {
      id: 'labs',
      title: 'CBC, red cell indices and smears',
      nodes: [
        {
          type: 'table',
          head: ['Index', 'Normal (lecture)', 'Meaning'],
          rows: [
            ['**RBC count**', 'Women 4.0–5.2; men 4.5–5.9 × 10⁶/mm³', 'Cells per µL'],
            ['**Hemoglobin**', 'Women **12–16**; men **13.5–17.5** g/dL', 'Hb concentration in whole blood'],
            ['**Hematocrit**', 'Women **36–46%**; men **41–53%**', '% of blood volume that is RBCs'],
            ['**MCV**', '**80–100 fL**', 'Average RBC size: micro-, normo-, macrocytic'],
            ['**MCH**', '26–34 pg/cell', 'Hb per cell = Hb / RBC'],
            ['**MCHC**', '31–37 g/dL', 'Hb concentration in cells: low = **hypochromic**'],
            ['**RDW**', '11.5–14.5%', 'Size variability; ↑ = **anisocytosis**'],
            ['**Reticulocytes**', '**0.5–2.5%**', 'Young RBCs with residual RNA'],
          ],
        },
        { type: 'slide', n: 16, caption: 'A CBC report: for anemias focus on the red cell section (RBC, Hb, Hct, MCV, MCH, MCHC, RDW).', identify: ['Hemoglobin', 'Hematocrit', 'MCV', 'MCHC', 'RDW'] },
        { type: 'slide', n: 19, caption: 'Hypochromia: central pallor wider than 1/3 of the cell, and cells smaller than a lymphocyte nucleus (microcytic). Cause here: iron deficiency.', identify: ['Hypochromic RBCs', 'Enlarged central pallor', 'Lymphocyte for size comparison'] },
        { type: 'slide', n: 20, caption: 'Macrocytosis: some RBCs nearly as large as the neutrophil, which is hypersegmented. Cause here: pernicious anemia (vitamin B12 deficiency).', identify: ['Macrocytes', 'Hypersegmented neutrophil'] },
        { type: 'slide', n: 21, caption: 'Microcytosis with mild hypochromia and target cells: thalassemia.', identify: ['Microcytes', 'Target cells', 'Lymphocyte'] },
        {
          type: 'list',
          items: [
            '**Reticulocytosis** is the normal response to **blood loss or hemolysis**; reticulocytes are larger, so **MCV and RDW may rise**.',
            '**Anemia + low or normal reticulocytes** = the marrow **cannot respond**: missing ingredients (**iron, B12, folate**), **marrow disease**, or **chronic disease**.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why B12/folate deficiency makes big cells',
          items: [
            'DNA synthesis needs **thymidine** (folate) and folate recycling (B12). When DNA synthesis is slow, the **nucleus lags** while cytoplasm (Hb) keeps maturing (**nuclear–cytoplasmic asynchrony**), so precursors go through **fewer divisions** and released cells are **larger**. Neutrophils show **hypersegmented** nuclei.',
          ],
        },
      ],
    },
    {
      id: 'anemias',
      title: 'Classifying anemias; hemolysis; hereditary spherocytosis',
      nodes: [
        { type: 'slide', n: 25, caption: 'Classification of anemias by red cell morphology (size and color), the functional deficit and possible causes.', identify: ['Microcytic, hypochromic', 'Macrocytic, normochromic', 'Normocytic, normochromic'] },
        { type: 'slide', n: 26, caption: 'Decision tree: microcytic (< 80), normocytic (80–100; split by the corrected reticulocyte count into production problems vs hemolysis/blood loss) and macrocytic (> 100; megaloblastic vs non-megaloblastic).', identify: ['Microcytic', 'Normocytic', 'Macrocytic', 'Reticulocyte count branch'] },
        {
          type: 'table',
          head: ['MCV', 'Mechanism', 'Causes'],
          rows: [
            ['**Microcytic, hypochromic** (< 80 fL)', 'Impaired **Hb synthesis**', '**Iron deficiency**, **thalassemia**, lead poisoning, sideroblastic anemia, anemia of chronic disease (late)'],
            ['**Macrocytic** (> 100 fL)', 'Impaired **DNA synthesis** (megaloblastic) or other', '**B12** (pernicious anemia) or **folate** deficiency; non-megaloblastic: alcohol, liver disease, reticulocytosis, drugs'],
            ['**Normocytic, normochromic**', 'Red cell **loss** or **destruction**, or early production failure', '**Acute bleeding**, **sickle cell disease**, **RBC enzyme defects (G6PD, PK)**, **membrane defects (HS)**, chronic disease, CKD, aplastic anemia'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Two classification slips on slide 24',
          items: [
            '**"Metabolic deficiency in making porphyrin (porphyrias)"** is listed as an anemia cause. Most **porphyrias** (e.g., acute intermittent porphyria) are defects late in heme synthesis that do **not** cause anemia. The heme-synthesis anemia is **sideroblastic anemia** (ALA synthase/ALAS2 defect, **B6** deficiency, **lead**, alcohol), with **ringed sideroblasts**.',
            '**Sickle cell disease** is grouped with thalassemia under "low production." Thalassemias are **reduced globin synthesis**; sickle cell is a **structurally abnormal** globin (HbS, Glu→Val) causing **hemolysis** (increased destruction), as slide 25 correctly classifies it.',
          ],
        },
        {
          type: 'list',
          items: [
            '**Hemolytic anemias**: **pallor**, **jaundice**, fatigue, dyspnea, tachycardia; **splenomegaly** and **pigment gallstones** are common.',
            'Treatment: avoid triggers; give **folate** (and other vitamins) to support increased RBC production.',
            'Free Hb is bound by **haptoglobin** and free heme by **hemopexin** for clearance by liver/spleen macrophages. **Low haptoglobin** indicates hemolysis.',
          ],
        },
        {
          type: 'table',
          head: ['Lab', 'Hemolysis', 'Why'],
          rows: [
            ['**Hemoglobin**', '↓', 'Cells destroyed faster than made'],
            ['**LDH**', '↑', 'Released from lysed RBCs'],
            ['**Haptoglobin**', '↓', 'Consumed binding free Hb'],
            ['**Indirect bilirubin**', '↑', 'Heme → biliverdin → unconjugated bilirubin exceeds liver conjugation'],
            ['**Reticulocytes**', '↑', 'Marrow compensates'],
          ],
        },
        { type: 'slide', n: 29, caption: 'Hereditary spherocytosis: defects in the membrane cytoskeleton (ankyrin, spectrin, band 3, protein 4.2) cause loss of membrane, spherical shape, fragility and splenic destruction.', identify: ['Spectrin', 'Ankyrin', 'Band 3', 'Spherocyte'] },
        { type: 'slide', n: 30, caption: 'Hereditary spherocytosis smear: many RBCs lack central pallor (spherocytes); larger purple-tinged cells are reticulocytes from ongoing hemolysis.', identify: ['Spherocytes', 'Polychromatic reticulocytes'] },
        {
          type: 'list',
          items: [
            '**Hereditary spherocytosis**: defect in membrane/cytoskeletal proteins, especially **ankyrin and spectrin** → membrane loss, **spherical** shape, fragility, splenic lysis; marrow compensates by increasing RBC production. ~1.4% of the US population may be silent carriers.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'HS boards points (beyond lecture)',
          items: [
            'Usually **autosomal dominant**; **↑MCHC** (dehydrated, dense cells), splenomegaly, pigment gallstones, **aplastic crisis with parvovirus B19**.',
            'Diagnosis: **EMA binding (flow cytometry)** (preferred) or osmotic fragility. Treatment: folate, **splenectomy** in severe cases (→ Howell-Jolly bodies afterward).',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Why does the mature RBC depend entirely on glycolysis for ATP?',
      choices: [
        { text: 'It has no nucleus', why: 'The nucleus is not where ATP is made.' },
        { text: 'It has no mitochondria (no TCA cycle or oxidative phosphorylation)', why: 'Correct.' },
        { text: 'It lacks hexokinase', why: 'It has hexokinase.' },
        { text: 'It cannot take up glucose', why: 'GLUT1 is abundant.' },
        { text: 'Oxygen inhibits the ETC', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Net 2 ATP/glucose by substrate-level phosphorylation.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'What is the role of lactate dehydrogenase in the RBC?',
      choices: [
        { text: 'Makes ATP', why: 'No.' },
        { text: 'Regenerates NAD⁺ so GAPDH can continue', why: 'Correct.' },
        { text: 'Makes NADPH', why: 'G6PD does.' },
        { text: 'Makes 2,3-BPG', why: 'BPG mutase.' },
        { text: 'Reduces methemoglobin', why: 'Cyt b5 reductase.' },
      ],
      answer: 1,
      explanation: 'No mitochondria to reoxidize NADH.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'G6PD deficiency causes hemolysis mainly because of decreased:',
      choices: [
        { text: 'ATP', why: 'PK deficiency.' },
        { text: 'NADH', why: 'Not the main defect.' },
        { text: 'NADPH and reduced glutathione', why: 'Correct.' },
        { text: '2,3-BPG', why: 'No.' },
        { text: 'Spectrin', why: 'HS.' },
      ],
      answer: 2,
      explanation: 'Oxidants then denature Hb (Heinz bodies).',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which smear findings are typical during a G6PD hemolytic episode?',
      choices: [
        { text: 'Spherocytes', why: 'HS (or immune).' },
        { text: 'Heinz bodies and bite cells', why: 'Correct.' },
        { text: 'Target cells', why: 'Thalassemia, liver disease.' },
        { text: 'Hypersegmented neutrophils', why: 'B12/folate.' },
        { text: 'Sickle cells', why: 'HbS.' },
      ],
      answer: 1,
      explanation: 'Heinz bodies need a supravital stain (crystal violet).',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which statement about pyruvate kinase deficiency is correct?',
      choices: [
        { text: 'X-linked; causes Heinz bodies', why: 'G6PD.' },
        { text: 'Autosomal recessive; ↓ATP; ↑2,3-BPG; non-spherocytic hemolytic anemia', why: 'Correct.' },
        { text: 'Affects all tissues equally', why: 'Restricted to RBCs.' },
        { text: 'Causes ↓2,3-BPG', why: 'It rises.' },
        { text: 'Always requires transfusion', why: 'Most need no treatment.' },
      ],
      answer: 1,
      explanation: 'Upstream intermediates feed the shunt.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The Rapoport–Luebering shunt produces 2,3-BPG at the cost of:',
      choices: [
        { text: 'NADPH', why: 'No.' },
        { text: 'One ATP (bypasses phosphoglycerate kinase)', why: 'Correct.' },
        { text: 'Two NADH', why: 'No.' },
        { text: 'Glutathione', why: 'No.' },
        { text: 'Nothing', why: 'It skips an ATP-generating step.' },
      ],
      answer: 1,
      explanation: 'Trade-off: less ATP, better O₂ delivery.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Increased 2,3-BPG does which of the following?',
      choices: [
        { text: 'Increases Hb O₂ affinity (left shift)', why: 'Opposite.' },
        { text: 'Binds deoxy-Hb, lowers O₂ affinity, shifts the curve right', why: 'Correct.' },
        { text: 'Binds oxy-Hb', why: 'Binds deoxy (T state).' },
        { text: 'Converts Fe²⁺ to Fe³⁺', why: 'No.' },
        { text: 'Decreases with high altitude', why: 'Increases.' },
      ],
      answer: 1,
      explanation: '↑ in anemia, chronic hypoxemia, altitude.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Methemoglobin contains iron in which state?',
      choices: [
        { text: 'Fe²⁺, which binds O₂ normally', why: 'Normal Hb.' },
        { text: 'Fe³⁺, which cannot bind O₂ normally', why: 'Correct.' },
        { text: 'Fe⁰', why: 'No.' },
        { text: 'Fe²⁺ bound to CO', why: 'Carboxyhemoglobin.' },
        { text: 'No iron', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Reduced back by methemoglobin reductase.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'MCV 70 fL with MCHC 29 g/dL describes:',
      choices: [
        { text: 'Normocytic normochromic', why: 'MCV low.' },
        { text: 'Microcytic hypochromic', why: 'Correct.' },
        { text: 'Macrocytic', why: 'MCV low.' },
        { text: 'Spherocytosis', why: 'MCHC would be high.' },
        { text: 'Normal', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Think iron deficiency or thalassemia.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Anemia with a LOW reticulocyte count indicates:',
      choices: [
        { text: 'Hemolysis', why: 'Retics would be high.' },
        { text: 'Acute blood loss with a recovering marrow', why: 'Retics rise within days.' },
        { text: 'The marrow cannot respond (missing iron/B12/folate, marrow disease, chronic disease)', why: 'Correct.' },
        { text: 'Hereditary spherocytosis', why: 'Retics high.' },
        { text: 'Normal physiology', why: 'No.' },
      ],
      answer: 2,
      explanation: 'Normal reticulocytes are 0.5–2.5%.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which lab pattern indicates hemolysis?',
      choices: [
        { text: '↑Haptoglobin, ↓LDH', why: 'Reversed.' },
        { text: '↓Haptoglobin, ↑LDH, ↑indirect bilirubin, ↑reticulocytes', why: 'Correct.' },
        { text: '↑Direct bilirubin only', why: 'Cholestasis.' },
        { text: '↓Reticulocytes', why: 'Production problem.' },
        { text: '↑Ferritin only', why: 'Nonspecific.' },
      ],
      answer: 1,
      explanation: 'Haptoglobin is consumed binding free Hb.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Hereditary spherocytosis is caused by defects in:',
      choices: [
        { text: 'G6PD', why: 'Enzyme.' },
        { text: 'Cytoskeletal proteins such as ankyrin and spectrin', why: 'Correct.' },
        { text: 'β-globin', why: 'Sickle cell/thalassemia.' },
        { text: 'Pyruvate kinase', why: 'Enzyme.' },
        { text: 'Hepcidin', why: 'Iron regulation.' },
      ],
      answer: 1,
      explanation: 'Membrane loss → spheres → splenic destruction.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 24-year-old patient uses a topical anesthetic throat spray and hours later has headache, dyspnea and cyanosis. SpO₂ is 85% and barely improves with O₂; arterial blood is dark brown; PaO₂ is 102 mmHg. Which best explains these findings?',
      choices: [
        { text: 'Decreased alveolar ventilation', why: 'PaO₂ would be low.' },
        { text: 'Oxidation of Hb iron from Fe²⁺ to Fe³⁺', why: 'Correct. Methemoglobinemia (benzocaine).' },
        { text: 'Carbon monoxide binding', why: 'Cherry-red, SpO₂ falsely normal.' },
        { text: 'Impaired diffusion', why: 'PaO₂ would be low.' },
        { text: 'Right-to-left shunt', why: 'PaO₂ would be low.' },
      ],
      answer: 1,
      explanation: 'Lecture case (slide 12). Treat with methylene blue.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 20-year-old man develops fatigue, jaundice and dark urine several days after starting TMP-SMX. Hb ↓, LDH ↑, haptoglobin ↓, indirect bilirubin ↑, reticulocytes ↑; smear shows Heinz bodies and bite cells. Which product is deficient in his RBCs?',
      choices: [
        { text: 'ATP', why: 'PK deficiency.' },
        { text: 'NADH', why: 'Not the defect.' },
        { text: 'NADPH', why: 'Correct. G6PD deficiency.' },
        { text: 'FADH₂', why: 'No mitochondria.' },
        { text: 'Acetyl-CoA', why: 'No mitochondria.' },
      ],
      answer: 2,
      explanation: 'Lecture case (slide 28).',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A G6PD-deficient 30-year-old man develops methemoglobinemia after dapsone. Why is methylene blue inappropriate?',
      choices: [
        { text: 'Methylene blue needs NADPH (from G6PD) to work and can trigger hemolysis', why: 'Correct.' },
        { text: 'It oxidizes Fe²⁺', why: 'Only at very high doses; not the main reason.' },
        { text: 'It is contraindicated in all men', why: 'No.' },
        { text: 'It blocks LDH', why: 'No.' },
        { text: 'It requires ATP', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Use ascorbic acid or exchange transfusion.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A 6-year-old boy of Northern European descent has chronic mild anemia, splenomegaly and intermittent jaundice; his father had a splenectomy. Smear shows small RBCs without central pallor; MCHC is high; reticulocytes 8%. Which protein is most likely defective?',
      choices: [
        { text: 'Spectrin or ankyrin', why: 'Correct. Hereditary spherocytosis.' },
        { text: 'G6PD', why: 'Episodic, Heinz bodies.' },
        { text: 'Pyruvate kinase', why: 'Non-spherocytic.' },
        { text: 'β-globin', why: 'Sickle/thalassemia.' },
        { text: 'Cytochrome b5 reductase', why: 'Methemoglobinemia.' },
      ],
      answer: 0,
      explanation: 'Autosomal dominant; EMA binding test (beyond).',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 9-year-old girl has lifelong hemolytic anemia (Hb 9 g/dL) without spherocytes or Heinz bodies, yet she plays soccer with little fatigue. RBC 2,3-BPG is elevated. Which enzyme is most likely deficient?',
      choices: [
        { text: 'Pyruvate kinase', why: 'Correct. ↑2,3-BPG improves O₂ unloading.' },
        { text: 'G6PD', why: 'Episodic; Heinz bodies.' },
        { text: 'Hexokinase', why: 'Would lower 2,3-BPG.' },
        { text: 'BPG mutase', why: 'Would lower 2,3-BPG.' },
        { text: 'Spectrin', why: 'Spherocytes.' },
      ],
      answer: 0,
      explanation: 'Proximal block (hexokinase) lowers 2,3-BPG; distal block (PK) raises it.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 26-year-old climber spends 3 weeks at 5000 m. Which RBC change improves O₂ delivery to her tissues?',
      choices: [
        { text: '↑2,3-BPG shifting the dissociation curve right', why: 'Correct.' },
        { text: '↓2,3-BPG shifting it left', why: 'Opposite.' },
        { text: '↑Methemoglobin', why: 'Worsens delivery.' },
        { text: '↑HbF', why: 'Not in adults.' },
        { text: '↓EPO', why: 'EPO rises.' },
      ],
      answer: 0,
      explanation: 'Also ↑EPO → ↑RBC mass; acute respiratory alkalosis is compensated renally.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 58-year-old woman has fatigue, glossitis and numbness in her feet with loss of vibration sense. Hb 9 g/dL, MCV 118 fL, reticulocytes 0.4%; smear shows macro-ovalocytes and hypersegmented neutrophils. Which lab pair is most likely abnormal?',
      choices: [
        { text: '↑Methylmalonic acid and ↑homocysteine (B12 deficiency)', why: 'Correct. Neuro signs point to B12.' },
        { text: '↑Homocysteine, normal MMA', why: 'Folate deficiency, no neuro signs.' },
        { text: '↓Haptoglobin and ↑LDH only', why: 'Hemolysis; retics would be high.' },
        { text: 'Low ferritin', why: 'Microcytic.' },
        { text: '↑2,3-BPG only', why: 'Nonspecific.' },
      ],
      answer: 0,
      explanation: 'Pernicious anemia (lecture smear, slide 20).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A 3-month-old in a rural area fed formula made with well water becomes cyanotic (SpO₂ 86%, unchanged with O₂; PaO₂ normal). Which mechanism and first-line treatment?',
      choices: [
        { text: 'Nitrates oxidize Hb to methemoglobin; methylene blue', why: 'Correct.' },
        { text: 'CO poisoning; hyperbaric O₂', why: 'No source; CO gives normal SpO₂ readings.' },
        { text: 'Cyanotic heart disease; prostaglandin E1', why: 'PaO₂ would be low.' },
        { text: 'G6PD deficiency; folate', why: 'Not the presentation.' },
        { text: 'Pneumonia; antibiotics', why: 'PaO₂ normal.' },
      ],
      answer: 0,
      explanation: 'Infants have low cyt b5 reductase activity and are vulnerable.',
      omm: false,
      beyondLecture: true,
    },
  ],
};
