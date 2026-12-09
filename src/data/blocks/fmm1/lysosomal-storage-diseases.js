// Source: FMM1/Biochemistry.zip › Lysosomal Storage Diseases (Wednesday 8-19 9am).pptx — Robert Bateman (33 slides)
// Content marked beyondLecture is board-standard material not on the slides.
// Patient photos (slides 18, 31) intentionally not reproduced.

const sphSvg = `
<svg viewBox="0 0 680 430" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lysosomal degradation of sphingolipids to ceramide, with the enzyme and disease at each step: GM2 to GM3 by hexosaminidase A (Tay-Sachs), globoside by hexosaminidase A and B (Sandhoff), ceramide trihexoside by alpha-galactosidase A (Fabry), glucocerebroside by glucocerebrosidase (Gaucher), sulfatide by arylsulfatase A (metachromatic leukodystrophy), galactocerebroside by galactocerebrosidase (Krabbe), sphingomyelin by sphingomyelinase (Niemann-Pick A and B)">
<style>
.sp-t{fill:var(--ink);font-size:13px;font-weight:700}
.sp-s{fill:var(--muted);font-size:11px}
.sp-m{fill:var(--ink);font-size:12px;font-weight:700}
.sp-d{fill:var(--c1);font-size:11px;font-weight:700}
.sp-box{stroke:var(--line);stroke-width:1.2}
</style>
<defs><marker id="sp-a" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 Z" fill="var(--ink)"/></marker></defs>
<text class="sp-t" x="340" y="18" text-anchor="middle">Sphingolipid breakdown in the lysosome: block a step, store the substrate</text>
<rect class="sp-box" x="40" y="34" width="110" height="28" rx="8" fill="var(--fill2)"/>
<text class="sp-m" x="95" y="53" text-anchor="middle">GM2</text>
<line x1="95" y1="62" x2="95" y2="104" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#sp-a)"/>
<text class="sp-s" x="103" y="78">hexosaminidase A</text>
<text class="sp-d" x="103" y="92">Tay-Sachs</text>
<rect class="sp-box" x="40" y="106" width="110" height="28" rx="8" fill="var(--fill1)"/>
<text class="sp-m" x="95" y="125" text-anchor="middle">GM3</text>
<rect class="sp-box" x="250" y="34" width="120" height="28" rx="8" fill="var(--fill2)"/>
<text class="sp-m" x="310" y="53" text-anchor="middle">Globoside</text>
<line x1="310" y1="62" x2="310" y2="104" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#sp-a)"/>
<text class="sp-s" x="318" y="78">hexosaminidase A + B</text>
<text class="sp-d" x="318" y="92">Sandhoff (also GM2)</text>
<rect class="sp-box" x="230" y="106" width="160" height="28" rx="8" fill="var(--fill2)"/>
<text class="sp-m" x="310" y="125" text-anchor="middle">Ceramide trihexoside</text>
<line x1="110" y1="134" x2="168" y2="180" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#sp-a)"/>
<text class="sp-s" x="20" y="164">(neuraminidase)</text>
<line x1="300" y1="134" x2="240" y2="180" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#sp-a)"/>
<text class="sp-s" x="284" y="152">α-galactosidase A</text>
<text class="sp-d" x="284" y="166">Fabry (X-linked)</text>
<rect class="sp-box" x="130" y="182" width="150" height="28" rx="8" fill="var(--fill1)"/>
<text class="sp-m" x="205" y="201" text-anchor="middle">Lactosylceramide</text>
<line x1="205" y1="210" x2="205" y2="246" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#sp-a)"/>
<rect class="sp-box" x="130" y="248" width="150" height="28" rx="8" fill="var(--fill2)"/>
<text class="sp-m" x="205" y="267" text-anchor="middle">Glucocerebroside</text>
<line x1="230" y1="276" x2="300" y2="340" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#sp-a)"/>
<text class="sp-s" x="274" y="298">glucocerebrosidase</text>
<text class="sp-d" x="274" y="312">Gaucher (most common)</text>
<rect class="sp-box" x="470" y="34" width="110" height="28" rx="8" fill="var(--fill2)"/>
<text class="sp-m" x="525" y="53" text-anchor="middle">Sulfatide</text>
<line x1="525" y1="62" x2="525" y2="164" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#sp-a)"/>
<text class="sp-s" x="533" y="100">arylsulfatase A</text>
<text class="sp-d" x="533" y="114">Metachromatic</text>
<text class="sp-d" x="533" y="128">leukodystrophy</text>
<rect class="sp-box" x="440" y="166" width="170" height="28" rx="8" fill="var(--fill2)"/>
<text class="sp-m" x="525" y="185" text-anchor="middle">Galactocerebroside</text>
<line x1="500" y1="194" x2="390" y2="340" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#sp-a)"/>
<text class="sp-s" x="492" y="236">galactocerebrosidase</text>
<text class="sp-d" x="492" y="250">Krabbe (beyond lecture)</text>
<rect class="sp-box" x="540" y="270" width="124" height="28" rx="8" fill="var(--fill2)"/>
<text class="sp-m" x="602" y="289" text-anchor="middle">Sphingomyelin</text>
<line x1="590" y1="298" x2="410" y2="350" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#sp-a)"/>
<text class="sp-s" x="480" y="350">sphingomyelinase</text>
<text class="sp-d" x="480" y="364">Niemann-Pick A/B</text>
<rect class="sp-box" x="290" y="344" width="120" height="30" rx="8" fill="var(--fill3)"/>
<text class="sp-m" x="350" y="364" text-anchor="middle">CERAMIDE</text>
<line x1="350" y1="374" x2="350" y2="398" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#sp-a)"/>
<text class="sp-s" x="358" y="392">ceramidase (Farber)</text>
<text class="sp-s" x="350" y="414" text-anchor="middle">sphingosine + fatty acid</text>
</svg>`

const hexSvg = `
<svg viewBox="0 0 680 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hexosaminidase A is an alpha-beta heterodimer that needs the GM2 activator protein; hexosaminidase B is a beta-beta homodimer. An alpha subunit defect causes Tay-Sachs (only Hex A lost); a beta subunit defect causes Sandhoff (Hex A and B lost); activator defect causes the AB variant">
<style>
.hx-t{fill:var(--ink);font-size:13px;font-weight:700}
.hx-s{fill:var(--muted);font-size:11px}
.hx-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.hx-k{fill:var(--paper);font-size:12px;font-weight:700}
</style>
<text class="hx-t" x="340" y="18" text-anchor="middle">Which subunit is broken decides the disease</text>
<text class="hx-b" x="150" y="46" text-anchor="middle">Hexosaminidase A (αβ)</text>
<circle cx="125" cy="80" r="20" fill="var(--c1)"/><text class="hx-k" x="125" y="85" text-anchor="middle">α</text>
<circle cx="175" cy="80" r="20" fill="var(--c4)"/><text class="hx-k" x="175" y="85" text-anchor="middle">β</text>
<rect x="215" y="68" width="60" height="24" rx="12" fill="var(--fill4)" stroke="var(--c6)"/>
<text class="hx-s" x="245" y="84" text-anchor="middle">activator</text>
<text class="hx-s" x="150" y="122" text-anchor="middle">degrades GM2 (+ globoside)</text>
<text class="hx-b" x="500" y="46" text-anchor="middle">Hexosaminidase B (ββ)</text>
<circle cx="475" cy="80" r="20" fill="var(--c4)"/><text class="hx-k" x="475" y="85" text-anchor="middle">β</text>
<circle cx="525" cy="80" r="20" fill="var(--c4)"/><text class="hx-k" x="525" y="85" text-anchor="middle">β</text>
<text class="hx-s" x="500" y="122" text-anchor="middle">degrades globoside, not GM2</text>
<text class="hx-s" x="20" y="152">α defect (HEXA) → Hex A only → Tay-Sachs (GM2)</text>
<text class="hx-s" x="20" y="168">β defect (HEXB) → Hex A AND Hex B → Sandhoff (GM2 + globoside; more severe)</text>
<text class="hx-s" x="20" y="184">GM2 activator defect → Hex A can't act on GM2 → "AB variant," Tay-Sachs-like</text>
</svg>`

export default {
  summary: [
    '**Lysosomal storage diseases (LSDs):** 50–70 monogenic, mostly **autosomal recessive** (Fabry and Hunter are **X-linked**) disorders, combined ~1 in 7,000–8,000 births. A missing **degradative enzyme** (or a **transporter**) lets its substrate pile up in lysosomes of many tissues; many have **CNS involvement**. Treatments: **enzyme replacement** (doesn\'t cross the BBB), **substrate reduction**, **pharmacological chaperones**, **stem cell transplant**, gene therapy.',
    '**Sphingolipidoses:** **Tay-Sachs** (Hex A α subunit; GM2; startle, **cherry-red macula**, no organomegaly), **Sandhoff** (β subunit; Hex A + B; more severe), **Fabry** (α-galactosidase A, **X-linked**; neuropathic pain, angiokeratomas, hypohidrosis, renal/cardiac disease, stroke, corneal whorls), **Gaucher** (glucocerebrosidase; **Gaucher cells**, hepatosplenomegaly, cytopenias, **bone crises/Erlenmeyer flask**; Parkinson risk), **Niemann-Pick A/B** (sphingomyelinase; foam cells, HSM ± cherry-red macula), **MLD** (arylsulfatase A; sulfatide → demyelination).',
    '**Niemann-Pick C** is a **cholesterol transport** defect (NPC1 ~90%, NPC2), more common than A + B combined: ataxia, dystonia, dementia, **vertical supranuclear gaze palsy**, foam cells.',
    '**Mucopolysaccharidoses:** **Hurler (MPS I, α-L-iduronidase, AR)** and **Hunter (MPS II, iduronate-2-sulfatase, X-linked)** store **heparan and dermatan sulfate** → coarse facies, organomegaly, skeletal dysostosis, valve disease, hearing loss, intellectual disability. **Corneal clouding = Hurler**; clear corneas, X-linked = Hunter.',
    '**I-cell disease:** failure to add **mannose-6-phosphate** in the Golgi → lysosomal enzymes are secreted (**high plasma levels**) instead of reaching lysosomes → Hurler-like disease, death by ~10.',
  ],
  sections: [
    {
      id: 'overview',
      title: 'What goes wrong, and how it is treated',
      nodes: [
        {
          type: 'p',
          text: 'Lysosomes are the cell\'s recycling centers: acid hydrolases break complex molecules into building blocks that are exported back to the cytosol. Each hydrolase handles a specific bond, so pathways run **one step at a time**. If one enzyme is missing, its substrate (and everything upstream) accumulates. Lysosomes swell, cells malfunction and die, and the organs where that substrate is made fastest are hit hardest. **Predict the organs from the substrate**: gangliosides → neurons; glucocerebroside → macrophages (which digest old blood cells); sulfatide → myelin; GAGs → connective tissue everywhere.',
        },
        { type: 'slide', n: 3, caption: 'LSDs are usually degradative enzyme defects or transporter defects.', identify: ['Sphingolipid degradation', 'GAG (mucopolysaccharide) degradation: Hunter, Hurler', 'Glycoprotein and glycogen degradation', 'Transport out of the lysosome'] },
        {
          type: 'list',
          items: [
            '**50–70** distinct monogenic diseases; **autosomal recessive** or **X-linked**; combined incidence **~1 in 7,000–8,000** live births.',
            'Accumulation causes **progressive, multi-organ damage** that can become life-threatening.',
            'Many LSDs have a significant **CNS component**.',
          ],
        },
        {
          type: 'table',
          title: 'Management of LSDs',
          head: ['Approach', 'How it works', 'Limits'],
          rows: [
            ['**Supportive care**', 'Transfusion, analgesia, anti-inflammatories, hyperbaric O₂, surgery, tailored to organs involved', 'Doesn\'t change the disease course'],
            ['**Enzyme replacement therapy (ERT)**', 'Recombinant enzyme (mammalian or insect cells) given by **IV infusion, usually every 2 weeks**; taken up via mannose-6-phosphate receptors (beyond)', '**Doesn\'t cross the blood–brain barrier**; treats symptoms, not the gene; immune reactions'],
            ['**Substrate reduction therapy (SRT)**', '**Inhibit synthesis** of the stored substrate so the residual enzyme can keep up', 'Needs some residual enzyme activity'],
            ['**Pharmacological chaperones**', 'Small molecules that help mutant enzyme **fold and traffic** (like CF correctors). Oral, **cross the BBB** (target > 10% residual activity in brain), avoid immune surveillance, more stable than biologics', 'Only for amenable (misfolding) mutations'],
            ['**Stem cell therapy (bone marrow transplant)**', 'Donor cells make normal enzyme, including microglia in the brain', 'Transplant risks; best early'],
            ['**Gene therapy**', 'MLD: **Lenmeldy** (ex vivo lentiviral ARSA in the patient\'s stem cells)', 'Newest; per lecture the only FDA-approved LSD gene therapy'],
          ],
        },
      ],
    },
    {
      id: 'sphingo',
      title: 'Gangliosides and the sphingolipidoses',
      nodes: [
        {
          type: 'p',
          text: '**Glycosphingolipids** are membrane lipids built on **ceramide** (**sphingosine + a fatty acid**) with a sugar head group. **Gangliosides** carry **sialic acid (NANA)** and make up **6–10% of gray matter lipid**. At the neuronal surface they organize **lipid microdomains** that cluster receptors, carry "identity" glycans for **cell recognition**, and support **synapse formation, axon stability and myelin interactions**. They are constantly endocytosed and degraded in lysosomes. The lecture\'s takeaway: **sphingolipidoses are failures of normal membrane-lipid clearance, not lipid overproduction**.',
        },
        { type: 'svg', title: 'Sphingolipid breakdown map', svg: sphSvg },
        { type: 'slide', n: 10, caption: 'Sphingolipid degradation pathway; GM2 builds up in Tay-Sachs.', identify: ['GM2 → GM3 (hexosaminidase A)', 'Globoside → Gb3 (Hex A + B)', 'Gb3 → lactosylceramide (α-galactosidase A)', 'Glucocerebroside → ceramide (glucocerebrosidase)', 'Sphingomyelin → ceramide (sphingomyelinase)'] },
        { type: 'slide', n: 28, caption: 'Sphingolipidoses: enzyme and stored lipid (starred diseases are the ones to know).', identify: ['Tay-Sachs: hexosaminidase A, GM2', 'Sandhoff: Hex A + B, globoside + GM2', 'Fabry: α-galactosidase, Gb3', 'MLD: arylsulfatase A, sulfatide', 'Gaucher: β-glucosidase, glucocerebroside', 'Niemann-Pick A/B: sphingomyelinase'] },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Matching enzyme to disease',
          items: [
            '**Tay-SaX** lacks **heXosaminidase A**.',
            '**Fabry**: α-**Gal**actosidase A; **X**-linked like **Hunter** ("Hunters see clearly and aim for the X").',
            '**Gaucher**: **gluco**cerebrosidase (both start with G).',
            '**Niemann-Pick**: "No man picks (his nose) with his **sphinger**" → **sphingomyelinase**.',
            '**MLD**: **A**rylsulfatase **A** → sulfatide.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'taysachs',
      title: 'Tay-Sachs and Sandhoff',
      nodes: [
        {
          type: 'p',
          text: '**Tay-Sachs disease:** deficiency of **β-hexosaminidase A** from a defect in **HEXA**, which codes the **α subunit** of the αβ heterodimer. **GM2 ganglioside** accumulates. Because **neurons hold the highest concentration of GM2**, Tay-Sachs primarily affects the **nervous system**.',
        },
        {
          type: 'list',
          items: [
            'More prevalent in intermarried populations (e.g., **Ashkenazi Jewish**, French Canadian, Cajun; beyond).',
            '**Upper and lower motor neuron deficits**: developmental delay and regression, **exaggerated startle** (hyperacusis), weakness.',
            '**Visual difficulties progressing to blindness**, **seizures**, increasing cognitive dysfunction. **Cherry-red macula**.',
            '**Classic (infantile)**, **juvenile** and (rare) **late-onset** forms correlate with **no, little or variable** enzyme activity.',
            '**Most die by age 5.** **No ERT**: recombinant Hex A **can\'t cross the blood–brain barrier**, where the problem lies.',
            { text: '**No hepatosplenomegaly** (distinguishes it from Niemann-Pick A). Neurons show "**onion-skin**" lysosomes on EM.', beyondLecture: true },
          ],
        },
        { type: 'slide', n: 12, caption: 'Cherry-red macula: the pale, lipid-laden retinal ganglion cells surround the fovea, which has no ganglion cells and shows the red choroid beneath.', identify: ['Pale, swollen ganglion cell layer', 'Cherry-red fovea'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why a cherry-red spot',
          text: 'Storage material swells the **retinal ganglion cells**, turning the macula **opaque white**. The **fovea** has **no ganglion cells** over it, so the normal red-orange choroid shows through at the center. Seen in **Tay-Sachs, Sandhoff, Niemann-Pick A** (and GM1 gangliosidosis); also in central retinal artery occlusion (different mechanism).',
          beyondLecture: true,
        },
        {
          type: 'p',
          text: '**Sandhoff disease:** defect in the **β subunit (HEXB)**, which is **shared by Hex A (αβ) and Hex B (ββ)**, so **both enzymes** are lost. Both **GM2** and **globoside** accumulate (the "first step in globoside degradation" is blocked). Clinically it is a **more severe Tay-Sachs variant**, and it may include **visceral organomegaly**. No effective treatment; death usually **before age 5**.',
        },
        { type: 'svg', title: 'Hexosaminidase subunits', svg: hexSvg },
      ],
    },
    {
      id: 'fabry',
      title: 'Fabry disease',
      nodes: [
        {
          type: 'p',
          text: '**Fabry disease:** deficiency of **α-galactosidase A** (**X-linked**), blocking the **second step of globoside degradation**. **Globotriaosylceramide (Gb3, ceramide trihexoside)** accumulates in **vascular endothelium**, smooth muscle, kidney (podocytes), heart, nerves and cornea. Affects ~1 in 40,000 (1,500–2,000 people in the US).',
        },
        {
          type: 'table',
          title: 'Clinical presentation and why',
          head: ['Finding', 'Mechanism'],
          rows: [
            ['**Neuropathic burning pain** of hands and feet (acroparesthesias), often triggered by heat, exercise, fever', 'Gb3 in small fibers and dorsal root ganglia'],
            ['**Angiokeratomas** (dark red papules, "bathing trunk" area)', 'Dilated, Gb3-laden superficial vessels'],
            ['**Decreased sweating** (hypohidrosis) → heat intolerance', 'Sweat gland and autonomic involvement'],
            ['**GI symptoms** (pain, diarrhea)', 'Autonomic/vascular involvement'],
            ['**Renal disease** (proteinuria → CKD) and **cardiac disease** (LVH, arrhythmia)', 'Podocyte and cardiomyocyte storage'],
            ['**Early stroke risk**', 'Endothelial storage in cerebral vessels'],
            ['**Corneal whirling** (cornea verticillata)', 'Corneal deposits; don\'t affect vision'],
          ],
        },
        { type: 'slide', n: 15, caption: 'Fabry: angiokeratomas and corneal whorls.', identify: ['Angiokeratomas on the skin', 'Cornea verticillata (whorl pattern)'] },
        {
          type: 'list',
          title: 'Diagnosis and treatment',
          items: [
            '**Diagnosis**: α-galactosidase A **level in blood cells**, or **genetic testing** (and family history). (Heterozygous females can have normal enzyme levels but still have disease from skewed X-inactivation, so genetics are needed in women; beyond.)',
            '**ERT**: **agalsidase beta (Fabrazyme)**, **agalsidase alfa (Replagal)**, **pegunigalsidase alfa (Elfabrio)**: recombinant α-Gal A differing only in glycosylation or pegylation.',
            '**Migalastat (Galafold, 2018)**: an oral **pharmacological chaperone**. It is a **competitive inhibitor** that binds and stabilizes amenable mutant enzyme so it folds and reaches the lysosome, then **dissociates at the low lysosomal pH**. Up to **50%** of patients have treatable mutations.',
            'Combination therapy when possible; **gene therapy** in phase III trials.',
          ],
        },
      ],
    },
    {
      id: 'gaucher',
      title: 'Gaucher disease',
      nodes: [
        {
          type: 'p',
          text: '**Gaucher disease:** deficiency of **glucocerebrosidase** (β-glucosidase; GBA1). The first LSD described (Philippe Gaucher, **1882**). **Macrophages** normally digest the glycolipid membranes of old blood cells; without the enzyme, **glucocerebroside** accumulates in them. Engorged **"Gaucher cells"** (cytoplasm like **crumpled tissue paper**) infiltrate **bone marrow, liver and spleen**.',
        },
        {
          type: 'list',
          items: [
            '**Spleen and marrow** infiltration → **anemia**, **thrombocytopenia** (easy bruising, bleeding), **massive hepatosplenomegaly**.',
            '**Bone**: pain, **bone crises**, deformity, **Erlenmeyer flask deformity** of the distal femur, avascular necrosis (beyond), osteoporosis.',
            '**Diagnosis**: enzyme level in **blood leukocytes** + genetics. **Glucosylsphingosine (lyso-Gb1)** is a toxic diagnostic biomarker.',
            '**GBA mutations are a risk factor for Parkinson disease** (heterozygous carriers included).',
            { text: 'The **most common LSD**; **type 1** (non-neuronopathic, adult) is most common, especially in **Ashkenazi Jews**; types 2 and 3 involve the CNS.', beyondLecture: true },
          ],
        },
        { type: 'slide', n: 19, caption: 'Gaucher cells: "crumpled tissue paper" cytoplasm from enlarged, elongated lysosomes.', identify: ['Large macrophage', 'Fibrillary "crumpled tissue paper" cytoplasm', 'Eccentric nucleus'] },
        {
          type: 'table',
          title: 'Gaucher treatment',
          head: ['Therapy', 'Notes'],
          rows: [
            ['**ERT**', '**Standard treatment** (imiglucerase and related; beyond); improves blood counts, organ size and bone disease'],
            ['**Substrate reduction**', 'Inhibit **glucosylceramide synthase**: **eliglustat (Cerdelga)**, 2nd generation; **miglustat (Zavesca)**, fallback'],
            ['Other', 'Bone marrow transplant, splenectomy, osteoporosis drugs; vitamin E as an adjuvant shows promise'],
            ['Timing', 'Begin as early as possible to prevent progression'],
          ],
        },
        { type: 'slide', n: 21, caption: 'Substrate reduction therapy: inhibiting glucosylceramide synthase.', identify: ['Ceramide → glucosylceramide (glucosylceramide synthase)', 'Eliglustat (2nd gen), miglustat (fallback)', 'Less substrate for the deficient enzyme'] },
      ],
    },
    {
      id: 'np-mld',
      title: 'Niemann-Pick disease and metachromatic leukodystrophy',
      nodes: [
        {
          type: 'p',
          text: '**Niemann-Pick types A and B:** deficiency of **sphingomyelinase** (SMPD1) → **sphingomyelin** accumulates. Both have **sphingolipid-laden foam cells** (lipid-filled macrophages) in organs.',
        },
        {
          type: 'table',
          title: 'Niemann-Pick A vs B',
          head: ['', 'Type A', 'Type B'],
          rows: [
            ['Onset', '**Infancy**', 'Later (childhood)'],
            ['Nervous system', '**Severe progressive neurodegeneration**; **cherry-red macula**', 'Little or none'],
            ['Viscera', 'Marked **hepatosplenomegaly**', '**Hepatosplenomegaly** (the diagnostic clue); lung involvement (beyond)'],
            ['Outcome', '**Early death**', 'Usually **survive into adulthood**'],
          ],
        },
        { type: 'slide', n: 24, caption: 'Niemann-Pick A & B: sphingomyelinase deficiency and foam cells.', identify: ['Sphingomyelin → ceramide + phosphorylcholine (blocked)', 'Foamy, lipid-laden macrophages'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Slide 23 mixes in type C features',
          text: 'Slide 23 lists "difficulty walking, dystonia, sleep disturbances, difficulty swallowing" under types A and B. Dystonia, ataxia, dysphagia and sleep problems are the classic **type C** (lipid transport) picture. For A/B, remember: **A** = infant with **hepatosplenomegaly + cherry-red macula + neurodegeneration**, early death; **B** = hepatosplenomegaly (and lung disease) with little CNS involvement, survival to adulthood.',
        },
        {
          type: 'p',
          text: '**Niemann-Pick type C** is different: a primary defect in **lipid transport out of the lysosome** (cholesterol, sphingomyelin, glycosphingolipids), not a hydrolase. Usually **NPC1** (~90%) rather than **NPC2** (~10%). It is **more common than A and B combined**.',
        },
        {
          type: 'list',
          items: [
            '**Fatal, progressive neurodegeneration**: **ataxia, dystonia, dementia**; may have **hepatosplenomegaly**; may survive into adulthood.',
            '**Foam cells** in viscera and nervous system.',
            'High-yield discriminator: **vertical supranuclear gaze palsy**.',
            'Two new therapies: **Miplyffa (arimoclomol) with miglustat** (Miplyffa enhances the cell\'s stress response: chaperone therapy) and **N-acetyl-L-leucine (NALL)**.',
          ],
        },
        { type: 'slide', n: 26, caption: 'Niemann-Pick C: NPC2 hands cholesterol to NPC1 to leave the lysosome.', identify: ['NPC2 (soluble, lysosomal lumen)', 'NPC1 (lysosomal membrane)', 'Cholesterol exported to ER/plasma membrane'] },
        {
          type: 'p',
          text: '**Metachromatic leukodystrophy (MLD):** defect in **arylsulfatase A (ARSA)**. **Sulfatide** (a major myelin lipid) builds up and **destroys the myelin sheath** in both central and peripheral nerves.',
        },
        {
          type: 'list',
          items: [
            '**Progressive deterioration of intellectual and motor skills**, **paralysis**, **blindness, hearing loss, seizures**, **peripheral neuropathy**; eventually fatal.',
            '**Diagnosis**: ARSA **enzyme level in blood**, confirmed by **urinary sulfatide** test and **brain MRI** (white-matter abnormalities); family history and genetics.',
            '**Lenmeldy**: ex vivo **hematopoietic stem-cell gene therapy** with a lentiviral vector carrying functional **ARSA**. Per the lecture, the **only LSD with FDA-approved gene therapy**.',
            { text: '"Metachromatic": sulfatide deposits change the color of certain dyes (stain brown with toluidine blue instead of blue).', beyondLecture: true },
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Krabbe disease (not on the lecture list)',
          text: '**Galactocerebrosidase** deficiency → **psychosine** kills oligodendrocytes → infant with irritability, rapid **demyelination**, peripheral neuropathy, optic atrophy, **globoid cells** (multinucleated macrophages). Distinguish from MLD by enzyme and the absence of urinary sulfatides.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'mps',
      title: 'Mucopolysaccharidoses and I-cell disease',
      nodes: [
        {
          type: 'p',
          text: '**Glycosaminoglycans (GAGs)** are long chains of repeating disaccharides (an amino sugar + a uronic acid), highly sulfated, attached to core proteins in extracellular matrix. **Heparan sulfate** is attached to proteins on cell surfaces of many tissues; **heparin** is an **intracellular** component of **mast cells**. Both are repeats of glucosamine and D-glucuronic or L-iduronic acid. **Mucopolysaccharidoses (MPS)** are failures of GAG degradation; several of the same enzymes act on **heparan sulfate** and **dermatan sulfate**, so both accumulate.',
        },
        { type: 'slide', n: 30, caption: 'Degradation of heparan sulfate: Hurler and Hunter enzymes are marked.', identify: ['α-L-iduronidase (Hurler, MPS I)', 'Iduronate-2-sulfatase (Hunter, MPS II)', 'Stepwise removal from the non-reducing end'] },
        {
          type: 'list',
          title: 'Common threads in all MPS',
          items: [
            '**Hepatosplenomegaly**, **skeletal deformities** (dysostosis multiplex), **coarse facial features**.',
            '**Heart valve lesions**, subendothelial arterial deposits (coronary narrowing).',
            '**Brain lesions**, **hearing loss**, **intellectual disability**.',
            '**Diagnosis**: GAG **oligosaccharides in urine (and CSF)**; enzyme assay. **ERT is partially effective** (doesn\'t reach the brain).',
          ],
        },
        {
          type: 'table',
          title: 'Hurler vs Hunter',
          head: ['', 'Hurler (MPS I)', 'Hunter (MPS II)'],
          rows: [
            ['Enzyme', '**α-L-iduronidase**', '**Iduronate-2-sulfatase (IDS)**'],
            ['Inheritance', '**Autosomal recessive**', '**X-linked recessive**'],
            ['Stored', 'Heparan + dermatan sulfate', 'Heparan + dermatan sulfate'],
            ['Eyes', '**Corneal clouding**', '**No corneal clouding**'],
            ['Other', 'Severe; developmental delay, gargoylism, airway obstruction', 'Milder; **aggressive behavior** (beyond); **firm, ivory-colored papular skin lesions**'],
            ['Confirm', 'Enzyme assay', '**IDS assay in leukocytes**'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Hunter hits the X, Hurler clouds the eyes',
          text: 'Hurler and Hunter are clinically similar. The lecture\'s two discriminators: **inheritance (Hunter is X-linked)** and **absence of corneal clouding in Hunter**. Mnemonic: "**Hunters see clearly (no clouding) and aim for the X**."',
        },
        {
          type: 'p',
          text: '**I-cell disease (mucolipidosis II)** is a **targeting** defect, not a missing hydrolase. In the **cis-Golgi**, the enzyme **GlcNAc-1-phosphotransferase** tags lysosomal enzymes by **phosphorylating mannose** to make **mannose-6-phosphate (M6P)**. In the trans-Golgi, **M6P receptors** sort tagged enzymes into vesicles bound for lysosomes. Without the tag, the enzymes follow the default pathway and are **secreted** out of the cell.',
        },
        { type: 'slide', n: 32, caption: 'Lysosomal targeting by mannose-6-phosphate; I-cell disease blocks the phosphorylation step.', identify: ['Prelysosomal enzyme with N-linked oligosaccharide (RER)', 'Mannose phosphorylation (cis-Golgi): defective in I-cell', 'Mannose-6-P receptor (trans-Golgi)', 'Transport vesicle → lysosome', 'Receptor recycled'] },
        {
          type: 'list',
          items: [
            'Result: **many lysosomal enzymes are elevated in plasma**, while lysosomes inside cells lack them and fill with undigested material (**inclusion bodies**, hence "I-cell").',
            'Shares many features with **Hurler**: **skeletal abnormalities**, **restricted joint movement**, **coarse facial features**, **severe psychomotor impairment**.',
            '**Death usually by age 10.**',
            { text: 'Also **gingival hyperplasia** and **clouded corneas**; autosomal recessive (GNPTAB).', beyondLecture: true },
          ],
        },
      ],
    },
    {
      id: 'pattern',
      title: 'Pattern recognition (lecture table)',
      nodes: [
        {
          type: 'p',
          text: 'For an unfamiliar case, **identify the dominant organ-system pattern before trying to remember the enzyme**:',
        },
        {
          type: 'table',
          head: ['Clinical pattern', 'Consider', 'High-yield discriminator'],
          rows: [
            ['Infantile neurodegeneration, **exaggerated startle**', 'Tay-Sachs, Sandhoff', 'Tay-Sachs lacks organomegaly; Sandhoff may have visceral disease'],
            ['Neurodegeneration + **cherry-red macula** + **organomegaly**', 'Niemann-Pick A', 'Marked hepatosplenomegaly'],
            ['**Neuropathic extremity pain** + skin lesions', 'Fabry', 'Angiokeratomas, hypohidrosis, later renal/cardiac disease'],
            ['**Massive spleen** + cytopenias + **bone disease**', 'Gaucher', 'Bone pain/crises, Erlenmeyer flask deformity'],
            ['**Progressive demyelination**', 'Metachromatic leukodystrophy', 'Motor regression, peripheral neuropathy, white-matter abnormalities'],
            ['**Coarse facies** + organomegaly + dysostosis', 'MPS I or II', 'Corneal clouding = Hurler; clear corneas/X-linked = Hunter'],
            ['**Ataxia/dystonia** + cognitive decline', 'Niemann-Pick C', '**Vertical supranuclear gaze palsy**'],
            ['Severe congenital/infantile **Hurler-like** disorder', 'I-cell disease', '**Multiple lysosomal enzymes elevated in plasma**'],
          ],
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Tay-Sachs disease results from a defect in:',
      choices: [
        { text: 'The β subunit of hexosaminidase, shared by Hex A and Hex B', why: 'That is Sandhoff disease.' },
        { text: 'The α subunit of hexosaminidase A (HEXA)', why: 'Correct. Only Hex A is lost; GM2 accumulates.' },
        { text: 'α-Galactosidase A', why: 'Fabry disease.' },
        { text: 'Glucocerebrosidase', why: 'Gaucher disease.' },
        { text: 'Sphingomyelinase', why: 'Niemann-Pick A/B.' },
      ],
      answer: 1,
      explanation: '**HEXA** codes the α subunit of Hex A (αβ). Loss → **GM2 ganglioside** storage in neurons.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Why is enzyme replacement therapy ineffective for Tay-Sachs disease?',
      choices: [
        { text: 'The recombinant enzyme can\'t be produced', why: 'It can be made; delivery is the problem.' },
        { text: 'The enzyme can\'t cross the blood–brain barrier, where the disease is', why: 'Correct.' },
        { text: 'GM2 is stored only in the liver', why: 'GM2 is stored mainly in neurons.' },
        { text: 'Hex A is a membrane transporter, not an enzyme', why: 'Hex A is a lysosomal hydrolase.' },
        { text: 'Patients make antibodies that always neutralize it', why: 'Immune reactions occur with ERT but aren\'t the main barrier here.' },
      ],
      answer: 1,
      explanation: 'ERT proteins are too large to cross the **BBB**; Tay-Sachs is a CNS disease.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which lysosomal storage disease is X-linked and causes burning extremity pain, angiokeratomas and decreased sweating?',
      choices: [
        { text: 'Gaucher disease', why: 'AR; spleen, marrow, bone.' },
        { text: 'Fabry disease', why: 'Correct. α-Galactosidase A deficiency.' },
        { text: 'Hurler syndrome', why: 'AR; coarse facies, corneal clouding.' },
        { text: 'Tay-Sachs disease', why: 'AR; infantile neurodegeneration.' },
        { text: 'Metachromatic leukodystrophy', why: 'AR; demyelination.' },
      ],
      answer: 1,
      explanation: '**Fabry** (X-linked, **Gb3**): neuropathic pain, angiokeratomas, hypohidrosis, renal/cardiac disease, stroke, corneal whorls.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Migalastat treats some Fabry patients by acting as a:',
      choices: [
        { text: 'Recombinant enzyme given IV', why: 'That is agalsidase (ERT).' },
        { text: 'Pharmacological chaperone that stabilizes mutant α-Gal A so it folds and reaches the lysosome', why: 'Correct. It binds as a competitive inhibitor and dissociates at lysosomal pH.' },
        { text: 'Substrate reduction agent inhibiting Gb3 synthesis', why: 'SRT drugs inhibit glucosylceramide synthase (Gaucher).' },
        { text: 'Gene therapy vector', why: 'It\'s an oral small molecule.' },
        { text: 'CFTR potentiator', why: 'Different disease and target.' },
      ],
      answer: 1,
      explanation: '**Migalastat**: oral **chaperone**; works only for **amenable** (misfolding) mutations, up to ~50% of patients.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which cell type accumulates glucocerebroside in Gaucher disease?',
      choices: [
        { text: 'Neurons only', why: 'Type 1 Gaucher has no CNS involvement.' },
        { text: 'Macrophages (Gaucher cells)', why: 'Correct. They digest old blood-cell membranes.' },
        { text: 'Hepatocytes only', why: 'Storage is in macrophages (Kupffer cells), not hepatocytes.' },
        { text: 'Oligodendrocytes', why: 'MLD and Krabbe damage myelin.' },
        { text: 'Erythrocytes', why: 'RBCs lack lysosomes.' },
      ],
      answer: 1,
      explanation: '**Macrophages** in spleen, liver and marrow become **"crumpled tissue paper" Gaucher cells**.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Eliglustat treats Gaucher disease by:',
      choices: [
        { text: 'Replacing glucocerebrosidase', why: 'That is ERT (imiglucerase).' },
        { text: 'Inhibiting glucosylceramide synthase so less substrate is made', why: 'Correct. Substrate reduction therapy.' },
        { text: 'Correcting mutant enzyme folding', why: 'That is chaperone therapy.' },
        { text: 'Inhibiting osteoclasts', why: 'Bisphosphonates do that.' },
        { text: 'Removing the spleen', why: 'Splenectomy is surgical.' },
      ],
      answer: 1,
      explanation: '**Substrate reduction**: block **glucosylceramide synthase** (eliglustat, 2nd gen; miglustat, fallback).',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Niemann-Pick disease type C differs from types A and B because type C:',
      choices: [
        { text: 'Lacks sphingomyelinase', why: 'That is types A and B.' },
        { text: 'Is a defect in cholesterol/lipid transport out of the lysosome (NPC1/NPC2)', why: 'Correct.' },
        { text: 'Is X-linked', why: 'NPC is autosomal recessive.' },
        { text: 'Never affects the brain', why: 'NPC is a progressive neurodegeneration.' },
        { text: 'Is cured by ERT', why: 'There is no hydrolase to replace.' },
      ],
      answer: 1,
      explanation: '**NPC1 (~90%) / NPC2**: cholesterol can\'t leave the lysosome. Ataxia, dystonia, dementia, **vertical supranuclear gaze palsy**.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Metachromatic leukodystrophy is caused by deficiency of:',
      choices: [
        { text: 'Galactocerebrosidase', why: 'Krabbe disease.' },
        { text: 'Arylsulfatase A', why: 'Correct. Sulfatide accumulates and destroys myelin.' },
        { text: 'Hexosaminidase A', why: 'Tay-Sachs.' },
        { text: 'α-L-Iduronidase', why: 'Hurler.' },
        { text: 'Glucocerebrosidase', why: 'Gaucher.' },
      ],
      answer: 1,
      explanation: '**ARSA** deficiency → **sulfatide** → central and peripheral demyelination. **Lenmeldy** gene therapy.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which feature best distinguishes Hunter syndrome from Hurler syndrome?',
      choices: [
        { text: 'Hepatosplenomegaly', why: 'Present in both.' },
        { text: 'Heparan and dermatan sulfate in urine', why: 'Both store these GAGs.' },
        { text: 'X-linked inheritance and no corneal clouding', why: 'Correct.' },
        { text: 'Coarse facial features', why: 'Both have them.' },
        { text: 'Heart valve disease', why: 'Both can have it.' },
      ],
      answer: 2,
      explanation: '**Hunter (MPS II)**: **X-linked**, **clear corneas**. **Hurler (MPS I)**: AR, **corneal clouding**.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'In I-cell disease, which step fails?',
      choices: [
        { text: 'Synthesis of all lysosomal hydrolases', why: 'The enzymes are made; they go to the wrong place.' },
        { text: 'Phosphorylation of mannose on lysosomal enzymes in the Golgi (mannose-6-phosphate tag)', why: 'Correct. GlcNAc-1-phosphotransferase deficiency.' },
        { text: 'Acidification of the lysosome', why: 'Not the defect.' },
        { text: 'Export of cholesterol from the lysosome', why: 'That is Niemann-Pick C.' },
        { text: 'Endocytosis at the plasma membrane', why: 'Not the defect.' },
      ],
      answer: 1,
      explanation: 'No **M6P** tag → enzymes are **secreted** (high plasma levels) instead of reaching lysosomes.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Sandhoff disease is more severe than Tay-Sachs because:',
      choices: [
        { text: 'It affects only Hex B', why: 'Hex A is also lost.' },
        { text: 'The defective β subunit is shared by Hex A and Hex B, so both enzymes are lost', why: 'Correct. GM2 and globoside both accumulate.' },
        { text: 'It is X-linked', why: 'It is autosomal recessive.' },
        { text: 'It causes storage only in the spleen', why: 'Neurons are the main target.' },
        { text: 'It involves the GM2 activator protein', why: 'Activator defects cause the AB variant.' },
      ],
      answer: 1,
      explanation: '**HEXB (β)** defect → loss of Hex A (αβ) and Hex B (ββ) → **GM2 + globoside**; may add organomegaly.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which therapy for lysosomal storage diseases is most likely to reach the brain?',
      choices: [
        { text: 'Standard IV enzyme replacement therapy', why: 'Large proteins don\'t cross the BBB.' },
        { text: 'Oral small-molecule pharmacological chaperones', why: 'Correct. Small and lipophilic enough to cross the BBB.' },
        { text: 'Splenectomy', why: 'Removes a storage organ; no CNS effect.' },
        { text: 'Blood transfusion', why: 'Supportive only.' },
        { text: 'Bisphosphonates', why: 'For bone disease.' },
      ],
      answer: 1,
      explanation: 'Chaperones are oral, stable and **cross the BBB** (target > 10% residual brain activity). Stem cell and gene therapy also reach the CNS via microglia.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 7-month-old boy of Ashkenazi Jewish descent is losing milestones: he no longer sits or reaches for toys. He startles dramatically to noises. Fundoscopy shows a cherry-red spot at each macula. Liver and spleen are not enlarged. Which substance accumulates in his neurons?',
      choices: [
        { text: 'Sphingomyelin', why: 'Niemann-Pick A also gives a cherry-red spot but with marked hepatosplenomegaly.' },
        { text: 'GM2 ganglioside', why: 'Correct. Tay-Sachs.' },
        { text: 'Glucocerebroside', why: 'Gaucher: visceral and bone, usually no cherry-red spot.' },
        { text: 'Sulfatide', why: 'MLD: demyelination, no cherry-red spot.' },
        { text: 'Heparan sulfate', why: 'MPS: coarse facies, organomegaly.' },
      ],
      answer: 1,
      explanation: 'Regression + **exaggerated startle** + **cherry-red macula** + **no organomegaly** = **Tay-Sachs (GM2)**.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 16-year-old boy has episodic burning pain in his hands and feet during fevers and exercise, poor heat tolerance with little sweating, and dark red papules on his lower trunk. Urinalysis shows proteinuria. Slit-lamp exam shows whorl-like corneal opacities. His maternal uncle died of kidney failure at 45. Which enzyme is deficient?',
      choices: [
        { text: 'α-Galactosidase A', why: 'Correct. Fabry disease (X-linked).' },
        { text: 'Glucocerebrosidase', why: 'Gaucher: spleen, cytopenias, bone.' },
        { text: 'Hexosaminidase A', why: 'Tay-Sachs: infantile neurodegeneration.' },
        { text: 'Arylsulfatase A', why: 'MLD: demyelination.' },
        { text: 'Iduronate-2-sulfatase', why: 'Hunter: coarse facies, organomegaly.' },
      ],
      answer: 0,
      explanation: 'Acroparesthesias + hypohidrosis + angiokeratomas + proteinuria + cornea verticillata + affected maternal uncle = **Fabry**.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 12-year-old girl has fatigue, easy bruising and a massively enlarged spleen. Hb is 9.1 g/dL and platelets are 68,000/μL. She has episodes of severe bone pain, and a femur x-ray shows an Erlenmeyer flask deformity. Bone marrow shows macrophages with "crumpled tissue paper" cytoplasm. Her grandfather developed Parkinson disease at 58. Which is the first-line treatment?',
      choices: [
        { text: 'Enzyme replacement with recombinant glucocerebrosidase', why: 'Correct. Standard Gaucher therapy.' },
        { text: 'Hematopoietic stem cell gene therapy with ARSA', why: 'That is Lenmeldy for MLD.' },
        { text: 'Migalastat', why: 'A chaperone for Fabry.' },
        { text: 'Ketogenic diet', why: 'For GLUT1 deficiency.' },
        { text: 'No treatment exists', why: 'ERT and SRT are effective in non-neuronopathic Gaucher.' },
      ],
      answer: 0,
      explanation: '**Gaucher type 1**: HSM, cytopenias, bone crises, Erlenmeyer flask, Gaucher cells. **ERT** is standard (SRT with eliglustat is an alternative). GBA variants also raise **Parkinson** risk.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 4-month-old has feeding difficulty, a protuberant abdomen with massive hepatosplenomegaly and developmental regression. Fundoscopy shows a cherry-red macula. Bone marrow aspirate shows foamy, lipid-laden macrophages. Which substrate is stored?',
      choices: [
        { text: 'GM2 ganglioside', why: 'Tay-Sachs has a cherry-red spot but no organomegaly.' },
        { text: 'Sphingomyelin', why: 'Correct. Niemann-Pick type A.' },
        { text: 'Glucocerebroside', why: 'Gaucher cells look like crumpled tissue paper; infantile Gaucher lacks a cherry-red spot.' },
        { text: 'Dermatan sulfate', why: 'MPS: coarse facies, dysostosis.' },
        { text: 'Cholesterol (transport defect)', why: 'Niemann-Pick C: later onset, gaze palsy.' },
      ],
      answer: 1,
      explanation: 'Cherry-red macula **plus massive HSM and foam cells** = **Niemann-Pick A (sphingomyelinase)**.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'An 11-year-old girl has declining school performance, clumsiness, slurred speech and difficulty looking up and down (horizontal gaze is intact). She had prolonged neonatal jaundice and has a mildly enlarged spleen. Which defect is most likely?',
      choices: [
        { text: 'Sphingomyelinase deficiency', why: 'NP A is infantile and fatal early; NP B lacks this neurologic picture.' },
        { text: 'NPC1 cholesterol transporter defect', why: 'Correct. Niemann-Pick C: vertical supranuclear gaze palsy.' },
        { text: 'Hexosaminidase A deficiency', why: 'Juvenile Tay-Sachs lacks splenomegaly and the gaze palsy pattern.' },
        { text: 'Arylsulfatase A deficiency', why: 'MLD: motor regression with neuropathy; no splenomegaly.' },
        { text: 'GLUT1 deficiency', why: 'Seizures in infancy; no splenomegaly.' },
      ],
      answer: 1,
      explanation: 'Ataxia, cognitive decline, **vertical supranuclear gaze palsy**, splenomegaly (often neonatal cholestasis) = **Niemann-Pick C (NPC1)**.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 2-year-old boy who walked at 13 months now falls frequently and has lost the ability to walk. Reflexes are diminished, and nerve conduction studies show slowing. MRI shows symmetric periventricular white-matter abnormalities. Urine sulfatides are elevated. Which therapy is FDA-approved and best addresses the cause?',
      choices: [
        { text: 'Ex vivo hematopoietic stem-cell gene therapy with functional ARSA', why: 'Correct. Lenmeldy for MLD.' },
        { text: 'Agalsidase beta infusions', why: 'ERT for Fabry.' },
        { text: 'Eliglustat', why: 'SRT for Gaucher.' },
        { text: 'Ivacaftor', why: 'CFTR potentiator.' },
        { text: 'Carnitine', why: 'For primary carnitine deficiency.' },
      ],
      answer: 0,
      explanation: 'Motor regression with **central + peripheral demyelination** and **urinary sulfatides** = **MLD (arylsulfatase A)** → **Lenmeldy** gene therapy.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 6-year-old boy has coarse facial features, hepatosplenomegaly, stiff joints, hearing loss, hyperactive and aggressive behavior, and firm ivory-colored papules over his scapulae. His corneas are clear. Urine shows increased heparan and dermatan sulfate. His maternal uncle had similar features. Which enzyme is deficient?',
      choices: [
        { text: 'α-L-Iduronidase', why: 'Hurler: corneal clouding, AR.' },
        { text: 'Iduronate-2-sulfatase', why: 'Correct. Hunter syndrome (MPS II, X-linked).' },
        { text: 'Arylsulfatase A', why: 'MLD.' },
        { text: 'GlcNAc-1-phosphotransferase', why: 'I-cell: corneal clouding, gingival hyperplasia, high plasma enzymes.' },
        { text: 'Hexosaminidase A', why: 'Tay-Sachs.' },
      ],
      answer: 1,
      explanation: '**Clear corneas + X-linked + ivory papules** = **Hunter (IDS)**. Confirm with **IDS assay in leukocytes**.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'An 8-month-old has coarse facial features, gingival hyperplasia, restricted joint movement, clouded corneas and psychomotor delay. Plasma activities of several lysosomal hydrolases are markedly ELEVATED, while cultured fibroblasts contain large inclusion bodies. Which process is defective?',
      choices: [
        { text: 'Lysosomal acidification', why: 'Not the defect; enzymes would still be targeted.' },
        { text: 'Mannose-6-phosphate tagging of lysosomal enzymes in the Golgi', why: 'Correct. I-cell disease.' },
        { text: 'α-L-Iduronidase activity alone', why: 'Hurler: only one enzyme low; plasma enzymes not elevated.' },
        { text: 'Cholesterol export from lysosomes', why: 'Niemann-Pick C.' },
        { text: 'Peroxisomal VLCFA import', why: 'X-ALD.' },
      ],
      answer: 1,
      explanation: 'No **M6P** tag → hydrolases are **secreted** (high plasma levels) and lysosomes fill with inclusions: **I-cell disease**, Hurler-like, fatal by ~10.',
      omm: false,
    },
  ],
}
