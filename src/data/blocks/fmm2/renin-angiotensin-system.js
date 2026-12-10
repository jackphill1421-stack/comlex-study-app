// Source: FMM2/Physiology_export (1).zip › Renin Angiotensin System.pptx — Robert A. Johnson (43 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const raasSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The renin-angiotensin-aldosterone cascade. Angiotensinogen from the liver is cleaved by renin from the kidney's juxtaglomerular cells into angiotensin I, which angiotensin-converting enzyme (mainly in lung endothelium; it also breaks down bradykinin) converts into angiotensin II. Angiotensin II acts on AT1 receptors: arteriolar vasoconstriction within 1 to 2 minutes; aldosterone release from the zona glomerulosa, which increases distal sodium reabsorption over hours; increased proximal tubule sodium reabsorption; efferent more than afferent arteriolar constriction to support GFR; and ADH release, thirst and sympathetic facilitation. Angiotensin II feeds back to inhibit renin release, so ACE inhibitors and ARBs raise renin. Renin release is increased by low renal perfusion pressure, renal sympathetic beta-1 stimulation and low sodium chloride delivery to the macula densa. Drug sites: aliskiren blocks renin, ACE inhibitors block ACE, ARBs block AT1, spironolactone and eplerenone block aldosterone.">
<style>
.ra-t{fill:var(--ink);font-size:13px;font-weight:700}
.ra-n{fill:var(--ink);font-size:12px;font-weight:700}
.ra-s{fill:var(--muted);font-size:10.5px}
.ra-x{fill:var(--c1);font-size:10.5px;font-weight:700}
</style>
<defs>
<marker id="ra-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--ink)"/></marker>
<marker id="ra-ab" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--c2)"/></marker>
</defs>
<text class="ra-t" x="340" y="18" text-anchor="middle">Renin–angiotensin–aldosterone system</text>
<rect x="20" y="34" width="140" height="48" rx="8" fill="var(--fill5)" stroke="var(--c5)"/>
<text class="ra-n" x="90" y="54" text-anchor="middle">Angiotensinogen</text>
<text class="ra-s" x="90" y="70" text-anchor="middle">liver (substrate)</text>
<rect x="260" y="34" width="120" height="48" rx="8" fill="var(--fill5)" stroke="var(--c5)"/>
<text class="ra-n" x="320" y="54" text-anchor="middle">Angiotensin I</text>
<text class="ra-s" x="320" y="70" text-anchor="middle">inactive decapeptide</text>
<rect x="490" y="34" width="170" height="48" rx="8" fill="var(--fill1)" stroke="var(--c1)"/>
<text class="ra-n" x="575" y="54" text-anchor="middle">Angiotensin II</text>
<text class="ra-s" x="575" y="70" text-anchor="middle">active octapeptide, t½ minutes</text>
<line x1="160" y1="58" x2="256" y2="58" stroke="var(--ink)" stroke-width="2" marker-end="url(#ra-ar)"/>
<text class="ra-n" x="208" y="50" text-anchor="middle">renin</text>
<text class="ra-s" x="208" y="98" text-anchor="middle">kidney JG cells</text>
<text class="ra-x" x="208" y="112" text-anchor="middle">✕ aliskiren</text>
<line x1="380" y1="58" x2="486" y2="58" stroke="var(--ink)" stroke-width="2" marker-end="url(#ra-ar)"/>
<text class="ra-n" x="433" y="50" text-anchor="middle">ACE</text>
<text class="ra-s" x="433" y="98" text-anchor="middle">lung endothelium</text>
<text class="ra-s" x="433" y="112" text-anchor="middle">(also degrades bradykinin)</text>
<text class="ra-x" x="433" y="126" text-anchor="middle">✕ ACE inhibitors</text>
<path d="M560,84 L560,138 L210,138 L210,122" fill="none" stroke="var(--c2)" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#ra-ab)"/>
<text class="ra-s" x="380" y="150" text-anchor="middle">Ang II inhibits renin release (short-loop feedback)</text>
<text class="ra-s" x="380" y="163" text-anchor="middle">→ ACE inhibitors and ARBs RAISE renin</text>
<rect x="20" y="178" width="290" height="140" rx="8" fill="var(--paper)" stroke="var(--line)"/>
<text class="ra-n" x="34" y="198">Renin release ↑</text>
<text class="ra-s" x="34" y="214">• ↓ renal perfusion pressure (afferent baroreceptor)</text>
<text class="ra-s" x="34" y="228">• renal sympathetic nerves (β₁ on JG cells)</text>
<text class="ra-s" x="34" y="242">• ↓ NaCl delivery to macula densa</text>
<text class="ra-s" x="34" y="256">• vasodilators (nitroglycerin, nitroprusside)</text>
<text class="ra-n" x="34" y="278">Renin release ↓</text>
<text class="ra-s" x="34" y="294">• ↑ pressure, ↑ NaCl, Ang II, α₁ agonists,</text>
<text class="ra-s" x="34" y="308">  endothelin, vasopressin (V₁), β-blockers</text>
<rect x="330" y="178" width="330" height="140" rx="8" fill="var(--fill1)" stroke="var(--c1)"/>
<text class="ra-n" x="344" y="198">AT1 receptor effects</text>
<text class="ra-x" x="640" y="198" text-anchor="end">✕ ARBs</text>
<text class="ra-s" x="344" y="214">• Arteriolar vasoconstriction: very fast (1–2 min)</text>
<text class="ra-s" x="344" y="228">• Aldosterone (zona glomerulosa) → late DCT/CCD</text>
<text class="ra-s" x="356" y="242">Na⁺ reabsorption: not so fast (hours)  ✕ MRAs</text>
<text class="ra-s" x="344" y="256">• ↑ Proximal tubule Na⁺ reabsorption (NHE3)</text>
<text class="ra-s" x="344" y="270">• Efferent &gt; afferent constriction → keeps GFR up</text>
<text class="ra-s" x="344" y="284">• ADH release, thirst, ↑ sympathetic activity</text>
<text class="ra-s" x="344" y="298">• Cardiac/vascular remodeling, fibrosis (chronic)</text>
<text class="ra-s" x="344" y="312">Net: ↑ TPR + ↑ Na⁺/water → ↑ blood pressure</text>
</svg>`;

export default {
  summary: [
    'The **RAAS** is the **primary regulator of renal Na⁺ handling** and hence of long-term ECF volume and BP. Na⁺ is freely filtered; **~67% is reabsorbed in the proximal tubule** ("obligatory"; **Ang II stimulates it**), but the **distal nephron (late DCT, cortical collecting duct), under aldosterone**, is the **primary site of regulation**. Water follows. Cascade: angiotensinogen (liver) → **renin** → Ang I → **ACE** (lung) → **Ang II**: **vasoconstriction (very fast, 1–2 min)** and **aldosterone (not so fast)**.',
    '**Juxtaglomerular (JG) cells** in the afferent arteriole wall are **modified vascular smooth muscle cells with NO contractile fibers** that **store renin granules**. Renin is made **exclusively** in JG cells, and, unlike most secretory cells, its release is **stimulated by LOW intracellular Ca²⁺** (the "calcium paradox"). That one rule explains every renin control.',
    '**Three controls of renin release**: (1) **renal perfusion pressure**: ↑ pressure stretches the afferent arteriole → myogenic-like ↑ Ca²⁺ in JG cells → **↓ renin**; ↓ pressure → ↓ Ca²⁺ → **↑ renin** (responds to changes of **~3 mmHg within 15 s**); (2) **renal sympathetic nerves** (T10–L1/L2 outflow) via **β₁** → cAMP → ↓ Ca²⁺ → **↑ renin** and **↑ sensitivity** of the pressure response; (3) **macula densa**: **high tubular NaCl load inhibits** renin; low NaCl stimulates it.',
    '**Feedback and drugs**: Ang II **inhibits** renin release, so **ACE inhibitors and ARBs raise renin**. **All vasodilators** (nitroglycerin, nitroprusside) **stimulate** renin; **all vasoconstrictors** (Ang II, phenylephrine, endothelin, vasopressin via V₁) **suppress** it, directly on JG cells and indirectly through BP.',
    '**Clearance**: Ang II is degraded by systemic peptidases within minutes; **renin is cleared mainly by the LIVER**. Anything that **reduces hepatic blood flow** (heart failure, cirrhosis) slows renin clearance → ↑ renin → vasoconstriction, **↑ aldosterone**, Na⁺ and water retention (secondary hyperaldosteronism).',
  ],
  sections: [
    {
      id: 'overview',
      title: 'The RAAS and renal sodium handling',
      nodes: [
        { type: 'svg', title: 'RAAS cascade, controls and drug targets', svg: raasSvg },
        { type: 'slide', n: 4, caption: 'Fall in blood pressure → renin → angiotensin I → ACE (lung) → angiotensin II: vasoconstriction is very fast (1–2 min); aldosterone-driven Na⁺ retention is not so fast.', identify: ['Kidney (renin)', 'Liver (angiotensinogen)', 'Lung (ACE)', 'Adrenal (aldosterone)', 'Vasoconstriction'] },
        {
          type: 'list',
          items: [
            'Na⁺ is **freely filtered** at the glomerulus.',
            '**~67%** is reabsorbed in the **proximal tubule**: "obligatory," changes little and is **not the primary site of regulation**, though **Ang II stimulates it**.',
            '~25% in the thick ascending limb, ~5% in the early DCT (beyond).',
            '**Aldosterone** acts on the **late DCT and cortical collecting duct** to **increase Na⁺ reabsorption**: the **primary site of regulation** (~3% of filtered load, but it determines whether ~1% or much less is excreted).',
            '**Water is retained** with the Na⁺. **ADH potentiates Ang II effects when ECF volume is low**; **ANP inhibits aldosterone effects when ECF volume is high**.',
          ],
        },
        { type: 'slide', n: 5, caption: 'Renal Na⁺ handling: 67% proximal (Ang II stimulates), 25% loop, 5% DCT, 3% collecting duct (aldosterone), ~1% excreted; ADH and ANP modulate.', identify: ['Proximal tubule 67% (Ang II)', 'Distal nephron (aldosterone)', 'ANP inhibits', '1% excreted'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why such a small distal fraction controls BP',
          text: 'Filtered Na⁺ is enormous (~25,000 mEq/day). Changing distal reabsorption by just **1% of the filtered load** changes excretion by ~250 mEq/day, more than a whole day’s intake. So aldosterone’s small-looking distal effect (via **ENaC** and Na⁺/K⁺-ATPase in **principal cells**, beyond) determines Na⁺ balance, and therefore ECF volume, venous return, CO and long-term BP.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'ACE does two things (beyond lecture)',
          text: '**ACE = kininase II**: it makes Ang II **and degrades bradykinin**. ACE inhibitors therefore raise bradykinin → **dry cough** (~10%) and **angioedema** (rare, life-threatening; more common in Black patients and with C1-esterase deficiency). **ARBs** block AT1 without raising bradykinin, so they are the switch for ACEi cough.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'jga',
      title: 'The juxtaglomerular apparatus and JG cells',
      nodes: [
        {
          type: 'list',
          items: [
            'The **juxtaglomerular apparatus (JGA)** sits at the vascular pole where the distal tubule touches its own glomerulus: **JG (granular) cells** in the **afferent arteriole** wall, the **macula densa** (specialized distal tubule cells), and **extraglomerular mesangial (lacis) cells** between them.',
            '**JG cells** are **derived from vascular smooth muscle precursor cells** but have **NO contractile fibers**. They have an "identity crisis": they "think" and respond intracellularly like vascular smooth muscle cells, yet cannot contract. Instead they **store renin granules**.',
            '**Renin** is made in and released from the kidney, **exclusively in the JG cells**.',
          ],
        },
        { type: 'slide', n: 8, caption: 'Juxtaglomerular apparatus: JG cells in the afferent arteriole wall, the macula densa of the distal tubule, and extraglomerular mesangial cells.', identify: ['Afferent arteriole', 'Juxtaglomerular (granular) cells', 'Macula densa', 'Efferent arteriole', 'Extraglomerular mesangial cells'] },
        { type: 'slide', n: 9, caption: 'Light micrograph: juxtaglomerular cells in the afferent arteriole next to the macula densa and Bowman’s capsule.', identify: ['Juxtaglomerular cells', 'Macula densa', 'Afferent arteriole', 'Lumen of Bowman’s capsule'] },
        { type: 'slide', n: 10, caption: 'Electron micrograph of juxtaglomerular cells packed with dense secretory (renin) granules.', identify: ['Renin granules', 'Modified smooth muscle cell'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'The calcium paradox: one rule explains all renin control',
          text: 'In nearly every secretory cell, **↑ Ca²⁺ triggers exocytosis**. In JG cells it is the reverse: **↑ intracellular Ca²⁺ INHIBITS renin release; ↓ Ca²⁺ STIMULATES it**. Then: (1) **high pressure** stretches the afferent arteriole → myogenic-like ↑ Ca²⁺ → ↓ renin; **low pressure** → ↓ Ca²⁺ → ↑ renin. (2) **β₁ stimulation** → cAMP → ↓ Ca²⁺ availability → ↑ renin (a "vasodilator-like" response). (3) **Vasoconstrictors** (Ang II, α₁ agonists, endothelin, V₁) raise JG Ca²⁺ → ↓ renin; **vasodilators** (nitrates, nitroprusside) lower it → ↑ renin. A JG cell behaves like a smooth muscle cell that releases renin whenever it would have relaxed.',
        },
      ],
    },
    {
      id: 'pressure',
      title: 'Control 1: renal perfusion pressure',
      nodes: [
        {
          type: 'list',
          items: [
            'The **afferent arteriole acts as an intrarenal baroreceptor**: **increased pressure (stretch) inhibits renin release**.',
            'Plasma renin activity is **very low at and above normal MAP** and **rises steeply as renal perfusion pressure falls below ~90 mmHg**.',
            'Renal perfusion pressure triggers a **myogenic response**: **increased pressure → ↑ Ca²⁺ in afferent arterioles (constriction) and in JG cells (suppressed renin)**; **reduced pressure → ↓ myogenic tone, ↓ Ca²⁺ → ↑ renin**.',
            'Renin release is sensitive to changes of **as little as 3 mmHg** and responds in **under 15 seconds**.',
            'Renin release drives **Ang II formation**, and **Ang II feeds back to inhibit JG cells**. The reverse also holds (low renin → low Ang II → more renin), which is why **ACE inhibitors and ARBs raise renin levels**.',
          ],
        },
        { type: 'slide', n: 14, caption: 'Three controls on JG cells: the afferent arteriole baroreceptor (stretch inhibits), sympathetic β₁ stimulation (increases) and macula densa NaCl (high NaCl inhibits).', identify: ['Intrarenal baroreceptor (afferent arteriole)', 'Sympathetic nerves (β₁)', 'Macula densa (NaCl)', 'Renin-containing JG cells'] },
        { type: 'slide', n: 18, caption: 'Plasma renin activity vs renal perfusion pressure: minimal at normal MAP, rising steeply as pressure falls.', identify: ['Normal mean arterial pressure', 'Steep rise at low perfusion pressure'] },
        { type: 'slide', n: 20, caption: 'Myogenic responses in renal arterioles: ↑ pressure raises Ca²⁺ in afferent arterioles and JG cells (suppressing renin); ↓ pressure does the reverse.', identify: ['Afferent arteriole myogenic constriction', 'JG cell Ca²⁺', 'Renin suppression'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Renovascular hypertension (beyond lecture)',
          items: [
            '**Renal artery stenosis** (atherosclerosis in older men; **fibromuscular dysplasia** in young women, "string of beads") lowers perfusion pressure **beyond the stenosis** → the JG cells sense "hypotension" → **↑ renin → ↑ Ang II and aldosterone** → hypertension, often with **hypokalemia** and an abdominal **bruit**.',
            '**Bilateral** stenosis: GFR depends on Ang II constricting the efferent arteriole, so an **ACE inhibitor/ARB causes acute kidney injury** (creatinine rises >30%).',
            'Unilateral: the affected kidney shrinks; the contralateral kidney has suppressed renin.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'sympathetic',
      title: 'Control 2: renal sympathetic nerves',
      nodes: [
        {
          type: 'list',
          items: [
            'Sympathetic fibers to the kidneys arise from the lower thoracic and upper lumbar cord (the slide labels **T12–L2**).',
            'Renal sympathetic nerves **enhance the sensitivity of renin release** (the pressure–renin curve shifts to the right: more renin at any pressure); **blockade or destruction** of the renal nerves **reduces the sensitivity**.',
            'JG cells have **β-adrenergic receptors (β₁)**: β agonists directly stimulate **cAMP**, which **decreases JG intracellular Ca²⁺ availability**, promotes a "vasodilator-like" response and **increases active renin release**.',
            'JG cells have **no cholinergic (parasympathetic) fibers**.',
          ],
        },
        { type: 'slide', n: 25, caption: 'Sympathetic outflow to the kidneys arises from the lower thoracic and upper lumbar spinal cord.', identify: ['Sympathetic chain', 'Renal sympathetic fibers', 'Thoracolumbar outflow'] },
        { type: 'slide', n: 28, caption: 'Renal sympathetic stimulation shifts the renin–pressure curve: more renin at any given renal perfusion pressure.', identify: ['Normal curve', 'Renal sympathetic stimulation'] },
        { type: 'slide', n: 29, caption: 'Destruction of the renal nerves shifts the renin–pressure curve the other way: less renin at a given pressure.', identify: ['Normal curve', 'Destruction of renal nerves'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Which β receptor? β₁',
          text: 'Two slides label the JG receptor with question marks ("β-1, -3?" and "β2 (3?)"). The lecture’s own JGA diagram, and boards, say **β₁**. That is why **β-blockers lower renin** (part of their antihypertensive action, beyond) and why sympathetic activation in heart failure and hemorrhage drives the RAAS. Answer **β₁** on exams.',
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'OMM: renal sympathetics and viscerosomatic levels (beyond lecture)',
          items: [
            'Osteopathic texts place the **kidney (and upper ureter) viscerosomatic reflex at T10–L1**; the lecture labels the renal sympathetic outflow **T12–L2**. Know **T10–L1** for COMLEX.',
            '**Chapman reflex points for the kidney**: anterior, ~1 inch superior and 1 inch lateral to the **umbilicus**; posterior, between the **spinous and transverse processes of T12–L1**.',
            'Somatic dysfunction at these levels (paraspinal tissue texture change, rotation) may accompany renal disease; **rib raising and paraspinal inhibition** aim to reduce excessive sympathetic tone.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'macula-densa',
      title: 'Control 3: the macula densa',
      nodes: [
        {
          type: 'list',
          items: [
            'The **macula densa** in the distal tubule senses tubular fluid [Na⁺] plus flow rate: the **"tubular Na⁺ load"**.',
            'Being in close proximity to the **afferent arteriole**, the macula densa releases **paracrine mediators** that adjust renin release from the JG cells.',
            '**High tubular Na⁺ delivery suppresses** renin release → facilitates Na⁺ and water loss. **Reduced delivery increases** renin release → promotes Na⁺ and water retention.',
          ],
        },
        { type: 'slide', n: 31, caption: 'The juxtaglomerular apparatus at the vascular pole: macula densa cells of the distal tubule abut the afferent arteriole’s JG cells.', identify: ['Macula densa', 'Juxtaglomerular cells', 'Afferent arteriole', 'Extraglomerular mesangial cells'] },
        { type: 'slide', n: 33, caption: 'Tubuloglomerular feedback regulation of renin: the macula densa senses tubular Na⁺ load and signals the JG cells.', identify: ['Macula densa', 'Afferent arteriole', 'Granular (JG) cells'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Two signals, and a terminology point',
          text: 'The lecture calls this "tubuloglomerular feedback (TGF)." Strictly, **TGF** is the macula densa’s control of **afferent arteriolar tone (GFR)**; its control of **renin** is often called the **macula densa mechanism**, though both run through the same sensor. **Low NaCl** → macula densa makes **PGE₂ (COX-2) and NO (nNOS)** → **↑ renin** and afferent dilation. **High NaCl** → **adenosine (A₁)** and ATP → **↓ renin** and afferent constriction (↓ GFR) (beyond). **Loop diuretics** block NKCC2 in the macula densa, which reads as "low NaCl" → **↑ renin**; **NSAIDs** blunt the COX-2 signal → ↓ renin (hyporeninemic hypoaldosteronism, hyperkalemia).',
        },
      ],
    },
    {
      id: 'drugs-degradation',
      title: 'Drugs, feedback and renin clearance',
      nodes: [
        {
          type: 'table',
          head: ['Renin release directly suppressed by', 'Renin release directly stimulated by'],
          rows: [
            ['**Angiotensin II** (short-loop feedback)', '**Nitroglycerin**'],
            ['**Phenylephrine** (α₁ agonist)', '**Nitroprusside**'],
            ['**Endothelin**', '**Any direct vasodilator** (hydralazine, beyond)'],
            ['**Vasopressin (via V₁)**', '**β agonists** (β₁)'],
            ['↑ BP, ↑ NaCl delivery', '↓ BP, ↓ NaCl delivery (high-salt vs **low-salt diet**)'],
          ],
        },
        {
          type: 'p',
          text: 'Rule: **all vasodilators seem to stimulate renin release and all vasoconstrictors seem to inhibit it**, both **directly on JG cells** (Ca²⁺) and **indirectly via arterial pressure** (a vasodilator lowers BP, which also raises renin).',
        },
        {
          type: 'table',
          beyondLecture: true,
          head: ['Drug', 'Renin', 'Ang I', 'Ang II', 'Aldosterone', 'Bradykinin'],
          rows: [
            ['**ACE inhibitor** (lisinopril)', '↑', '↑', '↓', '↓', '**↑**'],
            ['**ARB** (losartan)', '↑', '↑', '↑', '↓', 'Normal'],
            ['**Direct renin inhibitor** (aliskiren)', '↑ (concentration; activity ↓)', '↓', '↓', '↓', 'Normal'],
            ['**β-blocker**', '↓', '↓', '↓', '↓', 'Normal'],
            ['**Thiazide/loop diuretic**', '↑', '↑', '↑', '↑', 'Normal'],
            ['**MRA** (spironolactone)', '↑', '↑', '↑', '↑ (blocked receptor)', 'Normal'],
          ],
        },
        {
          type: 'list',
          items: [
            '**Ang II** is degraded by **systemic peptidases (angiotensinases)** within about **5 minutes**, so its effects stop quickly once renin falls.',
            '**Renin** is broken down mainly by the **LIVER**. **Any condition that limits hepatic blood flow** (heart failure, cirrhosis, shock) **slows renin degradation** → **↑ circulating renin** → peripheral vasoconstriction, **↑ aldosterone**, Na⁺ and water retention.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why heart failure and cirrhosis retain salt',
          text: 'In **heart failure**, low effective arterial volume lowers renal perfusion pressure, raises renal sympathetic (β₁) activity, and lowers distal NaCl delivery: **all three renin stimuli at once**. Congested, underperfused livers then **clear renin more slowly**. The result is **secondary hyperaldosteronism**: Na⁺ and water retention that worsens edema and preload, plus Ang II–driven afterload and remodeling. That is why **ACE inhibitors/ARBs/ARNIs and MRAs** reduce mortality in HFrEF (beyond).',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Renin and aldosterone patterns (beyond lecture)',
          items: [
            '**Primary hyperaldosteronism (Conn)**: ↑ aldosterone, **↓ renin** (suppressed by volume and BP), hypertension, hypokalemia, metabolic alkalosis, no edema (aldosterone escape).',
            '**Secondary hyperaldosteronism**: ↑ aldosterone, **↑ renin** (renal artery stenosis, heart failure, cirrhosis, diuretics).',
            '**Renin-secreting JG cell tumor (reninoma)**: very high renin in a young patient with severe hypertension.',
            'Screen with the **aldosterone-to-renin ratio** (high in Conn).',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Where in the nephron is the primary site of REGULATED Na⁺ reabsorption under RAAS control?',
      choices: [
        { text: 'Proximal tubule', why: 'Reabsorbs ~67% but is "obligatory" and changes little.' },
        { text: 'Thin descending limb', why: 'Permeable to water, not a Na⁺ regulatory site.' },
        { text: 'Late distal convoluted tubule and cortical collecting duct (aldosterone)', why: 'Correct.' },
        { text: 'Glomerulus', why: 'Na⁺ is freely filtered, not reabsorbed there.' },
        { text: 'Medullary collecting duct under ADH', why: 'ADH regulates water.' },
      ],
      answer: 2,
      explanation: 'Small distal changes decide Na⁺ balance because the filtered load is huge.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Juxtaglomerular cells are best described as:',
      choices: [
        { text: 'Specialized distal tubule epithelial cells that sense NaCl', why: 'That is the macula densa.' },
        { text: 'Modified vascular smooth muscle cells in the afferent arteriole with no contractile fibers, storing renin', why: 'Correct.' },
        { text: 'Mesangial cells that phagocytose debris', why: 'Intraglomerular mesangial cells.' },
        { text: 'Podocytes', why: 'Visceral epithelium of Bowman’s capsule.' },
        { text: 'Endothelial cells of the efferent arteriole', why: 'JG cells are in the afferent arteriole wall.' },
      ],
      answer: 1,
      explanation: 'JG cells respond like smooth muscle (Ca²⁺) but cannot contract.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Renin release from JG cells is stimulated by:',
      choices: [
        { text: 'A rise in intracellular Ca²⁺', why: 'The calcium paradox: ↑ Ca²⁺ inhibits renin.' },
        { text: 'A fall in intracellular Ca²⁺', why: 'Correct. Unlike most secretory cells, low Ca²⁺ stimulates renin release.' },
        { text: 'Increased afferent arteriolar stretch', why: 'Stretch raises Ca²⁺ and inhibits renin.' },
        { text: 'Angiotensin II', why: 'Inhibits renin (feedback).' },
        { text: 'α₁ agonists', why: 'Raise Ca²⁺ and inhibit renin.' },
      ],
      answer: 1,
      explanation: 'The calcium paradox explains every stimulus and inhibitor of renin.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'An increase in renal perfusion pressure decreases renin release because:',
      choices: [
        { text: 'It increases NaCl in the proximal tubule', why: 'The macula densa is in the distal tubule; this is not the pressure mechanism.' },
        { text: 'Stretch of the afferent arteriole raises Ca²⁺ in JG cells (myogenic-like response)', why: 'Correct.' },
        { text: 'It increases sympathetic activity to the kidney', why: 'Baroreflexes decrease sympathetic outflow when pressure rises.' },
        { text: 'It activates β₁ receptors', why: 'β₁ stimulates renin.' },
        { text: 'It lowers Ang II', why: 'Lower Ang II would increase renin.' },
      ],
      answer: 1,
      explanation: 'The afferent arteriole is an intrarenal baroreceptor.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Renal sympathetic nerves stimulate renin release through which receptor on JG cells?',
      choices: [
        { text: 'α₁', why: 'α₁ raises Ca²⁺ and inhibits renin.' },
        { text: 'β₁', why: 'Correct. Gs → cAMP → ↓ Ca²⁺ availability → ↑ renin.' },
        { text: 'M₃', why: 'JG cells have no cholinergic innervation.' },
        { text: 'V₁', why: 'Vasopressin; inhibits renin.' },
        { text: 'AT1', why: 'Ang II feedback inhibits renin.' },
      ],
      answer: 1,
      explanation: 'β-blockers lower renin.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Increased NaCl delivery to the macula densa:',
      choices: [
        { text: 'Stimulates renin release', why: 'Low NaCl stimulates.' },
        { text: 'Inhibits renin release, facilitating Na⁺ excretion', why: 'Correct.' },
        { text: 'Has no effect on renin', why: 'It is one of the three main controls.' },
        { text: 'Stimulates ADH release', why: 'Not a macula densa effect.' },
        { text: 'Dilates the afferent arteriole', why: 'High NaCl constricts the afferent arteriole (adenosine, TGF).' },
      ],
      answer: 1,
      explanation: 'Low NaCl → PGE₂/NO → ↑ renin; high NaCl → adenosine → ↓ renin.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'A patient started on lisinopril will show which change in plasma renin?',
      choices: [
        { text: 'Decrease, because ACE is blocked', why: 'ACE is downstream of renin.' },
        { text: 'Increase, because Ang II no longer feeds back to inhibit renin release', why: 'Correct.' },
        { text: 'No change', why: 'The feedback loop is interrupted.' },
        { text: 'Decrease, because BP falls', why: 'Falling BP would raise renin further.' },
        { text: 'Decrease, because bradykinin rises', why: 'Bradykinin tends to stimulate renin (vasodilator).' },
      ],
      answer: 1,
      explanation: 'ACE inhibitors and ARBs raise renin.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which drug directly STIMULATES renin release from JG cells?',
      choices: [
        { text: 'Phenylephrine', why: 'Vasoconstrictor; suppresses renin.' },
        { text: 'Vasopressin', why: 'V₁ suppresses renin.' },
        { text: 'Endothelin', why: 'Suppresses renin.' },
        { text: 'Nitroprusside', why: 'Correct. Vasodilators stimulate renin directly and via lower BP.' },
        { text: 'Angiotensin II', why: 'Suppresses renin.' },
      ],
      answer: 3,
      explanation: 'All vasodilators stimulate and all vasoconstrictors inhibit renin release.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which organ is the primary site of renin breakdown?',
      choices: [
        { text: 'Kidney', why: 'Produces renin.' },
        { text: 'Lung', why: 'Site of ACE.' },
        { text: 'Liver', why: 'Correct. Reduced hepatic blood flow slows renin clearance.' },
        { text: 'Spleen', why: 'No.' },
        { text: 'Adrenal cortex', why: 'Makes aldosterone.' },
      ],
      answer: 2,
      explanation: 'Ang II is degraded by systemic peptidases within minutes.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Which effect of angiotensin II is the fastest-acting?',
      choices: [
        { text: 'Aldosterone-mediated Na⁺ reabsorption', why: 'Hours (gene transcription).' },
        { text: 'Arteriolar vasoconstriction via AT1 receptors', why: 'Correct. Within 1–2 minutes.' },
        { text: 'Cardiac remodeling', why: 'Weeks to months.' },
        { text: 'Thirst-driven water intake', why: 'Requires drinking.' },
        { text: 'Increased hematocrit', why: 'Not an Ang II effect.' },
      ],
      answer: 1,
      explanation: '"Very fast" vasoconstriction vs "not so fast" aldosterone.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'How sensitive and fast is the renin response to a fall in renal perfusion pressure?',
      choices: [
        { text: 'Requires a 30 mmHg fall and hours', why: 'Much more sensitive and faster.' },
        { text: 'Detects changes of about 3 mmHg within 15 seconds', why: 'Correct.' },
        { text: 'Only responds below 40 mmHg', why: 'Responds near normal pressures.' },
        { text: 'Requires sympathetic nerves', why: 'The baroreceptor mechanism is intrinsic; nerves modulate sensitivity.' },
        { text: 'Takes days', why: 'Seconds.' },
      ],
      answer: 1,
      explanation: 'The afferent arteriole baroreceptor is highly sensitive.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Destruction of the renal sympathetic nerves would:',
      choices: [
        { text: 'Abolish renin release entirely', why: 'Pressure and macula densa mechanisms persist.' },
        { text: 'Reduce the sensitivity of renin release to falling pressure', why: 'Correct. The pressure–renin curve shifts toward lower renin.' },
        { text: 'Increase renin release', why: 'Sympathetic stimulation increases renin.' },
        { text: 'Convert JG cells into contractile cells', why: 'No.' },
        { text: 'Block the macula densa', why: 'Independent mechanism.' },
      ],
      answer: 1,
      explanation: 'Renal nerves enhance, and their loss reduces, renin sensitivity.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 29-year-old woman has resistant hypertension (172/104) and a soft epigastric bruit. K⁺ 3.2 mEq/L; plasma renin and aldosterone are both elevated. CT angiography shows a "string of beads" appearance of the right renal artery. What mechanism drives her hypertension?',
      choices: [
        { text: 'Autonomous aldosterone secretion suppressing renin', why: 'Renin is high, not suppressed.' },
        { text: 'Reduced perfusion pressure distal to the stenosis lowers JG cell Ca²⁺, increasing renin, Ang II and aldosterone', why: 'Correct. Fibromuscular dysplasia causing renovascular hypertension.' },
        { text: 'Excess ANP', why: 'Would lower BP.' },
        { text: 'Increased macula densa NaCl delivery', why: 'Would suppress renin.' },
        { text: 'Pheochromocytoma', why: 'No episodic symptoms; imaging shows renal artery disease.' },
      ],
      answer: 1,
      explanation: 'Secondary hyperaldosteronism with high renin.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A 74-year-old man with bilateral renal artery stenosis is started on lisinopril. Within a week his creatinine rises from 1.3 to 2.4 mg/dL. Why?',
      choices: [
        { text: 'Lisinopril constricts the afferent arteriole', why: 'It removes Ang II–mediated efferent constriction.' },
        { text: 'Loss of Ang II–mediated efferent arteriolar constriction, which was maintaining glomerular pressure and GFR', why: 'Correct.' },
        { text: 'Increased renin causes renal vasoconstriction', why: 'Renin rises, but Ang II cannot be formed.' },
        { text: 'Bradykinin-induced nephritis', why: 'Not the mechanism.' },
        { text: 'Hyperkalemia directly reduces GFR', why: 'Not the mechanism.' },
      ],
      answer: 1,
      explanation: 'ACEi/ARB are contraindicated in bilateral renal artery stenosis.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 52-year-old woman with hypertension is started on metoprolol. Besides lowering heart rate, which RAAS effect contributes to her lower blood pressure?',
      choices: [
        { text: 'β₁ blockade at JG cells reduces cAMP and renin release', why: 'Correct.' },
        { text: 'β₂ blockade increases renin', why: 'Metoprolol is β₁-selective, and β blockade lowers renin.' },
        { text: 'Metoprolol inhibits ACE', why: 'No.' },
        { text: 'Metoprolol increases macula densa NaCl delivery', why: 'Not a direct effect.' },
        { text: 'Metoprolol blocks aldosterone receptors', why: 'That is spironolactone.' },
      ],
      answer: 0,
      explanation: 'Sympathetic β₁ stimulation is one of the three main renin controls.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 66-year-old man with HFrEF (EF 25%) has rising edema despite diet adherence. Plasma renin and aldosterone are markedly elevated; liver ultrasound shows congestive hepatopathy. Which factors raise his renin?',
      choices: [
        { text: 'Only reduced renal perfusion pressure', why: 'Several factors contribute.' },
        { text: 'Reduced renal perfusion, increased renal sympathetic (β₁) activity, reduced distal NaCl delivery, and slower hepatic renin clearance', why: 'Correct. All renin stimuli act at once, and a congested liver clears renin slowly.' },
        { text: 'Increased ANP', why: 'ANP inhibits renin.' },
        { text: 'Increased renal perfusion pressure', why: 'Perfusion is reduced.' },
        { text: 'Primary hyperaldosteronism', why: 'Renin is high, so this is secondary.' },
      ],
      answer: 1,
      explanation: 'Secondary hyperaldosteronism drives Na⁺ and water retention in HF; RAAS blockade and MRAs improve survival.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 44-year-old woman with hypertension (164/98), K⁺ 2.9 mEq/L and metabolic alkalosis has a high plasma aldosterone with a very LOW plasma renin activity. CT shows a 1.5 cm left adrenal nodule. Why is her renin low?',
      choices: [
        { text: 'Aldosterone-driven Na⁺ and volume retention raises renal perfusion pressure and distal NaCl delivery, suppressing JG renin release', why: 'Correct. Primary hyperaldosteronism (Conn syndrome).' },
        { text: 'Renal artery stenosis', why: 'Would raise renin.' },
        { text: 'β₁ overstimulation', why: 'Would raise renin.' },
        { text: 'Liver failure', why: 'Would raise renin.' },
        { text: 'ACE inhibitor use', why: 'Would raise renin.' },
      ],
      answer: 0,
      explanation: 'High aldosterone-to-renin ratio = primary hyperaldosteronism.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 58-year-old man starts lisinopril and two weeks later develops a persistent dry cough. A month later he has sudden swelling of the lips and tongue. What mechanism links both?',
      choices: [
        { text: 'Ang II excess', why: 'Ang II falls on ACE inhibitors.' },
        { text: 'Accumulation of bradykinin because ACE (kininase II) no longer degrades it', why: 'Correct. Switch to an ARB (after angioedema, use caution with any RAAS agent).' },
        { text: 'Histamine release from mast cells', why: 'ACEi angioedema is bradykinin-mediated, not histaminergic (antihistamines do not help).' },
        { text: 'Renin deficiency', why: 'Renin rises.' },
        { text: 'Aldosterone excess', why: 'Aldosterone falls.' },
      ],
      answer: 1,
      explanation: 'ACE has two jobs: making Ang II and degrading bradykinin.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 61-year-old woman with heart failure takes furosemide 80 mg daily. Her plasma renin is high. How does the loop diuretic stimulate renin, apart from volume loss?',
      choices: [
        { text: 'It blocks NKCC2 in macula densa cells, so they sense "low NaCl" and signal JG cells to release renin', why: 'Correct. The macula densa uses NKCC2 to sense NaCl.' },
        { text: 'It activates β₁ receptors', why: 'Not a direct effect.' },
        { text: 'It raises JG Ca²⁺', why: 'That would inhibit renin.' },
        { text: 'It increases Ang II feedback', why: 'Would lower renin.' },
        { text: 'It increases renal perfusion pressure', why: 'Would suppress renin.' },
      ],
      answer: 0,
      explanation: 'Low macula densa NaCl → PGE₂/NO → renin.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A 49-year-old man with chronic kidney disease has paraspinal tissue texture changes and rotational somatic dysfunction at the thoracolumbar junction, plus a tender Chapman point just superior and lateral to the umbilicus. Which spinal levels and reflex best explain these findings?',
      choices: [
        { text: 'T1–T4; cardiac viscerosomatic reflex', why: 'Heart levels.' },
        { text: 'T5–T9; gastric viscerosomatic reflex', why: 'Upper GI levels.' },
        { text: 'T10–L1; renal viscerosomatic reflex via sympathetic afferents/efferents', why: 'Correct. Kidney sympathetic levels; the anterior kidney Chapman point is 1 inch superior and lateral to the umbilicus.' },
        { text: 'L2–L4; lumbar plexus radiculopathy', why: 'Somatic nerve problem, not viscerosomatic.' },
        { text: 'S2–S4; pelvic splanchnic (parasympathetic) reflex', why: 'Pelvic viscera, not the kidney.' },
      ],
      answer: 2,
      explanation: 'The lecture labels renal sympathetic outflow T12–L2; osteopathic boards use T10–L1 for the kidney viscerosomatic reflex.',
      omm: true,
      beyondLecture: true,
    },
  ],
};
