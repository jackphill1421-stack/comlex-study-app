// Source: FMM4/Biochemistry_export (1).zip › DSR_Micronutrients_3_(Wednesday 11-4 8am).pptx — Robert Bateman (41 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const vkSvg = `<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The vitamin K cycle. Vitamin K quinone (K1 phylloquinone from green plants, K2 menaquinones from gut bacteria) is reduced by vitamin K epoxide reductase (VKOR) to the hydroquinone KH2. KH2 is the cofactor for gamma-glutamyl carboxylase in the endoplasmic reticulum, which adds CO2 to glutamate residues to make gamma-carboxyglutamate (Gla), using O2 and converting KH2 to vitamin K 2,3-epoxide. VKOR reduces the epoxide back to the quinone. Warfarin inhibits VKOR (VKORC1) at both reduction steps, so the cycle stops and under-carboxylated proteins are released. Gla residues bind calcium, which lets the proteins bind phospholipid membranes. Gla proteins: clotting factors II, VII, IX and X, anticoagulant proteins C and S, and bone and vascular proteins osteocalcin and matrix Gla protein. Factor VII and protein C have the shortest half-lives, so the prothrombin time (INR) rises first and transient hypercoagulability can occur when warfarin is started.">
<style>.vk-t{fill:var(--ink);font-size:13px;font-weight:700}.vk-h{fill:var(--ink);font-size:11px;font-weight:700}.vk-v{fill:var(--ink);font-size:10.5px}.vk-s{fill:var(--muted);font-size:10px}.vk-x{fill:var(--c1);font-size:10.5px;font-weight:700}</style>
<defs><marker id="vk-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker></defs>
<text class="vk-t" x="340" y="18" text-anchor="middle">The vitamin K cycle and γ-carboxylation</text>
<rect x="40" y="50" width="170" height="26" rx="6" fill="var(--fill3)" stroke="var(--line)"/>
<text class="vk-h" x="125.0" y="67.0" text-anchor="middle">Vitamin K (quinone)</text>
<rect x="260" y="150" width="170" height="26" rx="6" fill="var(--fill2)" stroke="var(--line)"/>
<text class="vk-h" x="345.0" y="167.0" text-anchor="middle">KH₂ (hydroquinone)</text>
<rect x="40" y="250" width="170" height="26" rx="6" fill="var(--fill1)" stroke="var(--line)"/>
<text class="vk-h" x="125.0" y="267.0" text-anchor="middle">Vitamin K epoxide</text>
<line x1="170" y1="78" x2="290" y2="148" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#vk-ar)"/>
<text class="vk-v" x="240" y="104" text-anchor="start">VKOR</text>
<text class="vk-x" x="240" y="117" text-anchor="start">✕ warfarin</text>
<line x1="290" y1="178" x2="170" y2="248" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#vk-ar)"/>
<text class="vk-v" x="244" y="230" text-anchor="start">γ-glutamyl</text>
<text class="vk-v" x="244" y="243" text-anchor="start">carboxylase</text>
<line x1="110" y1="248" x2="110" y2="80" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#vk-ar)"/>
<text class="vk-v" x="118" y="160" text-anchor="start">VKOR</text>
<text class="vk-x" x="118" y="173" text-anchor="start">✕ warfarin</text>
<text class="vk-s" x="20" y="34" text-anchor="start">K1 phylloquinone: leafy greens · K2 menaquinones: gut bacteria</text>
<rect x="450" y="140" width="210" height="46" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="vk-h" x="555" y="158" text-anchor="middle">Glu + CO₂ + O₂ → Gla</text>
<text class="vk-s" x="555" y="175" text-anchor="middle">γ-carboxyglutamate binds Ca²⁺</text>
<line x1="432" y1="163" x2="448" y2="163" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#vk-ar)"/>
<rect x="450" y="200" width="210" height="112" rx="8" fill="var(--fill4)" stroke="var(--line)"/>
<text class="vk-h" x="462" y="218" text-anchor="start">Gla proteins</text>
<text class="vk-v" x="462" y="236" text-anchor="start">Procoagulant: II, VII, IX, X</text>
<text class="vk-v" x="462" y="252" text-anchor="start">Anticoagulant: protein C, S</text>
<text class="vk-v" x="462" y="268" text-anchor="start">Bone/vessel: osteocalcin, MGP</text>
<text class="vk-s" x="462" y="286" text-anchor="start">Shortest t½: VII and protein C</text>
<text class="vk-s" x="462" y="300" text-anchor="start">→ PT/INR rises first; early clot risk</text>
<rect x="450" y="50" width="210" height="76" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<text class="vk-h" x="462" y="68" text-anchor="start">Deficiency → ↑ PT/INR (then aPTT)</text>
<text class="vk-s" x="462" y="84" text-anchor="start">Newborns: sterile gut, poor placental</text>
<text class="vk-s" x="462" y="97" text-anchor="start">transfer, low breast-milk K → 1 mg IM</text>
<text class="vk-s" x="462" y="110" text-anchor="start">Adults: antibiotics, fat malabsorption,</text>
<text class="vk-s" x="462" y="123" text-anchor="start">cholestasis, cholestyramine, orlistat</text>
</svg>`

export default {
  summary: [
    'Fat-soluble vitamins (**A, D, E, K**) need **bile salts and micelles** to be absorbed, travel in **chylomicrons**, and are **stored** (liver, fat). So **fat malabsorption** (cholestasis, pancreatic insufficiency, **cystic fibrosis**, celiac, orlistat, bariatric surgery) causes deficiency, and excess can be **toxic** (A and D especially).',
    '**Vitamin A**: β-carotene → retinol → **retinal** (rhodopsin, vision) and **retinoic acid** (nuclear RAR/RXR hormone: epithelial differentiation, immunity, development). Deficiency: **night blindness → Bitot spots → xerophthalmia → keratomalacia**, follicular hyperkeratosis, infections (**measles**: give vitamin A). Excess: **teratogenic**, **pseudotumor cerebri**, hepatotoxicity, bone loss. **ATRA treats APL t(15;17)**.',
    '**Vitamin D**: skin (UVB on 7-dehydrocholesterol) or diet (D2/D3) → **liver 25-hydroxylase → 25(OH)D** (storage form; **what you measure**) → **kidney 1α-hydroxylase (CYP27B1, ↑ by PTH, ↓ by phosphate/FGF23) → 1,25(OH)₂D (calcitriol)** → ↑ gut Ca²⁺ and phosphate absorption. Deficiency: **rickets** (children) / **osteomalacia** (adults). Sunlight can’t cause toxicity.',
    '**Vitamin E** (α-tocopherol) is the main **lipid-phase chain-breaking antioxidant** (regenerated by vitamin C). Deficiency (fat malabsorption, **α-TTP mutation = AVED**) → **spinocerebellar ataxia, dorsal column loss, peripheral neuropathy, retinopathy** and **hemolytic anemia**. It mimics **Friedreich ataxia** and B12 deficiency. Excess interferes with vitamin K → bleeding.',
    '**Vitamin K** hydroquinone is the cofactor for **γ-glutamyl carboxylase** (Glu → **Gla**) on **factors II, VII, IX, X, proteins C and S**, osteocalcin and MGP. **Warfarin blocks VKORC1** (epoxide reductase). Deficiency → **↑ PT/INR**. Newborns get **1 mg IM** at birth to prevent **vitamin K deficiency bleeding**.',
  ],
  sections: [
    {
      id: 'overview',
      title: 'Fat-soluble vitamins overview',
      nodes: [
        { type: 'slide', n: 2, caption: 'Fat-soluble vitamin summary: RDA/AI and UL, dietary sources, and the main deficiency and excess syndromes for vitamins A, K, D and E (vitamin D RDA 600 IU; the Linus Pauling Institute suggests 2,000 IU from supplements for adults).', identify: ['Vitamin A', 'Vitamin K', 'Vitamin D', 'Vitamin E', 'RDA vs UL'] },
        {
          type: 'table',
          title: 'Fat-soluble vitamins at a glance',
          head: ['Vitamin', 'Active form / role', 'Deficiency', 'Excess'],
          rows: [
            ['**A** (retinol)', 'Retinal (rhodopsin); retinoic acid (RAR/RXR transcription)', 'Night blindness, xerophthalmia, Bitot spots, keratomalacia, follicular hyperkeratosis, infections', '**Teratogen**, pseudotumor cerebri, hepatotoxicity, alopecia, dry skin, bone loss'],
            ['**D** (calciferol)', 'Calcitriol (VDR): ↑ gut Ca²⁺/PO₄³⁻ absorption, bone mineralization', '**Rickets / osteomalacia**, secondary hyperparathyroidism', 'Hypercalcemia, hypercalciuria, stones, nephrocalcinosis (also granulomas making calcitriol)'],
            ['**E** (α-tocopherol)', 'Lipid antioxidant in membranes and LDL', '**Hemolytic anemia**, ataxia, dorsal column loss, neuropathy, retinopathy', 'Antagonizes vitamin K → bleeding (esp. on warfarin)'],
            ['**K** (phylloquinone, menaquinones)', 'Cofactor for γ-carboxylation (Gla)', '**Bleeding**, ↑ PT/INR; newborn VKDB', 'Rare (K3 menadione: hemolysis/kernicterus in infants)'],
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'vit-a',
      title: 'Vitamin A',
      nodes: [
        {
          type: 'list',
          items: [
            '**β-Carotene** (provitamin A) is cleaved in the gut to **retinal**, which is reduced to **retinol**. Retinol is esterified, packaged in chylomicrons and stored as **retinyl esters in hepatic stellate (Ito) cells**.',
            'Release from the liver: **retinol + retinol-binding protein (RBP) + transthyretin**. (Low RBP in protein malnutrition worsens vitamin A status.)',
            'Forms: **retinol** (transport, storage), **retinal** (11-cis-retinal + opsin = **rhodopsin**), **retinoic acid** (hormone: binds **RAR/RXR** nuclear receptors; *cannot* be converted back to retinal, so it can’t support vision).',
            'RDA **700–900 µg RAE**; **UL 3,000 µg RAE** (preformed retinol). **1 IU retinol = 0.3 µg RAE**. Sources: **liver, fish oils** (retinyl esters); **orange and green vegetables** (β-carotene).',
            '**Carotenoids can’t cause hypervitaminosis A** (conversion is regulated); excess only causes **carotenemia** (yellow-orange skin, white sclerae).',
            'A child eating **less than a bottle of children’s vitamins with retinol** can develop life-threatening toxicity.',
          ],
        },
        { type: 'slide', n: 5, caption: 'Vitamin A absorption and action: carotenoids and retinyl esters absorbed in the intestine, carried in chylomicrons, stored in liver, and released as retinol–RBP bound to transthyretin for delivery to target tissues (Lippincott Fig 28.19).', identify: ['Intestinal absorption', 'Chylomicrons', 'Hepatic storage', 'Retinol–RBP–transthyretin', 'Target cell'] },
        { type: 'slide', n: 6, caption: 'Retinoids: β-carotene → retinal ⇄ retinol; retinal → retinoic acid (irreversible, "slow"); all-trans retinoic acid (ATRA) is used in acute promyelocytic leukemia caused by the RARα translocation.', identify: ['β-Carotene', 'Retinol', 'Retinal', 'Retinoic acid / ATRA'] },
        { type: 'slide', n: 7, caption: 'Actions of retinoids: vision (retinal), growth, reproduction, epithelial maintenance and immune development (retinoic acid); retinoids as drugs have major side effects (Lippincott Fig 28.21).', identify: ['Retinol', 'Retinal → vision', 'Retinoic acid → gene expression', 'Therapeutic retinoids'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Vitamin A deficiency',
          items: [
            'Eye sequence: **night blindness** (impaired dark adaptation, the earliest symptom) → **conjunctival xerosis** → **Bitot spots** (foamy keratin plaques) → **corneal xerosis/ulceration** → **keratomalacia** → blindness.',
            'Skin: **follicular hyperkeratosis** ("toad skin", goose-flesh papules confused with acne).',
            '**Squamous metaplasia** of respiratory and urinary epithelium → ↑ **infections**.',
            'World’s leading cause of **preventable childhood blindness** (~250,000–500,000 children/year). High-dose vitamin A **cuts child mortality ~23% overall and up to 50% in measles**. WHO recommends **vitamin A for all children with measles**.',
            'Causes in developed countries: **fat malabsorption** (CF, cholestasis, bariatric surgery), restricted diets.',
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Hypervitaminosis A and retinoid drugs',
          items: [
            '**Acute** (e.g., polar bear or seal liver, child overdose): nausea, vomiting, headache, **↑ intracranial pressure**, skin desquamation.',
            '**Chronic** (usually > 10× RDA): **pseudotumor cerebri** (headache, papilledema), **alopecia**, dry skin, **hepatotoxicity**, **bone pain, hypercalcemia, ↓ bone density**.',
            '**Teratogenic** (craniofacial, CNS, cardiac, thymic defects): **isotretinoin** requires **two negative pregnancy tests + two forms of contraception (iPLEDGE)**; avoid high-dose retinol in pregnancy. **Acitretin** persists for years.',
            '**ATRA** induces differentiation of promyelocytes in **APL t(15;17) PML-RARα**; watch for **differentiation syndrome**.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'vit-d',
      title: 'Vitamin D',
      nodes: [
        {
          type: 'list',
          items: [
            '**D3 (cholecalciferol)** is made in skin when **UVB** converts **7-dehydrocholesterol** (from cholesterol); also from **fatty fish and fish-liver oils**. **D2 (ergocalciferol)** comes from plants/fungi. Both are used in fortified foods and supplements.',
            '**Liver 25-hydroxylase (CYP2R1)** → **25(OH)D (calcidiol)**: main circulating and storage form, **half-life ~15 days**; it is **what you measure** to assess status.',
            '**Kidney 1α-hydroxylase (CYP27B1)** → **1,25(OH)₂D (calcitriol)**, the active hormone. **Stimulated by PTH**, low phosphate and low Ca²⁺; **inhibited by FGF23**, high phosphate and calcitriol itself. **24-hydroxylase (CYP24A1)** inactivates both.',
            'RDA **600 IU** (800 IU over age 70); **UL 4,000 IU**. Breastfed infants need **400 IU/day** (breast milk is low in vitamin D).',
            '**Calcitriol actions**: ↑ intestinal **Ca²⁺ and phosphate absorption** (main effect), ↑ renal Ca²⁺ reabsorption, bone resorption and mineralization (via osteoblast RANKL), **suppresses PTH** synthesis.',
            '**Sunlight can’t cause vitamin D toxicity**: extra UVB converts previtamin D3 to inactive lumisterol and tachysterol.',
          ],
        },
        { type: 'slide', n: 21, caption: 'Vitamin D processing: 7-dehydrocholesterol → cholecalciferol (skin, UVB) → 25(OH)D3 (liver; the form measured in blood, half-life ~15 days) → 1,25(OH)₂D3 calcitriol (kidney 1α-hydroxylase; most active form).', identify: ['Skin: 7-dehydrocholesterol', 'Liver: 25-hydroxylation', 'Kidney: 1α-hydroxylase', 'Calcitriol'] },
        { type: 'slide', n: 27, caption: 'Normal vitamin D metabolism: UV-irradiated 7-dehydrocholesterol in skin and dietary vitamin D → liver 25-hydroxylase → kidney 1α-hydroxylase → increased intestinal Ca²⁺/phosphate absorption and bone mineralization; you can’t overdose on vitamin D from sunlight.', identify: ['Skin synthesis', '25-hydroxylase (liver)', '1α-hydroxylase (kidney)', 'Intestinal Ca²⁺ and P absorption', 'Bone mineralization'] },
        { type: 'slide', n: 28, caption: 'Vitamin D deficiency: ↓ calcitriol → ↓ Ca²⁺ and phosphate absorption → ↓ serum Ca × P product → poor bone mineralization; low Ca²⁺ triggers PTH, which mobilizes bone mineral and increases phosphate loss.', identify: ['↓ 1,25(OH)₂D', '↓ Ca × P product', 'Poor mineralization', '↑ PTH'] },
        { type: 'slide', n: 29, caption: 'Metabolism and actions of vitamin D with PTH (raises Ca²⁺) and calcitonin (lowers Ca²⁺) on intestine, bone and kidney (Lippincott Fig 28.23).', identify: ['Parathyroid hormone', 'Calcitonin', 'Intestine', 'Bone', 'Kidney'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why deficiency softens bone (osteoid without mineral)',
          text: 'Mineralization needs an adequate **Ca²⁺ × phosphate product** at the osteoid surface. Without calcitriol, gut absorption of both falls. Low Ca²⁺ drives **secondary hyperparathyroidism**, which restores Ca²⁺ by resorbing bone but makes the kidney **dump phosphate**, so the product stays low. Osteoblasts keep laying down **unmineralized osteoid**. In children, the **growth plates** fail to calcify (rickets); in adults, bone is soft and painful (osteomalacia). Labs: **↓ or normal Ca²⁺, ↓ phosphate, ↑ PTH, ↑ alkaline phosphatase, ↓ 25(OH)D**.',
          beyondLecture: true,
        },
        { type: 'slide', n: 24, caption: 'Rickets from vitamin D or calcium deficiency: frontal bossing, rachitic rosary, Harrison groove, pigeon chest, enlarged wrists, bowed legs (genu varum).', identify: ['Frontal bossing', 'Rachitic rosary', 'Widened wrists', 'Bowed legs'] },
        { type: 'slide', n: 25, caption: 'Radiograph of a two-year-old with rickets: bowed femurs (genu varum) and decreased bone opacity from poor mineralization.', identify: ['Genu varum', 'Decreased bone density', 'Metaphyseal changes'] },
        {
          type: 'list',
          title: 'Risk factors for deficiency (lecture)',
          items: [
            'Cloudy climates or high latitude; **excessive clothing/covering**; **darker skin** (beyond lecture: melanin filters UVB).',
            '**Exclusive prolonged breastfeeding** without supplements; no milk or unsupplemented milk.',
            '**Older adults**: less skin synthesis, poor diet, malabsorption, less sun. Also obesity (sequestration in fat), **CKD** (↓ 1α-hydroxylase), **liver disease**, **anticonvulsants** (phenytoin, phenobarbital induce catabolism), fat malabsorption.',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Lecture number: "blood levels of 50 ng/mL are sufficient for most"',
          text: 'That figure is higher than the usual thresholds. The **IOM/National Academies** consider **25(OH)D ≥ 20 ng/mL (50 nmol/L)** sufficient for bone health in most people; the Endocrine Society used **≥ 30 ng/mL** for at-risk patients. The two numbers likely got mixed: **50 nmol/L ≈ 20 ng/mL**. Levels **> 50 ng/mL** have no proven extra benefit, and toxicity is usually seen above ~150 ng/mL. Likewise "increased requirements in autoimmune disorders" reflects associations, not proven need.',
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Vitamin D–resistant rickets',
          head: ['Type', 'Defect', 'Calcitriol level', 'Treatment'],
          rows: [
            ['**Type I (pseudovitamin D deficiency, VDDR1A)**', '**1α-hydroxylase (CYP27B1)** mutation', '**Low**', '**Calcitriol** (physiologic doses)'],
            ['**Type II (hereditary vitamin D–resistant, VDDR2)**', '**Vitamin D receptor** mutation', '**Very high** but ineffective', 'High-dose calcium (± IV Ca²⁺/phosphate); often **alopecia**'],
            ['**X-linked hypophosphatemic rickets** (beyond lecture)', '**PHEX** → ↑ **FGF23** → renal phosphate wasting', 'Low/inappropriately normal', 'Phosphate + calcitriol, **burosumab** (anti-FGF23)'],
          ],
        },
        {
          type: 'list',
          title: 'Therapeutic uses of vitamin D (lecture)',
          items: [
            'Prevention and cure of **nutritional rickets**.',
            'Metabolic rickets/osteomalacia, especially in **CKD** (give **calcitriol or analogs** because the kidney can’t make it).',
            'With calcium in **hypoparathyroidism**.',
            'Osteoporosis prevention/treatment (benefit for fractures questioned unless deficient).',
          ],
        },
      ],
    },
    {
      id: 'vit-e',
      title: 'Vitamin E',
      nodes: [
        {
          type: 'list',
          items: [
            'Eight isomers (tocopherols and tocotrienols); the active form retained by the liver is **RRR-α-tocopherol**, selected by **α-tocopherol transfer protein (α-TTP)** for packaging into VLDL.',
            'RDA **15 mg**; **UL 1,000 mg** (bleeding). Sources: **vegetable oils**, nuts, seeds, leafy greens.',
            'Role: **chain-breaking antioxidant** in membranes and lipoproteins (especially **LDL**). It donates an H to a **lipid peroxyl radical**, becoming a stable tocopheroxyl radical that **vitamin C** regenerates.',
            'Stored in liver, muscle and adipose tissue.',
          ],
        },
        { type: 'slide', n: 34, caption: 'Antioxidant action of vitamin E: α-tocopherol donates a hydrogen to a lipid peroxyl radical (LOO•), forming LOOH and the tocopheroxyl radical, which is regenerated by vitamin C (Marks Fig 24.16).', identify: ['α-Tocopherol', 'Lipid peroxyl radical', 'Tocopheroxyl radical', 'Regeneration by vitamin C'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Vitamin E deficiency',
          items: [
            'Causes: **fat malabsorption** (CF, cholestasis, abetalipoproteinemia), **AVED** (*TTPA* mutation, ataxia with vitamin E deficiency), premature infants.',
            'Neuro: **spinocerebellar ataxia**, **dorsal column** loss (↓ vibration/proprioception), **areflexia**, peripheral neuropathy, **ophthalmoplegia (upward gaze)**, **retinopathy**, muscle weakness.',
            'Blood: **hemolytic anemia** (oxidative RBC membrane damage, **acanthocytes**), especially in premature infants.',
            'Lookalikes: **Friedreich ataxia** (same cord/cerebellar pattern) and **B12 deficiency** (dorsal columns, but B12 deficiency gives **megaloblastic** anemia, vitamin E deficiency gives **hemolytic** anemia).',
            'AVED is treatable with **high-dose vitamin E**. Always check vitamin E in a young person with Friedreich-like ataxia.',
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Vitamin E and premature infants',
          text: 'The lecture notes vitamin E lessens oxygen-induced eye damage in preterm infants. Pharmacologic vitamin E did modestly reduce severe **retinopathy of prematurity** in trials, but high doses increased **sepsis and necrotizing enterocolitis**, so it is **not routinely recommended**. Preterm formulas simply provide adequate vitamin E. ROP is prevented mainly by **careful O₂ targeting** and screening.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'vit-k',
      title: 'Vitamin K',
      nodes: [
        {
          type: 'list',
          items: [
            '**K1 (phylloquinone)** from **green plants**; **K2 (menaquinones)** from **gut bacteria** and fermented foods. AI **90–120 µg**; no UL.',
            'Small stores that are **rapidly depleted** (days).',
            'Cofactor (as **hydroquinone KH₂**) for **γ-glutamyl carboxylase (GGCX)**, which turns Glu → **γ-carboxyglutamate (Gla)**. The second carboxyl lets the protein **bind Ca²⁺** and anchor to **phospholipid membranes** at the injury site.',
            'Gla proteins: **factors II, VII, IX, X**, **proteins C and S** (and Z), **osteocalcin** (bone, a hormone from osteoblasts) and **matrix Gla protein** (prevents vascular/soft-tissue calcification).',
          ],
        },
        { type: 'svg', title: 'Vitamin K cycle and warfarin', svg: vkSvg },
        { type: 'slide', n: 37, caption: 'Vitamin K1 (phylloquinone, from green plants) and K2 (menaquinones, from gut flora); both share the naphthoquinone ring with different side chains.', identify: ['Naphthoquinone ring', 'K1 phylloquinone', 'K2 menaquinone'] },
        { type: 'slide', n: 38, caption: 'Vitamin K–dependent carboxylation: reduced vitamin K (KH₂) drives γ-carboxylation of glutamate residues and becomes vitamin K epoxide; vitamin K epoxide reductase (site of warfarin action) regenerates it.', identify: ['Glutamate residue', 'γ-Carboxyglutamate', 'Vitamin K epoxide', 'Epoxide reductase (warfarin)'] },
        {
          type: 'list',
          title: 'Causes of deficiency (lecture)',
          items: [
            '**Biliary tract disease** interfering with fat absorption and enterohepatic circulation.',
            '**Broad-spectrum antibiotics** (kill K2-producing gut bacteria; cephalosporins with N-methylthiotetrazole side chains also inhibit VKOR), **cholestyramine**, orlistat.',
            'Poor nutrition in acutely ill, malabsorbing or chronically ill patients.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Newborns and vitamin K',
          items: [
            'Newborns have **low stores** (poor placental transfer), a **sterile gut** and **low vitamin K in breast milk**, so they’re at risk up to **6 months**.',
            '**1 mg IM vitamin K at birth** (AAP since 1961) prevents **vitamin K deficiency bleeding (VKDB)**: early (first 24 h; maternal anticonvulsants, warfarin), classic (days 2–7; GI, umbilical, circumcision bleeding) and **late (2–12 weeks; intracranial hemorrhage, often in exclusively breastfed infants)**.',
            'Parental refusal is the main modern risk factor for late VKDB.',
            'Labs: **↑ PT** (then aPTT), normal platelets and fibrinogen.',
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Lecture number: VKDB in "3% of live births"',
          text: 'That overstates it. Without prophylaxis, **classic VKDB** affects roughly **0.25–1.7%** of newborns, and **late VKDB** about **4–10 per 100,000** births (much of it intracranial). With IM vitamin K, late VKDB is near zero. The message (give the shot) is right; the number is not.',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Warfarin pearls',
          items: [
            'Inhibits **VKORC1**; effect is delayed because existing factors must clear. **Factor VII** (t½ ~6 h) falls first → **PT/INR** rises first; **prothrombin** (t½ ~60 h) last.',
            '**Protein C** also has a short half-life → transient **hypercoagulability** → **warfarin skin necrosis** (especially with protein C deficiency); bridge with heparin.',
            '**Dietary vitamin K**: keep green-vegetable intake **consistent**, not absent.',
            'Reversal: **vitamin K** (slow, hours) ± **4-factor PCC** (fast) for serious bleeding; FFP if PCC unavailable.',
            '**Teratogen** (warfarin embryopathy: nasal hypoplasia, stippled epiphyses). Genetic variants in **CYP2C9** and **VKORC1** change dosing.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Retinol is released from the liver bound to:',
      choices: [
        { text: 'Retinol-binding protein complexed with transthyretin', why: 'Correct.' },
        { text: 'Albumin alone', why: 'No.' },
        { text: 'Chylomicrons', why: 'Those carry absorbed retinyl esters to the liver.' },
        { text: 'Transcobalamin', why: 'B12.' },
        { text: 'Ceruloplasmin', why: 'Copper.' },
      ],
      answer: 0,
      explanation: 'RBP synthesis falls in protein malnutrition.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'The earliest symptom of vitamin A deficiency is usually:',
      choices: [
        { text: 'Keratomalacia', why: 'Late.' },
        { text: 'Night blindness', why: 'Correct.' },
        { text: 'Hemolytic anemia', why: 'Vitamin E.' },
        { text: 'Bleeding gums', why: 'Vitamin C.' },
        { text: 'Bowed legs', why: 'Vitamin D.' },
      ],
      answer: 1,
      explanation: 'Rhodopsin regeneration needs 11-cis-retinal.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Excess intake of β-carotene causes:',
      choices: [
        { text: 'Pseudotumor cerebri', why: 'Preformed retinol.' },
        { text: 'Hepatotoxicity', why: 'Retinol.' },
        { text: 'Carotenemia (yellow-orange skin) without vitamin A toxicity', why: 'Correct.' },
        { text: 'Teratogenicity', why: 'Retinoids.' },
        { text: 'Hypercalcemia', why: 'No.' },
      ],
      answer: 2,
      explanation: 'Conversion of carotenoids to retinol is regulated.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'All-trans retinoic acid is used to treat:',
      choices: [
        { text: 'Acute promyelocytic leukemia', why: 'Correct.' },
        { text: 'Chronic myeloid leukemia', why: 'Imatinib.' },
        { text: 'Burkitt lymphoma', why: 'No.' },
        { text: 'Multiple myeloma', why: 'No.' },
        { text: 'Hairy cell leukemia', why: 'Cladribine.' },
      ],
      answer: 0,
      explanation: 't(15;17) PML-RARα; induces differentiation.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'The best measure of a patient’s vitamin D status is:',
      choices: [
        { text: 'Serum 1,25(OH)₂D', why: 'Tightly regulated; can be normal or high in deficiency.' },
        { text: 'Serum 25(OH)D', why: 'Correct.' },
        { text: 'Serum calcium', why: 'Maintained by PTH.' },
        { text: 'Urine calcium', why: 'Not specific.' },
        { text: '7-Dehydrocholesterol', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Storage form with a ~2–3-week half-life.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Renal 1α-hydroxylase (CYP27B1) is stimulated by:',
      choices: [
        { text: 'PTH', why: 'Correct.' },
        { text: 'FGF23', why: 'Inhibits.' },
        { text: 'High phosphate', why: 'Inhibits.' },
        { text: 'Calcitriol', why: 'Feedback inhibition.' },
        { text: 'Calcitonin', why: 'Not the main regulator.' },
      ],
      answer: 0,
      explanation: 'Also low phosphate and low Ca²⁺.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Type II vitamin D–resistant rickets is caused by a defect in:',
      choices: [
        { text: '25-Hydroxylase', why: 'No.' },
        { text: '1α-Hydroxylase', why: 'Type I.' },
        { text: 'The vitamin D receptor', why: 'Correct.' },
        { text: 'PHEX', why: 'X-linked hypophosphatemia.' },
        { text: 'The calcium-sensing receptor', why: 'FHH.' },
      ],
      answer: 2,
      explanation: 'Calcitriol is very high but ineffective.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Why can’t sunlight cause vitamin D toxicity?',
      choices: [
        { text: 'Extra UVB converts previtamin D3 to inactive photoproducts', why: 'Correct.' },
        { text: 'The skin lacks 7-dehydrocholesterol', why: 'No.' },
        { text: 'Melanin blocks all UVB', why: 'No.' },
        { text: 'The liver cannot hydroxylate skin vitamin D', why: 'No.' },
        { text: 'Calcitonin prevents absorption', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Lumisterol and tachysterol.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'f9',
      stem: 'Vitamin E protects membranes by:',
      choices: [
        { text: 'Donating a hydrogen to lipid peroxyl radicals (chain-breaking antioxidant)', why: 'Correct.' },
        { text: 'Carboxylating glutamate', why: 'Vitamin K.' },
        { text: 'Hydroxylating proline', why: 'Vitamin C.' },
        { text: 'Binding calcium', why: 'No.' },
        { text: 'Acting as a nuclear hormone', why: 'Vitamins A and D.' },
      ],
      answer: 0,
      explanation: 'Regenerated by vitamin C.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Ataxia with vitamin E deficiency (AVED) results from a mutation in:',
      choices: [
        { text: 'α-Tocopherol transfer protein', why: 'Correct.' },
        { text: 'Frataxin', why: 'Friedreich ataxia.' },
        { text: 'Microsomal triglyceride transfer protein', why: 'Abetalipoproteinemia (also causes low vitamin E).' },
        { text: 'CFTR', why: 'Cystic fibrosis.' },
        { text: 'VKORC1', why: 'Warfarin target.' },
      ],
      answer: 0,
      explanation: 'Treat with high-dose vitamin E.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Warfarin inhibits:',
      choices: [
        { text: 'γ-Glutamyl carboxylase', why: 'Not directly.' },
        { text: 'Vitamin K epoxide reductase (VKORC1)', why: 'Correct.' },
        { text: 'Thrombin', why: 'Dabigatran.' },
        { text: 'Factor Xa', why: 'Rivaroxaban, apixaban.' },
        { text: 'Antithrombin', why: 'Heparin activates it.' },
      ],
      answer: 1,
      explanation: 'Blocks regeneration of reduced vitamin K.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which protein does NOT require vitamin K–dependent γ-carboxylation?',
      choices: [
        { text: 'Factor VII', why: 'Gla protein.' },
        { text: 'Protein C', why: 'Gla protein.' },
        { text: 'Osteocalcin', why: 'Gla protein.' },
        { text: 'Factor VIII', why: 'Correct.' },
        { text: 'Prothrombin', why: 'Gla protein.' },
      ],
      answer: 3,
      explanation: 'Vitamin K factors: II, VII, IX, X, C, S.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'An 18-year-old woman on isotretinoin for nodular acne asks whether she can stop contraception because she is in a monogamous relationship. Best response?',
      choices: [
        { text: 'No: isotretinoin is highly teratogenic; two forms of contraception and monthly pregnancy tests are required', why: 'Correct.' },
        { text: 'Yes, if her partner uses condoms', why: 'Two methods are required.' },
        { text: 'Yes, because retinoids are safe in pregnancy', why: 'False.' },
        { text: 'Switch to high-dose oral vitamin A', why: 'Also teratogenic.' },
        { text: 'Stop all retinoids for 1 week before conception', why: 'Insufficient counseling; requires 1 month after stopping isotretinoin.' },
      ],
      answer: 0,
      explanation: 'iPLEDGE program.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem: 'A 28-year-old woman taking large doses of vitamin A supplements has daily headaches, transient visual obscurations and bilateral papilledema. MRI is normal; LP opening pressure is 34 cm H₂O. Diagnosis?',
      choices: [
        { text: 'Idiopathic intracranial hypertension from hypervitaminosis A', why: 'Correct.' },
        { text: 'Bacterial meningitis', why: 'No fever or CSF findings.' },
        { text: 'Migraine', why: 'Papilledema and high pressure.' },
        { text: 'Vitamin A deficiency', why: 'Excess.' },
        { text: 'Optic neuritis', why: 'Usually unilateral, painful.' },
      ],
      answer: 0,
      explanation: 'Stop vitamin A; acetazolamide; monitor vision.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem: 'A 14-month-old exclusively breastfed child with darkly pigmented skin has bowed legs, widened wrists and a rachitic rosary. Labs: low phosphate, ↑ alkaline phosphatase, ↑ PTH, low 25(OH)D. Next step?',
      choices: [
        { text: 'Vitamin D (cholecalciferol) and ensure calcium intake', why: 'Correct. Nutritional rickets.' },
        { text: 'Calcitriol for VDR mutation', why: '25(OH)D is low → nutritional.' },
        { text: 'Phosphate and burosumab', why: 'XLH has normal 25(OH)D.' },
        { text: 'Skeletal survey for abuse', why: 'Rickets explains findings.' },
        { text: 'Bisphosphonates', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Breastfed infants need 400 IU/day of vitamin D.',
      omm: false,
    },
    {
      id: 'c4',
      stem: 'A 55-year-old on hemodialysis has bone pain, low Ca²⁺, high phosphate and very high PTH. 25(OH)D is normal. Which form of vitamin D is most appropriate?',
      choices: [
        { text: 'Calcitriol or an active analog (e.g., paricalcitol)', why: 'Correct. The kidney can’t do 1α-hydroxylation.' },
        { text: 'Cholecalciferol only', why: 'Can’t be activated sufficiently.' },
        { text: 'β-Carotene', why: 'Vitamin A.' },
        { text: 'Vitamin K', why: 'No.' },
        { text: 'No vitamin D because of hyperphosphatemia', why: 'Active D is used with phosphate binders.' },
      ],
      answer: 0,
      explanation: 'CKD–mineral bone disorder / renal osteodystrophy.',
      omm: false,
    },
    {
      id: 'c5',
      stem: 'A 12-year-old with cystic fibrosis develops gait ataxia, absent reflexes, decreased vibration sense and difficulty looking up. Hemoglobin is low with ↑ reticulocytes and ↑ LDH. Most likely deficiency?',
      choices: [
        { text: 'Vitamin E', why: 'Correct. Neuro + hemolytic anemia with fat malabsorption.' },
        { text: 'Vitamin B12', why: 'Megaloblastic, not hemolytic.' },
        { text: 'Thiamine', why: 'No hemolysis.' },
        { text: 'Vitamin K', why: 'Bleeding.' },
        { text: 'Copper', why: 'Possible myeloneuropathy but not with CF and hemolysis pattern.' },
      ],
      answer: 0,
      explanation: 'Supplement water-miscible fat-soluble vitamins (ADEK) in CF.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem: 'A 6-week-old exclusively breastfed infant born at home (parents declined newborn injections) presents with vomiting, a bulging fontanelle and lethargy. CT shows intracranial hemorrhage. PT is markedly prolonged; platelets normal. Cause?',
      choices: [
        { text: 'Late vitamin K deficiency bleeding', why: 'Correct.' },
        { text: 'Hemophilia A', why: 'Would prolong aPTT with normal PT.' },
        { text: 'ITP', why: 'Platelets normal.' },
        { text: 'Von Willebrand disease', why: 'PT normal.' },
        { text: 'Abusive head trauma only', why: 'Coagulopathy explains it, though evaluation is still needed.' },
      ],
      answer: 0,
      explanation: 'Give vitamin K (and FFP/PCC for active bleeding).',
      omm: false,
    },
    {
      id: 'c7',
      stem: 'A 70-year-old on warfarin (stable INR 2.5) starts a 10-day course of a broad-spectrum antibiotic and develops gum bleeding. INR is 6.8. Best explanation?',
      choices: [
        { text: 'Loss of vitamin K–producing gut bacteria (± CYP2C9 inhibition by the antibiotic) potentiating warfarin', why: 'Correct.' },
        { text: 'Vitamin E excess', why: 'Not here.' },
        { text: 'Increased dietary greens', why: 'Lowers INR.' },
        { text: 'Heparin-induced thrombocytopenia', why: 'No heparin.' },
        { text: 'Liver regeneration', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Hold warfarin; give oral vitamin K if INR is high with bleeding risk.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem: 'A 76-year-old housebound woman with chronic low back pain has diffuse bone tenderness, proximal muscle weakness, low 25(OH)D, ↑ PTH and ↑ alkaline phosphatase. She requests OMT. Most appropriate plan?',
      choices: [
        { text: 'Treat osteomalacia with vitamin D and calcium; use gentle indirect OMT (counterstrain, BLT, soft tissue) and avoid HVLA', why: 'Correct.' },
        { text: 'HVLA to the lumbar spine as first-line', why: 'Soft, undermineralized bone: fracture risk.' },
        { text: 'OMT alone; vitamin D is unnecessary', why: 'Underlying cause must be treated.' },
        { text: 'Lymphatic pump is contraindicated in osteomalacia', why: 'Not absolutely; gentle use is fine.' },
        { text: 'Defer all OMT for 2 years', why: 'Gentle OMT is reasonable.' },
      ],
      answer: 0,
      explanation: 'Poor bone quality (osteomalacia/osteoporosis) is a relative contraindication to HVLA.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
