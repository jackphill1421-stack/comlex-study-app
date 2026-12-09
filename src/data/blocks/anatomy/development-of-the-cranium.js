// Source: ANATOMY/Development of the cranium.pptx — Dr. Ehab Ishteiwy, MD (26 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const gridSvg = `
<svg viewBox="0 0 680 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two-by-two grid of skull parts: membranous and cartilaginous neurocranium and viscerocranium with their bones and cell sources">
<style>
.cg-t{fill:var(--ink);font-size:13px;font-weight:700}
.cg-s{fill:var(--muted);font-size:11px}
.cg-b{fill:var(--ink);font-size:12px;font-weight:700}
.cg-h{fill:var(--ink);font-size:11.5px;font-weight:700}
</style>
<text class="cg-t" x="340" y="18" text-anchor="middle">The skull in four parts</text>
<text class="cg-h" x="270" y="44" text-anchor="middle">MEMBRANOUS (intramembranous)</text>
<text class="cg-h" x="530" y="44" text-anchor="middle">CARTILAGINOUS (endochondral)</text>
<text class="cg-h" x="70" y="100" text-anchor="middle">NEURO-</text>
<text class="cg-h" x="70" y="114" text-anchor="middle">CRANIUM</text>
<text class="cg-s" x="70" y="132" text-anchor="middle">(brain case)</text>
<text class="cg-h" x="70" y="214" text-anchor="middle">VISCERO-</text>
<text class="cg-h" x="70" y="228" text-anchor="middle">CRANIUM</text>
<text class="cg-s" x="70" y="246" text-anchor="middle">(face)</text>
<rect x="140" y="54" width="260" height="104" rx="10" fill="var(--fill2)" stroke="var(--c1)" stroke-width="1.5"/>
<text class="cg-b" x="152" y="74" fill="var(--c1)">Calvaria (skull vault)</text>
<text class="cg-s" x="152" y="92">Frontal, parietals, squamous occipital</text>
<text class="cg-s" x="152" y="108">(upper part)</text>
<text class="cg-s" x="152" y="126">Sutures + fontanelles; diploë "sandwich"</text>
<text class="cg-s" x="152" y="144">Neural crest (front) + paraxial mesoderm</text>
<rect x="410" y="54" width="250" height="104" rx="10" fill="var(--fill3)" stroke="var(--c4)" stroke-width="1.5"/>
<text class="cg-b" x="422" y="74" fill="var(--c4)">Chondrocranium (skull base)</text>
<text class="cg-s" x="422" y="92">Occipital base, sphenoid, ethmoid,</text>
<text class="cg-s" x="422" y="108">petrous + mastoid temporal</text>
<text class="cg-s" x="422" y="126">Prechordal = neural crest</text>
<text class="cg-s" x="422" y="144">Chordal = paraxial (occipital somites)</text>
<rect x="140" y="170" width="260" height="104" rx="10" fill="var(--fill4)" stroke="var(--c6)" stroke-width="1.5"/>
<text class="cg-b" x="152" y="190" fill="var(--c6)">Membranous viscerocranium</text>
<text class="cg-s" x="152" y="208">Maxillary prominence: maxilla, zygomatic,</text>
<text class="cg-s" x="152" y="224">squamous temporal</text>
<text class="cg-s" x="152" y="242">Mandibular prominence: mandible</text>
<text class="cg-s" x="152" y="260">All neural crest (arch 1)</text>
<rect x="410" y="170" width="250" height="104" rx="10" fill="var(--fill5)" stroke="var(--ink)" stroke-width="1.2"/>
<text class="cg-b" x="422" y="190">Cartilaginous viscerocranium</text>
<text class="cg-s" x="422" y="208">Arch 1 (Meckel): malleus, incus</text>
<text class="cg-s" x="422" y="224">Arch 2 (Reichert): stapes, styloid,</text>
<text class="cg-s" x="422" y="240">lesser horn + upper hyoid body</text>
<text class="cg-s" x="422" y="258">Arch 3: greater horn + lower hyoid</text>
</svg>`

const synSvg = `
<svg viewBox="0 0 680 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Skull shapes from above for normal, scaphocephaly from sagittal fusion, brachycephaly from bilateral coronal fusion, trigonocephaly from metopic fusion and plagiocephaly from unilateral coronal fusion">
<style>
.cs-t{fill:var(--ink);font-size:13px;font-weight:700}
.cs-s{fill:var(--muted);font-size:11px}
.cs-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.cs-head{fill:var(--fill1);stroke:var(--ink);stroke-width:2}
.cs-fused{stroke:var(--c6);stroke-width:4;fill:none}
.cs-open{stroke:var(--line);stroke-width:1.5;fill:none;stroke-dasharray:4 3}
</style>
<text class="cs-t" x="340" y="18" text-anchor="middle">Craniosynostosis from above (face at top; thick line = fused, dashed = open)</text>
<g>
<ellipse class="cs-head" cx="70" cy="110" rx="46" ry="58"/>
<path class="cs-open" d="M70,52 L70,168 M30,88 Q70,96 110,88"/>
<text class="cs-b" x="70" y="192" text-anchor="middle">Normal</text>
</g>
<g>
<ellipse class="cs-head" cx="200" cy="110" rx="32" ry="68"/>
<path class="cs-fused" d="M200,44 L200,176"/>
<path class="cs-open" d="M172,82 Q200,90 228,82"/>
<text class="cs-b" x="200" y="196" text-anchor="middle">Scaphocephaly</text>
<text class="cs-s" x="200" y="212" text-anchor="middle">sagittal · ~50% · long, narrow</text>
</g>
<g>
<ellipse class="cs-head" cx="340" cy="110" rx="58" ry="44"/>
<path class="cs-fused" d="M286,96 Q340,104 394,96"/>
<path class="cs-open" d="M340,68 L340,152"/>
<text class="cs-b" x="340" y="180" text-anchor="middle">Brachycephaly</text>
<text class="cs-s" x="340" y="196" text-anchor="middle">bilateral coronal · ~30%</text>
<text class="cs-s" x="340" y="212" text-anchor="middle">short, broad, tall</text>
</g>
<g>
<path class="cs-head" d="M480,48 L526,110 Q520,168 480,170 Q440,168 434,110 Z"/>
<path class="cs-fused" d="M480,48 L480,92"/>
<path class="cs-open" d="M480,92 L480,168 M448,100 Q480,106 512,100"/>
<text class="cs-b" x="480" y="192" text-anchor="middle">Trigonocephaly</text>
<text class="cs-s" x="480" y="208" text-anchor="middle">metopic · triangular forehead</text>
</g>
<g>
<path class="cs-head" d="M596,56 Q640,60 650,110 Q646,166 608,170 Q570,168 566,112 Q570,70 596,56 Z"/>
<path class="cs-fused" d="M574,84 Q592,92 606,92"/>
<path class="cs-open" d="M606,92 Q626,90 646,84 M606,58 L606,168"/>
<text class="cs-b" x="608" y="192" text-anchor="middle">Plagiocephaly</text>
<text class="cs-s" x="608" y="208" text-anchor="middle">unilateral coronal</text>
<text class="cs-s" x="608" y="222" text-anchor="middle">flat on fused side</text>
</g>
</svg>`

export default {
  summary: [
    'The skull = **neurocranium** (brain case) + **viscerocranium** (face). Each has a **membranous** part (intramembranous ossification) and a **cartilaginous** part (endochondral ossification). Cells come from **neural crest** (face, front of the skull) and **paraxial mesoderm** (somitomeres and occipital somites: back of the vault and base).',
    'The **calvaria** forms by **intramembranous** ossification: osteoblasts → primary centers → radiating spicules → a "sandwich" of **outer table, diploë, inner table**. Sutures and **6 fontanelles** allow **molding at birth** and **brain growth** (greatest in the first 2 years).',
    'The **chondrocranium** (skull base) forms by **endochondral** ossification: **parachordal cartilage → occipital base**, **hypophyseal cartilage → body of the sphenoid**, **trabeculae cranii → ethmoid** (ala orbitalis → lesser wing), **otic capsule → petrous and mastoid temporal**. **Prechordal** parts (in front of the notochord tip) are **neural crest**; **chordal** parts are **paraxial mesoderm**.',
    'The **viscerocranium** comes from **arch 1** neural crest: the **maxillary prominence** → maxilla, zygomatic, squamous temporal; the **mandibular prominence** → mandible (around **Meckel cartilage**, whose dorsal end → **malleus and incus**). **Arch 2 → stapes and styloid**.',
    '**Craniosynostosis**: an early-fused suture stops growth **perpendicular** to it. **Sagittal → scaphocephaly** (~50%), **bilateral coronal → brachycephaly** (~30%), **metopic → trigonocephaly**, **unilateral coronal → plagiocephaly**. Genes: **FGFR1/2, TWIST, MSX2, ALX4**. **Positional plagiocephaly** (no fusion) is the most common infant head deformity.',
  ],
  sections: [
    {
      id: 'sources',
      title: 'Cell sources and the two types of ossification',
      nodes: [
        {
          type: 'p',
          text: 'The skeleton forms from **paraxial and lateral plate mesoderm** and **neural crest** during weeks 3–8. In the head, paraxial mesoderm is **somitomeres** (cranially) and **occipital somites**. Sclerotome cells become migratory **mesenchyme** by the end of week 4 and differentiate into **fibroblasts, chondroblasts and osteoblasts**. **Most head mesenchyme is neural crest**, migrating into the pharyngeal arches under **HOX** gene control.',
        },
        { type: 'slide', n: 4, caption: 'Sources of skull mesenchyme.', identify: ['Neural crest–derived (blue): face and front of skull', 'Paraxial mesoderm–derived (red): back of vault and base', 'Lateral plate–derived (yellow): laryngeal region'] },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'The lecture calls the dorsolateral part of the somite the "dermotome." The standard term is **dermomyotome**: it gives both the **dermatome** (dermis) and **myotome** (muscle).',
          ],
        },
        { type: 'svg', title: 'Four parts of the skull', svg: gridSvg },
        {
          type: 'table',
          title: 'Intramembranous vs endochondral in the skull',
          head: ['', 'Intramembranous', 'Endochondral'],
          rows: [
            ['**Definition**', 'Bone forms **directly from mesenchyme**: no cartilage', 'Mesenchyme → **hyaline cartilage model** → replaced by bone'],
            ['**Skull examples**', '**Frontal, parietal** (flat bones of the vault); maxilla, zygomatic, squamous temporal, mandible', '**Skull base**: occipital base, **sphenoid**, ethmoid, petrous temporal; ossicles; hyoid'],
          ],
        },
      ],
    },
    {
      id: 'calvaria',
      title: 'The membranous neurocranium: calvaria, sutures and fontanelles',
      nodes: [
        { type: 'slide', n: 9, caption: 'Membranous neurocranium (vault) and chondrocranium (base).', identify: ['Frontal and parietal bones (membranous)', 'Occipital, sphenoid, temporal base (cartilaginous)'] },
        {
          type: 'list',
          title: 'Steps of intramembranous ossification',
          items: [
            '**Differentiation:** mesenchyme condenses and becomes **osteoblasts**.',
            '**Primary ossification centers:** osteoblasts cluster and secrete **osteoid**, which mineralizes.',
            '**Spicules:** needle-like bone spicules **radiate outward** from each center.',
            '**"Bone sandwich":** spicules fuse and thicken into an **outer table** (compact), **inner table** (compact) and a middle **diploë** (spongy, hollowed out by **osteoclasts**).',
          ],
        },
        {
          type: 'list',
          title: 'Sutures and fontanelles',
          items: [
            '**Sutures**: fibrous joints between the flat vault bones; stay flexible through development and early infancy.',
            '**Fontanelles**: **6** large fibrous areas where several sutures meet.',
            'At birth, soft bones and loose sutures let the calvaria **mold**: the bones flatten, the occipital lengthens, and the **parietals may override** one another. The shape returns to normal **within days**.',
            'They also accommodate **postnatal brain growth**, which is greatest in the **first 2 years**.',
          ],
        },
        {
          type: 'table',
          title: 'Fontanelle and suture closure (this lecture)',
          head: ['Age', 'Closes'],
          rows: [
            ['**2–3 months**', '**Posterior** and **anterolateral (sphenoidal)** fontanelles: first to close'],
            ['**~12 months**', '**Posterolateral (mastoid)** fontanelles'],
            ['**18–24 months**', '**Anterior** fontanelle: last major fontanelle'],
            ['**~8 years**', '**Frontal (metopic) suture** obliterated'],
          ],
          caption: 'These ages match standard references. The Skull/Cervical/CN overview lecture gave 8–9 months for the posterior fontanelle; this table is the one to learn.',
        },
        { type: 'slide', n: 13, caption: 'Fontanelle closure timeline and the anterior fontanelle as a diagnostic window.', identify: ['Posterior and anterolateral (2–3 mo)', 'Posterolateral (~12 mo)', 'Anterior (18–24 mo)', 'Metopic suture (~8 yr)'] },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'The **metopic** suture age varies by source. This lecture gives **~8 years** (the classic anatomic description). CT studies show it normally **closes in the first year (≈3–9 months)**, earlier than any other suture. A persistent metopic suture in an adult is a normal variant.',
          ],
        },
        {
          type: 'table',
          title: 'The anterior fontanelle as a diagnostic window',
          head: ['Finding', 'Meaning', 'Causes'],
          rows: [
            ['**Bulging**', '**↑ Intracranial pressure**', '**Meningitis**, encephalitis, **hydrocephalus**, intracranial hemorrhage: urgent imaging'],
            ['**Sunken**', '**Dehydration** or severe malnutrition (↓ CSF pressure)', 'Gastroenteritis with fluid loss, poor feeding'],
          ],
        },
        {
          type: 'callout',
          variant: 'omm',
          items: [
            'Because the newborn vault bones are separate plates joined by flexible membranes, **birth molding** and positional asymmetry are common indications for **osteopathic cranial** treatment in infants. The cartilaginous base (including the **sphenobasilar synchondrosis**) is the anchor the vault moves around.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'chondrocranium',
      title: 'The chondrocranium (skull base)',
      nodes: [
        {
          type: 'p',
          text: 'The skull base starts as **separate cartilages** that fuse and ossify **endochondrally**. The dividing line is the **rostral tip of the notochord** (at the sella turcica). In front of it, the **prechordal chondrocranium** is **neural crest**; behind it, the **chordal chondrocranium** is **paraxial mesoderm (occipital somites)**.',
        },
        {
          type: 'table',
          title: 'Components of the chondrocranium',
          head: ['Cartilage', 'Location', 'Becomes'],
          rows: [
            ['**Parachordal cartilage (basal plate)**', 'Around the **notochord**; fuses with **occipital sclerotomes**', '**Base of the occipital bone**, boundaries of the **foramen magnum**'],
            ['**Hypophyseal cartilage**', 'Around the developing **pituitary**', '**Body of the sphenoid**'],
            ['**Trabeculae cranii**', 'In front of the pituitary', '**Body of the ethmoid**; the **ala orbitalis** → **lesser wing of the sphenoid**'],
            ['**Otic capsule**', 'Around the inner ear', '**Petrous and mastoid** parts of the temporal bone'],
            ['**Nasal capsule**', 'Around the nasal sacs', 'Contributes to the **ethmoid**'],
          ],
        },
        { type: 'slide', n: 15, caption: 'Components of the chondrocranium.', identify: ['Parachordal cartilage', 'Hypophyseal cartilage', 'Trabeculae cranii', 'Otic capsule', 'Nasal capsule'] },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'The lecture lists "**paired frontal bones**" among the bones formed from the chondrocranium. The frontal bones are **membranous** (intramembranous vault bones), as the lecture itself says elsewhere. The chondrocranium gives the **ethmoid, sphenoid, occipital (base) and petrous/mastoid temporal** parts.',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          items: [
            'Mixed bones: the **occipital** (squamous upper part membranous, base cartilaginous), **temporal** (squamous membranous, petrous/mastoid cartilaginous) and **sphenoid** (mostly cartilaginous; the outer greater wings partly membranous). A bone is not always all one type.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'viscerocranium',
      title: 'The viscerocranium (face)',
      nodes: [
        {
          type: 'p',
          text: 'The facial skeleton comes mainly from **neural crest** in the **first pharyngeal arch**, which has a **maxillary prominence** and a **mandibular prominence**. It forms both membranous and cartilaginous bones and keeps growing after birth with **tooth eruption** (and sinus expansion).',
        },
        {
          type: 'table',
          title: 'Membranous and cartilaginous viscerocranium',
          head: ['Part', 'Source', 'Bones'],
          rows: [
            ['**Membranous**', '**Maxillary prominence** (arch 1)', '**Maxilla, zygomatic, squamous temporal** (premaxilla too)'],
            ['**Membranous**', '**Mandibular prominence** (arch 1)', '**Mandible**: forms around Meckel cartilage, which mostly disappears (some endochondral bone at the **condyle**)'],
            ['**Cartilaginous**', '**Arch 1 dorsal end (Meckel cartilage)**', '**Malleus, incus** (plus the sphenomandibular ligament)'],
            ['**Cartilaginous**', '**Arch 2 dorsal end (Reichert cartilage)**', '**Stapes**, **styloid process** (plus stylohyoid ligament, **lesser horn and upper body of the hyoid**)'],
            ['**Cartilaginous**', '**Arch 3**', '**Greater horn and lower body of the hyoid**'],
            ['**Cartilaginous**', '**Arches 4 and 6** (lateral plate mesoderm)', '**Laryngeal cartilages**: thyroid, cricoid, arytenoids'],
          ],
          caption: 'Ligaments, hyoid parts and the arch 4/6 row are board-standard detail beyond the lecture; arch details come in the pharyngeal arches lecture.',
        },
        { type: 'slide', n: 19, caption: 'Membranous and cartilaginous viscerocranium.', identify: ['Maxilla, zygomatic, squamous temporal', 'Mandible around Meckel cartilage', 'Malleus and incus (arch 1)', 'Stapes and styloid (arch 2)', 'Hyoid (arches 2–3)', 'Thyroid and cricoid cartilages'] },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'The slide says arch 3 forms the "greater horn of the hyoid **and the superior cornu of the thyroid cartilage**." The thyroid cartilage, including its horns, comes from **arch 4** (lateral plate mesoderm). Arch 3 gives the **greater horn and lower body of the hyoid** only.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'Arch 1 neural crest failure: **Treacher Collins syndrome** (mandibular and zygomatic hypoplasia, ear and ossicle defects → conductive deafness) and **Pierre Robin sequence** (micrognathia → glossoptosis → cleft palate, airway obstruction).',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'clinical',
      title: 'Clinical correlations: acrania and craniosynostosis',
      nodes: [
        {
          type: 'list',
          title: 'Acrania and meroencephaly',
          items: [
            '**Acrania**: absence of the bony skull vault; the brain is exposed or covered only by thin tissue. **Meroencephaly** (anencephaly): partial absence of the brain, usually with acrania.',
            'Cause: the **cranial neural tube fails to close in week 4**, so the vault never forms over it; often with **rachischisis** (open vertebral column).',
            'Prenatal ultrasound or MRI shows **no cranial vault**. **Incompatible with life** (lecture: ~1 in 10,000 births).',
          ],
        },
        {
          type: 'p',
          text: '**Craniosynostosis** is **prenatal** fusion of one or more sutures. The rule: the skull **cannot grow perpendicular** to a fused suture, so it grows **parallel** to it, and the shape tells you which suture closed.',
        },
        { type: 'svg', title: 'Craniosynostosis shapes', svg: synSvg },
        {
          type: 'table',
          title: 'Craniosynostosis patterns',
          head: ['Shape', 'Suture fused', 'Frequency', 'Head'],
          rows: [
            ['**Scaphocephaly** (dolichocephaly)', '**Sagittal**', '**~50%**: most common', 'Lateral growth blocked → **long, narrow** (boat-shaped)'],
            ['**Brachycephaly**', '**Bilateral coronal**', '**~30%**', 'Front-to-back growth blocked → **short, broad, tall** (tower-like)'],
            ['**Plagiocephaly (synostotic)**', '**Unilateral coronal**', 'Less common', '**Asymmetric**: flat forehead on the fused side, forehead shifted to the other side'],
            ['**Trigonocephaly**', '**Metopic**', 'Less common', '**Triangular forehead** with a midline ridge; orbital and facial anomalies'],
          ],
          caption: 'Scaphocephaly and brachycephaly together are ~80% of cases.',
        },
        {
          type: 'list',
          title: 'Causes and the main mimic',
          items: [
            '**Genes:** **FGFR1, FGFR2**, **TWIST**, **MSX2**, **ALX4** disrupt osteoblast differentiation and suture formation. **FGFR2** is the classic syndromic gene.',
            '**Environment:** maternal **valproic acid**, maternal **smoking** and **thyroid disease**.',
            '**Positional (non-synostotic) plagiocephaly** is the **most common** cranial deformity in infants: flattening from lying in one position (e.g., the mattress). Sutures are **open**. Treat with **repositioning** (tummy time); it usually resolves.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'Syndromic craniosynostosis:',
            '**Crouzon** (FGFR2): craniosynostosis + **midface hypoplasia** + **proptosis**; normal hands.',
            '**Apert** (FGFR2): craniosynostosis + **syndactyly of hands and feet** ("mitten hands").',
            '**Pfeiffer** (FGFR1/2): broad thumbs and great toes.',
            '**Saethre-Chotzen** (TWIST1).',
            'Telling them apart: **positional plagiocephaly** gives a **parallelogram** head from above, with the ipsilateral ear pushed **forward**. **Lambdoid synostosis** gives a **trapezoid** head, with the ear pulled **back**.',
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'omm',
          items: [
            'Positional plagiocephaly often comes with **torticollis** (tight SCM keeps the head turned to one side). Management includes repositioning, **stretching**, and osteopathic treatment of the cervical and cranial restriction. True synostosis needs **surgical** referral.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'The flat bones of the calvaria (frontal and parietal) form by:',
      choices: [
        { text: 'Endochondral ossification', why: 'Skull base.' },
        { text: 'Intramembranous ossification', why: 'Correct.' },
        { text: 'Appositional cartilage growth', why: 'No.' },
        { text: 'Secondary ossification centers', why: 'Epiphyses.' },
        { text: 'Fibrocartilage transformation', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Mesenchyme → osteoblasts directly: **intramembranous**.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'In intramembranous bone of the skull, the spongy middle layer between the two compact tables is the:',
      choices: [
        { text: 'Periosteum', why: 'Covering.' },
        { text: 'Diploë', why: 'Correct.' },
        { text: 'Osteoid', why: 'Unmineralized matrix.' },
        { text: 'Epiphyseal plate', why: 'Long bones.' },
        { text: 'Dura', why: 'Meninges.' },
      ],
      answer: 1,
      explanation: 'Outer table, **diploë** (spongy, sculpted by osteoclasts), inner table.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which fontanelle closes last?',
      choices: [
        { text: 'Posterior', why: '2–3 months.' },
        { text: 'Anterolateral (sphenoidal)', why: '2–3 months.' },
        { text: 'Posterolateral (mastoid)', why: '~12 months.' },
        { text: 'Anterior', why: 'Correct: 18–24 months.' },
        { text: 'All close together at birth', why: 'No.' },
      ],
      answer: 3,
      explanation: '**Anterior fontanelle** closes last, at **18–24 months**.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'The body of the sphenoid bone develops from the:',
      choices: [
        { text: 'Parachordal cartilage', why: 'Occipital base.' },
        { text: 'Hypophyseal cartilage', why: 'Correct.' },
        { text: 'Otic capsule', why: 'Petrous/mastoid temporal.' },
        { text: 'Trabeculae cranii', why: 'Ethmoid; ala orbitalis → lesser wing.' },
        { text: 'Meckel cartilage', why: 'Malleus/incus.' },
      ],
      answer: 1,
      explanation: '**Hypophyseal cartilage** around the pituitary → sphenoid body.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'The cartilage that forms around the notochord and creates the base of the occipital bone is the:',
      choices: [
        { text: 'Parachordal cartilage (basal plate)', why: 'Correct.' },
        { text: 'Nasal capsule', why: 'Ethmoid.' },
        { text: 'Hypophyseal cartilage', why: 'Sphenoid.' },
        { text: 'Reichert cartilage', why: 'Arch 2.' },
        { text: 'Otic capsule', why: 'Temporal.' },
      ],
      answer: 0,
      explanation: '**Parachordal** + occipital sclerotomes → occipital base, foramen magnum.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The petrous and mastoid parts of the temporal bone come from the:',
      choices: [
        { text: 'Maxillary prominence', why: 'Squamous temporal.' },
        { text: 'Otic capsule', why: 'Correct.' },
        { text: 'Trabeculae cranii', why: 'Ethmoid.' },
        { text: 'Parachordal cartilage', why: 'Occipital.' },
        { text: 'Arch 2 cartilage', why: 'Stapes, styloid.' },
      ],
      answer: 1,
      explanation: '**Otic capsule** (around the inner ear) → petrous and mastoid temporal.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'The skull base in front of the rostral tip of the notochord (prechordal chondrocranium) is derived from:',
      choices: [
        { text: 'Paraxial mesoderm (occipital somites)', why: 'Chordal part.' },
        { text: 'Neural crest', why: 'Correct.' },
        { text: 'Lateral plate mesoderm', why: 'Larynx.' },
        { text: 'Endoderm', why: 'No.' },
        { text: 'Surface ectoderm', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Prechordal = **neural crest**; chordal = **paraxial mesoderm**.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which bones form by intramembranous ossification from the maxillary prominence?',
      choices: [
        { text: 'Malleus and incus', why: 'Meckel cartilage (endochondral).' },
        { text: 'Maxilla, zygomatic and squamous temporal', why: 'Correct.' },
        { text: 'Stapes and styloid', why: 'Arch 2 cartilage.' },
        { text: 'Sphenoid and ethmoid', why: 'Chondrocranium.' },
        { text: 'Hyoid', why: 'Arches 2–3 cartilage.' },
      ],
      answer: 1,
      explanation: 'Maxillary prominence (arch 1) → **maxilla, zygomatic, squamous temporal**.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'The dorsal end of Meckel cartilage gives rise to:',
      choices: [
        { text: 'Stapes', why: 'Arch 2.' },
        { text: 'Malleus and incus', why: 'Correct.' },
        { text: 'Styloid process', why: 'Arch 2.' },
        { text: 'Greater horn of the hyoid', why: 'Arch 3.' },
        { text: 'Thyroid cartilage', why: 'Arch 4.' },
      ],
      answer: 1,
      explanation: 'Arch 1 (Meckel) → **malleus, incus**; the mandible forms around it.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Premature fusion of the sagittal suture produces:',
      choices: [
        { text: 'Brachycephaly', why: 'Bilateral coronal.' },
        { text: 'Scaphocephaly', why: 'Correct.' },
        { text: 'Trigonocephaly', why: 'Metopic.' },
        { text: 'Plagiocephaly', why: 'Unilateral coronal or positional.' },
        { text: 'Microcephaly', why: 'Small brain, not a suture shape.' },
      ],
      answer: 1,
      explanation: 'No lateral growth → **long, narrow** skull; ~50% of cases.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'A triangular forehead with a palpable midline ridge points to fusion of which suture?',
      choices: [
        { text: 'Sagittal', why: 'Long narrow head.' },
        { text: 'Bilateral coronal', why: 'Short broad head.' },
        { text: 'Metopic', why: 'Correct: trigonocephaly.' },
        { text: 'Lambdoid', why: 'Posterior flattening.' },
        { text: 'Squamous', why: 'No.' },
      ],
      answer: 2,
      explanation: '**Metopic → trigonocephaly**.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which gene is classically linked to syndromic craniosynostosis?',
      choices: [
        { text: 'HOXD13', why: 'Synpolydactyly.' },
        { text: 'FGFR2', why: 'Correct.' },
        { text: 'SOX9', why: 'Campomelic dysplasia.' },
        { text: 'PAX3', why: 'Waardenburg.' },
        { text: 'TBX5', why: 'Holt-Oram.' },
      ],
      answer: 1,
      explanation: '**FGFR2** (Crouzon, Apert, Pfeiffer); also FGFR1, TWIST, MSX2, ALX4.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 3-month-old boy has an elongated, narrow skull with a palpable ridge along the top. CT shows the sagittal suture fused; coronal and lambdoid sutures are open. Development is normal. Which statement best explains the shape?',
      choices: [
        { text: 'Bilateral coronal fusion restricted anteroposterior growth', why: 'Coronal sutures are open.' },
        { text: 'Lateral growth was blocked, so the skull grew anteroposteriorly: scaphocephaly', why: 'Correct.' },
        { text: 'Hydrocephalus expanded the skull', why: 'No.' },
        { text: 'Positional pressure from the mattress', why: 'Sutures would be open.' },
        { text: 'Overgrowth at the coronal sutures', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Growth **perpendicular** to the fused sagittal suture stops → **scaphocephaly** (~50%, most common). FGFR2 mutations can underlie it.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 4-month-old has a flat right occiput and the right ear is displaced forward. He prefers lying with his head turned right, and the right SCM is tight. Sutures are open on imaging. What is the diagnosis and first-line management?',
      choices: [
        { text: 'Lambdoid synostosis; urgent surgery', why: 'Sutures are open; the ear would be pulled backward.' },
        { text: 'Positional plagiocephaly with torticollis; repositioning, tummy time and neck stretching', why: 'Correct.' },
        { text: 'Unilateral coronal synostosis; helmet only', why: 'Frontal, with a fused suture.' },
        { text: 'Scaphocephaly; observation', why: 'Different shape.' },
        { text: 'Acrania; no treatment', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Positional plagiocephaly** (most common infant head deformity): parallelogram head, ear forward, open sutures. Repositioning; treat the **torticollis** (stretching, OMT).',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 2-year-old has a tower-like, broad skull with shallow orbits, bulging eyes and a hypoplastic midface. Hands and feet are normal. Genetic testing reveals an FGFR2 mutation. Which sutures and syndrome?',
      choices: [
        { text: 'Sagittal; Apert', why: 'Apert has syndactyly.' },
        { text: 'Bilateral coronal; Crouzon', why: 'Correct.' },
        { text: 'Metopic; Treacher Collins', why: 'Treacher Collins is arch 1 hypoplasia, not synostosis.' },
        { text: 'Lambdoid; Pfeiffer', why: 'Pfeiffer has broad thumbs/toes.' },
        { text: 'No suture; positional', why: 'Not with proptosis and FGFR2.' },
      ],
      answer: 1,
      explanation: 'Short, broad, tall head = **bilateral coronal** (brachycephaly). Proptosis + midface hypoplasia + normal hands = **Crouzon (FGFR2)**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A 9-month-old with fever, irritability and vomiting has a tense, bulging anterior fontanelle while upright and quiet. What does the fontanelle finding indicate, and what should come next?',
      choices: [
        { text: 'Dehydration; oral rehydration', why: 'That gives a sunken fontanelle.' },
        { text: 'Raised intracranial pressure, e.g., meningitis; urgent evaluation (imaging as indicated, then LP)', why: 'Correct.' },
        { text: 'Normal finding at this age', why: 'Not when tense and bulging at rest.' },
        { text: 'Craniosynostosis; surgery', why: 'Open fontanelle.' },
        { text: 'Rickets; vitamin D', why: 'Large fontanelle, not bulging.' },
      ],
      answer: 1,
      explanation: 'A **bulging** fontanelle = **↑ ICP** (meningitis, hydrocephalus, hemorrhage) → urgent workup.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A newborn has a small jaw, downward-slanting palpebral fissures, hypoplastic cheekbones and malformed external ears with conductive hearing loss. Malformation of structures from which source best explains this?',
      choices: [
        { text: 'Paraxial mesoderm of occipital somites', why: 'Skull base posteriorly.' },
        { text: 'First pharyngeal arch neural crest', why: 'Correct: Treacher Collins.' },
        { text: 'Otic capsule only', why: 'Would not explain jaw and cheeks.' },
        { text: 'Arch 4 lateral plate mesoderm', why: 'Larynx.' },
        { text: 'Notochord', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Mandible, zygomatic bones, malleus and incus are all **arch 1 neural crest** derivatives. Their underdevelopment = **Treacher Collins** (conductive deafness from ossicle defects).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 20-week ultrasound shows no ossified skull vault above the orbits, with disorganized brain tissue floating in the amniotic fluid. Maternal serum AFP is markedly elevated. Which statement is correct?',
      choices: [
        { text: 'The cranial neural tube failed to close in week 4, so the vault never formed (acrania/meroencephaly)', why: 'Correct.' },
        { text: 'Premature sagittal suture fusion', why: 'Skull present.' },
        { text: 'Failure of the chondrocranium only', why: 'The vault is what is missing.' },
        { text: 'A treatable deformation', why: 'Incompatible with life.' },
        { text: 'Positional skull flattening', why: 'No.' },
      ],
      answer: 0,
      explanation: '**Acrania with meroencephaly**: cranial neuropore fails (week 4) → no membranous vault; lethal; ↑ AFP.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A forensic anthropologist examines a newborn skull. The occipital squama, frontal and parietal bones show radiating spicules from central ossification centers, while the basi-occiput, sphenoid body and petrous temporal show residual cartilage. Which statement correctly explains this pattern?',
      choices: [
        { text: 'The vault forms by endochondral ossification and the base by intramembranous ossification', why: 'Reversed.' },
        { text: 'The vault forms intramembranously from mesenchyme; the base forms endochondrally from the chondrocranium', why: 'Correct.' },
        { text: 'All skull bones form endochondrally; spicules mean pathology', why: 'No.' },
        { text: 'The petrous temporal is part of the membranous vault', why: 'Otic capsule (cartilage).' },
        { text: 'The sphenoid body comes from Meckel cartilage', why: 'Hypophyseal cartilage.' },
      ],
      answer: 1,
      explanation: '**Vault = intramembranous** (spicules radiate from primary centers). **Base = endochondral** chondrocranium (parachordal, hypophyseal, otic capsule).',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A woman with epilepsy took valproic acid throughout pregnancy. Her son is born with a triangular forehead, a midline frontal ridge and closely spaced eyes. Which suture fused prematurely?',
      choices: [
        { text: 'Sagittal', why: 'Scaphocephaly.' },
        { text: 'Metopic', why: 'Correct.' },
        { text: 'Bilateral coronal', why: 'Brachycephaly.' },
        { text: 'Unilateral lambdoid', why: 'Posterior asymmetry.' },
        { text: 'None; this is positional', why: 'Midline ridge = fusion.' },
      ],
      answer: 1,
      explanation: '**Metopic synostosis → trigonocephaly**, often with hypotelorism. **Valproic acid** is a listed environmental risk factor.',
      omm: false,
    },
  ],
}
