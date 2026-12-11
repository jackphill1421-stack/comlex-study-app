// Source: FMM4/Physiology_export (1).zip › Thyroid function.pptx — Robert A. Johnson, PhD (43 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const tfSvg = `<svg viewBox="0 0 680 440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Thyroid hormone synthesis in the follicular cell. 1: The sodium–iodide symporter (NIS) on the basolateral membrane traps iodide with two sodium ions (iodide trapping); it is blocked by perchlorate and pertechnetate and stimulated by TSH. 2: Pendrin carries iodide across the apical membrane into the colloid. 3: Thyroglobulin, made in the rough ER and Golgi, is secreted into the colloid. 4: Thyroid peroxidase with hydrogen peroxide oxidizes iodide, iodinates tyrosine residues of thyroglobulin to MIT and DIT (organification), and couples them: DIT plus DIT forms T4, MIT plus DIT forms T3. PTU and methimazole inhibit thyroid peroxidase. Large iodide doses transiently block organification (Wolff–Chaikoff effect). 5: Colloid is taken back up by endocytosis. 6: Lysosomal proteolysis releases T4 and T3; deiodinase recycles iodide from leftover MIT and DIT. 7: T4 (about 90 percent) and T3 leave the basolateral membrane (MCT8) into blood, where they bind thyroxine-binding globulin, transthyretin and albumin; only a tiny free fraction is active. TSH acts through a Gs-coupled receptor to stimulate every step and gland growth. In tissues, 5-prime deiodinases (D1, D2) convert T4 to active T3, and D3 makes inactive reverse T3; PTU, propranolol, glucocorticoids, amiodarone and severe illness reduce T4 to T3 conversion.">
<style>.tf-t{fill:var(--ink);font-size:13px;font-weight:700}.tf-h{fill:var(--ink);font-size:10.5px;font-weight:700}.tf-v{fill:var(--ink);font-size:10px}.tf-s{fill:var(--muted);font-size:9.5px}.tf-d{fill:var(--c1);font-size:9.5px;font-weight:700}.tf-n{fill:var(--paper);font-size:10px;font-weight:700}</style>
<defs><marker id="tf-ar" viewBox="0 0 8 8" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker><marker id="tf-bar" viewBox="0 0 8 8" markerWidth="9" markerHeight="9" refX="4" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M4,0 L4,8" stroke="var(--c1)" stroke-width="2.4"/></marker></defs>
<text class="tf-t" x="340" y="18" text-anchor="middle">Thyroid follicular cell: trap, organify, couple, store, release</text>
<text class="tf-s" x="75" y="40" text-anchor="middle">BLOOD</text>
<rect x="165" y="44" width="260" height="290" rx="14" fill="var(--fill2)" stroke="var(--c2)" stroke-width="1.5"/>
<text class="tf-h" x="295" y="62" text-anchor="middle">FOLLICULAR CELL</text>
<rect x="445" y="44" width="225" height="290" rx="40" fill="var(--fill5)" stroke="var(--c5)" stroke-width="1.5"/>
<text class="tf-h" x="557" y="62" text-anchor="middle">COLLOID (lumen)</text>
<rect x="153" y="80" width="24" height="26" rx="5" fill="var(--paper)" stroke="var(--c3)" stroke-width="1.7"/>
<line x1="80" y1="93" x2="150" y2="93" stroke="var(--c3)" stroke-width="1.5" marker-end="url(#tf-ar)"/>
<text class="tf-h" x="12" y="86" text-anchor="start">2Na⁺ + I⁻</text>
<text class="tf-s" x="12" y="100" text-anchor="start">NIS ("trap")</text>
<text class="tf-d" x="12" y="116" text-anchor="start">⊣ perchlorate,</text>
<text class="tf-d" x="12" y="128" text-anchor="start">pertechnetate</text>
<circle cx="190" cy="93" r="8" fill="var(--c2)"/>
<text class="tf-n" x="190" y="96.5" text-anchor="middle">1</text>
<line x1="202" y1="93" x2="432" y2="93" stroke="var(--c3)" stroke-width="1.4" stroke-dasharray="4 2" marker-end="url(#tf-ar)"/>
<rect x="413" y="80" width="24" height="26" rx="5" fill="var(--paper)" stroke="var(--c3)" stroke-width="1.7"/>
<text class="tf-h" x="300" y="87" text-anchor="middle">I⁻</text>
<text class="tf-s" x="425" y="120" text-anchor="middle">pendrin</text>
<circle cx="400" cy="93" r="8" fill="var(--c2)"/>
<text class="tf-n" x="400" y="96.5" text-anchor="middle">2</text>
<line x1="440" y1="93" x2="470" y2="100" stroke="var(--c3)" stroke-width="1.5" marker-end="url(#tf-ar)"/>
<rect x="153" y="168" width="24" height="26" rx="5" fill="var(--paper)" stroke="var(--c4)" stroke-width="1.7"/>
<line x1="80" y1="181" x2="150" y2="181" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#tf-ar)"/>
<text class="tf-h" x="12" y="176" text-anchor="start">TSH</text>
<text class="tf-s" x="12" y="190" text-anchor="start">(Gs/cAMP)</text>
<text class="tf-s" x="186" y="172" text-anchor="start">↑ every step</text>
<text class="tf-s" x="186" y="185" text-anchor="start">+ gland growth</text>
<rect x="250" y="132" width="120" height="30" rx="6" fill="var(--paper)" stroke="var(--line)" stroke-width="1"/>
<text class="tf-s" x="310" y="151" text-anchor="middle">Thyroglobulin (RER→Golgi)</text>
<line x1="370" y1="147" x2="466" y2="140" stroke="var(--c4)" stroke-width="1.6" marker-end="url(#tf-ar)"/>
<circle cx="392" cy="132" r="8" fill="var(--c2)"/>
<text class="tf-n" x="392" y="135.5" text-anchor="middle">3</text>
<rect x="455" y="110" width="205" height="104" rx="8" fill="var(--paper)" stroke="var(--c1)" stroke-width="1"/>
<circle cx="470" cy="125" r="8" fill="var(--c2)"/>
<text class="tf-n" x="470" y="128.5" text-anchor="middle">4</text>
<text class="tf-h" x="484" y="129" text-anchor="start">TPO + H₂O₂</text>
<text class="tf-v" x="465" y="147" text-anchor="start">Oxidation of I⁻</text>
<text class="tf-v" x="465" y="162" text-anchor="start">Organification → MIT, DIT</text>
<text class="tf-v" x="465" y="177" text-anchor="start">Coupling: DIT + DIT = T4</text>
<text class="tf-v" x="465" y="191" text-anchor="start">              MIT + DIT = T3</text>
<text class="tf-d" x="465" y="207" text-anchor="start">⊣ PTU, methimazole</text>
<text class="tf-s" x="557" y="232" text-anchor="middle">Excess I⁻ → Wolff–Chaikoff</text>
<text class="tf-s" x="557" y="245" text-anchor="middle">(transient ⊣ organification)</text>
<line x1="470" y1="270" x2="362" y2="262" stroke="var(--c5)" stroke-width="1.8" marker-end="url(#tf-ar)"/>
<circle cx="452" cy="278" r="8" fill="var(--c2)"/>
<text class="tf-n" x="452" y="281.5" text-anchor="middle">5</text>
<text class="tf-v" x="557" y="274" text-anchor="middle">Endocytosis of colloid</text>
<circle cx="330" cy="262" r="28" fill="var(--fill4)" stroke="var(--c4)" stroke-width="1.4"/>
<text class="tf-s" x="330" y="266" text-anchor="middle">lysosome</text>
<circle cx="296" cy="232" r="8" fill="var(--c2)"/>
<text class="tf-n" x="296" y="235.5" text-anchor="middle">6</text>
<text class="tf-v" x="240" y="222" text-anchor="middle">Proteolysis → T4, T3</text>
<text class="tf-s" x="250" y="300" text-anchor="middle">Deiodinase recycles I⁻</text>
<text class="tf-s" x="250" y="312" text-anchor="middle">from MIT/DIT</text>
<rect x="153" y="260" width="24" height="26" rx="5" fill="var(--paper)" stroke="var(--c1)" stroke-width="1.7"/>
<line x1="300" y1="268" x2="180" y2="272" stroke="var(--c1)" stroke-width="1.6" marker-end="url(#tf-ar)"/>
<line x1="150" y1="273" x2="82" y2="273" stroke="var(--c1)" stroke-width="1.8" marker-end="url(#tf-ar)"/>
<circle cx="190" cy="250" r="8" fill="var(--c2)"/>
<text class="tf-n" x="190" y="253.5" text-anchor="middle">7</text>
<text class="tf-h" x="12" y="262" text-anchor="start">T4 (~90%) ≫ T3</text>
<text class="tf-s" x="12" y="276" text-anchor="start">(MCT8)</text>
<text class="tf-v" x="12" y="296" text-anchor="start">Bound: TBG > TTR</text>
<text class="tf-v" x="12" y="310" text-anchor="start">> albumin; free T4</text>
<text class="tf-v" x="12" y="324" text-anchor="start">~0.03% (active)</text>
<rect x="12" y="348" width="656" height="82" rx="8" fill="var(--fill3)" stroke="var(--line)" stroke-width="1"/>
<text class="tf-h" x="22" y="366" text-anchor="start">In tissues: T4 is a prohormone</text>
<text class="tf-v" x="22" y="384" text-anchor="start">D1/D2 (5′-deiodinase): T4 → T3 (active; ~80% of circulating T3 is made peripherally)</text>
<text class="tf-v" x="22" y="400" text-anchor="start">D3 (inner ring): T4 → reverse T3 (inactive) — rises in fasting and severe illness ("euthyroid sick")</text>
<text class="tf-d" x="22" y="416" text-anchor="start">⊣ T4→T3 conversion: PTU, propranolol (high dose), glucocorticoids, amiodarone, iodinated contrast</text>
</svg>`

export default {
  summary: [
    'The thyroid (two lobes + isthmus, anterior to the trachea below the larynx) is made of **follicles**: a single layer of **follicular cells** around **colloid** (stored **thyroglobulin** carrying iodinated hormone). **Parafollicular (C) cells** between follicles make **calcitonin**; the four **parathyroids** sit behind it. Neither takes part in thyroid hormone synthesis.',
    'Synthesis: **NIS** traps iodide (2 Na⁺ : 1 I⁻) → **pendrin** moves it into colloid → **thyroid peroxidase (TPO)** oxidizes it, **iodinates tyrosines** on thyroglobulin (MIT, DIT: **organification**) and **couples** them (DIT + DIT = **T4**; MIT + DIT = **T3**) → colloid **endocytosis** and lysosomal **proteolysis** release hormone. **TSH (anterior pituitary, Gs/cAMP)** stimulates every step and gland growth.',
    'The gland secretes mostly **T4 (~90%)**, a little T3 and trace reverse T3. T4 is a **prohormone**: **5′-deiodinases** in liver, kidney, muscle and brain convert it to **T3**, the active form (~10× more potent). Both travel **protein-bound** (TBG > transthyretin > albumin); only the tiny free fraction acts and gives feedback. Half-lives: **T4 ~7 days**, **T3 ~1 day**.',
    'T3 enters cells (MCT8), binds **nuclear thyroid hormone receptors** (with RXR) and changes transcription (hours–days). Effects: **↑ BMR**, O₂ use and heat (**↑ Na⁺/K⁺-ATPase**, mitochondrial biogenesis); **↑ β₁ receptors** (↑ HR, contractility, SERCA, α-MHC) with wide pulse pressure; ↑ substrate mobilization and **↓ cholesterol (↑ LDL receptors)**; required for **brain development** and **growth** (with GH); permissive for catecholamines.',
    'Deficiency in infancy → irreversible intellectual disability (**congenital hypothyroidism**, on the newborn screen). Adults: **hypothyroidism** (cold intolerance, weight gain, constipation, bradycardia, ↑ LDL, hyperprolactinemia, delayed reflex relaxation) vs **hyperthyroidism** (heat intolerance, weight loss, tremor, tachycardia/AF, diarrhea, proximal myopathy). **β-blockers** treat adrenergic symptoms.',
  ],
  sections: [
    {
      id: 'anatomy',
      title: 'Thyroid anatomy and histology',
      nodes: [
        { type: 'slide', n: 3, caption: 'Overview of the hypothalamic–pituitary–thyroid axis: TRH → TSH → thyroid T4/T3, with free hormone feedback and peripheral T4 → T3 conversion.', identify: ['Hypothalamus (TRH)', 'Anterior pituitary (TSH)', 'Thyroid', 'T4/T3', 'Feedback'] },
        { type: 'slide', n: 5, caption: 'Thyroid hormone structures: thyroxine (T4, four iodines) and triiodothyronine (T3, three iodines; the 5′ iodine on the outer ring is removed).', identify: ['Thyroxine (T4)', 'Triiodothyronine (T3)', 'Outer ring', 'Inner ring'] },
        { type: 'slide', n: 7, caption: 'Thyroid gland: follicles (100–300 µm) lined by cuboidal epithelium and filled with colloid (thyroglobulin); very high blood flow.', identify: ['Follicles', 'Colloid', 'Follicular cells', 'Isthmus', 'Lobes'] },
        {
          type: 'list',
          items: [
            'Located anterior to the trachea, just below the cricoid cartilage; two lobes joined by the **isthmus** (over tracheal rings 2–4); ~15–20 g. Moves with swallowing.',
            '**Follicles** are the functional units: follicular cells (cuboidal at rest, **columnar when stimulated** by TSH) surround **colloid**. Highly vascular (supports iodide uptake and hormone release).',
            '**Parafollicular (C) cells** (neural crest) make **calcitonin**; four **parathyroid glands** on the posterior surface make PTH. Thyroidectomy can damage parathyroids (hypocalcemia) or the **recurrent laryngeal nerve** (hoarseness).',
            'Embryology: descends from the foramen cecum of the tongue via the **thyroglossal duct** (remnant → midline neck cyst that moves with tongue protrusion; lingual thyroid if descent fails).',
          ],
        },
        { type: 'slide', n: 9, caption: 'Cellular organization: follicular epithelial cells form spheres around colloid; blood vessels and parafollicular (C) cells lie between follicles.', identify: ['Follicular cells', 'Colloid', 'Parafollicular (C) cells', 'Capillaries'] },
      ],
    },
    {
      id: 'synthesis',
      title: 'Thyroid hormone synthesis and release',
      nodes: [
        { type: 'svg', title: 'Thyroid hormone synthesis and drug targets', svg: tfSvg },
        { type: 'slide', n: 12, caption: 'Steps of thyroid hormone synthesis in the follicular cell: iodide uptake (NIS), thyroglobulin synthesis and exocytosis, oxidation and iodination by TPO, coupling, endocytosis, proteolysis and release of T4/T3.', identify: ['Na⁺/I⁻ symporter', 'Pendrin', 'Thyroglobulin', 'TPO', 'Endocytosis', 'T4/T3 release'] },
        { type: 'slide', n: 13, caption: 'Iodide trapping: about one fifth of ingested iodide is taken up by the thyroid via the sodium–iodide symporter; the rest is excreted by the kidney. Iodide then crosses the apical membrane into the follicle.', identify: ['NIS', 'Iodide', 'Apical transport', 'Follicle lumen'] },
        { type: 'slide', n: 14, caption: 'Thyroglobulin: a large glycoprotein with about 70 tyrosyl residues that are iodinated and coupled into T3 and T4; TSH stimulates its synthesis and thyroid growth.', identify: ['Thyroglobulin', 'Tyrosyl residues', 'TSH'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'TSH comes from the anterior pituitary',
          text: 'Slide 14 says "TSH (from hypothalamus)". The hypothalamus makes **TRH**; **TSH** (thyrotropin) is made by **thyrotrophs of the anterior pituitary** and acts on the **TSH receptor (Gs/cAMP; also Gq)** of follicular cells. This distinction is the basis of primary (thyroid) vs secondary (pituitary) vs tertiary (hypothalamic) hypothyroidism.',
        },
        { type: 'slide', n: 15, caption: 'Thyroid hormones are made in follicles: the basal membrane faces blood vessels and the apical membrane faces colloid, where thyroglobulin carries newly synthesized hormone.', identify: ['Basal membrane', 'Apical membrane', 'Colloid', 'Follicular epithelium'] },
        { type: 'slide', n: 16, caption: 'Iodination of thyroglobulin tyrosines: one iodine forms monoiodotyrosine (MIT), two form diiodotyrosine (DIT).', identify: ['Tyrosine', 'MIT', 'DIT', 'Thyroglobulin backbone'] },
        { type: 'slide', n: 17, caption: 'Coupling: two adjacent iodinated tyrosine residues join; DIT + DIT forms thyroxine (T4).', identify: ['DIT', 'DIT', 'Thyroxine (T4)'] },
        { type: 'slide', n: 18, caption: 'Chemical synthesis: oxidation and iodination (organification), coupling to T3/T4 (and reverse T3), pinocytosis and proteolysis of thyroglobulin, and limited 5′-deiodination of T4 to T3 within thyroid cells.', identify: ['Organification', 'Coupling', 'Proteolysis', 'T4, T3, rT3'] },
        {
          type: 'table',
          title: 'Steps, defects and drugs',
          head: ['Step', 'Molecule', 'Blocked by / defect'],
          rows: [
            ['**Iodide trapping**', 'NIS (2Na⁺/I⁻)', '**Perchlorate, pertechnetate, thiocyanate**; radioiodine uptake uses NIS'],
            ['**Apical efflux**', 'Pendrin', '**Pendred syndrome**: goiter + sensorineural deafness'],
            ['**Oxidation, organification, coupling**', '**TPO** + H₂O₂ (DUOX)', '**PTU, methimazole**; anti-TPO antibodies (Hashimoto); TPO mutations'],
            ['**Excess iodide**', '—', '**Wolff–Chaikoff**: acute ⊣ organification (escape in 1–2 weeks; failure → hypothyroidism). **Jod-Basedow**: iodine load → hyperthyroidism in iodine-deficient goiter'],
            ['**Proteolysis/release**', 'Lysosomal enzymes', '**Iodide** and **lithium** inhibit release (lithium → hypothyroidism)'],
            ['**Iodide recycling**', 'Iodotyrosine deiodinase', 'Defect → iodine loss, goiter'],
          ],
          beyondLecture: true,
        },
        {
          type: 'list',
          items: [
            'The thyroid releases ~**90% T4**, ~10% T3 and trace **reverse T3**. Thyroid hormone is the only hormone stored **extracellularly** in large amounts (colloid holds ~2–3 months’ supply).',
            '**T3 is the active hormone** (higher receptor affinity, ~3–5× more potent). T4 is converted to T3 in peripheral tissues by **5′-deiodinase**: **D1** (liver, kidney, thyroid; makes plasma T3), **D2** (brain, pituitary, muscle, brown fat; local T3, mediates feedback). **D3** removes an inner-ring iodine → **reverse T3** (inactive) or T2.',
          ],
        },
        { type: 'slide', n: 20, caption: 'Thyroid hormone synthesis and release, repeated for review: iodide trapping, organification, coupling, endocytosis and release of T4 and T3.', identify: ['NIS', 'TPO', 'Colloid', 'Lysosome', 'T4/T3'] },
      ],
    },
    {
      id: 'transport',
      title: 'Transport and mechanism of action',
      nodes: [
        {
          type: 'list',
          items: [
            'Over 99% of T4 and T3 is **protein-bound**: **thyroxine-binding globulin** (TBG, ~70%, highest affinity), **transthyretin** (thyroxine-binding prealbumin) and **albumin**. **Free T4 ~0.03%**, free T3 ~0.3%.',
            'Binding creates a large reservoir and long half-lives: **T4 ~6–7 days**, **T3 ~1 day**. That’s why levothyroxine is dosed once daily and changes take ~6 weeks to reach steady state.',
            'Hormone enters cells via transporters (**MCT8**, key in brain; MCT8 defect → Allan-Herndon-Dudley syndrome), T4 is deiodinated to T3, and **T3 binds nuclear TRα/TRβ** (heterodimer with **RXR**) on thyroid response elements → transcription. Effects begin after hours and last days. Some non-genomic actions (mitochondria, membrane transporters) are faster.',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: '"Affinity" vs half-life on slide 23',
          text: 'Slide 23 says T4 has "a higher affinity (about 6 days)" than T3 "(about one day)". Those numbers are **half-lives**. The reason T4 lasts longer **is** its higher affinity for TBG (less free hormone available for clearance), so the idea is right; just keep the units straight.',
        },
        {
          type: 'table',
          title: 'Thyroid function test patterns',
          head: ['Condition', 'TSH', 'Free T4', 'Notes'],
          rows: [
            ['**Primary hypothyroidism** (Hashimoto, iodine deficiency, post-ablation)', '**↑**', '↓', 'Most common; subclinical = ↑ TSH, normal free T4'],
            ['**Primary hyperthyroidism** (Graves, toxic nodule/MNG, thyroiditis)', '**↓**', '↑', 'Subclinical = ↓ TSH, normal free T4; T3 toxicosis possible'],
            ['**Central (secondary/tertiary) hypothyroidism**', '↓ or normal', '↓', 'Check other pituitary axes; **don’t use TSH to dose**'],
            ['**TSH-secreting adenoma / thyroid hormone resistance**', '↑ or normal', '↑', 'Rare'],
            ['**↑ TBG** (pregnancy, OCPs, estrogen)', 'Normal', 'Normal', '**Total T4 ↑**; euthyroid'],
            ['**↓ TBG** (nephrotic syndrome, androgens, liver failure)', 'Normal', 'Normal', '**Total T4 ↓**; euthyroid'],
            ['**Euthyroid sick syndrome** (severe illness)', 'Normal/↓', 'Normal/↓', '**↓ T3, ↑ reverse T3** (↓ D1, ↑ D3); don’t treat'],
          ],
          beyondLecture: true,
        },
        { type: 'slide', n: 26, caption: 'Mechanism of action: T4 and T3 enter cells through carriers; T4 is converted to T3; T3 binds nuclear receptors and increases protein synthesis after a lag of hours to days; some effects are non-genomic.', identify: ['Membrane transporter', 'T4 → T3', 'Nuclear receptor (TR–RXR)', 'Gene transcription'] },
        { type: 'slide', n: 27, caption: 'Actions of thyroid hormones: T3 binds nuclear receptors to regulate genes affecting growth, CNS maturation, BMR (Na⁺/K⁺-ATPase), metabolism and cardiovascular function (β₁ receptors).', identify: ['Nuclear receptor', 'Growth', 'CNS', 'BMR', 'Metabolism', 'Cardiovascular'] },
      ],
    },
    {
      id: 'effects',
      title: 'Systemic effects of T3',
      nodes: [
        {
          type: 'table',
          title: 'Effects of thyroid hormone (and what excess/deficiency look like)',
          head: ['System', 'T3 effect', 'Hyperthyroid', 'Hypothyroid'],
          rows: [
            ['**BMR / heat**', '↑ **Na⁺/K⁺-ATPase**, O₂ consumption, mitochondrial biogenesis, thermogenesis', 'Heat intolerance, sweating, weight loss with ↑ appetite', 'Cold intolerance, weight gain, ↓ appetite'],
            ['**Cardiovascular**', '↑ **β₁ receptors**, ↑ **SERCA** (faster relaxation), ↑ α-myosin heavy chain; ↓ SVR', 'Tachycardia, **AF**, high-output HF, **wide pulse pressure**', 'Bradycardia, ↓ CO, diastolic HTN, pericardial effusion'],
            ['**Metabolism**', '↑ glucose absorption, gluconeogenesis, lipolysis, proteolysis; ↑ **LDL receptors** (↓ cholesterol)', 'Hyperglycemia, ↓ cholesterol, muscle wasting', '**↑ LDL/total cholesterol**, hypoglycemia rarely'],
            ['**Respiratory**', 'Maintains ventilatory drive to hypoxia/hypercapnia', 'Dyspnea', 'Hypoventilation, sleep apnea'],
            ['**Growth/bone**', 'Synergy with GH/IGF-1; bone maturation, epiphyseal closure', 'Osteoporosis, accelerated bone age in children', 'Short stature, delayed bone age'],
            ['**CNS**', 'Essential for **perinatal brain development** (myelination)', 'Anxiety, insomnia, **fine tremor**, hyperreflexia', 'Fatigue, depression, **slow reflex relaxation**; infants: intellectual disability'],
            ['**Muscle**', 'Protein turnover', '**Proximal myopathy**', 'Myalgias, ↑ CK'],
            ['**GI**', '↑ motility', '**Hyperdefecation**/diarrhea', '**Constipation**'],
            ['**Reproductive/endocrine**', 'Permissive for GH, GnRH', '↑ SHBG, ↑ aromatization → **gynecomastia**; oligomenorrhea', '↑ TRH → **hyperprolactinemia**, menorrhagia, anovulation'],
            ['**Skin/blood**', '↑ erythropoiesis, ↑ **2,3-BPG**', 'Warm moist skin, fine hair, onycholysis', 'Dry coarse skin, hair loss, **myxedema** (GAG deposition), anemia'],
          ],
        },
        { type: 'slide', n: 28, caption: 'T3 and basal metabolic rate: oxygen consumption and BMR rise with circulating thyroid hormone (hypothyroid: weight gain, cold intolerance; hyperthyroid: weight loss, heat intolerance) via Na⁺/K⁺-ATPase and mitochondriogenesis.', identify: ['Basal O₂ consumption', 'Hypothyroid', 'Normal', 'Hyperthyroid'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Cold exposure and the "military" slide',
          text: 'Slides 29–30 say decreased core temperature drives thyroxine release within minutes and that soldiers are housed in heat to keep thyroxine low and then "rapidly generate T3" for cold combat; slide 30 also labels "thyroxine (T3)". Thyroxine is **T4**. In **adult humans**, cold causes only small, slow changes in the thyroid axis; the brisk cold-induced TSH surge is seen in **newborns** and rodents. Acute cold defense in adults relies on **sympathetic** thermogenesis and shivering, and local **D2** activity in brown fat. Treat the military claim as anecdotal; it isn’t board material.',
          beyondLecture: true,
        },
        { type: 'slide', n: 33, caption: 'Effects of thyroid hormone on cardiac myocytes: ↑ α-myosin heavy chain, SERCA2, β₁-adrenergic receptors and Na⁺/K⁺-ATPase; ↓ phospholamban → faster contraction and relaxation.', identify: ['T3 nuclear receptor', 'α-MHC', 'SERCA2', 'β₁ receptor', 'Phospholamban'] },
        {
          type: 'list',
          items: [
            '**Cardiovascular**: ↑ HR and contractility (more β₁ receptors, faster calcium cycling) plus ↓ SVR (vasodilation from heat load) → ↑ CO and **wider pulse pressure**, with roughly normal MAP. Hyperthyroidism is a classic cause of **atrial fibrillation** (check TSH in new AF).',
            '**Growth**: thyroid hormone and GH are synergistic; untreated **congenital hypothyroidism** (formerly "cretinism") → short stature, coarse facies, umbilical hernia, macroglossia, and **irreversible intellectual disability** if not treated in the first weeks (why it’s on the **newborn screen**).',
            '**Autonomic**: many effects mimic β-adrenergic stimulation (more receptors, permissive action), so **propranolol** rapidly controls tachycardia, tremor and anxiety in thyrotoxicosis (and at high doses slows T4 → T3).',
          ],
        },
        { type: 'slide', n: 41, caption: 'Normal axis signaling: hypothalamic TRH → pituitary TSH → thyroid hormones → target tissues, with negative feedback by T3/T4 on TRH and TSH.', identify: ['TRH', 'TSH', 'Thyroid hormone', 'Negative feedback', 'Target tissues'] },
      ],
    },
    {
      id: 'disorders',
      title: 'Clinical correlations',
      nodes: [
        {
          type: 'table',
          title: 'Common thyroid disorders',
          head: ['Disorder', 'Mechanism', 'Key findings'],
          rows: [
            ['**Hashimoto thyroiditis**', 'Autoimmune (anti-**TPO**, anti-thyroglobulin), lymphocytic infiltrate with **Hürthle cells**, germinal centers', 'Painless goiter → hypothyroidism; ↑ risk of **thyroid lymphoma**'],
            ['**Graves disease**', '**TSH-receptor–stimulating IgG** (type II hypersensitivity)', 'Diffuse goiter, **exophthalmos**, **pretibial myxedema** (GAGs from fibroblasts); diffuse ↑ radioiodine uptake'],
            ['**Toxic multinodular goiter / adenoma**', 'Autonomous nodules (TSH-R mutations)', 'Patchy or "hot" nodule uptake; no eye signs'],
            ['**Subacute granulomatous (de Quervain) thyroiditis**', 'Post-viral', '**Painful** tender thyroid, ↑ ESR, transient hyper → hypo; **↓ uptake**'],
            ['**Painless/postpartum thyroiditis**', 'Lymphocytic', 'Transient thyrotoxicosis then hypothyroidism; ↓ uptake'],
            ['**Iodine deficiency**', '↓ hormone → ↑ TSH', 'Goiter; worldwide #1 cause of hypothyroidism'],
            ['**Thyroid storm**', 'Severe thyrotoxicosis triggered by stress, surgery, infection', 'Fever, tachyarrhythmia, delirium; treat **β-blocker + PTU + iodide (after thionamide) + steroids**'],
            ['**Myxedema coma**', 'Severe hypothyroidism', 'Hypothermia, hypoventilation, hyponatremia, coma; IV levothyroxine + hydrocortisone'],
          ],
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Thyroid drugs',
          head: ['Drug', 'Mechanism', 'Notes'],
          rows: [
            ['**Levothyroxine (T4)**', 'Replacement', 'Take on empty stomach; separate from Ca²⁺, iron, PPIs; dose by TSH (primary)'],
            ['**Methimazole**', '⊣ TPO', 'First-line for Graves; **teratogenic in 1st trimester** (aplasia cutis); agranulocytosis'],
            ['**PTU**', '⊣ TPO **and peripheral 5′-deiodinase**', 'Preferred in **1st trimester** and thyroid storm; **hepatotoxicity**, agranulocytosis'],
            ['**Radioactive iodine**', 'NIS uptake → ablation', 'Contraindicated in pregnancy; may worsen Graves eye disease'],
            ['**β-blockers** (propranolol)', 'Block adrenergic symptoms; ↓ T4→T3', 'Symptom control'],
            ['**Amiodarone**', '37% iodine by weight; ⊣ deiodinase', 'Hypo- or hyperthyroidism'],
            ['**Lithium**', '⊣ hormone release', 'Hypothyroidism, goiter'],
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'OMM and the thyroid',
          items: [
            'Thyroid sympathetic supply comes from the **cervical ganglia (T1–T4 preganglionic)**; lymphatic drainage to deep cervical nodes and the **thoracic inlet**.',
            'Chapman point: **thyroid** at the **2nd intercostal space near the sternum** (anterior), posterior between T2 transverse processes.',
            'Gentle **thoracic inlet release** and cervical soft tissue are appropriate adjuncts; avoid vigorous anterior cervical work over a goiter or suspicious nodule, and evaluate any nodule (TSH, ultrasound, FNA) first.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Iodide enters thyroid follicular cells from the blood via:',
      choices: [
        { text: 'The sodium–iodide symporter (NIS)', why: 'Correct.' },
        { text: 'Pendrin', why: 'Apical, into colloid.' },
        { text: 'Thyroid peroxidase', why: 'Enzyme in colloid.' },
        { text: 'MCT8', why: 'Hormone transporter into target cells.' },
        { text: 'Simple diffusion', why: 'Against gradient.' },
      ],
      answer: 0,
      explanation: '2 Na⁺ per I⁻; blocked by perchlorate.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Thyroid peroxidase catalyzes all of the following EXCEPT:',
      choices: [
        { text: 'Proteolysis of thyroglobulin', why: 'Correct. Lysosomal enzymes do that.' },
        { text: 'Oxidation of iodide', why: 'TPO.' },
        { text: 'Iodination of tyrosine residues', why: 'TPO.' },
        { text: 'Coupling of DIT and DIT', why: 'TPO.' },
        { text: 'Coupling of MIT and DIT', why: 'TPO.' },
      ],
      answer: 0,
      explanation: 'PTU and methimazole block TPO.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Coupling of two DIT residues forms:',
      choices: [
        { text: 'T4', why: 'Correct.' },
        { text: 'T3', why: 'MIT + DIT.' },
        { text: 'Reverse T3', why: 'From T4 deiodination.' },
        { text: 'MIT', why: 'No.' },
        { text: 'Thyroglobulin', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Four iodines.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which hormone is secreted in the greatest amount by the thyroid?',
      choices: [
        { text: 'T4', why: 'Correct. ~90%.' },
        { text: 'T3', why: 'Mostly made peripherally.' },
        { text: 'Reverse T3', why: 'Trace.' },
        { text: 'Calcitonin', why: 'C cells, small amounts.' },
        { text: 'Thyroglobulin', why: 'Stored, not secreted as hormone.' },
      ],
      answer: 0,
      explanation: 'T4 is the prohormone.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which enzyme converts T4 to the active hormone in peripheral tissues?',
      choices: [
        { text: '5′-deiodinase (D1/D2)', why: 'Correct.' },
        { text: 'D3 (inner-ring deiodinase)', why: 'Makes reverse T3.' },
        { text: 'TPO', why: 'Thyroid.' },
        { text: 'Aromatase', why: 'No.' },
        { text: '5α-reductase', why: 'No.' },
      ],
      answer: 0,
      explanation: 'PTU, propranolol, steroids inhibit it.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Most circulating T4 is bound to:',
      choices: [
        { text: 'Thyroxine-binding globulin', why: 'Correct.' },
        { text: 'Albumin', why: 'Smaller share.' },
        { text: 'Transthyretin', why: 'Smaller share.' },
        { text: 'SHBG', why: 'Sex steroids.' },
        { text: 'CBG', why: 'Cortisol.' },
      ],
      answer: 0,
      explanation: 'Only free hormone is active.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'T3 acts mainly by:',
      choices: [
        { text: 'Binding nuclear receptors that regulate gene transcription', why: 'Correct.' },
        { text: 'Activating Gs-coupled membrane receptors', why: 'TSH does.' },
        { text: 'Opening ion channels', why: 'No.' },
        { text: 'JAK-STAT signaling', why: 'GH.' },
        { text: 'Tyrosine kinase receptors', why: 'Insulin.' },
      ],
      answer: 0,
      explanation: 'TR–RXR heterodimer.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Thyroid hormone increases basal metabolic rate largely by increasing:',
      choices: [
        { text: 'Na⁺/K⁺-ATPase synthesis and activity', why: 'Correct.' },
        { text: 'Insulin secretion', why: 'No.' },
        { text: 'Glycogen storage', why: 'No.' },
        { text: 'LDL production', why: 'Lowers LDL.' },
        { text: 'Parasympathetic tone', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Except brain, gonads, spleen.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Hyperthyroidism causes tachycardia mainly through:',
      choices: [
        { text: 'Up-regulation of cardiac β₁-adrenergic receptors', why: 'Correct.' },
        { text: 'Increased catecholamine levels', why: 'Levels usually normal.' },
        { text: 'Increased vagal tone', why: 'No.' },
        { text: 'Increased SVR', why: 'SVR falls.' },
        { text: 'Hyperkalemia', why: 'No.' },
      ],
      answer: 0,
      explanation: 'β-blockers control symptoms.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Hypothyroidism raises serum LDL cholesterol because thyroid hormone normally:',
      choices: [
        { text: 'Increases hepatic LDL receptor expression', why: 'Correct.' },
        { text: 'Inhibits HMG-CoA reductase', why: 'No.' },
        { text: 'Blocks intestinal cholesterol absorption', why: 'No.' },
        { text: 'Increases apoB synthesis', why: 'No.' },
        { text: 'Stimulates lipoprotein lipase only', why: 'Not the main reason.' },
      ],
      answer: 0,
      explanation: 'Check TSH in new hypercholesterolemia.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Untreated congenital hypothyroidism is most notable for causing:',
      choices: [
        { text: 'Irreversible intellectual disability', why: 'Correct.' },
        { text: 'Gigantism', why: 'No.' },
        { text: 'Precocious puberty only', why: 'No.' },
        { text: 'Hypercalcemia', why: 'No.' },
        { text: 'Exophthalmos', why: 'Graves.' },
      ],
      answer: 0,
      explanation: 'Thyroid hormone is essential for brain development.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Parafollicular (C) cells of the thyroid secrete:',
      choices: [
        { text: 'Calcitonin', why: 'Correct.' },
        { text: 'T4', why: 'Follicular cells.' },
        { text: 'PTH', why: 'Parathyroids.' },
        { text: 'Thyroglobulin', why: 'Follicular cells.' },
        { text: 'TSH', why: 'Pituitary.' },
      ],
      answer: 0,
      explanation: 'Medullary thyroid carcinoma marker.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A 32-year-old woman has weight loss, palpitations, heat intolerance, a diffuse nontender goiter, proptosis and shin plaques. TSH undetectable, free T4 high. Mechanism?',
      choices: [
        { text: 'IgG antibodies that stimulate the TSH receptor (Graves disease)', why: 'Correct.' },
        { text: 'Anti-TPO destruction', why: 'Hashimoto (hypothyroid).' },
        { text: 'Autonomous nodule', why: 'No eye/skin findings.' },
        { text: 'TSH-secreting adenoma', why: 'TSH would be high.' },
        { text: 'Viral thyroiditis', why: 'Painful, no eye signs.' },
      ],
      answer: 0,
      explanation: 'Type II hypersensitivity; diffuse ↑ RAIU.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem: 'A 48-year-old woman has fatigue, weight gain, constipation, dry skin and delayed relaxation of ankle reflexes. TSH 22, free T4 low, anti-TPO positive. LDL is newly elevated. Best treatment?',
      choices: [
        { text: 'Levothyroxine', why: 'Correct.' },
        { text: 'Methimazole', why: 'For hyperthyroidism.' },
        { text: 'Liothyronine alone', why: 'Not first-line.' },
        { text: 'Radioiodine', why: 'No.' },
        { text: 'Statin only', why: 'Treat the cause.' },
      ],
      answer: 0,
      explanation: 'Hashimoto thyroiditis; recheck TSH in 6 weeks.',
      omm: false,
    },
    {
      id: 'c3',
      stem: 'A 26-year-old pregnant woman (10 weeks) has newly diagnosed Graves disease. Which antithyroid drug is preferred now, and why?',
      choices: [
        { text: 'PTU, because methimazole is teratogenic in the first trimester', why: 'Correct.' },
        { text: 'Methimazole, because PTU is teratogenic', why: 'Reversed.' },
        { text: 'Radioactive iodine', why: 'Contraindicated.' },
        { text: 'Levothyroxine', why: 'No.' },
        { text: 'No treatment in pregnancy', why: 'Uncontrolled disease harms the fetus.' },
      ],
      answer: 0,
      explanation: 'Switch to methimazole in the 2nd trimester (PTU hepatotoxicity).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem: 'A 30-year-old on combined oral contraceptives has total T4 high, free T4 normal and TSH normal. Explanation?',
      choices: [
        { text: 'Estrogen increases TBG; she is euthyroid', why: 'Correct.' },
        { text: 'Subclinical hyperthyroidism', why: 'TSH would be low.' },
        { text: 'TSH-secreting adenoma', why: 'Free T4 would be high.' },
        { text: 'Euthyroid sick syndrome', why: 'No.' },
        { text: 'Thyroid hormone resistance', why: 'Free T4 high.' },
      ],
      answer: 0,
      explanation: 'Use free T4 and TSH.',
      omm: false,
    },
    {
      id: 'c5',
      stem: 'A 70-year-old in the ICU with septic shock has low T3, high reverse T3, normal TSH and low-normal free T4. Best management of the thyroid tests?',
      choices: [
        { text: 'No thyroid treatment; repeat after recovery (euthyroid sick syndrome)', why: 'Correct.' },
        { text: 'Start levothyroxine', why: 'Not beneficial.' },
        { text: 'Start methimazole', why: 'No.' },
        { text: 'Give IV T3', why: 'No.' },
        { text: 'Radioiodine uptake scan', why: 'Not indicated.' },
      ],
      answer: 0,
      explanation: '↓ D1, ↑ D3 during illness.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem: 'Two weeks after a viral URI, a 40-year-old has a very tender thyroid, fever, palpitations, ↑ ESR, low TSH and low radioiodine uptake. Diagnosis?',
      choices: [
        { text: 'Subacute granulomatous (de Quervain) thyroiditis', why: 'Correct.' },
        { text: 'Graves disease', why: 'High uptake, painless.' },
        { text: 'Toxic adenoma', why: 'Hot nodule.' },
        { text: 'Hashimoto thyroiditis', why: 'Painless.' },
        { text: 'Factitious thyroid hormone use', why: 'Low uptake but not tender, low thyroglobulin.' },
      ],
      answer: 0,
      explanation: 'Treat with NSAIDs and β-blockers; self-limited.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem: 'A 2-week-old has an abnormal newborn screen: TSH very high, T4 low. Exam shows a large tongue, umbilical hernia and prolonged jaundice. Why treat immediately?',
      choices: [
        { text: 'Thyroid hormone is required for brain development; delay causes irreversible intellectual disability', why: 'Correct.' },
        { text: 'To prevent hyperthyroidism', why: 'No.' },
        { text: 'Only for growth', why: 'Brain is the priority.' },
        { text: 'To prevent hypocalcemia', why: 'No.' },
        { text: 'It can wait until age 2', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Most often thyroid dysgenesis.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem: 'A 55-year-old with treated hypothyroidism has neck stiffness and upper rib tissue texture changes. Exam also finds a new firm 2-cm thyroid nodule. Best approach?',
      choices: [
        { text: 'Evaluate the nodule (TSH, ultrasound ± FNA) before any anterior cervical OMT; gentle thoracic inlet work is acceptable', why: 'Correct.' },
        { text: 'Deep soft tissue directly over the nodule', why: 'Avoid until evaluated.' },
        { text: 'HVLA to C3 to treat the nodule', why: 'No.' },
        { text: 'Ignore the nodule', why: 'No.' },
        { text: 'Increase levothyroxine to shrink it without workup', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Red flags first, then adjunctive OMT.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
