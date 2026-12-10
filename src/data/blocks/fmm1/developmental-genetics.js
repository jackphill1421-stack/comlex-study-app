// Source: FMM1/Genetics.zip › Developmental Genetics - Roark.pptx — Everett Roark, PhD (44 slides)
// Content marked beyondLecture is board-standard material not on the slides.
// Patient and celebrity photos (slides 14, 19, 25, 26, 28, 38) and cartoon images intentionally not reproduced.

const hoxSvg = `
<svg viewBox="0 0 680 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="HOX colinearity. HOX genes sit in clusters ordered 3-prime to 5-prime (paralog groups 1 to 13). 3-prime genes are expressed earlier and more anteriorly (head and neck); 5-prime genes later and more posteriorly (tail, distal limbs). Loss of a HOX gene usually makes that segment take on a more anterior identity, while ectopic expression of a posterior gene can make an anterior segment look posterior">
<style>
.hx-t{fill:var(--ink);font-size:13px;font-weight:700}
.hx-s{fill:var(--muted);font-size:11px}
.hx-b{fill:var(--ink);font-size:12px;font-weight:700}
</style>
<defs><marker id="hx-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker></defs>
<text class="hx-t" x="340" y="18" text-anchor="middle">HOX colinearity: gene order on the chromosome = body order</text>
<text class="hx-s" x="60" y="54">3′</text><text class="hx-s" x="612" y="54">5′</text>
<line x1="76" y1="50" x2="600" y2="50" stroke="var(--ink)"/>
<g>
<rect x="90" y="40" width="34" height="20" fill="#e85d5d"/><rect x="130" y="40" width="34" height="20" fill="#e88a5d"/><rect x="170" y="40" width="34" height="20" fill="#e8b45d"/><rect x="210" y="40" width="34" height="20" fill="#d9d35d"/>
<rect x="250" y="40" width="34" height="20" fill="#a8d35d"/><rect x="290" y="40" width="34" height="20" fill="#6fc76a"/><rect x="330" y="40" width="34" height="20" fill="#5dc7a3"/><rect x="370" y="40" width="34" height="20" fill="#5db8c7"/>
<rect x="410" y="40" width="34" height="20" fill="#5d93c7"/><rect x="450" y="40" width="34" height="20" fill="#6a6fd3"/><rect x="490" y="40" width="34" height="20" fill="#8f5dd3"/><rect x="530" y="40" width="34" height="20" fill="#b35dc7"/><rect x="570" y="40" width="30" height="20" fill="#c75d9c"/>
</g>
<text class="hx-s" x="107" y="76" text-anchor="middle">1</text><text class="hx-s" x="347" y="76" text-anchor="middle">7</text><text class="hx-s" x="585" y="76" text-anchor="middle">13</text>
<rect x="100" y="110" width="510" height="56" rx="28" fill="var(--fill5)" stroke="var(--ink)"/>
<rect x="110" y="118" width="80" height="40" rx="14" fill="#e85d5d" opacity="0.4"/><rect x="194" y="118" width="130" height="40" fill="#a8d35d" opacity="0.4"/><rect x="328" y="118" width="150" height="40" fill="#5d93c7" opacity="0.4"/><rect x="482" y="118" width="118" height="40" rx="14" fill="#b35dc7" opacity="0.4"/>
<text class="hx-s" x="150" y="186" text-anchor="middle">head/neck</text><text class="hx-s" x="259" y="186" text-anchor="middle">thorax</text><text class="hx-s" x="403" y="186" text-anchor="middle">lumbar</text><text class="hx-s" x="540" y="186" text-anchor="middle">sacral/tail</text>
<line x1="120" y1="206" x2="600" y2="206" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#hx-ar)"/>
<text class="hx-b" x="360" y="226" text-anchor="middle">3′ genes: earlier and more ANTERIOR → 5′ genes: later and more POSTERIOR (and distal limb)</text>
<text class="hx-s" x="360" y="244" text-anchor="middle">Activated by signals such as SHH and retinoic acid; HOXD13 → digits (synpolydactyly)</text>
</svg>`

export default {
  summary: [
    '**Definitions:** **determination** (commitment to a fate) precedes **differentiation** (the cell takes on its final shape and function); a **developmental field** is a group of cells interacting to build a structure; a **morphogen** specifies cell identity **by its concentration** (gradient).',
    '**Signaling molecules (mostly paracrine):** **Hedgehog** (SHH: midline/forebrain, neural tube ventral patterning, **limb ZPA** → anterior-posterior digit identity), **Wnt** (β-catenin; dorsal-ventral axis, brain, kidney, gonads; **APC** loss → cancer), **TGF-β superfamily** (including **BMPs**/GDFs; Smad signaling; **CDMP1** → brachydactyly C / Grebe dysplasia), **FGFs** (RTK signaling; **FGFR3** gain → **achondroplasia**), EGF, **retinoic acid**.',
    '**Transcription factors:** **homeobox** genes (**HOX**, PAX) encode a 60-amino-acid **homeodomain** (from a 180-bp homeobox) with a **helix-turn-helix** DNA-binding motif; **SOX** genes (prototype **SRY**); **GLI** (Hedgehog effectors).',
    '**HOX genes** are clustered and **colinear**: **3′ genes are expressed earlier and more anteriorly**, 5′ genes later and posteriorly; they set **anterior-posterior segment identity** and control proliferation, adhesion, apoptosis and migration. Mutations cause **homeotic transformations** (fly Ubx, Antennapedia) and human **synpolydactyly** (HOXD13).',
    '**Master control genes** are necessary and sufficient to build an organ: **PAX6** (eyeless in flies; **aniridia** in humans; ectopic expression grows eyes on fly legs/antennae). **Teratogens** disturb these programs; **thalidomide** (limb reduction/phocomelia) led to modern drug regulation (Frances Kelsey).',
  ],
  sections: [
    {
      id: 'concepts',
      title: 'From one cell to a body: key concepts',
      nodes: [
        {
          type: 'table',
          head: ['Term', 'Meaning'],
          rows: [
            ['**Determination**', 'A cell becomes **committed** to a particular fate (may still look unchanged)'],
            ['**Differentiation**', 'Changes in **shape and physiology** that produce the final cell type'],
            ['**Developmental field**', 'A set of cells that interact to form a developing structure (a field defect → several related malformations; beyond)'],
            ['**Morphogen**', 'A substance that specifies cell identity **as a function of its concentration**: cells read their position in a gradient'],
            ['**Induction** (beyond)', 'One tissue signals another to change fate (e.g., optic vesicle induces lens)'],
          ],
        },
        {
          type: 'p',
          text: 'Development uses three kinds of gene products: **signaling molecules** (ligands, mostly **paracrine**), their **receptors and signal-transduction pathways**, and **transcription factors** that switch on cell-type programs. Paracrine signaling suits development because it acts on **neighboring cells over short distances**, creating local gradients and boundaries; hormones in the blood would reach every cell equally.',
        },
        { type: 'slide', n: 11, caption: 'Paracrine induction: retina signals across a filter and induces surface ectoderm to form a lens.', identify: ['Lens ectoderm', 'Filter', 'Retinal tissue (inducer)', 'Diffusion of inducer'] },
      ],
    },
    {
      id: 'signals',
      title: 'Signaling families',
      nodes: [
        {
          type: 'table',
          head: ['Family', 'Receptor / pathway', 'Roles', 'Human disorders'],
          rows: [
            ['**Hedgehog** (Sonic, Indian, Desert)', 'Patched (PTCH) releases Smoothened (SMO) → **GLI** transcription factors (beyond detail)', 'Axis specification, ventral neural tube (**motor neurons**), **forebrain midline**, **limb A-P patterning** (ZPA)', '**Holoprosencephaly** (SHH loss), **Smith-Lemli-Opitz** (cholesterol needed for SHH), **Gorlin** (PTCH1: basal cell nevus syndrome), **Greig** cephalopolysyndactyly (GLI3), Rubinstein-Taybi'],
            ['**Wnt** (wingless + int1)', 'Frizzled → Disheveled → stops the **destruction complex** (incl. **APC**) → **β-catenin** enters the nucleus', 'Dorsal-ventral axis, brain, muscle, gonads, kidneys', '**APC** loss (FAP) and β-catenin activation → colon cancer'],
            ['**TGF-β superfamily** (TGF-β, **BMPs**, GDFs, activin, AMH)', 'Serine/threonine kinase receptors → **Smads**', 'Bone and cartilage (BMP), many tissues', '**CDMP1** (GDF5): heterozygous **brachydactyly type C**, homozygous **Grebe dysplasia**; FOP (ACVR1; beyond)'],
            ['**FGF**', '**Receptor tyrosine kinases** (FGFR1–4) → Ras/MAPK', 'Proliferation, migration, differentiation, especially **bone**; FGFR3 limits chondrocyte proliferation', '**FGFR3** gain: achondroplasia, hypochondroplasia, thanatophoric dysplasia; **FGFR2** gain: **Apert, Crouzon** (craniosynostosis)'],
            ['**EGF**', 'RTK (EGFR)', 'Proliferation', 'Cancer (EGFR mutations; beyond)'],
            ['**Retinoic acid**', 'Nuclear receptor (RAR)', 'A-P patterning, **activates HOX** genes', '**Isotretinoin** embryopathy (craniofacial, cardiac, CNS)'],
          ],
        },
        { type: 'slide', n: 13, caption: 'Patterning the limb: an SHH gradient from the posterior zone of polarizing activity (ZPA) sets digit identity.', identify: ['Zone of polarizing activity (posterior)', 'Low SHH → anterior digits (thumb side)', 'High/long SHH exposure → posterior digits'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why SHH problems hit the midline and the limbs',
          items: [
            '**Midline:** SHH from the prechordal plate and notochord splits the forebrain into two hemispheres and patterns the midface. Too little → **holoprosencephaly** (single ventricle, cyclopia/hypotelorism, single central incisor). Associations: **trisomy 13**, maternal diabetes, **Smith-Lemli-Opitz** (7-dehydrocholesterol reductase defect: SHH needs cholesterol attached to signal).',
            '**Limbs:** the **ZPA** in the posterior limb bud secretes SHH; ectopic anterior SHH → **preaxial polydactyly**.',
            '**Cancer:** constitutive Hedgehog signaling (PTCH1 loss) → **basal cell carcinoma** and medulloblastoma; **vismodegib** inhibits SMO (beyond).',
          ],
          beyondLecture: true,
        },
        { type: 'slide', n: 16, caption: 'Wnt signaling: without Wnt, β-catenin is destroyed; with Wnt, Frizzled/Disheveled block the destruction complex and β-catenin activates transcription.', identify: ['Destruction complex', 'Frizzled (Fz)', 'Disheveled (Dsh)', 'β-catenin in the nucleus'] },
        { type: 'slide', n: 22, caption: 'Signal transduction: FGF through a receptor tyrosine kinase; TGF-β through serine/threonine kinase receptors and Smads.', identify: ['FGF → RTK → Ras/MAPK', 'TGF-β → type II/I receptors → Smad'] },
        { type: 'slide', n: 24, caption: 'FGF receptors in the growth plate: FGFR3 is expressed as chondrocytes proliferate.', identify: ['Fgfr3 in proliferating chondrocytes', 'Fgfr1 in hypertrophic chondrocytes', 'Fgfr2 in osteoblasts'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'FGFR3: a brake on growth-plate chondrocytes',
          items: [
            '**Gain of function** (overactive brake) → **achondroplasia** (most common skeletal dysplasia; G380R; AD, mostly de novo, paternal age). Severe forms: thanatophoric dysplasia (lethal).',
            '**Loss of function** in mice → **overgrowth** of long bones (excess bone growth); in humans, CATSHL syndrome (tall stature, camptodactyly, hearing loss; beyond).',
            'Treatment: **vosoritide** (CNP analog) counteracts FGFR3 signaling (beyond).',
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Apert syndrome is FGFR2 overactivity, not FGFR3 underactivity',
          text: 'Slide 28 lists **Apert syndrome** under "FGFR3 under activity." Apert syndrome is caused by **gain-of-function mutations in FGFR2** (S252W or P253R), producing **craniosynostosis** (coronal), midface hypoplasia and **"mitten" syndactyly** of hands and feet. Remember: FGF receptor mutations behind skeletal dysplasias and craniosynostoses are almost all **gain of function** (FGFR3 → short limbs; FGFR2/FGFR1 → craniosynostosis: Apert, Crouzon, Pfeiffer).',
        },
      ],
    },
    {
      id: 'tf',
      title: 'Transcription factors: homeobox, HOX and master control genes',
      nodes: [
        {
          type: 'table',
          head: ['Class', 'Features', 'Examples'],
          rows: [
            ['**Homeobox genes**', 'Share a **180-bp homeobox** encoding a 60-aa **homeodomain**: a **helix-turn-helix** DNA-binding motif', '**HOX** (A–D clusters), **PAX** (paired box + homeodomain), many others'],
            ['**SOX genes**', 'HMG-box DNA-binding domain', 'Prototype **SRY** (testis determination), SOX9 (cartilage, testis)'],
            ['**GLI**', 'Zinc-finger transcription factors downstream of Hedgehog', 'GLI3 (Greig, Pallister-Hall)'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Homeodomain = helix-turn-helix (slide 33 says helix-loop-helix)',
          text: 'Slide 31 correctly describes the homeodomain as a **helix-turn-helix** motif; slide 33 and the figure on slide 32 call it "helix-loop-helix." These are **different** DNA-binding motifs: homeodomain proteins (HOX, PAX) use a **helix-turn-helix** in which the third (recognition) helix sits in the major groove, while **basic helix-loop-helix** (bHLH) proteins include MyoD and MYC. Board answer: **homeobox → helix-turn-helix**.',
        },
        { type: 'svg', title: 'HOX colinearity', svg: hoxSvg },
        {
          type: 'list',
          title: 'HOX gene principles (lecture)',
          items: [
            'Highly **conserved** from flies to humans; arranged in **clusters** (4 in mammals: HOXA–D on chromosomes 7, 17, 12, 2).',
            '**Colinearity:** **3′ genes are expressed earlier and more anteriorly** than 5′ genes.',
            'Set the **anterior-posterior axis** and the identity of segments along it.',
            'Activated by signals such as **SHH** (and retinoic acid).',
            'HOX proteins are **molecular switches** (transcription factors) whose targets control **cell division, adhesion, apoptosis and migration**.',
          ],
        },
        { type: 'slide', n: 36, caption: 'HOX clusters in Drosophila and humans: conserved order and A-P expression domains.', identify: ['Drosophila HOM-C', 'Human HOXA–D clusters', 'Matching expression along the body axis'] },
        { type: 'slide', n: 37, caption: 'Ultrabithorax (Ubx) loss: the third thoracic segment becomes a second thoracic segment → a four-winged fly.', identify: ['Normal fly (halteres)', 'Ubx mutant with a second pair of wings'] },
        { type: 'slide', n: 40, caption: 'Antennapedia: legs grow where antennae should be.', identify: ['Normal antennae', 'Legs in place of antennae'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Homeotic logic: "posterior prevalence"',
          text: 'Along the body axis, the **most posterior HOX gene expressed in a segment usually wins**, and posterior genes repress anterior ones. **Loss** of a HOX gene lets the next more-anterior gene take over → the segment adopts a **more anterior identity** (Ubx loss: T3 → T2, extra wings; the drill\'s **Antp loss → extended function of Scr**, the next anterior gene). **Gain/ectopic expression** of a posterior gene → anterior structures take on posterior identity (dominant Antennapedia: antenna → leg).',
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Human HOX and PAX disorders',
          head: ['Gene', 'Disorder'],
          rows: [
            ['**HOXD13**', '**Synpolydactyly**: extra digit fused within a syndactyly (AD; homozygotes more severe, as in the lecture figure)'],
            ['HOXA13 (beyond)', 'Hand-foot-genital syndrome'],
            ['**PAX6**', '**Aniridia** (loss of the iris); WAGR when deleted with WT1 at 11p13 (beyond)'],
            ['PAX3 (beyond)', 'Waardenburg syndrome (white forelock, heterochromia, deafness)'],
            ['PAX8 (beyond)', 'Thyroid dysgenesis'],
          ],
        },
        { type: 'slide', n: 41, caption: 'PAX6 is a conserved master control gene: aniridia (human), small eye (mouse), eyeless (fly); misexpression makes an ectopic eye on a fly antenna.', identify: ['Human aniridia', 'Mouse small eye', 'Fly ectopic eye (arrow)'] },
        {
          type: 'p',
          text: 'A **master control gene** is a single gene whose expression is **both necessary and sufficient** to switch on a coordinated program building a tissue or organ. History: flowers with stamens where petals should be (1894), **Antennapedia** flies (1949), **hedgehog** genes (1978). **PAX6** is the classic example: ectopic expression of fly *eyeless* builds complete eyes on legs, wings and antennae.',
        },
      ],
    },
    {
      id: 'teratogens',
      title: 'Teratogens',
      nodes: [
        {
          type: 'p',
          text: 'A **teratogen** is a drug or other agent that interferes with embryonic or fetal development, causing birth defects. **Thalidomide**, a sedative sold in Germany from 1957 (over the counter by 1960), caused thousands of **limb reduction defects** (phocomelia), ear and heart malformations. **Dr. Frances Oldham Kelsey** at the FDA refused to approve it in the US, which led to stronger drug-safety laws.',
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Thalidomide: two updates to the slide',
          items: [
            'It "never received FDA approval" for the original sedative/antiemetic use, but it was later **FDA-approved** (1998 for erythema nodosum leprosum, 2006 for **multiple myeloma**) under a strict pregnancy-prevention program (REMS). Lenalidomide and pomalidomide are analogs.',
            'Slide 44 labels R-thalidomide "good" and S-thalidomide "bad." The enantiomers **interconvert in the body**, so giving only the R form would **not** prevent birth defects.',
            'Mechanism (beyond): binds **cereblon**, redirecting a ubiquitin ligase to degrade transcription factors (e.g., SALL4) needed for limb development; also anti-angiogenic.',
          ],
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'High-yield teratogens (beyond lecture)',
          head: ['Agent', 'Defect'],
          rows: [
            ['**Thalidomide**', 'Limb defects (phocomelia), ear, heart'],
            ['**Isotretinoin / vitamin A excess**', 'Craniofacial (microtia), CNS, cardiac; requires iPLEDGE'],
            ['**Valproate**', 'Neural tube defects (↓ folate absorption)'],
            ['**Phenytoin**', 'Fetal hydantoin syndrome (nail/digit hypoplasia, cleft lip/palate)'],
            ['**Warfarin**', 'Nasal hypoplasia, stippled epiphyses'],
            ['**ACE inhibitors/ARBs**', 'Renal damage, oligohydramnios'],
            ['**Lithium**', 'Ebstein anomaly'],
            ['**Tetracyclines**', 'Tooth discoloration'],
            ['**Alcohol**', 'Fetal alcohol syndrome: smooth philtrum, thin upper lip, small palpebral fissures; leading preventable cause of intellectual disability'],
            ['**Maternal diabetes**', 'Caudal regression, transposition of great arteries, neural tube defects'],
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Timing determines the outcome',
          text: 'Weeks **0–2** after fertilization: "**all-or-none**" (embryo dies or recovers fully). **Weeks 3–8** (**embryonic period**, organogenesis): **most susceptible** to structural malformations, because signaling and HOX programs are laying down organ structure. Fetal period: growth restriction and functional/CNS damage rather than major malformations.',
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'A substance that specifies cell identity according to its concentration is a:',
      choices: [
        { text: 'Teratogen', why: 'Causes birth defects.' },
        { text: 'Morphogen', why: 'Correct.' },
        { text: 'Master control gene', why: 'A gene, not a gradient.' },
        { text: 'Homeobox', why: 'A DNA sequence.' },
        { text: 'Developmental field', why: 'A group of cells.' },
      ],
      answer: 1,
      explanation: 'E.g., SHH from the ZPA patterns digits by concentration and duration.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'The homeodomain encoded by homeobox genes binds DNA using which motif?',
      choices: [
        { text: 'Zinc finger', why: 'GLI, nuclear receptors.' },
        { text: 'Leucine zipper', why: 'Fos/Jun.' },
        { text: 'Helix-turn-helix', why: 'Correct.' },
        { text: 'Basic helix-loop-helix', why: 'MyoD, MYC; the slide conflated these.' },
        { text: 'HMG box', why: 'SOX/SRY.' },
      ],
      answer: 2,
      explanation: '180-bp homeobox → 60-aa homeodomain with a helix-turn-helix.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'HOX genes located at the 3′ end of a cluster are expressed:',
      choices: [
        { text: 'Later and more posteriorly', why: 'That is 5′ genes.' },
        { text: 'Earlier and more anteriorly', why: 'Correct.' },
        { text: 'Only in the limbs', why: 'No.' },
        { text: 'Only after birth', why: 'No.' },
        { text: 'Randomly', why: 'Colinear.' },
      ],
      answer: 1,
      explanation: 'Spatial and temporal colinearity.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Achondroplasia is caused by:',
      choices: [
        { text: 'Loss of function of FGFR3', why: 'Would cause overgrowth.' },
        { text: 'Gain of function of FGFR3', why: 'Correct.' },
        { text: 'Gain of function of FGFR2', why: 'Apert/Crouzon.' },
        { text: 'Loss of SHH', why: 'Holoprosencephaly.' },
        { text: 'HOXD13 mutation', why: 'Synpolydactyly.' },
      ],
      answer: 1,
      explanation: 'Overactive brake on growth-plate chondrocyte proliferation.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'In the canonical Wnt pathway, Wnt binding to Frizzled causes:',
      choices: [
        { text: 'Degradation of β-catenin', why: 'That happens WITHOUT Wnt.' },
        { text: 'Stabilization of β-catenin, which enters the nucleus to activate transcription', why: 'Correct.' },
        { text: 'Smad phosphorylation', why: 'TGF-β.' },
        { text: 'GLI activation', why: 'Hedgehog.' },
        { text: 'Ras activation', why: 'RTK.' },
      ],
      answer: 1,
      explanation: 'Disheveled inhibits the APC-containing destruction complex.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'BMPs belong to which signaling family?',
      choices: [
        { text: 'Hedgehog', why: 'No.' },
        { text: 'Wnt', why: 'No.' },
        { text: 'TGF-β superfamily', why: 'Correct.' },
        { text: 'FGF', why: 'No.' },
        { text: 'EGF', why: 'No.' },
      ],
      answer: 2,
      explanation: 'BMPs and GDFs (e.g., CDMP1/GDF5) signal via serine/threonine kinase receptors and Smads.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Loss-of-function mutations in PAX6 cause:',
      choices: [
        { text: 'Aniridia', why: 'Correct.' },
        { text: 'Holoprosencephaly', why: 'SHH.' },
        { text: 'Synpolydactyly', why: 'HOXD13.' },
        { text: 'Achondroplasia', why: 'FGFR3.' },
        { text: 'Waardenburg syndrome', why: 'PAX3.' },
      ],
      answer: 0,
      explanation: 'PAX6 = master control gene for eye development.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Sonic hedgehog from the zone of polarizing activity patterns:',
      choices: [
        { text: 'The proximal-distal limb axis', why: 'Apical ectodermal ridge (FGF).' },
        { text: 'The anterior-posterior (thumb-to-little finger) axis of the limb', why: 'Correct.' },
        { text: 'The dorsal-ventral limb axis', why: 'Wnt7a.' },
        { text: 'Heart looping', why: 'Not ZPA.' },
        { text: 'Testis determination', why: 'SRY/SOX9.' },
      ],
      answer: 1,
      explanation: 'ZPA (posterior) → SHH gradient → digit identity.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'A gene whose expression is necessary and sufficient to trigger development of an entire organ is called:',
      choices: [
        { text: 'A housekeeping gene', why: 'Expressed in all cells.' },
        { text: 'A master control gene', why: 'Correct.' },
        { text: 'A pseudogene', why: 'Non-functional.' },
        { text: 'An enhancer', why: 'A DNA element.' },
        { text: 'A morphogen', why: 'A signal, not a gene.' },
      ],
      answer: 1,
      explanation: 'PAX6/eyeless is the example.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'SRY is the prototype member of which gene family?',
      choices: [
        { text: 'HOX', why: 'Homeobox.' },
        { text: 'PAX', why: 'Paired box.' },
        { text: 'SOX', why: 'Correct.' },
        { text: 'GLI', why: 'Hedgehog effectors.' },
        { text: 'Wnt', why: 'Signals.' },
      ],
      answer: 2,
      explanation: 'SOX = SRY-related HMG-box genes.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Ultrabithorax (Ubx) loss-of-function flies develop:',
      choices: [
        { text: 'Legs in place of antennae', why: 'Antennapedia gain.' },
        { text: 'A second pair of wings (T3 transformed toward T2)', why: 'Correct.' },
        { text: 'No eyes', why: 'eyeless.' },
        { text: 'Spiny embryos', why: 'hedgehog.' },
        { text: 'Normal flies', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Homeotic transformation toward a more anterior identity.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Thalidomide is best known for causing:',
      choices: [
        { text: 'Neural tube defects', why: 'Valproate, folate deficiency.' },
        { text: 'Limb reduction defects (phocomelia)', why: 'Correct.' },
        { text: 'Ebstein anomaly', why: 'Lithium.' },
        { text: 'Tooth discoloration', why: 'Tetracyclines.' },
        { text: 'Nasal hypoplasia', why: 'Warfarin.' },
      ],
      answer: 1,
      explanation: 'Exposure in weeks 3–8 (especially days 20–36).',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A newborn has a single central maxillary incisor, hypotelorism and a single cerebral ventricle on ultrasound. Which signaling pathway is most likely disrupted?',
      choices: [
        { text: 'Sonic hedgehog', why: 'Correct. Holoprosencephaly.' },
        { text: 'FGFR3', why: 'Achondroplasia.' },
        { text: 'Wnt/β-catenin', why: 'Not the classic cause.' },
        { text: 'BMP/CDMP1', why: 'Brachydactyly.' },
        { text: 'PAX6', why: 'Aniridia.' },
      ],
      answer: 0,
      explanation: 'SHH divides the forebrain and midface; also seen with trisomy 13 and SLO.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A 2-year-old has microcephaly, ptosis, cleft palate, ambiguous genitalia and 2–3 toe syndactyly. Serum 7-dehydrocholesterol is high and cholesterol is low. Which developmental pathway is impaired, and why?',
      choices: [
        { text: 'Wnt, because cholesterol is a Wnt ligand', why: 'No.' },
        { text: 'Hedgehog, because Hedgehog proteins need covalent cholesterol modification to signal', why: 'Correct. Smith-Lemli-Opitz.' },
        { text: 'FGF, because cholesterol activates FGFR3', why: 'No.' },
        { text: 'Retinoic acid, because cholesterol is its precursor', why: 'Vitamin A is.' },
        { text: 'HOX, because cholesterol is a transcription factor', why: 'No.' },
      ],
      answer: 1,
      explanation: '7-dehydrocholesterol reductase deficiency (AR) → impaired SHH processing/signaling.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 14-year-old has dozens of basal cell carcinomas, jaw keratocysts, palmar pits and calcification of the falx cerebri. Which gene is most likely mutated?',
      choices: [
        { text: 'PTCH1, a Hedgehog receptor that normally restrains Smoothened', why: 'Correct. Gorlin syndrome.' },
        { text: 'APC', why: 'FAP.' },
        { text: 'FGFR3', why: 'Achondroplasia.' },
        { text: 'PAX6', why: 'Aniridia.' },
        { text: 'TP53', why: 'Li-Fraumeni.' },
      ],
      answer: 0,
      explanation: 'Constitutive Hedgehog signaling; SMO inhibitors (vismodegib) treat advanced BCC.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A newborn has premature fusion of the coronal sutures, a flat midface and complete fusion of the fingers ("mitten hands"). Which mutation is most likely?',
      choices: [
        { text: 'FGFR3 loss of function', why: 'The slide\'s claim; incorrect.' },
        { text: 'FGFR2 gain of function', why: 'Correct. Apert syndrome.' },
        { text: 'SHH loss', why: 'Holoprosencephaly.' },
        { text: 'HOXD13', why: 'Synpolydactyly (no craniosynostosis).' },
        { text: 'Wnt gain', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Apert: FGFR2 S252W/P253R; AD, mostly de novo with paternal age effect.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 3-year-old has absent irises and glaucoma. Abdominal ultrasound to screen for Wilms tumor is ordered because a deletion may include a neighboring gene. Which genes are involved?',
      choices: [
        { text: 'PAX6 and WT1 at 11p13 (WAGR)', why: 'Correct.' },
        { text: 'PAX3 and SOX10', why: 'Waardenburg.' },
        { text: 'IGF2 and CDKN1C', why: 'Beckwith-Wiedemann.' },
        { text: 'HOXD13 and HOXA13', why: 'Limb/genital disorders.' },
        { text: 'FGFR3 and FGFR2', why: 'Skeletal dysplasias.' },
      ],
      answer: 0,
      explanation: 'WAGR: Wilms tumor, Aniridia, Genitourinary anomalies, Range of developmental delays (contiguous gene deletion).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 25-year-old woman taking isotretinoin for acne finds out she is 6 weeks pregnant. What is the main concern, and what mechanism explains it?',
      choices: [
        { text: 'Limb reduction from cereblon binding', why: 'Thalidomide.' },
        { text: 'Craniofacial, cardiac and CNS malformations from disrupted retinoic-acid signaling (including HOX patterning)', why: 'Correct.' },
        { text: 'Tooth discoloration', why: 'Tetracycline.' },
        { text: 'Oligohydramnios from renal damage', why: 'ACE inhibitors.' },
        { text: 'No risk because acne doses are low', why: 'Highly teratogenic.' },
      ],
      answer: 1,
      explanation: 'Retinoic acid is a morphogen that activates HOX genes; excess disturbs neural crest and hindbrain patterning.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A child has an extra digit between the third and fourth fingers, fused to its neighbors by soft tissue, in both hands. His father has milder findings. Which gene is most likely mutated?',
      choices: [
        { text: 'HOXD13', why: 'Correct. Synpolydactyly.' },
        { text: 'PAX6', why: 'Eye.' },
        { text: 'FGFR3', why: 'Short limbs.' },
        { text: 'SRY', why: 'Sex determination.' },
        { text: 'APC', why: 'Colon polyps.' },
      ],
      answer: 0,
      explanation: '5′ HOX genes (HOXD13) pattern the distal limb (autopod); AD with variable expressivity.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A woman took a medication on days 22–34 after conception. Her baby is born with severely shortened arms with hands attached near the shoulders, and abnormal ears. Which agent is most likely?',
      choices: [
        { text: 'Thalidomide', why: 'Correct.' },
        { text: 'Valproate', why: 'Neural tube defects.' },
        { text: 'Lithium', why: 'Ebstein anomaly.' },
        { text: 'Warfarin', why: 'Nasal hypoplasia, stippled epiphyses.' },
        { text: 'Alcohol', why: 'Facial features, growth and CNS effects.' },
      ],
      answer: 0,
      explanation: 'Phocomelia; the window of limb sensitivity is ~days 20–36 (embryonic period).',
      omm: false,
    },
  ],
}
