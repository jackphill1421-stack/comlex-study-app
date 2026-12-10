// Source: FMM3/Biochemistry_export (1).zip › Nitrogen metabolism DSR (Wednesday 9-30 10am).pptx — FMM3 Biochemistry (29 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const ucSvg = `<svg viewBox="0 0 680 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Nitrogen flow and the urea cycle. In peripheral tissues amino groups are transaminated onto alpha-ketoglutarate to make glutamate (PLP). Nitrogen travels to the liver as glutamine (glutamine synthetase; brain) or as alanine (glucose-alanine cycle from muscle). In the liver, glutaminase and glutamate dehydrogenase release ammonium. Mitochondria: ammonium plus bicarbonate plus 2 ATP form carbamoyl phosphate by carbamoyl phosphate synthetase I, which requires N-acetylglutamate made by NAGS. Ornithine transcarbamoylase joins carbamoyl phosphate and ornithine into citrulline, which leaves the mitochondrion. Cytosol: argininosuccinate synthetase joins citrulline and aspartate (ATP) into argininosuccinate; argininosuccinate lyase splits it into arginine and fumarate (to the TCA cycle, the Krebs bicycle); arginase splits arginine into urea and ornithine, which returns to the mitochondrion on the ORNT1 carrier. One nitrogen of urea comes from ammonium, the other from aspartate.">
<defs><marker id="uc-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
<style>.uc-t{fill:var(--ink);font-size:13px;font-weight:700}.uc-h{fill:var(--muted);font-size:10.5px;font-weight:700}.uc-n{fill:var(--ink);font-size:11.5px;font-weight:700}.uc-e{font-size:10.5px;font-weight:700}.uc-s{fill:var(--muted);font-size:10.5px}.uc-v{fill:var(--ink);font-size:11px}</style>
<text class="uc-t" x="340" y="18" text-anchor="middle">Moving nitrogen to the liver and out as urea</text>
<rect x="10" y="32" width="190" height="360" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<text class="uc-h" x="105" y="50" text-anchor="middle">PERIPHERAL TISSUES</text>
<text class="uc-n" x="105" y="72" text-anchor="middle">Amino acid + α-KG</text>
<text class="uc-s" x="105" y="86" text-anchor="middle">aminotransferase (B6)</text>
<line x1="105" y1="92" x2="105" y2="110" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#uc-ar)"/>
<text class="uc-n" x="105" y="124" text-anchor="middle">Glutamate</text>
<line x1="80" y1="130" x2="56" y2="158" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#uc-ar)"/>
<line x1="130" y1="130" x2="154" y2="158" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#uc-ar)"/>
<text class="uc-n" x="56" y="172" text-anchor="middle">Glutamine</text>
<text class="uc-s" x="56" y="186" text-anchor="middle">glutamine</text>
<text class="uc-s" x="56" y="198" text-anchor="middle">synthetase</text>
<text class="uc-s" x="56" y="212" text-anchor="middle">(brain, all)</text>
<text class="uc-n" x="154" y="172" text-anchor="middle">Alanine</text>
<text class="uc-s" x="154" y="186" text-anchor="middle">ALT + pyruvate</text>
<text class="uc-s" x="154" y="198" text-anchor="middle">(muscle:</text>
<text class="uc-s" x="154" y="212" text-anchor="middle">glucose–alanine)</text>
<text class="uc-h" x="105" y="248" text-anchor="middle">BLOOD → LIVER</text>
<line x1="56" y1="220" x2="56" y2="280" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#uc-ar)"/>
<line x1="154" y1="220" x2="154" y2="280" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#uc-ar)"/>
<text class="uc-s" x="56" y="296" text-anchor="middle">glutaminase</text>
<text class="uc-s" x="154" y="296" text-anchor="middle">ALT → Glu</text>
<text class="uc-s" x="154" y="310" text-anchor="middle">GDH (oxidative</text>
<text class="uc-s" x="154" y="322" text-anchor="middle">deamination)</text>
<text class="uc-n" x="105" y="352" text-anchor="middle">NH₄⁺ (hepatocyte)</text>
<rect x="220" y="32" width="200" height="360" rx="8" fill="var(--fill2)" stroke="var(--line)"/>
<text class="uc-h" x="320" y="50" text-anchor="middle">MITOCHONDRION</text>
<text class="uc-n" x="320" y="320" text-anchor="middle">NH₄⁺ + HCO₃⁻ + 2 ATP</text>
<line x1="206" y1="346" x2="252" y2="326" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#uc-ar)"/>
<line x1="320" y1="306" x2="320" y2="266" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#uc-ar)"/>
<text class="uc-e" x="330" y="290" text-anchor="start" style="fill:var(--c1)">CPS I</text>
<text class="uc-s" x="232" y="282" text-anchor="start">NAG (from NAGS)</text>
<text class="uc-s" x="232" y="295" text-anchor="start">required</text>
<text class="uc-n" x="320" y="254" text-anchor="middle">Carbamoyl phosphate</text>
<line x1="320" y1="240" x2="320" y2="192" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#uc-ar)"/>
<text class="uc-e" x="300" y="220" text-anchor="end" style="fill:var(--c1)">OTC</text>
<text class="uc-n" x="384" y="222" text-anchor="middle">Ornithine</text>
<line x1="368" y1="212" x2="332" y2="190" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#uc-ar)"/>
<text class="uc-n" x="320" y="180" text-anchor="middle">Citrulline</text>
<text class="uc-s" x="320" y="360" text-anchor="middle">excess carbamoyl-P leaks out</text>
<text class="uc-s" x="320" y="374" text-anchor="middle">→ orotic acid (OTC defect)</text>
<text class="uc-h" x="550" y="50" text-anchor="middle">CYTOSOL</text>
<line x1="362" y1="172" x2="466" y2="130" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#uc-ar)"/>
<text class="uc-e" x="420" y="170" text-anchor="start" style="fill:var(--c1)">ASS (+ATP)</text>
<text class="uc-v" x="600" y="84" text-anchor="middle">Aspartate (2nd N)</text>
<line x1="590" y1="90" x2="560" y2="110" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#uc-ar)"/>
<text class="uc-n" x="530" y="126" text-anchor="middle">Argininosuccinate</text>
<line x1="530" y1="134" x2="530" y2="176" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#uc-ar)"/>
<text class="uc-e" x="522" y="160" text-anchor="end" style="fill:var(--c1)">ASL</text>
<line x1="540" y1="156" x2="572" y2="160" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#uc-ar)"/>
<text class="uc-v" x="622" y="164" text-anchor="middle">Fumarate → TCA</text>
<text class="uc-n" x="530" y="194" text-anchor="middle">Arginine</text>
<line x1="530" y1="202" x2="530" y2="270" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#uc-ar)"/>
<text class="uc-e" x="522" y="238" text-anchor="end" style="fill:var(--c1)">Arginase</text>
<line x1="540" y1="234" x2="572" y2="238" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#uc-ar)"/>
<text class="uc-n" x="622" y="242" text-anchor="middle" style="fill:var(--c3)">Urea → kidney</text>
<text class="uc-n" x="530" y="286" text-anchor="middle">Ornithine</text>
<line x1="500" y1="290" x2="410" y2="230" stroke="var(--c4)" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#uc-ar)"/>
<text class="uc-e" x="452" y="282" text-anchor="middle" style="fill:var(--c4)">ORNT1</text>
<text class="uc-s" x="550" y="330" text-anchor="middle">Krebs bicycle: fumarate → malate</text>
<text class="uc-s" x="550" y="344" text-anchor="middle">→ OAA → (transamination) aspartate</text>
<text class="uc-s" x="550" y="370" text-anchor="middle">Urea N: one from NH₄⁺, one from Asp</text>
</svg>`;

export default {
  summary: [
    '**Amino acids are not stored**: excess is degraded. The nitrogen is handled in three moves: **transfer/removal** of the amino group, **collection** (on glutamate), **transport** to the **liver**, where the **urea cycle** (liver only) makes urea for excretion. The carbon skeleton goes to energy/glucose/ketones.',
    '**Transamination** (aminotransferases, **PLP/B6**) moves an amino group onto **α-ketoglutarate → glutamate**, the universal nitrogen collector. **ALT**: Ala + α-KG ⇌ pyruvate + Glu. **AST**: Asp + α-KG ⇌ OAA + Glu (reverse supplies **aspartate** to the urea cycle). Both are liver-function enzymes; AST also rises with muscle/heart damage.',
    '**Deamination** releases free NH₄⁺: **glutamate dehydrogenase** (oxidative; **↑ by ADP**, **↓ by ATP, GTP, NADH**, so the fed state deaminates less), **dehydratases** (Ser, Thr), **glutaminase/asparaginase** (deamidation), **histidase** (His → urocanate).',
    '**Transport** to the liver as **glutamine** (glutamine synthetase; 2 N; key in **brain**) or as **alanine** (muscle **glucose–alanine cycle**: pyruvate picks up N via ALT; liver returns glucose). In the liver, glutaminase and GDH free NH₄⁺.',
    '**Urea cycle**: mitochondria **CPS I** (NH₄⁺ + HCO₃⁻ + 2 ATP → carbamoyl phosphate; **requires N-acetylglutamate** from **NAGS**, rate-limiting) → **OTC** (+ ornithine → citrulline) → cytosol **ASS** (+ **aspartate**, ATP → argininosuccinate) → **ASL** (→ arginine + **fumarate**) → **arginase** (→ **urea** + ornithine). Urea’s two N: **NH₄⁺** and **aspartate**. **Fumarate → TCA → OAA → Asp** (**Krebs bicycle**). Regulation: substrate supply, **enzyme induction** (high protein, prolonged fasting), **NAG activation of CPS I** (arginine stimulates NAGS).',
  ],
  sections: [
    {
      id: 'overview',
      title: 'Where amino-acid nitrogen goes',
      nodes: [
        { type: 'slide', n: 3, caption: 'Amino acid pool: fed by dietary and body protein, used for protein synthesis and nitrogen-containing compounds; it is NOT a storage form, so excess must be degraded.', identify: ['Amino acid pool', 'Dietary proteins', 'Body protein degradation', 'Urea', 'Carbon skeletons'] },
        {
          type: 'list',
          items: [
            'Amino acids not needed for synthesis are degraded into **nitrogen** and **carbon skeletons**.',
            'Step 1: **remove the nitrogen** (transamination, deamination, dehydration). Step 2: metabolize the **carbon skeleton** (previous lecture).',
            'Nitrogen processing: **TRANSFER/REMOVAL** of the amino group → **COLLECTION** of nitrogen (on glutamate) → **TRANSPORT** to the **liver** → urea.',
          ],
        },
        { type: 'svg', title: 'Nitrogen transport and the urea cycle', svg: ucSvg },
      ],
    },
    {
      id: 'transamination',
      title: 'Transamination: collecting nitrogen on glutamate',
      nodes: [
        { type: 'slide', n: 6, caption: 'Transamination: an amino acid donates its amine to an α-keto acid, making a new amino acid and a new α-keto acid. Aminotransferases are named for the donor and use pyridoxal phosphate (PLP, from B6).', identify: ['Amino acid', 'α-Keto acid', 'Aminotransferase', 'PLP (B6)'] },
        {
          type: 'list',
          items: [
            'Transamination is **freely reversible** (⇌): it shuffles nitrogen without releasing NH₄⁺.',
            'Most aminotransferases use **α-ketoglutarate** as acceptor → **glutamate**, the preferred temporary nitrogen "holder" (α-KG is always available from the TCA cycle).',
            '**Lysine and threonine** do not undergo transamination (beyond).',
          ],
        },
        { type: 'slide', n: 7, caption: 'Two key aminotransferases: ALT (alanine + α-KG ⇌ pyruvate + glutamate) and AST (aspartate + α-KG ⇌ oxaloacetate + glutamate).', identify: ['ALT', 'AST', 'α-Ketoglutarate', 'Glutamate', 'Pyruvate', 'Oxaloacetate'] },
        { type: 'slide', n: 9, caption: 'Family of glutamate transaminases: Ala, Asp, Cys, Gly, Ser, Tyr and others all hand their amino group to α-ketoglutarate, making glutamate.', identify: ['α-Ketoglutarate', 'Glutamate'] },
        {
          type: 'table',
          head: ['Enzyme', 'Reaction', 'Clinical use'],
          rows: [
            ['**ALT** (alanine aminotransferase)', 'Ala + α-KG ⇌ **pyruvate** (glucogenic) + Glu', '**More liver-specific**; rises with hepatocellular injury before jaundice'],
            ['**AST** (aspartate aminotransferase)', 'Asp + α-KG ⇌ **oxaloacetate** (TCA) + Glu; reverse makes **Asp** for the urea cycle', 'Liver injury, but also **muscle** and **heart** damage (not used for MI diagnosis)'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Alcohol raises AST more than ALT',
          items: [
            'Slide 8 lists "related to alcohol damage" under **ALT**. In **alcoholic liver disease** the classic pattern is **AST > ALT, often ≥ 2:1**: alcohol injures mitochondria (where mitochondrial AST lives), and chronic drinkers are **B6-deficient**, which lowers ALT activity more.',
            '**Viral and most other hepatitis**: **ALT ≥ AST**.',
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'High amino acid levels feed the TCA cycle',
          items: [
            'When amino acids are abundant, transamination pulls **α-KG** out of the TCA cycle and pushes keto acids (pyruvate, OAA) in; the skeletons are oxidized or made into glucose, and the extra nitrogen ends up on glutamate for deamination.',
          ],
        },
      ],
    },
    {
      id: 'deamination',
      title: 'Deamination: releasing free ammonia',
      nodes: [
        { type: 'slide', n: 11, caption: 'Glutamate dehydrogenase: oxidative deamination of glutamate → α-ketoglutarate + NH₄⁺ using NAD⁺ (or NADP⁺); the reaction is reversible.', identify: ['Glutamate', 'α-Ketoglutarate', 'NH₄⁺', 'NAD(P)⁺/NAD(P)H'] },
        {
          type: 'table',
          head: ['Enzyme', 'Substrates', 'Type', 'Regulation / note'],
          rows: [
            ['**Glutamate dehydrogenase**', 'Glutamate', '**Oxidative deamination** (mitochondria, liver)', '**↑ ADP/GDP** (low energy: more protein used for fuel); **↓ ATP, GTP, NADH** (fed state: less deamination, more synthesis)'],
            ['**Dehydratase**', '**Ser, Thr** (–OH amino acids)', 'Dehydration/deamination (PLP)', 'Releases free NH₄⁺ + keto acid (Ser → pyruvate)'],
            ['**Glutaminase / asparaginase**', 'Gln, Asn', '**Deamidation**', 'Releases amide NH₄⁺ → Glu, Asp'],
            ['**Histidase**', 'His', '**Direct deamination**', 'His → urocanate + NH₄⁺'],
          ],
        },
        { type: 'slide', n: 12, caption: 'Dehydratase: serine, threonine and homoserine (–OH amino acids) lose water and ammonia via PLP to form their keto acids.', identify: ['Serine', 'Threonine', 'Dehydratase (PLP)', 'NH₄⁺'] },
        { type: 'slide', n: 13, caption: 'Deamidation by glutaminase and asparaginase, and direct deamination of histidine by histidase, each release free ammonia.', identify: ['Glutaminase', 'Asparaginase', 'Histidase', 'Urocanate'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Asparaginase in leukemia (beyond lecture)',
          items: [
            '**L-asparaginase** depletes plasma asparagine; **ALL** blasts lack enough asparagine synthetase, so they starve. Side effects: pancreatitis, thrombosis, hypersensitivity.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'transport',
      title: 'Transporting nitrogen to the liver: glutamine and alanine',
      nodes: [
        { type: 'slide', n: 14, caption: 'Glutamine carries two nitrogens from peripheral tissues (very important in brain) to the liver: glutamine synthetase makes it from glutamate + NH₄⁺; hepatic glutaminase releases NH₄⁺ for the urea cycle.', identify: ['Glutamine synthetase', 'Glutaminase', 'Peripheral tissues', 'Liver'] },
        {
          type: 'list',
          items: [
            '**Glutamine synthetase** (the slide says "synthase"): glutamate + NH₄⁺ + **ATP** → glutamine. Free NH₄⁺ is toxic, so tissues (especially **brain**) package it as glutamine, which is non-toxic and carries **2 N**.',
            'In the **liver** (and kidney), **glutaminase** releases NH₄⁺ → urea cycle (or urine NH₄⁺ in the kidney, buffering acid). The glutamate left over is deaminated by GDH (another NH₄⁺) or reused.',
          ],
        },
        { type: 'slide', n: 15, caption: 'Glutamine from muscle and peripheral tissues carries nitrogen to the liver, where it is metabolized and the nitrogen enters urea.', identify: ['Glutamine', 'Peripheral tissues', 'Liver', 'Urea'] },
        { type: 'slide', n: 17, caption: 'Glucose–alanine cycle: muscle transfers amino groups to glutamate, then to pyruvate (ALT) as alanine; the liver converts alanine back to pyruvate for gluconeogenesis and sends the nitrogen to urea; glucose returns to muscle.', identify: ['Muscle', 'Alanine', 'Liver', 'Glucose', 'Urea'] },
        {
          type: 'table',
          head: ['Cycle', 'Muscle sends', 'Liver returns', 'What it moves'],
          rows: [
            ['**Glucose–alanine**', '**Alanine**', 'Glucose', '**Nitrogen + carbon** (pyruvate from muscle glycolysis carries N)'],
            ['**Cori**', '**Lactate**', 'Glucose', 'Carbon only (no N)'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why brain depends on glutamine (beyond lecture)',
          items: [
            'The brain has no urea cycle. Astrocytes detoxify NH₄⁺ with **glutamine synthetase**, using up **α-KG/glutamate**.',
            'In **hyperammonemia** this drains **α-KG from the TCA cycle** (energy failure) and makes **glutamine pile up in astrocytes**, an osmolyte → **astrocyte swelling, cerebral edema**; less glutamate/GABA disturbs neurotransmission.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'urea',
      title: 'The urea cycle (liver only)',
      nodes: [
        { type: 'slide', n: 18, caption: 'Putting it together: transamination (aminotransferases) collects amino groups on glutamate; oxidative deamination (GDH) releases NH₄⁺, which the liver funnels into the urea cycle for excretion.', identify: ['Transamination', 'Oxidative deamination', 'Urea cycle', 'Urea'] },
        { type: 'slide', n: 22, caption: 'Excretory forms of nitrogen: urea (main form, ~12–20 g N/day), ammonium, creatinine and uric acid.', identify: ['Urea', 'NH₄⁺', 'Creatinine', 'Uric acid'] },
        { type: 'slide', n: 23, caption: 'Sources of NH₄⁺: transaminase reactions funnel N to glutamate; free ammonium is released by glutamate dehydrogenase, dehydratases, glutaminase and asparaginase (plus histidase).', identify: ['Glutamate dehydrogenase', 'Dehydratase', 'Glutaminase', 'Asparaginase'] },
        { type: 'slide', n: 24, caption: 'The urea cycle spans mitochondria (CPS I, OTC) and cytosol (ASS, ASL, arginase); fumarate links to the TCA cycle.', identify: ['Carbamoyl phosphate synthetase I', 'Ornithine transcarbamoylase', 'Argininosuccinate synthetase', 'Argininosuccinate lyase', 'Arginase'] },
        {
          type: 'table',
          head: ['#', 'Enzyme', 'Location', 'Reaction'],
          rows: [
            ['1', '**Carbamoyl phosphate synthetase I (CPS I)**', 'Mitochondria', 'NH₄⁺ + HCO₃⁻ + **2 ATP** → **carbamoyl phosphate**; **requires NAG**; rate-limiting'],
            ['2', '**Ornithine transcarbamoylase (OTC)**', 'Mitochondria', 'Carbamoyl-P + **ornithine** → **citrulline** (exported to cytosol)'],
            ['3', '**Argininosuccinate synthetase (ASS)**', 'Cytosol', 'Citrulline + **aspartate** + ATP (→ AMP + PPᵢ) → **argininosuccinate**'],
            ['4', '**Argininosuccinate lyase (ASL)**', 'Cytosol', '→ **arginine** + **fumarate**'],
            ['5', '**Arginase**', 'Cytosol', 'Arginine → **urea** + **ornithine** (returns to mitochondria via ORNT1)'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Bookkeeping',
          items: [
            'Urea has **2 N**: one from **free NH₄⁺** (via carbamoyl-P) and one from **aspartate**; carbon from **HCO₃⁻**.',
            'Energy: **3 ATP → 4 high-energy bonds** per urea (2 at CPS I, 1 ATP → AMP at ASS).',
            '**CPS I** (mitochondria, urea cycle, uses NH₄⁺, needs NAG) ≠ **CPS II** (cytosol, pyrimidine synthesis, uses glutamine) (beyond).',
          ],
        },
        { type: 'slide', n: 25, caption: 'Krebs bicycle: fumarate from the urea cycle enters the TCA cycle (→ malate → oxaloacetate); transamination of oxaloacetate regenerates aspartate for the urea cycle.', identify: ['Fumarate', 'Malate', 'Oxaloacetate', 'Aspartate', 'Urea cycle', 'TCA cycle'] },
        { type: 'slide', n: 27, caption: 'N-acetylglutamate synthase (NAGS) makes N-acetylglutamate from glutamate + acetyl-CoA; NAG is required to activate CPS I.', identify: ['NAGS', 'N-acetylglutamate', 'CPS I'] },
        {
          type: 'table',
          head: ['Regulation of the urea cycle', 'How'],
          rows: [
            ['**Substrate availability** (feed-forward)', 'More NH₄⁺ and aspartate → faster cycle'],
            ['**Enzyme induction**', '**High-protein diet** or **prolonged fasting** (muscle protein breakdown) induce all urea-cycle enzymes'],
            ['**Allosteric activation of CPS I**', '**N-acetylglutamate** is an obligate activator; **arginine** stimulates **NAGS** (beyond), signaling plenty of cycle intermediates'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: '"Questions to think about" (slide 28)',
          items: [
            '**Enzyme deficiency** → hyperammonemia and buildup of the substrate before the block (next lecture).',
            '**High ammonia** → more glutamine (and glutamate) as tissues trap NH₄⁺; α-KG is drained from the TCA cycle.',
            '**3-day complete fast** → muscle protein breakdown ↑ → more **alanine and glutamine** reach the liver; urea-cycle enzymes are **induced** and the cycle **speeds up**; urinary nitrogen rises early in starvation, then falls as the brain switches to ketones (beyond).',
          ],
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'What cofactor do all aminotransferases require?',
      choices: [
        { text: 'Thiamine pyrophosphate', why: 'Dehydrogenase complexes.' },
        { text: 'Pyridoxal phosphate (B6)', why: 'Correct.' },
        { text: 'Biotin', why: 'Carboxylases.' },
        { text: 'Tetrahydrofolate', why: '1-carbon transfers.' },
        { text: 'NAD⁺', why: 'GDH.' },
      ],
      answer: 1,
      explanation: 'Also dehydratases and decarboxylases.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Most transamination reactions move the amino group onto which acceptor?',
      choices: [
        { text: 'Pyruvate', why: 'ALT reverse in muscle, but not the universal acceptor.' },
        { text: 'α-Ketoglutarate, forming glutamate', why: 'Correct.' },
        { text: 'Oxaloacetate', why: 'Forms Asp.' },
        { text: 'Fumarate', why: 'No.' },
        { text: 'Acetyl-CoA', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Glutamate is the nitrogen collector.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'AST running in reverse supplies which urea-cycle substrate?',
      choices: [
        { text: 'Ornithine', why: 'Recycled.' },
        { text: 'Aspartate', why: 'Correct. Second urea nitrogen.' },
        { text: 'Citrulline', why: 'Made by OTC.' },
        { text: 'Carbamoyl phosphate', why: 'CPS I.' },
        { text: 'Fumarate', why: 'A product.' },
      ],
      answer: 1,
      explanation: 'OAA + Glu ⇌ Asp + α-KG.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'How is glutamate dehydrogenase regulated?',
      choices: [
        { text: 'Activated by ATP and GTP', why: 'Inhibited.' },
        { text: 'Activated by ADP; inhibited by ATP, GTP and NADH', why: 'Correct.' },
        { text: 'Activated by insulin only', why: 'No.' },
        { text: 'Requires NAG', why: 'CPS I.' },
        { text: 'Inhibited by ADP', why: 'Activated.' },
      ],
      answer: 1,
      explanation: 'Low energy → more amino acids burned.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which enzyme releases free ammonia from histidine?',
      choices: [
        { text: 'Histidase (direct deamination)', why: 'Correct.' },
        { text: 'Dehydratase', why: 'Ser, Thr.' },
        { text: 'Asparaginase', why: 'Asn.' },
        { text: 'ALT', why: 'Transamination.' },
        { text: 'Arginase', why: 'Urea cycle.' },
      ],
      answer: 0,
      explanation: 'His → urocanate + NH₄⁺.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which molecule carries two nitrogens from peripheral tissues (especially brain) to the liver?',
      choices: [
        { text: 'Alanine', why: 'One N; from muscle.' },
        { text: 'Glutamine', why: 'Correct.' },
        { text: 'Urea', why: 'Made in the liver.' },
        { text: 'Aspartate', why: 'No.' },
        { text: 'Lactate', why: 'No N.' },
      ],
      answer: 1,
      explanation: 'Glutamine synthetase; hepatic glutaminase.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'In the glucose–alanine cycle, what does muscle export?',
      choices: [
        { text: 'Lactate', why: 'Cori cycle.' },
        { text: 'Alanine (pyruvate carrying an amino group)', why: 'Correct.' },
        { text: 'Urea', why: 'Liver.' },
        { text: 'Glutamate', why: 'No.' },
        { text: 'Free NH₄⁺', why: 'Toxic.' },
      ],
      answer: 1,
      explanation: 'Liver: alanine → pyruvate → glucose; N → urea.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which enzyme is the rate-limiting step of the urea cycle and what activates it?',
      choices: [
        { text: 'OTC; ornithine', why: 'Not rate-limiting.' },
        { text: 'CPS I; N-acetylglutamate', why: 'Correct.' },
        { text: 'Arginase; arginine', why: 'No.' },
        { text: 'ASS; citrulline', why: 'No.' },
        { text: 'CPS II; glutamine', why: 'Pyrimidine synthesis.' },
      ],
      answer: 1,
      explanation: 'NAGS makes NAG from acetyl-CoA + glutamate.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Where does the second nitrogen of urea come from?',
      choices: [
        { text: 'Glutamine amide', why: 'No.' },
        { text: 'Aspartate', why: 'Correct.' },
        { text: 'Ornithine', why: 'Carrier.' },
        { text: 'Bicarbonate', why: 'Carbon.' },
        { text: 'Arginine', why: 'Intermediate.' },
      ],
      answer: 1,
      explanation: 'First N: free NH₄⁺ via carbamoyl-P.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Which urea-cycle reactions take place in the mitochondria?',
      choices: [
        { text: 'ASS and ASL', why: 'Cytosol.' },
        { text: 'CPS I and OTC', why: 'Correct.' },
        { text: 'Arginase only', why: 'Cytosol.' },
        { text: 'All of them', why: 'No.' },
        { text: 'None', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Citrulline exits; ornithine enters via ORNT1.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'What links the urea cycle to the TCA cycle (Krebs bicycle)?',
      choices: [
        { text: 'Citrate', why: 'No.' },
        { text: 'Fumarate from ASL enters the TCA cycle; OAA is transaminated back to aspartate', why: 'Correct.' },
        { text: 'Urea enters the TCA cycle', why: 'Excreted.' },
        { text: 'Ornithine', why: 'No.' },
        { text: 'Acetyl-CoA', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Fumarate → malate → OAA → Asp.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which condition induces urea-cycle enzymes?',
      choices: [
        { text: 'Low-protein diet', why: 'Opposite.' },
        { text: 'High-protein diet or prolonged fasting', why: 'Correct.' },
        { text: 'High-carbohydrate meal', why: 'No.' },
        { text: 'Hypothermia', why: 'No.' },
        { text: 'Insulin excess', why: 'No.' },
      ],
      answer: 1,
      explanation: 'More amino acid nitrogen to dispose of.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 48-year-old man with heavy alcohol use has AST 210 U/L and ALT 85 U/L. A 30-year-old with acute hepatitis A has AST 900, ALT 1,600. What explains the different ratios?',
      choices: [
        { text: 'Alcohol injures mitochondria (mitochondrial AST) and B6 deficiency lowers ALT activity → AST:ALT ≥ 2; viral hepatitis → ALT ≥ AST', why: 'Correct.' },
        { text: 'ALT is specific for alcohol injury', why: 'Slide 8 implies this; the pattern is AST-predominant.' },
        { text: 'AST is only in liver', why: 'Also muscle, heart.' },
        { text: 'Hepatitis A raises AST more than ALT', why: 'ALT higher.' },
        { text: 'There is no meaningful difference', why: 'Classic board pattern.' },
      ],
      answer: 0,
      explanation: 'Aminotransferases need PLP.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A 60-year-old man with cirrhosis becomes confused with asterixis after a GI bleed. Which mechanism links his liver failure to brain dysfunction?',
      choices: [
        { text: 'The failing liver can’t convert NH₄⁺ to urea; brain astrocytes make glutamine, which accumulates and swells them, while α-KG is drained from the TCA cycle', why: 'Correct.' },
        { text: 'Excess urea is neurotoxic', why: 'Urea is not the toxin.' },
        { text: 'Low glutamine in the brain', why: 'It rises.' },
        { text: 'Hyperglycemia', why: 'No.' },
        { text: 'Low ammonia', why: 'High.' },
      ],
      answer: 0,
      explanation: 'Blood in the gut is a protein load → more NH₃.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'During a 3-day complete fast, what happens to urea-cycle activity and to the nitrogen carriers reaching the liver?',
      choices: [
        { text: 'Muscle proteolysis sends more alanine and glutamine to the liver; urea-cycle enzymes are induced and urea output rises', why: 'Correct.' },
        { text: 'Urea cycle stops', why: 'It speeds up early in fasting.' },
        { text: 'Less alanine reaches the liver', why: 'More.' },
        { text: 'Lactate carries the nitrogen', why: 'No N.' },
        { text: 'NAG falls to zero', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Lecture "questions to think about."',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 5-year-old with acute lymphoblastic leukemia starts pegaspargase. Which reaction does the drug catalyze, and why does it target the leukemia?',
      choices: [
        { text: 'Asparagine → aspartate + NH₄⁺; ALL blasts can’t make enough asparagine', why: 'Correct.' },
        { text: 'Glutamate → glutamine', why: 'Glutamine synthetase.' },
        { text: 'Arginine → urea', why: 'Arginase.' },
        { text: 'Histidine → urocanate', why: 'Histidase.' },
        { text: 'Aspartate → OAA', why: 'AST.' },
      ],
      answer: 0,
      explanation: 'Deamidation (lecture slide 13).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A marathon runner in the last miles is breaking down muscle protein. How does the amino nitrogen from muscle reach the liver while also supplying glucose?',
      choices: [
        { text: 'Glucose–alanine cycle: pyruvate from muscle glycolysis is transaminated to alanine, the liver makes glucose from it and urea from its nitrogen', why: 'Correct.' },
        { text: 'Cori cycle', why: 'Carries no N.' },
        { text: 'Free NH₄⁺ in blood', why: 'Toxic; minimal.' },
        { text: 'Urea made in muscle', why: 'Liver only.' },
        { text: 'Creatine', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Also glutamine.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'An infant with propionic acidemia has hyperammonemia although all urea-cycle enzymes are normal. Which explanation fits?',
      choices: [
        { text: 'Propionyl-CoA accumulation inhibits NAGS (and consumes CoA), reducing NAG, so CPS I can’t be activated', why: 'Correct.' },
        { text: 'Propionate inhibits arginase', why: 'Not the main mechanism.' },
        { text: 'The urea cycle is in the kidney', why: 'Liver.' },
        { text: 'High glutamine production', why: 'Effect, not cause.' },
        { text: 'Low dietary protein', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Organic acidemias → secondary hyperammonemia.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A high-protein diet is started for a bodybuilder. Two weeks later, what adaptation in his liver handles the extra nitrogen?',
      choices: [
        { text: 'Induction of urea-cycle enzymes', why: 'Correct.' },
        { text: 'Repression of CPS I', why: 'Induced.' },
        { text: 'Storage of amino acids', why: 'Not stored.' },
        { text: 'Increased creatinine as the main N output', why: 'Urea.' },
        { text: 'Decreased GDH activity', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Plus more NAG via arginine stimulation of NAGS.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A patient with severe chronic kidney disease has high blood urea nitrogen. Which statement is correct?',
      choices: [
        { text: 'Urea production (liver) is normal; excretion (kidney) is impaired', why: 'Correct.' },
        { text: 'The kidney makes urea', why: 'Liver only.' },
        { text: 'BUN rises because the urea cycle is overactive', why: 'Excretion failure.' },
        { text: 'BUN indicates liver failure', why: 'Liver failure lowers BUN.' },
        { text: 'Ammonia is always high in CKD', why: 'Not typically.' },
      ],
      answer: 0,
      explanation: 'Urea is the main excretory form of nitrogen.',
      omm: false,
    },
  ],
};
