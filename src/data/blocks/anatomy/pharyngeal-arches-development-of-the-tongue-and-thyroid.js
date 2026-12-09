// Source: ANATOMY/Pharyngeal Arches, Development of the Tongue and Thyroid.pptx — Dr. Ehab Ishteiwy, MD (58 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const pouchSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pharyngeal pouches 1 to 4 with their derivatives, showing the thymus pulling the inferior parathyroid from pouch 3 below the superior parathyroid from pouch 4">
<style>
.pp-t{fill:var(--ink);font-size:13px;font-weight:700}
.pp-s{fill:var(--muted);font-size:11px}
.pp-b{fill:var(--ink);font-size:11.5px;font-weight:700}
</style>
<text class="pp-t" x="340" y="18" text-anchor="middle">Pharyngeal pouches (endoderm) and where their products end up</text>
<path d="M160,40 L240,40 L240,300 L160,300 Z" fill="var(--fill3)" stroke="var(--ink)" stroke-width="1.5"/>
<text class="pp-s" x="200" y="316" text-anchor="middle">pharynx</text>
<path d="M160,70 L110,70 L110,86 L160,86" fill="var(--fill3)" stroke="var(--ink)" stroke-width="1.5"/>
<path d="M160,120 L120,120 L120,136 L160,136" fill="var(--fill3)" stroke="var(--ink)" stroke-width="1.5"/>
<path d="M160,170 L114,170 L114,190 L160,190" fill="var(--fill3)" stroke="var(--ink)" stroke-width="1.5"/>
<path d="M160,226 L122,226 L122,242 L160,242" fill="var(--fill3)" stroke="var(--ink)" stroke-width="1.5"/>
<text class="pp-b" x="96" y="82" text-anchor="end">1</text>
<text class="pp-b" x="106" y="132" text-anchor="end">2</text>
<text class="pp-b" x="100" y="184" text-anchor="end">3</text>
<text class="pp-b" x="108" y="238" text-anchor="end">4</text>
<circle cx="126" cy="174" r="6" fill="var(--c6)"/>
<path d="M124,186 Q110,230 128,286" fill="none" stroke="var(--c1)" stroke-width="10" stroke-linecap="round"/>
<circle cx="132" cy="230" r="6" fill="var(--c4)"/>
<circle cx="128" cy="270" r="6" fill="var(--c6)"/>
<path d="M126,180 Q120,224 128,264" fill="none" stroke="var(--c6)" stroke-width="1.5" stroke-dasharray="4 3"/>
<text class="pp-s" x="40" y="292" text-anchor="middle" fill="var(--c1)">thymus</text>
<text class="pp-s" x="40" y="306" text-anchor="middle">descends</text>
<rect x="270" y="52" width="396" height="48" rx="8" fill="var(--paper)" stroke="var(--line)"/>
<text class="pp-b" x="282" y="70">Pouch 1 → tubotympanic recess</text>
<text class="pp-s" x="282" y="88">middle ear cavity, mastoid antrum, auditory tube (+ eardrum lining)</text>
<rect x="270" y="108" width="396" height="40" rx="8" fill="var(--paper)" stroke="var(--line)"/>
<text class="pp-b" x="282" y="126">Pouch 2 → palatine tonsil crypts</text>
<text class="pp-s" x="282" y="142">lymphoid tissue ~20 wk; tonsillar fossa remains</text>
<rect x="270" y="156" width="396" height="56" rx="8" fill="var(--fill2)" stroke="var(--c1)"/>
<text class="pp-b" x="282" y="174">Pouch 3 → dorsal: INFERIOR parathyroid</text>
<text class="pp-b" x="282" y="190">+ ventral: THYMUS</text>
<text class="pp-s" x="282" y="206">thymus migrates down → drags its parathyroid below pouch 4's</text>
<rect x="270" y="220" width="396" height="56" rx="8" fill="var(--fill3)" stroke="var(--c4)"/>
<text class="pp-b" x="282" y="238">Pouch 4 → dorsal: SUPERIOR parathyroid</text>
<text class="pp-b" x="282" y="254">+ ventral: ultimopharyngeal body</text>
<text class="pp-s" x="282" y="270">→ C (parafollicular) cells, colonized by neural crest</text>
<text class="pp-s" x="270" y="300">● parathyroids: the pouch-3 gland (dashed path) ends lowest</text>
</svg>`

const tongueSvg = `
<svg viewBox="0 0 680 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Floor of the embryonic pharynx showing the tongue swellings, foramen cecum and their nerve supply">
<style>
.tg-t{fill:var(--ink);font-size:13px;font-weight:700}
.tg-s{fill:var(--muted);font-size:11px}
.tg-b{fill:var(--ink);font-size:11.5px;font-weight:700}
</style>
<text class="tg-t" x="340" y="18" text-anchor="middle">Tongue: swellings on the pharyngeal floor (front at top)</text>
<ellipse cx="150" cy="84" rx="44" ry="34" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<ellipse cx="250" cy="84" rx="44" ry="34" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<ellipse cx="200" cy="96" rx="16" ry="14" fill="var(--fill1)" stroke="var(--ink)" stroke-width="1.5"/>
<circle cx="200" cy="128" r="5" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5"/>
<path d="M110,138 L200,128 L290,138" fill="none" stroke="var(--c6)" stroke-width="2" stroke-dasharray="5 3"/>
<rect x="180" y="142" width="40" height="18" rx="6" fill="var(--fill5)" stroke="var(--ink)" stroke-width="1.2"/>
<path d="M120,166 Q200,152 280,166 L270,222 Q200,236 130,222 Z" fill="var(--fill4)" stroke="var(--c6)" stroke-width="2"/>
<ellipse cx="200" cy="252" rx="34" ry="12" fill="var(--fill3)" stroke="var(--c4)" stroke-width="2"/>
<path d="M186,270 L214,270 L210,296 L190,296 Z" fill="var(--paper)" stroke="var(--ink)"/>
<text class="tg-s" x="200" y="312" text-anchor="middle">laryngeal orifice</text>
<line x1="294" y1="84" x2="356" y2="56" stroke="var(--line)"/>
<line x1="214" y1="96" x2="356" y2="100" stroke="var(--line)"/>
<line x1="205" y1="128" x2="356" y2="140" stroke="var(--line)"/>
<line x1="220" y1="151" x2="356" y2="176" stroke="var(--line)"/>
<line x1="276" y1="196" x2="356" y2="214" stroke="var(--line)"/>
<line x1="234" y1="252" x2="356" y2="262" stroke="var(--line)"/>
<text class="tg-b" x="360" y="52" fill="var(--c1)">Lateral lingual swellings (arch 1)</text>
<text class="tg-s" x="360" y="68">merge → anterior 2/3 · general sensation V3 (lingual n.)</text>
<text class="tg-b" x="360" y="100">Tuberculum impar (arch 1) → overgrown</text>
<text class="tg-b" x="360" y="140">Foramen cecum → thyroid starts here</text>
<text class="tg-s" x="360" y="156">dashed V = sulcus terminalis</text>
<text class="tg-b" x="360" y="180">Copula (arch 2) → overgrown</text>
<text class="tg-b" x="360" y="210" fill="var(--c6)">Hypopharyngeal eminence (arches 3 + 4)</text>
<text class="tg-s" x="360" y="226">→ posterior 1/3 · taste + general sensation CN IX</text>
<text class="tg-b" x="360" y="258" fill="var(--c4)">Epiglottal swelling (arch 4)</text>
<text class="tg-s" x="360" y="274">→ epiglottis + extreme back of tongue · CN X</text>
<text class="tg-s" x="360" y="300">Muscles: occipital myotomes → CN XII (palatoglossus: CN X)</text>
</svg>`

export default {
  summary: [
    'Each **pharyngeal arch** = a **mesodermal core** (muscle: paraxial mesoderm; cartilage/bone: **neural crest**) covered by **ectoderm** outside and **endoderm** inside, with its own **cartilage, muscles, cranial nerve and artery**. Between arches are **clefts (grooves, ectoderm)** outside, **pouches (endoderm)** inside, and **membranes** where they meet.',
    'Arch nerves: **1 = V3** (mastication, mylohyoid, anterior digastric, tensors), **2 = VII** (facial expression, stapedius, stylohyoid, posterior digastric), **3 = IX** (stylopharyngeus only), **4 = X superior laryngeal** (pharyngeal constrictors, cricothyroid, levator veli palatini), **6 = X recurrent laryngeal** (intrinsic larynx).',
    'Pouches: **1** → middle ear and auditory tube; **2** → palatine tonsil; **3** → **inferior parathyroid + thymus**; **4** → **superior parathyroid + ultimopharyngeal body (C cells)**. The 3rd-pouch parathyroid ends **lower** because the descending thymus drags it. **Cleft 1** → external acoustic meatus; **membrane 1** → tympanic membrane; clefts 2–4 → **cervical sinus**, whose remnant = **branchial cleft cyst** (anterior border of SCM).',
    'Tongue: **anterior 2/3** from arch 1 **lateral lingual swellings** (V3 general sensation; **chorda tympani/VII taste**); **posterior 1/3** from the arch 3 **hypopharyngeal eminence** (**IX**); extreme back/epiglottis from arch 4 (**X**). Muscles from **occipital myotomes** (**XII**), except **palatoglossus (X)**.',
    'Thyroid: the first endocrine gland (week 4), from **endoderm at the foramen cecum**; descends **in front of the hyoid** via the **thyroglossal duct**. Remnant = **midline thyroglossal cyst that moves with swallowing/tongue protrusion**; **lingual thyroid** is the commonest ectopic site. Neural crest failure: **Treacher Collins, Pierre Robin, DiGeorge (22q11)**.',
  ],
  sections: [
    {
      id: 'apparatus',
      title: 'The pharyngeal apparatus',
      nodes: [
        {
          type: 'p',
          text: 'In week 4, mesoderm (paraxial and lateral plate) condenses in the side walls of the primitive pharynx into a series of **horseshoe-shaped arches** that grow ventrally and fuse in the midline. **Neural crest cells from the hindbrain** pour in and build their skeletal parts. Each arch keeps **its own nerve for life**: if you know which nerve supplies an adult muscle, you know its arch of origin.',
        },
        { type: 'slide', n: 3, caption: 'Pharyngeal arches of a 4-week embryo.', identify: ['Arches 1–4 visible externally', 'Pharyngeal clefts', 'Pouches inside', 'Stomodeum'] },
        {
          type: 'table',
          title: 'Four components',
          head: ['Component', 'Germ layer', 'Where'],
          rows: [
            ['**Arch**', 'Mesoderm core + neural crest; ectoderm outside, endoderm inside', 'Bars of tissue (numbered 1, 2, 3, 4, 6; 5 is rudimentary)'],
            ['**Cleft (groove)**', '**Ectoderm**', 'Outside, between arches: 4 visible'],
            ['**Pouch**', '**Endoderm**', 'Inside, between arches, opposite the clefts'],
            ['**Membrane**', 'Ectoderm + mesenchyme + endoderm', 'Where cleft and pouch meet'],
          ],
          caption: 'By the end of week 4, four pairs of arches are visible externally; the 5th and 6th are not.',
        },
        { type: 'slide', n: 5, caption: 'Arch cross-section: cartilage, muscle, nerve and artery of each arch.', identify: ['Arch cartilage', 'Arch nerve', 'Arch artery', 'Pouch (endoderm)', 'Cleft (ectoderm)'] },
        {
          type: 'callout',
          variant: 'mechanism',
          items: [
            'Neural crest builds both the **face** and the **cardiac outflow tract** (conotruncal cushions). That is why craniofacial anomalies and **great-vessel/outflow heart defects travel together** (DiGeorge, CHARGE, fetal alcohol, isotretinoin).',
          ],
        },
      ],
    },
    {
      id: 'arches',
      title: 'Derivatives of each arch',
      nodes: [
        {
          type: 'table',
          title: 'Pharyngeal arch derivatives',
          head: ['Arch', 'Nerve', 'Muscles', 'Skeleton / ligaments', 'Artery'],
          rows: [
            ['**1 (mandibular)**', '**CN V3** (V2 for the maxillary part)', '**Mastication** (temporalis, masseter, medial and lateral pterygoids), **mylohyoid**, **anterior belly of digastric**, **tensor tympani**, **tensor veli palatini**', '**Meckel cartilage**: **malleus, incus**, **sphenomandibular ligament**, lingula; mandible forms in membrane **lateral** to it', '**Maxillary artery** (part)'],
            ['**2 (hyoid)**', '**CN VII**', '**Facial expression** (incl. buccinator, platysma), **stapedius**, **stylohyoid**, **posterior belly of digastric**', '**Reichert cartilage**: **stapes**, **styloid process**, **stylohyoid ligament**, **lesser horn and upper body of hyoid**', 'Stapedial/hyoid artery (regresses)'],
            ['**3**', '**CN IX**', '**Stylopharyngeus** only', '**Greater horn and lower body of hyoid**', '**Common carotid, proximal internal carotid**'],
            ['**4**', '**CN X: superior laryngeal**', '**Pharyngeal constrictors**, **cricothyroid**, **levator veli palatini**', '**Laryngeal cartilages** (4 + 6 fuse): **thyroid**, cricoid, arytenoid, corniculate, cuneiform', 'Left: **arch of aorta**; right: proximal **right subclavian**'],
            ['**6**', '**CN X: recurrent laryngeal**', '**Intrinsic laryngeal muscles** (all except cricothyroid)', '(with 4) laryngeal cartilages', '**Pulmonary arteries**; left: **ductus arteriosus**'],
          ],
          caption: 'Arteries for arches 2–6 (and V2) are board-standard detail beyond the slides.',
        },
        { type: 'slide', n: 9, caption: 'Arch 1 and arch 2 cartilage and muscle derivatives.', identify: ['Meckel cartilage → malleus, incus', 'Reichert cartilage → stapes, styloid, stylohyoid ligament, lesser horn of hyoid', 'Facial muscles (CN VII)'] },
        {
          type: 'callout',
          variant: 'mnemonic',
          items: [
            'Arch 1 muscles: "**M**s and **T**s": **M**astication, **M**ylohyoid, anterior belly of digastric (**M**andibular), **T**ensor **T**ympani, **T**ensor veli palatini.',
            'Arch 2: "**S**s": **S**tapedius, **S**tylohyoid, **S**tapes, **S**tyloid, **S**miling (facial expression).',
            'Arch 3 has **one** muscle: **stylopharyngeus** (IX). Arch 4 = swallowing (constrictors, levator palati) + **cricothyroid**; arch 6 = speaking (all other intrinsic laryngeal muscles).',
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'Why the **left recurrent laryngeal nerve** hooks under the **arch of the aorta** (ligamentum arteriosum) but the **right** hooks under the **subclavian**: each RLN loops under its **6th arch artery**. On the right the distal 6th and 5th arch arteries regress, so the nerve slides up to the 4th arch artery (subclavian).',
            'Aortic arch aneurysm, left atrial enlargement or a lung tumor at the left hilum → **hoarseness** (left RLN).',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'pouches',
      title: 'Pharyngeal pouches, clefts and membranes',
      nodes: [
        { type: 'svg', title: 'Pouch derivatives', svg: pouchSvg },
        {
          type: 'table',
          title: 'Pouch derivatives',
          head: ['Pouch', 'Derivatives'],
          rows: [
            ['**1**', 'Elongates into the **tubotympanic recess**: its distal end meets cleft 1 to help form the **tympanic membrane**; its cavity → **middle ear (tympanic) cavity** and **mastoid antrum**; its stalk → **pharyngotympanic (auditory) tube**'],
            ['**2**', 'Epithelium buds into **tonsillar crypts**; at ~**20 weeks** the mesenchyme becomes lymphoid → **palatine tonsil**; part of the cavity remains as the **tonsillar fossa**'],
            ['**3**', 'Solid **dorsal** part → **inferior parathyroid** (week 5); hollow **ventral** part → **thymus**. Both lose contact with the pharynx; the thymus migrates **caudally and medially** behind the sternum, **dragging the inferior parathyroid**, which then settles on the dorsal thyroid'],
            ['**4**', '**Dorsal** → **superior parathyroid** (dorsal thyroid); **ventral** → **ultimopharyngeal body**, which fuses with the thyroid and is colonized by **neural crest** cells that become **parafollicular (C) cells** (calcitonin)'],
          ],
        },
        { type: 'slide', n: 22, caption: 'Pouch derivatives and their migration.', identify: ['Tubotympanic recess', 'Palatine tonsil', 'Thymus', 'Inferior parathyroid (3rd pouch)', 'Superior parathyroid (4th pouch)', 'Ultimopharyngeal body'] },
        {
          type: 'callout',
          variant: 'mnemonic',
          items: [
            '"**Ear, Tonsils, Bottom-to-top**": pouch 1 = ear, 2 = tonsil, 3 = bottom (inferior) parathyroid + thymus, 4 = top (superior) parathyroid. Pouch **3 ends up lower** than pouch 4: a crossover worth remembering.',
          ],
          beyondLecture: true,
        },
        {
          type: 'list',
          title: 'Ectopic and accessory glands',
          items: [
            '**Accessory thymic tissue** may persist in the neck, often next to an **inferior parathyroid**.',
            '**Ectopic parathyroids** can lie anywhere near or in the thyroid or thymus. The **superior glands are more constant**; the **inferior** glands wander: near the **carotid bifurcation** or down in the **thorax** (with the thymus).',
            '**Supernumerary** parathyroids = split primordia; a **missing** gland = a primordium that failed to differentiate.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'A **parathyroid adenoma** not found in the neck at surgery is most often an **inferior** gland in the **anterior mediastinum/thymus**. Localize it with a **sestamibi scan**.',
          ],
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Clefts and membranes',
          head: ['Structure', 'Fate'],
          rows: [
            ['**Cleft 1**', '**External acoustic meatus** (the only cleft with an adult derivative)'],
            ['**Clefts 2–4**', 'Arch 2 mesenchyme overgrows them and merges with the **epicardial ridge**; they become a slit, the **cervical sinus**, which normally **obliterates**'],
            ['**Membrane 1**', 'With intervening mesenchyme → **tympanic membrane** (the only membrane with an adult derivative)'],
          ],
        },
        { type: 'slide', n: 25, caption: 'Overgrowth of arch 2 and formation of the cervical sinus.', identify: ['Arch 2 overgrowing clefts 2–4', 'Cervical sinus', 'Epicardial ridge', 'External acoustic meatus (cleft 1)'] },
        {
          type: 'table',
          title: 'Branchial (lateral cervical) anomalies',
          head: ['Anomaly', 'Origin', 'Presentation'],
          rows: [
            ['**Branchial cleft cyst**', 'Persistent part of the **cervical sinus** (most often **2nd cleft**)', 'Painless, slowly enlarging lump along the **anterior border of SCM**, just **below the angle of the mandible**; appears in **late childhood or early adulthood**. The **most common** pharyngeal apparatus anomaly'],
            ['**External branchial sinus**', 'Failure of the 2nd cleft and cervical sinus to obliterate', 'Opening on the **anterior border of SCM, lower third of the neck**'],
            ['**Internal branchial sinus** (rare)', 'Persistent proximal **2nd pouch**', 'Opens into the **tonsillar sinus** / near the palatopharyngeal arch'],
            ['**Branchial fistula**', 'Persistent **2nd cleft + 2nd pouch**', 'Tract from the **tonsillar sinus** to the side of the neck'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'Neck lumps by location:',
            '**Lateral**, anterior to SCM = **branchial cleft cyst**.',
            '**Midline**, moves with swallowing and tongue protrusion = **thyroglossal duct cyst**.',
            '**Posterior triangle**, soft and transilluminating in an infant = **cystic hygroma** (Turner syndrome).',
            '**Midline**, does not move with the tongue = **dermoid**.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'syndromes',
      title: 'Neural crest and pouch syndromes',
      nodes: [
        {
          type: 'table',
          title: 'First-arch syndromes and DiGeorge',
          head: ['Condition', 'Cause', 'Features'],
          rows: [
            ['**Treacher Collins** (mandibulofacial dysostosis)', '**Autosomal dominant**; too few **neural crest cells reach arch 1** in week 4', 'Hypoplastic **maxilla, mandible, zygomatic arches**; **down-slanting palpebral fissures**; **lower-eyelid defects (colobomas)**; deformed external ears; ± middle and inner ear defects (**conductive hearing loss**)'],
            ['**Pierre Robin sequence**', 'Genetic/environmental; a **sequence**', '**Micrognathia → glossoptosis** (airway obstruction) **→ cleft palate**; eye and ear defects; "bird facies"'],
            ['**DiGeorge (22q11.2 deletion)**', 'Disturbed **cervical neural crest** migration → **3rd and 4th pouches** fail', '**Absent thymus** (T-cell deficiency → infections) + **absent parathyroids** (**hypocalcemia, tetany, seizures**) + **conotruncal heart defects** (truncus arteriosus, tetralogy, interrupted aortic arch) + cleft palate, **low-set notched ears**, micrognathia; developmental and behavioral problems'],
          ],
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          items: [
            'DiGeorge = **CATCH-22**: **C**ardiac defects, **A**bnormal facies, **T**hymic aplasia (no thymic shadow on CXR), **C**left palate, **H**ypocalcemia, chromosome **22**q11.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'tongue',
      title: 'Development of the tongue',
      nodes: [
        { type: 'svg', title: 'Tongue swellings and nerves', svg: tongueSvg },
        {
          type: 'list',
          title: 'How the tongue is assembled',
          items: [
            '**End of week 4**: a median **tuberculum impar** appears in the pharyngeal floor **rostral to the foramen cecum**, flanked by two **lateral lingual swellings**, all from **arch 1** mesenchyme.',
            'The lateral lingual swellings grow fast, **merge** and **overgrow** the tuberculum impar → **anterior 2/3** of the tongue. Their fusion line = the **median groove** (and internal **lingual septum**).',
            'Caudal to the foramen cecum, the **copula** (arch 2) forms and is then **overgrown** by the **hypopharyngeal eminence** (arches 3 and 4) → **posterior 1/3**.',
            'A third midline swelling from the back of **arch 4** → **epiglottis** and the adjacent tongue.',
            'The anterior and posterior parts meet at the V-shaped **sulcus terminalis**, with the **foramen cecum** at its apex.',
            'Cell degeneration frees the tongue from the floor of the mouth, leaving only the **frenulum**.',
          ],
        },
        { type: 'slide', n: 41, caption: 'Tongue development: lingual swellings, copula and hypopharyngeal eminence.', identify: ['Lateral lingual swellings', 'Tuberculum impar', 'Foramen cecum', 'Copula', 'Hypopharyngeal eminence', 'Epiglottal swelling'] },
        {
          type: 'table',
          title: 'Tongue innervation follows the arches',
          head: ['Region', 'General sensation', 'Taste', 'Arch'],
          rows: [
            ['**Anterior 2/3**', '**Lingual nerve (V3)**', '**Chorda tympani (VII)**, except vallate papillae', '1 (mucosa); 2 (taste fibers)'],
            ['**Vallate papillae**', '—', '**CN IX**', '3'],
            ['**Posterior 1/3**', '**CN IX**', '**CN IX**', '3'],
            ['**Extreme back / epiglottis**', '**Superior laryngeal (X)**', '**X**', '4'],
            ['**Muscles**', 'Myoblasts from **occipital myotomes** carrying **CN XII**; **palatoglossus** = **X** (pharyngeal plexus)', '—', 'Somites'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**Hypoglossal lesion**: the tongue **deviates toward the side of the lesion** on protrusion (the intact genioglossus pushes it over).',
            'Loss of **taste in the anterior 2/3** with facial paralysis puts a **CN VII** lesion **proximal to the chorda tympani** (e.g., in the facial canal).',
          ],
          beyondLecture: true,
        },
        {
          type: 'list',
          title: 'Tongue anomalies',
          items: [
            '**Ankyloglossia (tongue-tie)**: a short frenulum extending to the tip anchors the tongue to the floor of the mouth (feeding and speech problems; treated with frenotomy).',
            '**Bifid tongue (glossoschisis)**: incomplete fusion of the **lateral lingual swellings** → deep midline groove.',
          ],
        },
      ],
    },
    {
      id: 'thyroid',
      title: 'Thyroid and salivary glands',
      nodes: [
        {
          type: 'list',
          title: 'Thyroid development',
          items: [
            'The **first endocrine gland** to develop (**early week 4**): a median **endodermal** thickening in the pharyngeal floor **between the tuberculum impar and the copula**, at the future **foramen cecum**.',
            'It forms a **bilobed diverticulum** that descends **ventral to the developing hyoid and laryngeal cartilages**, reaching its place **in front of the trachea by week 7**.',
            'It stays connected to the tongue by the **thyroglossal duct**, which then disappears; its upper opening persists as the **foramen cecum**.',
            'The hollow primordium becomes solid and divides into **right and left lobes** joined by the **isthmus**. It **begins functioning by the end of month 3**.',
            '**C cells** come from **neural crest** via the ultimopharyngeal body (pouch 4); **follicular cells** come from the foramen cecum **endoderm**.',
          ],
        },
        { type: 'slide', n: 49, caption: 'Descent of the thyroid and the thyroglossal duct.', identify: ['Foramen cecum', 'Thyroglossal duct path', 'Hyoid bone', 'Final thyroid position', 'Pyramidal lobe'] },
        {
          type: 'table',
          title: 'Thyroid anomalies',
          head: ['Anomaly', 'Features', 'Why it matters'],
          rows: [
            ['**Thyroglossal duct cyst**', 'Anywhere along the duct, **midline or near-midline**, usually **near the body of the hyoid**; painless, enlarging; **moves up when the patient swallows or sticks out the tongue**; red and tender if infected', 'An infected cyst can rupture into a **thyroglossal sinus** in the midline'],
            ['**Ectopic thyroid**', 'Along the duct\'s path; **lingual thyroid** (base of tongue) is **most common**; found in **up to 10% of autopsies**', 'It may be the **only functioning thyroid tissue**: confirm a normal gland (ultrasound/scintigraphy) before excising a "cyst" or lingual mass, or the patient is left **hypothyroid**'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'Thyroglossal cysts are removed by the **Sistrunk procedure**: cyst + tract + **middle part of the hyoid body**, because the duct passes through or close to it. Simple excision recurs.',
            'A **pyramidal lobe** (rising from the isthmus) is a normal remnant of the lower duct.',
          ],
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Salivary glands',
          head: ['Gland', 'When', 'Origin'],
          rows: [
            ['**Parotid**', '**Week 6**', '**Ectoderm**: buds from the oral lining near the angles of the stomodeum; jaw growth elongates its duct'],
            ['**Submandibular**', '**Week 6**', '**Endoderm**: buds in the floor of the stomodeum; a groove beside the tongue closes into the **submandibular duct**'],
            ['**Sublingual**', '**Week 8**', '**Endoderm**: multiple buds → **10–12 ducts** opening separately into the floor of the mouth'],
          ],
          caption: 'All secretory parenchyma comes from oral epithelium; the connective tissue comes from neural crest.',
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'The malleus, incus and sphenomandibular ligament derive from:',
      choices: [
        { text: 'Reichert cartilage', why: 'Arch 2: stapes, styloid.' },
        { text: 'Meckel cartilage', why: 'Correct.' },
        { text: 'Third arch cartilage', why: 'Hyoid.' },
        { text: 'Fourth arch cartilage', why: 'Larynx.' },
        { text: 'Otic capsule', why: 'Petrous temporal.' },
      ],
      answer: 1,
      explanation: '**Meckel (arch 1)**: malleus, incus, sphenomandibular ligament, lingula.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which muscle develops from the first pharyngeal arch?',
      choices: [
        { text: 'Stapedius', why: 'Arch 2.' },
        { text: 'Tensor veli palatini', why: 'Correct.' },
        { text: 'Levator veli palatini', why: 'Arch 4.' },
        { text: 'Stylopharyngeus', why: 'Arch 3.' },
        { text: 'Posterior belly of digastric', why: 'Arch 2.' },
      ],
      answer: 1,
      explanation: 'Arch 1 (V3): mastication, mylohyoid, anterior digastric, **tensor tympani, tensor veli palatini**.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'The only muscle derived from the third pharyngeal arch is the:',
      choices: [
        { text: 'Cricothyroid', why: 'Arch 4.' },
        { text: 'Stylopharyngeus', why: 'Correct.' },
        { text: 'Stylohyoid', why: 'Arch 2.' },
        { text: 'Superior constrictor', why: 'Arch 4.' },
        { text: 'Palatoglossus', why: 'Arch 4 (X).' },
      ],
      answer: 1,
      explanation: '**Stylopharyngeus** (CN IX).',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'The cricothyroid muscle is innervated by the nerve of which arch?',
      choices: [
        { text: 'Arch 2 (VII)', why: 'No.' },
        { text: 'Arch 3 (IX)', why: 'No.' },
        { text: 'Arch 4 (superior laryngeal nerve)', why: 'Correct.' },
        { text: 'Arch 6 (recurrent laryngeal nerve)', why: 'All other intrinsic laryngeal muscles.' },
        { text: 'Arch 1 (V3)', why: 'No.' },
      ],
      answer: 2,
      explanation: '**Arch 4 → superior laryngeal (external branch)**: cricothyroid.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'The tympanic cavity and auditory tube develop from:',
      choices: [
        { text: 'First pharyngeal cleft', why: 'External acoustic meatus.' },
        { text: 'First pharyngeal pouch', why: 'Correct.' },
        { text: 'Second pharyngeal pouch', why: 'Tonsil.' },
        { text: 'First pharyngeal membrane', why: 'Tympanic membrane.' },
        { text: 'Otic capsule', why: 'Bone around the inner ear.' },
      ],
      answer: 1,
      explanation: 'Pouch 1 → **tubotympanic recess**: middle ear, mastoid antrum, auditory tube.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The inferior parathyroid glands develop from the same pouch as the:',
      choices: [
        { text: 'Palatine tonsil', why: 'Pouch 2.' },
        { text: 'Thymus', why: 'Correct: pouch 3.' },
        { text: 'Superior parathyroids', why: 'Pouch 4.' },
        { text: 'Middle ear', why: 'Pouch 1.' },
        { text: 'Thyroid follicular cells', why: 'Foramen cecum.' },
      ],
      answer: 1,
      explanation: 'Pouch 3: dorsal → inferior parathyroid; ventral → thymus.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Why do the parathyroids from the third pouch end up inferior to those from the fourth?',
      choices: [
        { text: 'They form later', why: 'Not the reason.' },
        { text: 'The descending thymus drags them caudally', why: 'Correct.' },
        { text: 'The fourth pouch rises', why: 'No.' },
        { text: 'The thyroid pushes them down', why: 'No.' },
        { text: 'They are pulled by the recurrent laryngeal nerve', why: 'No.' },
      ],
      answer: 1,
      explanation: 'The 3rd-pouch parathyroid travels with the **thymus** before separating, so it ends **lower**.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Parafollicular (C) cells of the thyroid arise from:',
      choices: [
        { text: 'Foramen cecum endoderm', why: 'Follicular cells.' },
        { text: 'Ultimopharyngeal body of pouch 4, colonized by neural crest', why: 'Correct.' },
        { text: 'Third pouch', why: 'Thymus/inferior parathyroid.' },
        { text: 'First cleft', why: 'EAM.' },
        { text: 'Mesoderm of arch 4', why: 'Laryngeal muscles.' },
      ],
      answer: 1,
      explanation: '4th pouch ultimopharyngeal body; C cells are **neural crest**.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'The external acoustic meatus develops from the:',
      choices: [
        { text: 'First pharyngeal pouch', why: 'Middle ear.' },
        { text: 'First pharyngeal cleft', why: 'Correct.' },
        { text: 'Second pharyngeal cleft', why: 'Cervical sinus.' },
        { text: 'First pharyngeal membrane', why: 'Tympanic membrane.' },
        { text: 'Otic vesicle', why: 'Inner ear.' },
      ],
      answer: 1,
      explanation: '**Cleft 1** → EAM; **membrane 1** → tympanic membrane.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'General sensation of the anterior two-thirds of the tongue is carried by:',
      choices: [
        { text: 'Chorda tympani (VII)', why: 'Taste.' },
        { text: 'Lingual nerve (V3)', why: 'Correct.' },
        { text: 'Glossopharyngeal nerve', why: 'Posterior 1/3.' },
        { text: 'Hypoglossal nerve', why: 'Motor.' },
        { text: 'Superior laryngeal nerve', why: 'Epiglottic region.' },
      ],
      answer: 1,
      explanation: 'Anterior 2/3 mucosa = **arch 1 → V3 (lingual)**; taste = chorda tympani.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which tongue muscle is NOT supplied by the hypoglossal nerve?',
      choices: [
        { text: 'Genioglossus', why: 'XII.' },
        { text: 'Hyoglossus', why: 'XII.' },
        { text: 'Styloglossus', why: 'XII.' },
        { text: 'Palatoglossus', why: 'Correct: vagus via pharyngeal plexus.' },
        { text: 'Intrinsic longitudinal muscle', why: 'XII.' },
      ],
      answer: 3,
      explanation: '**Palatoglossus** = CN X; all other tongue muscles = XII (occipital myotomes).',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'The thyroid gland begins as an endodermal thickening located between the:',
      choices: [
        { text: 'Tuberculum impar and copula (future foramen cecum)', why: 'Correct.' },
        { text: 'First and second pouches', why: 'No.' },
        { text: 'Fourth pouch and cleft', why: 'Ultimopharyngeal body.' },
        { text: 'Mandibular prominences', why: 'Face.' },
        { text: 'Arytenoid swellings', why: 'Larynx.' },
      ],
      answer: 0,
      explanation: 'Thyroid primordium at the **foramen cecum**, between tuberculum impar and copula.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 2-week-old boy has seizures, recurrent thrush and pneumonia, a cleft palate, low-set notched ears and micrognathia. Calcium is 6.4 mg/dL, T cells are markedly low, echo shows truncus arteriosus, and chest x-ray has no thymic shadow. Which structures failed to develop?',
      choices: [
        { text: 'First and second pharyngeal arches', why: 'Treacher Collins–type.' },
        { text: 'Third and fourth pharyngeal pouches (with neural crest)', why: 'Correct: DiGeorge.' },
        { text: 'Second and third clefts', why: 'Branchial cysts.' },
        { text: 'Fourth and sixth arches', why: 'Laryngeal.' },
        { text: 'Thyroid diverticulum', why: 'Hypothyroidism.' },
      ],
      answer: 1,
      explanation: '**22q11.2**: pouches 3/4 → no thymus (T cells), no parathyroids (hypocalcemia); neural crest → truncus, facial defects.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 19-year-old has a painless, slowly growing, fluctuant 3-cm mass along the anterior border of the left sternocleidomastoid, just below the angle of the mandible. It does not move with swallowing. Which structure is its most likely origin?',
      choices: [
        { text: 'Thyroglossal duct', why: 'Midline; moves with swallowing.' },
        { text: 'Remnant of the second pharyngeal cleft / cervical sinus', why: 'Correct: branchial cleft cyst.' },
        { text: 'Third pharyngeal pouch (thymus)', why: 'Thymic cyst is rare.' },
        { text: 'Lymphatic sac (cystic hygroma)', why: 'Posterior triangle, infancy.' },
        { text: 'First pharyngeal membrane', why: 'Eardrum.' },
      ],
      answer: 1,
      explanation: '**Branchial cleft cyst**: anterior border of SCM, below the mandibular angle, presenting in late childhood/early adulthood.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 6-year-old has a 2-cm midline neck mass just below the hyoid that rises when she swallows and when she sticks out her tongue. Before excision, ultrasound of the neck should first confirm:',
      choices: [
        { text: 'That the mass is solid', why: 'Cysts are fluid-filled; the key issue is elsewhere.' },
        { text: 'That a normal thyroid gland is present in its usual location', why: 'Correct.' },
        { text: 'That both parathyroids are visible', why: 'Not the main concern.' },
        { text: 'That the carotid bifurcation is normal', why: 'Lateral lesions.' },
        { text: 'That the thymus is present', why: 'No.' },
      ],
      answer: 1,
      explanation: 'A **thyroglossal duct cyst** must be distinguished from **ectopic thyroid**, which may be the only thyroid tissue. Removing it would cause hypothyroidism.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 10-year-old has a smooth reddish mass at the base of the tongue causing dysphagia. Technetium scan shows uptake only in the tongue base and none in the neck. What is this, and where did it stop?',
      choices: [
        { text: 'Thyroglossal cyst; at the hyoid', why: 'Cyst is in the neck; this is functioning tissue.' },
        { text: 'Lingual thyroid; it failed to descend from the foramen cecum', why: 'Correct.' },
        { text: 'Lingual tonsil hypertrophy', why: 'No iodine uptake.' },
        { text: 'Ectopic parathyroid', why: 'Not technetium-avid in this way.' },
        { text: 'Hemangioma', why: 'No uptake.' },
      ],
      answer: 1,
      explanation: '**Lingual thyroid** (most common ectopic site): the gland never left the **foramen cecum**. It is often the only thyroid tissue.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A newborn has hypoplastic cheekbones and mandible, down-slanting palpebral fissures, notches in the lower eyelids, and small malformed ears with conductive hearing loss. His father has similar features. What is the mechanism?',
      choices: [
        { text: 'Failure of 3rd and 4th pouch development', why: 'DiGeorge.' },
        { text: 'Insufficient neural crest migration into the first pharyngeal arch (autosomal dominant)', why: 'Correct: Treacher Collins.' },
        { text: 'Micrognathia causing glossoptosis', why: 'Pierre Robin (no lid colobomas).' },
        { text: 'Persistent cervical sinus', why: 'Neck cyst.' },
        { text: 'Failure of medial nasal prominences to merge', why: 'Median cleft.' },
      ],
      answer: 1,
      explanation: '**Treacher Collins**: arch 1 neural crest deficiency; zygoma, mandible, ossicles (conductive loss), lower-lid colobomas; AD inheritance.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'After a total thyroidectomy, a patient has a weak, breathy voice. Laryngoscopy shows the left vocal fold fixed in the paramedian position. Which nerve was injured, and which arch muscles does it supply?',
      choices: [
        { text: 'External branch of the superior laryngeal nerve; arch 4 cricothyroid', why: 'Would lower pitch, not fix the fold.' },
        { text: 'Recurrent laryngeal nerve; arch 6 intrinsic laryngeal muscles', why: 'Correct.' },
        { text: 'Glossopharyngeal; arch 3 stylopharyngeus', why: 'No.' },
        { text: 'Hypoglossal; occipital myotome muscles', why: 'Tongue.' },
        { text: 'Facial; arch 2 muscles', why: 'No.' },
      ],
      answer: 1,
      explanation: 'The **RLN** (arch 6) supplies all intrinsic laryngeal muscles except cricothyroid → fixed fold, hoarse breathy voice.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 54-year-old with primary hyperparathyroidism has a failed neck exploration: only three normal glands were found. Where is the missing adenoma most likely, and why?',
      choices: [
        { text: 'Behind the upper pole of the thyroid, because superior glands wander most', why: 'Superior glands are the most constant.' },
        { text: 'In the anterior mediastinum within the thymus, because inferior glands descend with the thymus (pouch 3)', why: 'Correct.' },
        { text: 'In the tongue base, with the lingual thyroid', why: 'That is thyroid ectopia.' },
        { text: 'Inside the middle ear', why: 'No.' },
        { text: 'In the posterior mediastinum along the esophagus, because superior glands descend', why: 'Less common.' },
      ],
      answer: 1,
      explanation: 'Inferior parathyroids (pouch 3) travel with the **thymus** and may end up in the **mediastinum**.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A patient with a lesion of the right glossopharyngeal nerve would most likely have which combination?',
      choices: [
        { text: 'Loss of taste on the right anterior 2/3 and deviation of the tongue', why: 'VII and XII.' },
        { text: 'Loss of taste and touch on the right posterior 1/3, reduced gag afferent on the right', why: 'Correct.' },
        { text: 'Inability to chew on the right', why: 'V3.' },
        { text: 'Paralysis of the right cricothyroid', why: 'X.' },
        { text: 'Paralysis of all tongue muscles on the right', why: 'XII.' },
      ],
      answer: 1,
      explanation: 'Posterior 1/3 = arch 3 hypopharyngeal eminence → **CN IX** (taste + general sensation); IX is the gag **afferent**; its only muscle is stylopharyngeus.',
      omm: false,
    },
  ],
}
