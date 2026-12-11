// Source: FMM3/Biochemistry_export (1).zip › Nitrogen metabolism disorders CANVAS.pptx — FMM3 Biochemistry (18 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const haSvg = `<svg viewBox="0 0 680 352" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Working up neonatal hyperammonemia. First check for metabolic acidosis and ketosis: if present, think organic acidemia (secondary hyperammonemia from low N-acetylglutamate). If not, measure plasma citrulline. Low or absent citrulline: check urine orotic acid; high orotic acid means OTC deficiency (X-linked, most common); low or normal orotic acid means CPS I or NAGS deficiency (NAGS responds to carglumic acid). Very high citrulline means citrullinemia (argininosuccinate synthetase). Moderately high citrulline with argininosuccinic acid means ASL deficiency. High arginine with milder ammonia and progressive spasticity means arginase deficiency. High ornithine with homocitrulline means HHH syndrome (ORNT1 carrier). Orotic aciduria without hyperammonemia means UMP synthase deficiency in pyrimidine synthesis.">
<defs><marker id="ha-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
<style>.ha-t{fill:var(--ink);font-size:13px;font-weight:700}.ha-n{fill:var(--ink);font-size:11.5px;font-weight:700}.ha-v{fill:var(--ink);font-size:11px}.ha-s{fill:var(--muted);font-size:10.5px}</style>
<text class="ha-t" x="340" y="18" text-anchor="middle">Hyperammonemia: which enzyme?</text>
<rect x="240" y="30" width="200" height="30" rx="8" fill="var(--fill1)" stroke="var(--line)"/>
<text class="ha-n" x="340" y="50" text-anchor="middle">↑ NH₃ (neonate > 150 µM)</text>
<line x1="300" y1="60" x2="120" y2="86" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ha-ar)"/>
<line x1="380" y1="60" x2="520" y2="86" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ha-ar)"/>
<rect x="20" y="88" width="210" height="44" rx="8" fill="var(--fill4)" stroke="var(--line)"/>
<text class="ha-n" x="125" y="106" text-anchor="middle">Metabolic acidosis / ketosis?</text>
<text class="ha-v" x="125" y="122" text-anchor="middle">yes → organic acidemia (↓NAG)</text>
<rect x="410" y="88" width="250" height="44" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<text class="ha-n" x="535" y="106" text-anchor="middle">No acidosis → urea cycle defect</text>
<text class="ha-v" x="535" y="122" text-anchor="middle">measure plasma citrulline</text>
<line x1="450" y1="132" x2="200" y2="160" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ha-ar)"/>
<line x1="535" y1="132" x2="535" y2="160" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ha-ar)"/>
<rect x="20" y="162" width="300" height="30" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<text class="ha-n" x="170" y="181" text-anchor="middle">Citrulline low/absent → urine orotic acid</text>
<line x1="110" y1="192" x2="90" y2="212" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ha-ar)"/>
<line x1="230" y1="192" x2="250" y2="212" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ha-ar)"/>
<rect x="20" y="214" width="140" height="62" rx="8" fill="var(--fill1)" stroke="var(--line)"/>
<text class="ha-n" x="90" y="232" text-anchor="middle">↑ Orotic acid</text>
<text class="ha-v" x="90" y="248" text-anchor="middle">OTC deficiency</text>
<text class="ha-s" x="90" y="264" text-anchor="middle">X-linked, most common</text>
<rect x="180" y="214" width="140" height="62" rx="8" fill="var(--fill2)" stroke="var(--line)"/>
<text class="ha-n" x="250" y="232" text-anchor="middle">Normal/↓ orotic</text>
<text class="ha-v" x="250" y="248" text-anchor="middle">CPS I or NAGS</text>
<text class="ha-s" x="250" y="264" text-anchor="middle">NAGS: carglumic acid</text>
<rect x="340" y="162" width="320" height="114" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<text class="ha-v" x="352" y="182" text-anchor="start">Citrulline ↑↑ → ASS deficiency (citrullinemia)</text>
<text class="ha-v" x="352" y="202" text-anchor="start">Citrulline ↑ + argininosuccinate → ASL deficiency</text>
<text class="ha-v" x="352" y="222" text-anchor="start">Arginine ↑↑, milder NH₃, spasticity → arginase</text>
<text class="ha-v" x="352" y="242" text-anchor="start">Ornithine ↑ + homocitrulline → HHH (ORNT1)</text>
<text class="ha-s" x="352" y="262" text-anchor="start">Rule: the substrate before the block piles up</text>
<rect x="20" y="290" width="640" height="52" rx="8" fill="var(--fill3)" stroke="var(--line)"/>
<text class="ha-v" x="34" y="310" text-anchor="start">Orotic aciduria WITHOUT hyperammonemia → UMP synthase deficiency (pyrimidine synthesis):</text>
<text class="ha-s" x="34" y="328" text-anchor="start">megaloblastic anemia that does not respond to B12/folate; treat with uridine (beyond lecture).</text>
</svg>`;

export default {
  summary: [
    '**Urea cycle disorders (UCDs)** (up to ~1 in 20,000 births) → **hyperammonemia** (normal < 35 µM adults, < 100 µM neonates; suspect UCD > 100 adults / > 150 neonates) plus buildup of the intermediate **before the block**. Brain: astrocytes turn NH₃ into **glutamine** → swelling, **cerebral edema**, plus disrupted mitochondrial energy and neurotransmission.',
    '**Presentation**: neonates are well at birth (the **placenta/mother clears ammonia**), then within days: **poor feeding, hypothermia, somnolence** → vomiting, seizures, coma. Milder defects appear later with **metabolic stress** (infection, fasting, surgery, pregnancy/postpartum, high protein, **valproate**) as confusion, ataxia, combativeness or psychosis mistaken for intoxication/psychiatric illness; **chronic protein aversion**, **asterixis**.',
    '**Treatment**: stop catabolism (IV glucose/lipid) while restricting protein (give essential amino acids); **hemodialysis** for rapid removal; **nitrogen scavengers**: **sodium benzoate** (+ glycine → hippurate) and **phenylbutyrate** (→ phenylacetate + **glutamine** → phenylacetylglutamine; glycerol phenylbutyrate = Ravicti), so new Gly/Gln synthesis soaks up NH₃; **arginine/citrulline** supplements (arginine becomes essential); **carglumic acid** for NAGS deficiency; liver transplant.',
    '**OTC deficiency**: **most common** UCD, **X-linked** (all others AR); carbamoyl-P leaks to cytosol → **orotic acid** (pyrimidine pathway); **↑NH₃, ↓citrulline, ↑urine orotic acid**; give citrulline. **CPS I/NAGS**: ↑NH₃, ↓citrulline, **no orotic acid**; NAGS responds to **carglumic acid**. **UMP synthase deficiency**: orotic aciduria **without hyperammonemia**.',
    '**Arginase deficiency**: milder hyperammonemia, **markedly ↑arginine**, **progressive spastic diplegia** (mistaken for cerebral palsy), seizures, growth failure; **pegzilarginase** enzyme therapy. **HHH syndrome** (ORNT1 ornithine carrier): **h**yperornithinemia, **h**yperammonemia, **h**omocitrullinuria (OTC uses lysine). Rule: identify the block by the **substrate that rises**.',
  ],
  sections: [
    {
      id: 'hyperammonemia',
      title: 'Hyperammonemia: causes, toxicity and presentation',
      nodes: [
        { type: 'slide', n: 3, caption: 'The urea cycle with N-acetylglutamate synthase (NAGS): NAG is a required activator of CPS I.', identify: ['NAGS', 'CPS I', 'OTC', 'ASS', 'ASL', 'Arginase'] },
        {
          type: 'list',
          items: [
            'UCDs = defects in enzymes **in or required for** the urea cycle; incidence may be as high as **1 in 20,000** births.',
            'Toxicity: **hyperammonemia** (neurotoxic) plus abnormal levels of cycle intermediates (diagnostic; some toxic at high levels).',
            'Normal ammonia **< 35 µM** (adults), **< 100 µM** (neonates). **> 100 µM** (adults) or **> 150 µM** (neonates) suggests a UCD.',
            'Severe or prolonged hyperammonemia → **cerebral edema**, permanent neurologic injury, death: **prompt treatment is essential**.',
          ],
        },
        {
          type: 'table',
          head: ['Cause', 'Mechanism'],
          rows: [
            ['**Liver damage** (cirrhosis, acute failure)', 'Too little urea-cycle capacity'],
            ['**UCDs**', 'Enzyme or transporter defect'],
            ['**Organic acidemias** (propionic, methylmalonic)', '**Secondary** hyperammonemia: acyl-CoAs **reduce NAG** formation → CPS I inactive'],
            ['**Valproate** (beyond detail)', 'Inhibits CPS I/NAG synthesis; unmasks mild UCDs'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'How ammonia injures the brain',
          items: [
            'Astrocytes detoxify NH₃ with **glutamine synthetase** → **glutamine accumulates** inside astrocytes as an osmolyte → **astrocyte swelling, cerebral edema** → herniation.',
            'Ammonia also **disrupts mitochondrial energy metabolism** (α-KG drained from the TCA cycle) and **neurotransmission** (glutamate/GABA imbalance).',
          ],
        },
        {
          type: 'table',
          head: ['Phase', 'Symptoms'],
          rows: [
            ['**Acute**', 'Vomiting, altered mental status, seizures, psychosis, **tremor (asterixis)**, cerebral edema → coma → herniation'],
            ['**Chronic**', 'Cognitive/learning deficits, intermittent headaches and visual disturbances, focal neurologic signs, **lifelong aversion to dietary protein**'],
            ['**Infants**', 'Nonspecific: **failure to feed**, **loss of thermoregulation (low core temperature)**, **somnolence**; severe mutations → catastrophic illness within the **first few days** (the mother clears fetal ammonia, so symptoms start after birth)'],
            ['**Adults (mild defects)**', 'Unmasked by **surgery, pregnancy, postpartum, trauma, infection, fasting, excess protein, valproate**: staggering, confusion, combativeness, disorientation (mistaken for **intoxication**); episodic behavior change, hallucinations, **psychosis** (mistaken for psychiatric illness)'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Neonate with hyperammonemia: first question (beyond lecture)',
          items: [
            '**Acidosis/ketosis present** → organic acidemia (propionic, MMA) or other inborn error.',
            '**No acidosis, often respiratory alkalosis** (ammonia stimulates breathing) → urea cycle defect.',
            '**Sepsis** is the common mimic: always check ammonia in a lethargic newborn with a negative septic workup.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'treatment',
      title: 'Treatment and nitrogen scavengers',
      nodes: [
        {
          type: 'list',
          items: [
            '**Suppress catabolism** (calories from glucose/lipid) while **restricting dietary protein**; supplement **essential amino acids**.',
            '**Hemodialysis** to remove ammonia rapidly.',
            '**Nitrogen-scavenging drugs** (create an alternative nitrogen exit).',
            '**Liver transplant** (curative); experimental **hepatocyte infusions**.',
            'Replace depleted intermediates: **citrulline and arginine** (arginine becomes **essential** in UCDs except arginase deficiency).',
            '**Pathway activators** (e.g., carglumic acid for NAGS deficiency).',
          ],
        },
        { type: 'slide', n: 9, caption: 'Sodium benzoate: conjugates with glycine to form hippurate, which is excreted in urine; resynthesizing glycine consumes ammonia.', identify: ['Benzoate', 'Glycine', 'Hippurate (excreted)'] },
        { type: 'slide', n: 10, caption: 'Phenylbutyrate (and glycerol phenylbutyrate, Ravicti): converted to phenylacetate, which conjugates glutamine to form phenylacetylglutamine (excreted), removing two nitrogens per molecule.', identify: ['Phenylbutyrate', 'Phenylacetate', 'Glutamine', 'Phenylacetylglutamine'] },
        {
          type: 'table',
          head: ['Scavenger', 'Conjugates with', 'Excreted as', 'N removed per molecule'],
          rows: [
            ['**Sodium benzoate**', '**Glycine**', '**Hippurate**', '1'],
            ['**Phenylbutyrate** → phenylacetate', '**Glutamine**', '**Phenylacetylglutamine**', '**2**'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why scavengers lower ammonia',
          items: [
            'They don’t bind NH₃ directly. They **remove glycine or glutamine** in urine; the body then **remakes** glycine and glutamine, and that synthesis **consumes free ammonia**.',
            'Glutamine carries **2 N**, so phenylbutyrate removes twice as much nitrogen per molecule as benzoate.',
          ],
        },
      ],
    },
    {
      id: 'enzymes',
      title: 'Specific defects',
      nodes: [
        { type: 'svg', title: 'Working out the block', svg: haSvg },
        { type: 'slide', n: 12, caption: 'NAGS deficiency: no N-acetylglutamate, so CPS I can’t be activated; carglumic acid (carbamoyl glutamate) substitutes for NAG.', identify: ['N-acetylglutamate', 'Carglumic acid'] },
        {
          type: 'table',
          head: ['Defect', 'Inheritance', 'NH₃', 'Key labs', 'Clinical / treatment'],
          rows: [
            ['**NAGS**', 'AR', '↑↑', '↓citrulline, **normal orotic acid**', 'Severe neonatal hyperammonemia; **very rare**, often missed; **carglumic acid** (highly responsive)'],
            ['**CPS I**', 'AR', '↑↑', '↓citrulline, **normal orotic acid**', 'Severe neonatal; protein restriction, scavengers, Arg/citrulline (beyond)'],
            ['**OTC**', '**X-linked**', '↑↑', '**↓citrulline, ↑↑ urine orotic acid**', '**Most common UCD**; males severe, carrier females can be symptomatic; **citrulline** supplement'],
            ['**ASS (citrullinemia I)**', 'AR', '↑↑', '**Citrulline ↑↑**', 'Neonatal hyperammonemia (beyond)'],
            ['**ASL (argininosuccinic aciduria)**', 'AR', '↑', 'Citrulline ↑, **argininosuccinate ↑**', 'Liver disease, **brittle hair (trichorrhexis nodosa)** (beyond)'],
            ['**Arginase**', 'AR', 'Mild/variable', '**Arginine ↑↑**', '**Progressive spasticity**, seizures, growth failure; **pegzilarginase**'],
            ['**ORNT1 (HHH)**', 'AR', '↑', '**Ornithine ↑, homocitrulline in urine**', 'Developmental delay (speech), episodic confusion, ataxia'],
          ],
        },
        { type: 'slide', n: 14, caption: 'Detecting OTC deficiency: carbamoyl phosphate leaks from mitochondria into the cytosol, where pyrimidine-synthesis enzymes turn it into orotic acid, excreted in urine. Hyperammonemia must also be present.', identify: ['Carbamoyl phosphate', 'OTC block', 'Orotic acid', 'Pyrimidine synthesis'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why OTC deficiency gives orotic aciduria but CPS I deficiency doesn’t',
          items: [
            'In **OTC deficiency**, CPS I still makes **carbamoyl phosphate**, which can’t react with ornithine; it **leaks into the cytosol** and bypasses the normal entry (CPS II) of **pyrimidine synthesis** → **orotic acid**.',
            'In **CPS I or NAGS deficiency**, carbamoyl phosphate is never made → **no orotic acid**. Both have **low citrulline**.',
            'Citrulline supplements help OTC deficiency because they enter **downstream** of the block and regenerate arginine/ornithine via the intact ASS–ASL–arginase steps.',
          ],
        },
        { type: 'slide', n: 15, caption: 'Two orotic acidurias: OTC deficiency (urea cycle; with hyperammonemia) vs UMP synthase deficiency (pyrimidine synthesis; no hyperammonemia).', identify: ['OTC deficiency: hyperammonemia', 'UMP synthase deficiency: no hyperammonemia'] },
        {
          type: 'table',
          head: ['Feature', 'OTC deficiency', 'Hereditary orotic aciduria'],
          rows: [
            ['**Pathway**', 'Urea cycle', 'Pyrimidine synthesis'],
            ['**Enzyme**', 'Ornithine transcarbamoylase', '**UMP synthase**'],
            ['**Ammonia**', '**↑**', '**Normal**'],
            ['**Other findings (beyond)**', 'Encephalopathy', '**Megaloblastic anemia unresponsive to B12/folate**, failure to thrive; treat with **uridine**'],
          ],
        },
        { type: 'slide', n: 16, caption: 'Arginase deficiency: variable hyperammonemia but markedly elevated arginine; progressive spasticity misdiagnosed as cerebral palsy; enzyme therapy pegzilarginase-nbln (Loargys).', identify: ['Arginase block', 'Arginine ↑'] },
        {
          type: 'list',
          items: [
            '**Arginase deficiency** may show hyperammonemia only under severe stress; more often **moderately ↑NH₃** with **progressive neurologic symptoms** unrelated to hyperammonemic episodes.',
            '**Progressive spasticity** (often misdiagnosed as **cerebral palsy**), seizures, blunted intellectual growth and height.',
            'Diagnosis: variable ammonia but **markedly elevated plasma arginine**. **Enzyme replacement**: **pegzilarginase-nbln (Loargys)**.',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Pegzilarginase status (beyond lecture)',
          items: [
            'Pegzilarginase was authorized in the EU first; the **US FDA granted accelerated approval on February 23, 2026** for hyperargininemia in patients ≥ 2 years with arginase 1 deficiency, used **with dietary protein restriction** (approval based on lowering plasma arginine; confirmatory evidence of clinical benefit still required).',
          ],
          beyondLecture: true,
        },
        {
          type: 'list',
          items: [
            'All urea cycle enzyme deficiencies **except OTC** are **autosomal recessive**.',
            'All cause hyperammonemia, to different degrees (generally milder the further down the cycle).',
            'Identify the deficient enzyme by the **elevated substrate** before the block (A →E1→ B →E2→ C: E2 defect raises B).',
          ],
        },
        { type: 'slide', n: 18, caption: 'HHH syndrome: defective mitochondrial ornithine carrier (ORNT1) → hyperornithinemia, hyperammonemia, and homocitrullinuria (OTC carbamoylates lysine when ornithine is missing).', identify: ['ORNT1', 'Ornithine', 'Lysine', 'Homocitrulline'] },
        {
          type: 'list',
          items: [
            '**HHH syndrome**: ORNT1 defect → ornithine can’t enter mitochondria → **h**yperornithinemia (stuck in cytosol), **h**yperammonemia (cycle backs up), **h**omocitrullinuria (OTC uses **lysine** instead of ornithine).',
            'Treated like a urea-cycle enzyme defect. Typical presentation: growth and developmental delays, learning disabilities (especially **speech delay**), periodic confusion and **ataxia**.',
          ],
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which ammonia level in a neonate suggests a urea cycle disorder?',
      choices: [
        { text: '> 35 µM', why: 'Adult upper normal.' },
        { text: '> 150 µM', why: 'Correct (lecture).' },
        { text: '> 10 µM', why: 'Normal.' },
        { text: '> 50 µM', why: 'Within neonatal normal.' },
        { text: 'Only > 1,000 µM', why: 'Far too high a threshold.' },
      ],
      answer: 1,
      explanation: 'Normal neonatal < 100 µM.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Why are infants with severe UCDs usually well at birth?',
      choices: [
        { text: 'They have extra urea-cycle enzymes', why: 'No.' },
        { text: 'The mother (placenta) clears fetal ammonia', why: 'Correct.' },
        { text: 'Fetuses don’t make ammonia', why: 'They do.' },
        { text: 'HbF binds ammonia', why: 'No.' },
        { text: 'Breast milk lacks protein', why: 'It contains protein.' },
      ],
      answer: 1,
      explanation: 'Symptoms begin within days as protein feeding starts.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which molecule accumulates in astrocytes and drives cerebral edema in hyperammonemia?',
      choices: [
        { text: 'Urea', why: 'No.' },
        { text: 'Glutamine', why: 'Correct.' },
        { text: 'Arginine', why: 'No.' },
        { text: 'Orotic acid', why: 'Urinary marker.' },
        { text: 'Lactate', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Glutamine synthetase in astrocytes.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which urea cycle disorder is X-linked?',
      choices: [
        { text: 'CPS I deficiency', why: 'AR.' },
        { text: 'OTC deficiency', why: 'Correct.' },
        { text: 'Arginase deficiency', why: 'AR.' },
        { text: 'NAGS deficiency', why: 'AR.' },
        { text: 'HHH syndrome', why: 'AR.' },
      ],
      answer: 1,
      explanation: 'Most common UCD.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which lab triad identifies OTC deficiency?',
      choices: [
        { text: '↑NH₃, ↑citrulline, normal orotic acid', why: 'Citrullinemia.' },
        { text: '↑NH₃, ↓citrulline, ↑urine orotic acid', why: 'Correct.' },
        { text: 'Normal NH₃, ↑orotic acid', why: 'UMP synthase.' },
        { text: '↑NH₃, ↓citrulline, normal orotic acid', why: 'CPS I/NAGS.' },
        { text: '↑arginine only', why: 'Arginase.' },
      ],
      answer: 1,
      explanation: 'Carbamoyl-P leaks into pyrimidine synthesis.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Orotic aciduria WITHOUT hyperammonemia indicates:',
      choices: [
        { text: 'OTC deficiency', why: 'Hyperammonemia.' },
        { text: 'UMP synthase deficiency', why: 'Correct.' },
        { text: 'CPS I deficiency', why: 'No orotic acid.' },
        { text: 'Arginase deficiency', why: 'No.' },
        { text: 'NAGS deficiency', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Megaloblastic anemia unresponsive to B12/folate (beyond).',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'What does carglumic acid do?',
      choices: [
        { text: 'Scavenges glycine', why: 'Benzoate.' },
        { text: 'Substitutes for N-acetylglutamate to activate CPS I', why: 'Correct.' },
        { text: 'Replaces arginase', why: 'Pegzilarginase.' },
        { text: 'Conjugates glutamine', why: 'Phenylacetate.' },
        { text: 'Supplies citrulline', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Highly effective in NAGS deficiency.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Phenylbutyrate lowers ammonia by:',
      choices: [
        { text: 'Inhibiting glutaminase', why: 'No.' },
        { text: 'Becoming phenylacetate, which conjugates glutamine for urinary excretion', why: 'Correct.' },
        { text: 'Activating CPS I', why: 'Carglumic acid.' },
        { text: 'Binding NH₃ directly', why: 'Indirect.' },
        { text: 'Conjugating glycine', why: 'Benzoate.' },
      ],
      answer: 1,
      explanation: 'Remaking glutamine consumes NH₃ (2 N).',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Sodium benzoate is excreted as:',
      choices: [
        { text: 'Phenylacetylglutamine', why: 'Phenylbutyrate.' },
        { text: 'Hippurate (benzoylglycine)', why: 'Correct.' },
        { text: 'Urea', why: 'No.' },
        { text: 'Orotic acid', why: 'No.' },
        { text: 'Homocitrulline', why: 'HHH.' },
      ],
      answer: 1,
      explanation: 'Glycine resynthesis consumes NH₃.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'In most urea cycle disorders, which amino acid becomes essential?',
      choices: [
        { text: 'Glycine', why: 'No.' },
        { text: 'Arginine', why: 'Correct (except arginase deficiency).' },
        { text: 'Tyrosine', why: 'PKU.' },
        { text: 'Leucine', why: 'Always essential.' },
        { text: 'Glutamine', why: 'No.' },
      ],
      answer: 1,
      explanation: 'The cycle normally makes it.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which finding distinguishes arginase deficiency from other UCDs?',
      choices: [
        { text: 'Severe neonatal coma', why: 'Usually milder.' },
        { text: 'Markedly elevated arginine with progressive spastic diplegia', why: 'Correct.' },
        { text: 'High orotic acid', why: 'OTC.' },
        { text: 'Low citrulline', why: 'Proximal defects.' },
        { text: 'Homocitrullinuria', why: 'HHH.' },
      ],
      answer: 1,
      explanation: 'Often misdiagnosed as cerebral palsy.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'In HHH syndrome, homocitrulline forms because:',
      choices: [
        { text: 'Arginase acts on lysine', why: 'No.' },
        { text: 'Without ornithine in the mitochondria, OTC carbamoylates lysine', why: 'Correct.' },
        { text: 'Citrulline is oxidized', why: 'No.' },
        { text: 'Homocysteine accumulates', why: 'Different pathway.' },
        { text: 'ASS is absent', why: 'No.' },
      ],
      answer: 1,
      explanation: 'ORNT1 carrier defect.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A term boy, well for 48 hours, becomes lethargic, feeds poorly and is hypothermic. Sepsis workup is negative. Ammonia 850 µM, pH 7.48 with low pCO₂, no ketosis; plasma citrulline is undetectable and urine orotic acid is very high. Diagnosis and inheritance?',
      choices: [
        { text: 'OTC deficiency; X-linked', why: 'Correct.' },
        { text: 'CPS I deficiency; AR', why: 'Orotic acid would be normal.' },
        { text: 'Citrullinemia; AR', why: 'Citrulline would be high.' },
        { text: 'Propionic acidemia', why: 'Acidosis and ketosis expected.' },
        { text: 'UMP synthase deficiency', why: 'No hyperammonemia.' },
      ],
      answer: 0,
      explanation: 'Respiratory alkalosis is typical (ammonia drives breathing).',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'The same infant’s ammonia is 850 µM and rising despite protein withdrawal and IV glucose. What is the most effective next step?',
      choices: [
        { text: 'Hemodialysis plus IV nitrogen scavengers (sodium benzoate/phenylacetate) and arginine', why: 'Correct.' },
        { text: 'Oral lactulose only', why: 'Too slow; used for hepatic encephalopathy.' },
        { text: 'High-protein formula', why: 'Worsens.' },
        { text: 'Carglumic acid alone', why: 'For NAGS deficiency.' },
        { text: 'Observation', why: 'Cerebral edema risk.' },
      ],
      answer: 0,
      explanation: 'Rapid removal prevents permanent injury.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 24-year-old woman develops confusion, combativeness and vomiting 4 days after delivery. Ammonia is 240 µM, liver enzymes are normal. Her brother died in infancy of "unknown metabolic illness." Most likely diagnosis?',
      choices: [
        { text: 'Symptomatic OTC carrier unmasked by postpartum catabolism', why: 'Correct. X-linked; carrier females can be symptomatic.' },
        { text: 'Postpartum psychosis', why: 'Ammonia elevated.' },
        { text: 'Hepatitis', why: 'Normal LFTs.' },
        { text: 'Alcohol intoxication', why: 'Mimic.' },
        { text: 'Arginase deficiency', why: 'Spasticity, high arginine.' },
      ],
      answer: 0,
      explanation: 'Postpartum protein catabolism is a classic trigger.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 30-year-old man with epilepsy started on valproate presents with lethargy, vomiting and ammonia of 190 µM; LFTs are normal. Which mechanism is most likely?',
      choices: [
        { text: 'Valproate impairs NAG/CPS I function, unmasking a partial UCD or causing drug-induced hyperammonemia', why: 'Correct.' },
        { text: 'Valproate stimulates arginase', why: 'No.' },
        { text: 'Valproate causes renal failure', why: 'No.' },
        { text: 'Normal postictal state', why: 'Ammonia is high.' },
        { text: 'Hemolysis', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Valproate is a listed trigger.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 4-year-old girl has progressive leg stiffness with toe walking and hyperreflexia, mild developmental delay and occasional vomiting; she was diagnosed with spastic cerebral palsy. Ammonia is mildly elevated and plasma arginine is very high. Which therapy targets the defect?',
      choices: [
        { text: 'Pegzilarginase (enzyme replacement) with protein restriction', why: 'Correct.' },
        { text: 'Arginine supplementation', why: 'Arginine is already high.' },
        { text: 'Carglumic acid', why: 'NAGS deficiency.' },
        { text: 'Citrulline', why: 'OTC deficiency.' },
        { text: 'Botulinum toxin only', why: 'Doesn’t treat the cause.' },
      ],
      answer: 0,
      explanation: 'Arginase deficiency.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 3-day-old has ammonia 600 µM, low citrulline and normal urine orotic acid. After a dose of carglumic acid, ammonia falls dramatically. Which enzyme is deficient?',
      choices: [
        { text: 'N-acetylglutamate synthase', why: 'Correct.' },
        { text: 'CPS I', why: 'Carglumic acid wouldn’t help.' },
        { text: 'OTC', why: 'Orotic acid would be high.' },
        { text: 'ASL', why: 'Citrulline elevated.' },
        { text: 'Arginase', why: 'High arginine.' },
      ],
      answer: 0,
      explanation: 'Carglumic acid replaces NAG.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 7-year-old with speech delay, learning disability and episodes of confusion and ataxia after high-protein meals has hyperammonemia, high plasma ornithine and homocitrulline in urine. Which protein is defective?',
      choices: [
        { text: 'Mitochondrial ornithine carrier ORNT1', why: 'Correct. HHH syndrome.' },
        { text: 'OTC', why: 'Ornithine wouldn’t be high with homocitrulline.' },
        { text: 'Arginase', why: 'High arginine.' },
        { text: 'Ornithine aminotransferase', why: 'Gyrate atrophy (no hyperammonemia).' },
        { text: 'NAGS', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Homocitrulline from lysine carbamoylation.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'An 8-month-old has failure to thrive and severe megaloblastic anemia that does not improve with B12 or folate. Ammonia is normal; urine orotic acid is very high. Best treatment?',
      choices: [
        { text: 'Uridine (bypasses the UMP synthase block)', why: 'Correct.' },
        { text: 'Sodium benzoate', why: 'No hyperammonemia.' },
        { text: 'Citrulline', why: 'OTC.' },
        { text: 'Carglumic acid', why: 'NAGS.' },
        { text: 'More folate', why: 'Already failed.' },
      ],
      answer: 0,
      explanation: 'Hereditary orotic aciduria.',
      omm: false,
      beyondLecture: true,
    },
  ],
};
