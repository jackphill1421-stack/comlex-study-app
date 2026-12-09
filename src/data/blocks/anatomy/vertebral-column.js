// Source: ANATOMY/Fall 2021 Vertebral Column (with voiceover).pptx — Dr. A. Imam, MD, PhD (46 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const vertSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Typical vertebra, superior view, with its parts labeled">
<style>
.vt-t{fill:var(--ink);font-size:13px;font-weight:700}
.vt-s{fill:var(--muted);font-size:11px}
.vt-b{fill:var(--ink);font-size:12px;font-weight:700}
.vt-bone{fill:var(--fill1);stroke:var(--ink);stroke-width:2}
.vt-ln{stroke:var(--muted);stroke-width:1}
</style>
<text class="vt-t" x="340" y="18" text-anchor="middle">Typical (lumbar) vertebra, superior view</text>
<text class="vt-s" x="340" y="34" text-anchor="middle">ANTERIOR ↑</text>
<ellipse class="vt-bone" cx="340" cy="92" rx="120" ry="52"/>
<text class="vt-b" x="340" y="96" text-anchor="middle">BODY</text>
<rect class="vt-bone" x="262" y="132" width="30" height="50" rx="6"/>
<rect class="vt-bone" x="388" y="132" width="30" height="50" rx="6"/>
<rect class="vt-bone" x="140" y="170" width="132" height="22" rx="8"/>
<rect class="vt-bone" x="408" y="170" width="132" height="22" rx="8"/>
<path class="vt-bone" d="M266,190 L340,238 L414,190 L420,208 L340,262 L260,208 Z"/>
<rect class="vt-bone" x="328" y="252" width="24" height="46" rx="6"/>
<ellipse cx="277" cy="200" rx="13" ry="10" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2"/>
<ellipse cx="403" cy="200" rx="13" ry="10" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2"/>
<path d="M294,146 L386,146 L340,224 Z" fill="var(--paper)" stroke="var(--c1)" stroke-width="2"/>
<line class="vt-ln" x1="74" y1="140" x2="262" y2="152"/>
<text class="vt-b" x="16" y="144">Pedicle</text>
<line class="vt-ln" x1="130" y1="242" x2="170" y2="192"/>
<text class="vt-b" x="16" y="250">Transverse process</text>
<line class="vt-ln" x1="150" y1="284" x2="266" y2="204"/>
<text class="vt-b" x="16" y="292" fill="var(--c3)">Superior articular</text>
<text class="vt-b" x="16" y="306" fill="var(--c3)">process (facet)</text>
<line class="vt-ln" x1="540" y1="138" x2="350" y2="176"/>
<text class="vt-b" x="664" y="142" text-anchor="end" fill="var(--c1)">Vertebral foramen</text>
<text class="vt-s" x="664" y="156" text-anchor="end">cord + meninges</text>
<line class="vt-ln" x1="600" y1="246" x2="390" y2="222"/>
<text class="vt-b" x="664" y="250" text-anchor="end">Lamina</text>
<line class="vt-ln" x1="560" y1="290" x2="354" y2="282"/>
<text class="vt-b" x="664" y="294" text-anchor="end">Spinous process</text>
<text class="vt-s" x="340" y="322" text-anchor="middle">Arch = pedicles + laminae · 7 processes: 1 spinous, 2 transverse, 4 articular</text>
</svg>`

const discSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Intervertebral disc from above with a posterolateral herniation pressing on a nerve root">
<style>
.dk-t{fill:var(--ink);font-size:13px;font-weight:700}
.dk-s{fill:var(--muted);font-size:11px}
.dk-b{fill:var(--ink);font-size:12px;font-weight:700}
.dk-ln{stroke:var(--muted);stroke-width:1}
</style>
<text class="dk-t" x="340" y="20" text-anchor="middle">Intervertebral disc, superior view</text>
<rect x="250" y="34" width="180" height="10" rx="4" fill="var(--c5)"/>
<text class="dk-s" x="440" y="43">ALL (anterior; broad)</text>
<ellipse cx="340" cy="130" rx="150" ry="82" fill="var(--fill2)" stroke="var(--c1)" stroke-width="3"/>
<ellipse cx="330" cy="135" rx="56" ry="32" fill="var(--fill4)" stroke="var(--c6)" stroke-width="2"/>
<text class="dk-b" x="330" y="139" text-anchor="middle">Nucleus pulposus</text>
<path d="M300,160 C276,190 250,206 236,222 C256,232 280,222 292,206 C300,194 306,180 312,166 Z" fill="var(--fill4)" stroke="var(--c6)" stroke-width="2"/>
<rect x="312" y="210" width="56" height="10" rx="4" fill="var(--c5)"/>
<text class="dk-s" x="340" y="236" text-anchor="middle">PLL (narrow, midline)</text>
<circle cx="214" cy="240" r="14" fill="var(--c2)" stroke="var(--ink)" stroke-width="1.5"/>
<circle cx="466" cy="240" r="14" fill="var(--c2)" stroke="var(--ink)" stroke-width="1.5" opacity="0.55"/>
<line class="dk-ln" x1="540" y1="96" x2="482" y2="112"/>
<text class="dk-b" x="544" y="94" fill="var(--c1)">Annulus fibrosus</text>
<text class="dk-s" x="544" y="108">tough rings; resists</text>
<text class="dk-s" x="544" y="122">compression + rotation</text>
<line class="dk-ln" x1="120" y1="186" x2="246" y2="212"/>
<text class="dk-b" x="16" y="172" fill="var(--c6)">Posterolateral</text>
<text class="dk-b" x="16" y="186" fill="var(--c6)">herniation</text>
<line class="dk-ln" x1="120" y1="262" x2="202" y2="246"/>
<text class="dk-b" x="16" y="260" fill="var(--c2)">Nerve root</text>
<text class="dk-s" x="16" y="274">compressed</text>
<text class="dk-s" x="340" y="268" text-anchor="middle">POSTERIOR ↓ (vertebral canal)</text>
<text class="dk-s" x="340" y="290" text-anchor="middle">The disc has no blood supply: the largest avascular structure in the body</text>
</svg>`

export default {
  summary: [
    '**33 vertebrae:** **7 cervical, 12 thoracic, 5 lumbar, 5 sacral (fused), 4 coccygeal (fused)**, linked by fibrocartilaginous **intervertebral discs** (about **one-quarter of the column\'s length**). A typical vertebra = **body** (anterior) + **vertebral arch** (pedicles + laminae, posterior) around the **vertebral foramen**; the arch gives **7 processes**: 1 spinous, 2 transverse, 4 articular (zygapophyses).',
    '**Regional ID:** cervical = **transverse foramina** (vertebral artery), small bodies, **bifid spines**, large triangular foramen. **C1 (atlas)**: **no body, no spinous process**, anterior/posterior arches and lateral masses. **C2 (axis)**: **dens**. **C7 (vertebra prominens)**: longest **non-bifid** spine. Thoracic = **heart-shaped body**, small **circular** foramen, long downward spines, **costal facets** on body and transverse processes (T11–T12: one full facet on the body, none on the TP). Lumbar = large **kidney-shaped** body, thick laminae, short **quadrangular** spines.',
    '**Sacrum:** 5 fused vertebrae, wedge-shaped; **sacral hiatus** where the S5 (± S4) laminae fail to fuse; **4 pairs** of anterior and posterior foramina; the **subarachnoid space ends at the lower border of S2**. Atlanto-occipital joints = **flexion/extension, lateral flexion**; atlanto-axial joints (three synovial joints; **alar, apical, cruciate** ligaments) = **rotation**.',
    '**Disc:** gel **nucleus pulposus** inside a tire-like **annulus fibrosus**; the nucleus loads and passes the load to the annulus; when the annulus fails, the nucleus **herniates** and compresses nerve roots. Discs are the **largest avascular structures**. Ligaments: **ALL** and **PLL** (bodies), **ligamentum flavum** (laminae; yellow, "strongest" per lecture), **interspinous**, **supraspinous** → **nuchal ligament** (EOP to C7). **Facets** are innervated by **articular branches of the dorsal rami**; everything else (periosteum, PLL, annulus, dura) by **recurrent meningeal branches**.',
    '**Curvatures:** **primary** (thoracic, sacral; present at birth; concave anteriorly) vs **secondary** (**cervical** when the child holds the head up, **lumbar** when the child stands/walks). Abnormal: **scoliosis** (lateral), **kyphosis** (exaggerated thoracic), **lordosis** (exaggerated lumbar). **Spina bifida**: failure of vertebral arches: **occulta** (L5–S1), **cystica with meningocele**, **cystica with meningomyelocele**. **Laminectomy** opens the canal.',
  ],

  sections: [
    {
      id: 'structure',
      title: 'Vertebral column and the typical vertebra',
      nodes: [
        {
          type: 'list',
          items: [
            '**Central bony pillar** of the body: supports the skull, pectoral girdle, upper limbs and thoracic cage; protects the **spinal cord, nerve roots and meninges**.',
            '**33 vertebrae**: 7 cervical, 12 thoracic, 5 lumbar, 5 sacral, 4 coccygeal. Flexible because of the fibrocartilaginous **intervertebral discs**.',
            'Typical vertebra: rounded **body** anteriorly, **vertebral arch** posteriorly. Body + arch + pedicles enclose the **vertebral foramen**; stacked foramina form the **vertebral canal**.',
            '**Spinous process** (1): projects posteriorly/posteroinferiorly from the union of the two laminae. **Transverse processes** (2): posterolaterally from the pedicle–lamina junction. **Articular processes (zygapophyses)** (4): superior and inferior, left and right, also from the pedicle–lamina junction.',
          ],
        },
        { type: 'svg', title: 'Parts of a typical vertebra', svg: vertSvg },
        {
          type: 'table',
          title: 'Regional features',
          head: ['Region', 'Body', 'Vertebral foramen', 'Spinous process', 'Unique feature'],
          rows: [
            ['**Cervical (typical C3–C6)**', 'Small, broad side to side', '**Large, triangular**', 'Short, **bifid**', '**Transverse foramina** (vertebral artery); superior facets face **posterosuperiorly**'],
            ['**Thoracic (typical T2–T8)**', 'Medium, **heart-shaped**', 'Small, **circular**', '**Long, inclined downward**', '**Costal facets**: two pairs of demifacets on the body + facet on the transverse process for the rib tubercle'],
            ['**Lumbar**', '**Large, kidney-shaped**', 'Triangular', '**Short, flat, quadrangular**, projects backward', 'Thick laminae; long slender transverse processes'],
            ['**Sacrum**', '5 fused; wedge-shaped, concave anteriorly', 'Forms the **sacral canal**', 'Median sacral crest', 'Base with L5, apex with coccyx, sides with ilia (**SI joints**); **sacral hiatus**'],
            ['**Coccyx**', '4 fused; small triangle', '—', '—', 'Base articulates with the sacrum'],
          ],
        },
        {
          type: 'table',
          title: 'Atypical vertebrae',
          head: ['Vertebra', 'Distinguishing features'],
          rows: [
            ['**C1 (atlas)**', '**No body, no spinous process**; anterior and posterior arches; **lateral masses**: upper surface = **atlanto-occipital** joint, lower surface = **atlanto-axial** joint'],
            ['**C2 (axis)**', 'Peg-like **dens (odontoid process)** projecting up from the body'],
            ['**C7 (vertebra prominens)**', '**Longest spinous process**, **not bifid** (palpable landmark)'],
            ['**T1**', 'Pair of **superior circular** facets + small inferior demifacets; TP facet; long horizontal spine'],
            ['**T9**', 'Often **no inferior demifacets**'],
            ['**T10**', 'No inferior demifacets; transverse process **has** a facet'],
            ['**T11, T12**', '**One complete facet** on the body; **no transverse process facet**; T12 inferior facets face **laterally** (lumbar-like)'],
          ],
        },
        {
          type: 'list',
          title: 'Sacrum details',
          items: [
            'Sacral **vertebral foramina** form the **sacral canal**, which contains the anterior and posterior roots of the sacral and coccygeal nerves.',
            'The laminae of **S5** (sometimes S4) fail to meet in the midline → **sacral hiatus**.',
            'The canal holds the lower **subarachnoid space** down to the **lower border of S2**.',
            '**Four pairs** of foramina on both the anterior and posterior surfaces.',
          ],
        },
        { type: 'slide', n: 4, caption: 'Regions of the vertebral column.', identify: ['Cervical, thoracic, lumbar, sacral, coccygeal regions', 'Curvatures in lateral view'] },
        { type: 'slide', n: 6, caption: 'General structure of a vertebra.', identify: ['Body', 'Pedicles and laminae', 'Spinous, transverse and articular processes'] },
        { type: 'slide', n: 9, caption: 'Typical cervical vertebra.', identify: ['Transverse foramen', 'Bifid spinous process', 'Large triangular vertebral foramen'] },
        { type: 'slide', n: 10, caption: 'Atlas (C1).', identify: ['Anterior and posterior arches', 'Lateral masses', 'No body, no spinous process'] },
        { type: 'slide', n: 11, caption: 'Axis (C2).', identify: ['Dens (odontoid process)', 'Body of C2'] },
        { type: 'slide', n: 12, caption: 'Atlas and axis articulated.', identify: ['Dens against the anterior arch of C1', 'Transverse ligament holding the dens'] },
        { type: 'slide', n: 13, caption: 'C7, vertebra prominens.', identify: ['Long non-bifid spinous process'] },
        { type: 'slide', n: 15, caption: 'Vertebral artery passing through the transverse foramina.', identify: ['Vertebral artery', 'Transverse foramina of C6–C1'] },
        { type: 'slide', n: 16, caption: 'Typical thoracic vertebra.', identify: ['Heart-shaped body', 'Costal demifacets', 'Transverse costal facet'] },
        { type: 'slide', n: 18, caption: 'Atypical thoracic vertebrae.', identify: ['T1 full superior facet', 'T11–T12 single facet, no TP facet'] },
        { type: 'slide', n: 19, caption: 'Lumbar vertebra.', identify: ['Kidney-shaped body', 'Short quadrangular spinous process'] },
        { type: 'slide', n: 20, caption: 'Sacrum.', identify: ['Base and promontory', 'Sacral foramina', 'Auricular surface for the SI joint'] },
        { type: 'slide', n: 21, caption: 'Sacral canal and sacral hiatus.', identify: ['Sacral hiatus', 'Sacral canal'] },
      ],
    },

    {
      id: 'joints',
      title: 'Joints, intervertebral discs and ligaments',
      nodes: [
        {
          type: 'table',
          title: 'Joints of the vertebral column',
          head: ['Joint', 'Type', 'Movement / notes'],
          rows: [
            ['**Atlanto-occipital**', 'Synovial: **occipital condyles** on the superior facets of the **lateral masses of C1**', '**Flexion, extension, lateral flexion** ("yes")'],
            ['**Atlanto-axial** (3 joints)', 'Synovial: two lateral facet joints + the **median pivot** (dens with the anterior arch of C1)', '**Extensive rotation** of the atlas (and head) on the axis ("no"); stabilized by **apical, alar and cruciate** ligaments'],
            ['**Intervertebral disc joints**', '**Cartilaginous** (symphysis) between bodies', 'Discs make up about **one-quarter** of the column length'],
            ['**Zygapophyseal (facet) joints**', '**Synovial**, between articular processes of adjacent arches', 'Orientation of the facets guides regional motion'],
            ['**Spines, laminae, transverse processes**', '**Fibrous syndesmoses** via ligaments', 'See ligament table'],
          ],
        },
        {
          type: 'list',
          title: 'Intervertebral discs',
          items: [
            'Peripheral **annulus fibrosus** (sturdy tire) encasing a gel-like **nucleus pulposus**.',
            'The annulus improves **rotational stability** and resists **compression**.',
            'Body weight loads the **nucleus**, which is compressed and transfers the load to the **annulus**. If the annulus fails, the nucleus is forced out (**herniated nucleus pulposus**) and can compress adjacent **spinal nerves**.',
            'Discs are the **largest structures in the body without a blood supply** (they heal poorly).',
          ],
        },
        { type: 'svg', title: 'Disc structure and herniation', svg: discSvg },
        {
          type: 'table',
          title: 'Ligaments',
          head: ['Ligament', 'Connects', 'Notes'],
          rows: [
            ['**Anterior longitudinal (ALL)**', 'Front of vertebral bodies and annulus, **skull base → sacrum**', 'Primary stabilizer; about 1 inch wide'],
            ['**Posterior longitudinal (PLL)**', 'Back of bodies and annulus, inside the canal, skull base → sacrum', 'Primary stabilizer; continues above as the **tectorial membrane**'],
            ['**Ligamentum flavum**', '**Laminae** of adjacent vertebrae (in front of and between them); also in front of the facet capsules', '**Yellow** (elastic); called the **strongest** in the lecture; protects cord and nerves'],
            ['**Interspinous**', 'Adjacent spinous processes', 'Thin; blends with the ligamentum flavum'],
            ['**Supraspinous**', 'Tips of the spinous processes', 'Expands in the neck as the **nuchal ligament**'],
            ['**Nuchal ligament**', '**External occipital protuberance** and median nuchal line → **spinous process of C7**', 'Thickened fibroelastic supraspinous ligament'],
            ['**Intertransverse**', 'Transverse processes', '—'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Ligament mechanics and disc herniation',
          beyondLecture: true,
          items: [
            '**ALL** limits **extension** (torn in hyperextension/whiplash); **PLL** and **ligamentum flavum** limit **flexion**.',
            'The PLL is **narrow** in the lumbar region, so the nucleus usually herniates **posterolaterally**, beside it.',
            'A posterolateral lumbar herniation compresses the root that exits **one level below**: **L4–L5 disc → L5 root**, **L5–S1 disc → S1 root**. (In the neck, the C5–C6 disc → C6 root.)',
            '**L4**: patellar reflex, medial leg. **L5**: great-toe extension/dorsiflexion, dorsum of foot. **S1**: Achilles reflex, plantarflexion, lateral foot.',
          ],
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'Facet orientation and somatic dysfunction',
          beyondLecture: true,
          items: [
            'Facet planes steer motion: **cervical** (backward-upward-medial, ~45°) favor rotation and side-bending together; **thoracic** (backward-upward-lateral, coronal) favor rotation; **lumbar** (backward-medial, sagittal) favor flexion/extension and limit rotation.',
            'Because the **facets are innervated by the dorsal (posterior) ramus**, facet irritation produces **paraspinal tenderness, hypertonicity and restricted motion** in the same segment: the anatomic basis of segmental somatic dysfunction.',
          ],
        },
        { type: 'slide', n: 25, caption: 'Atlanto-axial joint and its ligaments.', identify: ['Dens', 'Alar ligaments', 'Cruciate (transverse) ligament'] },
        { type: 'slide', n: 27, caption: 'Intervertebral disc.', identify: ['Annulus fibrosus', 'Nucleus pulposus'] },
        { type: 'slide', n: 28, caption: 'Disc loading and herniation of the nucleus pulposus.', identify: ['Herniated nucleus', 'Compressed spinal nerve'] },
        { type: 'slide', n: 29, caption: 'Zygapophyseal (facet) joints.', identify: ['Superior and inferior articular processes', 'Facet joint capsule'] },
        { type: 'slide', n: 30, caption: 'Ligaments of the vertebral column.', identify: ['ALL', 'PLL', 'Ligamentum flavum', 'Supraspinous and interspinous ligaments'] },
        { type: 'slide', n: 31, caption: 'Ligaments in sagittal section.', identify: ['ALL in front of the bodies', 'PLL inside the canal', 'Ligamentum flavum between laminae'] },
      ],
    },

    {
      id: 'neurovasc',
      title: 'Nerves and vessels of the vertebral column',
      nodes: [
        {
          type: 'list',
          title: 'Innervation',
          items: [
            '**Meningeal (recurrent) branches** of the spinal nerves re-enter the canal through the **intervertebral foramina** and supply: **periosteum, ligamentum flavum, annulus fibrosus, PLL, spinal dura, blood vessels**.',
            'Their **external branches** stay outside the column and supply the **annulus fibrosus** and **ALL**.',
            '**Exception:** the **zygapophyseal joints** are supplied by **articular branches of the dorsal (posterior) ramus**.',
          ],
        },
        {
          type: 'table',
          title: 'Arteries (spinal branches by region)',
          head: ['Region', 'Source arteries'],
          rows: [
            ['**Neck**', '**Vertebral** and **ascending cervical** arteries'],
            ['**Thorax**', '**Posterior intercostal** arteries'],
            ['**Abdomen**', '**Subcostal** and **lumbar** arteries'],
            ['**Pelvis**', '**Iliolumbar** and **lateral and medial sacral** arteries'],
          ],
          caption: 'Periosteal and equatorial branches supply the outer bone. **Spinal branches** enter the intervertebral foramina and split into anterior (to the body; nutrient arteries) and posterior (to the arch) canal branches, then continue as **radicular** arteries (roots) or **segmental medullary** arteries (spinal cord).',
        },
        {
          type: 'list',
          title: 'Veins',
          items: [
            '**Internal vertebral (epidural) venous plexus** (anterior and posterior longitudinal channels) inside the canal; **external vertebral venous plexus** outside.',
            '**Intervertebral veins** drain both plexuses through the intervertebral foramina into the **vertebral veins** (neck) and **segmental veins** → SVC/IVC.',
            '**Basivertebral veins**: the large veins draining the **vertebral bodies** into the internal plexus.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Batson plexus',
          beyondLecture: true,
          items: [
            'The vertebral venous plexuses are **valveless** and connect pelvic, abdominal and thoracic veins with the spine and skull.',
            'Raised intra-abdominal pressure (cough, strain) can push blood, and **tumor cells**, backward into the vertebrae: the route for **prostate, breast and other cancers to metastasize to the spine** without passing through the lungs.',
          ],
        },
        { type: 'slide', n: 34, caption: 'Innervation of the vertebral column.', identify: ['Recurrent meningeal branch', 'Articular branches of the dorsal ramus to the facet joint'] },
        { type: 'slide', n: 38, caption: 'Venous drainage of a vertebra.', identify: ['Basivertebral vein', 'Internal and external vertebral venous plexuses', 'Intervertebral vein'] },
      ],
    },

    {
      id: 'curves',
      title: 'Curvatures and clinical correlations',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why two kinds of curves',
          items: [
            'The embryonic column is one long **C-shape** (concave anteriorly). The **thoracic and sacral** curves keep that shape: **primary curvatures**, present at birth.',
            '**Secondary curvatures** (concave posteriorly) form after birth as muscles pull on the column: **cervical** when the infant starts to **hold its head up**, **lumbar** when the child **stands and walks**.',
          ],
        },
        {
          type: 'table',
          head: ['Curvature', 'Type', 'Abnormal exaggeration'],
          rows: [
            ['**Cervical**', 'Secondary (anterior convexity)', '—'],
            ['**Thoracic**', 'Primary (posterior convexity)', '**Kyphosis**'],
            ['**Lumbar**', 'Secondary (anterior convexity)', '**Lordosis**'],
            ['**Sacral**', 'Primary (posterior convexity)', '—'],
            ['Any region', '—', '**Scoliosis** = abnormal **lateral** curvature'],
          ],
        },
        {
          type: 'table',
          title: 'Congenital anomaly: spina bifida (failure of vertebral arches to fuse)',
          head: ['Type', 'What protrudes', 'Notes'],
          rows: [
            ['**Spina bifida occulta**', 'Nothing; defect hidden under skin', 'Usually **L5–S1**; often a **tuft of hair** or dimple over it (beyond lecture: usually asymptomatic)'],
            ['**Spina bifida cystica + meningocele**', '**Meninges** (CSF-filled sac)', 'Cord stays in the canal'],
            ['**Spina bifida cystica + meningomyelocele**', '**Meninges + spinal cord/roots**', 'Neurologic deficits below the lesion'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Neural tube defect extras',
          beyondLecture: true,
          items: [
            'Open defects (meningocele, myelomeningocele) leak **AFP**: elevated **maternal serum and amniotic AFP**, plus **acetylcholinesterase** in amniotic fluid.',
            'Prevention: **folic acid** before conception and early in pregnancy; risk increases with **valproate/carbamazepine** and maternal diabetes.',
            'Myelomeningocele is associated with **Chiari II** malformation and hydrocephalus.',
          ],
        },
        {
          type: 'list',
          title: 'Laminectomy',
          items: [
            'Surgical removal of one or more **spinous processes and laminae** to gain access to the **vertebral canal** (decompress the cord or roots, remove tumors or herniated discs).',
          ],
        },
        { type: 'slide', n: 42, caption: 'Primary and secondary curvatures.', identify: ['Thoracic and sacral (primary)', 'Cervical and lumbar (secondary)'] },
        { type: 'slide', n: 43, caption: 'Scoliosis, kyphosis and lordosis.', identify: ['Lateral curvature', 'Exaggerated thoracic curve', 'Exaggerated lumbar curve'] },
        { type: 'slide', n: 44, caption: 'Laminectomy.', identify: ['Removed laminae and spinous process', 'Exposed vertebral canal'] },
        { type: 'slide', n: 45, caption: 'Spina bifida.', identify: ['Occulta', 'Meningocele', 'Meningomyelocele'] },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'The adult vertebral column normally contains how many lumbar vertebrae?',
      choices: [
        { text: '4', why: 'Coccygeal count.' },
        { text: '5', why: 'Correct.' },
        { text: '7', why: 'Cervical.' },
        { text: '12', why: 'Thoracic.' },
        { text: '6', why: 'No.' },
      ],
      answer: 1,
      explanation: '7 cervical, 12 thoracic, **5 lumbar**, 5 sacral, 4 coccygeal = 33.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'An isolated vertebra has transverse foramina and a bifid spinous process. Which region is it from?',
      choices: [
        { text: 'Cervical', why: 'Correct.' },
        { text: 'Thoracic', why: 'Costal facets, long spines.' },
        { text: 'Lumbar', why: 'Kidney-shaped body.' },
        { text: 'Sacral', why: 'Fused.' },
        { text: 'Coccygeal', why: 'Rudimentary.' },
      ],
      answer: 0,
      explanation: '**Transverse foramina** (for the vertebral artery) are unique to **cervical** vertebrae.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which vertebra has no body and no spinous process?',
      choices: [
        { text: 'C2', why: 'Has a body and dens.' },
        { text: 'C1', why: 'Correct.' },
        { text: 'C7', why: 'Longest spine.' },
        { text: 'T1', why: 'Typical body.' },
        { text: 'L5', why: 'Large body.' },
      ],
      answer: 1,
      explanation: 'The **atlas** has arches and **lateral masses** instead of a body and spine.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'The vertebra prominens is:',
      choices: [
        { text: 'C1', why: 'No spine.' },
        { text: 'C2', why: 'Dens.' },
        { text: 'C7', why: 'Correct.' },
        { text: 'T1', why: 'Long horizontal spine, but not this name.' },
        { text: 'L5', why: 'No.' },
      ],
      answer: 2,
      explanation: '**C7**: longest, **non-bifid** spinous process.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'A vertebra with a heart-shaped body, a small circular vertebral foramen and costal facets is from which region?',
      choices: [
        { text: 'Cervical', why: 'Triangular foramen.' },
        { text: 'Thoracic', why: 'Correct.' },
        { text: 'Lumbar', why: 'Kidney-shaped body.' },
        { text: 'Sacral', why: 'No.' },
        { text: 'Coccygeal', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Typical thoracic (T2–T8): **heart-shaped** body, **circular** foramen, **costal facets**.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which thoracic vertebrae have a single complete costal facet on the body and no facet on the transverse process?',
      choices: [
        { text: 'T1 and T2', why: 'T1 has a full superior facet, but also a TP facet.' },
        { text: 'T5 and T6', why: 'Typical.' },
        { text: 'T9 and T10', why: 'T10 still has a TP facet.' },
        { text: 'T11 and T12', why: 'Correct.' },
        { text: 'T8 only', why: 'Typical.' },
      ],
      answer: 3,
      explanation: 'Ribs 11 and 12 are floating and have **no tubercle articulation**, so **T11–T12** lack TP facets.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'The sacral hiatus results from:',
      choices: [
        { text: 'Fusion of the S1 and L5 bodies', why: 'Sacralization; different thing.' },
        { text: 'Failure of the S5 (± S4) laminae to meet in the midline', why: 'Correct.' },
        { text: 'An absent coccyx', why: 'No.' },
        { text: 'Erosion by the dural sac', why: 'No.' },
        { text: 'Unfused transverse processes', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lecture: the laminae of S5 (sometimes S4) fail to meet → **sacral hiatus**.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'The subarachnoid space normally ends at the level of:',
      choices: [
        { text: 'L1', why: 'Where the cord ends.' },
        { text: 'L4', why: 'No.' },
        { text: 'Lower border of S2', why: 'Correct.' },
        { text: 'Coccyx tip', why: 'No.' },
        { text: 'S5', why: 'Sacral hiatus.' },
      ],
      answer: 2,
      explanation: 'The dural sac and subarachnoid space extend to the **lower border of S2**.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which statement about intervertebral discs is correct?',
      choices: [
        { text: 'The annulus fibrosus is gel-like', why: 'The nucleus is gel-like.' },
        { text: 'They are the largest avascular structures in the body', why: 'Correct.' },
        { text: 'They are synovial joints', why: 'Cartilaginous.' },
        { text: 'They make up half of the column\'s length', why: 'About one-quarter.' },
        { text: 'The nucleus resists rotation', why: 'The annulus does.' },
      ],
      answer: 1,
      explanation: 'Discs have **no blood supply**; nucleus pulposus = gel; annulus = tire-like rings.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Which ligament connects the laminae of adjacent vertebrae?',
      choices: [
        { text: 'Anterior longitudinal', why: 'Bodies, front.' },
        { text: 'Posterior longitudinal', why: 'Bodies, back.' },
        { text: 'Ligamentum flavum', why: 'Correct.' },
        { text: 'Supraspinous', why: 'Spine tips.' },
        { text: 'Intertransverse', why: 'TPs.' },
      ],
      answer: 2,
      explanation: '**Ligamentum flavum** (yellow) joins the laminae.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'The zygapophyseal (facet) joints are innervated by:',
      choices: [
        { text: 'Recurrent meningeal branches', why: 'These supply PLL, dura, annulus, periosteum.' },
        { text: 'Articular branches of the dorsal (posterior) rami', why: 'Correct.' },
        { text: 'Gray rami communicantes only', why: 'No.' },
        { text: 'Anterior rami', why: 'No.' },
        { text: 'Splanchnic nerves', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lecture: everything in the column via meningeal branches **except the facets**, which get **dorsal ramus articular branches**.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which curvatures are secondary?',
      choices: [
        { text: 'Thoracic and sacral', why: 'Primary.' },
        { text: 'Cervical and lumbar', why: 'Correct.' },
        { text: 'Cervical and thoracic', why: 'No.' },
        { text: 'Lumbar and sacral', why: 'No.' },
        { text: 'All four are primary', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Cervical** (head holding) and **lumbar** (standing/walking) develop after birth.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 38-year-old man lifts a heavy box and develops low back pain radiating down his left leg, worse with sitting and bending forward, with a positive straight-leg raise. MRI shows material protruding posterolaterally from the L4–L5 disc. What has herniated, and through what?',
      choices: [
        { text: 'Annulus fibrosus through the nucleus pulposus', why: 'Reversed.' },
        { text: 'Nucleus pulposus through a tear in the annulus fibrosus', why: 'Correct.' },
        { text: 'Ligamentum flavum into the canal', why: 'Buckling occurs in stenosis.' },
        { text: 'Facet joint synovium', why: 'Synovial cyst; not this picture.' },
        { text: 'Vertebral body through the endplate', why: 'Schmorl node.' },
      ],
      answer: 1,
      explanation: 'Load on the **nucleus** passes to the annulus; when the **annulus** fails, the **nucleus** herniates and compresses the root.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'For the patient above (posterolateral L4–L5 herniation), which root is most likely compressed, and which finding fits?',
      choices: [
        { text: 'L4; absent patellar reflex', why: 'L4 exits above the L4–L5 disc.' },
        { text: 'L5; weak great-toe extension and numbness on the dorsum of the foot', why: 'Correct.' },
        { text: 'S1; absent Achilles reflex', why: 'L5–S1 disc.' },
        { text: 'S2–S4; saddle anesthesia', why: 'Cauda equina.' },
        { text: 'L3; weak hip adduction', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Posterolateral lumbar herniations hit the **traversing root one level below**: L4–L5 → **L5** (EHL weakness, dorsum of foot).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A newborn has a tuft of hair over the lower lumbar spine. Neurologic exam is normal and there is no sac. What is the most likely finding?',
      choices: [
        { text: 'Meningomyelocele', why: 'Visible sac with neural tissue; deficits.' },
        { text: 'Meningocele', why: 'Visible CSF sac.' },
        { text: 'Spina bifida occulta at L5–S1', why: 'Correct.' },
        { text: 'Sacral agenesis', why: 'No.' },
        { text: 'Scoliosis', why: 'No.' },
      ],
      answer: 2,
      explanation: '**Occulta**: hidden arch defect, typically **L5–S1**, marked by hair or a dimple.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A newborn has a lumbosacral sac containing meninges and neural tissue with flaccid paralysis of both legs. Maternal serum AFP had been elevated. Which condition is this?',
      choices: [
        { text: 'Spina bifida occulta', why: 'No sac.' },
        { text: 'Spina bifida cystica with meningocele', why: 'Meninges only; usually no deficit.' },
        { text: 'Spina bifida cystica with meningomyelocele', why: 'Correct.' },
        { text: 'Anencephaly', why: 'Cranial.' },
        { text: 'Sacrococcygeal teratoma', why: 'Tumor.' },
      ],
      answer: 2,
      explanation: 'Cord + meninges in the sac = **meningomyelocele**; open defects raise AFP.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 13-year-old girl is noted at a school screening to have uneven shoulders and a rib hump on forward bending. Which abnormal curvature is this?',
      choices: [
        { text: 'Kyphosis', why: 'Exaggerated thoracic (sagittal).' },
        { text: 'Lordosis', why: 'Exaggerated lumbar.' },
        { text: 'Scoliosis', why: 'Correct.' },
        { text: 'Spondylolisthesis', why: 'Slippage.' },
        { text: 'Normal primary curvature', why: 'No.' },
      ],
      answer: 2,
      explanation: 'Abnormal **lateral** curvature = **scoliosis**; the forward-bend (Adams) test shows the rotational rib hump.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 74-year-old woman with osteoporosis has several thoracic compression fractures and a progressively stooped, rounded upper back. Which curvature is exaggerated?',
      choices: [
        { text: 'Cervical lordosis', why: 'No.' },
        { text: 'Thoracic kyphosis', why: 'Correct.' },
        { text: 'Lumbar lordosis', why: 'No.' },
        { text: 'Sacral curve', why: 'No.' },
        { text: 'Lateral (scoliotic) curve', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Anterior wedge fractures exaggerate the primary **thoracic** curve → **kyphosis** ("dowager hump").',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 68-year-old man with prostate cancer has lumbar vertebral metastases but a clear chest CT. Which anatomic feature best explains spread to the spine without lung involvement?',
      choices: [
        { text: 'Lymphatic drainage to the thoracic duct', why: 'Would pass the lungs.' },
        { text: 'Valveless vertebral venous plexuses connecting pelvic veins to the vertebrae', why: 'Correct.' },
        { text: 'Direct invasion through the sacrum', why: 'Not to the lumbar spine.' },
        { text: 'Lumbar arteries', why: 'Arterial spread requires passing the lungs first.' },
        { text: 'Basivertebral arteries', why: 'They are veins.' },
      ],
      answer: 1,
      explanation: 'The internal/external vertebral (Batson) plexuses are **valveless**; increased abdominal pressure drives blood and tumor cells into the vertebral bodies.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A surgeon performs a lumbar laminectomy to decompress a nerve root. After removing the spinous process, which ligament connecting the laminae is removed to enter the vertebral canal?',
      choices: [
        { text: 'Anterior longitudinal ligament', why: 'In front of the bodies.' },
        { text: 'Posterior longitudinal ligament', why: 'In front of the cord, behind the bodies.' },
        { text: 'Ligamentum flavum', why: 'Correct.' },
        { text: 'Nuchal ligament', why: 'Cervical.' },
        { text: 'Iliolumbar ligament', why: 'Pelvis.' },
      ],
      answer: 2,
      explanation: 'Laminectomy removes spines + **laminae**, together with the **ligamentum flavum** that joins them.',
      omm: false,
    },
    {
      id: 'c9',
      stem:
        'A 30-year-old has focal lumbar paraspinal tenderness and restricted extension at one segment, which reproduces his pain when the facets are loaded. A physician plans to block the nerve carrying pain from that facet. Which nerve?',
      choices: [
        { text: 'Recurrent meningeal branch', why: 'Supplies the disc, PLL and dura, not the facet.' },
        { text: 'Medial (articular) branch of the dorsal ramus', why: 'Correct.' },
        { text: 'Anterior ramus', why: 'Limb and anterior trunk.' },
        { text: 'Sympathetic trunk', why: 'No.' },
        { text: 'Femoral nerve', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Facets are innervated by **articular branches of the dorsal ramus** (the medial branch): the target of facet blocks and radiofrequency ablation.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
