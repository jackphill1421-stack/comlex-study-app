// Source: FMM4/Physiology_export (1).zip › Endocrine overview.pptx — Robert A. Johnson ("Dr. Bob") (50 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const rxSvg = `<svg viewBox="0 0 680 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hormone receptor families and their second messengers. Gs: adenylyl cyclase, cyclic AMP, protein kinase A; hormones FSH, LH, ACTH, TSH, CRH, hCG, ADH at V2, MSH, PTH, calcitonin, glucagon, GHRH, beta-adrenergic (mnemonic FLAT ChAMP plus glucagon). Gi: lowers cAMP; alpha-2 adrenergic, M2, D2, somatostatin. Gq: phospholipase C, IP3 releases calcium, DAG activates protein kinase C; GnRH, oxytocin, ADH at V1, TRH, histamine H1, angiotensin II, gastrin, alpha-1 (mnemonic GOAT HAG). Receptor tyrosine kinase, intrinsic: insulin, IGF-1, FGF, PDGF, EGF; acts through MAP kinase and PI3K. Cytokine receptor with JAK-STAT, no intrinsic kinase: GH, prolactin, erythropoietin, G-CSF, thrombopoietin, leptin, interferons and interleukins (mnemonic PIGGLET). Receptor guanylyl cyclase, cGMP: ANP and BNP; soluble guanylyl cyclase: nitric oxide. Nuclear or intracellular receptors acting on gene transcription: cortisol, aldosterone, estrogen, progesterone, testosterone, T3, calcitriol, retinoic acid. Lipophilic hormones are slower but sustained; hydrophilic hormones act through second messengers quickly.">
<style>.rx-t{fill:var(--ink);font-size:13px;font-weight:700}.rx-h{fill:var(--ink);font-size:11px;font-weight:700}.rx-v{fill:var(--ink);font-size:10.5px}.rx-s{fill:var(--muted);font-size:10px}</style>
<text class="rx-t" x="340" y="18" text-anchor="middle">Hormone receptor families (know which hormone uses which)</text>
<rect x="20" y="32" width="310" height="80" rx="8" fill="var(--fill3)" stroke="var(--line)"/>
<text class="rx-h" x="32" y="52" text-anchor="start">Gs → AC → ↑ cAMP → PKA</text>
<text class="rx-v" x="32" y="70" text-anchor="start">FSH, LH, ACTH, TSH, CRH, hCG,</text>
<text class="rx-v" x="32" y="85" text-anchor="start">ADH-V2, MSH, PTH (“FLAT ChAMP”)</text>
<text class="rx-v" x="32" y="100" text-anchor="start">+ calcitonin, glucagon, GHRH, β₁/β₂</text>
<rect x="350" y="32" width="310" height="80" rx="8" fill="var(--fill1)" stroke="var(--line)"/>
<text class="rx-h" x="362" y="52" text-anchor="start">Gq → PLC → IP₃ (Ca²⁺) + DAG (PKC)</text>
<text class="rx-v" x="362" y="70" text-anchor="start">GnRH, Oxytocin, ADH-V1, TRH,</text>
<text class="rx-v" x="362" y="85" text-anchor="start">Histamine H1, Ang II, Gastrin</text>
<text class="rx-v" x="362" y="100" text-anchor="start">(“GOAT HAG”) + α₁, M1/M3</text>
<rect x="20" y="122" width="310" height="80" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<text class="rx-h" x="32" y="142" text-anchor="start">Gi → ↓ cAMP</text>
<text class="rx-v" x="32" y="160" text-anchor="start">α₂, M2, D2, somatostatin</text>
<text class="rx-v" x="32" y="175" text-anchor="start">(“MAD 2s” + SST)</text>
<rect x="350" y="122" width="310" height="80" rx="8" fill="var(--fill2)" stroke="var(--line)"/>
<text class="rx-h" x="362" y="142" text-anchor="start">Receptor tyrosine kinase (intrinsic)</text>
<text class="rx-v" x="362" y="160" text-anchor="start">Insulin, IGF-1, FGF, PDGF, EGF</text>
<text class="rx-v" x="362" y="175" text-anchor="start">→ autophosphorylation →</text>
<text class="rx-v" x="362" y="190" text-anchor="start">PI3K/Akt and Ras/MAPK</text>
<rect x="20" y="212" width="310" height="80" rx="8" fill="var(--fill4)" stroke="var(--line)"/>
<text class="rx-h" x="32" y="232" text-anchor="start">Cytokine receptor + JAK → STAT</text>
<text class="rx-v" x="32" y="250" text-anchor="start">GH, prolactin, EPO, G-CSF, TPO,</text>
<text class="rx-v" x="32" y="265" text-anchor="start">leptin, interleukins, interferons</text>
<text class="rx-v" x="32" y="280" text-anchor="start">no intrinsic kinase (JAK2 associated)</text>
<rect x="350" y="212" width="310" height="80" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<text class="rx-h" x="362" y="232" text-anchor="start">cGMP</text>
<text class="rx-v" x="362" y="250" text-anchor="start">Receptor guanylyl cyclase: ANP, BNP</text>
<text class="rx-v" x="362" y="265" text-anchor="start">Soluble guanylyl cyclase: NO</text>
<text class="rx-v" x="362" y="280" text-anchor="start">→ PKG → smooth-muscle relaxation</text>
<rect x="20" y="302" width="640" height="50" rx="8" fill="var(--fill2)" stroke="var(--line)"/>
<text class="rx-h" x="32" y="320" text-anchor="start">Intracellular (nuclear) receptors → hormone response elements → gene transcription (hours–days):</text>
<text class="rx-v" x="32" y="338" text-anchor="start">cortisol, aldosterone, estrogen, progesterone, testosterone, T3, calcitriol, retinoic acid (T3/VDR/RAR partner with RXR)</text>
</svg>`

export default {
  summary: [
    'The **endocrine system** is the second systemic (extrinsic) regulator besides the nervous system. Hormones travel **in the blood** (an absolute requirement for "endocrine") and act only on cells that **express the receptor**. **Neuroendocrine** cells (mainly **hypothalamus**) are neurons that release hormones, linking the two systems. Many hormones come from non-classic organs: **ANP** (heart), **gastrin/secretin/CCK/GIP** (gut), **EPO, calcitriol, renin** (kidney), **leptin** (fat).',
    '**Chemical class predicts everything**: **peptides/proteins** and **catecholamines** are **water-soluble** → stored in **granules**, released by **Ca²⁺-triggered exocytosis**, travel **free**, short **half-life** (minutes), bind **cell-surface receptors** → fast second messengers. **Steroids** and **thyroid hormones** are **lipid-soluble** → **not stored** (rate set by synthesis), carried **bound to proteins**, long half-life (hours–days), bind **intracellular receptors** → gene transcription (slower, sustained).',
    'Peptides are made as **preprohormone → prohormone → hormone**; cleavage in the granule releases fragments in equal amounts (**C-peptide** with insulin; **POMC** → ACTH, MSH, β-endorphin; proglucagon → glucagon in α cells, **GLP-1** in gut L cells). Exceptions to Ca²⁺-triggered release: **renin** (↑ by ↓ intracellular Ca²⁺) and **PTH** (↑ by ↓ plasma Ca²⁺).',
    '**Only free hormone is active** and drives feedback. Binding proteins (**TBG, CBG, SHBG**, albumin) form a reservoir and prolong half-life. **↑ binding protein** (estrogen, pregnancy, OCPs → ↑ TBG) → **total hormone ↑, free normal** after the gland compensates, so **measure free hormone**.',
    'Receptor families: **Gs** (↑ cAMP, PKA), **Gi** (↓ cAMP), **Gq** (PLC → IP₃/Ca²⁺ + DAG/PKC), **receptor tyrosine kinase** (insulin, IGF-1), **JAK-STAT cytokine receptors** (GH, prolactin), **guanylyl cyclase** (ANP, NO), **nuclear** (steroids, T3, vitamin D). Receptor **up-/down-regulation** changes sensitivity independent of hormone level. Endocrine disease = **deficiency, resistance or excess**.',
  ],
  sections: [
    {
      id: 'communication',
      title: 'Endocrine communication',
      nodes: [
        {
          type: 'list',
          items: [
            '**Local (intrinsic) control**: autocrine, paracrine, juxtacrine/gap junctions; optimizes one organ.',
            '**Systemic (extrinsic) control**: **nervous**, **endocrine** and **neuroendocrine** systems coordinate many organs toward a common goal (homeostasis).',
            '**Endocrine**: ductless glands (pituitary, thyroid, parathyroids, adrenals, pancreatic islets, gonads) secrete hormones **into the blood**; if the messenger isn’t carried by blood, it’s another "-crine", not endocrine.',
            '**Neuroendocrine**: neurons (mostly hypothalamic) receive synaptic input and translate action potentials into hormone release (e.g., ADH, oxytocin, releasing hormones).',
            '**Exocrine vs endocrine glands**: both start as epithelial invaginations; exocrine glands keep a **duct** to the surface; endocrine glands lose it and secrete across the basement membrane into capillaries.',
          ],
        },
        { type: 'slide', n: 7, caption: 'Endocrine communication: an endocrine cell secretes hormone into the blood; only distant cells with the matching receptor (target cells) respond.', identify: ['Endocrine cell', 'Blood vessel', 'Target cell with receptor', 'Nontarget cell'] },
        { type: 'slide', n: 8, caption: 'Neuroendocrine communication: neurons release hormones into the blood, linking the nervous and endocrine systems.', identify: ['Neuroendocrine neuron', 'Hormone in blood', 'Target cell'] },
        {
          type: 'table',
          title: 'Hormones from "non-classic" endocrine tissues',
          head: ['Organ', 'Hormone', 'Main action'],
          rows: [
            ['**Heart** (atrial myocytes)', '**ANP** (also ventricular BNP)', 'Natriuresis, vasodilation; responds to atrial stretch'],
            ['**GI tract**', '**Gastrin, secretin, CCK, GIP, GLP-1, ghrelin**', 'Digestion, motility, insulin release (incretins), appetite'],
            ['**Kidney**', '**EPO, calcitriol, renin**', 'RBC production, Ca²⁺/phosphate, RAAS'],
            ['**Adipose**', '**Leptin**, adiponectin', 'Satiety (leptin ↓ NPY); insulin sensitivity'],
            ['**Liver**', '**IGF-1**, angiotensinogen, hepcidin, thrombopoietin', 'Growth, RAAS substrate, iron, platelets'],
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'classes',
      title: 'Chemical classes of hormones',
      nodes: [
        {
          type: 'list',
          items: [
            'The body is water compartments separated by lipid membranes. **Water solubility** decides how a hormone travels in plasma; **lipid solubility** decides whether it crosses membranes.',
            '**Peptides/proteins**: from 3 amino acids (**TRH**) to multi-subunit glycoproteins (**FSH, LH, TSH, hCG** share an α subunit; β gives specificity).',
            '**Amines** (from **tyrosine**): one tyrosine → **catecholamines** (dopamine, norepinephrine, epinephrine; water-soluble); two tyrosines → **thyroid hormones** (T3, T4; lipid-soluble). From **tryptophan**: serotonin, melatonin.',
            '**Steroids** (from **cholesterol**): cortisol, aldosterone, sex steroids; also calcitriol (secosteroid).',
          ],
        },
        { type: 'slide', n: 14, caption: 'Hormone chemical classes: peptides/proteins (e.g., insulin) and catecholamines are water-soluble; thyroid hormones and steroids (e.g., cortisol) are lipid-soluble.', identify: ['Insulin (protein)', 'Epinephrine (catecholamine)', 'Thyroid hormone', 'Cortisol (steroid)'] },
        { type: 'slide', n: 15, caption: 'Chemical classification of hormones (Boron & Boulpaep Table 47-1): peptide/protein, amino-acid-derived and steroid hormones, sorted into water-soluble and lipid-soluble groups.', identify: ['Peptide hormones', 'Amino-acid derived', 'Steroid hormones'] },
        {
          type: 'table',
          title: 'Chemical class determines behavior',
          head: ['Property', 'Peptide / protein', 'Catecholamine', 'Steroid', 'Thyroid hormone'],
          rows: [
            ['Solubility', 'Water', 'Water', 'Lipid', 'Lipid'],
            ['Synthesis', 'Ribosomes → RER → Golgi (pre-pro → pro → hormone)', 'Enzymatic from tyrosine', 'Enzymatic from cholesterol (SER, mitochondria)', 'Iodination of thyroglobulin tyrosines'],
            ['Storage', '**Secretory granules**', '**Granules**', '**None** (made on demand)', 'Stored as thyroglobulin in colloid (exception)'],
            ['Release', 'Ca²⁺-triggered exocytosis', 'Ca²⁺-triggered exocytosis', 'Diffusion; rate = synthesis (rate-limiting enzyme)', 'Diffusion after proteolysis'],
            ['Plasma transport', 'Free (GH, IGF-1 partly bound)', 'Free (weakly albumin)', '**Bound** (CBG, SHBG, albumin)', '**Bound** (TBG > transthyretin > albumin)'],
            ['Half-life', 'Minutes', 'Seconds–minutes', 'Hours', '**T4 ~7 days**, T3 ~1 day'],
            ['Receptor', 'Cell surface', 'Cell surface', 'Intracellular', 'Nuclear'],
            ['Response', 'Fast, short (2nd messengers)', 'Very fast', 'Slow, sustained (transcription)', 'Slow, sustained'],
          ],
        },
      ],
    },
    {
      id: 'synthesis',
      title: 'Synthesis and secretion',
      nodes: [
        {
          type: 'list',
          items: [
            'Peptide hormones use the regular protein pathway: **preprohormone** (signal peptide) → **prohormone** (in ER/Golgi) → **hormone** (final cleavage after packaging into granules).',
            'Fragments cleaved in the granule are secreted with the hormone: **C-peptide** is released in **equimolar** amounts with insulin (a marker of endogenous insulin).',
            '**One prohormone, several hormones**: **POMC** → ACTH, α-MSH, β-endorphin, β-lipotropin (so high ACTH states cause **hyperpigmentation**). **Tissue-specific processing**: proglucagon → **glucagon** in islet α cells, **GLP-1/GLP-2** in gut L cells; somatostatin of different lengths from hypothalamus vs gut D cells.',
            '**Peptides and catecholamines** are stored in granules and released by **exocytosis when intracellular Ca²⁺ rises** (stimulated by other hormones or action potentials).',
            '**Exceptions**: **renin** is released when intracellular Ca²⁺ **falls**; **PTH** is released when **plasma** Ca²⁺ falls (Ca²⁺-sensing receptor signals inhibit secretion).',
            '**Lipophilic hormones** aren’t stored (except thyroid hormone in thyroglobulin): they diffuse out as made, so secretion is controlled by the **rate-limiting enzyme** (e.g., cholesterol side-chain cleavage, StAR transport for steroids).',
          ],
        },
        { type: 'slide', n: 20, caption: 'Peptide hormone synthesis (insulin): ribosomes on RER → Golgi → secretory granules; the prohormone is cleaved inside the granule, and C-peptide is secreted with insulin in equal amounts.', identify: ['RER', 'Golgi', 'Secretory granules', 'Proinsulin → insulin + C-peptide'] },
        { type: 'slide', n: 22, caption: 'Prohormone processing: POMC contains several hormone sequences (ACTH, MSH, β-endorphin); proglucagon is processed differently in pancreatic α cells vs intestinal cells (GLP-1).', identify: ['POMC', 'ACTH', 'MSH', 'β-Endorphin', 'Proglucagon → glucagon / GLP-1'] },
        { type: 'slide', n: 25, caption: 'Peptide hormones are packaged into secretory vesicles and released by exocytosis when intracellular Ca²⁺ rises (exceptions: renin, PTH).', identify: ['Synthesis', 'Packaging', 'Storage', 'Ca²⁺-triggered secretion'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'C-peptide in hypoglycemia workups',
          text: 'Low glucose with **high insulin and high C-peptide** → endogenous source: **insulinoma** or **sulfonylurea** use (check a sulfonylurea screen). **High insulin with low C-peptide** → **exogenous insulin** (factitious or malicious). Both low → non-insulin causes (IGF-2 tumors, adrenal insufficiency, liver failure).',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'transport',
      title: 'Transport, free hormone and elimination',
      nodes: [
        {
          type: 'list',
          items: [
            'Lipophilic hormones circulate mostly **protein-bound**: specific carriers (**thyroxine-binding globulin, corticosteroid-binding globulin, sex hormone-binding globulin**) and nonspecific (albumin, transthyretin/prealbumin).',
            'Bound hormone is a quickly accessible **reservoir** (constant binding/unbinding) and **isn’t filtered or degraded**, so binding raises half-life from minutes to days. Binding also spreads delivery evenly along a capillary bed.',
            '**Only free hormone** acts on targets and participates in **feedback**.',
            'Elimination: mainly **hepatic** metabolism (phase I and II, glucuronidation, sulfation) with **biliary** or **urinary** excretion; target cells also internalize and degrade hormone (receptor-mediated endocytosis of peptides). Urinary metabolites can be used to assess hormone output (e.g., 24-h urinary free cortisol, metanephrines).',
          ],
        },
        { type: 'slide', n: 29, caption: 'Lipophilic hormones circulate largely protein-bound (T4 shown: >99% bound); only the free fraction enters tissues, provides feedback and is metabolized.', identify: ['Protein-bound T4', 'Free T4', 'Tissue uptake', 'Feedback control'] },
        { type: 'slide', n: 30, caption: 'Role of plasma binding: free hydrophilic hormone is extracted early in a tissue bed, while bound lipophilic hormone dissociates progressively, delivering hormone along the whole capillary.', identify: ['Protein-bound hormone', 'Free hormone', 'Proximal vs distal tissue'] },
        { type: 'slide', n: 31, caption: 'Rising binding-protein levels (e.g., estrogen raising TBG) first lower free hormone; feedback increases secretion until free hormone normalizes, leaving total hormone elevated.', identify: ['Baseline', '↑ Binding protein', 'Transient ↓ free hormone', 'New equilibrium: ↑ total, normal free'] },
        { type: 'slide', n: 32, caption: 'Hormone binding proteins (CBG, SHBG, TBG, albumin) and factors that raise or lower them (Huether Table 18-2).', identify: ['CBG', 'SHBG', 'TBG', 'Albumin', 'Factors ↑ / ↓'] },
        {
          type: 'table',
          title: 'What changes TBG (high yield for thyroid tests)',
          head: ['↑ TBG (↑ total T4, normal free T4)', '↓ TBG (↓ total T4, normal free T4)'],
          rows: [
            ['**Pregnancy, OCPs, estrogen/HRT**, tamoxifen', '**Androgens**, anabolic steroids, glucocorticoids'],
            ['Acute hepatitis', '**Nephrotic syndrome** (protein loss), cirrhosis, protein malnutrition'],
            ['Inherited TBG excess, methadone, heroin', 'Inherited TBG deficiency, severe illness'],
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Not every lipophilic hormone is >99% bound',
          text: 'The slide states lipophilic hormones are > 99% bound. That holds for **T4 (~99.97%)** and **T3 (~99.7%)**, but **cortisol** is ~90–95% bound (5–10% free), **testosterone** ~98% bound, and **aldosterone** only ~50–70% bound (it has no high-affinity carrier), which is why aldosterone’s half-life is short (~20 minutes).',
          beyondLecture: true,
        },
        { type: 'slide', n: 34, caption: 'Hormone metabolic fate: degradation mainly in the liver (phase I and II reactions) with biliary or urinary excretion; target cells also internalize and degrade hormones. Protein binding greatly lengthens half-life.', identify: ['Liver metabolism', 'Biliary excretion', 'Urinary excretion', 'Target-cell degradation'] },
      ],
    },
    {
      id: 'receptors',
      title: 'Receptors and signaling',
      nodes: [
        {
          type: 'list',
          items: [
            '**Receptors define target cells**: hormones reach nearly every cell, but only cells expressing the receptor respond. The **number, subtype and affinity** of receptors set the response.',
            '**Up-regulation**: more receptors/higher affinity → ↑ sensitivity (e.g., **estrogen ↑ oxytocin receptors** in the uterus before labor). **Down-regulation**: chronic high ligand → fewer receptors → ↓ sensitivity (e.g., **continuous GnRH** agonists suppress the pituitary; chronic hyperinsulinemia).',
            '**Lipophilic (group I)** hormones: intracellular receptors → hormone response elements → transcription (slower, sustained). Some (e.g., estrogen) also act on membrane receptors (rapid non-genomic effects).',
            '**Hydrophilic (group II)** hormones: surface receptors → second messengers → fast, short-lived effects.',
            'The same hormone can use different receptor subtypes with different messengers: **ADH V1 (Gq, vasoconstriction) vs V2 (Gs, aquaporin-2 insertion)**; **α₁ (Gq) vs β (Gs)** adrenergic. Different hormones using the same messenger produce the same response in a given cell.',
          ],
        },
        { type: 'svg', title: 'Receptor families', svg: rxSvg },
        { type: 'slide', n: 37, caption: 'Changes in receptor number: up-regulation and down-regulation in response to ligand or other messengers; some receptors appear only after a stimulus.', identify: ['Normal receptor density', 'Up-regulation', 'Down-regulation'] },
        { type: 'slide', n: 38, caption: 'Receptor number and affinity shift the dose–response curve: down-regulation (as in insulin resistance) decreases sensitivity independent of hormone concentration.', identify: ['Normal sensitivity curve', 'Decreased sensitivity (shift right)', 'Hormone concentration'] },
        { type: 'slide', n: 40, caption: 'Hormone action: lipophilic (group I) hormones act on intracellular receptors and gene transcription; hydrophilic (group II) hormones act through cell-surface receptors and second messengers.', identify: ['Group I: intracellular receptor', 'Group II: cell-surface receptor', 'Second messengers', 'Gene transcription'] },
        { type: 'slide', n: 43, caption: 'G-protein-coupled receptor pathways: Gs stimulates and Gi inhibits adenylyl cyclase (cAMP → PKA); Gq activates phospholipase C (IP₃ → Ca²⁺; DAG → PKC).', identify: ['Gs → adenylyl cyclase ↑', 'Gi → adenylyl cyclase ↓', 'Gq → PLC', 'IP₃ and DAG'] },
        { type: 'slide', n: 44, caption: 'Mechanisms of hormone action by second messenger: Gs (cAMP), Gq (IP₃/Ca²⁺), intracellular receptors and other mechanisms (tyrosine kinase, cGMP).', identify: ['cAMP hormones', 'IP₃ hormones', 'Intracellular receptor hormones', 'Tyrosine kinase / cGMP'] },
        { type: 'slide', n: 45, caption: 'Hormones that act through the adenylyl cyclase–cAMP system (Gs) and the resulting PKA-mediated cell response.', identify: ['Gs-coupled receptor', 'Adenylyl cyclase', 'cAMP', 'Protein kinase A'] },
        { type: 'slide', n: 46, caption: 'Hormones that act through the phospholipase C system (Gq): IP₃ releases Ca²⁺ from ER stores and DAG activates protein kinase C.', identify: ['Gq-coupled receptor', 'Phospholipase C', 'IP₃ → Ca²⁺', 'DAG → PKC'] },
        { type: 'slide', n: 47, caption: 'Hormones acting through tyrosine kinase–associated receptors: leptin/GH/prolactin receptors activate JAK, which phosphorylates STATs (Signal Transducers and Activators of Transcription) that move to the nucleus.', identify: ['Receptor dimer', 'JAK', 'STAT phosphorylation', 'Nuclear transcription'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'GH and prolactin are not "catalytic" receptor tyrosine kinases',
          text: 'Slide 42 groups GH, IGF-1, insulin and prolactin together as catalytic (tyrosine kinase) receptors. **Insulin and IGF-1** receptors are true **receptor tyrosine kinases** (kinase domain built into the receptor). **GH and prolactin** (with EPO, leptin, cytokines) use **cytokine receptors with no intrinsic kinase**: they recruit the cytoplasmic **JAK2** kinase, which phosphorylates **STATs** (as slide 47 shows). Boards test this distinction.',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Insulin resistance is mostly post-receptor',
          text: 'The lecture uses insulin receptor down-regulation to explain type 2 diabetes. Hyperinsulinemia does reduce receptor number, but most insulin resistance is **post-receptor**: serine phosphorylation of **IRS-1** (by inflammatory kinases from ectopic fat, free fatty acids, TNF-α) blunts **PI3K/Akt** signaling and **GLUT4** translocation.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'disorders',
      title: 'Types of endocrine disorders',
      nodes: [
        {
          type: 'table',
          head: ['Type', 'Mechanism', 'Examples'],
          rows: [
            ['**Hormone deficiency**', 'Gland destruction; lack of trophic or releasing hormone; enzyme defect', '**Type 1 DM** (autoimmune β-cell loss), Addison disease, Hashimoto, hypopituitarism, CAH'],
            ['**Hormone resistance**', 'Target cells don’t respond (receptor or post-receptor defect)', '**Type 2 DM**, nephrogenic DI, androgen insensitivity, pseudohypoparathyroidism (Gsα), Laron dwarfism (GH receptor)'],
            ['**Hormone excess**', 'Tumors; stimulating antibodies; exogenous hormone', 'Pituitary adenomas, pheochromocytoma, **Graves (TSH-receptor-stimulating antibody)**, iatrogenic Cushing'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Reading feedback to localize disease (beyond lecture)',
          items: [
            '**Primary** (gland) failure: ↓ hormone, **↑ trophic hormone** (e.g., primary hypothyroidism: ↓ T4, ↑ TSH; Addison: ↓ cortisol, ↑ ACTH).',
            '**Secondary** (pituitary) / tertiary (hypothalamic) failure: ↓ hormone, **↓ or inappropriately normal trophic hormone**.',
            '**Primary excess**: ↑ hormone, **↓ trophic hormone** (adrenal adenoma: ↑ cortisol, ↓ ACTH).',
            'Use **suppression tests** for suspected excess (dexamethasone, oral glucose for GH) and **stimulation tests** for suspected deficiency (cosyntropin, insulin tolerance).',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'What is an absolute requirement for a signal to be called "endocrine"?',
      choices: [
        { text: 'Transport to the target via the blood', why: 'Correct.' },
        { text: 'Secretion by a classic gland', why: 'Non-classic organs also secrete hormones.' },
        { text: 'A steroid structure', why: 'No.' },
        { text: 'An intracellular receptor', why: 'No.' },
        { text: 'Release from a neuron', why: 'That is neuroendocrine.' },
      ],
      answer: 0,
      explanation: 'Otherwise it is paracrine, autocrine or juxtacrine.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which hormone is water-soluble?',
      choices: [
        { text: 'Epinephrine', why: 'Correct. Catecholamine.' },
        { text: 'Thyroxine', why: 'Lipophilic amine.' },
        { text: 'Cortisol', why: 'Steroid.' },
        { text: 'Aldosterone', why: 'Steroid.' },
        { text: 'Calcitriol', why: 'Secosteroid.' },
      ],
      answer: 0,
      explanation: 'One tyrosine → water-soluble; two (T3/T4) → lipid-soluble.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Secretion rate of steroid hormones is controlled mainly by:',
      choices: [
        { text: 'The rate of synthesis (rate-limiting enzyme)', why: 'Correct.' },
        { text: 'Ca²⁺-triggered exocytosis of stored granules', why: 'Peptides.' },
        { text: 'Proteolysis of a storage protein', why: 'Thyroid.' },
        { text: 'Renal reabsorption', why: 'No.' },
        { text: 'Neural release', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Steroids aren’t stored; they diffuse out.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'C-peptide is secreted with insulin because:',
      choices: [
        { text: 'Proinsulin is cleaved inside the secretory granule and both are released together', why: 'Correct.' },
        { text: 'C-peptide is made by α cells', why: 'No.' },
        { text: 'It is cleaved in the plasma', why: 'No.' },
        { text: 'It is the signal peptide', why: 'Removed in the ER.' },
        { text: 'It binds the insulin receptor', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Equimolar release; marker of endogenous insulin.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which hormone is released when intracellular Ca²⁺ decreases?',
      choices: [
        { text: 'Renin', why: 'Correct.' },
        { text: 'Insulin', why: 'Ca²⁺ ↑.' },
        { text: 'Epinephrine', why: 'Ca²⁺ ↑.' },
        { text: 'ACTH', why: 'Ca²⁺ ↑.' },
        { text: 'Growth hormone', why: 'Ca²⁺ ↑.' },
      ],
      answer: 0,
      explanation: 'PTH is the other exception (low plasma Ca²⁺).',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'POMC processing yields all of the following EXCEPT:',
      choices: [
        { text: 'Cortisol', why: 'Correct. A steroid made in the adrenal.' },
        { text: 'ACTH', why: 'POMC product.' },
        { text: 'α-MSH', why: 'POMC product.' },
        { text: 'β-Endorphin', why: 'POMC product.' },
        { text: 'β-Lipotropin', why: 'POMC product.' },
      ],
      answer: 0,
      explanation: 'High ACTH states → hyperpigmentation.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Only which fraction of a lipophilic hormone exerts biological effects and feedback?',
      choices: [
        { text: 'Free (unbound)', why: 'Correct.' },
        { text: 'TBG-bound', why: 'Reservoir.' },
        { text: 'Albumin-bound', why: 'Reservoir.' },
        { text: 'Total', why: 'Misleading when binding changes.' },
        { text: 'Conjugated', why: 'Excretion form.' },
      ],
      answer: 0,
      explanation: 'Measure free hormone when binding proteins change.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Protein binding of a hormone in plasma:',
      choices: [
        { text: 'Prolongs its half-life', why: 'Correct.' },
        { text: 'Increases renal filtration', why: 'Bound hormone isn’t filtered.' },
        { text: 'Increases receptor binding', why: 'Only free binds.' },
        { text: 'Shortens its action', why: 'No.' },
        { text: 'Applies mainly to peptides', why: 'Mainly lipophilic hormones.' },
      ],
      answer: 0,
      explanation: 'Minutes → days.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'ADH increases water reabsorption in the collecting duct through which receptor/messenger?',
      choices: [
        { text: 'V2 → Gs → cAMP', why: 'Correct.' },
        { text: 'V1 → Gq → IP₃', why: 'Vasoconstriction.' },
        { text: 'Nuclear receptor', why: 'No.' },
        { text: 'JAK-STAT', why: 'No.' },
        { text: 'Guanylyl cyclase', why: 'ANP.' },
      ],
      answer: 0,
      explanation: 'PKA → aquaporin-2 insertion.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Which hormone acts through the JAK-STAT pathway?',
      choices: [
        { text: 'Growth hormone', why: 'Correct.' },
        { text: 'Insulin', why: 'Intrinsic RTK.' },
        { text: 'TSH', why: 'Gs.' },
        { text: 'Cortisol', why: 'Nuclear.' },
        { text: 'ANP', why: 'cGMP.' },
      ],
      answer: 0,
      explanation: 'Also prolactin, EPO, leptin, cytokines.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which hormone uses the Gq–phospholipase C pathway?',
      choices: [
        { text: 'GnRH', why: 'Correct.' },
        { text: 'ACTH', why: 'Gs.' },
        { text: 'Glucagon', why: 'Gs.' },
        { text: 'PTH', why: 'Gs (mainly).' },
        { text: 'Calcitonin', why: 'Gs.' },
      ],
      answer: 0,
      explanation: 'GOAT HAG: GnRH, Oxytocin, ADH-V1, TRH, Histamine H1, Ang II, Gastrin.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Estrogen increasing oxytocin receptors on uterine smooth muscle before labor is an example of:',
      choices: [
        { text: 'Up-regulation', why: 'Correct.' },
        { text: 'Down-regulation', why: 'Opposite.' },
        { text: 'Desensitization', why: 'No.' },
        { text: 'Hormone resistance', why: 'No.' },
        { text: 'Negative feedback', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Receptor number ↑ → sensitivity ↑.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A 28-year-old woman on combined oral contraceptives has total T4 15.5 µg/dL (high) but free T4 and TSH are normal. She feels well. Explanation?',
      choices: [
        { text: 'Estrogen increased TBG; total T4 rose but free T4 stayed normal', why: 'Correct.' },
        { text: 'Graves disease', why: 'TSH would be suppressed.' },
        { text: 'Hashimoto thyroiditis', why: 'No.' },
        { text: 'TSH-secreting adenoma', why: 'Free T4 would be high.' },
        { text: 'Lab error requiring thyroidectomy', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Measure free hormone when binding proteins change.',
      omm: false,
    },
    {
      id: 'c2',
      stem: 'A 34-year-old nurse has recurrent hypoglycemia (glucose 38). During an episode: insulin very high, C-peptide undetectable, sulfonylurea screen negative. Cause?',
      choices: [
        { text: 'Exogenous insulin administration', why: 'Correct.' },
        { text: 'Insulinoma', why: 'C-peptide would be high.' },
        { text: 'Sulfonylurea use', why: 'C-peptide high; screen negative.' },
        { text: 'Adrenal insufficiency', why: 'Insulin would be low.' },
        { text: 'Glycogen storage disease', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Pharmaceutical insulin lacks C-peptide.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem: 'A 45-year-old with Addison disease has darkening of the skin creases and buccal mucosa. Mechanism?',
      choices: [
        { text: 'Loss of cortisol feedback → ↑ POMC → ↑ ACTH and MSH', why: 'Correct.' },
        { text: 'Excess cortisol stimulating melanocytes', why: 'Cortisol is low.' },
        { text: 'Aldosterone deficiency', why: 'Causes hyperkalemia, not pigment.' },
        { text: 'Increased TSH', why: 'No.' },
        { text: 'Iron overload', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Secondary adrenal insufficiency (low ACTH) lacks hyperpigmentation.',
      omm: false,
    },
    {
      id: 'c4',
      stem: 'A 10-year-old with short stature has high GH but low IGF-1, unresponsive to GH injections. Which defect fits?',
      choices: [
        { text: 'GH receptor defect (Laron syndrome), a hormone resistance disorder', why: 'Correct.' },
        { text: 'GH deficiency', why: 'GH would be low.' },
        { text: 'Hypothyroidism', why: 'Possible cause of short stature but not this pattern.' },
        { text: 'Pituitary adenoma', why: 'IGF-1 would be high.' },
        { text: 'Constitutional delay', why: 'Normal GH axis.' },
      ],
      answer: 0,
      explanation: 'Treat with recombinant IGF-1 (mecasermin).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem: 'A 66-year-old man with metastatic prostate cancer starts leuprolide, a long-acting GnRH agonist given continuously. Testosterone surges briefly, then falls to castrate levels. Why?',
      choices: [
        { text: 'Continuous GnRH receptor stimulation down-regulates/desensitizes pituitary gonadotrophs', why: 'Correct.' },
        { text: 'Leuprolide blocks androgen receptors', why: 'That’s flutamide.' },
        { text: 'Leuprolide inhibits 5α-reductase', why: 'Finasteride.' },
        { text: 'It destroys Leydig cells', why: 'No.' },
        { text: 'It increases SHBG', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Pulsatile GnRH stimulates; continuous suppresses. Add an antiandrogen for the initial flare.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem: 'A 52-year-old with nephrotic syndrome (albumin 1.9 g/dL) has low total T4 and normal TSH and free T4. Best interpretation?',
      choices: [
        { text: 'Loss of TBG in urine lowered total T4; the patient is euthyroid', why: 'Correct.' },
        { text: 'Primary hypothyroidism', why: 'TSH would be high.' },
        { text: 'Central hypothyroidism', why: 'Free T4 would be low.' },
        { text: 'Hyperthyroidism', why: 'No.' },
        { text: 'Thyroid hormone resistance', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Treat the patient, not the total level.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem: 'A child with short stature, round face, short 4th metacarpals and hypocalcemia has high PTH. Infused PTH fails to raise urinary cAMP. Defect?',
      choices: [
        { text: 'Gsα mutation causing PTH resistance (pseudohypoparathyroidism type 1a)', why: 'Correct.' },
        { text: 'PTH deficiency', why: 'PTH is high.' },
        { text: 'Vitamin D receptor defect', why: 'Different pattern.' },
        { text: 'Calcium-sensing receptor gain of function', why: 'Low PTH.' },
        { text: 'Primary hyperparathyroidism', why: 'Hypercalcemia.' },
      ],
      answer: 0,
      explanation: 'Albright hereditary osteodystrophy; maternally imprinted GNAS.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem: 'A 40-year-old with chronic stress, insomnia and upper thoracic and suboccipital tissue texture changes asks how OMT relates to his stress hormones. Which explanation is most accurate?',
      choices: [
        { text: 'OMT may modestly reduce sympathetic tone (rib raising, suboccipital release), but it doesn’t replace evaluating cortisol or treating disease', why: 'Correct.' },
        { text: 'OMT directly lowers serum cortisol to zero', why: 'No.' },
        { text: 'OMT is contraindicated in endocrine disorders', why: 'No.' },
        { text: 'HVLA to the sella turcica', why: 'Not a technique.' },
        { text: 'Lymphatic pump increases ACTH release', why: 'Unsupported.' },
      ],
      answer: 0,
      explanation: 'Balance autonomic tone; keep claims modest and evidence-based.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
