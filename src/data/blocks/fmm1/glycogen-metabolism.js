// Source: FMM1/Biochemistry.zip › Glycogen Metabolism DSR (Wednesday, 8-12 9AM).pptx — Amanda Parker (18 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const cycleSvg = `
<svg viewBox="0 0 680 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Glycogen synthesis and degradation: glucose to glucose-6-phosphate to glucose-1-phosphate to UDP-glucose to glycogen, and glycogen back to glucose-1-phosphate by phosphorylase and debranching enzyme; liver glucose-6-phosphatase releases glucose, muscle sends glucose-6-phosphate into glycolysis">
<style>
.gc-t{fill:var(--ink);font-size:13px;font-weight:700}
.gc-s{fill:var(--muted);font-size:11px}
.gc-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.gc-m{fill:var(--ink);font-size:12px}
.gc-e{fill:var(--c6);font-size:11px;font-weight:700}
.gc-d{fill:var(--c1);font-size:11px;font-weight:700}
</style>
<defs><marker id="gc-a" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 Z" fill="var(--ink)"/></marker></defs>
<text class="gc-t" x="340" y="18" text-anchor="middle">Glycogen: build on the right, break down on the left (cytosol)</text>
<rect x="250" y="34" width="180" height="40" rx="10" fill="var(--fill1)" stroke="var(--line)"/>
<text class="gc-b" x="340" y="52" text-anchor="middle">GLYCOGEN</text>
<text class="gc-s" x="340" y="67" text-anchor="middle">α(1→4) chains, α(1→6) branches</text>
<text class="gc-m" x="340" y="364" text-anchor="middle">Glucose (blood)</text>
<line x1="340" y1="352" x2="340" y2="318" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#gc-a)"/>
<text class="gc-s" x="348" y="340">hexokinase / glucokinase (ATP)</text>
<text class="gc-m" x="340" y="310" text-anchor="middle">Glucose-6-P</text>
<line x1="350" y1="296" x2="350" y2="256" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#gc-a)"/>
<line x1="330" y1="256" x2="330" y2="296" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#gc-a)"/>
<text class="gc-s" x="358" y="280">phosphoglucomutase (reversible)</text>
<text class="gc-m" x="340" y="248" text-anchor="middle">Glucose-1-P</text>
<path d="M380,244 C430,236 470,214 480,196" fill="none" stroke="var(--c6)" stroke-width="2" marker-end="url(#gc-a)"/>
<text class="gc-e" x="452" y="250">UDP-glucose pyrophosphorylase</text>
<text class="gc-s" x="452" y="264">+ UTP → PPi (hydrolyzed: drives it)</text>
<text class="gc-m" x="490" y="186" text-anchor="middle">UDP-glucose</text>
<path d="M490,172 C490,130 470,90 434,62" fill="none" stroke="var(--c6)" stroke-width="2" marker-end="url(#gc-a)"/>
<text class="gc-e" x="498" y="120">glycogen synthase (α1→4)</text>
<text class="gc-s" x="498" y="133">rate-limiting; needs a primer</text>
<text class="gc-e" x="498" y="150">branching enzyme</text>
<text class="gc-s" x="498" y="163">4:6 transferase → α(1→6)</text>
<text class="gc-s" x="498" y="94">glycogenin primes a new particle</text>
<path d="M246,62 C200,90 190,150 286,236" fill="none" stroke="var(--c1)" stroke-width="2" marker-end="url(#gc-a)"/>
<text class="gc-d" x="20" y="96">glycogen phosphorylase</text>
<text class="gc-s" x="20" y="109">rate-limiting; uses Pi, not ATP;</text>
<text class="gc-s" x="20" y="122">cofactor PLP (vitamin B6)</text>
<text class="gc-s" x="20" y="135">stops 4 residues from a branch</text>
<text class="gc-d" x="20" y="162">debranching enzyme</text>
<text class="gc-s" x="20" y="175">1) 4-α-glucanotransferase moves 3</text>
<text class="gc-s" x="20" y="188">2) α(1→6) glucosidase → FREE glucose</text>
<path d="M296,306 C230,300 170,304 122,310" fill="none" stroke="var(--c1)" stroke-width="2" marker-end="url(#gc-a)"/>
<rect x="20" y="286" width="98" height="52" rx="8" fill="var(--fill2)" stroke="var(--c1)"/>
<text class="gc-b" x="69" y="304" text-anchor="middle">LIVER</text>
<text class="gc-s" x="69" y="318" text-anchor="middle">G6Pase (ER)</text>
<text class="gc-s" x="69" y="331" text-anchor="middle">→ blood glucose</text>
<rect x="520" y="286" width="140" height="52" rx="8" fill="var(--fill3)" stroke="var(--c4)"/>
<text class="gc-b" x="590" y="304" text-anchor="middle">MUSCLE</text>
<text class="gc-s" x="590" y="318" text-anchor="middle">no G6Pase → G6P stays</text>
<text class="gc-s" x="590" y="331" text-anchor="middle">→ glycolysis → ATP</text>
<line x1="392" y1="306" x2="516" y2="310" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#gc-a)"/>
<text class="gc-s" x="340" y="390" text-anchor="middle">Lysosome (separate, minor route): acid α-1,4-glucosidase (acid maltase) digests glycogen → Pompe disease if absent</text>
</svg>`

const regSvg = `
<svg viewBox="0 0 680 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hormonal control of glycogen: glucagon and epinephrine raise cAMP, PKA activates phosphorylase kinase, which phosphorylates and activates glycogen phosphorylase; PKA phosphorylates and inactivates glycogen synthase; insulin activates protein phosphatase 1 which reverses both; calcium-calmodulin also activates phosphorylase kinase">
<style>
.hr-t{fill:var(--ink);font-size:13px;font-weight:700}
.hr-s{fill:var(--muted);font-size:11px}
.hr-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.hr-m{fill:var(--ink);font-size:12px}
.hr-box{stroke:var(--line);stroke-width:1.2}
</style>
<defs><marker id="hr-a" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 Z" fill="var(--ink)"/></marker></defs>
<text class="hr-t" x="340" y="18" text-anchor="middle">Phosphorylated = phosphorylase ON, synthase OFF</text>
<rect class="hr-box" x="20" y="34" width="190" height="52" rx="8" fill="var(--fill2)"/>
<text class="hr-b" x="115" y="54" text-anchor="middle">Glucagon (liver only)</text>
<text class="hr-b" x="115" y="70" text-anchor="middle">Epinephrine (β; liver + muscle)</text>
<line x1="115" y1="86" x2="115" y2="112" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#hr-a)"/>
<text class="hr-m" x="115" y="128" text-anchor="middle">Gs → adenylyl cyclase → cAMP</text>
<line x1="115" y1="136" x2="115" y2="160" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#hr-a)"/>
<rect class="hr-box" x="60" y="164" width="110" height="28" rx="8" fill="var(--fill1)"/>
<text class="hr-b" x="115" y="183" text-anchor="middle">PKA</text>
<line x1="170" y1="178" x2="256" y2="178" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#hr-a)"/>
<text class="hr-s" x="212" y="170" text-anchor="middle">+P</text>
<rect class="hr-box" x="260" y="164" width="160" height="28" rx="8" fill="var(--fill1)"/>
<text class="hr-b" x="340" y="183" text-anchor="middle">Phosphorylase kinase</text>
<rect class="hr-box" x="470" y="34" width="190" height="52" rx="8" fill="var(--fill4)"/>
<text class="hr-b" x="565" y="54" text-anchor="middle">Ca²⁺–calmodulin</text>
<text class="hr-s" x="565" y="70" text-anchor="middle">muscle contraction; liver α1 (IP3)</text>
<path d="M520,86 C500,130 450,160 424,172" fill="none" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#hr-a)"/>
<text class="hr-s" x="488" y="140">activates without PKA</text>
<line x1="340" y1="192" x2="340" y2="228" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#hr-a)"/>
<text class="hr-s" x="348" y="214">+P</text>
<rect class="hr-box" x="230" y="232" width="220" height="44" rx="8" fill="var(--fill2)"/>
<text class="hr-b" x="340" y="250" text-anchor="middle">Glycogen phosphorylase b → a</text>
<text class="hr-s" x="340" y="266" text-anchor="middle">phosphorylated = ACTIVE → glycogenolysis</text>
<path d="M115,192 C115,260 110,280 110,292" fill="none" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#hr-a)"/>
<text class="hr-s" x="122" y="250">+P</text>
<rect class="hr-box" x="20" y="296" width="190" height="44" rx="8" fill="var(--fill3)"/>
<text class="hr-b" x="115" y="314" text-anchor="middle">Glycogen synthase</text>
<text class="hr-s" x="115" y="330" text-anchor="middle">phosphorylated = INACTIVE</text>
<rect class="hr-box" x="470" y="230" width="190" height="110" rx="8" fill="var(--fill5)"/>
<text class="hr-b" x="565" y="250" text-anchor="middle">Insulin (RTK)</text>
<text class="hr-s" x="565" y="268" text-anchor="middle">→ protein phosphatase 1</text>
<text class="hr-s" x="565" y="284" text-anchor="middle">removes the phosphates:</text>
<text class="hr-s" x="565" y="300" text-anchor="middle">synthase ON, phosphorylase OFF</text>
<text class="hr-s" x="565" y="316" text-anchor="middle">(also ↓ cAMP via</text>
<text class="hr-s" x="565" y="330" text-anchor="middle">phosphodiesterase)</text>
<text class="hr-s" x="340" y="304" text-anchor="middle">Allosteric overrides:</text>
<text class="hr-s" x="340" y="318" text-anchor="middle">G6P: + synthase, − phosphorylase</text>
<text class="hr-s" x="340" y="332" text-anchor="middle">liver: glucose − phosphorylase</text>
<text class="hr-s" x="340" y="346" text-anchor="middle">muscle: AMP + phosphorylase; ATP −</text>
</svg>`

export default {
  summary: [
    '**Glycogen** is branched glucose stored in the **cytosol** of **liver** and **muscle**: **α(1→4)** chains with **α(1→6)** branches every ~8–12 residues. Branching makes many **non-reducing ends**, which is where both synthesis and breakdown act, so glucose can be stored or mobilized fast.',
    'Purpose depends on the tissue. **Liver** glycogen maintains **blood glucose** (liver has **glucose-6-phosphatase**). **Muscle** glycogen fuels **muscle\'s own ATP** (no G6Pase, so its glucose cannot leave).',
    '**Glycogenolysis:** **glycogen phosphorylase** (rate-limiting; **phosphorolysis** with **Pi**, cofactor **PLP/B6**) releases **glucose-1-P** until 4 residues from a branch (limit dextrin). **Debranching enzyme** moves 3 residues (**4-α-glucanotransferase**) and frees the last as **free glucose** (**α(1→6) glucosidase**).',
    '**Glycogenesis:** G6P → G1P → **UDP-glucose** (UDP-glucose pyrophosphorylase, UTP). **Glycogenin** primes; **glycogen synthase** (rate-limiting) adds α(1→4); **branching enzyme** (4:6 transferase) makes α(1→6).',
    '**Regulation:** glucagon/epinephrine → cAMP → PKA → **phosphorylation**: **phosphorylase ON, synthase OFF**. Insulin → **PP1** dephosphorylates: synthase ON, phosphorylase OFF. Allosteric: **G6P** + synthase / − phosphorylase; **liver glucose** − phosphorylase; **muscle AMP and Ca²⁺** + phosphorylase.',
  ],
  sections: [
    {
      id: 'structure',
      title: 'Structure and purpose',
      nodes: [
        {
          type: 'p',
          text: 'Why store glucose as a polymer? Free glucose is osmotically active: storing the same amount as free sugar would draw water into the cell and swell it. One **glycogen** particle holds tens of thousands of glucose units but counts as one particle osmotically. **Branching** adds two more advantages: it makes glycogen **more soluble**, and it creates many **non-reducing ends**, the only places enzymes add or remove glucose. More ends = faster mobilization.',
        },
        {
          type: 'list',
          items: [
            '**α-D-glucose** units joined by **α(1→4) glycosidic bonds**; **α(1→6) branches**.',
            'Lives in the **cytosol** as granules (plus a small fraction degraded in **lysosomes**).',
            '**Liver** (~100 g): exports glucose to the **blood**, especially between meals and in early fasting (<24 h).',
            '**Muscle** (~400 g total, but low per gram): supplies **glucose for its own ATP**; lacks **glucose-6-phosphatase**, so it cannot release free glucose.',
          ],
        },
        { type: 'slide', n: 4, caption: 'Glycogen structure: α(1→4) chains and an α(1→6) branch point.', identify: ['α(1→4) glycosidic bond (chain)', 'α(1→6) bond (branch)', 'Non-reducing ends', 'Glycogenin core'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Liver vs muscle is the whole game',
          text: 'Whenever a question asks what happens in a glycogen disorder, first ask **which tissue** lacks the enzyme. **Liver** defects → **fasting hypoglycemia + hepatomegaly** (cannot export glucose). **Muscle** defects → **exercise intolerance, cramps, myoglobinuria** with **normal blood glucose**.',
        },
      ],
    },
    {
      id: 'glycogenolysis',
      title: 'Glycogenolysis (breakdown)',
      nodes: [
        { type: 'svg', title: 'Synthesis and breakdown at a glance', svg: cycleSvg },
        {
          type: 'p',
          text: '**Glycogen phosphorylase** removes one glucose at a time from a **non-reducing end**, cleaving the α(1→4) bond with **inorganic phosphate (Pi)** instead of water. This is **phosphorolysis**, and the product is **glucose-1-phosphate**.',
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why phosphorolysis instead of hydrolysis?',
          text: 'Using Pi captures the bond energy as a **sugar phosphate** without spending ATP. Two payoffs:',
          items: [
            '**The phosphate keeps the sugar in the cell.** Glucose-1-P is charged and cannot leave on a GLUT.',
            '**It saves an ATP.** G1P → G6P by **phosphoglucomutase** skips the hexokinase step, so glucose from glycogen nets **3 ATP** in anaerobic glycolysis instead of 2 from free glucose. The lecture asks exactly this.',
          ],
        },
        {
          type: 'list',
          items: [
            'Phosphorylase works until a branch is **4 residues** from the branch point. That stub is a **limit dextrin**.',
            'It needs **pyridoxal phosphate (PLP, vitamin B6)**. The lecture says PLP "stabilizes" the enzyme. More precisely, PLP\'s phosphate group is **catalytic**: it acts as the acid–base catalyst for phosphorolysis.',
            {
              text: '**Debranching enzyme** is one protein with **two activities**, used in order:',
              sub: [
                '**4-α-glucanotransferase**: moves a block of **3 glucoses** from the branch onto the end of a neighboring chain (α1→4).',
                '**α(1→6) glucosidase**: hydrolyzes the last residue at the branch point → **free glucose** (not G1P). About 1 in 10 glucoses leave glycogen as free glucose.',
              ],
            },
            'The now-linear chain goes back to phosphorylase.',
          ],
        },
        { type: 'slide', n: 7, caption: 'Debranching: transferase then α(1→6) glucosidase.', identify: ['Limit dextrin (4 residues on a branch)', 'Transferase moves 3 residues', 'α(1→6) glucosidase releases free glucose', 'Unbranched chain returns to phosphorylase'] },
        {
          type: 'table',
          title: 'Fate of glucose-1-P by tissue',
          head: ['Step', 'Liver', 'Muscle'],
          rows: [
            ['G1P → G6P', 'Phosphoglucomutase', 'Phosphoglucomutase'],
            ['G6P → ?', '**Glucose-6-phosphatase** (ER lumen) → **free glucose → blood**', '**No G6Pase** → glycolysis → **ATP** (and lactate in hard exercise)'],
            ['Goal', '**Blood glucose homeostasis**', '**Fuel for contraction**'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Connection to the Cori cycle',
          text: 'Muscle can\'t export glucose from its glycogen, but it can export **lactate**. Lactate travels to the liver and becomes glucose by **gluconeogenesis**, which then reaches the blood (liver G6Pase is the final step). So muscle glycogen reaches other tissues only indirectly, through the liver.',
        },
        {
          type: 'p',
          text: '**Lysosomal glycogenolysis:** a small fraction of glycogen is taken into lysosomes and degraded by **acid α-1,4-glucosidase (acid maltase)**. This route is not needed for blood glucose, so its loss (**Pompe disease, GSD II**) causes **lysosomal glycogen buildup** (heart, muscle) **without hypoglycemia**.',
        },
      ],
    },
    {
      id: 'glycogenesis',
      title: 'Glycogenesis (synthesis)',
      nodes: [
        {
          type: 'p',
          text: 'Building a polymer is uphill, so the incoming glucose must be **activated**. **UDP-glucose pyrophosphorylase** joins **glucose-1-P + UTP → UDP-glucose + PPi**. **Pyrophosphatase** then hydrolyzes PPi → 2 Pi, which makes the reaction effectively **irreversible**. UDP-glucose is the activated donor.',
        },
        {
          type: 'list',
          items: [
            '**Glycogenin:** a protein that **primes** a new particle. It glucosylates its own **tyrosine** –OH and adds the first ~8 glucoses from UDP-glucose.',
            '**Glycogen synthase:** the **rate-limiting** enzyme. Adds glucose from UDP-glucose in **α(1→4)** linkage to a non-reducing end. It **cannot start a chain**; it needs a primer (glycogenin or existing glycogen).',
            '**Branching enzyme (4:6 transferase, amylo-α(1→4)→α(1→6) transglucosidase):** when a chain reaches ~11 residues, it cuts off a block of **6–8** and reattaches it with an **α(1→6)** bond, at least 4 residues from the last branch.',
            'Cost: about **1 UTP (≈1 ATP)** per glucose added, plus the ATP of hexokinase/glucokinase for incoming free glucose.',
          ],
        },
        { type: 'slide', n: 13, caption: 'Glycogenesis: UDP-glucose, glycogenin primer, synthase and branching enzyme.', identify: ['UDP-glucose pyrophosphorylase', 'PPi → 2 Pi (pyrophosphatase)', 'Glycogenin (tyrosine OH)', 'Glycogen synthase: α(1→4)', 'Branching enzyme (4:6 transferase): α(1→6)', 'Non-reducing ends'] },
        {
          type: 'table',
          title: 'Synthesis vs breakdown',
          head: ['', 'Glycogenesis', 'Glycogenolysis'],
          rows: [
            ['Rate-limiting enzyme', '**Glycogen synthase**', '**Glycogen phosphorylase**'],
            ['Glucose donor / product', '**UDP-glucose** in', '**Glucose-1-P** out (+ ~10% free glucose from debranching)'],
            ['Bond made / broken', 'α(1→4) by synthase; α(1→6) by **branching enzyme**', 'α(1→4) by phosphorylase; α(1→6) by **debranching enzyme**'],
            ['Cofactor', 'UTP', '**Pi** + **PLP (B6)**'],
            ['Phosphorylated form', '**Inactive**', '**Active** (phosphorylase a)'],
            ['Hormone', '**Insulin**', '**Glucagon** (liver), **epinephrine** (liver + muscle)'],
          ],
        },
        { type: 'slide', n: 14, caption: 'Overview: synthesis (S1–S3) and degradation (D1–D2) steps.', identify: ['S1 hexokinase/glucokinase', 'S2 UDP-glucose pyrophosphorylase', 'S3 glycogen synthase + branching', 'D1 phosphorylase + debrancher', 'D2 glucose-6-phosphatase (liver only)'] },
      ],
    },
    {
      id: 'regulation',
      title: 'Hormonal and allosteric regulation',
      nodes: [
        {
          type: 'p',
          text: 'The two rate-limiting enzymes are controlled **reciprocally by the same switch: phosphorylation**. A single kinase cascade turns breakdown **on** and synthesis **off** at the same time, so the cell never runs both and wastes UTP in a futile cycle.',
        },
        { type: 'svg', title: 'The phosphorylation switch', svg: regSvg },
        {
          type: 'table',
          title: 'Hormonal control',
          head: ['Signal', 'Receptor / messenger', 'Phosphorylase', 'Synthase', 'Net'],
          rows: [
            ['**Glucagon** (fasting; liver only, muscle has no glucagon receptors)', 'GPCR **Gs → cAMP → PKA**', 'Phosphorylated → **active**', 'Phosphorylated → **inactive**', 'Glycogenolysis'],
            ['**Epinephrine** (stress, exercise)', '**β:** Gs → cAMP → PKA (liver, muscle). **α1:** Gq → PLC → IP3 → **Ca²⁺** (liver)', '**Active**', '**Inactive**', 'Glycogenolysis'],
            ['**Insulin** (fed)', '**Tyrosine kinase** receptor → activates **protein phosphatase 1**; ↓ cAMP (phosphodiesterase)', 'Dephosphorylated → **inactive**', 'Dephosphorylated → **active**', 'Glycogenesis'],
            ['**Ca²⁺–calmodulin** (muscle contraction; liver α1)', 'Binds the δ subunit (calmodulin) of **phosphorylase kinase**', '**Active**', '**Inactive**', 'Glycogenolysis'],
          ],
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Phosphate = "fasting"',
          text: 'In the liver, the fasting hormones phosphorylate. **Phosphorylated = phosphorylase active, synthase inactive**, and in glycolysis **pyruvate kinase inactive** and **PFK-2 inactive** too. Insulin removes the phosphates. If you remember that **glycogen synthase and pyruvate kinase are the "fed" enzymes that phosphorylation turns off**, the rest follows.',
        },
        {
          type: 'table',
          title: 'Allosteric regulation (overrides local conditions)',
          head: ['Effector', 'Where', 'Effect', 'Why it makes sense'],
          rows: [
            ['**Glucose-6-P**', 'Liver + muscle', '**+ synthase, − phosphorylase**', 'Plenty of G6P = plenty of fuel: store it.'],
            ['**Glucose**', '**Liver**', '**− phosphorylase**', 'Blood glucose is high after a meal; no need to release more.'],
            ['**ATP**', 'Liver + muscle', '**− phosphorylase**', 'Energy is already high.'],
            ['**AMP**', '**Muscle**', '**+ phosphorylase** (even the unphosphorylated b form)', 'Contracting muscle burns ATP → AMP rises → fuel now, without waiting for hormones.'],
            ['**Ca²⁺**', '**Muscle**', '**+ phosphorylase kinase**', 'Couples the nerve impulse (SR Ca²⁺ release) directly to fuel release.'],
          ],
        },
        { type: 'slide', n: 17, caption: 'Allosteric regulation: liver vs muscle.', identify: ['G6P inhibits phosphorylase, activates synthase', 'ATP inhibits phosphorylase', 'Liver: glucose inhibits phosphorylase', 'Muscle: AMP activates phosphorylase'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Liver vs muscle scenarios (the lecture\'s practice prompt)',
          items: [
            '**Liver glycogenolysis ↑:** overnight fast or hypoglycemia → **glucagon ↑, insulin ↓** → cAMP → PKA → phosphorylase a → glucose released through **G6Pase**. Liver glycolysis goes **down** at the same time (PKA lowers F2,6BP and inactivates liver pyruvate kinase).',
            '**Muscle glycogenolysis and glycolysis ↑ together:** sprinting → **epinephrine (β2, cAMP)**, **Ca²⁺** from the SR and **AMP** all activate phosphorylase; G6P goes straight into glycolysis. Muscle has **no glucagon receptors**, and its pyruvate kinase isoform is **not** inhibited by PKA.',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Thought questions from the lecture',
          items: [
            '**Glycogen synthase deficiency (GSD 0):** cannot store glucose → **fasting hypoglycemia with ketosis** (nothing to release overnight) but **postprandial hyperglycemia and lactate** (fed glucose spills into glycolysis). No hepatomegaly, because there is *less* glycogen.',
            '**Muscle vs liver phosphorylase deficiency:** muscle (**McArdle, V**) → exercise cramps, myoglobinuria, **no hypoglycemia**. Liver (**Hers, VI**) → **hepatomegaly and mild fasting hypoglycemia**, no muscle symptoms. They are separate genes (isozymes).',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which bond does glycogen phosphorylase cleave, and what is its product?',
      choices: [
        { text: 'α(1→6) bonds; free glucose', why: 'That is the α(1→6) glucosidase activity of debranching enzyme, not phosphorylase.' },
        { text: 'α(1→4) bonds; glucose-1-phosphate', why: 'Correct. Phosphorolysis with Pi at a non-reducing end yields G1P.' },
        { text: 'α(1→4) bonds; glucose-6-phosphate', why: 'The phosphate lands on C1; phosphoglucomutase converts G1P to G6P afterward.' },
        { text: 'α(1→4) bonds; free glucose', why: 'Phosphorylase uses Pi, not water, so the product is phosphorylated.' },
        { text: 'β(1→4) bonds; UDP-glucose', why: 'Glycogen has no β linkages (cellulose does), and UDP-glucose is the synthesis donor.' },
      ],
      answer: 1,
      explanation: '**Glycogen phosphorylase** performs **phosphorolysis** of **α(1→4)** bonds at non-reducing ends, releasing **glucose-1-P**, until it is 4 residues from a branch.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Glucose released from glycogen yields more net ATP in anaerobic glycolysis than free glucose taken up from blood. Why?',
      choices: [
        { text: 'G1P enters glycolysis below PFK-1', why: 'G1P becomes G6P, which still passes through PFK-1.' },
        { text: 'Phosphorolysis yields a phosphorylated sugar without spending ATP at the hexokinase step', why: 'Correct. G1P → G6P by phosphoglucomutase skips hexokinase, so the net is 3 ATP instead of 2.' },
        { text: 'Debranching produces NADH', why: 'Debranching is hydrolysis/transfer; no redox occurs.' },
        { text: 'Glycogen-derived glucose bypasses pyruvate kinase', why: 'All glucose passes through pyruvate kinase in glycolysis.' },
        { text: 'UDP-glucose is converted back to UTP', why: 'UDP-glucose is the synthesis intermediate, not a breakdown product.' },
      ],
      answer: 1,
      explanation: 'Phosphorolysis traps the bond energy as **glucose-1-P**. Converting it to G6P is free (phosphoglucomutase), so the **hexokinase ATP is saved**: **3 net ATP** vs 2 for free glucose.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which cofactor is required by glycogen phosphorylase?',
      choices: [
        { text: 'Thiamine pyrophosphate (B1)', why: 'TPP is for transketolase and the α-keto acid dehydrogenases.' },
        { text: 'Biotin (B7)', why: 'Biotin is for carboxylases (pyruvate carboxylase, acetyl-CoA carboxylase).' },
        { text: 'Pyridoxal phosphate (B6)', why: 'Correct. PLP\'s phosphate participates in catalysis of phosphorolysis.' },
        { text: 'FAD (B2)', why: 'FAD is a redox cofactor; phosphorylase does no redox chemistry.' },
        { text: 'Tetrahydrofolate (B9)', why: 'THF carries one-carbon units for nucleotide and amino acid synthesis.' },
      ],
      answer: 2,
      explanation: 'Glycogen phosphorylase uses **PLP (vitamin B6)**. Most of the body\'s B6 is bound to muscle phosphorylase.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'When phosphorylase stops 4 residues from a branch point, which sequence completes debranching?',
      choices: [
        { text: 'α(1→6) glucosidase releases 4 glucoses as G1P, then transferase acts', why: 'Order and products are wrong: transferase acts first, and the glucosidase releases one free glucose.' },
        { text: 'Branching enzyme removes the branch', why: 'Branching enzyme makes α(1→6) bonds during synthesis.' },
        { text: '4-α-glucanotransferase moves 3 residues to another chain, then α(1→6) glucosidase releases one free glucose', why: 'Correct. The two activities of one debranching enzyme.' },
        { text: 'Acid maltase removes the limit dextrin in the cytosol', why: 'Acid maltase is lysosomal.' },
        { text: 'Glycogen synthase reverses to remove the branch', why: 'Synthase adds α(1→4) bonds and does not run backward.' },
      ],
      answer: 2,
      explanation: 'Debranching enzyme: **transferase** shifts 3 of the 4 residues onto a neighboring chain; **α(1→6) glucosidase** hydrolyzes the last one → **free glucose**. Phosphorylase then continues.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Why can\'t muscle glycogen directly raise blood glucose?',
      choices: [
        { text: 'Muscle lacks glycogen phosphorylase', why: 'Muscle has its own phosphorylase isozyme (McArdle disease is its absence).' },
        { text: 'Muscle lacks glucose-6-phosphatase', why: 'Correct. G6P cannot be dephosphorylated, so it stays in the cell and enters glycolysis.' },
        { text: 'Muscle lacks debranching enzyme', why: 'Muscle has debranching enzyme (GSD IIIa affects muscle).' },
        { text: 'Muscle glycogen is in lysosomes', why: 'Muscle glycogen is cytosolic like liver glycogen.' },
        { text: 'Muscle has no GLUT transporters', why: 'Muscle has GLUT4 (and GLUT1); export is limited by phosphate, not transporters.' },
      ],
      answer: 1,
      explanation: 'Only **liver, kidney and intestine** express **glucose-6-phosphatase**. Muscle keeps its glucose for its own ATP.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'What is the activated glucose donor for glycogen synthase?',
      choices: [
        { text: 'Glucose-6-phosphate', why: 'G6P is converted to G1P first, then activated.' },
        { text: 'Glucose-1-phosphate', why: 'G1P must react with UTP before it can be added.' },
        { text: 'UDP-glucose', why: 'Correct. Made by UDP-glucose pyrophosphorylase from G1P + UTP.' },
        { text: 'CDP-glucose', why: 'CDP carriers are used in phospholipid synthesis, not glycogen.' },
        { text: 'ADP-glucose', why: 'ADP-glucose is the donor for starch in plants and glycogen in bacteria, not in humans.' },
      ],
      answer: 2,
      explanation: 'G1P + **UTP** → **UDP-glucose** + PPi (pyrophosphatase hydrolysis drives it). **Glycogen synthase** transfers glucose from UDP-glucose.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'A new glycogen particle can be started even though glycogen synthase cannot begin a chain. What starts it?',
      choices: [
        { text: 'Branching enzyme', why: 'Branching enzyme needs an existing chain of ~11 residues.' },
        { text: 'Glycogenin', why: 'Correct. It glucosylates its own tyrosine and adds the first ~8 glucoses.' },
        { text: 'Phosphoglucomutase', why: 'This interconverts G6P and G1P.' },
        { text: 'Hexokinase', why: 'Hexokinase phosphorylates free glucose.' },
        { text: 'Debranching enzyme', why: 'Debranching enzyme acts in breakdown.' },
      ],
      answer: 1,
      explanation: '**Glycogenin** is both the primer protein and the enzyme that builds the initial short chain on its **tyrosine** residue; glycogen synthase then extends it.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Glucagon binding its receptor on hepatocytes has which effect on glycogen enzymes?',
      choices: [
        { text: 'Dephosphorylates and activates glycogen synthase', why: 'That is insulin, through protein phosphatase 1.' },
        { text: 'Phosphorylates and activates glycogen phosphorylase; phosphorylates and inactivates glycogen synthase', why: 'Correct. cAMP → PKA → phosphorylase kinase → phosphorylase a; PKA also phosphorylates synthase.' },
        { text: 'Phosphorylates and inactivates glycogen phosphorylase', why: 'Phosphorylation activates phosphorylase.' },
        { text: 'Raises IP3 and inhibits phosphorylase kinase', why: 'Glucagon acts through Gs/cAMP, and Ca²⁺ would activate, not inhibit, phosphorylase kinase.' },
        { text: 'Has no effect; glucagon acts only on muscle', why: 'Glucagon receptors are on liver, not muscle.' },
      ],
      answer: 1,
      explanation: 'Glucagon → **Gs → cAMP → PKA** → phosphorylase kinase → **phosphorylase a (active)**; PKA also phosphorylates **glycogen synthase (inactive)**. One cascade flips both.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which allosteric effector activates glycogen phosphorylase in skeletal muscle but has no such role in liver?',
      choices: [
        { text: 'Glucose', why: 'Glucose inhibits liver phosphorylase.' },
        { text: 'Glucose-6-phosphate', why: 'G6P inhibits phosphorylase in both tissues.' },
        { text: 'ATP', why: 'ATP inhibits phosphorylase.' },
        { text: 'AMP', why: 'Correct. Rising AMP in working muscle activates even unphosphorylated phosphorylase b.' },
        { text: 'Insulin', why: 'Insulin is a hormone acting through a receptor, not an allosteric effector, and it inhibits glycogenolysis.' },
      ],
      answer: 3,
      explanation: 'Muscle phosphorylase responds to **AMP** (energy demand) and **Ca²⁺** (contraction) so fuel release tracks work, independent of hormones.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'How does insulin promote glycogen synthesis?',
      choices: [
        { text: 'Activates adenylyl cyclase', why: 'That raises cAMP and promotes breakdown.' },
        { text: 'Activates protein phosphatase 1, dephosphorylating glycogen synthase (active) and phosphorylase (inactive)', why: 'Correct.' },
        { text: 'Phosphorylates glycogen synthase', why: 'Phosphorylation inactivates synthase.' },
        { text: 'Raises cytosolic Ca²⁺', why: 'Ca²⁺ activates phosphorylase kinase and breakdown.' },
        { text: 'Directly binds and activates branching enzyme', why: 'Insulin acts through its tyrosine kinase receptor; branching enzyme is not the regulated step.' },
      ],
      answer: 1,
      explanation: 'Insulin receptor (**tyrosine kinase**) signaling activates **PP1** and lowers cAMP. Dephosphorylation turns synthase **on** and phosphorylase **off**.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Glycogen in lysosomes is degraded by which enzyme?',
      choices: [
        { text: 'Glycogen phosphorylase', why: 'Phosphorylase is cytosolic.' },
        { text: 'Debranching enzyme', why: 'Cytosolic.' },
        { text: 'Acid α-1,4-glucosidase (acid maltase)', why: 'Correct. Its deficiency is Pompe disease (GSD II).' },
        { text: 'Glucose-6-phosphatase', why: 'An ER enzyme that dephosphorylates G6P.' },
        { text: 'α-amylase', why: 'Salivary/pancreatic enzyme for dietary starch in the gut lumen.' },
      ],
      answer: 2,
      explanation: '**Acid maltase** (lysosomal α-1,4-glucosidase). Its loss → **Pompe**: lysosomal glycogen in heart and muscle, **normal blood glucose**.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'In the liver, how does a high blood glucose level after a meal directly slow glycogenolysis?',
      choices: [
        { text: 'Glucose activates phosphorylase kinase', why: 'That would speed breakdown.' },
        { text: 'Glucose binds glycogen phosphorylase a and promotes its inactivation', why: 'Correct. Glucose is an allosteric inhibitor of liver phosphorylase.' },
        { text: 'Glucose raises cAMP', why: 'cAMP rises with glucagon, not glucose.' },
        { text: 'Glucose is converted to AMP', why: 'No such conversion; and AMP is a muscle activator.' },
        { text: 'Glucose inhibits glycogenin', why: 'Glycogenin is a primer for synthesis and is not the target.' },
      ],
      answer: 1,
      explanation: 'Liver phosphorylase acts as a **glucose sensor**: bound glucose favors the inactive conformation (and dephosphorylation by PP1), so liver stops exporting glucose when blood glucose is high.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 19-year-old man develops painful cramps in his thighs 3 minutes into a sprint; if he slows down and keeps going, the pain eases. After one episode his urine is reddish-brown. Blood glucose is normal. A forearm exercise test shows no rise in venous lactate. Which enzyme is deficient?',
      choices: [
        { text: 'Hepatic glycogen phosphorylase', why: 'Liver phosphorylase deficiency (Hers) causes hepatomegaly and mild hypoglycemia, not exercise cramps.' },
        { text: 'Muscle glycogen phosphorylase', why: 'Correct. McArdle disease (GSD V): no glycogen → G1P in muscle, so no lactate rise.' },
        { text: 'Glucose-6-phosphatase', why: 'Von Gierke: infant with fasting hypoglycemia, lactic acidosis and hepatomegaly.' },
        { text: 'Lysosomal acid maltase', why: 'Pompe: cardiomegaly and hypotonia, not episodic exercise cramps with a second wind.' },
        { text: 'Glycogen synthase', why: 'GSD 0 causes fasting ketotic hypoglycemia; muscle forms affect exercise but glycogen stores would be low, and lactate generation from blood glucose still occurs.' },
      ],
      answer: 1,
      explanation: '**McArdle (V):** muscle cannot mobilize its glycogen → early-exercise cramps, **rhabdomyolysis/myoglobinuria**, **flat lactate** curve, and a **"second wind"** when blood glucose and fatty acids take over. Blood glucose is normal because liver is unaffected.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A researcher incubates hepatocytes with a cAMP analog. Which combination of enzyme states will she find?',
      choices: [
        { text: 'Glycogen phosphorylase dephosphorylated/inactive; glycogen synthase phosphorylated/active', why: 'Phosphorylation states and activities are both reversed.' },
        { text: 'Glycogen phosphorylase phosphorylated/active; glycogen synthase phosphorylated/inactive', why: 'Correct. PKA drives both into their fasting states.' },
        { text: 'Both enzymes dephosphorylated and active', why: 'Both active would be a futile cycle; cAMP drives phosphorylation.' },
        { text: 'Pyruvate kinase dephosphorylated and active', why: 'PKA phosphorylates and inactivates liver pyruvate kinase.' },
        { text: 'PFK-2 kinase domain active, raising F2,6BP', why: 'PKA activates the FBPase-2 domain, lowering F2,6BP.' },
      ],
      answer: 1,
      explanation: 'cAMP → **PKA**: phosphorylase kinase → **phosphorylase a (active)**; **synthase inactive**; liver **PK inactive**; **F2,6BP falls**. The liver becomes a glucose exporter.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'During a 400-m sprint, which signal activates glycogen phosphorylase in the quadriceps most immediately, before circulating hormone levels change?',
      choices: [
        { text: 'Glucagon binding muscle receptors', why: 'Skeletal muscle has no glucagon receptors.' },
        { text: 'Insulin-activated protein phosphatase 1', why: 'PP1 inactivates phosphorylase.' },
        { text: 'Ca²⁺ released from the sarcoplasmic reticulum binding calmodulin on phosphorylase kinase, plus rising AMP', why: 'Correct. Contraction itself turns on fuel release.' },
        { text: 'Rising glucose-6-phosphate', why: 'G6P inhibits phosphorylase.' },
        { text: 'Cortisol-induced enzyme synthesis', why: 'Gene expression takes hours.' },
      ],
      answer: 2,
      explanation: 'The nerve impulse releases **SR Ca²⁺** → **Ca²⁺–calmodulin activates phosphorylase kinase**; ATP use raises **AMP**, which activates phosphorylase b directly. Epinephrine (β2, cAMP) adds on later.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 9-month-old has hepatomegaly and fasting glucose of 50 mg/dL after 6 hours without food. Lactate and uric acid are normal. Liver biopsy shows glycogen with abnormally short outer branches. Which enzyme activity is missing?',
      choices: [
        { text: 'Glucose-6-phosphatase', why: 'Von Gierke causes lactic acidosis and hyperuricemia and normal-structure glycogen.' },
        { text: 'Branching enzyme', why: 'Andersen: long, unbranched chains and cirrhosis.' },
        { text: 'Debranching enzyme (α(1→6) glucosidase/transferase)', why: 'Correct. Cori (GSD III): limit dextrin-like glycogen, milder hypoglycemia, normal lactate.' },
        { text: 'Acid maltase', why: 'Pompe: no hypoglycemia; cardiomegaly.' },
        { text: 'Muscle phosphorylase', why: 'McArdle: no hepatomegaly or hypoglycemia.' },
      ],
      answer: 2,
      explanation: 'Phosphorylase trims branches to stubs but cannot remove them → **short outer branches (limit dextrin)**. Gluconeogenesis is intact, so hypoglycemia is **milder** and **lactate is normal**, unlike von Gierke.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A patient on long-term isoniazid without supplementation develops peripheral neuropathy. Which glycogen enzyme also depends on the vitamin she is likely lacking?',
      choices: [
        { text: 'Glycogen synthase', why: 'Synthase uses UDP-glucose and needs no vitamin cofactor.' },
        { text: 'Glycogen phosphorylase', why: 'Correct. Isoniazid depletes B6 (PLP), the phosphorylase cofactor.' },
        { text: 'Branching enzyme', why: 'No vitamin cofactor.' },
        { text: 'Glucose-6-phosphatase', why: 'No vitamin cofactor.' },
        { text: 'UDP-glucose pyrophosphorylase', why: 'Uses UTP, not a vitamin.' },
      ],
      answer: 1,
      explanation: '**Isoniazid → B6 deficiency** (neuropathy, sideroblastic anemia). **PLP** is the cofactor for **glycogen phosphorylase** (and transaminases, ALA synthase).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 3-year-old has morning lethargy and fasting hypoglycemia with high ketones but no hepatomegaly. After a meal, glucose and lactate rise above normal. Liver glycogen content is low. Which enzyme is most likely deficient?',
      choices: [
        { text: 'Hepatic glycogen synthase', why: 'Correct. GSD 0: little glycogen to release overnight, and fed glucose spills into glycolysis (lactate).' },
        { text: 'Glucose-6-phosphatase', why: 'Von Gierke has massive hepatomegaly and LOW ketones in fasting with lactic acidosis.' },
        { text: 'Debranching enzyme', why: 'Cori causes hepatomegaly with excess abnormal glycogen.' },
        { text: 'Muscle phosphorylase', why: 'No liver or glucose effects.' },
        { text: 'Medium-chain acyl-CoA dehydrogenase', why: 'MCAD causes hypoketotic hypoglycemia; here ketones are high.' },
      ],
      answer: 0,
      explanation: 'No synthase → **low glycogen**, so no hepatomegaly and **ketotic fasting hypoglycemia**; after a meal, glucose that can\'t be stored → **postprandial hyperglycemia and lactate**. The lecture asks you to reason this out.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'Hepatocytes are treated with an α1-adrenergic agonist. Which intracellular change mediates the resulting rise in glycogenolysis?',
      choices: [
        { text: 'Gs activation and increased cAMP', why: 'That is the β pathway; α1 is Gq.' },
        { text: 'Gi activation and decreased cAMP', why: 'That is α2 and would not promote glycogenolysis.' },
        { text: 'Gq → phospholipase C → IP3 → Ca²⁺ release, activating phosphorylase kinase', why: 'Correct.' },
        { text: 'Tyrosine kinase activation of PP1', why: 'That is insulin and would inhibit glycogenolysis.' },
        { text: 'Decreased cytosolic Ca²⁺', why: 'IP3 raises Ca²⁺.' },
      ],
      answer: 2,
      explanation: 'Hepatic **α1 → Gq → PLC → IP3 → ER Ca²⁺** release → **Ca²⁺–calmodulin activates phosphorylase kinase** (and DAG/PKC phosphorylates synthase). Epinephrine uses this in addition to the β/cAMP route.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'An OMS-1 skips breakfast and runs 5 km at 7 AM. Which statement best contrasts what happens to glycogen in her liver and in her leg muscles?',
      choices: [
        { text: 'Liver glycogen is broken down to release glucose into blood; muscle glycogen is broken down to G6P that is used in the muscle', why: 'Correct. Same enzyme logic, different destinations because of G6Pase.' },
        { text: 'Both tissues release free glucose into blood', why: 'Muscle lacks G6Pase.' },
        { text: 'Liver glycogen is preserved; only muscle glycogen is used', why: 'Fasting plus exercise strongly stimulate liver glycogenolysis (glucagon, epinephrine).' },
        { text: 'Muscle uses glucagon to break down glycogen', why: 'Muscle lacks glucagon receptors; epinephrine, Ca²⁺ and AMP drive it.' },
        { text: 'Liver glycolysis increases to supply muscle with pyruvate', why: 'In fasting, liver glycolysis is turned down and gluconeogenesis up.' },
      ],
      answer: 0,
      explanation: 'Liver: **glucagon + epinephrine** → glycogenolysis → **G6Pase → blood glucose**. Muscle: **epinephrine (β2), Ca²⁺, AMP** → glycogenolysis → **G6P → glycolysis** for its own ATP.',
      omm: false,
    },
  ],
}
