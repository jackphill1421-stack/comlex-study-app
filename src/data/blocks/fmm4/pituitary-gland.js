// Source: FMM4/Physiology_export (1).zip › PHY#48 - Pituitary gland Fall 2026.pptx — Fruzsina K. Johnson, M.D. (48 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const hqSvg = `<svg viewBox="0 0 680 440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hypothalamic–pituitary axes. Anterior pituitary (via portal blood from the median eminence): CRH (Gs) acts on corticotrophs to release ACTH, which acts on MC2R (Gs) in the adrenal zona fasciculata to make cortisol; cortisol feeds back on CRH and ACTH. TRH (Gq) acts on thyrotrophs to release TSH (Gs receptor) to make thyroid T4 and T3; T3 feeds back, and TRH also stimulates prolactin. Pulsatile GnRH (Gq) acts on gonadotrophs to release LH and FSH (Gs receptors) acting on the gonads to make sex steroids and inhibin; sex steroids usually feed back negatively (positive at the mid-cycle estrogen peak) and inhibin suppresses FSH; continuous GnRH suppresses. GHRH (Gs) stimulates and somatostatin (Gi) inhibits somatotrophs releasing GH, which acts through JAK2–STAT on the liver to make IGF-1 and has direct metabolic effects; IGF-1 and GH feed back by stimulating somatostatin and inhibiting GH. Dopamine (D2, Gi) tonically inhibits lactotrophs, and TRH stimulates them; prolactin acts through JAK2–STAT on the breast and inhibits GnRH; prolactin raises dopamine (short-loop feedback). Posterior pituitary: magnocellular neurons of the supraoptic and paraventricular nuclei send axons to the posterior lobe, releasing ADH (V2 Gs: collecting duct water reabsorption; V1 Gq: vasoconstriction), stimulated by high osmolality and low volume, and oxytocin (Gq: uterine contraction, milk let-down), released by positive feedback from cervical stretch (Ferguson reflex) and suckling.">
<style>.hq-t{fill:var(--ink);font-size:13px;font-weight:700}.hq-h{fill:var(--ink);font-size:10px;font-weight:700}.hq-v{fill:var(--ink);font-size:9.6px}.hq-s{fill:var(--muted);font-size:9.2px}</style>
<defs><marker id="hq-ar" viewBox="0 0 8 8" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker><marker id="hq-bar" viewBox="0 0 8 8" markerWidth="9" markerHeight="9" refX="4" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M4,0 L4,8" stroke="var(--c1)" stroke-width="2.4"/></marker></defs>
<text class="hq-t" x="340" y="18" text-anchor="middle">Hypothalamic–pituitary axes at a glance</text>
<text class="hq-h" x="14" y="46" text-anchor="start">Hypothalamus</text>
<text class="hq-h" x="132" y="46" text-anchor="start">Pituitary cell</text>
<text class="hq-h" x="242" y="46" text-anchor="start">Hormone → receptor</text>
<text class="hq-h" x="384" y="46" text-anchor="start">Target → product</text>
<text class="hq-h" x="532" y="46" text-anchor="start">Feedback / notes</text>
<rect x="10" y="54" width="660" height="44" rx="6" fill="var(--fill1)" stroke="var(--line)" stroke-width="1"/>
<text class="hq-h" x="16" y="72" text-anchor="start">CRH (Gs)</text>
<text class="hq-v" x="134" y="72" text-anchor="start">Corticotroph</text>
<text class="hq-s" x="134" y="87" text-anchor="start">(basophil)</text>
<text class="hq-v" x="244" y="72" text-anchor="start">ACTH → MC2R (Gs)</text>
<text class="hq-s" x="244" y="87" text-anchor="start">from POMC</text>
<text class="hq-v" x="386" y="72" text-anchor="start">Adrenal ZF → cortisol</text>
<text class="hq-s" x="386" y="87" text-anchor="start">(also ZR androgens)</text>
<text class="hq-v" x="534" y="72" text-anchor="start">Cortisol ⊣ CRH, ACTH</text>
<text class="hq-s" x="534" y="87" text-anchor="start">circadian peak ~8 AM</text>
<rect x="10" y="104" width="660" height="44" rx="6" fill="var(--fill2)" stroke="var(--line)" stroke-width="1"/>
<text class="hq-h" x="16" y="122" text-anchor="start">TRH (Gq)</text>
<text class="hq-v" x="134" y="122" text-anchor="start">Thyrotroph</text>
<text class="hq-s" x="134" y="137" text-anchor="start">(basophil)</text>
<text class="hq-v" x="244" y="122" text-anchor="start">TSH → TSH-R (Gs)</text>
<text class="hq-s" x="244" y="137" text-anchor="start">α + β subunits</text>
<text class="hq-v" x="386" y="122" text-anchor="start">Thyroid → T4, T3</text>
<text class="hq-v" x="534" y="122" text-anchor="start">T3 ⊣ TRH, TSH</text>
<text class="hq-s" x="534" y="137" text-anchor="start">TRH also ↑ prolactin</text>
<rect x="10" y="154" width="660" height="44" rx="6" fill="var(--fill4)" stroke="var(--line)" stroke-width="1"/>
<text class="hq-h" x="16" y="172" text-anchor="start">GnRH (Gq)</text>
<text class="hq-s" x="16" y="187" text-anchor="start">pulsatile</text>
<text class="hq-v" x="134" y="172" text-anchor="start">Gonadotroph</text>
<text class="hq-s" x="134" y="187" text-anchor="start">(basophil)</text>
<text class="hq-v" x="244" y="172" text-anchor="start">LH, FSH → Gs</text>
<text class="hq-s" x="244" y="187" text-anchor="start">hCG mimics LH</text>
<text class="hq-v" x="386" y="172" text-anchor="start">Gonads → sex steroids,</text>
<text class="hq-s" x="386" y="187" text-anchor="start">inhibin</text>
<text class="hq-v" x="534" y="172" text-anchor="start">Steroids ⊣ (+ at mid-cycle);</text>
<text class="hq-s" x="534" y="187" text-anchor="start">continuous GnRH ⊣</text>
<rect x="10" y="204" width="660" height="44" rx="6" fill="var(--fill3)" stroke="var(--line)" stroke-width="1"/>
<text class="hq-h" x="16" y="222" text-anchor="start">GHRH (Gs) +</text>
<text class="hq-s" x="16" y="237" text-anchor="start">SST (Gi) ⊣</text>
<text class="hq-v" x="134" y="222" text-anchor="start">Somatotroph</text>
<text class="hq-s" x="134" y="237" text-anchor="start">(acidophil)</text>
<text class="hq-v" x="244" y="222" text-anchor="start">GH → JAK2–STAT</text>
<text class="hq-s" x="244" y="237" text-anchor="start">pulsatile, sleep</text>
<text class="hq-v" x="386" y="222" text-anchor="start">Liver → IGF-1;</text>
<text class="hq-s" x="386" y="237" text-anchor="start">direct: diabetogenic</text>
<text class="hq-v" x="534" y="222" text-anchor="start">IGF-1 ↑ SST, ⊣ GH</text>
<text class="hq-s" x="534" y="237" text-anchor="start">GH ⊣ GHRH (short loop)</text>
<rect x="10" y="254" width="660" height="44" rx="6" fill="var(--fill5)" stroke="var(--line)" stroke-width="1"/>
<text class="hq-h" x="16" y="272" text-anchor="start">Dopamine (D2, Gi) ⊣</text>
<text class="hq-s" x="16" y="287" text-anchor="start">TRH +</text>
<text class="hq-v" x="134" y="272" text-anchor="start">Lactotroph</text>
<text class="hq-s" x="134" y="287" text-anchor="start">(acidophil)</text>
<text class="hq-v" x="244" y="272" text-anchor="start">PRL → JAK2–STAT</text>
<text class="hq-v" x="386" y="272" text-anchor="start">Breast → milk;</text>
<text class="hq-s" x="386" y="287" text-anchor="start">⊣ GnRH (infertility)</text>
<text class="hq-v" x="534" y="272" text-anchor="start">PRL ↑ dopamine</text>
<text class="hq-s" x="534" y="287" text-anchor="start">D2 blockers → ↑ PRL</text>
<line x1="10" y1="305" x2="670" y2="305" stroke="var(--c1)" stroke-width="1.4" stroke-dasharray="5 3"/>
<text class="hq-s" x="670" y="318" text-anchor="end">Posterior pituitary (neurohypophysis) ↓</text>
<rect x="10" y="324" width="660" height="44" rx="6" fill="var(--fill2)" stroke="var(--line)" stroke-width="1"/>
<text class="hq-h" x="16" y="342" text-anchor="start">SON, PVN</text>
<text class="hq-s" x="16" y="357" text-anchor="start">magnocellular</text>
<text class="hq-v" x="134" y="342" text-anchor="start">Axons → posterior</text>
<text class="hq-s" x="134" y="357" text-anchor="start">lobe (no portal)</text>
<text class="hq-v" x="244" y="342" text-anchor="start">ADH: V2 (Gs),</text>
<text class="hq-s" x="244" y="357" text-anchor="start">V1 (Gq)</text>
<text class="hq-v" x="386" y="342" text-anchor="start">CD water reabsorption;</text>
<text class="hq-s" x="386" y="357" text-anchor="start">vasoconstriction</text>
<text class="hq-v" x="534" y="342" text-anchor="start">↑ Osmolality, ↓ volume</text>
<text class="hq-s" x="534" y="357" text-anchor="start">stimulate release</text>
<rect x="10" y="374" width="660" height="44" rx="6" fill="var(--fill1)" stroke="var(--line)" stroke-width="1"/>
<text class="hq-h" x="16" y="392" text-anchor="start">PVN, SON</text>
<text class="hq-s" x="16" y="407" text-anchor="start">magnocellular</text>
<text class="hq-v" x="134" y="392" text-anchor="start">Axons → posterior</text>
<text class="hq-s" x="134" y="407" text-anchor="start">lobe</text>
<text class="hq-v" x="244" y="392" text-anchor="start">Oxytocin (Gq)</text>
<text class="hq-s" x="244" y="407" text-anchor="start">with neurophysin I</text>
<text class="hq-v" x="386" y="392" text-anchor="start">Uterus; myoepithelium</text>
<text class="hq-s" x="386" y="407" text-anchor="start">(milk let-down)</text>
<text class="hq-v" x="534" y="392" text-anchor="start">Positive feedback:</text>
<text class="hq-s" x="534" y="407" text-anchor="start">Ferguson reflex, suckling</text>
<text class="hq-s" x="670" y="32" text-anchor="end">Anterior pituitary (portal blood) ↓</text>
</svg>`

export default {
  summary: [
    'The pituitary sits in the **sella turcica** under the hypothalamus, attached by the **stalk** and just below the **optic chiasm** (tumors → **bitemporal hemianopia**; head trauma can shear the stalk → hypopituitarism). Two glands in one: the **anterior pituitary (adenohypophysis)** is true endocrine epithelium controlled by hypothalamic hormones carried in the **hypophyseal portal veins**; the **posterior pituitary (neurohypophysis)** is neural tissue made of **axon terminals** of hypothalamic neurons.',
    '**Parvocellular** neurons (various nuclei) release **releasing/inhibiting hormones** at the **median eminence** into portal blood. **Magnocellular** neurons of the **supraoptic and paraventricular nuclei** make **ADH and oxytocin** (each with its **neurophysin**), which travel down axons and are released from the posterior lobe.',
    'Anterior pituitary hormone families: **glycoproteins** (TSH, LH, FSH, plus placental hCG: shared **α subunit**, specific **β**), **POMC-derived** (ACTH, MSH, β-endorphin), **GH/prolactin** (plus placental hPL). **Basophils** (TSH, LH/FSH, ACTH) signal via **Gs/cAMP**; **acidophils** (GH, PRL) via cytokine receptors and **JAK2–STAT**. Trophic hormones maintain target-gland size: excess → hyperplasia (goiter), deficiency → atrophy.',
    'Hypothalamic control: **CRH → ACTH, TRH → TSH (and PRL), GnRH (pulsatile) → LH/FSH, GHRH (+) and somatostatin (−) → GH, dopamine (−) → PRL**. All are peptides except **dopamine**; prolactin is the only pituitary hormone under **tonic inhibition**, so stalk damage or D2 blockers **raise PRL** while all others fall.',
    '**GH**: pulsatile, biggest burst in deep sleep; JAK2–STAT; direct effects are **diabetogenic** (insulin resistance, lipolysis), growth effects via hepatic **IGF-1**; excess → **gigantism** (before epiphyseal closure) or **acromegaly**. **Prolactin**: milk production, inhibits **GnRH** (amenorrhea, infertility). **ADH**: V2 (Gs) water reabsorption, V1 (Gq) vasoconstriction. **Oxytocin**: uterine contraction (**Ferguson reflex**, positive feedback) and milk **let-down**.',
  ],
  sections: [
    {
      id: 'anatomy',
      title: 'Hypothalamus–pituitary anatomy',
      nodes: [
        { type: 'slide', n: 3, caption: 'Hypothalamic and pituitary hormones, their sites of origin and major actions (table).', identify: ['Hypothalamic hormones', 'Anterior pituitary hormones', 'Posterior pituitary hormones'] },
        { type: 'slide', n: 5, caption: 'The pituitary lies in the sella turcica of the sphenoid bone, covered by the diaphragma sellae, connected to the hypothalamus by the stalk and close to the optic chiasm and cavernous sinuses.', identify: ['Hypothalamus', 'Pituitary stalk', 'Sella turcica', 'Optic chiasm', 'Cavernous sinus'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Sellar anatomy on exams',
          items: [
            'A pituitary macroadenoma pushing up compresses the **crossing nasal retinal fibers** in the chiasm → **bitemporal hemianopia**.',
            'Lateral extension into the **cavernous sinus** → palsies of **CN III, IV, V1, V2, VI**.',
            '**Pituitary apoplexy**: hemorrhage into an adenoma → sudden headache, visual loss, ophthalmoplegia, **acute adrenal insufficiency** (give hydrocortisone).',
            '**Sheehan syndrome**: postpartum hemorrhage infarcts the enlarged pituitary → **failure to lactate** (first sign), amenorrhea, hypothyroidism, adrenal insufficiency.',
            '**Craniopharyngioma** (Rathke pouch remnant, calcified, children) and stalk damage → hypopituitarism, **central DI**, hyperprolactinemia.',
          ],
          beyondLecture: true,
        },
        { type: 'slide', n: 6, caption: 'The hypothalamus integrates input from the CNS and peripheral endocrine systems and controls the pituitary, linking the nervous and endocrine systems; pituitary hormones act on target organs.', identify: ['Hypothalamus', 'Anterior pituitary', 'Posterior pituitary', 'Target organs'] },
        { type: 'slide', n: 9, caption: 'The hypothalamus connects to the anterior pituitary by the hypophyseal portal veins (endocrine link) and to the posterior pituitary by the hypothalamohypophyseal tract (neural link).', identify: ['Paraventricular nucleus', 'Supraoptic nucleus', 'Median eminence', 'Portal veins', 'Hypothalamohypophyseal tract', 'Posterior lobe'] },
        { type: 'slide', n: 10, caption: 'Two types of hypothalamic neuroendocrine cells: magnocellular neurons project to the posterior pituitary and release ADH/oxytocin into systemic blood; parvocellular neurons release releasing/inhibiting hormones into portal blood at the median eminence.', identify: ['Magnocellular neuron', 'Parvocellular neuron', 'Median eminence', 'Portal circulation', 'Systemic circulation'] },
        { type: 'slide', n: 11, caption: 'Magnocellular neurons of the supraoptic and paraventricular nuclei synthesize ADH and oxytocin; vesicles travel by axonal transport and are released from the posterior pituitary.', identify: ['Supraoptic nucleus', 'Paraventricular nucleus', 'Axonal transport', 'Posterior pituitary', 'Capillaries'] },
        { type: 'slide', n: 12, caption: 'Parvocellular neurons release hypothalamic releasing (R) and inhibiting (I) hormones at the median eminence into the primary capillary plexus of the hypophyseal portal system, which carries them to the anterior pituitary.', identify: ['Parvocellular neurons', 'Median eminence', 'Primary capillary plexus', 'Portal veins', 'Anterior pituitary cells'] },
        {
          type: 'table',
          title: 'Anterior vs posterior pituitary',
          head: ['', 'Anterior (adenohypophysis)', 'Posterior (neurohypophysis)'],
          rows: [
            ['Embryology', 'Oral ectoderm (**Rathke pouch**)', 'Neuroectoderm (downgrowth of diencephalon)'],
            ['Tissue', 'Glandular epithelium', 'Axon terminals + pituicytes (glia)'],
            ['Link to hypothalamus', '**Portal blood** (hormonal)', '**Axons** (neural)'],
            ['Hormones', 'GH, PRL, TSH, ACTH, LH, FSH', 'ADH, oxytocin (made in hypothalamus)'],
            ['Stalk transection', 'All ↓ except **PRL ↑**', 'Transient then permanent **central DI** (if high cut)'],
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'anterior',
      title: 'Anterior pituitary hormones',
      nodes: [
        {
          type: 'list',
          items: [
            'Each cell type makes one hormone, except **gonadotrophs** (LH and FSH). **Acidophils**: somatotrophs (GH, ~50% of cells) and lactotrophs (PRL). **Basophils**: thyrotrophs (TSH), corticotrophs (ACTH), gonadotrophs (LH, FSH). Mnemonic: **"B-FLAT"** = basophils make FSH, LH, ACTH, TSH; **acidophils: GH and PRL**.',
            '**Glycoprotein family**: TSH, LH, FSH (and placental **hCG**) share an identical **α subunit**; the **β subunit** gives receptor specificity (hCG’s β resembles LH’s → hCG acts on LH receptors; at very high levels it also stimulates TSH receptors → gestational hyperthyroidism, hyperemesis).',
            '**POMC family** (corticotrophs): ACTH, β-lipotropin, β-endorphin, MSH.',
            '**GH/prolactin family**: GH (191 aa), PRL (199 aa) and placental **hPL** (human chorionic somatomammotropin).',
            'Tropic hormones have two effects on their targets: short-term **secretion** of the target hormone and long-term **trophic (growth) support**. No ACTH → adrenal cortex **atrophies**; too much TSH → **goiter**.',
          ],
        },
        { type: 'slide', n: 16, caption: 'Anterior pituitary cells: acidophils (somatotrophs ~50%, lactotrophs ~15–20%) and basophils (corticotrophs ~15–20%, thyrotrophs ~5%, gonadotrophs ~10%), each dedicated to one hormone except gonadotrophs.', identify: ['Acidophils', 'Basophils', 'Chromophobes', 'Somatotrophs', 'Corticotrophs'] },
        { type: 'slide', n: 18, caption: 'Glycoprotein hormones share an α subunit; distinct β subunits (TSH, FSH, LH, hCG) determine receptor specificity. hCG is normally made only by the placenta.', identify: ['α-Glycoprotein subunit', 'β-TSH', 'β-FSH', 'β-LH', 'β-hCG'] },
        { type: 'slide', n: 19, caption: 'POMC is cleaved into ACTH, β-lipotropin, γ-lipotropin, β-endorphin and α-, β-, γ-MSH.', identify: ['POMC', 'ACTH', 'β-Lipotropin', 'β-Endorphin', 'MSH'] },
        { type: 'slide', n: 20, caption: 'Anterior pituitary hormones stimulate both the function and growth of their target glands (exceptions: GH and prolactin act on non-endocrine tissues).', identify: ['FSH, LH → gonads', 'TSH → thyroid', 'ACTH → adrenal cortex', 'GH → liver, many tissues', 'Prolactin → breast'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Tropic vs trophic',
          text: 'Slide 20 uses "tropic" for the growth effect. Strictly, **tropic** (from "turning toward") means a hormone that acts on another endocrine gland (thyrotropin, corticotropin), and **trophic** (from "nourishing") means a growth-promoting effect. Anterior pituitary hormones are both: tropic hormones with trophic actions.',
          beyondLecture: true,
        },
        { type: 'slide', n: 21, caption: 'Signaling of anterior pituitary hormones: basophil hormones (TSH, LH, FSH, ACTH) use Gs-coupled receptors and cAMP; acidophil hormones (GH, PRL) use class 1 cytokine receptors with associated tyrosine kinase (JAK) activity.', identify: ['Gs-coupled receptors (cAMP)', 'Class 1 cytokine receptors', 'JAK kinase', 'TSH, LH/FSH, ACTH', 'GH, PRL'] },
      ],
    },
    {
      id: 'hypothalamic-control',
      title: 'Hypothalamic releasing and inhibiting hormones',
      nodes: [
        { type: 'svg', title: 'Hypothalamic–pituitary axes', svg: hqSvg },
        { type: 'slide', n: 24, caption: 'Hypothalamic neurohormones regulate each anterior pituitary cell type; most are stimulatory, and dopamine and somatostatin are inhibitory.', identify: ['TRH', 'CRH', 'GnRH', 'GHRH', 'Somatostatin', 'Dopamine'] },
        { type: 'slide', n: 26, caption: 'Hypothalamic hormones act on anterior pituitary cells through G protein–coupled receptors: Gq (TRH, GnRH), Gs (CRH, GHRH) and Gi (somatostatin, dopamine).', identify: ['Gq: TRH, GnRH', 'Gs: CRH, GHRH', 'Gi: somatostatin, dopamine'] },
        {
          type: 'list',
          items: [
            '**GnRH** must be **pulsatile** to stimulate LH/FSH; continuous GnRH (leuprolide depot) **down-regulates** receptors and shuts the axis off (prostate cancer, endometriosis, precocious puberty).',
            '**TRH** stimulates TSH and **prolactin** (why primary hypothyroidism can cause galactorrhea and hyperprolactinemia).',
            '**CRH** drives ACTH (with ADH as a co-secretagogue during stress).',
            '**GHRH** stimulates and **somatostatin (GHIH)** inhibits GH; somatostatin also inhibits TSH.',
            '**Dopamine** (from the arcuate nucleus, tuberoinfundibular pathway) **tonically inhibits** prolactin via **D2** receptors (Gi). All other hypothalamic factors are peptides; dopamine is a catecholamine.',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Two slide statements to qualify',
          items: [
            'Slide 25 says prolactin "does not have a stimulatory hormone", but slide 37 correctly lists **TRH** as a stimulator. Prolactin release is dominated by tonic **dopamine inhibition**, but TRH (and estrogen, suckling, stress) stimulate it.',
            'Slide 25 calls GH "the only hormone where both stimulatory and inhibitory factors are important". **Prolactin** also has both (dopamine and TRH), and somatostatin inhibits **TSH** as well. GH is the classic example of a **dual-control** hormone, not the only one.',
          ],
        },
        { type: 'slide', n: 27, caption: 'Hypothalamic–pituitary–thyroid axis: TRH → TSH → T4/T3, with negative feedback by thyroid hormone on the pituitary and hypothalamus.', identify: ['TRH', 'TSH', 'T4, T3', 'Negative feedback'] },
        { type: 'slide', n: 28, caption: 'Hypothalamic–pituitary–adrenal axis: CRH → ACTH → cortisol, with cortisol negative feedback on ACTH and CRH.', identify: ['CRH', 'ACTH', 'Cortisol', 'Negative feedback'] },
        {
          type: 'table',
          title: 'Localizing the lesion with feedback',
          head: ['Pattern', 'Target hormone', 'Pituitary hormone', 'Example'],
          rows: [
            ['**Primary** (target gland) failure', '↓', '**↑**', 'Hashimoto (↓ T4, ↑ TSH); Addison (↓ cortisol, ↑ ACTH)'],
            ['**Secondary** (pituitary) failure', '↓', '**↓ or inappropriately normal**', 'Sheehan, macroadenoma'],
            ['**Tertiary** (hypothalamic) failure', '↓', '↓', 'Craniopharyngioma, exogenous steroids (CRH suppression)'],
            ['**Primary** excess', '↑', '↓', 'Graves (↑ T4, ↓ TSH); adrenal adenoma (↑ cortisol, ↓ ACTH)'],
            ['**Secondary** excess', '↑', '↑', 'TSH-oma; Cushing disease (ACTH adenoma)'],
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'gh-prl',
      title: 'Growth hormone and prolactin',
      nodes: [
        {
          type: 'list',
          items: [
            '**GH** (somatotropin, 191 aa) is secreted throughout life; it is the key hormone for reaching adult height (with thyroid hormone, sex steroids and insulin).',
            'Secretion is **pulsatile** (~every 2 h) with the largest burst within ~1 h of falling asleep (**slow-wave sleep**); it rises through childhood with a **big surge at puberty** (sex steroids) and declines with age.',
            '**Stimulated** by GHRH, **ghrelin**, **hypoglycemia**, fasting, **amino acids (arginine)**, deep sleep, exercise, stress, puberty (sex steroids), α-adrenergic agents. **Inhibited** by somatostatin, **IGF-1** (feedback), hyperglycemia, free fatty acids, obesity, aging, glucocorticoids, hypothyroidism.',
            'Signals via **JAK2–STAT** (cytokine receptor). **Direct (anti-insulin, diabetogenic) effects**: ↓ glucose uptake, ↑ hepatic glucose output, ↑ **lipolysis**, insulin resistance → ↑ glucose and insulin. **Protein anabolic**: ↑ amino acid uptake and protein synthesis.',
            '**Indirect growth effects** via **IGF-1 (somatomedin C)** made mainly in the **liver** (also locally): IGF-1 acts on **IGF-1 receptors (tyrosine kinase)** to drive **chondrocyte proliferation at the epiphyseal plate** (linear growth until plate closure) and organ growth.',
            'Excess: **gigantism** in children (open plates); **acromegaly** in adults (enlarged hands, feet, jaw/prognathism, frontal bossing, macroglossia, coarse features, **organomegaly**, sleep apnea, **cardiomyopathy**, carpal tunnel, glucose intolerance). Deficiency in children → short stature (normal proportions, delayed bone age).',
          ],
        },
        { type: 'slide', n: 31, caption: 'GH is secreted in pulses, with the largest burst after the onset of deep sleep; secretion rises through childhood and peaks at puberty. Table lists stimulatory and inhibitory factors.', identify: ['Pulsatile GH secretion', 'Sleep-onset burst', 'Stimulatory factors', 'Inhibitory factors'] },
        { type: 'slide', n: 32, caption: 'Hypothalamic control of GH: GHRH stimulates and somatostatin inhibits somatotrophs; GH and IGF-1 feed back to inhibit GHRH and stimulate somatostatin.', identify: ['GHRH', 'Somatostatin', 'GH', 'IGF-1', 'Negative feedback'] },
        { type: 'slide', n: 33, caption: 'GH receptor signaling: GH binds two receptor molecules, activating JAK2, which phosphorylates STATs that dimerize and regulate gene transcription.', identify: ['GH receptor dimer', 'JAK2', 'STAT phosphorylation', 'Gene transcription'] },
        { type: 'slide', n: 34, caption: 'Metabolic and growth effects of GH: direct diabetogenic effects on muscle, adipose and liver; growth effects through hepatic IGF-1 acting on cartilage, bone and organs.', identify: ['Direct effects (diabetogenic)', 'Liver IGF-1', 'Protein synthesis', 'Linear growth'] },
        { type: 'slide', n: 35, caption: 'Growth effects of GH: linear bone growth until epiphyseal closure and growth of virtually all organs; GH excess causes gigantism in children and acromegaly in adults.', identify: ['Epiphyseal plate', 'Gigantism', 'Acromegaly', 'Organomegaly'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Diagnosing GH disorders',
          items: [
            '**Acromegaly**: screen with **IGF-1** (stable, unlike pulsatile GH); confirm with **oral glucose tolerance test → GH fails to suppress**; MRI. Treat with transsphenoidal surgery, then **octreotide** (somatostatin analog), **pegvisomant** (GH receptor antagonist), dopamine agonists. Death mostly from **heart failure**.',
            '**GH deficiency**: low IGF-1 + failure to rise on **stimulation tests** (insulin hypoglycemia, arginine, glucagon, macimorelin).',
            '**Laron syndrome**: GH receptor defect → **high GH, low IGF-1** → treat with recombinant IGF-1.',
          ],
          beyondLecture: true,
        },
        {
          type: 'list',
          items: [
            '**Prolactin** (199 aa) is the main hormone of **milk production**, but lactation also requires estrogen, progesterone, cortisol, insulin and thyroid hormone. Also signals via **JAK2–STAT**.',
            'Normally low due to **tonic dopamine inhibition**; high in pregnancy (estrogen stimulates lactotroph hyperplasia) and with suckling.',
            '**During pregnancy**, prolactin is high but milk isn’t produced because **estrogen and progesterone block** its action on the breast; the drop after delivery of the placenta allows lactogenesis.',
            'Prolactin **inhibits GnRH** → ↓ LH/FSH → **amenorrhea, infertility** (lactational amenorrhea; prolactinoma), ↓ libido and erectile dysfunction in men. It also stimulates dopamine release (short-loop feedback).',
          ],
        },
        { type: 'slide', n: 37, caption: 'Prolactin is controlled by dopamine (tonic inhibition via D2) and TRH (stimulation); in the non-pregnant, non-lactating state dopamine predominates. Table lists stimulatory and inhibitory factors.', identify: ['Dopamine (PIF)', 'TRH', 'Lactotroph', 'Prolactin', 'Breast'] },
        { type: 'slide', n: 38, caption: 'Because dopamine tonically inhibits prolactin, drugs that block dopamine receptors (antipsychotics, metoclopramide) raise prolactin.', identify: ['Hypothalamus', 'Dopamine', 'Anterior pituitary', 'Prolactin', 'Breast'] },
        { type: 'slide', n: 39, caption: 'Actions of prolactin via JAK–STAT: breast development (with estrogen and progesterone), lactogenesis in response to suckling, and inhibition of GnRH (anovulation).', identify: ['Breast development', 'Lactogenesis', 'GnRH inhibition'] },
        {
          type: 'table',
          title: 'Causes of hyperprolactinemia',
          head: ['Cause', 'Mechanism'],
          rows: [
            ['**Prolactinoma** (most common functioning pituitary adenoma)', 'Autonomous lactotroph tumor; treat with **cabergoline/bromocriptine** (D2 agonists) first, even for macroadenomas'],
            ['**Drugs**: antipsychotics (risperidone, haloperidol), **metoclopramide**, methyldopa, reserpine, verapamil', 'Block D2 receptors or deplete dopamine'],
            ['**Stalk compression** (non-functioning macroadenoma, craniopharyngioma)', 'Dopamine can’t reach lactotrophs ("stalk effect")'],
            ['**Primary hypothyroidism**', '↑ TRH stimulates lactotrophs'],
            ['**Pregnancy, breastfeeding, nipple stimulation, stress**', 'Physiologic'],
            ['**CKD, cirrhosis**', '↓ Clearance'],
          ],
          caption: 'Presents with galactorrhea, oligo/amenorrhea, infertility (women) or ↓ libido, ED, headaches and visual field loss (men, often larger tumors at diagnosis). Always check a pregnancy test and TSH.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'posterior',
      title: 'Posterior pituitary: ADH and oxytocin',
      nodes: [
        {
          type: 'list',
          items: [
            '**ADH (arginine vasopressin) and oxytocin** are homologous **nonapeptides** (9 aa, differing at 2 positions) made in **magnocellular** neurons of the **supraoptic (SON)** and **paraventricular (PVN)** nuclei (each neuron makes one; both nuclei make both). Mnemonic: **S**ON → mostly **ADH** ("**S**alt/water"), **P**VN → mostly **oxytocin** ("**P**ush/**P**arturition").',
            'Each preprohormone contains a carrier **neurophysin** secreted in equal amounts: **neurophysin I** with oxytocin, **neurophysin II** with ADH (mutations → familial central DI).',
          ],
        },
        { type: 'slide', n: 43, caption: 'Posterior pituitary hormones ADH and oxytocin are nonapeptides synthesized as preprohormones containing neurophysin II (ADH) or neurophysin I (oxytocin), packaged into granules and transported down axons.', identify: ['Signal peptide', 'Hormone (9 aa)', 'Neurophysin', 'Glycopeptide (ADH)'] },
        {
          type: 'list',
          items: [
            '**ADH as antidiuretic**: **V2 receptors (Gs/cAMP)** on collecting-duct principal cells insert **aquaporin-2** → water reabsorption → concentrated urine, ↓ plasma osmolality. Also ↑ urea permeability (inner medulla).',
            '**ADH as vasopressin**: **V1 receptors (Gq/Ca²⁺)** on arterioles → vasoconstriction → ↑ SVR. Together with ↑ blood volume (preload, cardiac output), it raises MAP.',
            'Release is triggered by **↑ plasma osmolality** (most sensitive: ~1–2% rise, hypothalamic osmoreceptors) and **↓ blood volume/pressure** (large drops, > 5–10%, via baroreceptors; overrides osmolality). Also by nausea, pain, angiotensin II; inhibited by **ethanol**.',
          ],
        },
        { type: 'slide', n: 44, caption: 'ADH (vasopressin): V2 receptors (Gs) increase collecting-duct water reabsorption; V1 receptors (Gq) cause vasoconstriction. Increased blood volume and SVR raise arterial pressure.', identify: ['V1 receptor (vasoconstriction)', 'V2 receptor (water reabsorption)', '↑ SVR', '↑ Blood volume', '↑ Arterial pressure'] },
        {
          type: 'table',
          title: 'Disorders of ADH',
          head: ['Disorder', 'Problem', 'Urine / serum', 'Water deprivation → desmopressin', 'Treatment'],
          rows: [
            ['**Central DI**', '↓ ADH (trauma, surgery, tumor, idiopathic)', 'Dilute urine, ↑ Na⁺/osm', 'Urine stays dilute → **concentrates** after desmopressin (> 50% rise)', '**Desmopressin**'],
            ['**Nephrogenic DI**', 'Collecting duct resistance (**lithium**, demeclocycline, hypercalcemia, hypokalemia, V2/AQP2 mutations)', 'Dilute urine, ↑ Na⁺/osm', '**No response** to desmopressin', 'Thiazide, amiloride (lithium), low-solute diet, NSAIDs'],
            ['**Primary polydipsia**', 'Excess water intake', 'Dilute urine, **low** Na⁺/osm', 'Concentrates with deprivation', 'Limit water'],
            ['**SIADH**', 'Excess ADH (small cell lung cancer, CNS disease, drugs: SSRIs, carbamazepine, cyclophosphamide)', '**Concentrated** urine, **↓ Na⁺**, euvolemic', '—', 'Fluid restriction; hypertonic saline if severe; tolvaptan/conivaptan (V2 antagonists); demeclocycline. Correct slowly (osmotic demyelination)'],
          ],
          beyondLecture: true,
        },
        {
          type: 'list',
          items: [
            '**Oxytocin** binds **Gq**-coupled receptors → PLC → IP₃/DAG → ↑ Ca²⁺ → smooth-muscle (myometrium, myoepithelial cell) contraction. **Estrogen up-regulates oxytocin receptors** in the myometrium late in pregnancy.',
            '**Labor**: the **Ferguson reflex** is a rare **positive feedback** loop: fetal head stretches the cervix → afferents → hypothalamus → oxytocin → stronger contractions → more stretch. Synthetic oxytocin (**Pitocin**) induces/augments labor and treats postpartum hemorrhage.',
            '**Lactation**: suckling → neural signal → **oxytocin** (posterior lobe) contracts myoepithelial cells → **milk ejection (let-down)**, which can be conditioned (baby crying). **Prolactin** (anterior lobe) handles **milk production**.',
          ],
        },
        { type: 'slide', n: 45, caption: 'Oxytocin acts through Gq-coupled receptors to raise intracellular Ca²⁺ and contract uterine smooth muscle; estrogen increases myometrial oxytocin receptors; plasma oxytocin rises in large bursts during active labor.', identify: ['Hypothalamus (PVN, SON)', 'Posterior pituitary', 'Oxytocin', 'Myometrium'] },
        { type: 'slide', n: 46, caption: 'Ferguson reflex: cervical stretch by the fetal head → afferent signals → oxytocin release → stronger uterine contractions → more cervical stretch (positive feedback).', identify: ['Cervical stretch', 'Afferent nerves', 'Hypothalamus', 'Posterior pituitary', 'Uterine contraction'] },
        {
          type: 'callout',
          variant: 'omm',
          title: 'OMM and the pituitary',
          items: [
            'Osteopathic cranial concepts place the pituitary in the **sella turcica** of the **sphenoid**; **sphenobasilar symphysis (SBS)** strain patterns are traditionally linked to hypothalamic–pituitary function, though evidence is limited.',
            'Cranial techniques (CV4, sphenobasilar release) are gentle; **contraindicated** with acute intracranial bleeding, skull fracture or increased intracranial pressure. Never delay workup of visual field loss or headache with a suspected adenoma.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Hypothalamic releasing hormones reach the anterior pituitary through:',
      choices: [
        { text: 'The hypophyseal portal veins', why: 'Correct.' },
        { text: 'Axons of the hypothalamohypophyseal tract', why: 'Posterior lobe.' },
        { text: 'The systemic arterial circulation', why: 'Too dilute.' },
        { text: 'CSF', why: 'No.' },
        { text: 'Lymphatics', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Released at the median eminence.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'ADH and oxytocin are synthesized in:',
      choices: [
        { text: 'Supraoptic and paraventricular nuclei of the hypothalamus', why: 'Correct.' },
        { text: 'The posterior pituitary', why: 'Released there.' },
        { text: 'The anterior pituitary', why: 'No.' },
        { text: 'The arcuate nucleus', why: 'Dopamine, GHRH.' },
        { text: 'The pineal gland', why: 'Melatonin.' },
      ],
      answer: 0,
      explanation: 'Magnocellular neurons.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'TSH, LH, FSH and hCG share:',
      choices: [
        { text: 'An identical α subunit', why: 'Correct.' },
        { text: 'An identical β subunit', why: 'β gives specificity.' },
        { text: 'POMC origin', why: 'ACTH.' },
        { text: 'JAK-STAT signaling', why: 'GH/PRL.' },
        { text: 'Nuclear receptors', why: 'No.' },
      ],
      answer: 0,
      explanation: 'hCG β resembles LH β.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which anterior pituitary hormone is under tonic inhibitory control?',
      choices: [
        { text: 'Prolactin', why: 'Correct. Dopamine.' },
        { text: 'ACTH', why: 'CRH stimulates.' },
        { text: 'TSH', why: 'TRH stimulates.' },
        { text: 'LH', why: 'GnRH stimulates.' },
        { text: 'FSH', why: 'GnRH stimulates.' },
      ],
      answer: 0,
      explanation: 'Stalk damage → ↑ PRL.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'GH and prolactin signal through:',
      choices: [
        { text: 'Cytokine receptors with JAK2–STAT', why: 'Correct.' },
        { text: 'Gs–cAMP', why: 'Basophil hormones.' },
        { text: 'Gq–IP₃', why: 'No.' },
        { text: 'Intrinsic tyrosine kinase', why: 'IGF-1 receptor.' },
        { text: 'Nuclear receptors', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Acidophil hormones.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'GnRH stimulates LH and FSH release only when it is:',
      choices: [
        { text: 'Pulsatile', why: 'Correct.' },
        { text: 'Continuous', why: 'Suppresses.' },
        { text: 'Given orally', why: 'No.' },
        { text: 'Combined with dopamine', why: 'No.' },
        { text: 'Released at night only', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Leuprolide depot exploits this.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'The largest GH secretory burst typically occurs:',
      choices: [
        { text: 'Shortly after onset of deep sleep', why: 'Correct.' },
        { text: 'After a high-carbohydrate meal', why: 'Hyperglycemia suppresses GH.' },
        { text: 'At 8 AM', why: 'Cortisol peak.' },
        { text: 'During obesity', why: 'Suppressed.' },
        { text: 'With high IGF-1', why: 'Feedback suppresses.' },
      ],
      answer: 0,
      explanation: 'Slow-wave sleep.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which effect of GH is "diabetogenic"?',
      choices: [
        { text: 'Reduced peripheral glucose uptake and insulin resistance', why: 'Correct.' },
        { text: 'Increased protein synthesis', why: 'Anabolic, not diabetogenic.' },
        { text: 'Increased IGF-1', why: 'Growth.' },
        { text: 'Chondrocyte proliferation', why: 'Growth.' },
        { text: 'Reduced lipolysis', why: 'GH increases lipolysis.' },
      ],
      answer: 0,
      explanation: 'Raises glucose and insulin.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'GH’s effect on linear bone growth is mediated mainly by:',
      choices: [
        { text: 'IGF-1 acting on epiphyseal chondrocytes', why: 'Correct.' },
        { text: 'GH acting on osteoclasts', why: 'No.' },
        { text: 'Somatostatin', why: 'Inhibits GH.' },
        { text: 'Calcitonin', why: 'No.' },
        { text: 'Cortisol', why: 'Inhibits growth.' },
      ],
      answer: 0,
      explanation: 'Only until growth plates close.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Lactation doesn’t occur during pregnancy despite high prolactin because:',
      choices: [
        { text: 'High estrogen and progesterone block prolactin’s action on the breast', why: 'Correct.' },
        { text: 'Dopamine is high', why: 'No.' },
        { text: 'Oxytocin is absent', why: 'Not the reason.' },
        { text: 'hPL antagonizes prolactin', why: 'No.' },
        { text: 'Prolactin receptors are absent', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Placental delivery removes the block.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'ADH increases water reabsorption through:',
      choices: [
        { text: 'V2 receptors → Gs → aquaporin-2 insertion', why: 'Correct.' },
        { text: 'V1 receptors → Gq', why: 'Vasoconstriction.' },
        { text: 'ENaC', why: 'Aldosterone.' },
        { text: 'NKCC2', why: 'No.' },
        { text: 'Nuclear receptor', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Collecting-duct principal cells.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Milk ejection (let-down) is caused by:',
      choices: [
        { text: 'Oxytocin contracting myoepithelial cells', why: 'Correct.' },
        { text: 'Prolactin', why: 'Milk production.' },
        { text: 'Estrogen', why: 'No.' },
        { text: 'GH', why: 'No.' },
        { text: 'ADH', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Posterior lobe hormone.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A 45-year-old has headaches and bumps into door frames. Exam shows loss of both temporal visual fields. MRI shows a 2.5-cm sellar mass. Which fibers are compressed?',
      choices: [
        { text: 'Crossing nasal retinal fibers at the optic chiasm', why: 'Correct.' },
        { text: 'Optic tract', why: 'Homonymous hemianopia.' },
        { text: 'Temporal retinal fibers', why: 'Uncrossed.' },
        { text: 'Meyer loop', why: 'Upper quadrantanopia.' },
        { text: 'Occipital cortex', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Bitemporal hemianopia.',
      omm: false,
    },
    {
      id: 'c2',
      stem: 'A 29-year-old woman has amenorrhea and milky nipple discharge. Pregnancy test negative, TSH normal, prolactin 180 ng/mL. MRI shows an 8-mm pituitary adenoma. First-line treatment?',
      choices: [
        { text: 'Cabergoline', why: 'Correct.' },
        { text: 'Transsphenoidal surgery', why: 'Second-line.' },
        { text: 'Haloperidol', why: 'Raises PRL.' },
        { text: 'Octreotide', why: 'Acromegaly.' },
        { text: 'Radiation', why: 'No.' },
      ],
      answer: 0,
      explanation: 'D2 agonist shrinks the tumor and restores ovulation.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem: 'A 38-year-old man’s ring no longer fits; he has a large jaw, spaced teeth, sweating, hypertension and new diabetes. Best initial screening test?',
      choices: [
        { text: 'Serum IGF-1', why: 'Correct.' },
        { text: 'Random GH', why: 'Pulsatile, unreliable.' },
        { text: 'Prolactin', why: 'No.' },
        { text: 'Dexamethasone suppression', why: 'Cushing.' },
        { text: 'TSH', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Confirm with OGTT (GH fails to suppress).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem: 'A 34-year-old has severe postpartum hemorrhage requiring transfusion. Two weeks later she can’t breastfeed and is fatigued with low BP. Diagnosis?',
      choices: [
        { text: 'Sheehan syndrome (postpartum pituitary infarction)', why: 'Correct.' },
        { text: 'Prolactinoma', why: 'Galactorrhea.' },
        { text: 'Postpartum thyroiditis', why: 'Doesn’t stop lactation.' },
        { text: 'Lymphocytic hypophysitis only', why: 'Less likely after hemorrhage.' },
        { text: 'Primary adrenal insufficiency', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Replace cortisol first, then thyroid hormone.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem: 'A 24-year-old on lithium for bipolar disorder has polyuria (6 L/day). Serum Na⁺ 146, urine osm 140. After water deprivation and desmopressin, urine osm stays 150. Diagnosis?',
      choices: [
        { text: 'Nephrogenic diabetes insipidus', why: 'Correct.' },
        { text: 'Central DI', why: 'Would respond to desmopressin.' },
        { text: 'Primary polydipsia', why: 'Na⁺ would be low.' },
        { text: 'SIADH', why: 'Concentrated urine.' },
        { text: 'Diabetes mellitus', why: 'No glucosuria mentioned; osmotic.' },
      ],
      answer: 0,
      explanation: 'Lithium enters principal cells via ENaC; amiloride helps.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem: 'A 66-year-old smoker has confusion, Na⁺ 119, serum osm 250, urine osm 520, urine Na⁺ 60, euvolemic. Chest CT shows a central mass. Mechanism?',
      choices: [
        { text: 'Ectopic ADH from small cell lung cancer (SIADH)', why: 'Correct.' },
        { text: 'Cerebral salt wasting', why: 'Hypovolemic.' },
        { text: 'Primary polydipsia', why: 'Urine dilute.' },
        { text: 'Adrenal insufficiency', why: 'Possible but less likely.' },
        { text: 'Central DI', why: 'Hypernatremia.' },
      ],
      answer: 0,
      explanation: 'Correct Na⁺ slowly (≤ 8–10 mEq/L/day).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem: 'A 32-year-old man on risperidone has decreased libido, erectile dysfunction and gynecomastia. Mechanism?',
      choices: [
        { text: 'D2 blockade removes dopamine inhibition of prolactin', why: 'Correct.' },
        { text: 'Direct testicular toxicity', why: 'No.' },
        { text: 'Increased GnRH', why: 'Prolactin inhibits GnRH.' },
        { text: 'Increased TRH', why: 'No.' },
        { text: 'Estrogen-secreting tumor', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Hyperprolactinemia suppresses GnRH → low testosterone.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem: 'A 26-year-old after a minor fall asks for cranial OMT for a chronic headache. She also reports new bitemporal visual loss and galactorrhea. Most appropriate next step?',
      choices: [
        { text: 'Defer cranial OMT and obtain prolactin and pituitary MRI', why: 'Correct.' },
        { text: 'Perform CV4 and reassess in a month', why: 'Red flags need workup first.' },
        { text: 'HVLA to the upper cervical spine', why: 'No.' },
        { text: 'Sphenobasilar release will treat the mass', why: 'No.' },
        { text: 'Reassure: tension headache', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Visual field loss + galactorrhea = sellar mass until proven otherwise.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
