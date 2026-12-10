// Source: FMM4/Histology_export (1).zip › Endocrine_Histology_Fall_2026_October_29_10am.pdf — Edward Friedlander (79 pages)
// Content marked beyondLecture is board-standard material not on the slides.

const zgSvg = `<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Layers of the adrenal gland from outside in, mnemonic GFR for salt, sugar, sex. Capsule. Zona glomerulosa, thin, cells in rounded clusters, makes aldosterone (mineralocorticoid) under control of angiotensin II and potassium. Zona fasciculata, the thickest layer, cells in straight cords with foamy lipid-filled cytoplasm, makes cortisol (glucocorticoid) under ACTH. Zona reticularis, an anastomosing network with lipofuscin pigment, makes adrenal androgens such as DHEA under ACTH. These cortical layers derive from mesoderm and have abundant smooth ER and tubular mitochondrial cristae. The medulla, from neural crest, has large chromaffin cells, modified postganglionic sympathetic neurons innervated by preganglionic sympathetic fibers, making epinephrine and norepinephrine, with sinusoids. Cortical blood flows inward and high cortisol induces PNMT in the medulla, converting norepinephrine to epinephrine. A single central vein with longitudinal smooth muscle drains the gland.">
<style>.zg-t{fill:var(--ink);font-size:13px;font-weight:700}.zg-h{fill:var(--ink);font-size:11px;font-weight:700}.zg-v{fill:var(--ink);font-size:10.5px}.zg-s{fill:var(--muted);font-size:10px}</style>
<text class="zg-t" x="340" y="18" text-anchor="middle">Adrenal gland: “GFR = salt, sugar, sex” (outside → in)</text>
<rect x="20" y="42" width="160" height="18" rx="0" fill="var(--fill5)" stroke="var(--line)"/>
<text class="zg-h" x="30" y="55.0" text-anchor="start">Capsule</text>
<text class="zg-v" x="196" y="55.0" text-anchor="start">dense fibrous; arteries enter</text>
<line x1="180" y1="60" x2="660" y2="60" stroke="var(--line)" stroke-dasharray="3 3"/>
<rect x="20" y="60" width="160" height="42" rx="0" fill="var(--fill3)" stroke="var(--line)"/>
<text class="zg-h" x="30" y="85.0" text-anchor="start">Zona glomerulosa</text>
<text class="zg-v" x="196" y="85.0" text-anchor="start">rounded clusters (“tufts”)</text>
<text class="zg-h" x="420" y="85.0" text-anchor="start">Aldosterone ← Ang II, K⁺</text>
<line x1="180" y1="102" x2="660" y2="102" stroke="var(--line)" stroke-dasharray="3 3"/>
<rect x="20" y="102" width="160" height="70" rx="0" fill="var(--fill5)" stroke="var(--line)"/>
<text class="zg-h" x="30" y="141.0" text-anchor="start">Zona fasciculata</text>
<text class="zg-v" x="196" y="141.0" text-anchor="start">straight cords, foamy lipid</text>
<text class="zg-h" x="420" y="141.0" text-anchor="start">Cortisol ← ACTH</text>
<line x1="180" y1="172" x2="660" y2="172" stroke="var(--line)" stroke-dasharray="3 3"/>
<rect x="20" y="172" width="160" height="46" rx="0" fill="var(--fill1)" stroke="var(--line)"/>
<text class="zg-h" x="30" y="199.0" text-anchor="start">Zona reticularis</text>
<text class="zg-v" x="196" y="199.0" text-anchor="start">anastomosing net, lipofuscin</text>
<text class="zg-h" x="420" y="199.0" text-anchor="start">DHEA/androgens ← ACTH</text>
<line x1="180" y1="218" x2="660" y2="218" stroke="var(--line)" stroke-dasharray="3 3"/>
<rect x="20" y="218" width="160" height="60" rx="0" fill="var(--fill4)" stroke="var(--line)"/>
<text class="zg-h" x="30" y="252.0" text-anchor="start">Medulla</text>
<text class="zg-v" x="196" y="252.0" text-anchor="start">chromaffin cells, sinusoids</text>
<text class="zg-h" x="420" y="252.0" text-anchor="start">Epi (80%), NE ← preganglionic SNS</text>
<line x1="180" y1="278" x2="660" y2="278" stroke="var(--line)" stroke-dasharray="3 3"/>
<text class="zg-s" x="196" y="37" text-anchor="start">Histology</text>
<text class="zg-s" x="420" y="37" text-anchor="start">Main product ← regulator</text>
<rect x="20" y="284" width="640" height="42" rx="6" fill="var(--fill2)" stroke="var(--line)"/>
<text class="zg-v" x="30" y="300" text-anchor="start">Cortex = mesoderm: steroid cells with SER, lipid, tubular cristae. Medulla = neural crest.</text>
<text class="zg-s" x="30" y="316" text-anchor="start">Cortical blood drains inward → high cortisol induces PNMT (NE → Epi) · single central vein with longitudinal smooth muscle.</text>
</svg>`

export default {
  summary: [
    '**Pituitary**: anterior lobe (**adenohypophysis**) from **Rathke’s pouch (oral ectoderm)**: pars distalis, tuberalis, intermedia. Cords of **acidophils** (GH, prolactin), **basophils** (**B-FLAT**: ACTH, FSH, LH, TSH; PAS+) and **chromophobes** around **fenestrated capillaries**. Posterior lobe (**neurohypophysis**) from **neuroectoderm** of the third-ventricle floor: **axons** of supraoptic/paraventricular neurons (ADH, oxytocin) with **Herring bodies** and **pituicytes**.',
    '**Pineal**: **pinealocytes** (melatonin) + interstitial glia; **corpora arenacea** ("brain sand") calcify with age and mark the midline on imaging.',
    '**Thyroid** (endoderm, thyroglossal duct): **follicles** of cuboidal epithelium around **colloid (thyroglobulin)**. Follicle height reflects activity. **Parafollicular C cells** (neural crest; calcitonin) sit between follicles and **don’t touch colloid**.',
    '**Parathyroid**: **chief cells** (PTH; glycogen-rich "water-clear" variants), **oxyphil cells** (pink, mitochondria-packed, increase with age), and fat that increases after puberty.',
    '**Adrenal** (GFR = salt, sugar, sex): **glomerulosa** (balls, aldosterone), **fasciculata** (straight cords, foamy lipid, cortisol), **reticularis** (net, lipofuscin, androgens). Cortex is **mesoderm** with SER and tubular cristae. **Medulla** (neural crest) = **chromaffin cells** (modified postganglionic sympathetic neurons) making epinephrine/norepinephrine, with chromogranin-rich granules. Single central vein with longitudinal smooth muscle.',
  ],
  sections: [
    {
      id: 'pituitary',
      title: 'Pituitary gland (hypophysis)',
      nodes: [
        {
          type: 'list',
          items: [
            'The **infundibulum** connects hypothalamus and pituitary.',
            '**Anterior pituitary (adenohypophysis)**: from **oral ectoderm (Rathke’s pouch)**. **Pars distalis** (most of it), **pars tuberalis** (wraps the stalk; looks identical), **pars intermedia** (thin zone next to the posterior lobe, with colloid-filled cysts = Rathke remnants; role in humans unclear; MSH before birth).',
            '**Posterior pituitary (neurohypophysis)**: from **neuroectoderm**, a downgrowth of the **floor of the third ventricle**. It is the **axon terminals** of hypothalamic neurons: hormone is released here but made in the hypothalamus.',
            'The anterior pituitary is controlled by hypothalamic releasing/inhibiting factors carried through the **hypophyseal portal system**.',
          ],
        },
        { type: 'slide', n: 4, caption: 'Hypothalamus and pituitary: neurons in the hypothalamus send axons to the posterior pituitary (neurohypophysis), while others release factors into the hypophyseal portal veins that regulate the anterior pituitary (adenohypophysis).', identify: ['Hypothalamic neurons', 'Hypophyseal portal veins', 'Adenohypophysis', 'Neurohypophysis', 'Superior and inferior hypophyseal arteries'] },
        { type: 'slide', n: 7, caption: 'Pituitary at low power: the cellular anterior pituitary (pars distalis) wraps around the paler, less cellular posterior pituitary (pars nervosa); asterisks mark the pars intermedia.', identify: ['Pars distalis', 'Pars nervosa', 'Pars intermedia'] },
        { type: 'slide', n: 8, caption: 'Anterior pituitary (H&E): cords of cuboidal endocrine cells with round nuclei, each next to a capillary; acidophils stain pink, basophils blue-purple, chromophobes pale.', identify: ['Acidophils', 'Basophils', 'Chromophobes', 'Capillaries'] },
        { type: 'slide', n: 9, caption: 'Special stain of the anterior pituitary distinguishing acidophils (Ac), basophils (Bas) and chromophobes (Ch); immunostains have now replaced these methods.', identify: ['Ac: acidophil', 'Bas: basophil', 'Ch: chromophobe'] },
        { type: 'slide', n: 10, caption: 'Immunostain of anterior pituitary: prolactin cells (brown) and ACTH cells (blue).', identify: ['Lactotrophs (prolactin, brown)', 'Corticotrophs (ACTH, blue)'] },
        {
          type: 'table',
          title: 'Anterior pituitary cell types',
          head: ['Cell', 'Hormone', 'Staining', 'Clinical tumor'],
          rows: [
            ['**Somatotroph**', 'Growth hormone', '**Acidophil**', 'Gigantism / **acromegaly** (↑ IGF-1)'],
            ['**Lactotroph**', 'Prolactin', '**Acidophil** (large); ↑ in pregnancy/lactation', '**Prolactinoma** (most common): galactorrhea, amenorrhea, ↓ libido → **cabergoline/bromocriptine**'],
            ['**Corticotroph**', 'ACTH (from POMC, also MSH, β-endorphin)', '**Basophil**, PAS+ (glycoprotein)', '**Cushing disease**'],
            ['**Gonadotroph**', 'FSH and LH (same cell)', '**Basophil**, smallish', 'Usually nonfunctioning macroadenoma'],
            ['**Thyrotroph**', 'TSH', '**Basophil**, PAS+', 'Rare TSH-oma'],
            ['**Chromophobe**', 'Degranulated cells / stem / folliculostellate', 'Pale', 'Nonfunctioning adenoma'],
          ],
          caption: 'Mnemonic: basophils = B-FLAT (Basophils: FSH, LH, ACTH, TSH); acidophils = GH and prolactin. Many cells make more than one hormone.',
        },
        {
          type: 'list',
          title: 'Other anterior pituitary features',
          items: [
            'Secretory granules and **fenestrated capillaries**, as in every endocrine organ.',
            'A delicate **reticulin** meshwork holds the clusters (lost in adenomas, a diagnostic clue).',
            '**Folliculostellate cells** (~10%) form a supporting network around cell clusters; function uncertain.',
          ],
        },
        { type: 'slide', n: 19, caption: 'Pars intermedia between the pars distalis and neurohypophysis, with colloid-filled cysts (Rathke cleft remnants); in lizards, MSH bursts change skin color.', identify: ['Pars intermedia', 'Colloid cysts', 'Neurohypophysis'] },
        {
          type: 'list',
          title: 'Posterior pituitary',
          items: [
            '**Pars nervosa**: unmyelinated axons of the **supraoptic** and **paraventricular** nuclei (hypothalamohypophyseal tract). Each nucleus contains both **ADH (vasopressin)** and **oxytocin** neurons. (Boards: supraoptic is mostly ADH; paraventricular mostly oxytocin.)',
            'Hormones travel down axons bound to **neurophysins** and are stored in dilated axon terminals: **Herring bodies** (neurosecretory granule masses).',
            '**Pituicytes**: modified astrocytes (glia) supporting the axons. Most nuclei in the neurohypophysis belong to pituicytes and endothelium.',
          ],
        },
        { type: 'slide', n: 21, caption: 'Herring bodies: pale-pink blobs of neurosecretory granules along axons in the neurohypophysis, best seen when axons are stained a contrasting color.', identify: ['Herring bodies', 'Axons', 'Pituicyte nuclei'] },
        { type: 'slide', n: 24, caption: 'Pituicytes: modified astrocytes whose nuclei are scattered among the unmyelinated axons of the neurohypophysis.', identify: ['Pituicyte nuclei', 'Unmyelinated axons', 'Capillaries'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Pituitary clinical correlations',
          items: [
            '**Craniopharyngioma**: from **Rathke’s pouch remnants**; children; calcified suprasellar mass, "motor-oil" fluid, **bitemporal hemianopia**, diabetes insipidus, growth failure.',
            '**Sheehan syndrome**: postpartum hemorrhage → infarction of the **enlarged pregnant pituitary** (lactotroph hyperplasia) → **failure to lactate** first.',
            '**Central diabetes insipidus**: loss of the posterior pituitary/hypothalamic axons (trauma, surgery, tumor).',
            '**Pituitary apoplexy**: hemorrhage into an adenoma → sudden headache, visual loss, hypopituitarism.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'pineal',
      title: 'Pineal gland',
      nodes: [
        {
          type: 'list',
          items: [
            'Midline epithalamic gland; main product **melatonin** (from serotonin, made at night; circadian rhythm).',
            '**Pinealocytes**: modified neurons with secretory granules, near capillaries, contacted by nerve endings (sympathetic input from the superior cervical ganglion via the suprachiasmatic nucleus). **Interstitial cells** are modified astrocytes.',
            '**Corpora arenacea ("brain sand")**: lumpy calcium concretions, more with age; make the pineal the most obvious calcification on head imaging (a **midline shift** marker).',
            'Pineal damage in childhood is associated with **precocious puberty**.',
          ],
        },
        { type: 'slide', n: 28, caption: 'Pineal gland (H&E): pinealocytes with round nuclei and pale cytoplasm and scattered astrocyte-like interstitial cells.', identify: ['Pinealocytes', 'Interstitial (astrocyte) cells'] },
        { type: 'slide', n: 30, caption: 'Corpora arenacea (brain sand): dark-purple, laminated calcified concretions in the pineal gland that increase with age.', identify: ['Corpora arenacea', 'Pinealocytes'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Pineal tumors',
          text: '**Pineal germinomas** (most common, adolescent boys) can secrete **β-hCG**, which acts like LH on Leydig cells → **precocious puberty** in boys. Mass effect on the **tectum** causes **Parinaud syndrome** (vertical gaze palsy, pupillary light-near dissociation, convergence-retraction nystagmus), and compression of the **cerebral aqueduct** causes **obstructive hydrocephalus**.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'thyroid',
      title: 'Thyroid gland',
      nodes: [
        {
          type: 'list',
          items: [
            'Develops from **endoderm** of the pharyngeal floor (foramen cecum) and descends along the **thyroglossal duct** to the neck.',
            '**Follicles**: a single layer of **follicular cells** surrounding **colloid** (stored **thyroglobulin** carrying iodinated tyrosines). The cells have **microvilli** facing the colloid, abundant **RER** and Golgi, and sit on fenestrated capillaries.',
            'To release hormone, follicular cells **endocytose colloid**, digest thyroglobulin in **lysosomes**, and release **T4/T3** basally into blood.',
            '**Activity shows in the histology**: **active** = taller (columnar) cells, scalloped colloid with resorption vacuoles, small follicles (Graves); **inactive** = flat cells, large follicles with abundant colloid.',
          ],
        },
        { type: 'slide', n: 33, caption: 'Thyroid follicles: cuboidal follicular epithelium surrounding pink colloid (thyroglobulin), with capillaries between follicles.', identify: ['Follicle', 'Colloid', 'Follicular cells', 'Interfollicular capillaries'] },
        { type: 'slide', n: 36, caption: 'Thyroid follicular cell (EM): apical microvilli projecting into colloid, RER, secretory and reabsorption vesicles, and a basal capillary.', identify: ['Microvilli', 'Colloid', 'RER', 'Capillary'] },
        {
          type: 'list',
          title: 'Parafollicular (C) cells',
          items: [
            'From **neural crest** (via the ultimobranchial body of the 4th pouch); lie **between or within follicles** but **don’t touch the colloid**.',
            'Produce **calcitonin** (lowers Ca²⁺ by inhibiting osteoclasts). Faster but weaker than PTH. Hard to see on H&E; obvious on **EM (many small granules)** or **calcitonin immunostain**.',
            'Tumor: **medullary thyroid carcinoma** (↑ calcitonin, **amyloid stroma**; **MEN2A/2B, RET**).',
          ],
        },
        { type: 'slide', n: 39, caption: 'Parafollicular C cells: pale cells between follicles on H&E (left) and packed with small dense granules on EM (right).', identify: ['C cell', 'Follicular cells', 'Neurosecretory granules'] },
        { type: 'slide', n: 40, caption: 'Calcitonin immunostain lights up the scattered parafollicular C cells (brown) between colloid-filled follicles.', identify: ['Calcitonin-positive C cells', 'Follicles'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Thyroid histopathology',
          items: [
            '**Graves**: hyperplastic tall follicles, **scalloped colloid**.',
            '**Hashimoto**: lymphocytic infiltrate with **germinal centers**, **Hürthle (oxyphilic) cells**.',
            '**Subacute (de Quervain) thyroiditis**: granulomatous, **painful**, post-viral.',
            '**Papillary carcinoma**: **Orphan Annie (empty) nuclei**, nuclear grooves, **psammoma bodies**.',
            '**Thyroglossal duct cyst**: midline neck mass that **moves with swallowing/tongue protrusion**.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'parathyroid',
      title: 'Parathyroid glands',
      nodes: [
        {
          type: 'list',
          items: [
            'Usually **four** glands on the back of the thyroid (superior from the **4th pharyngeal pouch**, inferior from the **3rd**, with the thymus, which is why inferior glands are more often **ectopic**). Very thin capsule.',
            '**Chief cells**: small endocrine cells making **PTH** (made to order, little storage). Glycogen-rich pale ones were once called **"water-clear" (wasserhelle) cells**.',
            '**Oxyphil cells**: larger, pink cells packed with **mitochondria**; appear after puberty and increase with age; function uncertain.',
            '**Fat** cells increase in the stroma after puberty (normal).',
          ],
        },
        { type: 'slide', n: 43, caption: 'Parathyroid gland: sheets of small chief cells with interspersed adipocytes (fat increases after puberty).', identify: ['Chief cells', 'Adipocytes', 'Capillaries'] },
        { type: 'slide', n: 44, caption: 'Parathyroid oxyphil cells (O): larger pink cells packed with mitochondria among smaller chief cells (P); S = stroma.', identify: ['Oxyphil cells', 'Chief cells'] },
        { type: 'slide', n: 45, caption: 'Glycogen-rich "water-clear" chief cells (bottom) look pale next to ordinary chief cells.', identify: ['Chief cells', 'Water-clear cells'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Oxyphils "probably don’t do anything"',
          text: 'The lecture’s wry comment reflects uncertainty. Oxyphil cells increase markedly in **chronic kidney disease** (secondary hyperparathyroidism) and with aging, and can express PTH and the calcium-sensing receptor, so they may be transformed chief cells. **Oxyphil-rich parathyroid adenomas** do secrete PTH.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'adrenal',
      title: 'Adrenal gland',
      nodes: [
        {
          type: 'list',
          items: [
            'Each adrenal sits atop its kidney in fat. Cortex (**mesoderm**) makes steroids; medulla (**neural crest**) makes catecholamines.',
            'Blood supply: many small arteries from the capsule (superior, middle and inferior suprarenal arteries); some feed **fenestrated cortical capillaries** that drain inward to the medulla, others go **directly to medullary sinusoids**. **One central vein** drains the gland (left adrenal vein → left renal vein; right → IVC).',
            'The **adrenal vein** has bundles of **longitudinal smooth muscle** that squeeze for rapid release ("like squeezing a sponge").',
          ],
        },
        { type: 'svg', title: 'Adrenal layers and products', svg: zgSvg },
        { type: 'slide', n: 48, caption: 'Adrenal gland schematic: capsule, zona glomerulosa, zona fasciculata, zona reticularis and medulla, with blood supply entering from the capsule and a single central vein.', identify: ['Capsule', 'Zona glomerulosa', 'Zona fasciculata', 'Zona reticularis', 'Medulla', 'Central vein'] },
        { type: 'slide', n: 51, caption: 'Adrenal cortex layers labeled on H&E: thin glomerulosa beneath the capsule, broad fasciculata, darker reticularis, then medulla.', identify: ['Capsule', 'Glomerulosa', 'Fasciculata', 'Reticularis', 'Medulla'] },
        { type: 'slide', n: 55, caption: 'Zona glomerulosa beneath the capsule: cells in rounded clusters ("tufts"), above the straight cords of the zona fasciculata.', identify: ['Zona glomerulosa clusters', 'Zona fasciculata cords'] },
        { type: 'slide', n: 56, caption: 'Zona fasciculata: cells in straight cords with foamy, lipid-filled cytoplasm (cholesterol esters for rapid cortisol synthesis).', identify: ['Foamy lipid-laden cells', 'Straight cords', 'Sinusoidal capillaries'] },
        { type: 'slide', n: 58, caption: 'Zona reticularis: anastomosing network of smaller cells, many containing brown lipofuscin pigment (arrows).', identify: ['Anastomosing cords', 'Lipofuscin'] },
        {
          type: 'list',
          title: 'Steroid-cell ultrastructure',
          items: [
            'Abundant **smooth ER** (steroidogenic enzymes), **lipid droplets** (cholesterol esters) and mitochondria with **tubular cristae** (side-chain cleavage starts in mitochondria). Same features in Leydig cells and corpus luteum.',
          ],
        },
        { type: 'slide', n: 63, caption: 'Adrenal medulla: large basophilic chromaffin cells in clusters and cords around sinusoids (they reduce chromium salts, giving the brown "chromaffin" reaction).', identify: ['Chromaffin cells', 'Sinusoids', 'Cortex–medulla junction'] },
        {
          type: 'list',
          title: 'Adrenal medulla',
          items: [
            '**Chromaffin cells** are modified **postganglionic sympathetic neurons**: they receive **preganglionic sympathetic (cholinergic, nicotinic)** fibers and release **epinephrine (~80%)** and norepinephrine into the blood instead of onto a target.',
            'Granules contain catecholamines plus **chromogranins** (tumor marker: **chromogranin A**). NE and Epi granules can’t be reliably distinguished on EM.',
            '**Cortisol** draining in from the cortex induces **PNMT** (NE → Epi), so the medulla makes mostly epinephrine.',
            '**Sustentacular** cells (S-100+) support the chromaffin cells.',
          ],
        },
        { type: 'slide', n: 66, caption: 'Central adrenomedullary vein with prominent longitudinal smooth muscle bundles, which contract to expel medullary blood rapidly; boxes show cortex zones.', identify: ['Central vein', 'Longitudinal smooth muscle', 'Zona fasciculata', 'Medulla'] },
        {
          type: 'list',
          title: 'Fetal adrenal',
          items: [
            'Before birth, most of the cortex is the **fetal zone**: large eosinophilic cells making **DHEA-S**, which the **placenta** converts to **estriol** (a marker of fetal well-being). A thin **definitive zone** lies outside it.',
            'The fetal zone **involutes in the first months after birth**; the definitive cortex develops the three adult zones (reticularis fully by puberty: **adrenarche**).',
            'For the first year, primitive **neuroblasts** persist in the medulla. These can give rise to **neuroblastoma**, which in infants may **regress spontaneously** (stage MS/4S).',
          ],
        },
        { type: 'slide', n: 67, caption: 'Fetal adrenal: a thick inner fetal zone of large eosinophilic cells beneath a thin definitive (adult) cortex; the fetal zone regresses after birth.', identify: ['Adrenal capsule', 'Definitive zone', 'Transitional zone', 'Fetal zone'] },
        { type: 'slide', n: 69, caption: 'Infant adrenal medulla with a nest of small, dark primitive neuroblasts among chromaffin cells.', identify: ['Neuroblast nest', 'Chromaffin cells'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Adrenal pathology links',
          items: [
            '**Pheochromocytoma** (chromaffin cells, adults): episodic **headache, sweating, palpitations**, hypertension; **↑ plasma free metanephrines**; "rule of 10s"; MEN2, VHL, NF1. **α-blockade (phenoxybenzamine) before β-blockade**, then surgery.',
            '**Neuroblastoma** (children < 5): abdominal mass crossing midline, ↑ **HVA/VMA**, **N-myc** amplification, **opsoclonus-myoclonus**, Homer-Wright rosettes.',
            '**Addison disease** (autoimmune destruction of cortex) → ↓ cortisol and aldosterone, **hyperpigmentation** (↑ POMC/ACTH). Lack of cortisol means minor stress can be fatal (**adrenal crisis**).',
            '**Waterhouse–Friderichsen**: bilateral adrenal hemorrhage in **meningococcemia**.',
            'Exogenous steroids → **atrophy of fasciculata/reticularis** (ACTH-dependent); glomerulosa spared (Ang II-dependent).',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'The anterior pituitary develops from:',
      choices: [
        { text: 'Oral ectoderm (Rathke’s pouch)', why: 'Correct.' },
        { text: 'Neuroectoderm of the third ventricle', why: 'Posterior pituitary.' },
        { text: 'Pharyngeal endoderm', why: 'Thyroid.' },
        { text: 'Neural crest', why: 'Adrenal medulla, C cells.' },
        { text: 'Mesoderm', why: 'Adrenal cortex.' },
      ],
      answer: 0,
      explanation: 'Remnants can give rise to craniopharyngioma.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which anterior pituitary cells are typically acidophilic?',
      choices: [
        { text: 'Somatotrophs and lactotrophs', why: 'Correct.' },
        { text: 'Corticotrophs and thyrotrophs', why: 'Basophils.' },
        { text: 'Gonadotrophs', why: 'Basophils.' },
        { text: 'Pituicytes', why: 'Posterior glia.' },
        { text: 'Folliculostellate cells', why: 'Supporting cells.' },
      ],
      answer: 0,
      explanation: 'B-FLAT are basophils.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Herring bodies are:',
      choices: [
        { text: 'Dilated axon terminals filled with neurosecretory granules (ADH, oxytocin) in the neurohypophysis', why: 'Correct.' },
        { text: 'Calcifications in the pineal', why: 'Corpora arenacea.' },
        { text: 'Colloid cysts of the pars intermedia', why: 'Rathke remnants.' },
        { text: 'Glycogen-rich parathyroid cells', why: 'Water-clear cells.' },
        { text: 'Lysosomes of thyroid cells', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Hormones are made in hypothalamic nuclei.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Pituicytes are:',
      choices: [
        { text: 'Modified astrocytes of the neurohypophysis', why: 'Correct.' },
        { text: 'Hormone-secreting neurons', why: 'Cell bodies are in the hypothalamus.' },
        { text: 'Acidophils', why: 'Anterior.' },
        { text: 'Melatonin-secreting cells', why: 'Pinealocytes.' },
        { text: 'Chromaffin cells', why: 'Adrenal medulla.' },
      ],
      answer: 0,
      explanation: 'Glial support for axons.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Corpora arenacea are found in the:',
      choices: [
        { text: 'Pineal gland', why: 'Correct.' },
        { text: 'Thyroid', why: 'Psammoma bodies in papillary carcinoma.' },
        { text: 'Parathyroid', why: 'No.' },
        { text: 'Adrenal medulla', why: 'No.' },
        { text: 'Anterior pituitary', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Brain sand; increases with age.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Thyroid parafollicular cells:',
      choices: [
        { text: 'Derive from neural crest, secrete calcitonin, and don’t contact the colloid', why: 'Correct.' },
        { text: 'Line the follicle lumen and secrete T4', why: 'Follicular cells.' },
        { text: 'Secrete PTH', why: 'Parathyroid chief cells.' },
        { text: 'Are endodermal', why: 'Neural crest.' },
        { text: 'Store colloid', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Tumor: medullary carcinoma.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'A thyroid with tall columnar follicular cells and scalloped colloid is most consistent with:',
      choices: [
        { text: 'Hyperactivity (e.g., Graves disease)', why: 'Correct.' },
        { text: 'Inactivity', why: 'Flat cells, abundant colloid.' },
        { text: 'Iodine excess', why: 'No.' },
        { text: 'C-cell hyperplasia', why: 'No.' },
        { text: 'Normal resting gland', why: 'Cuboidal.' },
      ],
      answer: 0,
      explanation: 'Active resorption of colloid.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Parathyroid oxyphil cells are characterized by:',
      choices: [
        { text: 'Pink cytoplasm packed with mitochondria', why: 'Correct.' },
        { text: 'Abundant glycogen (clear cytoplasm)', why: 'Water-clear cells.' },
        { text: 'Calcitonin granules', why: 'C cells.' },
        { text: 'Lipid droplets', why: 'Steroid cells.' },
        { text: 'Melanin', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Increase with age.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'The zona fasciculata is recognized by:',
      choices: [
        { text: 'Straight cords of foamy, lipid-laden cells; makes cortisol', why: 'Correct.' },
        { text: 'Rounded clusters beneath the capsule; makes aldosterone', why: 'Glomerulosa.' },
        { text: 'Anastomosing net with lipofuscin; makes androgens', why: 'Reticularis.' },
        { text: 'Large basophilic chromaffin cells', why: 'Medulla.' },
        { text: 'Colloid follicles', why: 'Thyroid.' },
      ],
      answer: 0,
      explanation: 'Thickest layer; ACTH-dependent.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Steroid-secreting cells are characterized by:',
      choices: [
        { text: 'Abundant smooth ER, lipid droplets and tubular mitochondrial cristae', why: 'Correct.' },
        { text: 'Abundant RER and zymogen granules', why: 'Protein secretors.' },
        { text: 'Apical microvilli facing colloid', why: 'Thyroid.' },
        { text: 'Neurosecretory granules', why: 'Medulla.' },
        { text: 'Glycogen only', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Also Leydig cells and corpus luteum.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Adrenal chromaffin cells are best described as:',
      choices: [
        { text: 'Modified postganglionic sympathetic neurons innervated by preganglionic fibers', why: 'Correct.' },
        { text: 'Mesodermal steroid cells', why: 'Cortex.' },
        { text: 'Parasympathetic ganglion cells', why: 'No.' },
        { text: 'Glial cells', why: 'Sustentacular cells.' },
        { text: 'Endodermal cells', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Neural crest origin.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'The fetal zone of the adrenal cortex produces:',
      choices: [
        { text: 'DHEA-S, which the placenta converts to estriol', why: 'Correct.' },
        { text: 'Aldosterone', why: 'Glomerulosa.' },
        { text: 'Epinephrine', why: 'Medulla.' },
        { text: 'Cortisol only', why: 'Mainly DHEA-S.' },
        { text: 'Calcitonin', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Involutes after birth.',
      omm: false,
      beyondLecture: true,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A 9-year-old boy has headaches, growth failure and bitemporal hemianopia. CT shows a calcified cystic suprasellar mass. Its cell of origin is:',
      choices: [
        { text: 'Remnants of Rathke’s pouch', why: 'Correct. Craniopharyngioma.' },
        { text: 'Pituicytes', why: 'Pituicytoma is rare.' },
        { text: 'Lactotrophs', why: 'Prolactinoma: not calcified cystic in kids.' },
        { text: 'Pinealocytes', why: 'Pineal region.' },
        { text: 'Neural crest cells', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Machine-oil fluid, cholesterol crystals.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem: 'A 29-year-old woman with massive postpartum hemorrhage can’t breastfeed and later develops fatigue and cold intolerance. Why was her pituitary vulnerable?',
      choices: [
        { text: 'Lactotroph hyperplasia enlarged the gland while its blood supply stayed the same', why: 'Correct. Sheehan syndrome.' },
        { text: 'Autoimmune hypophysitis', why: 'Different mechanism.' },
        { text: 'Craniopharyngioma', why: 'No.' },
        { text: 'Posterior pituitary infarction only', why: 'Anterior is affected.' },
        { text: 'Prolactinoma apoplexy', why: 'No tumor.' },
      ],
      answer: 0,
      explanation: 'Failure to lactate is often the first sign.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem: 'A 12-year-old boy has early puberty, upward gaze palsy and hydrocephalus. Serum β-hCG is elevated. Most likely location of the tumor?',
      choices: [
        { text: 'Pineal region (germinoma)', why: 'Correct.' },
        { text: 'Anterior pituitary', why: 'No.' },
        { text: 'Adrenal medulla', why: 'No.' },
        { text: 'Thyroid', why: 'No.' },
        { text: 'Cerebellum', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Parinaud syndrome + aqueductal obstruction.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem: 'A 40-year-old woman has a thyroid nodule, diarrhea and an elevated serum calcitonin. Biopsy shows nests of cells in amyloid stroma. Origin of the tumor cells?',
      choices: [
        { text: 'Parafollicular C cells (neural crest)', why: 'Correct. Medullary carcinoma.' },
        { text: 'Follicular cells', why: 'Papillary/follicular carcinoma.' },
        { text: 'Parathyroid chief cells', why: 'No.' },
        { text: 'Lymphocytes', why: 'Lymphoma.' },
        { text: 'Oxyphil cells', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Screen for RET (MEN2) and pheochromocytoma first.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem: 'During parathyroidectomy, the surgeon can’t find one inferior parathyroid in its usual place. Where is it most likely to be?',
      choices: [
        { text: 'Near or within the thymus/anterior mediastinum', why: 'Correct. 3rd pouch with the thymus.' },
        { text: 'In the posterior mediastinum near the esophagus only', why: 'Less typical.' },
        { text: 'In the adrenal gland', why: 'No.' },
        { text: 'Inside the pituitary', why: 'No.' },
        { text: 'In the tongue', why: 'Lingual thyroid, not parathyroid.' },
      ],
      answer: 0,
      explanation: 'Inferior parathyroids (3rd pouch) migrate with the thymus.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem: 'A 45-year-old has episodic headaches, palpitations, sweating and BP 220/120 during episodes. Plasma metanephrines are high; CT shows a 4-cm adrenal mass. The tumor arises from:',
      choices: [
        { text: 'Chromaffin cells of the adrenal medulla', why: 'Correct. Pheochromocytoma.' },
        { text: 'Zona glomerulosa', why: 'Conn syndrome.' },
        { text: 'Zona fasciculata', why: 'Cushing.' },
        { text: 'Zona reticularis', why: 'Androgen-secreting tumor.' },
        { text: 'Sustentacular cells', why: 'Supporting cells.' },
      ],
      answer: 0,
      explanation: 'α-block before β-block, then resection.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem: 'A patient on prednisone 30 mg/day for 2 years undergoes surgery. Which adrenal zones are atrophied, and which is preserved?',
      choices: [
        { text: 'Fasciculata and reticularis atrophied (low ACTH); glomerulosa preserved (Ang II-driven)', why: 'Correct.' },
        { text: 'Only the glomerulosa atrophies', why: 'Opposite.' },
        { text: 'All zones atrophy equally', why: 'Glomerulosa is spared.' },
        { text: 'Medulla atrophies', why: 'No.' },
        { text: 'No atrophy occurs', why: 'Yes it does.' },
      ],
      answer: 0,
      explanation: 'Stress-dose steroids are needed perioperatively; mineralocorticoid function persists.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem: 'A 34-year-old woman with Hashimoto thyroiditis on levothyroxine has chronic neck tension and a C2 somatic dysfunction. She asks whether cervical OMT could injure her thyroid. Best answer?',
      choices: [
        { text: 'Gentle cervical OMT (soft tissue, muscle energy, myofascial release) is appropriate; avoid deep direct pressure over the anterior neck and thyroid', why: 'Correct.' },
        { text: 'All cervical OMT is contraindicated in thyroid disease', why: 'No.' },
        { text: 'HVLA over the thyroid gland', why: 'Not a technique; avoid direct pressure.' },
        { text: 'Stop levothyroxine before OMT', why: 'No.' },
        { text: 'Lymphatic treatment worsens Hashimoto', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Hypothyroidism itself causes myalgias; treat the cause and the somatic findings.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
