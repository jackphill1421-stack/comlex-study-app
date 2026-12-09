// Source: ANATOMY/04EMB_Weeks 3-8..pptx — Dr. Ehab Ishteiwy, MD (39 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const mesoSvg = `
<svg viewBox="0 0 680 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cross-section of a day 21 embryo showing neural tube, notochord, paraxial, intermediate and lateral plate mesoderm with its somatic and splanchnic layers">
<style>
.ms-t{fill:var(--ink);font-size:13px;font-weight:700}
.ms-s{fill:var(--muted);font-size:11px}
.ms-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.ms-l{stroke:var(--line);stroke-width:1}
</style>
<text class="ms-t" x="340" y="18" text-anchor="middle">Mesoderm at ~day 21 (cross-section, left half labeled)</text>
<path d="M40,74 Q340,40 640,74" fill="none" stroke="var(--c3)" stroke-width="5"/>
<text class="ms-b" x="580" y="50" fill="var(--c3)">ECTODERM</text>
<circle cx="340" cy="84" r="20" fill="var(--fill1)" stroke="var(--c3)" stroke-width="3"/>
<text class="ms-s" x="340" y="88" text-anchor="middle">NT</text>
<circle cx="340" cy="122" r="9" fill="var(--fill5)" stroke="var(--ink)" stroke-width="1.5"/>
<rect x="246" y="78" width="70" height="56" rx="20" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<rect x="364" y="78" width="70" height="56" rx="20" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<rect x="196" y="100" width="40" height="30" rx="10" fill="var(--fill4)" stroke="var(--c6)" stroke-width="2"/>
<rect x="444" y="100" width="40" height="30" rx="10" fill="var(--fill4)" stroke="var(--c6)" stroke-width="2"/>
<path d="M190,104 L50,96" stroke="var(--c4)" stroke-width="7"/>
<path d="M190,126 L50,136" stroke="var(--c5)" stroke-width="7"/>
<path d="M490,104 L630,96" stroke="var(--c4)" stroke-width="7"/>
<path d="M490,126 L630,136" stroke="var(--c5)" stroke-width="7"/>
<text class="ms-s" x="108" y="122" text-anchor="middle">coelom</text>
<path d="M40,150 Q340,170 640,150" fill="none" stroke="var(--c5)" stroke-width="3" stroke-dasharray="6 3"/>
<text class="ms-b" x="580" y="180" fill="var(--c5)">ENDODERM</text>
<line class="ms-l" x1="340" y1="131" x2="340" y2="200"/>
<line class="ms-l" x1="270" y1="134" x2="262" y2="200"/>
<line class="ms-l" x1="214" y1="130" x2="196" y2="246"/>
<line class="ms-l" x1="80" y1="98" x2="40" y2="200"/>
<line class="ms-l" x1="100" y1="133" x2="40" y2="262"/>
<rect x="310" y="196" width="160" height="40" rx="8" fill="var(--paper)" stroke="var(--line)"/>
<text class="ms-b" x="318" y="214">Notochord</text>
<text class="ms-s" x="318" y="228">→ nucleus pulposus</text>
<rect x="196" y="196" width="108" height="40" rx="8" fill="var(--fill2)" stroke="var(--c1)"/>
<text class="ms-b" x="204" y="214" fill="var(--c1)">Paraxial</text>
<text class="ms-s" x="204" y="228">→ somites</text>
<rect x="176" y="244" width="200" height="40" rx="8" fill="var(--fill4)" stroke="var(--c6)"/>
<text class="ms-b" x="184" y="262" fill="var(--c6)">Intermediate</text>
<text class="ms-s" x="184" y="276">→ kidneys, gonads (urogenital)</text>
<rect x="20" y="196" width="168" height="44" rx="8" fill="var(--paper)" stroke="var(--c4)"/>
<text class="ms-b" x="28" y="214" fill="var(--c4)">Somatic (parietal) LPM</text>
<text class="ms-s" x="28" y="230">+ ectoderm = somatopleure</text>
<rect x="20" y="258" width="150" height="56" rx="8" fill="var(--paper)" stroke="var(--c5)"/>
<text class="ms-b" x="28" y="276" fill="var(--c5)">Splanchnic</text>
<text class="ms-b" x="28" y="290" fill="var(--c5)">(visceral) LPM</text>
<text class="ms-s" x="28" y="306">+ endoderm = splanchnopleure</text>
<text class="ms-s" x="400" y="262">NT = neural tube</text>
<text class="ms-s" x="400" y="278">LPM = lateral plate mesoderm</text>
<text class="ms-s" x="400" y="294">Coelom between the two LPM layers</text>
<text class="ms-s" x="400" y="310">→ pleural, pericardial, peritoneal cavities</text>
</svg>`

const sbSvg = `
<svg viewBox="0 0 680 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Spectrum of spina bifida from occulta to meningocele, meningomyelocele and myeloschisis">
<style>
.sb-t{fill:var(--ink);font-size:13px;font-weight:700}
.sb-s{fill:var(--muted);font-size:11px}
.sb-b{fill:var(--ink);font-size:12px;font-weight:700}
.sb-skin{fill:none;stroke:var(--c6);stroke-width:3}
.sb-dura{fill:var(--fill2);stroke:var(--c1);stroke-width:2}
.sb-cord{fill:var(--fill3);stroke:var(--c3);stroke-width:2}
.sb-bone{fill:var(--fill5);stroke:var(--ink);stroke-width:1.5}
</style>
<text class="sb-t" x="340" y="18" text-anchor="middle">Spina bifida: mild → severe</text>
<g>
<path class="sb-skin" d="M20,70 L150,70"/>
<path d="M84,70 l-3,-14 M88,70 l1,-16 M92,70 l4,-13" stroke="var(--ink)" stroke-width="1.2"/>
<rect class="sb-bone" x="30" y="84" width="34" height="18"/>
<rect class="sb-bone" x="106" y="84" width="34" height="18"/>
<ellipse class="sb-dura" cx="85" cy="136" rx="42" ry="22"/>
<ellipse class="sb-cord" cx="85" cy="136" rx="20" ry="12"/>
<text class="sb-b" x="85" y="190" text-anchor="middle">OCCULTA</text>
<text class="sb-s" x="85" y="206" text-anchor="middle">arch defect only (L5/S1)</text>
<text class="sb-s" x="85" y="220" text-anchor="middle">skin intact; hair tuft</text>
<text class="sb-s" x="85" y="234" text-anchor="middle">usually no symptoms</text>
</g>
<g>
<path class="sb-skin" d="M180,96 L208,96 Q248,30 288,96 L310,96"/>
<path class="sb-dura" d="M216,104 Q248,44 280,104 Z"/>
<rect class="sb-bone" x="188" y="104" width="28" height="16"/>
<rect class="sb-bone" x="280" y="104" width="28" height="16"/>
<ellipse class="sb-dura" cx="248" cy="142" rx="42" ry="20"/>
<ellipse class="sb-cord" cx="248" cy="142" rx="20" ry="11"/>
<text class="sb-b" x="248" y="190" text-anchor="middle">MENINGOCELE</text>
<text class="sb-s" x="248" y="206" text-anchor="middle">sac = meninges + CSF</text>
<text class="sb-s" x="248" y="220" text-anchor="middle">cord in normal position</text>
</g>
<g>
<path class="sb-skin" d="M342,96 L370,96 Q410,30 450,96 L472,96"/>
<path class="sb-dura" d="M378,104 Q410,44 442,104 Z"/>
<path class="sb-cord" d="M396,104 Q410,62 424,104 Z"/>
<rect class="sb-bone" x="350" y="104" width="28" height="16"/>
<rect class="sb-bone" x="442" y="104" width="28" height="16"/>
<ellipse class="sb-dura" cx="410" cy="142" rx="42" ry="20"/>
<ellipse class="sb-cord" cx="410" cy="142" rx="20" ry="11"/>
<text class="sb-b" x="410" y="190" text-anchor="middle">MENINGOMYELOCELE</text>
<text class="sb-s" x="410" y="206" text-anchor="middle">sac contains cord and/or roots</text>
<text class="sb-s" x="410" y="220" text-anchor="middle">neuro deficit by level</text>
</g>
<g>
<path class="sb-skin" d="M504,96 L540,96 M604,96 L640,96"/>
<rect class="sb-bone" x="510" y="104" width="28" height="16"/>
<rect class="sb-bone" x="606" y="104" width="28" height="16"/>
<path d="M544,96 L600,96" stroke="var(--c3)" stroke-width="8"/>
<ellipse class="sb-dura" cx="572" cy="142" rx="42" ry="20"/>
<text class="sb-b" x="572" y="190" text-anchor="middle">MYELOSCHISIS</text>
<text class="sb-s" x="572" y="206" text-anchor="middle">neural folds never fused</text>
<text class="sb-s" x="572" y="220" text-anchor="middle">open, flat cord, no skin</text>
<text class="sb-s" x="572" y="234" text-anchor="middle">most severe</text>
</g>
<text class="sb-s" x="20" y="262">Top line = skin (hair tuft in occulta) · outer sac/ring = meninges + CSF · inner shape = neural tissue · boxes = vertebral arch</text>
</svg>`

export default {
  summary: [
    '**Neurulation** (weeks 3–4): notochord + paraxial mesoderm induce the **neural plate** (FGF up, **BMP4 inhibited**) → folds fuse starting in the **cervical** region → **cranial neuropore closes ~day 25**, **caudal ~day 28**. Failure cranially = **anencephaly**; caudally = **spina bifida**. **Folic acid 400 μg/day** from 3 months before conception prevents 50–70% of NTDs.',
    '**Neural crest** cells (EMT at the edges of the neural folds; the "fourth germ layer") form **melanocytes, PNS ganglia, Schwann cells, adrenal medulla, C cells, odontoblasts, the conotruncal septum, and the bones and connective tissue of the face and skull**.',
    'Mesoderm: **paraxial** → somites (**sclerotome** = vertebrae and ribs; **myotome** = segmental muscle; **dermatome** = dermis of the back), each keeping its **segmental nerve**; **intermediate** → **urogenital** organs; **lateral plate** → **somatic** layer (body wall, limb bones and connective tissue, parietal serosa) and **splanchnic** layer (gut wall muscle, heart, blood).',
    '**Folding** (craniocaudal + lateral) turns the flat disc into a tube-within-a-tube and makes the **gut tube** (fore-, mid-, hindgut; the midgut stays open to the yolk sac via the vitelline duct). **Oropharyngeal membrane** ruptures in week 4; **cloacal membrane** in week 7.',
    '**HOX genes** (modulated by **retinoic acid**) set the craniocaudal pattern. In week 5–8 the limbs bud, digital rays appear and the face forms; age is estimated by **crown-rump length (CRL)**. By the end of week 8, all major organ systems are established.',
  ],
  sections: [
    {
      id: 'overview',
      title: 'The embryonic period',
      nodes: [
        {
          type: 'p',
          text: 'Weeks 3–8 are the **embryonic period** (Carnegie stages 7–23). After gastrulation (week 3), **organogenesis** begins in **week 4**. By the end of week 8, the main organ systems are established and the external body is recognizable. Why this matters: almost every **major structural birth defect** begins in this window, when organs are forming.',
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'Weeks **3–8** = the period of **maximal sensitivity to teratogens** (organogenesis). Before week 3, exposure is usually "**all-or-none**" (death or no effect); after week 8, it mostly causes growth restriction and functional defects.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'neurulation',
      title: 'Ectoderm: neurulation and neural crest',
      nodes: [
        {
          type: 'list',
          title: 'Neural plate → neural tube',
          items: [
            '**Induction:** the notochordal process and adjacent mesoderm induce the overlying ectoderm to thicken into the **neural plate** (neuroectoderm). Molecularly: **FGF up-regulation + BMP4 inhibition** (BMP4 is a TGF-β family member).',
            '**Folding (~day 20):** the plate lengthens by **convergent extension**; its edges rise as **neural folds** around a midline **neural groove**.',
            '**Fusion (~day 22):** the folds fuse **first in the cervical region**, then zip **cranially and caudally**. Until then, the open ends communicate with the amniotic cavity through the **cranial and caudal neuropores**.',
            '**Closure:** **cranial neuropore ~day 25**, **caudal neuropore ~day 28**. The neural tube (primordium of the **brain and spinal cord**) is then complete.',
          ],
        },
        { type: 'slide', n: 7, caption: 'Neurulation: neural folds fuse from the cervical region; cranial and caudal neuropores.', identify: ['Neural folds', 'Cranial neuropore', 'Caudal neuropore', 'Somites'] },
        {
          type: 'table',
          title: 'BMP concentration decides the fate of ectoderm',
          head: ['BMP level', 'Result'],
          rows: [
            ['**High**', 'Epidermis (surface ectoderm)'],
            ['**Intermediate**', '**Neural crest**'],
            ['**Low**', '**Neural ectoderm** (neural plate)'],
          ],
        },
        {
          type: 'table',
          title: 'Ectoderm derivatives',
          head: ['Division', 'Derivatives'],
          rows: [
            ['**Surface ectoderm**', '**Epidermis, hair, nails**; skin glands; **mammary glands**; **tooth enamel**; anterior pituitary (Rathke pouch); lens and sensory epithelium of ear, nose, eye'],
            ['**Neuroectoderm (neural tube)**', '**Brain and spinal cord** (CNS neurons, astrocytes, oligodendrocytes, ependyma), retina, **posterior pituitary**'],
            ['**Neural crest**', 'See the table below'],
          ],
          caption: 'Ectoderm forms the structures that keep contact with the outside world. The split of the pituitary (anterior = surface ectoderm, posterior = neuroectoderm) is board-standard detail beyond the slides.',
        },
        {
          type: 'p',
          text: 'As the neural folds rise and fuse, cells at their **lateral borders** undergo an **epithelial-to-mesenchymal transition (EMT)**, leave the neuroectoderm, and form the **neural crest** as the tube separates from surface ectoderm. They migrate widely. They are so important they are called the **fourth germ layer**. (Terminology: *mesoderm* is a germ layer; *mesenchyme* is any loose embryonic connective tissue, whatever its origin: neural crest makes a lot of it in the head.)',
        },
        { type: 'slide', n: 8, caption: 'Neural crest formation and derivatives.', identify: ['Neural plate border', 'Neural crest cells', 'Dorsal root ganglion', 'Sympathetic ganglion', 'Developing suprarenal (adrenal) medulla', 'Enteric ganglia'] },
        {
          type: 'table',
          title: 'Neural crest derivatives (lecture table)',
          head: ['System', 'Derivatives'],
          rows: [
            ['**Nervous**', '**Cranial nerve ganglia**, **dorsal root ganglia**, **sympathetic chain and preaortic ganglia**, **parasympathetic (enteric) ganglia** of the GI tract, **Schwann cells**, glial cells, **meninges of the forebrain**'],
            ['**Endocrine**', '**Adrenal medulla** (chromaffin cells), **C (parafollicular) cells** of the thyroid'],
            ['**Skin**', '**Melanocytes**; dermis of the face and neck'],
            ['**Head**', '**Connective tissue and bones of the face and skull**, **odontoblasts**, smooth muscle of vessels of the face and forebrain'],
            ['**Heart**', '**Conotruncal (aorticopulmonary) septum**'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'Neural crest diseases:',
            '**Hirschsprung disease**: crest cells fail to reach the distal colon, so it has no enteric ganglia.',
            '**Neuroblastoma** and **pheochromocytoma**: tumors of adrenal medulla and sympathetic tissue.',
            '**Albinism/piebaldism** and melanoma: melanocyte disorders.',
            '**DiGeorge (22q11)**: craniofacial and conotruncal defects (**tetralogy of Fallot, truncus arteriosus**).',
            '**Medullary thyroid carcinoma**: a C-cell tumor that makes calcitonin.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'ntd',
      title: 'Neural tube defects',
      nodes: [
        {
          type: 'p',
          text: 'NTDs follow failure of the neural tube to close or of the tissues over it to form: **meninges, vertebral arches, muscles and skin**. Which end fails decides the defect.',
        },
        {
          type: 'table',
          title: 'Cranial vs caudal failure',
          head: ['Defect', 'Cause', 'Features'],
          rows: [
            ['**Anencephaly** (meroanencephaly is more accurate)', 'Cranial neuropore fails to close', 'Most of the brain fails to form; **lethal**'],
            ['**Spina bifida**', 'Halves of the vertebral (neural) arches fail to fuse; ± caudal neuropore failure', '**Lumbosacral** most common; deficit depends on level and severity'],
          ],
        },
        { type: 'svg', title: 'Spectrum of spina bifida', svg: sbSvg },
        {
          type: 'table',
          title: 'Types of spina bifida',
          head: ['Type', 'What protrudes', 'Clinical'],
          rows: [
            ['**Occulta**', 'Nothing; arch defect at **L5 or S1** under intact skin', 'Usually **asymptomatic**; a **tuft of hair** (or dimple, lipoma) marks the site; a few have cord or root problems'],
            ['**Cystica: meningocele**', 'Sac of **meninges + CSF**', 'Cord and roots in normal position; deficits possible'],
            ['**Cystica: meningomyelocele**', 'Sac contains **spinal cord and/or nerve roots**', 'Neurologic deficit depending on level and extent'],
            ['**Myeloschisis**', 'Neural folds **never fused**: open, flattened cord, **no skin cover**', '**Most severe**; permanent paralysis or weakness of the lower limbs'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          items: [
            'Why folate works: the neural plate is among the fastest-dividing tissues in the embryo, and **folate supplies one-carbon units for DNA (thymidine and purine) synthesis**. With too little folate, proliferation lags and the folds fail to meet.',
            'Dose (lecture): **400 μg daily**, starting **3 months before conception** and continuing through pregnancy, prevents an estimated **50–70%** of NTDs.',
            'Closure is complete by **day 28**, before many women know they are pregnant, which is why supplementation must begin **before conception**.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'Open NTDs leak fetal protein: **↑ maternal serum and amniotic fluid AFP** and **↑ acetylcholinesterase** in amniotic fluid; anencephaly also causes **polyhydramnios** (no swallowing).',
            'Women with a **previous NTD-affected pregnancy** or on **valproate/carbamazepine** need **4 mg/day** of folic acid.',
            'Meningomyelocele is associated with **Chiari II malformation** and **hydrocephalus**.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'mesoderm',
      title: 'Mesoderm: paraxial, intermediate and lateral plate',
      nodes: [
        { type: 'svg', title: 'Mesoderm subdivisions', svg: mesoSvg },
        { type: 'slide', n: 18, caption: 'Days 17–19: paraxial, intermediate and lateral plate mesoderm.', identify: ['Paraxial mesoderm', 'Intermediate mesoderm', 'Lateral plate mesoderm (somatic and splanchnic layers)', 'Intraembryonic cavity'] },
        {
          type: 'list',
          title: 'Paraxial mesoderm and somites',
          items: [
            'Thickens beside the midline by **day 17**. In week 3 it segments into **somitomeres**: in the head they pair with **neuromeres** and form head mesenchyme; from the occipital region caudally they become **somites**.',
            'First somite pair: **occipital region, day 20**. New pairs appear **craniocaudally at ~3 per day** → **42–44 pairs** by the end of week 5: **4 occipital, 8 cervical, 12 thoracic, 5 lumbar, 5 sacral, 8–10 coccygeal**.',
            'The **first occipital** and the **last 5–7 coccygeal** pairs disappear; the rest form the **axial skeleton**. Somite count is used to stage the embryo in week 4.',
          ],
        },
        {
          type: 'table',
          title: 'Somite differentiation',
          head: ['Part', 'How it forms', 'Becomes'],
          rows: [
            ['**Sclerotome**', 'Ventral and medial walls turn mesenchymal again (week 4) and surround the **neural tube and notochord**', '**Vertebrae and ribs** (tendon, cartilage, bone)'],
            ['**Myotome**', 'Muscle precursors from the dorsomedial and ventrolateral edges migrate under the dermatome (**dermomyotome**)', '**Segmental muscle**: back, body wall, some limb muscles'],
            ['**Dermatome**', 'Cells between the two muscle-precursor groups', '**Dermis of the back**'],
          ],
          caption: 'Each myotome and dermatome **keeps the nerve of its segment of origin** wherever its cells migrate. This is why dermatome and myotome maps follow spinal segments.',
        },
        { type: 'slide', n: 22, caption: 'Somite differentiation into sclerotome and dermomyotome.', identify: ['Sclerotome around notochord and neural tube', 'Dermomyotome', 'Myotome', 'Dermatome'] },
        {
          type: 'callout',
          variant: 'omm',
          items: [
            'Somites keep their segmental nerve, so each spinal segment supplies its own **dermatome, myotome and sclerotome**. That shared wiring underlies **viscerosomatic** and **somatovisceral reflexes**: a visceral afferent entering a segment can facilitate the muscle and skin of that same segment, giving **paraspinal TART findings at predictable levels**.',
          ],
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Intermediate and lateral plate mesoderm',
          head: ['Layer', 'Partners with', 'Forms'],
          rows: [
            ['**Intermediate mesoderm**', '—', '**Urogenital structures**: kidneys, gonads and their ducts (urogenital ridge)'],
            ['**Somatic (parietal) lateral plate**', 'Ectoderm → **somatopleure** (body wall)', '**Dermis** of body wall and limbs; **bones and connective tissue of the limbs**; **sternum**; **parietal serous membranes** (peritoneum, pleura, pericardium)'],
            ['**Splanchnic (visceral) lateral plate**', 'Endoderm → **splanchnopleure** (gut wall)', '**Connective tissue and smooth muscle of viscera**, **primordial heart**, **adrenal (suprarenal) cortex**, **blood and lymphatic cells**, **visceral serous membranes**'],
          ],
          caption: 'The space between the two lateral plate layers is the intraembryonic coelom → the body cavities.',
        },
        {
          type: 'callout',
          variant: 'note',
          items: [
            'Limb **muscles** come from somite (myotome) cells that migrate into the limb bud; limb **bones and connective tissue** come from somatic lateral plate mesoderm.',
          ],
        },
      ],
    },
    {
      id: 'endoderm',
      title: 'Endoderm, folding and the gut tube',
      nodes: [
        {
          type: 'p',
          text: 'The embryo starts as a flat disc on top of the yolk sac. The **neural tube and somites grow much faster** than the yolk sac, so the disc bulges into the amniotic cavity and its edges curl under. Folding in two directions happens at the same time.',
        },
        {
          type: 'table',
          title: 'Two folds',
          head: ['Fold', 'What happens', 'Result'],
          rows: [
            ['**Craniocaudal**', 'Head and tail ends curl ventrally into the fetal position', 'Defines the **cranial and caudal ends**; carries the heart and oropharyngeal membrane ventrally; brings the connecting stalk and allantois ventrally'],
            ['**Lateral**', 'Sides fold ventrally and meet in the midline', '**Closes the ventral body wall** (except at the **umbilical ring**); pinches off the **gut tube**; incorporates the yolk sac'],
          ],
        },
        { type: 'slide', n: 27, caption: 'Craniocaudal folding (days 17–24).', identify: ['Endoderm lining yolk sac', 'Foregut and hindgut', 'Oropharyngeal membrane', 'Cloacal membrane', 'Connecting stalk'] },
        { type: 'slide', n: 28, caption: 'Lateral folding in cross-section.', identify: ['Amniotic cavity', 'Gut tube', 'Vitelline duct', 'Closing ventral body wall'] },
        {
          type: 'list',
          title: 'The gut tube and its membranes',
          items: [
            'Endoderm incorporated by folding becomes the **foregut**, **midgut** (open to the yolk sac through the **vitelline duct**) and **hindgut**.',
            '**Oropharyngeal membrane** (cranial; ectoderm + endoderm): separates the **stomodeum** (ectodermal primitive mouth) from the **pharynx** (endodermal foregut); **ruptures in week 4**.',
            '**Cloacal membrane** (caudal): separates the endodermal upper anal canal from the ectodermal **proctodeum**; **breaks down in week 7** to open the anus.',
            'By **week 5**, the vitelline duct, allantois and umbilical vessels are confined to the **umbilical region**.',
          ],
        },
        { type: 'slide', n: 31, caption: 'Ectodermal-endodermal membranes at the two ends of the gut tube.', identify: ['Oropharyngeal membrane', 'Stomodeum', 'Cloacal membrane', 'Proctodeum', 'Vitelline duct'] },
        {
          type: 'table',
          title: 'Endoderm derivatives',
          head: ['Region', 'Derivatives'],
          rows: [
            ['**GI tract**', 'Epithelial lining of the gut (except the mouth and lower anal canal); parenchyma of the **liver and pancreas**'],
            ['**Respiratory**', 'Epithelial lining of the **respiratory tract**'],
            ['**Glands of the pharynx**', 'Parenchyma of the **thyroid and parathyroids**; reticular stroma of the **tonsils and thymus**'],
            ['**Urinary**', 'Epithelium of the **bladder and urethra**'],
            ['**Ear**', 'Epithelium of the **tympanic cavity and auditory tube**'],
          ],
        },
        {
          type: 'list',
          title: 'Role of the yolk sac',
          items: [
            'Possibly **nutritive** in the earliest stages, before blood vessels are established.',
            'Makes some of the **first blood cells** (very short-lived role).',
            'Main job: houses the **primordial germ cells** in its posterior wall, which later migrate to the gonads to form eggs and sperm.',
            'The **allantois** is partly taken into the embryo (forming part of the cloaca); its distal part stays in the connecting stalk.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**Failure of lateral folding** → ventral body wall defects: **gastroschisis**, ectopia cordis, bladder exstrophy.',
            'A persistent **vitelline duct** → **Meckel diverticulum** (rule of 2s), vitelline fistula (stool at the umbilicus) or a vitelline cyst.',
            'The **pectinate line** marks where endoderm meets the ectodermal proctodeum: above it, visceral innervation and painless internal hemorrhoids; below it, somatic innervation and painful external hemorrhoids.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'patterning',
      title: 'Patterning, the second month and germ-layer summary',
      nodes: [
        {
          type: 'list',
          title: 'HOX genes',
          items: [
            '**Homeobox genes** are highly conserved in all vertebrates. They encode **transcription factors** that turn on gene cascades for **segmentation** and the **craniocaudal axis**.',
            'Flies have 1 cluster of 8 Hox genes; **humans have 4 clusters**. In both, a gene\'s **position on the chromosome matches where it acts**: head genes at one end, tail genes at the other (**colinearity**).',
            '**Retinoic acid** modulates HOX expression, so too much or too little shifts segment identity.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**Isotretinoin (vitamin A analog)** is a potent teratogen because retinoic acid alters HOX signaling: craniofacial, cardiac and CNS defects. Patients need two forms of contraception (iPLEDGE).',
            'HOX mutations cause limbs in the wrong place or **synpolydactyly** (HOXD13).',
          ],
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'External appearance in the second month',
          head: ['Week', 'Landmark'],
          rows: [
            ['**5**', 'Lecture: forelimb and hindlimb buds appear as **paddle-shaped buds**; head grows fast'],
            ['**6**', 'Hand and foot plates separate from the proximal limb by a circular constriction'],
            ['**7**', '**4 radial grooves (digital rays)** separate 5 thicker areas: the future digits'],
            ['**8**', 'Digits separate; face, ears, nose and eyes recognizable; embryonic period ends'],
          ],
          caption: 'Age is estimated from the **crown-rump length (CRL)**: vertex of the skull to the midpoint between the apices of the buttocks.',
        },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'The lecture places the limb buds at the **beginning of week 5**. Langman and Moore describe the **upper limb buds appearing at the end of week 4 (~day 26–27)**, with the lower buds a day or two later; they become paddle-shaped in week 5. If a question asks when limb buds first appear, "**week 4**" is the usual board answer. The lecture\'s own concept question expects **week 5**, so read the stem carefully.',
          ],
        },
        { type: 'slide', n: 24, caption: 'Lateral plate mesoderm: parietal and visceral layers.', identify: ['Somatopleure', 'Splanchnopleure', 'Intraembryonic coelom', 'Intermediate mesoderm'] },
        { type: 'slide', n: 38, caption: 'Schematic summary of germ-layer derivatives.', identify: ['Ectoderm (surface, neural tube, neural crest)', 'Mesoderm (paraxial, intermediate, lateral plate)', 'Endoderm (gut and its glands)'] },
        {
          type: 'callout',
          variant: 'mnemonic',
          items: [
            '**Mesoderm** = "**means** of support and movement": muscle, bone, connective tissue, blood, heart and vessels, serosa, kidneys and gonads, adrenal **cortex**, spleen.',
            '**Endoderm** = "**in**ternal linings" of gut and airways plus the gut-derived glands.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which molecular change induces ectoderm to become neural plate?',
      choices: [
        { text: 'High BMP4 signaling', why: 'High BMP → epidermis.' },
        { text: 'FGF signaling with inhibition of BMP4', why: 'Correct.' },
        { text: 'Retinoic acid excess', why: 'Modulates HOX genes.' },
        { text: 'hCG from syncytiotrophoblast', why: 'Hormone.' },
        { text: 'SHH from the floor plate only', why: 'Patterns the ventral tube later.' },
      ],
      answer: 1,
      explanation: '**FGF up + BMP4 down** induces neuroectoderm. Low BMP = neural plate; intermediate = neural crest; high = epidermis.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'The caudal neuropore normally closes at about:',
      choices: [
        { text: 'Day 18', why: 'Neural plate stage.' },
        { text: 'Day 22', why: 'Fusion begins.' },
        { text: 'Day 25', why: 'Cranial neuropore.' },
        { text: 'Day 28', why: 'Correct.' },
        { text: 'Day 35', why: 'Too late.' },
      ],
      answer: 3,
      explanation: '**Cranial ~day 25, caudal ~day 28**; fusion starts in the **cervical** region.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which structure is derived from neural crest?',
      choices: [
        { text: 'Adrenal cortex', why: 'Mesoderm.' },
        { text: 'Adrenal medulla', why: 'Correct.' },
        { text: 'Retina', why: 'Neuroectoderm (neural tube).' },
        { text: 'Thyroid follicular cells', why: 'Endoderm.' },
        { text: 'Spinal cord motor neurons', why: 'Neural tube.' },
      ],
      answer: 1,
      explanation: 'Chromaffin cells of the **adrenal medulla** are neural crest; the cortex is mesoderm.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Neural crest cells leave the neuroectoderm to migrate by which process?',
      choices: [
        { text: 'Apoptosis', why: 'Cell death.' },
        { text: 'Epithelial-to-mesenchymal transition', why: 'Correct.' },
        { text: 'Mesenchymal-to-epithelial transition', why: 'The reverse (e.g., somite epithelization).' },
        { text: 'Endocytosis', why: 'No.' },
        { text: 'Convergent extension', why: 'Lengthens the neural plate.' },
      ],
      answer: 1,
      explanation: '**EMT** at the lateral border of the neural folds.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Spina bifida occulta most often occurs at which level, and what may mark it on the skin?',
      choices: [
        { text: 'C1; port-wine stain', why: 'No.' },
        { text: 'T12; café-au-lait spot', why: 'No.' },
        { text: 'L5 or S1; a tuft of hair', why: 'Correct.' },
        { text: 'Coccyx; pilonidal sinus', why: 'Different lesion.' },
        { text: 'Any level; always an open lesion', why: 'Skin is intact.' },
      ],
      answer: 2,
      explanation: 'Occulta: arch defect at **L5/S1**, skin intact, often a **hair tuft**; usually asymptomatic.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'A sac containing only meninges and CSF, with the spinal cord in its normal position, is a:',
      choices: [
        { text: 'Meningocele', why: 'Correct.' },
        { text: 'Meningomyelocele', why: 'Sac contains cord or roots.' },
        { text: 'Myeloschisis', why: 'Open, unfused cord.' },
        { text: 'Spina bifida occulta', why: 'No sac.' },
        { text: 'Anencephaly', why: 'Cranial.' },
      ],
      answer: 0,
      explanation: '**Meningocele** = meninges + CSF.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Intermediate mesoderm gives rise to:',
      choices: [
        { text: 'Vertebral bodies', why: 'Sclerotome (paraxial).' },
        { text: 'Kidneys and gonads', why: 'Correct.' },
        { text: 'Limb muscles', why: 'Myotome.' },
        { text: 'Gut smooth muscle', why: 'Splanchnic lateral plate.' },
        { text: 'Sternum', why: 'Somatic lateral plate.' },
      ],
      answer: 1,
      explanation: 'Intermediate mesoderm → **urogenital** structures.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'The sclerotome of a somite forms:',
      choices: [
        { text: 'Dermis of the back', why: 'Dermatome.' },
        { text: 'Back muscles', why: 'Myotome.' },
        { text: 'Vertebrae and ribs', why: 'Correct.' },
        { text: 'Spinal cord', why: 'Neural tube.' },
        { text: 'Gut wall', why: 'Splanchnopleure.' },
      ],
      answer: 2,
      explanation: '**Sclerotome** surrounds the notochord and neural tube → vertebrae and ribs.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Why does a myotome keep its original segmental innervation wherever its cells migrate?',
      choices: [
        { text: 'It arises from ectoderm', why: 'Mesoderm.' },
        { text: 'It fuses with neural crest', why: 'No.' },
        { text: 'It migrates together with its associated spinal nerve', why: 'Correct.' },
        { text: 'It develops independently of the somite', why: 'It is part of the somite.' },
        { text: 'It is innervated by cranial nerves only', why: 'No.' },
      ],
      answer: 2,
      explanation: 'The segmental nerve grows into its myotome/dermatome early and **follows it**.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The splanchnic (visceral) layer of lateral plate mesoderm, together with endoderm, forms the:',
      choices: [
        { text: 'Somatopleure', why: 'Somatic layer + ectoderm.' },
        { text: 'Splanchnopleure (gut wall)', why: 'Correct.' },
        { text: 'Dermomyotome', why: 'Somite.' },
        { text: 'Neural tube', why: 'Ectoderm.' },
        { text: 'Chorion', why: 'Extraembryonic.' },
      ],
      answer: 1,
      explanation: 'Splanchnic LPM + endoderm = **splanchnopleure**: gut wall, heart, blood.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which membrane separates the stomodeum from the pharynx and ruptures in week 4?',
      choices: [
        { text: 'Cloacal membrane', why: 'Caudal; ruptures week 7.' },
        { text: 'Oropharyngeal membrane', why: 'Correct.' },
        { text: 'Exocoelomic membrane', why: 'Primary yolk sac.' },
        { text: 'Amniochorionic membrane', why: 'Fetal membranes.' },
        { text: 'Pleuropericardial membrane', why: 'Body cavities.' },
      ],
      answer: 1,
      explanation: '**Oropharyngeal membrane** (ectoderm + endoderm) → ruptures in week 4.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which tissue is derived from endoderm?',
      choices: [
        { text: 'Epidermis', why: 'Surface ectoderm.' },
        { text: 'Parenchyma of the thyroid', why: 'Correct.' },
        { text: 'Tooth enamel', why: 'Ectoderm.' },
        { text: 'Odontoblasts', why: 'Neural crest.' },
        { text: 'Smooth muscle of the gut', why: 'Splanchnic mesoderm.' },
      ],
      answer: 1,
      explanation: 'Endoderm: gut and airway epithelium; **thyroid, parathyroid, liver, pancreas** parenchyma; bladder and urethral epithelium.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 2-day-old boy has a cystic mass over the lower back. His mother took no prenatal vitamins. Both lower limbs are flaccid with absent movement. Ultrasound shows a sac containing spinal cord and nerve roots protruding through a vertebral defect. Which process failed?',
      choices: [
        { text: 'Fusion of the cloacal membrane', why: 'Anorectal.' },
        { text: 'Migration of neural crest cells', why: 'Hirschsprung, etc.' },
        { text: 'Closure of the caudal neuropore', why: 'Correct: meningomyelocele.' },
        { text: 'Lateral folding of the embryo', why: 'Body wall defects.' },
        { text: 'Regression of the primitive streak', why: 'Teratoma.' },
      ],
      answer: 2,
      explanation: '**Meningomyelocele**: cord and roots in the sac → paralysis below the level. Caudal neural tube failure; folic acid reduces risk.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 31-year-old with epilepsy on valproate plans pregnancy. Her neurologist will keep her medication. What folic acid recommendation, and why must it start before conception?',
      choices: [
        { text: '400 μg/day from the first missed period, because the neural tube closes in week 10', why: 'Closure is complete by day 28.' },
        { text: '4 mg/day starting at least 1–3 months before conception, because the neural tube closes by day 28', why: 'Correct.' },
        { text: 'No supplement needed if diet is normal', why: 'Anticonvulsants raise risk.' },
        { text: '400 μg/day only in the third trimester', why: 'Far too late.' },
        { text: 'Vitamin B12 instead of folate', why: 'Folate is the agent.' },
      ],
      answer: 1,
      explanation: 'High-risk women (valproate, prior NTD) take **4 mg/day**; standard dose is **400 μg**. Closure ends by **day 28**, often before pregnancy is known, so start before conception.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A fetal ultrasound at 18 weeks shows absence of the cranial vault and cerebral hemispheres above the orbits. Maternal serum AFP is markedly elevated and there is polyhydramnios. Which event failed?',
      choices: [
        { text: 'Closure of the cranial neuropore (~day 25)', why: 'Correct: anencephaly.' },
        { text: 'Closure of the caudal neuropore (~day 28)', why: 'Spina bifida.' },
        { text: 'Neural crest migration to the face', why: 'Craniofacial defects.' },
        { text: 'Notochord formation', why: 'Would disrupt the whole axis.' },
        { text: 'Fusion of the vertebral arches at L5', why: 'Occulta.' },
      ],
      answer: 0,
      explanation: '**Anencephaly** (lethal): cranial neuropore fails. Open defect → ↑AFP; no swallowing → **polyhydramnios**.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 6-week-old has had constipation since birth and delayed passage of meconium beyond 48 hours. Rectal exam causes an explosive release of stool. Rectal biopsy shows no ganglion cells. Which embryonic cells failed to reach the area?',
      choices: [
        { text: 'Endoderm', why: 'Forms the mucosa, which is present.' },
        { text: 'Neural crest', why: 'Correct: Hirschsprung disease.' },
        { text: 'Splanchnic mesoderm', why: 'Forms smooth muscle, which is present.' },
        { text: 'Sclerotome', why: 'Vertebrae.' },
        { text: 'Intermediate mesoderm', why: 'Kidneys.' },
      ],
      answer: 1,
      explanation: 'Enteric ganglia are **neural crest**; failure of migration to the distal colon → **aganglionic** segment that cannot relax.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'An infant has hypocalcemic seizures, absent thymic shadow on x-ray and truncus arteriosus. Which embryonic population is primarily defective in the heart lesion?',
      choices: [
        { text: 'Neural crest forming the conotruncal (aorticopulmonary) septum', why: 'Correct.' },
        { text: 'Intermediate mesoderm', why: 'Kidneys.' },
        { text: 'Somatic lateral plate', why: 'Body wall.' },
        { text: 'Notochord', why: 'Axis.' },
        { text: 'Yolk sac endoderm', why: 'No.' },
      ],
      answer: 0,
      explanation: 'DiGeorge (22q11.2): pharyngeal pouch 3/4 defects (thymus, parathyroid) + **neural crest** failure in the **conotruncal septum** (truncus, tetralogy).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'An osteopathic student notices that a patient with gallbladder disease has tender, tense right paraspinal muscles around T5–T9 and altered skin texture there. Which embryologic fact best explains why the visceral problem shows up in that muscle and skin?',
      choices: [
        { text: 'The gallbladder and back muscles both come from endoderm', why: 'Muscles are mesoderm.' },
        { text: 'Myotomes and dermatomes keep the spinal nerve of their segment of origin, which also receives visceral afferents from that organ', why: 'Correct.' },
        { text: 'Neural crest forms the paraspinal muscles', why: 'Myotome.' },
        { text: 'The gallbladder develops from the sclerotome', why: 'Foregut endoderm.' },
        { text: 'Lateral folding moved the gallbladder posteriorly', why: 'Not the mechanism.' },
      ],
      answer: 1,
      explanation: 'Somite derivatives keep **segmental innervation**. Visceral afferents entering those same cord segments facilitate them → **viscerosomatic reflex** at the organ\'s level.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 26-year-old took isotretinoin for acne and became pregnant despite counseling. The fetus later shows microtia, conotruncal heart defects and CNS anomalies. Through what mechanism does this drug act as a teratogen?',
      choices: [
        { text: 'Folate antagonism blocking DNA synthesis', why: 'Methotrexate, trimethoprim.' },
        { text: 'Retinoic acid signaling that alters HOX gene expression and craniocaudal patterning', why: 'Correct.' },
        { text: 'Blocking BMP4 to cause excess neural tissue', why: 'Not its mechanism.' },
        { text: 'Inhibiting hCG production', why: 'No.' },
        { text: 'Androgen receptor blockade', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Retinoic acid modulates HOX genes**; vitamin A analogs disrupt axial and craniofacial patterning and neural crest.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A newborn has bowel protruding through a full-thickness defect just to the right of an intact umbilical cord, with no covering membrane. Failure of which embryonic process best explains this?',
      choices: [
        { text: 'Return of the midgut from the umbilical cord', why: 'Omphalocele: covered by a sac, through the umbilicus.' },
        { text: 'Lateral body wall folding and closure', why: 'Correct: gastroschisis.' },
        { text: 'Neurulation', why: 'NTD.' },
        { text: 'Obliteration of the vitelline duct', why: 'Meckel.' },
        { text: 'Rupture of the cloacal membrane', why: 'Anus.' },
      ],
      answer: 1,
      explanation: '**Gastroschisis**: incomplete **lateral fold** closure, usually right of the cord, **no sac**. Contrast omphalocele (sac, failure of midgut return).',
      omm: false,
      beyondLecture: true,
    },
  ],
}
