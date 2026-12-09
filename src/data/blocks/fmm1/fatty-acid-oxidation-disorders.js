// Source: FMM1/Biochemistry.zip › Fatty Acid Oxidation - disorders (Wednesday 8-19 11AM).pptx — Amanda Parker (19 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const mapSvg = `
<svg viewBox="0 0 680 380" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Where each fatty acid oxidation disorder blocks the pathway: OCTN2 carnitine transporter in kidney and muscle (primary carnitine deficiency), CPT I, CPT II (CPT II deficiency), MCAD in beta-oxidation, peroxisomal ABCD1 transporter for very-long-chain fatty acids (X-linked adrenoleukodystrophy) and peroxisomal alpha-oxidation of phytanic acid (Refsum disease)">
<style>
.fd-t{fill:var(--ink);font-size:13px;font-weight:700}
.fd-s{fill:var(--muted);font-size:11px}
.fd-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.fd-m{fill:var(--ink);font-size:12px}
.fd-k{fill:var(--paper);font-size:11px;font-weight:700}
.fd-box{stroke:var(--line);stroke-width:1.2}
</style>
<defs><marker id="fd-a" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 Z" fill="var(--ink)"/></marker></defs>
<text class="fd-t" x="340" y="18" text-anchor="middle">Fatty acid oxidation disorders: where each block sits</text>
<rect class="fd-box" x="20" y="34" width="190" height="56" rx="10" fill="var(--fill4)"/>
<text class="fd-b" x="115" y="52" text-anchor="middle">Kidney tubule, muscle</text>
<text class="fd-s" x="115" y="68" text-anchor="middle">OCTN2 takes carnitine into cells</text>
<text class="fd-s" x="115" y="82" text-anchor="middle">and reabsorbs it from urine</text>
<circle cx="214" cy="36" r="11" fill="var(--c1)"/><text class="fd-k" x="214" y="40" text-anchor="middle">1</text>
<text class="fd-m" x="270" y="56">Long-chain FA → acyl-CoA</text>
<line x1="340" y1="64" x2="340" y2="94" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#fd-a)"/>
<text class="fd-s" x="350" y="84">CPT I (+ carnitine)</text>
<circle cx="480" cy="80" r="11" fill="var(--c4)"/><text class="fd-k" x="480" y="84" text-anchor="middle">2</text>
<text class="fd-m" x="340" y="110" text-anchor="middle">Acylcarnitine</text>
<line x1="340" y1="118" x2="340" y2="148" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#fd-a)"/>
<text class="fd-s" x="350" y="136">translocase, then CPT II</text>
<circle cx="490" cy="132" r="11" fill="var(--c1)"/><text class="fd-k" x="490" y="136" text-anchor="middle">3</text>
<rect class="fd-box" x="220" y="152" width="240" height="96" rx="10" fill="var(--fill1)"/>
<text class="fd-b" x="340" y="170" text-anchor="middle">MITOCHONDRIAL MATRIX</text>
<text class="fd-m" x="340" y="190" text-anchor="middle">Acyl-CoA → β-oxidation</text>
<text class="fd-s" x="340" y="206" text-anchor="middle">VLCAD · LCAD · MCAD · SCAD</text>
<circle cx="440" cy="202" r="11" fill="var(--c1)"/><text class="fd-k" x="440" y="206" text-anchor="middle">4</text>
<text class="fd-s" x="340" y="226" text-anchor="middle">→ acetyl-CoA → ketones (liver), TCA</text>
<text class="fd-s" x="340" y="240" text-anchor="middle">medium chains (C6–C12) enter without carnitine</text>
<rect class="fd-box" x="456" y="270" width="210" height="96" rx="10" fill="var(--fill2)"/>
<text class="fd-b" x="561" y="288" text-anchor="middle">PEROXISOME</text>
<text class="fd-s" x="486" y="306">VLCFA (> C22) via ABCD1</text>
<circle cx="470" cy="302" r="10" fill="var(--c4)"/><text class="fd-k" x="470" y="306" text-anchor="middle">5</text>
<text class="fd-s" x="486" y="322">β-oxidized to C6–C8 → mito</text>
<text class="fd-s" x="486" y="340">phytanic acid: α-oxidation</text>
<circle cx="470" cy="336" r="10" fill="var(--c4)"/><text class="fd-k" x="470" y="340" text-anchor="middle">6</text>
<text class="fd-s" x="486" y="356">(phytanoyl-CoA hydroxylase)</text>
<text class="fd-b" x="20" y="276">Defects</text>
<text class="fd-s" x="20" y="294">1 Primary carnitine deficiency (OCTN2)</text>
<text class="fd-s" x="20" y="310">2 CPT I deficiency (beyond lecture)</text>
<text class="fd-s" x="20" y="326">3 CPT II deficiency</text>
<text class="fd-s" x="20" y="342">4 MCAD deficiency (most common)</text>
<text class="fd-s" x="20" y="358">5 X-linked adrenoleukodystrophy · 6 Refsum</text>
</svg>`

const hypoSvg = `
<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Why a fatty acid oxidation defect causes hypoketotic hypoglycemia, hyperammonemia and fatty liver during fasting">
<style>
.hk-t{fill:var(--ink);font-size:13px;font-weight:700}
.hk-s{fill:var(--muted);font-size:11px}
.hk-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.hk-box{stroke:var(--line);stroke-width:1.2}
</style>
<defs><marker id="hk-a" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 Z" fill="var(--ink)"/></marker></defs>
<text class="hk-t" x="340" y="18" text-anchor="middle">Fasting + blocked β-oxidation in the liver</text>
<rect class="hk-box" x="240" y="32" width="200" height="40" rx="10" fill="var(--fill2)"/>
<text class="hk-b" x="340" y="50" text-anchor="middle">Glycogen gone; fat must fuel</text>
<text class="hk-s" x="340" y="65" text-anchor="middle">but acetyl-CoA, ATP, NADH ↓</text>
<line x1="270" y1="72" x2="110" y2="106" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#hk-a)"/>
<line x1="320" y1="72" x2="270" y2="106" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#hk-a)"/>
<line x1="380" y1="72" x2="430" y2="106" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#hk-a)"/>
<line x1="420" y1="72" x2="580" y2="106" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#hk-a)"/>
<rect class="hk-box" x="14" y="108" width="156" height="150" rx="10" fill="var(--fill1)"/>
<text class="hk-b" x="92" y="126" text-anchor="middle">HYPOKETOTIC</text>
<text class="hk-s" x="92" y="144" text-anchor="middle">no acetyl-CoA</text>
<text class="hk-s" x="92" y="158" text-anchor="middle">→ no ketone bodies</text>
<text class="hk-s" x="92" y="176" text-anchor="middle">(the key clue: low</text>
<text class="hk-s" x="92" y="190" text-anchor="middle">ketones despite</text>
<text class="hk-s" x="92" y="204" text-anchor="middle">hypoglycemia)</text>
<rect class="hk-box" x="180" y="108" width="156" height="150" rx="10" fill="var(--fill3)"/>
<text class="hk-b" x="258" y="126" text-anchor="middle">HYPOGLYCEMIA</text>
<text class="hk-s" x="258" y="144" text-anchor="middle">gluconeogenesis lacks</text>
<text class="hk-s" x="258" y="158" text-anchor="middle">ATP and NADH, and</text>
<text class="hk-s" x="258" y="172" text-anchor="middle">acetyl-CoA to activate</text>
<text class="hk-s" x="258" y="186" text-anchor="middle">pyruvate carboxylase;</text>
<text class="hk-s" x="258" y="200" text-anchor="middle">tissues burn glucose</text>
<text class="hk-s" x="258" y="214" text-anchor="middle">without fat/ketones</text>
<rect class="hk-box" x="346" y="108" width="156" height="150" rx="10" fill="var(--fill4)"/>
<text class="hk-b" x="424" y="126" text-anchor="middle">HYPERAMMONEMIA</text>
<text class="hk-s" x="424" y="144" text-anchor="middle">urea cycle needs ATP</text>
<text class="hk-s" x="424" y="158" text-anchor="middle">and N-acetylglutamate</text>
<text class="hk-s" x="424" y="172" text-anchor="middle">(made from acetyl-CoA)</text>
<text class="hk-s" x="424" y="186" text-anchor="middle">to activate CPS I</text>
<rect class="hk-box" x="512" y="108" width="156" height="150" rx="10" fill="var(--fill5)"/>
<text class="hk-b" x="590" y="126" text-anchor="middle">FATTY LIVER</text>
<text class="hk-s" x="590" y="144" text-anchor="middle">unused fatty acids</text>
<text class="hk-s" x="590" y="158" text-anchor="middle">re-esterified to TAG</text>
<text class="hk-s" x="590" y="172" text-anchor="middle">→ hepatomegaly,</text>
<text class="hk-s" x="590" y="186" text-anchor="middle">↑ AST/ALT,</text>
<text class="hk-s" x="590" y="200" text-anchor="middle">encephalopathy</text>
<text class="hk-s" x="590" y="214" text-anchor="middle">(Reye-like)</text>
</svg>`

export default {
  summary: [
    'Fatty acid oxidation disorders (FAODs) show up during **fasting, illness or prolonged exercise**, when the body must switch from glucose to fat. The liver picture is **hypoketotic hypoglycemia** with lethargy, **hyperammonemia**, ↑ transaminases and **hepatomegaly (fatty liver)**; the muscle picture is weakness, **rhabdomyolysis** and **cardiomyopathy**.',
    '**Primary carnitine deficiency:** **OCTN2** transporter defect → carnitine lost in urine → **low free carnitine AND low acylcarnitines**; hypoketotic hypoglycemia, encephalopathy, **cardiomyopathy**, weakness. **Treat with carnitine.**',
    '**CPT II deficiency:** **low free carnitine, HIGH long-chain acylcarnitines**. Adult myopathic form: **exercise-induced muscle pain and rhabdomyolysis with red-brown urine** (most common inherited cause of recurrent myoglobinuria), triggered by fasting, illness, cold. Treat with **high-carb, low-fat diet, avoid fasting, MCT oil, triheptanoin**.',
    '**MCAD deficiency** (most common FAOD, ~1/17,000): toddler after a fasting illness with **hypoketotic hypoglycemia**, **↑ C8 octanoylcarnitine**, **dicarboxylic aciduria** (ω-oxidation) and **acylglycines**. Avoid fasting; give glucose promptly when ill.',
    '**Refsum disease** (peroxisomal **α-oxidation**, phytanoyl-CoA hydroxylase): **phytanic acid** ↑ → retinitis pigmentosa, anosmia, deafness, peripheral neuropathy, ataxia. **X-linked adrenoleukodystrophy** (peroxisomal **ABCD1** transporter): **VLCFA** ↑ in white matter, adrenal cortex, testes → boys with behavioral decline, demyelination and **adrenal insufficiency**.',
  ],
  sections: [
    {
      id: 'why-fasting',
      title: 'Why these disorders appear during fasting',
      nodes: [
        {
          type: 'p',
          text: 'The lecture\'s challenge question: **why is a disorder of using fatty acids most likely to affect patients during a fast?** After a meal, cells run on glucose and insulin suppresses fat oxidation, so the defect is silent. Once liver glycogen runs out (hours in an infant, ~24 h in an adult), **fatty acids must become the main fuel** for muscle and heart, and the liver must turn them into **acetyl-CoA** for **ketones** and for the **ATP, NADH and pyruvate carboxylase activation** that gluconeogenesis needs. A block in fat oxidation therefore fails **exactly when it is needed**. Illness (vomiting, poor intake, fever raising energy needs), prolonged exercise and cold all create the same demand.',
        },
        { type: 'svg', title: 'Where the blocks are', svg: mapSvg },
        { type: 'svg', title: 'What a liver block causes', svg: hypoSvg },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Hypoketotic hypoglycemia: the FAOD signature',
          text: 'Normal fasting hypoglycemia comes with **high ketones**. **Low glucose + low ketones** means either too much insulin (insulinoma, sulfonylurea, high C-peptide) or a **fatty acid oxidation / ketogenesis defect** (normal insulin). Check **plasma acylcarnitine profile** and **free carnitine**, and **urine organic acids**. These disorders are on the **newborn screen** (tandem mass spectrometry).',
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Lab patterns (lecture list)',
          head: ['Disorder', 'Free carnitine', 'Acylcarnitines', 'Other'],
          rows: [
            ['**Primary carnitine deficiency**', '**Very low** (< 5 μM; normal 25–50); high in urine', '**Low** long-chain (C16, C18)', 'Hypoketotic hypoglycemia, cardiomyopathy'],
            ['**CPT II deficiency**', 'Low (secondary)', '**High long-chain**', 'CK ↑↑, myoglobinuria'],
            ['**MCAD deficiency**', 'Low-normal (secondary)', '**High medium-chain (C8 octanoylcarnitine)**', '**Dicarboxylic aciduria**, urine **acylglycines**'],
            ['**Refsum disease**', 'Normal', 'Normal', '**Phytanic acid ↑** (branched-chain)'],
            ['**X-linked ALD**', 'Normal', 'Normal', '**VLCFA ↑** (C24:0, C26:0; C26:C22 ratio)'],
          ],
        },
      ],
    },
    {
      id: 'carnitine',
      title: 'Primary (systemic) carnitine deficiency',
      nodes: [
        {
          type: 'p',
          text: '**Cause:** a defect in the **OCTN2** carnitine transporter in the **apical membrane of renal tubular cells** (and in muscle and heart). The kidney can\'t reabsorb filtered carnitine, so it is **lost in urine**, and muscle and heart can\'t take it up. **Problem:** without carnitine, **long-chain fatty acids can\'t enter mitochondria** → ↓ β-oxidation, ↓ ketogenesis.',
        },
        {
          type: 'list',
          items: [
            '**Labs:** **high urine carnitine**; **low blood carnitine** (free carnitine < 5 μM; normal 25–50 μM); **low long-chain acylcarnitines** (C16, C18) because nothing is being esterified to carnitine; long-chain acyl-CoAs build up in the cytosol.',
            '**Symptoms:** **hypoketotic hypoglycemia with encephalopathy**, **cardiomyopathy**, confusion, **muscle weakness**; often hepatomegaly and hyperammonemia.',
            '**Trigger:** **fasting** or illness such as viral infections.',
            '**Treatment:** **carnitine supplements** (response is often dramatic, including reversal of cardiomyopathy) and avoiding prolonged fasting.',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Lecture case: differential',
          text: 'A 10-month-old becomes lethargic during a viral illness with poor intake. **Hepatomegaly, weakness, early cardiomyopathy.** Free carnitine 4 μmol/L, long-chain acylcarnitines markedly decreased, glucose 38, **ketones undetectable**, ammonia 115, AST/ALT ~200. Differential (lecturer\'s notes): **acute hypoglycemia, hyperammonemia, LCHAD deficiency** (and other FAODs, urea cycle disorders, Reye syndrome). OCTN2 testing confirmed primary carnitine deficiency; carnitine and avoiding fasting fixed it.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Primary vs secondary carnitine deficiency',
          text: '**Primary** = transporter defect (OCTN2), **acylcarnitines low**. **Secondary** = carnitine lost as acylcarnitines in other FAODs and organic acidemias, or from **valproate**, **hemodialysis**, malnutrition, liver disease, prematurity: here **acylcarnitines are high or the cause is evident**. Treating the cause matters more than giving carnitine.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'cpt2',
      title: 'CPT II deficiency',
      nodes: [
        {
          type: 'p',
          text: '**CPT II** frees long-chain acyl-CoA inside the matrix. When it is deficient, long-chain **acylcarnitines are made by CPT I but can\'t be converted back**, so they **accumulate** (high long-chain acylcarnitines), tying up carnitine (**low free carnitine: secondary deficiency**).',
        },
        {
          type: 'table',
          title: 'Forms by onset (residual activity)',
          head: ['Form', 'Features'],
          rows: [
            ['**Lethal neonatal**', 'Hypoketotic hypoglycemia, liver failure, cardiomyopathy, brain and kidney malformations'],
            ['**Severe infantile** (hepatocardiomuscular)', 'Hypoketotic hypoglycemia, liver failure, cardiomyopathy, arrhythmia'],
            ['**Myopathic** (adolescent/adult; most common)', '**Muscle weakness, myalgia, exercise intolerance, red-brown urine** (rhabdomyolysis → **myoglobinuria**); a **frequent cause of hereditary myoglobinuria**'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Lecture case',
          text: 'A 22-year-old athlete has recurrent severe muscle pain, weakness and **dark urine after prolonged exercise**, especially when **fasting, ill, cold** or stressed; healthy between attacks. During an attack: carnitine normal to mildly low, **long-chain acylcarnitines high**, glucose and ketones low, ammonia and AST/ALT up, **CK markedly elevated**, **myoglobinuria**.',
        },
        {
          type: 'list',
          title: 'Treatment and the lecture\'s challenge questions',
          items: [
            '**High-carbohydrate, low-fat diet; avoid fasting.** Why? Carbohydrate keeps insulin up and glycogen full, so muscle and liver run on glucose and never have to rely on the blocked long-chain pathway.',
            '**Give fats that don\'t require CPT II**: **medium-chain triglycerides** (< C14; natural sources **coconut and palm kernel oil**). Why? **Medium-chain FAs cross into the matrix without carnitine** and are activated there by medium-chain acyl-CoA synthetase, bypassing CPT I and II.',
            '**Triheptanoin** (synthetic **odd-chain C7** triglyceride): yields acetyl-CoA **plus propionyl-CoA → succinyl-CoA**, which **refills the TCA cycle (anaplerotic)**.',
          ],
        },
        { type: 'slide', n: 7, caption: 'CPT II deficiency: high long-chain acylcarnitines, low free carnitine; triheptanoin structure.', identify: ['High long-chain acylcarnitines', 'Secondary carnitine deficiency', 'MCT oil bypasses CPT II', 'Triheptanoin: odd-chain (C7), anaplerotic'] },
        {
          type: 'table',
          title: 'CPT II vs McArdle: both give exercise rhabdomyolysis',
          head: ['', 'CPT II deficiency', 'McArdle (GSD V)'],
          rows: [
            ['Fuel that fails', '**Long-chain fat**', '**Muscle glycogen**'],
            ['When symptoms start', 'After **prolonged** exercise (hours), worse with fasting, illness, cold', 'Within **minutes** of intense exercise'],
            ['Second wind', 'No', '**Yes**'],
            ['Lactate with exercise', 'Normal rise', '**Flat**'],
            ['Between attacks', 'Usually normal CK', 'Often elevated CK'],
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'mcad',
      title: 'MCAD deficiency',
      nodes: [
        {
          type: 'p',
          text: 'MCAD catalyzes **step 1 of β-oxidation** (FAD-linked dehydrogenation) for **medium-chain** acyl-CoAs (C4–C12). Long-chain FAs are shortened normally until they reach medium length, then the spiral stalls. **Medium-chain acyl-CoAs pile up** and are diverted:',
        },
        {
          type: 'list',
          items: [
            'Transferred to carnitine → **elevated medium-chain acylcarnitines**, especially **C8 octanoylcarnitine** (newborn screen marker).',
            '**Conjugated to glycine** → **medium-chain acylglycines** in urine (e.g., hexanoylglycine, suberylglycine). (The slide\'s "glycine deportation" means glycine conjugation.)',
            '**ω-oxidation** in the ER of liver and kidney (normally minor for C10–C12) is **upregulated** → **dicarboxylic acids** → **dicarboxylic aciduria**.',
            '**Fat accumulation in the liver.**',
          ],
        },
        { type: 'slide', n: 13, caption: 'ω-Oxidation: upregulated in MCAD deficiency, producing dicarboxylic acids.', identify: ['Oxidation starts at the ω (last) carbon', 'ER of liver and kidney', 'Dicarboxylic acids excreted in urine'] },
        {
          type: 'list',
          title: 'Clinical',
          items: [
            '**Most common genetic defect in fatty acid catabolism** (~1 in 17,000).',
            'High **mortality in early childhood** at the first crisis (the lecture cites 25–60%; newborn screening has greatly reduced it).',
            'Typical: **3–24 months** old, after a **viral illness with vomiting and poor intake** → lethargy, **hypoketotic hypoglycemia**, hepatomegaly, hyperammonemia; can mimic **Reye syndrome** or **sudden infant death**.',
            '**Treatment:** a low-fat, high-carbohydrate diet gives a good prognosis; **avoid prolonged fasting**; **prompt glucose** (IV dextrose if needed) during illness.',
            { text: 'Do **not** use MCT oil in MCAD deficiency: medium chains are exactly what can\'t be oxidized.', beyondLecture: true },
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Lecture case',
          text: '14-month-old, lethargic after viral gastroenteritis with 24 h of vomiting and poor intake; somnolent, mildly enlarged liver. Glucose 32 mg/dL, **ketones low/absent**, ammonia and AST/ALT elevated, **plasma C8 octanoylcarnitine markedly elevated**, **urine dicarboxylic acids and acylglycines elevated**.',
        },
      ],
    },
    {
      id: 'peroxisome',
      title: 'Peroxisomal disorders: Refsum and X-ALD',
      nodes: [
        {
          type: 'p',
          text: '**Refsum disease:** defect in **peroxisomal phytanoyl-CoA hydroxylase**, the first step of **α-oxidation**. **Phytanic acid**, a branched-chain FA from **dairy, ruminant meat (beef, lamb) and fatty fish**, can\'t undergo β-oxidation because a methyl group sits on its β-carbon. It accumulates in plasma and tissues. Per the lecture, phytanic acid **inhibits ATP synthase**, leading to neurological damage.',
        },
        {
          type: 'list',
          items: [
            '**Retinitis pigmentosa** (night blindness → blindness), **anosmia** (loss of smell), **deafness**.',
            '**Peripheral neuropathy** and **cerebellar ataxia**.',
            { text: 'Also ichthyosis, cardiac arrhythmias, short metacarpals/metatarsals.', beyondLecture: true },
            '**Labs:** **markedly elevated plasma phytanic acid**; VLCFA, glucose and ketones normal.',
            { text: '**Treatment:** restrict dietary phytanic acid (dairy, ruminant fat); plasmapheresis for acute crises.', beyondLecture: true },
          ],
        },
        { type: 'slide', n: 15, caption: 'Refsum disease: α-oxidation block; retinitis pigmentosa.', identify: ['Phytanic acid (branched)', 'Phytanoyl-CoA hydroxylase (peroxisome)', 'Retinitis pigmentosa on fundoscopy'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Lecture case',
          text: '16-year-old with progressive gait difficulty, **worsening night vision**, numb hands and feet; **peripheral neuropathy, cerebellar ataxia, retinitis pigmentosa**; diet rich in **dairy and red meat**; **plasma phytanic acid markedly elevated**.',
        },
        {
          type: 'p',
          text: '**X-linked adrenoleukodystrophy (X-ALD):** defect in **ABCD1**, the **peroxisomal membrane transporter** that imports **very-long-chain fatty acids** for β-oxidation. VLCFA (C24:0, C26:0) can\'t enter the peroxisome and **accumulate in CNS white matter, adrenal cortex and testes**.',
        },
        {
          type: 'list',
          items: [
            '**Behavioral changes** (ADHD-like inattention), declining school performance, **vision and hearing impairment**, **spasticity**, **seizures**, **dementia**.',
            '**Adrenal insufficiency**: fatigue, weight loss, **hypotension**, **hyperpigmentation** (high ACTH).',
            '**Labs:** **VLCFA ↑** (C24:0, C26:0, ↑ C26:C22 ratio); **low morning cortisol**, **markedly high ACTH**; MRI: **symmetric parieto-occipital white-matter demyelination**.',
            { text: 'Treatment: **adrenal steroid replacement**; **hematopoietic stem cell transplant** (or gene therapy) if done **early** in cerebral disease; now on many newborn screens. Women carriers can develop adult myelopathy.', beyondLecture: true },
          ],
        },
        { type: 'slide', n: 17, caption: 'X-linked adrenoleukodystrophy: VLCFA can\'t enter the peroxisome.', identify: ['ABCD1 peroxisomal transporter (defective)', 'VLCFA-CoA accumulates', 'White matter, adrenal cortex, testes'] },
      ],
    },
    {
      id: 'review',
      title: 'Lecture practice question',
      nodes: [
        {
          type: 'p',
          text: 'A 22-year-old student has eaten almost nothing for 48 hours while studying. Plasma free fatty acids are high, hepatic β-oxidation is increased, insulin is low, glucagon is high, and the liver is producing large amounts of ketones. **Which enzyme most likely has increased activity?** Choices: acetyl-CoA carboxylase, **CPT I**, HMG-CoA reductase, HMG-CoA lyase, fatty acid synthase.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Answer: CPT I',
          text: 'Low insulin/high glucagon → PKA/AMPK **inactivate acetyl-CoA carboxylase** → **malonyl-CoA falls** → **CPT I is released** from inhibition, the regulated rate-limiting step of fat oxidation. ACC and fatty acid synthase are fed-state (lipogenic) enzymes; HMG-CoA reductase makes cholesterol (insulin promotes it). HMG-CoA lyase does carry more flux during ketogenesis, but it isn\'t the regulated step; the rate-limiting ketogenic enzyme is **HMG-CoA synthase**.',
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Why do fatty acid oxidation disorders typically present during fasting or illness?',
      choices: [
        { text: 'Insulin rises during fasting and blocks fat oxidation', why: 'Insulin falls during fasting.' },
        { text: 'Once glycogen is depleted, fat must supply fuel and liver acetyl-CoA, so a block in fat oxidation becomes critical', why: 'Correct.' },
        { text: 'Fasting increases carnitine synthesis beyond what cells can use', why: 'Carnitine supply isn\'t the trigger.' },
        { text: 'Ketones are toxic in these patients', why: 'The problem is too few ketones.' },
        { text: 'Glucose transport stops during fasting', why: 'GLUTs keep working; glucose supply is what falls.' },
      ],
      answer: 1,
      explanation: 'After glycogen runs out, **fat oxidation must supply ATP and acetyl-CoA** (ketones, gluconeogenesis). A blocked pathway fails exactly then.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Hypoketotic hypoglycemia in a fatty acid oxidation disorder occurs partly because:',
      choices: [
        { text: 'Too much insulin is secreted', why: 'Insulin is appropriately low; that is how you separate FAODs from hyperinsulinism.' },
        { text: 'Liver acetyl-CoA is too low to make ketones and to activate pyruvate carboxylase for gluconeogenesis', why: 'Correct.' },
        { text: 'Glycogen stores are excessive', why: 'Glycogen is depleted in fasting.' },
        { text: 'Ketones are excreted too quickly', why: 'Ketones aren\'t made in the first place.' },
        { text: 'Glucagon is absent', why: 'Glucagon is high; it just can\'t drive a blocked pathway.' },
      ],
      answer: 1,
      explanation: 'No acetyl-CoA → **no ketones**; gluconeogenesis lacks **ATP, NADH and acetyl-CoA** (pyruvate carboxylase activator); tissues burn glucose instead of fat.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Primary carnitine deficiency is caused by a defect in:',
      choices: [
        { text: 'CPT I', why: 'CPT I deficiency raises free carnitine and has a different presentation.' },
        { text: 'The OCTN2 carnitine transporter in the renal tubule and muscle', why: 'Correct. Carnitine is wasted in urine.' },
        { text: 'MCAD', why: 'MCAD deficiency gives high C8 acylcarnitine.' },
        { text: 'Lysine synthesis', why: 'Lysine is essential; carnitine synthesis isn\'t the defect.' },
        { text: 'ABCD1', why: 'X-ALD.' },
      ],
      answer: 1,
      explanation: '**OCTN2** loss → urinary carnitine wasting → **low free and low acylcarnitines** → long-chain FAs can\'t enter mitochondria.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which acylcarnitine pattern distinguishes CPT II deficiency from primary carnitine deficiency?',
      choices: [
        { text: 'CPT II: low long-chain acylcarnitines', why: 'That is primary carnitine deficiency.' },
        { text: 'CPT II: high long-chain acylcarnitines with low free carnitine', why: 'Correct. Acylcarnitines form but can\'t be converted back.' },
        { text: 'CPT II: high C8 octanoylcarnitine', why: 'MCAD.' },
        { text: 'CPT II: high phytanic acid', why: 'Refsum.' },
        { text: 'They have identical profiles', why: 'The acylcarnitine levels are opposite.' },
      ],
      answer: 1,
      explanation: '**Primary carnitine deficiency: low/low. CPT II: low free, HIGH long-chain acylcarnitines.**',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'The most common presentation of CPT II deficiency in adults is:',
      choices: [
        { text: 'Neonatal liver failure', why: 'The lethal neonatal form is rare.' },
        { text: 'Exercise-induced myalgia and rhabdomyolysis with red-brown urine', why: 'Correct. Myopathic form.' },
        { text: 'Retinitis pigmentosa', why: 'Refsum.' },
        { text: 'Adrenal insufficiency', why: 'X-ALD.' },
        { text: 'Cherry-red macula', why: 'Lipid storage diseases.' },
      ],
      answer: 1,
      explanation: 'Adult **myopathic CPT II**: attacks after prolonged exercise, fasting, cold or illness; a frequent cause of **hereditary myoglobinuria**.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Why can medium-chain triglycerides be used as fuel in CPT II deficiency?',
      choices: [
        { text: 'They are converted to glucose', why: 'Even-chain MCFAs yield acetyl-CoA, not glucose.' },
        { text: 'Medium-chain FAs enter the mitochondrial matrix without carnitine, bypassing CPT I and II', why: 'Correct.' },
        { text: 'They inhibit CPT I', why: 'Not the mechanism.' },
        { text: 'They are oxidized in peroxisomes', why: 'They\'re oxidized in mitochondria.' },
        { text: 'They raise insulin', why: 'Not the reason they help.' },
      ],
      answer: 1,
      explanation: 'MCFAs (< C14) cross without the shuttle and are activated in the matrix by medium-chain acyl-CoA synthetase.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Triheptanoin is useful in long-chain FAODs because, in addition to acetyl-CoA, it produces:',
      choices: [
        { text: 'Malonyl-CoA', why: 'Malonyl-CoA comes from ACC, not triheptanoin.' },
        { text: 'Propionyl-CoA, which becomes succinyl-CoA and refills the TCA cycle (anaplerosis)', why: 'Correct. Odd-chain (C7).' },
        { text: 'Carnitine', why: 'It doesn\'t produce carnitine.' },
        { text: 'Phytanic acid', why: 'That\'s a branched-chain FA from the diet.' },
        { text: 'VLCFA', why: 'It is a medium, odd-chain fat.' },
      ],
      answer: 1,
      explanation: '**Odd-chain heptanoate** → acetyl-CoA + **propionyl-CoA** → succinyl-CoA (anaplerotic).',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'The most common inherited defect of fatty acid oxidation is deficiency of:',
      choices: [
        { text: 'CPT I', why: 'Rare.' },
        { text: 'MCAD', why: 'Correct. ~1 in 17,000.' },
        { text: 'VLCAD', why: 'Less common.' },
        { text: 'OCTN2', why: 'Less common.' },
        { text: 'Phytanoyl-CoA hydroxylase', why: 'Refsum is rare.' },
      ],
      answer: 1,
      explanation: '**MCAD deficiency** is the most common FAOD.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Dicarboxylic aciduria in MCAD deficiency results from:',
      choices: [
        { text: 'Increased β-oxidation in peroxisomes', why: 'Not the source of dicarboxylic acids.' },
        { text: 'Upregulated ω-oxidation of accumulated medium-chain FAs in the ER', why: 'Correct.' },
        { text: 'α-Oxidation of phytanic acid', why: 'Refsum pathway.' },
        { text: 'Increased ketone synthesis', why: 'Ketones are low.' },
        { text: 'Renal tubular dysfunction', why: 'The acids come from ω-oxidation, not kidney damage.' },
      ],
      answer: 1,
      explanation: 'Backed-up medium-chain FAs are oxidized at the **ω end** → **dicarboxylic acids** in urine.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Which plasma marker is characteristically elevated in MCAD deficiency?',
      choices: [
        { text: 'C26:0 VLCFA', why: 'X-ALD.' },
        { text: 'Phytanic acid', why: 'Refsum.' },
        { text: 'C8 octanoylcarnitine', why: 'Correct.' },
        { text: 'Free carnitine', why: 'Free carnitine tends to be low (secondary).' },
        { text: 'β-Hydroxybutyrate', why: 'Ketones are low (hypoketotic).' },
      ],
      answer: 2,
      explanation: '**C8 octanoylcarnitine** is the MCAD marker on newborn screening.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Refsum disease results from a defect in:',
      choices: [
        { text: 'Peroxisomal α-oxidation (phytanoyl-CoA hydroxylase)', why: 'Correct.' },
        { text: 'Mitochondrial MCAD', why: 'MCAD deficiency.' },
        { text: 'The ABCD1 peroxisomal transporter', why: 'X-ALD.' },
        { text: 'Lysosomal sphingomyelinase', why: 'Niemann-Pick.' },
        { text: 'The OCTN2 transporter', why: 'Primary carnitine deficiency.' },
      ],
      answer: 0,
      explanation: 'Branched **phytanic acid** needs **α-oxidation** first; the hydroxylase defect → phytanic acid accumulation.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'In X-linked adrenoleukodystrophy, VLCFA accumulate because:',
      choices: [
        { text: 'Mitochondrial CPT I can\'t transport them', why: 'VLCFA are normally handled by peroxisomes, not CPT I.' },
        { text: 'The ABCD1 peroxisomal membrane transporter can\'t import them', why: 'Correct.' },
        { text: 'Lysosomes can\'t degrade them', why: 'Not a lysosomal disease.' },
        { text: 'They are overproduced by the adrenal gland', why: 'The defect is degradation.' },
        { text: 'MCAD is deficient', why: 'MCAD handles medium chains.' },
      ],
      answer: 1,
      explanation: '**ABCD1** defect → **VLCFA** build up in white matter, **adrenal cortex** and testes.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 10-month-old becomes lethargic during a viral illness with poor oral intake. He has hepatomegaly, generalized weakness and a dilated heart on echo. Glucose is 38 mg/dL, serum ketones are undetectable, ammonia 115 μmol/L, AST/ALT about 200 U/L. Plasma free carnitine is 4 μmol/L and long-chain acylcarnitines are markedly decreased. Urine carnitine is high. What is the most appropriate long-term treatment?',
      choices: [
        { text: 'Oral L-carnitine supplementation and avoiding prolonged fasting', why: 'Correct. Primary carnitine deficiency (OCTN2).' },
        { text: 'Medium-chain triglyceride restriction', why: 'For MCAD deficiency.' },
        { text: 'Ketogenic diet', why: 'Would worsen a fat oxidation defect.' },
        { text: 'Enzyme replacement therapy', why: 'Not available or relevant.' },
        { text: 'Dietary phytanic acid restriction', why: 'For Refsum.' },
      ],
      answer: 0,
      explanation: 'Low free **and** low acylcarnitines with urinary wasting = **primary carnitine deficiency**. **Carnitine** replacement is curative for most symptoms.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 22-year-old cross-country runner has severe thigh pain and weakness and cola-colored urine after a 3-hour training run done before breakfast on a cold morning. He has had similar episodes during flu. CK is 48,000 U/L. Venous lactate rose normally during an exercise test. Plasma long-chain acylcarnitines are elevated. Which enzyme is deficient?',
      choices: [
        { text: 'Muscle glycogen phosphorylase', why: 'McArdle: symptoms within minutes, second wind, flat lactate.' },
        { text: 'Carnitine palmitoyltransferase II', why: 'Correct. Myopathic CPT II deficiency.' },
        { text: 'OCTN2', why: 'Would show low acylcarnitines.' },
        { text: 'MCAD', why: 'Toddlers with hypoketotic hypoglycemia; C8 acylcarnitine.' },
        { text: 'Glucose-6-phosphatase', why: 'Von Gierke: infant hypoglycemia.' },
      ],
      answer: 1,
      explanation: 'Rhabdomyolysis after **prolonged**, **fasting**, **cold** exercise or illness, **normal lactate rise**, **high long-chain acylcarnitines** = **CPT II deficiency**.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'The patient in the previous question asks why his dietitian wants him to eat carbohydrates before and during long runs. Which is the best explanation?',
      choices: [
        { text: 'Carbohydrate increases CPT II synthesis', why: 'Carbohydrate doesn\'t induce CPT II.' },
        { text: 'Carbohydrate keeps muscle running on glucose and glycogen so it doesn\'t need long-chain fat oxidation', why: 'Correct.' },
        { text: 'Carbohydrate is converted to medium-chain fatty acids', why: 'Not physiologically relevant.' },
        { text: 'Carbohydrate lowers CK directly', why: 'It prevents the rhabdomyolysis; it doesn\'t lower CK directly.' },
        { text: 'Carbohydrate supplies carnitine', why: 'Carnitine comes from meat/dairy and synthesis from lysine.' },
      ],
      answer: 1,
      explanation: 'Keeping insulin up and glycogen available avoids reliance on the **blocked long-chain pathway**. Add MCT or triheptanoin as fat sources that bypass CPT II.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 14-month-old has been vomiting with gastroenteritis for 24 hours and is now somnolent with mild hepatomegaly. Glucose is 32 mg/dL, ketones are absent, ammonia and transaminases are elevated. Plasma C8 octanoylcarnitine is markedly elevated, and urine shows dicarboxylic acids and acylglycines. Which recommendation is most important to prevent future episodes?',
      choices: [
        { text: 'Add MCT oil to the diet', why: 'Medium chains are what can\'t be oxidized in MCAD deficiency.' },
        { text: 'Avoid prolonged fasting and give glucose promptly during illness', why: 'Correct.' },
        { text: 'Start carnitine-free formula', why: 'Not the intervention.' },
        { text: 'High-fat ketogenic diet', why: 'Fat can\'t be fully oxidized; would precipitate crises.' },
        { text: 'Restrict phytanic acid', why: 'Refsum.' },
      ],
      answer: 1,
      explanation: '**MCAD deficiency**: avoid fasting, **prompt glucose** when ill (IV dextrose if vomiting); low-fat, high-carbohydrate diet.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'An 8-year-old boy has declining school performance over a year, inattentiveness, frequent falls, and worsening vision and hearing. Exam shows hyperpigmented skin and spasticity. Morning cortisol is low and ACTH is markedly elevated. MRI shows symmetric parieto-occipital white-matter demyelination. Which laboratory result would confirm the diagnosis?',
      choices: [
        { text: 'Elevated plasma C26:0 and C26:C22 ratio', why: 'Correct. VLCFA accumulation in X-ALD.' },
        { text: 'Elevated plasma phytanic acid', why: 'Refsum.' },
        { text: 'Elevated C8 octanoylcarnitine', why: 'MCAD.' },
        { text: 'Low plasma free carnitine', why: 'Primary carnitine deficiency.' },
        { text: 'Elevated urine sulfatides', why: 'Metachromatic leukodystrophy (no adrenal insufficiency).' },
      ],
      answer: 0,
      explanation: 'Boy with cerebral demyelination + **adrenal insufficiency** = **X-ALD**: **VLCFA (C24:0, C26:0) elevated**.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 16-year-old has progressive difficulty walking, worsening night vision and numbness in his hands and feet. He reports a diet rich in dairy and red meat and has lost his sense of smell. Exam shows peripheral neuropathy, cerebellar ataxia and retinitis pigmentosa. Which dietary change is most appropriate?',
      choices: [
        { text: 'Restrict phytanic acid (dairy, ruminant fat)', why: 'Correct. Refsum disease.' },
        { text: 'Increase medium-chain triglycerides', why: 'Doesn\'t address phytanic acid.' },
        { text: 'High-carbohydrate diet with frequent meals', why: 'For mitochondrial FAODs.' },
        { text: 'Galactose-free diet', why: 'For galactosemia.' },
        { text: 'Ketogenic diet', why: 'For GLUT1 deficiency.' },
      ],
      answer: 0,
      explanation: '**Refsum**: phytanoyl-CoA hydroxylase defect → **phytanic acid** from dairy and ruminant fat. Treat by **restricting dietary phytanic acid**.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 22-year-old medical student has eaten almost nothing for 48 hours while studying. Plasma free fatty acids are high, insulin is low, glucagon is high, and her liver is producing large amounts of ketone bodies. Which enzyme most likely has increased activity?',
      choices: [
        { text: 'Acetyl-CoA carboxylase', why: 'Inactivated by PKA/AMPK in fasting.' },
        { text: 'Carnitine palmitoyltransferase I', why: 'Correct. Malonyl-CoA falls, releasing CPT I.' },
        { text: 'HMG-CoA reductase', why: 'Cholesterol synthesis; insulin promotes it.' },
        { text: 'Fatty acid synthase', why: 'A fed-state lipogenic enzyme.' },
        { text: 'Glycogen synthase', why: 'Inactive in fasting.' },
      ],
      answer: 1,
      explanation: 'Fasting → ACC off → **malonyl-CoA ↓** → **CPT I** active → β-oxidation → ketogenesis. (Lecture practice question.)',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 2-year-old is brought in unresponsive after 18 hours of vomiting. Glucose is 25 mg/dL. Which pair of findings would most strongly point to a fatty acid oxidation disorder rather than an insulinoma or exogenous insulin?',
      choices: [
        { text: 'High insulin and high C-peptide', why: 'Points to endogenous hyperinsulinism (insulinoma).' },
        { text: 'High insulin and low C-peptide', why: 'Points to exogenous insulin.' },
        { text: 'Low (suppressed) insulin with low ketones', why: 'Correct. Hypoketotic hypoglycemia with appropriate insulin = FAOD/ketogenesis defect.' },
        { text: 'Low insulin with very high ketones', why: 'Normal fasting response (ketotic hypoglycemia).' },
        { text: 'High lactate and hepatomegaly with high uric acid', why: 'Suggests von Gierke.' },
      ],
      answer: 2,
      explanation: '**Low glucose + low ketones + low insulin** = the body is signaling correctly but can\'t oxidize fat. High insulin would also suppress ketones, so insulin level separates the two.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
