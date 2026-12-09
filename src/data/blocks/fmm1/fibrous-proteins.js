// Source: FMM1/Biochemistry.zip › Fibrous Proteins-DSR (Thursday, 8-13 8am).pptx — Robert Bateman (28 slides)
// Content marked beyondLecture is board-standard material not on the slides.
// Patient photos (slides 6, 16, 18, 19) intentionally not reproduced.

const colSvg = `
<svg viewBox="0 0 680 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Collagen synthesis: inside the fibroblast, translation of pre-pro-alpha chains, hydroxylation of proline and lysine needing vitamin C, glycosylation, triple helix formation from the C-terminus, secretion; outside the cell, propeptide cleavage, fibril assembly and lysyl oxidase cross-linking needing copper; diseases mapped to each step">
<style>
.cl-t{fill:var(--ink);font-size:13px;font-weight:700}
.cl-s{fill:var(--muted);font-size:11px}
.cl-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.cl-d{fill:var(--c1);font-size:11px;font-weight:700}
.cl-box{stroke:var(--line);stroke-width:1.2}
</style>
<defs><marker id="cl-a" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 Z" fill="var(--ink)"/></marker></defs>
<text class="cl-t" x="340" y="18" text-anchor="middle">Collagen synthesis: where each disease strikes</text>
<rect x="14" y="30" width="652" height="236" rx="12" fill="none" stroke="var(--line)" stroke-dasharray="6 4"/>
<text class="cl-s" x="26" y="46">INSIDE THE FIBROBLAST</text>
<rect class="cl-box" x="30" y="56" width="400" height="38" rx="8" fill="var(--fill1)"/>
<text class="cl-b" x="42" y="72">1. Translation on RER → pre-pro-α chains</text>
<text class="cl-s" x="42" y="87">Gly-X-Y repeats (X often Pro, Y often Hyp/Hyl); signal peptide removed</text>
<text class="cl-d" x="446" y="80">OI (Gly substitutions)</text>
<line x1="230" y1="94" x2="230" y2="104" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#cl-a)"/>
<rect class="cl-box" x="30" y="106" width="400" height="38" rx="8" fill="var(--fill2)"/>
<text class="cl-b" x="42" y="122">2. Hydroxylation of Pro and Lys (ER lumen)</text>
<text class="cl-s" x="42" y="137">prolyl/lysyl hydroxylase: Fe²⁺, O₂, α-KG, vitamin C (ascorbate)</text>
<text class="cl-d" x="446" y="122">Scurvy (vitamin C)</text>
<text class="cl-s" x="446" y="137">EDS kyphoscoliotic (lysyl hydroxylase)</text>
<line x1="230" y1="144" x2="230" y2="154" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#cl-a)"/>
<rect class="cl-box" x="30" y="156" width="400" height="30" rx="8" fill="var(--fill1)"/>
<text class="cl-b" x="42" y="175">3. Glycosylation of hydroxylysine (glucose, galactose)</text>
<line x1="230" y1="186" x2="230" y2="196" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#cl-a)"/>
<rect class="cl-box" x="30" y="198" width="400" height="38" rx="8" fill="var(--fill3)"/>
<text class="cl-b" x="42" y="214">4. Triple helix forms → procollagen (ER/Golgi)</text>
<text class="cl-s" x="42" y="229">starts at C-terminal propeptides (disulfides), zips toward N</text>
<text class="cl-d" x="446" y="214">OI (helix can't fold)</text>
<text class="cl-s" x="446" y="229">C-terminal mutations: more severe</text>
<text class="cl-s" x="244" y="256">5. Secretion of procollagen (vesicles)</text>
<line x1="230" y1="236" x2="230" y2="286" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#cl-a)"/>
<text class="cl-s" x="26" y="284">OUTSIDE THE CELL</text>
<rect class="cl-box" x="30" y="290" width="400" height="38" rx="8" fill="var(--fill4)"/>
<text class="cl-b" x="42" y="306">6. Procollagen peptidases cleave N- and C-propeptides</text>
<text class="cl-s" x="42" y="321">→ tropocollagen (insoluble) self-assembles into fibrils</text>
<text class="cl-d" x="446" y="314">EDS (some types)</text>
<line x1="230" y1="328" x2="230" y2="338" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#cl-a)"/>
<rect class="cl-box" x="30" y="340" width="400" height="38" rx="8" fill="var(--fill5)"/>
<text class="cl-b" x="42" y="356">7. Lysyl oxidase cross-links (Cu²⁺)</text>
<text class="cl-s" x="42" y="371">Lys/Hyl → aldehydes (allysine) → covalent, IRREVERSIBLE</text>
<text class="cl-d" x="446" y="356">Menkes / copper deficiency</text>
<text class="cl-s" x="446" y="371">lathyrism (BAPN)</text>
<text class="cl-s" x="340" y="404" text-anchor="middle">Collagens I (bone, skin), II (cartilage), III (vessels), IV (basement membrane) all follow this route</text>
</svg>`

export default {
  summary: [
    '**Fibrous proteins** are long, repetitive, insoluble and **cross-linked** for tensile strength. **α-Keratin:** α-helical coiled-coils assembled into **intermediate filaments**, cross-linked by **disulfides**. **KRT5/KRT14** mutations → **epidermolysis bullosa simplex** (skin blisters with minor trauma).',
    '**Collagen** (type I is the most abundant protein in mammals) is a **triple helix** of three left-handed α chains with **Gly-X-Y** repeats. **Glycine every 3rd residue** is the only residue small enough for the helix core. Stability needs **hydroxyproline** (prolyl hydroxylase: **vitamin C, Fe²⁺**) and **lysyl oxidase** cross-links (**copper**), which are **irreversible**.',
    '**Osteogenesis imperfecta** (mostly **COL1A1/COL1A2**, AD): **brittle bones**, **blue sclerae**, hearing loss, dental problems, loose joints. Milder form = **less** normal collagen (null allele); severe form = **glycine substitutions** → abnormal helix. Can mimic **child abuse**. Treat with **bisphosphonates**.',
    '**Ehlers-Danlos:** **classic** (type **V** collagen) → stretchy skin, hypermobile joints, easy bruising, atrophic scars. **Vascular** (type **III**) → **arterial dissection/rupture**, the most lethal form.',
    '**Elastin** recoils through the **hydrophobic effect**: hydrophobic segments exposed by stretch collapse back. It is cross-linked by lysyl oxidase (**desmosine**) and lasts ~70 years. **α1-Antitrypsin** (a **serpin**) protects elastin from **neutrophil elastase**. Misfolded AAT gets stuck in the **liver ER** (cirrhosis), leaving lungs unprotected (**panacinar emphysema**, worse with smoking).',
  ],
  sections: [
    {
      id: 'keratin',
      title: 'α-Keratin and keratinopathies',
      nodes: [
        {
          type: 'p',
          text: 'The design rule for all three proteins is the same. A long chain gets strength by **winding** (like rope) and **cross-linking** (like welding the strands). Keratin uses α-helices and **disulfide** bonds; collagen uses a special triple helix and **lysine-derived** cross-links; elastin uses random coils and lysine cross-links to make a **spring**.',
        },
        {
          type: 'table',
          title: 'Keratin classes (all insoluble, all epithelial)',
          head: ['Class', 'Where'],
          rows: [
            ['**Simple**', 'Embryonic and **one-layered epithelia**: liver, intestine, glandular secretory cells'],
            ['**Barrier**', '**Epidermis** of the skin'],
            ['**Structural**', '**Hair and nails**'],
          ],
        },
        {
          type: 'list',
          title: 'Assembly into an intermediate filament',
          items: [
            'Each chain: a long **α-helix** with globular head and tail domains.',
            'Two chains wind **in parallel** into a **coiled-coil dimer** (one type I + one type II keratin).',
            'Two dimers align **antiparallel** and **staggered** → tetramer → **protofilament**.',
            '**Eight protofilaments** → one **intermediate filament** (~10 nm: between actin microfilaments and microtubules in size).',
            'Because the dimers are antiparallel, the filament has **no polarity**, so (unlike actin and microtubules) no motor proteins walk along it.',
          ],
        },
        { type: 'slide', n: 4, caption: 'α-Keratin superstructure: helix → coiled-coil dimer → antiparallel tetramer → protofilament → intermediate filament.', identify: ['α-helical rod domain', 'Parallel chains in the dimer', 'Antiparallel dimers in the tetramer', 'Staggered alignment', 'Intermediate filament'] },
        {
          type: 'p',
          text: '**Disulfide cross-links** between **cysteine** residues make keratin hard. Hair and nails are especially cysteine-rich. Disulfides are **reversible**: a permanent wave reduces them, reshapes the hair, and re-oxidizes them in the new position.',
        },
        { type: 'slide', n: 5, caption: 'Disulfide cross-links: reduce, curl, re-oxidize.', identify: ['S–S bonds between keratin chains', 'Reduction → free –SH', 'Re-oxidation in a new position'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Arsenic in hair',
          text: 'Keratin\'s many **thiol (–SH)** groups bind **arsenic** and **heavy metals**, so **hair and nail** levels reveal chronic exposure. (Arsenic binds the same –SH groups on **lipoic acid** to poison PDH; see the TCA lecture.) Chronic arsenic also gives **Mees lines** on nails.',
        },
        {
          type: 'p',
          text: '**Keratinopathies** all produce **tissue fragility**, because keratin filaments give epithelial cells their mechanical resilience. **Epidermolysis bullosa simplex (EBS)** results from mutations in **KRT5** or **KRT14**, the keratin pair of **basal keratinocytes**. Basal cells rupture under friction → **blisters** from minor trauma (hands and feet).',
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Where the blister forms tells you the protein',
          text: 'EBS splits **within the basal keratinocyte** (intraepidermal, so usually heals without scarring). Junctional EB (laminin-332) splits in the lamina lucida; dystrophic EB (**type VII collagen**, anchoring fibrils) splits below the basement membrane and **scars**. Pemphigus (anti-desmoglein) and bullous pemphigoid (anti-hemidesmosome) are the autoimmune versions.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'collagen-structure',
      title: 'Collagen structure',
      nodes: [
        {
          type: 'p',
          text: 'Collagen is a **triple helix**, very different from keratin\'s α-helix. Each α chain (here "α chain" just means one subunit, not an α-helix) is a **left-handed helix with 3 residues per turn**. Three chains wind around each other into a rope. The center of that rope is so crowded that only **glycine** (side chain = H) fits there, so **every third residue is Gly**: **(Gly-X-Y)ₙ**. **Proline** at X and **hydroxyproline** at Y make the chain stiff and kinked in the right shape.',
        },
        {
          type: 'list',
          items: [
            '**Type I** collagen: ~300 kDa rod, ~3,000 Å long and only ~15 Å thick; each chain ~1,000 amino acids. (Type I = two α1 + one α2.)',
            'Molecules line up **staggered** in fibrils and are cross-linked; the stagger produces **cross-striations** (~67 nm banding) on EM.',
            'Made mainly by **fibroblasts**, also smooth muscle and epithelial cells.',
            'Tight wrapping gives **tensile strength greater than steel wire** of equal cross-section.',
          ],
        },
        { type: 'slide', n: 9, caption: 'Hierarchy: Gly-X-Y chain → triple helix → staggered molecules → fibril.', identify: ['Gly-X-Y sequence', 'α chain', 'Triple helix (1.4 nm)', '300 nm molecule', '67 nm banding in the fibril'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Hydroxylation: why vitamin C matters',
          text: '**Prolyl and lysyl hydroxylases** add –OH to Pro and Lys in the **ER**, using **O₂, α-ketoglutarate, Fe²⁺** and **ascorbate (vitamin C)** to keep the iron reduced. **Hydroxyproline** stabilizes the triple helix (the lecture credits **hydrogen bonding** between strands). **Hydroxylysine** can hydrogen-bond, be **glycosylated**, and serve as a cross-link site. Without vitamin C, under-hydroxylated chains **can\'t form stable triple helices** and are degraded inside the cell: **scurvy** (bleeding gums, perifollicular hemorrhages, corkscrew hairs, poor wound healing).',
        },
        { type: 'slide', n: 10, caption: 'Prolyl and lysyl hydroxylase reactions.', identify: ['Proline → 4-hydroxyproline', 'Lysine → 5-hydroxylysine', 'Cofactors: Fe²⁺, ascorbate, α-ketoglutarate, O₂', 'Succinate + CO₂ released'] },
        {
          type: 'p',
          text: '**Cross-linking:** outside the cell, **lysyl oxidase**, a **copper**-containing enzyme, oxidizes certain lysine and hydroxylysine side chains to **aldehydes (allysine)**. These react with neighboring lysines (Schiff base) or each other (aldol) to form **covalent cross-links between molecules**. Unlike disulfides, these cross-links are **not reversible**. Accumulating cross-links make aging connective tissue **stiffer and more brittle**.',
        },
        { type: 'slide', n: 11, caption: 'Lysyl oxidase (Cu) makes allysine, which forms cross-links.', identify: ['Lysine residue', 'Lysyl oxidase (Cu²⁺)', 'Allysine (aldehyde)', 'Schiff base cross-link'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Copper and lysyl oxidase',
          text: '**Copper deficiency** or **Menkes disease** (X-linked **ATP7A** defect, impaired Cu absorption) → weak lysyl oxidase → fragile vessels and bone, **brittle "kinky" hair**, hypotonia, neurodegeneration in infant boys. **Lathyrism** (β-aminopropionitrile from sweet peas) inhibits lysyl oxidase.',
          beyondLecture: true,
        },
        { type: 'slide', n: 13, caption: 'Common collagen types and where they are.', identify: ['I: skin, bone, tendon, vessels, cornea', 'II: cartilage, disc, vitreous', 'III: vessels, skin, muscle', 'IV: basement membrane', 'IX, XII: fibril-associated'] },
        {
          type: 'table',
          title: 'Collagen types to know',
          head: ['Type', 'Class', 'Location', 'Disease link'],
          rows: [
            ['**I**', 'Fibril-forming (most abundant)', '**Bone**, skin, **tendon**, vessels, **cornea**, dentin', '**Osteogenesis imperfecta**'],
            ['**II**', 'Fibril-forming', '**Cartilage**, intervertebral disc (nucleus), **vitreous**', 'Some chondrodysplasias, Stickler (beyond)'],
            ['**III**', 'Fibril-forming', '**Blood vessels**, skin, muscle; reticular fibers; early granulation tissue', '**Vascular EDS**'],
            ['**IV**', 'Network-forming', '**Basement membrane**', '**Alport** syndrome, **Goodpasture** (beyond)'],
            ['**V**', 'Fibril-forming (minor, regulates type I fibril size)', 'With type I', '**Classic EDS**'],
            ['VIII', 'Network-forming', 'Corneal and vascular endothelium', '—'],
            ['IX, XII', 'Fibril-associated', 'Cartilage (IX); tendon, ligaments (XII)', '—'],
          ],
        },
        { type: 'callout', variant: 'mnemonic', title: '"Be (So Totally) Cool, Read Books"', text: '**I – Bone** (and skin, tendon) · **II – Cartilage** · **III – Reticulin** (vessels, granulation tissue) · **IV – Basement membrane** ("under the floor").', beyondLecture: true },
      ],
    },
    {
      id: 'synthesis',
      title: 'Collagen biosynthesis (supplemental)',
      nodes: [
        { type: 'svg', title: 'Synthesis steps and the diseases at each', svg: colSvg },
        {
          type: 'table',
          title: 'Steps by location',
          head: ['Location', 'Process'],
          rows: [
            ['**Rough ER**', 'Synthesis of **pre-procollagen**; signal sequence directs the chain into the ER lumen and is removed (→ pro-α chain).'],
            ['**ER lumen**', '**Hydroxylation** of Pro and Lys (vitamin C); **glycosylation** of selected hydroxylysines.'],
            ['**ER lumen and Golgi**', 'Three pro-α chains align; **disulfide bonds in the C-terminal propeptides** start **triple helix** formation → **procollagen**. (The slide says "tropocollagen" here; tropocollagen is the molecule left *after* the propeptides are cut off outside the cell.)'],
            ['**Secretory vesicle**', 'Procollagen packaged and **exocytosed**.'],
            ['**Extracellular**', '**Procollagen peptidases** cut off the N- and C-terminal propeptides → tropocollagen → **self-assembly into fibrils** → **lysyl oxidase** cross-links → fibers.'],
          ],
        },
        { type: 'slide', n: 27, caption: 'Intracellular steps 1–6; assembly begins at the C-terminus.', identify: ['① Transcription of pro-α1 and pro-α2', '② Translation on RER', '③ Hydroxylation', '④ Glycosylation', '⑤ C-terminal disulfides start assembly', '⑥ Procollagen triple helix'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why C-terminal mutations are worse',
          text: 'The triple helix **zips from the C-terminus toward the N-terminus**. A glycine substitution near the C-terminus interrupts folding early, so most of the helix is abnormal; the slowed folding also leaves chains exposed to the hydroxylases and glycosylating enzymes for longer (over-modified). A mutation near the N-terminus leaves most of the helix intact. That is why **C-terminal OI mutations are typically more severe (often lethal)**.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'oi',
      title: 'Osteogenesis imperfecta',
      nodes: [
        {
          type: 'p',
          text: 'OI is a **collagenopathy**, usually from mutations in **type I collagen (COL1A1 or COL1A2)**, mostly **autosomal dominant** (inherited or new mutations). Bone with too little or defective type I collagen can\'t resist bending forces, and resorption by osteoclasts outpaces osteoblast formation → **fragile bones**.',
        },
        {
          type: 'table',
          title: 'Two mechanisms (lecture classes)',
          head: ['', 'Class I (milder, more common)', 'Class II (severe)'],
          rows: [
            ['Mutation', '**Gene deletion / null allele** (e.g., premature stop)', '**Amino acid substitutions, usually for glycine**'],
            ['Effect', '**Less** collagen, but what is made is **normal** (quantitative)', 'Bulky residue in the helix core → **steric problems, unstable abnormal collagen** (qualitative)'],
            ['Why severity differs', 'Half the normal amount still forms normal helices', 'Mutant chains get incorporated into helices with normal chains and **ruin them** (dominant negative)'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Dominant negative math',
          text: 'Type I collagen = **two α1 + one α2**. If one COL1A1 allele makes a glycine-substituted α1, each molecule draws two α1 chains, so only **(½)² = ¼** of molecules are fully normal. A null allele instead just halves the amount of normal molecules. **A bad protein is worse than no protein** when it poisons a multimer.',
          beyondLecture: true,
        },
        {
          type: 'list',
          title: 'Features (incidence ~1 in 12,000; ~15 types; type 1 most common and mildest)',
          items: [
            '**Brittle bones** (multiple fractures, often with minimal trauma) and **brittle teeth** (**dentinogenesis imperfecta**: opalescent, fragile).',
            '**Blue sclerae**: thin collagen-poor sclera lets the underlying **choroid** show through.',
            '**Early hearing loss** (conductive from ossicle fractures/abnormal ossicles).',
            '**Loose joints**, **easy bruising**, **thin smooth skin**, **excessive perspiration**.',
            '**Cardiac valve regurgitation**, respiratory problems (chest wall deformity).',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'OI vs child abuse',
          text: 'Multiple fractures in different healing stages in a child raise concern for **non-accidental trauma**. Look for **blue sclerae, dental problems, hearing loss, family history** and fractures from trivial force. The lecture notes families should **carry documentation of the diagnosis** to avoid wrongful accusations in emergency rooms.',
        },
        {
          type: 'list',
          title: 'Management',
          items: [
            '**Bisphosphonates** in children: inhibit **osteoclasts** → ↑ bone mass and strength.',
            '**Calcium and vitamin D**, a professionally designed **exercise** program, weight management.',
            'Fracture care and orthopedic support (rodding), hearing aids, dental care (beyond lecture).',
          ],
        },
      ],
    },
    {
      id: 'eds',
      title: 'Ehlers-Danlos syndrome',
      nodes: [
        {
          type: 'p',
          text: 'EDS is a group of inherited defects in the **synthesis or assembly of fibrillar collagen**. The single-gene mutation may be in a **collagen gene** itself or in a **collagen-processing enzyme**. Weak collagen in skin, ligaments and vessels → **stretchable skin, hypermobile joints, fragile tissue**.',
        },
        {
          type: 'table',
          title: 'EDS forms',
          head: ['Form', 'Defect', 'Features', 'Risk'],
          rows: [
            ['**Classic**', '**Type V collagen** (COL5A1/A2) most commonly', '**Hyperextensible skin**, **hypermobile joints**, **easy bruising**, **atrophic ("cigarette-paper") scars**', 'Joint dislocations, poor wound healing. Treat pain; physical therapy'],
            ['**Vascular** (~5% of EDS)', '**Type III collagen** (COL3A1)', '**Thin, pinched nose**, **prominent eyes**, **lobeless ears**, thin translucent skin with visible veins; less joint laxity', '**Arterial dissection, rupture, aneurysm** (also bowel and uterine rupture): **the most lethal form**'],
            ['Hypermobile (beyond lecture)', 'Gene unknown', 'Joint hypermobility and pain; skin less involved', 'Most common form overall'],
            ['Kyphoscoliotic (beyond lecture)', '**Lysyl hydroxylase** (PLOD1)', 'Hypotonia, kyphoscoliosis, scleral fragility', '—'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Associations boards love',
          text: 'EDS is associated with **berry (saccular) aneurysms**, **aortic/arterial dissection** (vascular type), **mitral valve prolapse**, and **joint dislocations**. A young patient with spontaneous **colon or uterine rupture** or arterial dissection and thin translucent skin → **vascular EDS (type III collagen)**.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'elastin',
      title: 'Elastin and α1-antitrypsin deficiency',
      nodes: [
        {
          type: 'p',
          text: 'Elastin is the main protein of **elastic fibers** (lungs, large arteries, skin, elastic ligaments). It works like a rubber band, and the restoring force is the **hydrophobic effect**. Elastin has many **hydrophobic segments**. When stretched, these segments are pulled out into contact with water, which forces water into ordered cages (entropy ↓). When released, the hydrophobic segments **collapse back together**, releasing that water (entropy ↑). Recoil is driven by water, not by stored bond energy.',
        },
        {
          type: 'list',
          items: [
            'The gene codes **alternating hydrophilic and hydrophobic** regions. Hydrophilic regions are **lysine-rich** (cross-link sites); hydrophobic regions (Gly, Val, Ala, Pro) give elasticity.',
            '**Tropoelastin** is the **soluble** precursor secreted from the cell.',
            'Three molecules align in parallel; **lysyl oxidase** starts cross-linking, as in collagen. **2, 3 or 4 lysines** join; the 4-lysine cross-link is **desmosine** → a fibrous meshwork.',
            'Mature elastin is **insoluble, highly cross-linked** and very stable: **t½ about 70 years**. Damage is essentially permanent.',
          ],
        },
        { type: 'slide', n: 23, caption: 'Elastin: cross-linked random coils that stretch and recoil.', identify: ['Single elastin molecule', 'Desmosine cross-link', 'Allysine (modified lysine)', 'Relaxed vs stretched network'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Elastin\'s scaffold: fibrillin',
          text: 'Tropoelastin is deposited on a scaffold of **fibrillin-1** microfibrils. **Marfan syndrome** (FBN1, AD) → tall, long limbs, arachnodactyly, **lens subluxation (upward)**, **aortic root dilation/dissection**, MVP. **Williams syndrome** (7q11.23 deletion including ELN) → **supravalvular aortic stenosis**.',
          beyondLecture: true,
        },
        {
          type: 'p',
          text: '**α1-Antitrypsin (AAT)** is a **serine protease inhibitor (serpin)** made by the liver. Its main target is **neutrophil elastase** in the lung. Without enough AAT, elastase released by neutrophils digests **elastin in alveolar walls**, which are destroyed → **emphysema (COPD)**. Smoking makes it much worse (more neutrophils, and oxidants inactivate AAT).',
        },
        {
          type: 'list',
          items: [
            'Most disease alleles (e.g., **PiZ**) **misfold**, so AAT **aggregates in the hepatocyte ER** instead of being secreted.',
            '**Two consequences from one mutation:** **liver** – retained polymers injure hepatocytes → **hepatitis, cirrhosis**, risk of hepatocellular carcinoma; **lung** – low serum AAT → unopposed elastase → emphysema.',
            { text: 'Pattern: **panacinar** emphysema, **lower lobes**, at a **young age** (under 45), often in a nonsmoker or light smoker. Liver biopsy: **PAS-positive, diastase-resistant globules**. Inheritance: **codominant**.', beyondLecture: true },
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Smoking vs AAT emphysema',
          text: 'Smoking emphysema is **centriacinar**, **upper lobe**. AAT deficiency is **panacinar**, **lower lobe**, early onset, plus possible **liver disease**. Note: the Enzyme Kinetics lecture listed AAT as a competitive inhibitor; mechanistically it is a **serpin that traps elastase irreversibly** (a suicide substrate).',
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Why must glycine occupy every third position in the collagen α chain?',
      choices: [
        { text: 'It is the residue that gets hydroxylated', why: 'Proline and lysine are hydroxylated, not glycine.' },
        { text: 'It forms the disulfide cross-links', why: 'Cysteine forms disulfides; glycine has no thiol.' },
        { text: 'Its side chain (H) is the only one small enough to fit in the crowded center of the triple helix', why: 'Correct. Every third residue faces the helix axis.' },
        { text: 'It is the attachment site for glucose and galactose', why: 'Hydroxylysine is glycosylated.' },
        { text: 'It is oxidized by lysyl oxidase', why: 'Lysyl oxidase acts on lysine/hydroxylysine.' },
      ],
      answer: 2,
      explanation: 'Each Gly points into the core where the three chains meet. Any larger residue (the usual OI substitution) can\'t fit and **kinks the helix**.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which cofactors are required by prolyl hydroxylase during collagen synthesis?',
      choices: [
        { text: 'Copper and O₂', why: 'Copper is the lysyl oxidase cofactor.' },
        { text: 'Fe²⁺, ascorbate, α-ketoglutarate and O₂', why: 'Correct.' },
        { text: 'Biotin and ATP', why: 'Biotin is used by carboxylases.' },
        { text: 'Pyridoxal phosphate', why: 'PLP is for transaminases and glycogen phosphorylase.' },
        { text: 'NADPH and FAD', why: 'Not used by prolyl hydroxylase.' },
      ],
      answer: 1,
      explanation: 'Prolyl/lysyl hydroxylases are **Fe²⁺-dependent** dioxygenases using **α-KG and O₂**; **vitamin C** keeps iron reduced. Deficiency → **scurvy**.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which enzyme forms collagen cross-links, and what metal does it need?',
      choices: [
        { text: 'Prolyl hydroxylase; iron', why: 'Hydroxylates proline in the ER; doesn\'t cross-link.' },
        { text: 'Lysyl oxidase; copper', why: 'Correct. Extracellular; forms allysine aldehydes that cross-link.' },
        { text: 'Procollagen peptidase; zinc', why: 'Cleaves propeptides; it doesn\'t form cross-links.' },
        { text: 'Protein disulfide isomerase; none', why: 'Disulfides are used in keratin and the C-propeptides, not in mature collagen cross-links.' },
        { text: 'Transglutaminase; calcium', why: 'Cross-links fibrin and the cornified envelope, not collagen fibrils.' },
      ],
      answer: 1,
      explanation: '**Lysyl oxidase (Cu²⁺)** oxidizes lysine/hydroxylysine to aldehydes that form **irreversible** cross-links between tropocollagen molecules.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which statement about intermediate filaments made of keratin is correct?',
      choices: [
        { text: 'They have plus and minus ends like microtubules', why: 'Antiparallel dimers cancel polarity.' },
        { text: 'Antiparallel packing of dimers gives them no polarity', why: 'Correct.' },
        { text: 'They are made of globular subunits that hydrolyze GTP', why: 'That describes tubulin.' },
        { text: 'They are soluble proteins found mostly in plasma', why: 'Keratins are insoluble epithelial proteins.' },
        { text: 'They are held together by lysyl oxidase cross-links', why: 'Keratin uses disulfide cross-links.' },
      ],
      answer: 1,
      explanation: 'Parallel coiled-coil **dimers** pack **antiparallel** into tetramers, so the filament has **no direction**.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Mutations in KRT5 or KRT14 cause which disease?',
      choices: [
        { text: 'Osteogenesis imperfecta', why: 'Type I collagen.' },
        { text: 'Epidermolysis bullosa simplex', why: 'Correct. Basal keratinocyte fragility → blisters.' },
        { text: 'Vascular Ehlers-Danlos', why: 'Type III collagen.' },
        { text: 'Marfan syndrome', why: 'Fibrillin-1.' },
        { text: 'Alport syndrome', why: 'Type IV collagen.' },
      ],
      answer: 1,
      explanation: '**KRT5/KRT14** are the keratin pair of **basal keratinocytes**. Defects → cells rupture with friction → **intraepidermal blisters**.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The milder, more common class of osteogenesis imperfecta results from:',
      choices: [
        { text: 'Glycine substitutions producing abnormal collagen', why: 'That is the more severe class (dominant negative).' },
        { text: 'Gene deletion/null alleles producing less, but normal, type I collagen', why: 'Correct.' },
        { text: 'Type III collagen mutations', why: 'Vascular EDS.' },
        { text: 'Vitamin C deficiency', why: 'Scurvy is acquired.' },
        { text: 'Lysyl oxidase deficiency', why: 'Copper/Menkes-related.' },
      ],
      answer: 1,
      explanation: 'A null allele halves the amount, but the collagen made is normal. Glycine substitutions poison helices and are worse.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Why are the sclerae blue in osteogenesis imperfecta?',
      choices: [
        { text: 'Bilirubin deposition', why: 'Bilirubin makes sclerae yellow.' },
        { text: 'Thin, collagen-poor sclera lets the dark choroid show through', why: 'Correct.' },
        { text: 'Cyanosis from respiratory failure', why: 'Unrelated to sclera color.' },
        { text: 'Deposition of homogentisic acid', why: 'Alkaptonuria causes blue-black pigment in connective tissue (ochronosis), not OI.' },
        { text: 'Copper accumulation', why: 'Copper causes Kayser-Fleischer rings (Wilson).' },
      ],
      answer: 1,
      explanation: 'Type I collagen makes up the sclera; with less or defective collagen it is **thin**, and the **choroid** shows through.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Classic Ehlers-Danlos syndrome most commonly results from a defect in which collagen?',
      choices: [
        { text: 'Type I', why: 'Type I defects mostly cause OI.' },
        { text: 'Type II', why: 'Cartilage disorders.' },
        { text: 'Type III', why: 'Vascular EDS.' },
        { text: 'Type IV', why: 'Alport, basement membranes.' },
        { text: 'Type V', why: 'Correct.' },
      ],
      answer: 4,
      explanation: '**Classic EDS = type V** (COL5A1/A2). **Vascular EDS = type III** (COL3A1).',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'What provides most of the restoring force when a stretched elastic fiber recoils?',
      choices: [
        { text: 'Re-formation of disulfide bonds', why: 'Elastin uses lysine-derived cross-links, which do not break on stretching.' },
        { text: 'The hydrophobic effect: exposed hydrophobic segments collapse back together', why: 'Correct.' },
        { text: 'ATP-dependent motor proteins', why: 'Elastic recoil is passive.' },
        { text: 'Hydrogen bonds between hydroxyproline residues', why: 'Those stabilize collagen.' },
        { text: 'Electrostatic attraction of lysines', why: 'Lysines are cross-link sites, not the spring.' },
      ],
      answer: 1,
      explanation: 'Stretching exposes hydrophobic regions to water (ordered water, low entropy); relaxation buries them again. **Entropy of water drives recoil.**',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'α1-Antitrypsin primarily protects the lung by inhibiting:',
      choices: [
        { text: 'Trypsin from the pancreas', why: 'Despite the name, its main physiologic target is neutrophil elastase.' },
        { text: 'Neutrophil elastase', why: 'Correct. A serpin that protects alveolar elastin.' },
        { text: 'Collagenase from fibroblasts', why: 'Not its main target.' },
        { text: 'Lysyl oxidase', why: 'AAT doesn\'t inhibit cross-linking enzymes.' },
        { text: 'Cathepsin in lysosomes', why: 'Not the lung-relevant target.' },
      ],
      answer: 1,
      explanation: 'AAT (**serpin**) neutralizes **neutrophil elastase**; deficiency → alveolar wall destruction → **emphysema**.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Where does triple helix formation of procollagen begin?',
      choices: [
        { text: 'At the N-terminus, after propeptide cleavage outside the cell', why: 'Propeptide cleavage happens after the helix forms; assembly starts at the C-terminus.' },
        { text: 'At the C-terminal propeptides, initiated by disulfide bonds, inside the ER', why: 'Correct.' },
        { text: 'In the extracellular matrix, catalyzed by lysyl oxidase', why: 'Lysyl oxidase cross-links finished molecules.' },
        { text: 'In the cytosol on free ribosomes', why: 'Collagen is made on the RER.' },
        { text: 'In the nucleus', why: 'No protein folding there.' },
      ],
      answer: 1,
      explanation: '**C-terminal propeptides** align three chains (disulfides), then the helix zips toward the N-terminus. Hence **C-terminal mutations are more severe**.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which property distinguishes collagen cross-links from keratin cross-links?',
      choices: [
        { text: 'Collagen cross-links are disulfides', why: 'Keratin uses disulfides; collagen uses lysine-derived links.' },
        { text: 'Collagen cross-links are irreversible lysine/allysine-derived covalent bonds', why: 'Correct.' },
        { text: 'Collagen has no cross-links', why: 'Cross-links give collagen its tensile strength.' },
        { text: 'Keratin cross-links require copper', why: 'Disulfides form by oxidation without lysyl oxidase.' },
        { text: 'Both are reversed by reducing agents', why: 'Only disulfides are reduced; this is how hair perms work.' },
      ],
      answer: 1,
      explanation: '**Keratin: disulfides** (reversible). **Collagen and elastin: lysyl oxidase-derived** cross-links (**irreversible**), which accumulate with age.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 3-year-old boy is brought to the ED with a femur fracture after tripping on a rug. X-rays show two older healing rib fractures. His sclerae are blue-gray and his teeth are translucent and chipped. His father had "many broken bones as a kid" and now wears hearing aids. Which defect is most likely?',
      choices: [
        { text: 'Non-accidental trauma; no genetic defect', why: 'Blue sclerae, dental findings and an affected parent with hearing loss point to OI.' },
        { text: 'Mutation in COL1A1 or COL1A2', why: 'Correct. Osteogenesis imperfecta (AD).' },
        { text: 'Mutation in COL3A1', why: 'Vascular EDS: vessel rupture, not fractures.' },
        { text: 'Vitamin D deficiency (rickets)', why: 'Would show bowing and widened growth plates, not blue sclerae or dental changes.' },
        { text: 'Mutation in FBN1', why: 'Marfan: tall stature, lens dislocation, aortic disease.' },
      ],
      answer: 1,
      explanation: 'Fractures from trivial trauma + **blue sclerae** + **dentinogenesis imperfecta** + **AD** family history with **hearing loss** = **OI**. Always weigh against abuse, but these findings support OI.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 28-year-old woman has sudden severe abdominal pain. CT shows a dissecting splenic artery aneurysm. She has thin translucent skin with visible veins, a thin pinched nose, prominent eyes and earlobes that are absent. Her joints are only mildly hypermobile. A mutation in which gene is most likely?',
      choices: [
        { text: 'COL5A1', why: 'Classic EDS: stretchy skin and hypermobile joints, rarely arterial rupture.' },
        { text: 'COL3A1', why: 'Correct. Vascular EDS (type III collagen).' },
        { text: 'COL1A1', why: 'OI.' },
        { text: 'FBN1', why: 'Marfan: tall, arachnodactyly, aortic root dilation.' },
        { text: 'ATP7A', why: 'Menkes: infant boys with kinky hair.' },
      ],
      answer: 1,
      explanation: 'Arterial dissection/rupture + characteristic facies + thin translucent skin = **vascular EDS (type III collagen)**, the most lethal type.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 62-year-old man who lives alone and eats mostly crackers and canned meat has bleeding gums, corkscrew hairs and bruising around hair follicles on his legs. A wound from 2 months ago has not healed. Which step of collagen synthesis is impaired?',
      choices: [
        { text: 'Translation of pre-procollagen', why: 'Translation is unaffected by vitamin C.' },
        { text: 'Hydroxylation of proline and lysine', why: 'Correct. Scurvy: vitamin C is the hydroxylase cofactor.' },
        { text: 'Glycosylation of hydroxylysine', why: 'Downstream; not the primary vitamin C step.' },
        { text: 'Propeptide cleavage', why: 'Procollagen peptidases do not need vitamin C.' },
        { text: 'Lysyl oxidase cross-linking', why: 'Needs copper, not vitamin C.' },
      ],
      answer: 1,
      explanation: '**Vitamin C** keeps prolyl/lysyl hydroxylase iron reduced. Under-hydroxylated collagen forms **unstable** helices → fragile vessels and poor wound healing = **scurvy**.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 38-year-old nonsmoker has progressive dyspnea. CT shows panacinar emphysema in the lower lobes. Liver enzymes are mildly elevated, and a liver biopsy shows PAS-positive, diastase-resistant globules in hepatocytes. What explains both the lung and liver findings?',
      choices: [
        { text: 'Excess neutrophil elastase production', why: 'Elastase is normal; its inhibitor is missing.' },
        { text: 'A misfolded serpin retained in the hepatocyte ER, leaving too little in the circulation', why: 'Correct. α1-antitrypsin deficiency (e.g., PiZZ).' },
        { text: 'Type III collagen mutation', why: 'Would cause vascular fragility.' },
        { text: 'Smoking-induced centriacinar damage', why: 'He is a nonsmoker, and the pattern is panacinar/lower lobe.' },
        { text: 'Copper accumulation in liver and lung', why: 'Wilson disease affects liver and brain, not lungs.' },
      ],
      answer: 1,
      explanation: 'Misfolded **AAT polymers** accumulate in the **liver ER** (PAS+ globules → hepatitis/cirrhosis); low serum AAT leaves **elastase** unopposed → **panacinar, lower-lobe emphysema**.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'An 8-month-old boy has hypotonia, seizures, developmental regression and sparse, brittle, twisted hair. Serum copper and ceruloplasmin are low. Angiography shows tortuous arteries. Decreased activity of which collagen enzyme contributes to his vascular findings?',
      choices: [
        { text: 'Prolyl hydroxylase', why: 'Needs iron and vitamin C, not copper.' },
        { text: 'Lysyl oxidase', why: 'Correct. Copper-dependent; Menkes disease (ATP7A).' },
        { text: 'Procollagen N-peptidase', why: 'Zinc-dependent; a cause of some EDS types.' },
        { text: 'Lysyl hydroxylase', why: 'Iron/vitamin C dependent.' },
        { text: 'Glycosyltransferase', why: 'Not copper-dependent.' },
      ],
      answer: 1,
      explanation: '**Menkes:** X-linked defect in copper transport (ATP7A) → low Cu → weak **lysyl oxidase** → poor collagen/elastin cross-links → tortuous fragile vessels, plus kinky hair and neurodegeneration.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'Two families have osteogenesis imperfecta. In family A, a COL1A1 allele has a premature stop codon; in family B, a COL1A1 allele substitutes cysteine for a glycine. Family B is far more severely affected. What best explains this?',
      choices: [
        { text: 'The premature stop codon makes a toxic truncated protein', why: 'Nonsense alleles are usually degraded (null), producing less collagen, not toxic protein.' },
        { text: 'The substituted chains are incorporated into triple helices and disrupt them (dominant negative)', why: 'Correct. With two α1 per molecule, only ~¼ of molecules are normal.' },
        { text: 'Cysteine forms extra disulfide cross-links that strengthen bone', why: 'This would not make disease worse; the bulky residue disrupts the helix core.' },
        { text: 'Family B also lacks vitamin C', why: 'No evidence; the difference is the mutation type.' },
        { text: 'Family A is mosaic', why: 'Not implied.' },
      ],
      answer: 1,
      explanation: 'Null allele = **less** normal collagen (milder). **Glycine substitution** = abnormal chains poisoning most helices (**dominant negative**, severe).',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 22-year-old woman has velvety skin that stretches easily, joints that dislocate with minimal force, and wide, thin atrophic scars over her knees and forehead after minor cuts. She bruises easily. Her blood vessels have been normal. What is the most appropriate description of her condition?',
      choices: [
        { text: 'Classic EDS, often due to a type V collagen defect; managed with pain control and physical therapy', why: 'Correct.' },
        { text: 'Vascular EDS; needs surveillance for arterial rupture', why: 'Vascular EDS has thin translucent skin and less hyperextensibility; her features are classic.' },
        { text: 'Osteogenesis imperfecta; start bisphosphonates', why: 'No fractures, blue sclerae or hearing loss.' },
        { text: 'Scurvy; give vitamin C', why: 'No dietary history; scurvy doesn\'t cause hyperextensible skin.' },
        { text: 'Marfan syndrome; check the aortic root', why: 'Marfan doesn\'t cause hyperextensible skin or atrophic scars.' },
      ],
      answer: 0,
      explanation: '**Classic EDS (type V)**: hyperextensible skin, joint hypermobility, easy bruising, **atrophic scars**. Treatment is supportive: **pain management and PT**.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 16-year-old develops tense blisters on her palms and soles after a long hike. The blisters heal without scarring. Biopsy shows a split within the basal layer of the epidermis. A mutation in which protein family is most likely?',
      choices: [
        { text: 'Keratin (KRT5/KRT14)', why: 'Correct. Epidermolysis bullosa simplex.' },
        { text: 'Type VII collagen', why: 'Dystrophic EB: deeper split, scarring.' },
        { text: 'Desmoglein', why: 'Pemphigus is autoimmune and gives flaccid, suprabasal blisters.' },
        { text: 'Type I collagen', why: 'OI.' },
        { text: 'Elastin', why: 'Elastin defects don\'t cause friction blisters.' },
      ],
      answer: 0,
      explanation: 'Friction blisters that split **within basal keratinocytes** and heal without scars = **EBS** (keratin 5/14). Keratin = mechanical resilience of epithelial cells.',
      omm: false,
    },
  ],
}
