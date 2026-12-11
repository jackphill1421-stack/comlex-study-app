// Source: FMM2/Physiology_export (1).zip › PHY#15 - Regulation of the Peripheral Circulation - extrinsic control 2026.pptx — Robert A. Johnson (19 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const systemicSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Systemic (extrinsic) regulators of arteriolar tone. Sympathetic nerve terminals release norepinephrine onto alpha-1 receptors (Gq, calcium) causing constriction in most beds; this tone is present even at rest. The adrenal medulla releases epinephrine, which acts on beta-2 receptors (Gs, cAMP) in skeletal muscle arterioles to dilate at low concentrations and on alpha-1 receptors to constrict at high concentrations. The kidney releases renin, generating angiotensin II, which acts on AT1 receptors (Gq) to constrict and stimulates aldosterone. The posterior pituitary releases ADH (vasopressin), which acts on V1 receptors (Gq) on vessels to constrict and on V2 receptors (Gs) in the collecting duct to retain water. Stretched atria release ANP, whose receptor is a guanylyl cyclase that raises cGMP, causing dilation and natriuresis.">
<style>
.xc-t{fill:var(--ink);font-size:13px;font-weight:700}
.xc-h{fill:var(--muted);font-size:11px;font-weight:700}
.xc-n{fill:var(--ink);font-size:12px;font-weight:700}
.xc-s{fill:var(--muted);font-size:10.5px}
</style>
<defs><marker id="xc-ar" viewBox="0 0 8 8" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--line)"/></marker></defs>
<text class="xc-t" x="340" y="18" text-anchor="middle">Extrinsic control of arteriolar tone</text>
<text class="xc-h" x="95" y="38" text-anchor="middle">SOURCE</text>
<text class="xc-h" x="260" y="38" text-anchor="middle">MESSENGER</text>
<text class="xc-h" x="430" y="38" text-anchor="middle">RECEPTOR · SIGNAL</text>
<text class="xc-h" x="595" y="38" text-anchor="middle">EFFECT</text>
<g fill="var(--paper)" stroke="var(--line)">
<rect x="20" y="48" width="150" height="44" rx="6"/><rect x="20" y="100" width="150" height="44" rx="6"/><rect x="20" y="152" width="150" height="44" rx="6"/><rect x="20" y="204" width="150" height="44" rx="6"/><rect x="20" y="256" width="150" height="44" rx="6"/>
<rect x="190" y="48" width="140" height="44" rx="6"/><rect x="190" y="100" width="140" height="44" rx="6"/><rect x="190" y="152" width="140" height="44" rx="6"/><rect x="190" y="204" width="140" height="44" rx="6"/><rect x="190" y="256" width="140" height="44" rx="6"/>
<rect x="350" y="48" width="160" height="44" rx="6"/><rect x="350" y="100" width="160" height="44" rx="6"/><rect x="350" y="152" width="160" height="44" rx="6"/><rect x="350" y="204" width="160" height="44" rx="6"/><rect x="350" y="256" width="160" height="44" rx="6"/>
</g>
<rect x="530" y="48" width="130" height="44" rx="6" fill="var(--fill1)" stroke="var(--c1)"/>
<rect x="530" y="100" width="130" height="44" rx="6" fill="var(--fill3)" stroke="var(--c3)"/>
<rect x="530" y="152" width="130" height="44" rx="6" fill="var(--fill1)" stroke="var(--c1)"/>
<rect x="530" y="204" width="130" height="44" rx="6" fill="var(--fill1)" stroke="var(--c1)"/>
<rect x="530" y="256" width="130" height="44" rx="6" fill="var(--fill3)" stroke="var(--c3)"/>
<g stroke="var(--line)" stroke-width="1.5" marker-end="url(#xc-ar)">
<line x1="170" y1="70" x2="188" y2="70"/><line x1="330" y1="70" x2="348" y2="70"/><line x1="510" y1="70" x2="528" y2="70"/>
<line x1="170" y1="122" x2="188" y2="122"/><line x1="330" y1="122" x2="348" y2="122"/><line x1="510" y1="122" x2="528" y2="122"/>
<line x1="170" y1="174" x2="188" y2="174"/><line x1="330" y1="174" x2="348" y2="174"/><line x1="510" y1="174" x2="528" y2="174"/>
<line x1="170" y1="226" x2="188" y2="226"/><line x1="330" y1="226" x2="348" y2="226"/><line x1="510" y1="226" x2="528" y2="226"/>
<line x1="170" y1="278" x2="188" y2="278"/><line x1="330" y1="278" x2="348" y2="278"/><line x1="510" y1="278" x2="528" y2="278"/>
</g>
<text class="xc-n" x="95" y="67" text-anchor="middle">Sympathetic nerves</text><text class="xc-s" x="95" y="82" text-anchor="middle">tonic, even at rest</text>
<text class="xc-n" x="260" y="75" text-anchor="middle">Norepinephrine</text>
<text class="xc-n" x="430" y="67" text-anchor="middle">α₁ · Gq → IP₃, Ca²⁺</text><text class="xc-s" x="430" y="82" text-anchor="middle">most arterioles and veins</text>
<text class="xc-n" x="595" y="75" text-anchor="middle">CONSTRICT</text>
<text class="xc-n" x="95" y="119" text-anchor="middle">Adrenal medulla</text><text class="xc-s" x="95" y="134" text-anchor="middle">fight-or-flight</text>
<text class="xc-n" x="260" y="127" text-anchor="middle">Epinephrine</text>
<text class="xc-n" x="430" y="119" text-anchor="middle">β₂ · Gs → cAMP</text><text class="xc-s" x="430" y="134" text-anchor="middle">skeletal muscle arterioles</text>
<text class="xc-n" x="595" y="119" text-anchor="middle">DILATE</text><text class="xc-s" x="595" y="134" text-anchor="middle">(constrict, high dose)</text>
<text class="xc-n" x="95" y="171" text-anchor="middle">Kidney (renin)</text><text class="xc-s" x="95" y="186" text-anchor="middle">↓ perfusion, β₁, ↓ NaCl</text>
<text class="xc-n" x="260" y="171" text-anchor="middle">Angiotensin II</text><text class="xc-s" x="260" y="186" text-anchor="middle">peptide, t½ minutes</text>
<text class="xc-n" x="430" y="171" text-anchor="middle">AT1 · Gq</text><text class="xc-s" x="430" y="186" text-anchor="middle">+ aldosterone release</text>
<text class="xc-n" x="595" y="171" text-anchor="middle">CONSTRICT</text><text class="xc-s" x="595" y="186" text-anchor="middle">+ Na⁺ retention</text>
<text class="xc-n" x="95" y="223" text-anchor="middle">Posterior pituitary</text><text class="xc-s" x="95" y="238" text-anchor="middle">↑ osmolality, ↓ BP/volume</text>
<text class="xc-n" x="260" y="223" text-anchor="middle">ADH (vasopressin)</text>
<text class="xc-n" x="430" y="223" text-anchor="middle">V₁ · Gq (vessels)</text><text class="xc-s" x="430" y="238" text-anchor="middle">V₂ · Gs (collecting duct)</text>
<text class="xc-n" x="595" y="223" text-anchor="middle">CONSTRICT</text><text class="xc-s" x="595" y="238" text-anchor="middle">+ water retention</text>
<text class="xc-n" x="95" y="275" text-anchor="middle">Cardiac atria</text><text class="xc-s" x="95" y="290" text-anchor="middle">stretch (volume excess)</text>
<text class="xc-n" x="260" y="283" text-anchor="middle">ANP</text>
<text class="xc-n" x="430" y="275" text-anchor="middle">NPR-A = guanylyl cyclase</text><text class="xc-s" x="430" y="290" text-anchor="middle">↑ cGMP</text>
<text class="xc-n" x="595" y="275" text-anchor="middle">DILATE</text><text class="xc-s" x="595" y="290" text-anchor="middle">+ natriuresis</text>
<text class="xc-s" x="340" y="320" text-anchor="middle">Parasympathetic innervation of vessels is scarce; its physiological role is questionable.</text>
</svg>`;

export default {
  summary: [
    '**Extrinsic (systemic) control** of arteriolar tone comes from the **autonomic nervous system** and **hormones**; it sets **TPR** to the body’s needs, while intrinsic (local) control matches flow to each tissue’s demand.',
    '**Sympathetic innervation is extensive**: **norepinephrine → α₁** receptors → constriction → ↓ diameter → ↑ resistance. This **sympathetic vasoconstrictor tone is present even at rest**, so losing it (**spinal cord injury**, interruption of higher centers, anesthesia overdose) causes **hypotension and even neurogenic shock**; it also **maintains BP when cardiac output is compromised**. **β₂** receptors in **skeletal muscle arterioles** cause **dilation** (circulating **epinephrine** from the adrenal medulla). **Parasympathetic** innervation of vessels is **scarce** and of questionable significance.',
    '**RAAS**: renin (kidney) → angiotensin I → ACE → **angiotensin II** (peptide; half-life minutes; fast; **AT1** receptors) → **arteriolar vasoconstriction** and **aldosterone** release from the **zona glomerulosa** (slower Na⁺ and water retention).',
    '**ADH (vasopressin)** contributes to **short- and long-term** BP regulation. Stimuli: **↑ plasma osmolality** (hypothalamic osmoreceptors; most sensitive) and **↓ arterial pressure/blood volume**, stress, hypoglycemia (non-osmotic). **V₁** (Gq) → **vasoconstriction** (↑ SVR); **V₂** (Gs) → **water retention** (↑ blood volume → ↑ preload → ↑ CO). Alcohol inhibits ADH.',
    '**Long-term regulation**: tissue **capillary density** changes with use: chronic muscle stimulation (training) **increases** capillary density. **Angiogenesis promoters**: **VEGF**, **FGFs**, **angiopoietin-1**; **inhibitors**: **endostatin**, **angiostatin**, **angiopoietin-2**.',
  ],
  sections: [
    {
      id: 'autonomic',
      title: 'Autonomic regulation',
      nodes: [
        { type: 'svg', title: 'Systemic regulators of arteriolar tone', svg: systemicSvg },
        {
          type: 'list',
          items: [
            'Neural regulation of arteriolar tone is achieved by the **autonomic nervous system**, overwhelmingly the **sympathetic** division.',
            '**α₁ adrenergic receptors** are found in arterioles of several vascular beds → contraction → **diameter ↓ → resistance ↑**. Released transmitter: mostly **norepinephrine** from sympathetic nerve endings.',
            'This **sympathetic vasoconstrictor tone** is very important in BP regulation: it provides constriction **even under normal conditions at rest** and **helps maintain BP when cardiac output is compromised** (hemorrhage, heart failure).',
            '**β₂ adrenergic receptors** in arterioles of **skeletal muscle** → relaxation → **diameter ↑ → resistance ↓**. The ligand is mainly **circulating epinephrine** from the **adrenal medulla**; norepinephrine binds β₂ only weakly.',
            '**Parasympathetic** innervation of vessels is **scarce**; its role is not well established (exceptions: erectile tissue and salivary glands via NO/VIP, beyond).',
          ],
        },
        { type: 'slide', n: 5, caption: 'Neural regulation of arteriolar tone: sympathetic α₁ constriction (tonic) and β₂ dilation in skeletal muscle; scarce parasympathetic innervation.', identify: ['Sympathetic nerve terminal', 'α₁ receptor', 'β₂ receptor'] },
        { type: 'slide', n: 6, caption: 'Sympathetic postganglionic neurons release norepinephrine (α₁ → constriction); the adrenal medulla secretes epinephrine (β₂ → dilation in skeletal muscle).', identify: ['Norepinephrine (nerve)', 'Epinephrine (adrenal medulla)', 'α receptor: vasoconstriction', 'β₂ receptor: vasodilation'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why cutting the sympathetic outflow drops BP',
          text: 'Arterioles sit partly constricted because sympathetic nerves fire continuously (~1–2 Hz at rest, beyond). That basal α₁ tone keeps TPR high enough for MAP ≈ 90 mmHg. A **high spinal cord injury** (above ~T6) or **high spinal anesthesia** removes it: arterioles and veins dilate → **TPR ↓** and **venous pooling ↓ preload** → hypotension. Because the cardiac sympathetics (T1–T4) are also lost, the heart cannot speed up: **neurogenic shock = hypotension with bradycardia and warm, dry skin** (beyond).',
        },
        {
          type: 'table',
          beyondLecture: true,
          head: ['Drug', 'Receptors', 'TPR', 'HR', 'Use / clue'],
          rows: [
            ['**Phenylephrine**', 'α₁', '↑', '↓ (reflex)', 'Hypotension under anesthesia; nasal decongestant'],
            ['**Norepinephrine**', 'α₁ > β₁', '↑↑', '↓ or no change (reflex offsets β₁)', 'First-line vasopressor in **septic shock**'],
            ['**Epinephrine**', 'β (low dose), α₁ (high dose)', '↓ low / ↑ high', '↑', '**Anaphylaxis**, cardiac arrest'],
            ['**Isoproterenol**', 'β₁ = β₂', '↓', '↑↑', 'Bradycardia; shows pure β effects'],
            ['**Prazosin/doxazosin**', 'α₁ blockade', '↓', '↑ (reflex)', 'HTN, BPH; **first-dose orthostatic hypotension**'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Epinephrine reversal (beyond lecture)',
          text: 'After an **α-blocker** (e.g., phenoxybenzamine), epinephrine’s α₁ constriction is blocked but its **β₂ dilation remains**, so epinephrine **lowers** BP instead of raising it. Norepinephrine (little β₂) and phenylephrine (pure α₁) simply lose their pressor effect. Classic pharmacology vignette.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'hormonal',
      title: 'Hormonal regulation: RAAS and vasopressin',
      nodes: [
        {
          type: 'list',
          items: [
            'A **fall in blood pressure** (renal perfusion pressure) triggers **renin** release from the kidney; renin converts **angiotensinogen** (liver) to **angiotensin I**, and **ACE** (mainly pulmonary endothelium) converts it to **angiotensin II**.',
            'The RAAS has **two active hormones with different chemical properties**: **angiotensin II** (peptide) and **aldosterone** (steroid).',
            '**Angiotensin II**: peptide hormone → **short half-life (minutes)**, **fast action** via cell-surface **AT1 receptors**: (1) **vasoconstriction of arteriolar smooth muscle**; (2) **stimulates aldosterone secretion** from the **zona glomerulosa** of the adrenal cortex.',
            '**Aldosterone** (steroid, nuclear receptor) acts more slowly (hours) to increase **Na⁺ and water reabsorption** in the distal nephron. (Details in the RAS lecture.)',
          ],
        },
        { type: 'slide', n: 10, caption: 'RAAS: fall in blood pressure → renin → angiotensin I → (ACE, lung) → angiotensin II → vasoconstriction and aldosterone → restores blood pressure.', identify: ['Kidney (renin)', 'Liver (angiotensinogen)', 'Lung (ACE)', 'Adrenal (aldosterone)', 'Arterioles (vasoconstriction)'] },
        { type: 'slide', n: 11, caption: 'Angiotensin II and aldosterone: stimuli for renin, Ang II vasoconstriction, aldosterone-driven NaCl and H₂O reabsorption.', identify: ['Angiotensinogen', 'Renin', 'Angiotensin I → II (ACE)', 'Aldosterone', 'Vasoconstriction'] },
        {
          type: 'list',
          items: [
            '**ADH (vasopressin)** contributes to **both short-term and long-term** BP regulation.',
            '**Osmotic stimuli**: ↑ plasma osmolality → **osmoreceptors** (hypothalamus, portal vein) → **supraoptic/paraventricular nuclei** → ADH release from the **posterior pituitary**; also **thirst**.',
            '**Non-osmotic stimuli**: ↓ **arterial pressure** or **blood volume** (volume receptors in the heart and arterial baroreceptors), **stress**, **hypoglycemia**. **Alcohol inhibits** ADH release.',
            '**V₁ receptors** (vascular smooth muscle) → **↑ systemic vascular resistance** → ↑ arterial pressure (short term).',
            '**V₂ receptors** (renal collecting duct) → **water retention** → ↑ blood volume → ↑ LV preload → ↑ CO → ↑ arterial pressure (long term).',
            'Pathway shown on the slide: ↓ MAP → ↑ **sympathetic activity** → ↑ ADH release, so both inputs converge.',
          ],
        },
        { type: 'slide', n: 13, caption: 'ADH: osmotic and non-osmotic stimuli; V₁ (vasoconstriction, ↑ SVR) and V₂ (water retention, ↑ blood volume) both raise MAP.', identify: ['Osmoreceptors', 'Volume receptors', 'Posterior pituitary', 'V₁ receptor: vasoconstriction', 'V₂ receptor: water retention'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why vasopressin matters most when BP is falling',
          text: 'At normal plasma levels, ADH acts almost purely on **V₂** (concentrating urine); its vasoconstrictor effect is minor. In **severe hypotension** (hemorrhage, septic shock), the baroreceptor-driven ADH surge reaches levels where **V₁ vasoconstriction** becomes important. Vasopressin also stays effective in **acidosis**, when catecholamine receptors respond poorly; that is why low-dose vasopressin is added to norepinephrine in **septic shock** (beyond).',
        },
        {
          type: 'table',
          beyondLecture: true,
          head: ['Hormone', 'Released by', 'Vascular action', 'Renal action'],
          rows: [
            ['**Angiotensin II**', '↓ renal perfusion, β₁, ↓ NaCl at macula densa', 'Constricts (AT1); efferent > afferent arteriole', 'PT Na⁺ reabsorption; aldosterone; ADH and thirst'],
            ['**Aldosterone**', 'Ang II, **↑ K⁺**, ACTH', '—', 'Principal cells: ENaC Na⁺ reabsorption, K⁺ and H⁺ secretion'],
            ['**ADH**', '↑ osmolality, ↓ volume/BP', 'V₁ constriction', 'V₂: aquaporin-2 water reabsorption'],
            ['**ANP / BNP**', '**Atrial / ventricular stretch**', 'Dilates (cGMP)', 'Natriuresis; ↑ GFR (afferent dilation, efferent constriction); inhibits renin and aldosterone'],
          ],
        },
      ],
    },
    {
      id: 'long-term',
      title: 'Long-term regulation: capillary density',
      nodes: [
        {
          type: 'list',
          items: [
            'Over weeks, tissues adjust their **vascular supply**: **capillary density increases with muscle use** (e.g., after **30 days of electrical stimulation** of a muscle, or endurance training).',
            'More capillaries → more surface area and shorter diffusion distance → better O₂ delivery at the same flow, and lower resistance of that bed.',
            'Vascular growth is controlled by promoters and inhibitors.',
          ],
        },
        {
          type: 'table',
          head: ['Promoters of vascular growth', 'Inhibitors'],
          rows: [
            ['**Vascular endothelial growth factor (VEGF)**', '**Endostatin**'],
            ['**Fibroblast growth factors (FGFs)**', '**Angiostatin**'],
            ['**Angiopoietin-1 (ANGPT1)**', '**Angiopoietin-2 (ANGPT2)**'],
          ],
        },
        { type: 'slide', n: 16, caption: 'Capillary density in skeletal muscle before and after 30 days of stimulation: many more capillaries after training.', identify: ['Pre-stimulation', '30 days stimulation'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'What drives VEGF? Hypoxia (beyond lecture)',
          text: 'In low O₂, the transcription factor **HIF-1α** escapes degradation (prolyl hydroxylases need O₂ to tag it for VHL-mediated destruction) and turns on **VEGF** and **EPO** genes. That links tissue hypoxia to new capillaries and more red cells. Loss of **VHL** (von Hippel–Lindau) leaves HIF permanently active → highly vascular tumors (hemangioblastomas, clear cell **renal cell carcinoma**) and secondary polycythemia.',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Anti-angiogenic therapy (beyond lecture)',
          items: [
            '**Bevacizumab** (anti-VEGF antibody): colorectal cancer, glioblastoma; adverse effects **hypertension**, proteinuria, impaired wound healing, GI perforation, bleeding.',
            '**Ranibizumab, aflibercept** (intravitreal anti-VEGF): **wet macular degeneration**, **diabetic retinopathy/macular edema**, where hypoxia-driven VEGF causes leaky neovessels.',
            'Tyrosine kinase inhibitors of VEGF receptors (**sunitinib, sorafenib**): RCC, HCC.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'review',
      title: 'Review: vasoactive agents to know',
      nodes: [
        {
          type: 'p',
          text: 'The lecture closes with a list of terms spanning both regulation lectures. Here each is placed by origin, mechanism and effect.',
        },
        {
          type: 'table',
          head: ['Term', 'Origin / type', 'Mechanism', 'Effect on arterioles'],
          rows: [
            ['**Myogenic tone**', 'Local, smooth muscle', 'Stretch → depolarization → Ca²⁺', 'Constrict with ↑ pressure'],
            ['**Autoregulation**', 'Local (myogenic + metabolic; kidney adds TGF)', 'R changes in step with perfusion pressure', 'Flow kept constant'],
            ['**Flow-induced dilation**', 'Local, endothelium', 'Shear stress → eNOS (NO), PGI₂', 'Dilate'],
            ['**Epinephrine**', 'Hormone, adrenal medulla', 'β₂ (Gs) low dose; α₁ (Gq) high dose', 'Dilate muscle beds / constrict'],
            ['**Norepinephrine**', 'Sympathetic neurotransmitter', 'α₁ (Gq → IP₃ → Ca²⁺)', 'Constrict'],
            ['**α₁ and β₂ receptors**', 'Adrenergic receptors', 'Gq vs Gs', 'Constrict vs dilate'],
            ['**Acetylcholine**', 'Neurotransmitter (pharmacologic in vessels)', 'Endothelial M₃ → NO; direct M₃ on denuded smooth muscle', 'Dilate (intact endothelium)'],
            ['**Histamine**', 'Mast cells', 'Endothelial H₁ → NO; ↑ permeability', 'Dilate (hives, anaphylaxis)'],
            ['**Angiotensin II**', 'Hormone (RAAS)', 'AT1 (Gq)', 'Constrict; aldosterone'],
            ['**Nitric oxide**', 'Endothelium (eNOS)', 'Soluble guanylyl cyclase → cGMP → PKG', 'Dilate'],
            ['**Soluble guanylyl cyclase**', 'Enzyme in smooth muscle', 'NO receptor; GTP → cGMP', 'Mediates dilation'],
            ['**PGI₂**', 'Endothelium (COX)', 'IP receptor → cAMP', 'Dilate; anti-platelet'],
            ['**Thromboxane A₂**', 'Platelets (COX-1)', 'TP receptor → Gq', 'Constrict; platelet aggregation'],
            ['**Vasopressin**', 'Posterior pituitary', 'V₁ (Gq) vessels; V₂ (Gs) kidney', 'Constrict; water retention'],
          ],
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Sympathetic vasoconstriction of most arterioles is mediated by norepinephrine acting on:',
      choices: [
        { text: 'β₁ receptors', why: 'Cardiac (and JG cell) receptors.' },
        { text: 'β₂ receptors', why: 'Cause vasodilation.' },
        { text: 'α₁ receptors', why: 'Correct. Gq → IP₃ → Ca²⁺ → contraction.' },
        { text: 'M₃ receptors', why: 'Muscarinic; parasympathetic/endothelial.' },
        { text: 'D₁ receptors', why: 'Dopamine receptors (renal dilation, beyond).' },
      ],
      answer: 2,
      explanation: 'α₁ constricts → diameter ↓ → resistance ↑.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Why can a high spinal cord transection cause hypotension even though the heart and vessels are intact?',
      choices: [
        { text: 'It destroys vascular smooth muscle', why: 'The muscle is intact.' },
        { text: 'It removes the tonic sympathetic vasoconstrictor tone present at rest', why: 'Correct. Without it, TPR falls and veins pool blood (neurogenic shock).' },
        { text: 'It increases parasympathetic vasodilation of all arterioles', why: 'Vessels have scarce parasympathetic innervation.' },
        { text: 'It stimulates renin release', why: 'Would tend to raise BP.' },
        { text: 'It blocks ADH release', why: 'ADH is released from the pituitary, above the injury.' },
      ],
      answer: 1,
      explanation: 'Sympathetic vasoconstrictor tone is present even under normal conditions at rest.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'β₂ adrenergic receptors that dilate arterioles are found mainly in:',
      choices: [
        { text: 'Skin', why: 'Skin arterioles are predominantly α₁.' },
        { text: 'Skeletal muscle', why: 'Correct.' },
        { text: 'Kidney', why: 'Predominantly α₁ (plus D₁).' },
        { text: 'Brain', why: 'Brain flow is controlled mainly locally (CO₂).' },
        { text: 'Gut', why: 'Predominantly α₁.' },
      ],
      answer: 1,
      explanation: 'Activated mainly by circulating epinephrine from the adrenal medulla.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'The parasympathetic nervous system’s role in regulating arteriolar tone and TPR is:',
      choices: [
        { text: 'Dominant in most vascular beds', why: 'Innervation is scarce.' },
        { text: 'Equal to the sympathetic system', why: 'No.' },
        { text: 'Scarce and of questionable physiological significance', why: 'Correct.' },
        { text: 'The main cause of exercise hyperemia', why: 'That is metabolic.' },
        { text: 'Responsible for coronary dilation', why: 'Coronary dilation is metabolic.' },
      ],
      answer: 2,
      explanation: 'Exceptions exist (erectile tissue, salivary glands) but systemic TPR is sympathetically controlled.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Angiotensin II acts rapidly because it is:',
      choices: [
        { text: 'A steroid acting on nuclear receptors', why: 'That describes aldosterone, which acts slowly.' },
        { text: 'A peptide acting on cell-surface AT1 receptors, with a half-life of minutes', why: 'Correct.' },
        { text: 'A gas that diffuses freely', why: 'That is NO.' },
        { text: 'Stored in nerve terminals', why: 'It is generated in plasma and tissues.' },
        { text: 'An enzyme', why: 'Renin and ACE are enzymes; Ang II is the active peptide.' },
      ],
      answer: 1,
      explanation: 'Ang II: fast vasoconstriction (AT1) + stimulates aldosterone (slower).',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Angiotensin II stimulates aldosterone secretion from which adrenal zone?',
      choices: [
        { text: 'Zona fasciculata', why: 'Cortisol.' },
        { text: 'Zona reticularis', why: 'Androgens.' },
        { text: 'Zona glomerulosa', why: 'Correct.' },
        { text: 'Adrenal medulla', why: 'Catecholamines.' },
        { text: 'Capsule', why: 'Not a secretory zone.' },
      ],
      answer: 2,
      explanation: '"Salt, sugar, sex" = glomerulosa, fasciculata, reticularis.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which receptor mediates the vasoconstrictor effect of vasopressin?',
      choices: [
        { text: 'V₂', why: 'Renal collecting duct; water retention via aquaporin-2.' },
        { text: 'V₁', why: 'Correct. Gq-coupled on vascular smooth muscle → ↑ SVR.' },
        { text: 'AT1', why: 'Angiotensin II receptor.' },
        { text: 'ETA', why: 'Endothelin receptor.' },
        { text: 'β₂', why: 'Dilates.' },
      ],
      answer: 1,
      explanation: 'V₁ raises SVR (short term); V₂ raises blood volume (long term).',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which stimulus is a NON-osmotic trigger for ADH release?',
      choices: [
        { text: 'Increased plasma osmolality', why: 'That is the osmotic stimulus.' },
        { text: 'Decreased arterial pressure / blood volume', why: 'Correct. Also stress and hypoglycemia.' },
        { text: 'Alcohol', why: 'Alcohol inhibits ADH.' },
        { text: 'Atrial stretch', why: 'Atrial stretch suppresses ADH and releases ANP.' },
        { text: 'Hypokalemia', why: 'Not a classic ADH trigger.' },
      ],
      answer: 1,
      explanation: 'Osmoreceptors are more sensitive, but large volume losses override osmolality.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'ADH raises arterial pressure in the long term mainly through:',
      choices: [
        { text: 'V₁ vasoconstriction', why: 'Mainly a short-term effect at high concentrations.' },
        { text: 'V₂-mediated water retention, which increases blood volume, preload and cardiac output', why: 'Correct.' },
        { text: 'Increased heart rate', why: 'Not a direct ADH effect.' },
        { text: 'Increased renin release', why: 'V₁ actually suppresses renin.' },
        { text: 'Decreased capillary density', why: 'Unrelated.' },
      ],
      answer: 1,
      explanation: 'MAP = CO × TPR: V₂ raises CO (via volume), V₁ raises TPR.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Chronic endurance training of a skeletal muscle increases its:',
      choices: [
        { text: 'Sympathetic α₁ tone', why: 'Not the long-term adaptation discussed.' },
        { text: 'Capillary density', why: 'Correct. Angiogenesis (VEGF) increases capillaries per fiber.' },
        { text: 'Arteriolar wall-to-lumen ratio', why: 'Not the adaptation described.' },
        { text: 'Blood viscosity', why: 'Unrelated.' },
        { text: 'Myoglobin-free fibers', why: 'Training increases oxidative capacity.' },
      ],
      answer: 1,
      explanation: 'Long-term regulation acts by changing the vascular structure itself.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which of the following INHIBITS angiogenesis?',
      choices: [
        { text: 'VEGF', why: 'Promoter.' },
        { text: 'Fibroblast growth factor', why: 'Promoter.' },
        { text: 'Angiopoietin-1', why: 'Promoter (stabilizes vessels).' },
        { text: 'Endostatin', why: 'Correct. Inhibitors: endostatin, angiostatin, angiopoietin-2.' },
        { text: 'HIF-1α', why: 'Drives VEGF (promoter).' },
      ],
      answer: 3,
      explanation: 'Promoters: VEGF, FGFs, ANGPT1. Inhibitors: endostatin, angiostatin, ANGPT2.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Low-dose epinephrine infusion typically causes which change in TPR, and why?',
      choices: [
        { text: 'Increase, via α₁ in all beds', why: 'At low dose, β₂ dilation in skeletal muscle dominates.' },
        { text: 'Decrease, via β₂ dilation of skeletal muscle arterioles', why: 'Correct. β₂ is more sensitive to epinephrine; high doses recruit α₁.' },
        { text: 'No change, because epinephrine acts only on the heart', why: 'It has vascular effects.' },
        { text: 'Increase, via V₁ receptors', why: 'Vasopressin receptor.' },
        { text: 'Decrease, via muscarinic receptors', why: 'Not muscarinic.' },
      ],
      answer: 1,
      explanation: 'Epinephrine raises SBP and HR (β₁) while DBP may fall (β₂).',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 23-year-old man has a C5 spinal cord injury after a diving accident. BP 78/40, HR 48; his skin is warm and dry; there is no evidence of bleeding. Which mechanism explains his hemodynamics?',
      choices: [
        { text: 'Hypovolemia from occult blood loss', why: 'Hemorrhage causes tachycardia and cold skin.' },
        { text: 'Loss of tonic sympathetic vasoconstrictor tone and cardiac sympathetic drive (neurogenic shock)', why: 'Correct. TPR falls, veins pool blood, and unopposed vagal tone slows the heart.' },
        { text: 'Cardiogenic shock from myocardial contusion', why: 'Would cause cold skin and high filling pressures.' },
        { text: 'Anaphylaxis', why: 'No allergen; tachycardia expected.' },
        { text: 'Excess ADH', why: 'Would raise BP.' },
      ],
      answer: 1,
      explanation: 'Treat with fluids, α₁ agonists/norepinephrine and atropine for bradycardia.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 64-year-old man with BPH starts doxazosin. After his first dose he stands up from bed at night and faints. Why?',
      choices: [
        { text: 'α₁ blockade removes sympathetic vasoconstriction, so the reflex response to standing fails to maintain TPR and venous tone', why: 'Correct. "First-dose" orthostatic hypotension.' },
        { text: 'β₁ blockade lowers heart rate', why: 'Doxazosin is not a β-blocker.' },
        { text: 'ADH suppression', why: 'Not the mechanism.' },
        { text: 'Increased parasympathetic vasodilation', why: 'Vessels have scarce parasympathetic innervation.' },
        { text: 'Hypervolemia', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Start α₁ blockers at bedtime and titrate.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 55-year-old man in septic shock remains hypotensive (MAP 58) despite fluids and norepinephrine; lactate is 6 mmol/L and pH 7.18. Vasopressin is added and his MAP rises to 68. What explains the benefit?',
      choices: [
        { text: 'Vasopressin acts on V₁ receptors, a non-adrenergic constrictor pathway that stays effective in acidosis', why: 'Correct. Catecholamine responsiveness is blunted in severe acidosis; V₁–Gq bypasses adrenergic receptors.' },
        { text: 'Vasopressin increases contractility through β₁', why: 'Vasopressin is not a β agonist.' },
        { text: 'V₂ receptors rapidly expand blood volume', why: 'Too slow to explain the rapid rise.' },
        { text: 'Vasopressin blocks NO', why: 'Not its mechanism.' },
        { text: 'Vasopressin inhibits renin', why: 'Not the reason MAP rose; the rise reflects direct V₁ vasoconstriction.' },
      ],
      answer: 0,
      explanation: 'Vasopressin levels can be relatively deficient in prolonged septic shock.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A 30-year-old woman has a severe allergic reaction during a procedure. She had received phenoxybenzamine for a pheochromocytoma. After IM epinephrine, her BP falls further. Why?',
      choices: [
        { text: 'With α receptors blocked, epinephrine’s unopposed β₂ vasodilation lowers TPR (epinephrine reversal)', why: 'Correct.' },
        { text: 'Epinephrine has no vascular effects', why: 'It has strong α and β effects.' },
        { text: 'Epinephrine stimulates ADH release', why: 'Would raise BP.' },
        { text: 'Phenoxybenzamine blocks β₂ receptors', why: 'It blocks α receptors.' },
        { text: 'The anaphylaxis worsened independently', why: 'The sequence fits epinephrine reversal.' },
      ],
      answer: 0,
      explanation: 'Use a pure α₁ agonist or vasopressin when α receptors are blocked.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A 27-year-old marathon runner trains 70 km/week. Compared with an untrained person, muscle biopsy shows many more capillaries per muscle fiber. Which signal most directly drove this adaptation?',
      choices: [
        { text: 'Endostatin', why: 'An angiogenesis inhibitor.' },
        { text: 'Repeated exercise-induced tissue hypoxia stabilizing HIF-1α and increasing VEGF', why: 'Correct. VEGF is the key promoter of capillary growth.' },
        { text: 'Increased α₁ tone', why: 'Not angiogenic.' },
        { text: 'Angiopoietin-2 excess', why: 'An inhibitor/destabilizer.' },
        { text: 'Increased blood viscosity', why: 'Not the signal.' },
      ],
      answer: 1,
      explanation: 'Long-term regulation: capillary density increases with muscle use.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 60-year-old man receiving bevacizumab for metastatic colon cancer develops new hypertension (162/98) and proteinuria. Which mechanism links VEGF blockade to hypertension?',
      choices: [
        { text: 'Reduced endothelial NO and prostacyclin production plus capillary rarefaction, raising peripheral resistance', why: 'Correct. VEGF normally stimulates eNOS; blocking it reduces NO and loses microvessels.' },
        { text: 'Increased β₂ vasodilation', why: 'Would lower BP.' },
        { text: 'Increased capillary density', why: 'The opposite occurs.' },
        { text: 'Direct stimulation of ADH', why: 'Not the mechanism.' },
        { text: 'Increased ANP', why: 'Would lower BP.' },
      ],
      answer: 0,
      explanation: 'Anti-VEGF agents commonly cause hypertension and proteinuria (glomerular endothelial injury).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 45-year-old man has a hemorrhage of 1.5 L. Within minutes his BP is partly restored even though his blood volume is still low. Which combination of extrinsic mechanisms acts fastest?',
      choices: [
        { text: 'Aldosterone-driven Na⁺ retention and angiogenesis', why: 'Hours to days and weeks.' },
        { text: 'Sympathetic α₁ constriction of arterioles and veins, plus angiotensin II and vasopressin (V₁) vasoconstriction', why: 'Correct. These act within seconds to minutes to raise TPR and venous return.' },
        { text: 'ANP release', why: 'ANP falls when atrial stretch falls.' },
        { text: 'Parasympathetic vasoconstriction', why: 'Does not exist meaningfully.' },
        { text: 'Increased capillary density', why: 'Long-term.' },
      ],
      answer: 1,
      explanation: 'Aldosterone and V₂ water retention take over in the longer term.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 38-year-old woman has a nasal decongestant containing phenylephrine and notes a pounding headache. Her BP is 158/100 (baseline 118/76) and HR 58 (baseline 76). Why did her heart rate fall?',
      choices: [
        { text: 'Phenylephrine blocks β₁ receptors', why: 'It is an α₁ agonist.' },
        { text: 'α₁-mediated rise in TPR and BP activated the baroreceptor reflex, increasing vagal and decreasing sympathetic outflow to the heart', why: 'Correct. Reflex bradycardia.' },
        { text: 'Phenylephrine activates muscarinic receptors', why: 'No.' },
        { text: 'Increased ADH', why: 'Not the mechanism.' },
        { text: 'Direct SA node suppression', why: 'Not a phenylephrine effect.' },
      ],
      answer: 1,
      explanation: 'Pure α₁ agonists raise BP and slow the heart reflexively.',
      omm: false,
      beyondLecture: true,
    },
  ],
};
