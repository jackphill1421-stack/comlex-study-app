// Source: ANATOMY/Developmet of the Musculosketeal System and the Limbs.pptx — Dr. Kamal Abouzaid, MD, PhD (57 slides; two lectures in one deck)
// Content marked beyondLecture is board-standard material not on the slides.

const resegSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Resegmentation of sclerotomes: the caudal half of one sclerotome fuses with the cranial half of the next to form a vertebral body; spinal nerves come to lie at the disc and segmental arteries across the vertebral body">
<style>
.rs-t{fill:var(--ink);font-size:13px;font-weight:700}
.rs-s{fill:var(--muted);font-size:11px}
.rs-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.rs-loose{fill:var(--fill2);stroke:var(--c1);stroke-width:1.5}
.rs-dense{fill:var(--fill4);stroke:var(--c6);stroke-width:1.5}
</style>
<text class="rs-t" x="340" y="18" text-anchor="middle">Resegmentation: each vertebra straddles two sclerotomes</text>
<text class="rs-b" x="120" y="42" text-anchor="middle">Week 4: sclerotomes</text>
<rect class="rs-loose" x="80" y="52" width="80" height="34"/>
<rect class="rs-dense" x="80" y="86" width="80" height="34"/>
<rect class="rs-loose" x="80" y="126" width="80" height="34"/>
<rect class="rs-dense" x="80" y="160" width="80" height="34"/>
<rect class="rs-loose" x="80" y="200" width="80" height="34"/>
<rect class="rs-dense" x="80" y="234" width="80" height="34"/>
<line x1="60" y1="86" x2="180" y2="86" stroke="var(--c3)" stroke-width="3"/>
<line x1="60" y1="160" x2="180" y2="160" stroke="var(--c3)" stroke-width="3"/>
<circle cx="70" cy="123" r="5" fill="var(--c4)"/>
<circle cx="70" cy="197" r="5" fill="var(--c4)"/>
<text class="rs-s" x="24" y="68">loose</text>
<text class="rs-s" x="24" y="82">(cranial)</text>
<text class="rs-s" x="24" y="104">dense</text>
<text class="rs-s" x="24" y="118">(caudal)</text>
<text class="rs-s" x="186" y="90" fill="var(--c3)">nerve</text>
<text class="rs-s" x="186" y="164" fill="var(--c3)">nerve</text>
<path d="M240,196 L300,196" stroke="var(--ink)" stroke-width="2" marker-end="url(#rs-arrow)"/>
<defs><marker id="rs-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="var(--ink)"/></marker></defs>
<text class="rs-s" x="270" y="186" text-anchor="middle">regroup</text>
<text class="rs-b" x="400" y="42" text-anchor="middle">Result</text>
<rect class="rs-dense" x="360" y="72" width="80" height="34"/>
<rect x="360" y="112" width="80" height="22" rx="8" fill="var(--fill3)" stroke="var(--c4)" stroke-width="1.5"/>
<rect class="rs-dense" x="360" y="140" width="80" height="34"/>
<rect class="rs-loose" x="360" y="174" width="80" height="34"/>
<rect x="360" y="212" width="80" height="22" rx="8" fill="var(--fill3)" stroke="var(--c4)" stroke-width="1.5"/>
<rect class="rs-dense" x="360" y="240" width="80" height="34"/>
<line x1="340" y1="123" x2="460" y2="123" stroke="var(--c3)" stroke-width="3"/>
<line x1="340" y1="223" x2="460" y2="223" stroke="var(--c3)" stroke-width="3"/>
<circle cx="350" cy="174" r="5" fill="var(--c4)"/>
<text class="rs-b" x="476" y="166">Vertebral body =</text>
<text class="rs-s" x="476" y="182">caudal (dense) half above +</text>
<text class="rs-s" x="476" y="196">cranial (loose) half below</text>
<text class="rs-b" x="476" y="120" fill="var(--c4)">Intervertebral disc</text>
<text class="rs-s" x="476" y="136">nerve exits at the disc level</text>
<text class="rs-s" x="476" y="236" fill="var(--c4)">nucleus pulposus = notochord</text>
<text class="rs-s" x="476" y="250">annulus fibrosus = sclerotome</text>
<text class="rs-s" x="24" y="294">● segmental artery: between sclerotomes → crosses the middle of each vertebral body</text>
</svg>`

const limbSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Limb bud signaling centers: apical ectodermal ridge with FGF8 for proximodistal growth, zone of polarizing activity with sonic hedgehog for anteroposterior patterning, dorsal ectoderm WNT7a for dorsoventral patterning">
<style>
.lb-t{fill:var(--ink);font-size:13px;font-weight:700}
.lb-s{fill:var(--muted);font-size:11px}
.lb-b{fill:var(--ink);font-size:11.5px;font-weight:700}
</style>
<text class="lb-t" x="340" y="18" text-anchor="middle">Three signaling centers pattern the limb bud</text>
<path d="M40,250 L40,90 Q40,60 120,52 Q250,40 300,150 Q250,260 120,250 Z" fill="var(--fill1)" stroke="var(--ink)" stroke-width="2"/>
<path d="M236,74 Q302,150 236,228" fill="none" stroke="var(--c6)" stroke-width="8" stroke-linecap="round"/>
<ellipse cx="190" cy="214" rx="38" ry="22" fill="var(--fill3)" stroke="var(--c4)" stroke-width="2"/>
<path d="M210,150 Q190,150 170,150" fill="none"/>
<rect x="150" y="120" width="80" height="60" rx="20" fill="var(--fill2)" stroke="var(--c1)" stroke-width="1.5" stroke-dasharray="4 3"/>
<text class="lb-s" x="190" y="146" text-anchor="middle">progress</text>
<text class="lb-s" x="190" y="160" text-anchor="middle">zone</text>
<text class="lb-s" x="100" y="150" text-anchor="middle">proximal</text>
<text class="lb-s" x="100" y="164" text-anchor="middle">(body wall)</text>
<text class="lb-s" x="120" y="44" text-anchor="middle">CRANIAL / anterior (thumb side)</text>
<text class="lb-s" x="120" y="270" text-anchor="middle">CAUDAL / posterior (little-finger side)</text>
<line x1="286" y1="112" x2="340" y2="70" stroke="var(--line)"/>
<line x1="226" y1="218" x2="340" y2="200" stroke="var(--line)"/>
<rect x="344" y="40" width="320" height="64" rx="10" fill="var(--fill4)" stroke="var(--c6)" stroke-width="1.5"/>
<text class="lb-b" x="356" y="60" fill="var(--c6)">AER (apical ectodermal ridge) → FGF8</text>
<text class="lb-s" x="356" y="78">PROXIMODISTAL growth: keeps the progress zone</text>
<text class="lb-s" x="356" y="94">dividing; induced by mesenchymal FGF10</text>
<rect x="344" y="112" width="320" height="56" rx="10" fill="var(--fill2)" stroke="var(--c1)" stroke-width="1.5"/>
<text class="lb-b" x="356" y="132" fill="var(--c1)">Dorsal ectoderm → WNT7a</text>
<text class="lb-s" x="356" y="150">DORSOVENTRAL axis (extensor vs flexor side)</text>
<text class="lb-s" x="356" y="164">covers the whole dorsal surface (beyond lecture)</text>
<rect x="344" y="176" width="320" height="64" rx="10" fill="var(--fill3)" stroke="var(--c4)" stroke-width="1.5"/>
<text class="lb-b" x="356" y="196" fill="var(--c4)">ZPA (posterior base) → Sonic hedgehog</text>
<text class="lb-s" x="356" y="214">ANTEROPOSTERIOR axis (digit identity)</text>
<text class="lb-s" x="356" y="230">and maintains the AER</text>
<text class="lb-s" x="344" y="266">HOX genes set where buds form and the proximal → distal</text>
<text class="lb-s" x="344" y="282">order: stylopod → zeugopod → autopod</text>
</svg>`

export default {
  summary: [
    'Bones come from **sclerotome** (axial skeleton), **somatic lateral plate mesoderm** (limb skeleton, sternum) and **neural crest** (face, part of the skull). Flat bones ossify **intramembranously** (straight from mesenchyme); long bones and the skull base ossify **endochondrally** (via a hyaline cartilage model).',
    '**Resegmentation**: each vertebral body = **caudal half of one sclerotome + cranial half of the next**. So **spinal nerves exit at the disc**, segmental arteries cross the vertebral bodies, and myotomes bridge two vertebrae (which lets them move the spine). The **nucleus pulposus is notochord**; the annulus is sclerotome. **Hemivertebra** = most common cause of **congenital scoliosis**.',
    'Muscle: myotome → **epimere** (**epaxial** back muscles, **dorsal rami**) and **hypomere** (**hypaxial** body wall, limb and tongue muscles, **ventral rami**). Myoblasts fuse into multinucleated **myotubes**. **Poland sequence** = absent pectoralis minor and sternal head of major ± ipsilateral syndactyly.',
    'Limbs bud at the **end of week 4** (arms 2–3 days before legs). **FGF10 → AER → FGF8** drives **proximodistal** growth (progress zone); the **ZPA → Sonic hedgehog** sets the **anteroposterior** axis and keeps the AER alive. **Apoptosis** separates the digits (failure = **syndactyly**).',
    'In week 7 the **upper limb rotates 90° laterally** (elbow back, extensors posterior) and the **lower limb 90° medially** (knee forward, extensors anterior, **spiral dermatomes**). Defects: **amelia/meromelia/phocomelia** (FGF loss; thalidomide), **polydactyly**, **syndactyly**, **clubfoot** (most common musculoskeletal deformation).',
  ],
  sections: [
    {
      id: 'bone',
      title: 'Origins of the skeleton and how bone forms',
      nodes: [
        {
          type: 'p',
          text: 'In week 3, paraxial mesoderm beside the notochord and neural tube segments into **somites**. Each somite splits into a ventromedial **sclerotome** (→ vertebrae and ribs) and a dorsolateral **dermomyotome** (myotome → **myoblasts**; dermatome → **dermis**). By the **end of week 4**, sclerotome cells become **mesenchyme**: loose embryonic connective tissue of star-shaped cells that differentiate into **fibroblasts, chondroblasts and osteoblasts**.',
        },
        { type: 'slide', n: 3, caption: 'Paraxial mesoderm, somites and their sclerotome and dermomyotome.', identify: ['Neural tube', 'Notochord', 'Sclerotome', 'Dermomyotome', 'Somite'] },
        {
          type: 'table',
          title: 'Cartilage (forms from week 5)',
          head: ['Type', 'Example'],
          rows: [
            ['**Hyaline** (most widespread)', 'Articular surfaces of synovial joints'],
            ['**Fibrocartilage**', 'Intervertebral discs, pubic symphysis'],
            ['**Elastic**', 'Auricle of the external ear'],
          ],
          caption: 'Mesenchyme condenses into chondrification centers; chondroblasts secrete collagen fibrils and ground substance, then collagen and/or elastic fibers.',
        },
        {
          type: 'table',
          title: 'Two kinds of ossification',
          head: ['', 'Intramembranous', 'Endochondral'],
          rows: [
            ['**Template**', 'Mesenchyme in a membranous sheath; **no cartilage**', 'A **hyaline cartilage model**'],
            ['**Steps**', 'Osteoblasts lay down **osteoid** (type I collagen) → mineralize; trapped osteoblasts become **osteocytes**', 'Chondrocytes in the **primary center (diaphysis)** hypertrophy, make **type X collagen**, the matrix **calcifies**, cells die; **periosteal vessels** invade and bring osteoblasts'],
            ['**Bones**', '**Flat bones** (calvaria, most facial bones, clavicle in part)', '**Long bones**, vertebrae, skull base'],
          ],
        },
        { type: 'slide', n: 7, caption: 'Endochondral ossification of a long bone.', identify: ['Cartilage model', 'Primary ossification center (diaphysis)', 'Periosteal bud (vessels)', 'Secondary center (epiphysis)', 'Epiphyseal plate'] },
        {
          type: 'list',
          title: 'Growth in length',
          items: [
            '**Secondary ossification centers** appear in the **epiphyses**, mostly in the first few years after birth; ossification spreads outward, leaving only **articular cartilage** and the **epiphyseal (growth) plate**.',
            'Length is added at the **diaphyseal–epiphyseal junction**: growth-plate chondrocytes proliferate and are replaced by bone.',
            'When growth ends, the plate is replaced by spongy bone, the epiphysis and diaphysis unite, and **no further lengthening** occurs.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**Achondroplasia** (**FGFR3** gain of function, autosomal dominant, often a new paternal mutation) slows growth-plate chondrocyte proliferation: **short limbs with a normal-sized trunk and large head**. Intramembranous bone (skull vault) grows normally.',
            '**Osteogenesis imperfecta** is a **type I collagen** defect: the matrix of both ossification types is weak.',
          ],
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Joint development (week 6 → adult form by week 8)',
          head: ['Joint', 'What the interzone mesenchyme becomes'],
          rows: [
            ['**Fibrous**', 'Dense fibrous tissue'],
            ['**Cartilaginous**', '**Hyaline cartilage** (costochondral) or **fibrocartilage** (pubic symphysis)'],
            ['**Synovial**', 'Periphery → **capsule and ligaments**; center **cavitates** → **joint cavity**; lining → **synovial membrane** (makes synovial fluid)'],
          ],
          caption: 'Joints start as an interzone within the continuous cartilage model in week 6.',
        },
      ],
    },
    {
      id: 'vertebrae',
      title: 'The vertebral column, ribs and sternum',
      nodes: [
        {
          type: 'p',
          text: 'The **whole vertebral column comes from sclerotome**. Sclerotome mesenchyme gathers in 3 places: **around the notochord** (→ body), **around the neural tube** (→ neural arch), and **in the body wall** (→ costal processes / ribs).',
        },
        { type: 'svg', title: 'Resegmentation', svg: resegSvg },
        {
          type: 'list',
          title: 'Initial segmentation and resegmentation',
          items: [
            'At week 4 each sclerotome has a **loose cranial half**, a **dense caudal half**, and a thin non-proliferating intermediate zone. Each segment has its own **spinal nerve**, **myotome** and **segmental artery** (the artery lies between sclerotome blocks).',
            '**Resegmentation:** the dense caudal half of one sclerotome **fuses with the loose cranial half of the one below** to form one vertebral body. The intermediate zone becomes the **intervertebral disc** region.',
            'Consequences: **nerves come to lie next to the discs**; **intersegmental arteries** cross the vertebral bodies (in the thorax they become **intercostal arteries**); each **myotome spans two vertebrae**, so muscle contraction can move one vertebra on another.',
            'Between vertebral bodies the **notochord** expands into the gelatinous **nucleus pulposus**, surrounded by the circular fibers of the **annulus fibrosus**.',
          ],
        },
        { type: 'slide', n: 15, caption: 'Resegmentation of the sclerotomes.', identify: ['Cranial (loose) and caudal (dense) sclerotome halves', 'Spinal nerve', 'Intersegmental artery', 'Vertebral body', 'Intervertebral disc'] },
        {
          type: 'callout',
          variant: 'omm',
          items: [
            'Resegmentation explains why spinal segmental anatomy is "offset": the **intertransversarii and rotatores span adjacent vertebrae**, and the nerve of a segment exits at the disc between the two vertebrae it moves. This is the basis for describing somatic dysfunction as **motion of one vertebra on the one below** (e.g., T4 on T5).',
          ],
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Stages of an individual vertebra',
          head: ['Stage', 'Timing', 'Events'],
          rows: [
            ['**Mesenchymal**', 'Week 4–5', 'Sclerotome around notochord, neural tube and body wall'],
            ['**Cartilaginous**', 'Week 6 → end of week 8', 'Chondrification centers: 2 in the centrum fuse; arch centers fuse with each other and the centrum; spinous and transverse processes grow out (end of week 8)'],
            ['**Bony: primary centers**', 'Week 8', '**3 primary centers**: 1 for the centrum (2 fuse) + 1 for each half of the arch, joined by cartilage'],
            ['**Postnatal fusion**', '3–6 years', 'Arch halves fuse at **3–5 years**; arch fuses with the centrum at **3–6 years**'],
            ['**Secondary centers**', 'After puberty', '**5**: tip of the spinous process, tip of each transverse process, and **2 anular epiphyses** (upper and lower rims of the body)'],
          ],
        },
        { type: 'slide', n: 19, caption: 'Ossification centers of a typical vertebra.', identify: ['Centrum primary center', 'Arch primary centers', 'Secondary centers: spinous, transverse, anular epiphyses'] },
        {
          type: 'table',
          title: 'Vertebral malformations',
          head: ['Defect', 'Cause', 'Notes'],
          rows: [
            ['**Hemivertebra**', 'One of the two **chondrification centers** of the body fails → half a vertebral body', '**Most common cause of congenital scoliosis** (lateral and rotational curve)'],
            ['**Spondylocostal dysostosis**', 'Abnormal segmentation', 'Highly abnormal thoracic vertebrae and ribs'],
            ['**Spina bifida**', 'Halves of the cartilaginous **neural arch fail to fuse**', '0.04–0.15%, more often in **girls**; declining with folate fortification; ~80% are open'],
            ['**Spina bifida occulta**', 'Arch defect at **L5 or S1**', 'In **~10%** of otherwise normal people; dimple or hair tuft; usually no symptoms'],
          ],
          caption: 'Meningocele, meningomyelocele and myeloschisis are covered in the Weeks 3–8 block.',
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**Klippel-Feil syndrome**: fused cervical vertebrae → short neck, low hairline, limited neck motion.',
            'Congenital scoliosis vs idiopathic: congenital is from vertebral malformations (hemivertebra, bars); adolescent idiopathic has normal vertebrae. Test for adolescent idiopathic scoliosis with the **Adams forward-bend** test.',
          ],
          beyondLecture: true,
        },
        {
          type: 'list',
          title: 'Ribs',
          items: [
            'Develop from the mesenchymal **costal processes** of the **thoracic** vertebrae: cartilaginous in the embryonic period, ossified in the fetal period. The original union with the vertebra becomes the **costovertebral synovial joints**.',
            '**True ribs (1–7)** attach to the sternum by their own cartilages; **false ribs (8–10)** attach through the cartilage of the rib above; **floating ribs (11–12)** do not attach.',
            '**Accessory ribs** come from costal processes of **cervical or lumbar** vertebrae. A **lumbar rib** is the most common (~1%) but usually harmless. A **cervical rib** (0.5–1%) can press on the **brachial plexus (lower trunk) or subclavian artery** → **thoracic outlet** symptoms.',
          ],
        },
        { type: 'slide', n: 26, caption: 'Accessory (cervical) rib.', identify: ['Cervical rib from C7', 'Relation to the brachial plexus and subclavian artery'] },
        {
          type: 'list',
          title: 'Sternum',
          items: [
            'Paired vertical **sternal bars** form ventrolaterally in the body wall and chondrify as they move medially. The **manubrium** forms between the clavicles, with **neural crest** contributions.',
            'By **week 10** the bars fuse **craniocaudally** in the midline into the cartilaginous manubrium, **sternebrae** (body) and **xiphoid**.',
            'Ossification centers appear craniocaudally **before birth**, except the **xiphoid** (childhood; may never fully ossify).',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          items: [
            'Incomplete fusion of the sternal bars gives a **sternal cleft** or a **sternal foramen**; the second can be mistaken for a bullet wound on imaging or misleads sternal needle biopsy.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'muscle',
      title: 'Skeletal muscle development',
      nodes: [
        {
          type: 'table',
          title: 'Epimere vs hypomere',
          head: ['', 'Epimere (dorsal)', 'Hypomere (ventral)'],
          rows: [
            ['**Muscles**', '**Epaxial**: deep back muscles: **erector spinae, transversospinalis**', '**Hypaxial**: **intercostals** (3 layers), **external/internal oblique, transversus abdominis**, **rectus abdominis**; neck **strap** muscles (scalene, infrahyoid, with occipital lateral plate); **quadratus lumborum**; **limb** muscles; **tongue** (intrinsic and most extrinsic, via the hypoglossal cord)'],
            ['**Nerve**', '**Dorsal rami**', '**Ventral rami**'],
          ],
        },
        { type: 'slide', n: 30, caption: 'Epimere and hypomere and their nerves.', identify: ['Epimere (epaxial muscles)', 'Hypomere (hypaxial muscles)', 'Dorsal ramus', 'Ventral ramus'] },
        {
          type: 'callout',
          variant: 'omm',
          items: [
            'Epaxial muscles keep **dorsal ramus** supply, so **paraspinal tissue texture changes and tenderness** map to the **same spinal segment** whose dorsal ramus is facilitated. Viscerosomatic findings show up in the **deep paraspinals (rotatores, multifidus)** at the organ\'s segmental level.',
          ],
          beyondLecture: true,
        },
        {
          type: 'list',
          title: 'Myogenesis',
          items: [
            'Myotome cells in the body wall and limbs become elongated, spindle-shaped **myoblasts**.',
            '**Postmitotic** myoblasts transcribe **actin and myosin** mRNA, then **fuse** into multinucleated **myotubes**.',
            'As myotubes fill with myofibrils, nuclei move to the **periphery**: the myotube is now a **muscle fiber**.',
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'The myogenesis slide labels myotome cells "**satellite cells**." Satellite cells are the **reserve stem cells** that stay beside mature fibers and repair them after injury. The embryonic precursors are **myoblasts**; some myoblasts remain behind as satellite cells.',
          ],
        },
        {
          type: 'table',
          title: 'Muscle anomalies',
          head: ['Anomaly', 'Features'],
          rows: [
            ['**Poland sequence**', 'Absent **pectoralis minor** + partial loss of **pectoralis major** (usually the **sternal head**); **absent or displaced nipple and areola**; **syndactyly and brachydactyly** on the same side'],
            ['**Prune belly syndrome**', '**Absent abdominal wall muscles** → wrinkled abdomen (classically with urinary tract obstruction and undescended testes)'],
          ],
          caption: 'Variations are common; some (like absent pectoral parts) come with malformations elsewhere.',
        },
      ],
    },
    {
      id: 'limbs',
      title: 'Limb development',
      nodes: [
        {
          type: 'list',
          title: 'Initiation',
          items: [
            'Limb buds appear at the **end of week 4** as bulges of the ventrolateral body wall, but most development happens in **week 6**. **Arm buds lead leg buds by 2–3 days**.',
            'Upper limb buds sit opposite the **lower cervical** segments (they look low because the head and neck grow first); lower limb buds sit opposite the **lumbar and upper sacral** segments.',
            'Each bud = a **mesenchymal core from somatic lateral plate mesoderm** (bones and connective tissue) covered by **ectoderm**. **Muscle** precursors migrate in from somites.',
            'Likely trigger: **FGF10**, secreted from axial structures at levels set by **HOX** expression. Ectopic FGF10 makes **extra limbs**; knocking it out gives **amelia**.',
          ],
        },
        { type: 'svg', title: 'Limb signaling centers', svg: limbSvg },
        {
          type: 'table',
          title: 'Signaling centers',
          head: ['Center', 'Location', 'Signal', 'Job'],
          rows: [
            ['**Apical ectodermal ridge (AER)**', 'Thickened **ectoderm** at the distal tip, along the dorsal/ventral border; induced by mesenchymal **FGF10**', '**FGF8**', 'Keeps the underlying **progress zone** undifferentiated and dividing → **proximodistal** outgrowth'],
            ['**Zone of polarizing activity (ZPA)**', 'Mesenchyme at the **posterior base** of the bud', '**Sonic hedgehog (SHH)**', '**Anteroposterior** (craniocaudal) patterning; **maintains the AER**: without ZPA/SHH the ridge regresses'],
          ],
        },
        { type: 'slide', n: 39, caption: 'The AER and progress zone.', identify: ['Apical ectodermal ridge (FGF8)', 'Progress zone', 'Differentiating proximal mesenchyme'] },
        { type: 'slide', n: 41, caption: 'The zone of polarizing activity.', identify: ['ZPA at the posterior base', 'Sonic hedgehog signal', 'Anteroposterior axis'] },
        {
          type: 'list',
          title: 'Proximal to distal: how a bud becomes a hand',
          items: [
            'Cells leaving the AER\'s influence differentiate first, so the limb is laid down **proximal → distal**: **stylopod** (humerus/femur) → **zeugopod** (radius + ulna / tibia + fibula) → **autopod** (carpals, metacarpals, digits / tarsals, metatarsals, toes). These condensations are visible in the upper limb in **week 5**.',
            '**Week 5**: the distal bud flattens into **hand and foot plates**.',
            '**Week 6**: **digital rays** (each tipped by a piece of AER); **the entire limb skeleton is cartilaginous**.',
            '**Week 7**: **apoptosis** of interdigital tissue notches the rays (failure → **syndactyly**); digital rays form in the foot; **primary ossification centers** appear in the shafts. By **week 12**, all long bones have primary centers.',
            'Lower limb development always runs a few days behind.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          items: [
            '**Retinoic acid (isotretinoin)** inhibits FGF signaling from the progress zone. Major limb events happen in **weeks 4–8**, and proximal parts form first, so the **timing** of exposure predicts the defect: **early exposure hits proximal segments**, later exposure hits more distal ones.',
            'The same logic explains **amelia** (early, total FGF loss in week 4), **meromelia** (later or partial loss in week 5) and **phocomelia** (partial FGF loss or HOX disruption; thalidomide).',
          ],
        },
        {
          type: 'list',
          title: 'Muscles, nerves and vessels of the limb',
          items: [
            'Myogenic precursors from **somites** migrate in and form **dorsal (extensor)** and **ventral (flexor)** muscle masses.',
            '**Week 5**: **motor axons** from the cord grow into the dorsal and ventral masses first; **sensory axons** follow. **Neural crest** gives the **Schwann cells** that form the neurolemma and myelin.',
            'Innervation starts **segmental**. Rotation twists it into a **spiral**: mild in the upper limb, dramatic in the lower limb (spiral dermatomes). There is **no overlap across the axial lines**.',
            'Arteries: branches of the **intersegmental arteries**. A **primary axial artery** first supplies the bud and a **marginal sinus** drains it. Upper limb: axial artery → **brachial** and **common interosseous** arteries (→ radial, ulnar, anterior and posterior interosseous). The marginal sinus breaks up into the **dorsal venous arch**, **basilic and cephalic** veins. Lower limb (lecture): axial artery → **profunda femoris** and **anterior/posterior tibial**; femoral and popliteal form later.',
          ],
        },
        { type: 'slide', n: 50, caption: 'Cell populations entering the limb bud.', identify: ['Lateral plate mesoderm (skeleton, connective tissue)', 'Somite myoblasts', 'Neural crest (Schwann cells, melanocytes)', 'Motor and sensory axons', 'Endothelial cells'] },
        {
          type: 'table',
          title: 'Limb rotation (week 7)',
          head: ['', 'Before rotation', 'Upper limb', 'Lower limb'],
          rows: [
            ['**Direction**', 'Flexors ventral, extensors dorsal; **preaxial border cranial**, postaxial caudal', '**90° lateral**', '**90° medial**'],
            ['**Result**', '—', '**Elbow points backward**; **extensors posterior**; thumb lateral', '**Knee faces forward**; **extensors anterior**; big toe medial'],
            ['**Dermatomes**', 'Straight segmental bands', 'Mildly twisted', 'Spiral down the limb'],
          ],
        },
        { type: 'slide', n: 47, caption: 'Rotation of the limbs in week 7.', identify: ['Upper limb rotating laterally', 'Lower limb rotating medially', 'Preaxial and postaxial borders'] },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'Rotation explains adult anatomy:',
            '**Extensors** are posterior in the arm but **anterior in the thigh and leg**.',
            'The **knee flexes backward**.',
            '**Dermatomes**: L4 over the medial leg and big toe side, L5 on the dorsum of the foot, S1 on the lateral foot and sole.',
            '**Preaxial nerves** sit on the thumb and big-toe side: radial nerve sensation to the thumb, the saphenous (L4) on the medial leg.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'limb-defects',
      title: 'Limb birth defects',
      nodes: [
        {
          type: 'table',
          title: 'Four categories',
          head: ['Category', 'Examples', 'Mechanism'],
          rows: [
            ['**Reduction**', '**Amelia** (no limb), **meromelia** (part missing), **phocomelia** (short, poorly formed limb; hands/feet near the trunk)', 'Early (week 4) / late or partial (week 5) loss of **FGF** signaling; phocomelia also HOX disruption; **thalidomide**'],
            ['**Duplication**', '**Polydactyly** (extra digits); **triphalangeal thumb** (3 phalanges instead of 2)', 'Often extra or ectopic **SHH** activity'],
            ['**Dysplasia**', '**Brachydactyly** (short digits); **cutaneous syndactyly** (web fails to degenerate); **osseous syndactyly** (notches between rays never form → fused bones); **split hand/foot** (missing central rays)', 'Disproportionate growth; failed **apoptosis**; missing digital rays'],
            ['**Deformation**', '**Amniotic band** constriction and amputation; **clubfoot**', 'Physical forces on a formed limb'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'This lecture lists **amniotic band** limb defects under **deformations**. The Birth Defects lecture (and standard terminology) calls them **disruptions**: the bands destroy or amputate tissue that formed normally. Clubfoot from uterine compression is the classic **deformation**.',
          ],
        },
        {
          type: 'list',
          title: 'Clubfoot (talipes equinovarus)',
          items: [
            'The **most common musculoskeletal deformation**: foot **inverted**, forefoot **adducted**, ankle **plantarflexed** ("equino-" = like a horse\'s hoof).',
            'Unilateral or bilateral; **multifactorial** (genetic + environmental). A cramped uterus (**oligohydramnios**) or reduced fetal movement can cause it.',
          ],
        },
        { type: 'slide', n: 57, caption: 'Talipes equinovarus and other talipes types.', identify: ['Equinovarus (inverted, adducted, plantarflexed)', 'Calcaneus and valgus variants'] },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'Clubfoot is treated with the **Ponseti method**: serial casting from the first weeks of life, often an Achilles tenotomy, then a bracing period.',
            'Look for associated conditions: **spina bifida**, arthrogryposis, oligohydramnios (Potter).',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which part of the somite forms the vertebrae and ribs?',
      choices: [
        { text: 'Dermatome', why: 'Dermis.' },
        { text: 'Myotome', why: 'Muscle.' },
        { text: 'Sclerotome', why: 'Correct.' },
        { text: 'Neural crest', why: 'Not part of the somite.' },
        { text: 'Lateral plate', why: 'Limb skeleton.' },
      ],
      answer: 2,
      explanation: 'The ventromedial **sclerotome** → vertebrae and ribs.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which bone forms mainly by intramembranous ossification?',
      choices: [
        { text: 'Femur', why: 'Endochondral.' },
        { text: 'Parietal bone', why: 'Correct.' },
        { text: 'Vertebral body', why: 'Endochondral.' },
        { text: 'Humerus', why: 'Endochondral.' },
        { text: 'Body of the sphenoid', why: 'Endochondral (skull base).' },
      ],
      answer: 1,
      explanation: 'Flat bones of the calvaria form directly from mesenchyme.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Hypertrophic chondrocytes at a primary ossification center produce which collagen before the matrix calcifies?',
      choices: [
        { text: 'Type I', why: 'Bone/osteoid.' },
        { text: 'Type II', why: 'Normal hyaline cartilage.' },
        { text: 'Type III', why: 'Reticular.' },
        { text: 'Type IV', why: 'Basement membrane.' },
        { text: 'Type X', why: 'Correct.' },
      ],
      answer: 4,
      explanation: 'Hypertrophic chondrocytes make **type X collagen**; the matrix calcifies and the cells die.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Each vertebral body is formed from:',
      choices: [
        { text: 'One complete sclerotome', why: 'Resegmentation splits it.' },
        { text: 'The caudal half of one sclerotome and the cranial half of the next', why: 'Correct.' },
        { text: 'The notochord alone', why: 'Notochord → nucleus pulposus.' },
        { text: 'Lateral plate mesoderm', why: 'Limbs.' },
        { text: 'Neural crest', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Resegmentation**: caudal dense half above + cranial loose half below.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Because of resegmentation, spinal nerves come to lie:',
      choices: [
        { text: 'Across the middle of the vertebral bodies', why: 'That is the intersegmental arteries.' },
        { text: 'Next to the intervertebral discs', why: 'Correct.' },
        { text: 'Inside the nucleus pulposus', why: 'No.' },
        { text: 'Anterior to the vertebral bodies', why: 'No.' },
        { text: 'At the tips of the transverse processes', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Nerves exit at the **disc** level; arteries cross the bodies.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The most common cause of congenital scoliosis is:',
      choices: [
        { text: 'Spina bifida occulta', why: 'Midline arch defect.' },
        { text: 'Hemivertebra', why: 'Correct.' },
        { text: 'Cervical rib', why: 'Thoracic outlet.' },
        { text: 'Klippel-Feil fusion', why: 'Cervical; short neck.' },
        { text: 'Notochord persistence', why: 'No.' },
      ],
      answer: 1,
      explanation: 'One chondrification center fails → half a body → lateral and rotational curve.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Erector spinae develop from which structure and are innervated by which nerves?',
      choices: [
        { text: 'Hypomere; ventral rami', why: 'Body wall and limbs.' },
        { text: 'Epimere; dorsal rami', why: 'Correct.' },
        { text: 'Epimere; ventral rami', why: 'Wrong ramus.' },
        { text: 'Lateral plate; intercostal nerves', why: 'No.' },
        { text: 'Pharyngeal arch; cranial nerves', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Epaxial** muscles from the **epimere**, supplied by **dorsal rami**.',
      omm: true,
    },
    {
      id: 'f8',
      stem: 'Which signal from the apical ectodermal ridge keeps the progress zone proliferating?',
      choices: [
        { text: 'Sonic hedgehog', why: 'From the ZPA.' },
        { text: 'FGF8', why: 'Correct.' },
        { text: 'BMP4', why: 'Interdigital apoptosis, etc.' },
        { text: 'WNT7a', why: 'Dorsal ectoderm.' },
        { text: 'Retinoic acid', why: 'Inhibits FGF signaling.' },
      ],
      answer: 1,
      explanation: '**AER → FGF8** → proximodistal outgrowth (AER itself induced by **FGF10**).',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'The zone of polarizing activity at the posterior base of the limb bud secretes which signal?',
      choices: [
        { text: 'FGF10', why: 'Induces the AER.' },
        { text: 'FGF8', why: 'AER.' },
        { text: 'Sonic hedgehog', why: 'Correct.' },
        { text: 'HOXD13', why: 'Transcription factor, not a secreted signal.' },
        { text: 'Retinoic acid', why: 'No.' },
      ],
      answer: 2,
      explanation: '**ZPA → SHH**: anteroposterior axis; also maintains the AER.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Webbed fingers result from failure of which process in week 7?',
      choices: [
        { text: 'AER induction', why: 'Would give limb absence.' },
        { text: 'Apoptosis of the interdigital tissue', why: 'Correct.' },
        { text: 'Limb rotation', why: 'No.' },
        { text: 'Myoblast fusion', why: 'Muscle.' },
        { text: 'Primary ossification', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Programmed cell death between digital rays; failure → **cutaneous syndactyly**.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'During week 7, the lower limb rotates:',
      choices: [
        { text: '90° laterally, so the knee faces backward', why: 'That is the upper limb (elbow).' },
        { text: '90° medially, so the knee faces forward and extensors become anterior', why: 'Correct.' },
        { text: '180° laterally', why: 'No.' },
        { text: 'It does not rotate', why: 'It does.' },
        { text: '90° medially, so extensors become posterior', why: 'Extensors become anterior.' },
      ],
      answer: 1,
      explanation: 'Upper limb **lateral** 90°; lower limb **medial** 90°.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'A cervical rib most commonly causes symptoms by compressing:',
      choices: [
        { text: 'Phrenic nerve', why: 'Anterior to scalenus anterior.' },
        { text: 'Lower trunk of the brachial plexus or subclavian artery', why: 'Correct: thoracic outlet syndrome.' },
        { text: 'Vagus nerve', why: 'No.' },
        { text: 'Internal jugular vein', why: 'No.' },
        { text: 'Spinal cord', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Costal process of C7 → presses the **lower trunk (C8–T1)** and/or **subclavian artery**.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 10-year-old girl has back pain and a rigid thoracic curve. Imaging shows a wedge-shaped half vertebral body at T3 with the curve centered there. Ribs and other vertebrae are normal. What developmental error occurred?',
      choices: [
        { text: 'Failure of the neural arch halves to fuse', why: 'Spina bifida.' },
        { text: 'Failure of one chondrification center of the vertebral body', why: 'Correct: hemivertebra.' },
        { text: 'Persistence of the notochord', why: 'Chordoma.' },
        { text: 'Fusion of cervical vertebrae', why: 'Klippel-Feil.' },
        { text: 'Abnormal limb rotation', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Hemivertebra** → **congenital scoliosis**, the most common cause.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 24-year-old guitarist has numbness along the medial forearm and hand, weak intrinsic hand muscles, and a cool, pale hand when she raises her arm overhead. X-ray shows an extra rib articulating with C7. Which embryologic explanation fits?',
      choices: [
        { text: 'Costal process of a cervical vertebra developed into a rib', why: 'Correct.' },
        { text: 'Failure of sternal bar fusion', why: 'Sternal cleft.' },
        { text: 'Hemivertebra at C7', why: 'Scoliosis.' },
        { text: 'Persistent primary axial artery', why: 'No.' },
        { text: 'Abnormal resegmentation of T1', why: 'Not the cause.' },
      ],
      answer: 0,
      explanation: 'Accessory ribs come from **costal processes** of cervical or lumbar vertebrae. A **cervical rib** compresses the **lower trunk (C8–T1)** and **subclavian artery** = thoracic outlet syndrome.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A newborn has an absent right sternal head of pectoralis major, a small high right nipple, and short, webbed fingers on the right hand. Which diagnosis?',
      choices: [
        { text: 'Prune belly syndrome', why: 'Abdominal muscles.' },
        { text: 'Poland sequence', why: 'Correct.' },
        { text: 'Klippel-Feil syndrome', why: 'Cervical fusion.' },
        { text: 'VACTERL association', why: 'Different pattern.' },
        { text: 'Amniotic band syndrome', why: 'Asymmetric constrictions.' },
      ],
      answer: 1,
      explanation: '**Poland**: absent pectoralis minor and sternal head of major, nipple anomaly, ipsilateral **syndactyly/brachydactyly**.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A mouse experiment removes the posterior mesenchyme at the base of the limb bud. The apical ectodermal ridge regresses and the distal limb is truncated. What was removed, and why did the ridge regress?',
      choices: [
        { text: 'The AER; it makes FGF8', why: 'The AER was not removed.' },
        { text: 'The ZPA; its Sonic hedgehog maintains the AER', why: 'Correct.' },
        { text: 'The progress zone; it makes FGF10', why: 'Not at the posterior base.' },
        { text: 'Dorsal ectoderm; it makes WNT7a', why: 'Dorsoventral patterning.' },
        { text: 'Somite myoblasts; they keep the AER alive', why: 'No.' },
      ],
      answer: 1,
      explanation: 'The **ZPA** (posterior base) secretes **SHH**, which keeps the AER going; without it the ridge regresses and outgrowth stops.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A baby is born with an extra, fully formed digit on the little-finger side of both hands. Ectopic activity of which signaling pathway most often produces this kind of duplication?',
      choices: [
        { text: 'FGF10 loss', why: 'Reduction defects.' },
        { text: 'Sonic hedgehog', why: 'Correct.' },
        { text: 'Retinoic acid deficiency', why: 'No.' },
        { text: 'BMP excess', why: 'Increases apoptosis.' },
        { text: 'WNT7a loss', why: 'Ventralized dorsum.' },
      ],
      answer: 1,
      explanation: 'Extra or ectopic **SHH** (ZPA) signaling gives **polydactyly**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A woman took a medication in early pregnancy. Her infant has hands attached almost directly to the shoulders with absent humerus, radius and ulna. Which description and agent fit best?',
      choices: [
        { text: 'Amelia; valproate', why: 'Hands are present, so not amelia.' },
        { text: 'Phocomelia; thalidomide', why: 'Correct.' },
        { text: 'Meromelia; warfarin', why: 'Warfarin: nasal/epiphyseal.' },
        { text: 'Syndactyly; retinoic acid', why: 'Digits only.' },
        { text: 'Clubhand; ACE inhibitor', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Phocomelia**: long bones absent, hands and feet near the trunk: classic **thalidomide**.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A newborn\'s right foot points down and in: the hindfoot is inverted, the forefoot adducted and the ankle plantarflexed, and it cannot be passively corrected to neutral. The pregnancy had oligohydramnios. Which statement is correct?',
      choices: [
        { text: 'This is a disruption from amniotic bands', why: 'No band constriction.' },
        { text: 'This is talipes equinovarus, the most common musculoskeletal deformation; it is multifactorial', why: 'Correct.' },
        { text: 'It is caused by failure of apoptosis', why: 'Syndactyly.' },
        { text: 'It results from failed AER induction', why: 'Limb would be absent.' },
        { text: 'It never needs treatment', why: 'Ponseti casting.' },
      ],
      answer: 1,
      explanation: '**Clubfoot**: inverted, adducted, plantarflexed; **multifactorial**, promoted by oligohydramnios or reduced fetal movement.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'An osteopathic student asks why tender paraspinal muscles at T6 accompany a patient\'s gastric ulcer, while the overlying latissimus dorsi is not involved. Which developmental fact best answers this?',
      choices: [
        { text: 'Latissimus dorsi is an epaxial muscle supplied by dorsal rami', why: 'It is a limb (hypaxial) muscle supplied by the thoracodorsal nerve.' },
        { text: 'Deep paraspinals are epaxial muscles supplied by the dorsal rami of the same segments that receive the stomach\'s visceral afferents', why: 'Correct.' },
        { text: 'The stomach is derived from the epimere', why: 'Endoderm and splanchnic mesoderm.' },
        { text: 'Hypaxial muscles are supplied by dorsal rami', why: 'Ventral rami.' },
        { text: 'Paraspinals come from neural crest', why: 'Somite myotome.' },
      ],
      answer: 1,
      explanation: '**Epaxial** deep back muscles keep **dorsal ramus** innervation of their segment; facilitated segments (stomach ≈ T5–T9) show paraspinal TART. Latissimus is a migrated **hypaxial limb** muscle on a brachial plexus nerve.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
