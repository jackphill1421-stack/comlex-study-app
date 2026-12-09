// Source: ANATOMY/OMS MSK An Overview on the Anatomy of the Skull, Cervical Vertebrae and Cranial nerves (With Voiceover).pptx — Dr. A. Imam, MD, PhD, with slides from Dr. Hafeez and Dr. Hisley (68 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const fontSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Superior view of a newborn skull showing the sutures and the anterior and posterior fontanelles">
<style>
.fo-t{fill:var(--ink);font-size:13px;font-weight:700}
.fo-s{fill:var(--muted);font-size:11px}
.fo-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.fo-bone{fill:var(--fill1);stroke:var(--line);stroke-width:1.5}
.fo-sut{fill:none;stroke:var(--c1);stroke-width:2.5;stroke-dasharray:6 4}
</style>
<text class="fo-t" x="340" y="18" text-anchor="middle">Newborn calvaria from above (face at top)</text>
<ellipse cx="210" cy="175" rx="130" ry="150" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/>
<path class="fo-bone" d="M110,90 Q210,20 310,90 L250,108 L210,128 L170,108 Z"/>
<text class="fo-b" x="210" y="72" text-anchor="middle">FRONTAL</text>
<path class="fo-sut" d="M210,28 L210,104"/>
<text class="fo-s" x="216" y="44">metopic</text>
<path class="fo-sut" d="M96,118 Q150,112 176,112"/>
<path class="fo-sut" d="M244,112 Q270,112 324,118"/>
<text class="fo-s" x="84" y="108" text-anchor="end">coronal</text>
<polygon points="210,104 246,128 210,152 174,128" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2"/>
<text class="fo-b" x="210" y="132" text-anchor="middle" fill="var(--c3)">A</text>
<path class="fo-sut" d="M210,152 L210,262"/>
<text class="fo-s" x="216" y="214">sagittal</text>
<text class="fo-b" x="140" y="196" text-anchor="middle">PARIETAL</text>
<text class="fo-b" x="280" y="196" text-anchor="middle">PARIETAL</text>
<polygon points="210,262 232,284 188,284" fill="var(--fill4)" stroke="var(--c6)" stroke-width="2"/>
<text class="fo-b" x="210" y="280" text-anchor="middle" fill="var(--c6)">P</text>
<path class="fo-sut" d="M188,284 Q140,276 104,250"/>
<path class="fo-sut" d="M232,284 Q280,276 316,250"/>
<text class="fo-s" x="96" y="268" text-anchor="end">lambdoid</text>
<text class="fo-b" x="210" y="312" text-anchor="middle">OCCIPITAL</text>
<rect x="380" y="40" width="280" height="110" rx="10" fill="var(--fill3)" stroke="var(--c3)" stroke-width="1.5"/>
<text class="fo-b" x="394" y="62" fill="var(--c3)">A = ANTERIOR fontanelle (bregma)</text>
<text class="fo-s" x="394" y="82">Diamond; coronal meets sagittal</text>
<text class="fo-s" x="394" y="100">Largest; LAST to close (~18 months)</text>
<text class="fo-s" x="394" y="118">Bulging = ↑ intracranial pressure</text>
<text class="fo-s" x="394" y="136">Sunken = dehydration</text>
<rect x="380" y="164" width="280" height="76" rx="10" fill="var(--fill4)" stroke="var(--c6)" stroke-width="1.5"/>
<text class="fo-b" x="394" y="186" fill="var(--c6)">P = POSTERIOR fontanelle (lambda)</text>
<text class="fo-s" x="394" y="206">Triangle; sagittal meets lambdoid</text>
<text class="fo-s" x="394" y="224">Small; closes in the first months</text>
<text class="fo-s" x="380" y="266">Not shown (on the sides): paired sphenoidal</text>
<text class="fo-s" x="380" y="282">(anterolateral) and mastoid (posterolateral)</text>
<text class="fo-s" x="380" y="298">fontanelles: 6 fontanelles total at birth.</text>
</svg>`

const baseSvg = `
<svg viewBox="0 0 680 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cranial nerve and vessel exits through the anterior, middle and posterior cranial fossae">
<style>
.cb-t{fill:var(--ink);font-size:13px;font-weight:700}
.cb-s{fill:var(--muted);font-size:11px}
.cb-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.cb-h{font-size:12px;font-weight:700}
</style>
<text class="cb-t" x="340" y="18" text-anchor="middle">Internal skull base: what leaves through which hole</text>
<rect x="14" y="32" width="200" height="316" rx="12" fill="var(--fill2)" stroke="var(--c1)" stroke-width="1.5"/>
<text class="cb-h" x="114" y="54" text-anchor="middle" fill="var(--c1)">ANTERIOR fossa</text>
<text class="cb-s" x="114" y="70" text-anchor="middle">frontal lobes</text>
<text class="cb-b" x="26" y="100">Cribriform plate</text>
<text class="cb-s" x="26" y="116">CN I (olfactory filaments)</text>
<text class="cb-s" x="26" y="132">+ anterior ethmoidal n./a.</text>
<text class="cb-b" x="26" y="162">Crista galli</text>
<text class="cb-s" x="26" y="178">anchors the falx cerebri</text>
<text class="cb-s" x="26" y="220">Floor: orbital plates of</text>
<text class="cb-s" x="26" y="236">frontal, cribriform plate,</text>
<text class="cb-s" x="26" y="252">lesser wings of sphenoid</text>
<text class="cb-s" x="26" y="290">Fracture here → CSF</text>
<text class="cb-s" x="26" y="306">rhinorrhea, anosmia,</text>
<text class="cb-s" x="26" y="322">"raccoon eyes"</text>
<rect x="240" y="32" width="200" height="316" rx="12" fill="var(--fill3)" stroke="var(--c3)" stroke-width="1.5"/>
<text class="cb-h" x="340" y="54" text-anchor="middle" fill="var(--c3)">MIDDLE fossa</text>
<text class="cb-s" x="340" y="70" text-anchor="middle">temporal lobes, pituitary</text>
<text class="cb-b" x="252" y="96">Optic canal</text>
<text class="cb-s" x="252" y="110">CN II + ophthalmic artery</text>
<text class="cb-b" x="252" y="134">Superior orbital fissure</text>
<text class="cb-s" x="252" y="148">CN III, IV, V1, VI</text>
<text class="cb-s" x="252" y="162">(+ superior ophthalmic v.)</text>
<text class="cb-b" x="252" y="186">Foramen rotundum</text>
<text class="cb-s" x="252" y="200">V2 (maxillary)</text>
<text class="cb-b" x="252" y="224">Foramen ovale</text>
<text class="cb-s" x="252" y="238">V3 (mandibular)</text>
<text class="cb-b" x="252" y="262">Foramen spinosum</text>
<text class="cb-s" x="252" y="276">middle meningeal artery</text>
<text class="cb-b" x="252" y="300">Carotid canal / lacerum</text>
<text class="cb-s" x="252" y="314">ICA; lacerum is cartilage-</text>
<text class="cb-s" x="252" y="328">filled (nothing exits)</text>
<rect x="466" y="32" width="200" height="316" rx="12" fill="var(--fill4)" stroke="var(--c6)" stroke-width="1.5"/>
<text class="cb-h" x="566" y="54" text-anchor="middle" fill="var(--c6)">POSTERIOR fossa</text>
<text class="cb-s" x="566" y="70" text-anchor="middle">cerebellum, brainstem</text>
<text class="cb-b" x="478" y="100">Internal acoustic meatus</text>
<text class="cb-s" x="478" y="116">CN VII + CN VIII</text>
<text class="cb-s" x="478" y="132">(+ labyrinthine artery)</text>
<text class="cb-b" x="478" y="162">Jugular foramen</text>
<text class="cb-s" x="478" y="178">CN IX, X, XI + IJV</text>
<text class="cb-b" x="478" y="208">Hypoglossal canal</text>
<text class="cb-s" x="478" y="224">CN XII</text>
<text class="cb-b" x="478" y="254">Foramen magnum</text>
<text class="cb-s" x="478" y="270">medulla / spinal cord,</text>
<text class="cb-s" x="478" y="286">meninges, vertebral aa.,</text>
<text class="cb-s" x="478" y="302">spinal root of XI (enters)</text>
<text class="cb-s" x="478" y="330">Largest fossa; clivus</text>
</svg>`

export default {
  summary: [
    'The skull = **neurocranium** (8 bones: frontal, occipital, sphenoid, ethmoid unpaired; parietal and temporal paired) + **viscerocranium** (14 facial bones). Three joint types: **sutures** (fibrous), **synchondroses** of the base (spheno-occipital, spheno-ethmoidal), and the **TMJ** (synovial).',
    '**Fontanelles** let the skull mold at birth and grow with the brain. The **anterior fontanelle (bregma)** is the largest and **last to close (~18 months)**; it tells you about **hydration (sunken)** and **intracranial pressure (bulging)**.',
    'The **pterion** (frontal, parietal, sphenoid, temporal: H-shaped suture) is the **weakest spot** of the skull and overlies the **anterior division of the middle meningeal artery** → **epidural hematoma**.',
    'Cranial nerve exits are a must-know map: **cribriform** (I), **optic canal** (II), **SOF** (III, IV, V1, VI), **rotundum** (V2), **ovale** (V3), **IAM** (VII, VIII), **jugular foramen** (IX, X, XI), **hypoglossal canal** (XII); **foramen spinosum** = middle meningeal artery.',
    '**Atlanto-occipital** joint = "yes" (flexion/extension); **atlanto-axial** joints = "no" (rotation around the dens, held by the transverse part of the cruciate ligament and the alar ligaments).',
  ],
  sections: [
    {
      id: 'divisions',
      title: 'Neurocranium vs viscerocranium',
      nodes: [
        {
          type: 'p',
          text: 'Why two halves? The **neurocranium** is a box for the brain: a **calvaria** (skullcap, the dome) and a **cranial base** (floor) pierced by foramina for nerves and vessels. The **viscerocranium** is the facial skeleton: it houses the special senses, anchors the **muscles of facial expression and mastication**, and carries the **TMJ**.',
        },
        {
          type: 'table',
          title: 'Bones of the skull',
          head: ['', 'Unpaired', 'Paired', 'Count'],
          rows: [
            ['**Neurocranium**', 'Frontal, occipital, **sphenoid**, **ethmoid**', 'Parietal, temporal', '**8**'],
            ['**Viscerocranium**', 'Mandible, vomer', 'Maxilla, zygomatic, nasal, lacrimal, palatine, inferior nasal concha', '**14**'],
            ['Ear ossicles (in the temporal bone)', '—', 'Malleus, incus, stapes', '6'],
          ],
          caption: 'The lecture\'s summary slide lists the ossicles with the cranial bones; the usual "22 skull bones" count leaves them out.',
        },
        {
          type: 'list',
          title: 'Functions',
          items: [
            '**Neurocranium:** protects the brain and meninges; gives pathways for nerves and vessels of the head and neck; **deforms and restores** at birth and grows in early life.',
            '**Viscerocranium:** protects the special-sense organs; foundation for facial and masticatory muscles; base for the **TMJ**; bony framework of the face; protects the neurovasculature of the face.',
          ],
        },
        { type: 'slide', n: 5, caption: 'Bones of the neurocranium (8).', identify: ['Frontal', 'Parietal (2)', 'Temporal (2)', 'Occipital', 'Sphenoid', 'Ethmoid'] },
        { type: 'slide', n: 6, caption: 'Bones of the viscerocranium (14).', identify: ['Maxilla', 'Zygomatic', 'Nasal', 'Lacrimal', 'Mandible', 'Vomer', 'Inferior concha'] },
        {
          type: 'list',
          title: 'Structure of cranial bones',
          items: [
            'Flat skull bones are a sandwich: **outer and inner tables of compact bone** with **spongy bone** between them. The spongy middle layer is the **diploë**, and it carries **diploic veins**.',
            '**Pneumatic bones** have air spaces: **frontal, ethmoid, sphenoid, maxilla** (the paranasal sinuses) and **temporal** (mastoid air cells). Purpose: **lighten the skull** and give **resonance to the voice**.',
            '**Frontal sinuses** lie behind the superciliary arches between the tables; they are **rarely symmetrical**, rudimentary or absent at birth, well developed by ~7–8 years, and reach full size after puberty.',
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'The lecture calls the bones themselves "diploe." Strictly, **diploë is the spongy layer** between the two tables, not the whole bone.',
            'The "pneumatic bones" slide lists ethmoid, sphenoid, frontal and temporal but leaves out the **maxilla**, which holds the **largest paranasal sinus** (the maxillary). The maxilla slide itself says its body contains the maxillary sinus.',
          ],
        },
      ],
    },
    {
      id: 'joints',
      title: 'Joints of the skull, sutures and fontanelles',
      nodes: [
        {
          type: 'table',
          title: 'Three joint types in the cranium',
          head: ['Type', 'Examples', 'Key facts'],
          rows: [
            ['**Fibrous: sutures**', 'Coronal, sagittal, lambdoid, squamous, palatine', 'Serrated edges interlock, held by **Sharpey\'s fibers**; immobile; found only in the skull'],
            ['**Primary cartilaginous: synchondroses**', '**Spheno-occipital** (sphenoid body ↔ basilar occiput); **spheno-ethmoidal** (sphenoid body ↔ cribriform plate)', 'Hyaline cartilage at the **base**; immobile; ossify between **16 and 30 years**'],
            ['**Synovial**', '**Temporomandibular joint** (head of mandible ↔ mandibular fossa of squamous temporal)', 'The only freely movable joint of the skull; never ossifies'],
          ],
        },
        {
          type: 'list',
          title: 'Why sutures matter',
          items: [
            'Allow **molding** of the fetal skull during birth.',
            '**Unite** the bones.',
            'Act as **growth sites** (the skull grows at its sutures as the brain enlarges).',
            '**Absorb mechanical stress**.',
          ],
        },
        {
          type: 'table',
          title: 'Suture shapes (lecture examples)',
          head: ['Shape', 'Example'],
          rows: [
            ['**Serrate**', 'Sagittal (between the parietals)'],
            ['**Denticulate**', 'Lambdoid (parietals ↔ occipital)'],
            ['**Plane**', 'Between the two palatine bones'],
          ],
        },
        {
          type: 'table',
          title: 'Sutures of the calvaria',
          head: ['Suture', 'Between', 'Lies'],
          rows: [
            ['**Coronal** (frontoparietal)', 'Frontal ↔ both parietals', 'Transverse; splits the calvaria into a thinner anterior and thicker posterior part'],
            ['**Sagittal** (interparietal)', 'Right ↔ left parietal', 'Midline; vertex lies at its center'],
            ['**Lambdoid** (parieto-occipital)', 'Parietals ↔ occipital', 'Inverted-Y (λ) at the back'],
            ['**Metopic** (frontal)', 'Two halves of the frontal bone', 'Present at birth; usually disappears in childhood but **may persist and be mistaken for a fracture**'],
          ],
          caption: 'The coronal and sagittal sutures are used as reference planes.',
        },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'The lecture says the "major sutures of the calvaria" start ossifying at 3–10 months. That timing fits the **metopic** suture, which is the first to close. The **coronal, sagittal and lambdoid sutures stay open through childhood** so the skull can keep growing, and they fuse in adulthood. A major suture fused in infancy is **craniosynostosis**, a disease.',
            'The lecture also says the metopic suture "usually disappears at 6–7 years." Older anatomy texts give ages in early childhood, but imaging studies show it normally closes **in the first year**. Either way, a **persistent metopic suture** in an adult is a normal variant, not a fracture.',
          ],
        },
        { type: 'svg', title: 'Newborn sutures and fontanelles', svg: fontSvg },
        {
          type: 'table',
          title: 'Fontanelles at birth (6)',
          head: ['Fontanelle', 'Location', 'Shape', 'Closes'],
          rows: [
            ['**Anterior** (1)', 'Coronal meets sagittal = **bregma**', 'Large diamond', '**~18 months (last)**'],
            ['**Posterior** (1)', 'Sagittal meets lambdoid = **lambda**', 'Small triangle', 'Lecture: 8–9 months (see warning)'],
            ['**Sphenoidal / anterolateral** (2)', 'Pterion area', 'Small', 'Very early'],
            ['**Mastoid / posterolateral** (2)', 'Asterion area', 'Small', 'Within the first ~1–2 years'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'The lecture gives **8–9 months** for closure of the posterior fontanelle. Most pediatric and anatomy references place it much earlier, at **~1–3 months**. For boards, remember the order: **posterior closes first, anterior last (~18 months)**.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'Clinically, fontanelles report on **calvarial growth**, **hydration** and **intracranial pressure**.',
            '**Sunken anterior fontanelle** = dehydration. **Bulging, tense fontanelle** = raised ICP (meningitis, hydrocephalus, bleed).',
            'A **large or late-closing anterior fontanelle** suggests congenital **hypothyroidism**, rickets, achondroplasia, Down syndrome or hydrocephalus; early closure suggests craniosynostosis.',
          ],
          beyondLecture: true,
        },
        { type: 'slide', n: 12, caption: 'Fontanelles of the newborn skull (superior and lateral views).', identify: ['Anterior fontanelle', 'Posterior fontanelle', 'Sphenoidal fontanelle', 'Mastoid fontanelle'] },
        {
          type: 'callout',
          variant: 'omm',
          items: [
            'The **spheno-occipital synchondrosis** is the **sphenobasilar synchondrosis (SBS)** of osteopathic cranial work, the hub of the cranial models (flexion/extension, torsion, sidebending-rotation, strains).',
            'Because the cranial vault bones are not fused in infants, newborn molding and **plagiocephaly** are classic indications for osteopathic cranial treatment.',
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'The lecture calls the TMJ "the only freely movable joint of the cranium." That is true for joints between skull bones, but the **ear ossicles also articulate by small synovial joints** (incudomallear and incudostapedial).',
          ],
        },
      ],
    },
    {
      id: 'normas',
      title: 'The five normas (views) of the skull',
      nodes: [
        {
          type: 'p',
          text: 'To describe the skull consistently, it is held in the **Frankfort plane**: the **inferior margin of the orbit** and the **superior margin of the external acoustic meatus** lie in one horizontal plane. From there we view it from 5 sides (normas): verticalis (above), occipitalis (behind), lateralis (side), frontalis (front) and basalis (below); the inside of the base is then studied as the 3 cranial fossae.',
        },
        {
          type: 'table',
          title: 'Norma verticalis and occipitalis',
          head: ['Feature', 'What it is', 'Why it matters'],
          rows: [
            ['**Vertex**', 'Highest point; center of the sagittal suture', 'Seen from norma verticalis with the 3 calvarial sutures'],
            ['**External occipital protuberance (inion)**', 'Blunt bump below the lambdoid suture; palpable', 'Attaches the **ligamentum nuchae**'],
            ['**Superior nuchal line**', 'Runs laterally from the protuberance', 'Upper limit of the neck; attaches **trapezius** and **SCM**'],
            ['**Inferior nuchal line**', 'Below the superior line', 'Lecture: surface landmark for the transverse sinuses (see warning)'],
            ['**Highest nuchal line**', 'Faint ridge above the superior line', 'Attaches the **occipital belly of occipitofrontalis** (epicranial aponeurosis)'],
            ['**Mastoid foramen**', 'Behind the mastoid', '**Emissary vein** from the **sigmoid sinus**'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'The lecture names the **inferior** nuchal line as the landmark for the transverse sinuses. The transverse sinus runs inside at the level of the **internal occipital protuberance**, which corresponds externally to the **inion and the superior nuchal line**, not the inferior one.',
          ],
        },
        {
          type: 'table',
          title: 'Temporal bone: 3 parts and 3 processes',
          head: ['Part / process', 'Key facts'],
          rows: [
            ['**Squamous part**', 'Largest, flattest; the temple; origin of **temporalis**; holds the **mandibular fossa**'],
            ['**Tympanic part**', 'Forms the **external acoustic meatus** and the middle-ear (tympanic) cavity'],
            ['**Petrous part**', 'Deepest; houses the **inner ear**; ridge separates middle and posterior cranial fossae'],
            ['**Zygomatic process**', 'Joins the temporal process of the zygomatic bone = **zygomatic arch**'],
            ['**Styloid process**', 'Stylus-shaped; attaches muscles and ligaments (stylohyoid, styloglossus, stylopharyngeus)'],
            ['**Mastoid process**', 'Behind the EAM; holds the **mastoid air cells**'],
          ],
        },
        {
          type: 'list',
          title: 'Norma lateralis',
          items: [
            'Bones: temporal, greater wing of sphenoid, parietal, frontal, zygomatic, mandible.',
            '**Zygomatic arch** = zygomatic process of temporal + temporal process of zygomatic. Above it: **temporal fossa**; below and deep to it: **infratemporal fossa**.',
            '**Zygomatic bone**: body (cheek prominence; lateral orbital floor), **frontal process** (lateral orbital margin and wall), **temporal process** (arch). Commonly fractured by a direct blow.',
            '**Mandibular ramus**: posterior **condylar process** (TMJ) and anterior **coronoid process** (temporalis tendon) with the **mandibular notch** between.',
            '**Pterion**: frontal + parietal + sphenoid (greater wing) + temporal meet in an **H-shaped** suture: the **weakest part of the skull**.',
          ],
        },
        { type: 'slide', n: 22, caption: 'Norma lateralis and the pterion.', identify: ['Pterion (H-shaped junction)', 'Greater wing of sphenoid', 'Squamous temporal', 'Zygomatic arch', 'Mastoid process'] },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**Pterion fracture → tear of the anterior division of the middle meningeal artery → epidural hematoma**: arterial blood strips the dura from bone, giving a **biconvex (lens-shaped)** collection that **does not cross sutures**.',
            'Classic course: brief loss of consciousness, a **lucid interval**, then rapid decline with **CN III palsy (blown pupil)** from uncal herniation. Treatment is emergency evacuation.',
          ],
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Norma frontalis: key bones and openings',
          head: ['Structure', 'Facts'],
          rows: [
            ['**Frontal bone**', 'Forehead, superior orbital margin and **orbital roof**; superciliary arches, **glabella** between them, **nasion** where it meets the nasal bones'],
            ['**Maxilla**', 'Body with the **maxillary sinus**; frontal (nasal) process; orbital surface (orbital floor); **palatine process = anterior 2/3 of the hard palate**; alveolar process with 16 sockets'],
            ['**Mandible**', 'Only movable (detachable) facial bone; body, ramus, condylar and coronoid processes; **mandibular foramen** on the inner ramus for the **inferior alveolar** nerve and vessels'],
            ['**Supraorbital notch/foramen**', 'Supraorbital nerve (**V1**) and artery'],
            ['**Infraorbital foramen**', 'Infraorbital nerve (**V2**) and artery'],
            ['**Zygomaticofacial foramen**', 'Zygomaticofacial nerve (**V2**) and artery'],
            ['**Mental foramen**', 'Mental nerve (**V3**) and artery'],
          ],
          caption: 'The supraorbital, infraorbital and mental foramina line up vertically about 2.5 cm from the midline: one terminal branch from each division of CN V.',
        },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'The lecture says the mandibular condyle is "covered by a film of hyaline cartilage." The articular surfaces of the TMJ are covered by **fibrocartilage**, not hyaline cartilage, unlike most synovial joints.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**Orbital blowout fracture**: a blow to the orbit (ball, fist) raises orbital pressure and the thin **floor** (maxilla) gives way into the **maxillary sinus**.',
            'X-ray: the **teardrop sign** (orbital soft tissue hanging into the sinus roof).',
            'Clinically: **diplopia on upward gaze** from **inferior rectus entrapment**, enophthalmos, and **numb cheek/upper lip** from **infraorbital nerve** injury.',
          ],
        },
        { type: 'slide', n: 36, caption: 'Orbital blowout fracture: the teardrop sign on a facial radiograph.', identify: ['Normal orbital floor (right of image is the patient\'s left)', 'Teardrop of herniated orbital tissue', 'Maxillary antrum'] },
      ],
    },
    {
      id: 'basalis',
      title: 'Norma basalis (external skull base)',
      nodes: [
        {
          type: 'table',
          title: 'Three regions of the external base',
          head: ['Region', 'Bones', 'Features and openings'],
          rows: [
            ['**Anterior** (hard palate)', 'Palatine processes of maxillae (anterior 2/3) + horizontal plates of palatine bones (posterior 1/3)', '**Palatomaxillary** (transverse), **intermaxillary** and **interpalatine** sutures; **incisive foramen** (incisive/nasopalatine n.), **greater palatine** and **lesser palatine foramina**'],
            ['**Middle**', 'Vomer, sphenoid (body, pterygoid processes, greater wings), petrous temporal, basi-occiput', '**Choanae**; **pterygoid fossa** (between medial and lateral plates); **mandibular fossa**; foramen **ovale** (V3), **spinosum** (middle meningeal a.), **lacerum** (cartilage), **carotid canal** (ICA), **jugular foramen** (IJV, IX, X, XI), **stylomastoid foramen** (CN VII)'],
            ['**Posterior**', 'Occipital bone, mastoid processes', '**Occipital condyles** (atlanto-occipital joint); **external occipital crest** (nuchal ligament); **mastoid notch** (posterior belly of **digastric**); **foramen magnum**; **condylar canals**; hypoglossal canal (XII)'],
          ],
        },
        { type: 'slide', n: 38, caption: 'Middle section of the norma basalis.', identify: ['Foramen ovale', 'Foramen spinosum', 'Foramen lacerum', 'Carotid canal', 'Jugular foramen', 'Stylomastoid foramen'] },
        {
          type: 'callout',
          variant: 'mnemonic',
          items: [
            'Sphenoid foramina run front to back, **medial to lateral**, as "**R**ound **O**val **S**pinous": **rotundum (V2) → ovale (V3) → spinosum (middle meningeal artery)**.',
            '"**O**vale = **O**ther **m**andibular": V3 is the only division with motor fibers (muscles of mastication).',
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**Stylomastoid foramen** = where **CN VII exits the skull**. A lesion here (Bell palsy) paralyzes all facial muscles on that side but spares taste and lacrimation, whose branches left the nerve higher up.',
            '**Jugular foramen syndrome (Vernet)**: tumor (e.g., glomus jugulare) → **IX, X, XI** together: loss of gag, uvula deviates away from the lesion, hoarseness, weak SCM/trapezius.',
          ],
          beyondLecture: true,
        },
        {
          type: 'list',
          title: 'Skull buttresses and craniotomy (lecture extras)',
          items: [
            '**Buttresses** are pairs of thick strut-like bony ridges forming the stabilizing frame of the skull; force from a blow flows along them, away from the thinner bone (relevant to fracture patterns).',
            '**Craniotomy**: a bone flap is lifted and later wired back. The **pericranium is poorly osteogenic**, so fractured calvaria regenerate little. Flaps reintegrate best when reflected with overlying muscle, skin and blood supply.',
            '**Craniectomy**: the flap is not replaced; a metal or plastic plate is used instead.',
          ],
        },
      ],
    },
    {
      id: 'fossae',
      title: 'Cranial fossae (internal skull base)',
      nodes: [
        {
          type: 'p',
          text: 'The floor of the cranial cavity steps down from front to back like stairs: the **anterior fossa** (highest) holds the frontal lobes; the **middle fossa** holds the temporal lobes and pituitary; the **posterior fossa** (lowest, largest) holds the cerebellum and brainstem.',
        },
        { type: 'svg', title: 'Skull base exits by fossa', svg: baseSvg },
        {
          type: 'table',
          title: 'Boundaries and landmarks',
          head: ['Fossa', 'Boundaries / floor', 'Landmarks'],
          rows: [
            ['**Anterior**', 'Orbital plates of frontal (lateral), cribriform plate and sphenoid body (center), lesser wings (posterior)', '**Crista galli** (falx cerebri); **cribriform plates** under the olfactory bulbs, with olfactory nerve filaments passing to the nasal cavity'],
            ['**Middle**', 'Anterior: **lesser wings**. Posterior: **superior border of petrous temporal**. Center: sphenoid body. Lateral: greater wings, squamous and petrous temporal', '"Butterfly" shape; **sella turcica** (pituitary) between tuberculum and dorsum sellae; **anterior and posterior clinoid processes** (dural attachments); optic canals; SOF; rotundum; ovale; spinosum'],
            ['**Posterior**', 'Mostly **occipital bone** (plus petrous temporal)', '**Clivus** (brainstem rests on it; meets the sphenoid body); grooves for **transverse sinuses** and the **confluence of sinuses**; foramen magnum; hypoglossal canals; jugular foramina; IAM'],
          ],
        },
        { type: 'slide', n: 46, caption: 'Middle cranial fossa.', identify: ['Sella turcica', 'Anterior and posterior clinoid processes', 'Optic canal', 'Superior orbital fissure', 'Foramen rotundum', 'Foramen ovale'] },
        { type: 'slide', n: 47, caption: 'Posterior cranial fossa.', identify: ['Clivus', 'Foramen magnum', 'Jugular foramen', 'Hypoglossal canal', 'Groove for transverse sinus'] },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**Anterior fossa (basilar) fracture**: **CSF rhinorrhea** (fluid positive for **β2-transferrin**), **anosmia** (shearing of the olfactory filaments at the cribriform plate), and **periorbital ecchymosis ("raccoon eyes")**.',
            '**Middle fossa / petrous fracture**: **Battle sign** (mastoid bruising), **hemotympanum**, CSF otorrhea, facial nerve palsy, hearing loss.',
            '**Pituitary adenoma** expands the sella and compresses the **optic chiasm** just above → **bitemporal hemianopia**.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'cervical',
      title: 'Cervical vertebrae and craniovertebral joints',
      nodes: [
        {
          type: 'p',
          text: 'Each vertebra has a **body** in front and a **vertebral arch** behind; the two pedicles connect them, enclosing the **vertebral foramen**. Stacked foramina form the **vertebral canal** for the cord, meninges and vessels.',
        },
        {
          type: 'table',
          title: 'Cervical vertebrae',
          head: ['Vertebra', 'Distinguishing features'],
          rows: [
            ['**Typical (C3–C6)**', '**Transverse foramina** (vertebral artery); small, wide body; **large triangular vertebral foramen**; **short bifid spinous processes**; superior facets face **posterosuperiorly**, inferior facets **anteroinferiorly**'],
            ['**C1 (atlas)**', '**No body, no spinous process**; anterior and posterior arches + 2 **lateral masses** (upper facets ↔ occipital condyles; lower facets ↔ axis)'],
            ['**C2 (axis)**', '**Dens (odontoid process)** projects up from the body: the pivot for C1, representing the body of C1 fused to C2'],
            ['**C7 (vertebra prominens)**', '**Longest spinous process, not bifid**; the palpable landmark at the base of the neck'],
          ],
        },
        { type: 'slide', n: 57, caption: 'Atlas and axis: the "yes" and "no" joints.', identify: ['Dens (odontoid process)', 'Anterior and posterior arches of the atlas', 'Transverse ligament', 'Atlanto-occipital joint surface'] },
        {
          type: 'table',
          title: 'Craniovertebral joints',
          head: ['Joint', 'Type', 'Movement', 'Key ligaments'],
          rows: [
            ['**Atlanto-occipital**', 'Synovial (condylar): occipital condyles ↔ superior facets of atlas lateral masses', '**Flexion/extension ("yes")**, some lateral flexion', 'Anterior and posterior atlanto-occipital membranes'],
            ['**Atlanto-axial**', '**3 synovial joints**: 1 median (dens ↔ anterior arch and transverse ligament) + 2 lateral', '**Rotation ("no")**: about half of all cervical rotation', '**Cruciate** (incl. **transverse ligament** holding the dens), **alar** (check rotation), **apical**'],
          ],
        },
        {
          type: 'callout',
          variant: 'omm',
          items: [
            'OA motion is mainly **flexion/extension**; the AA joint is mainly **rotation**. So to screen AA rotation in OMM, **flex the neck fully** to lock out the typical cervicals, then rotate: asymmetric rotation is an **AA somatic dysfunction**.',
            'OA dysfunction is described as flexed or extended with sidebending and rotation to **opposite** sides.',
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**Atlantoaxial instability** from **transverse ligament laxity** occurs in **Down syndrome** and **rheumatoid arthritis**: check flexion-extension films before neck manipulation, intubation or contact sports.',
            '**Jefferson fracture** = burst of C1 from axial load (diving). **Hangman fracture** = bilateral pedicle (pars) fracture of C2 from hyperextension. **Dens fractures** follow falls in the elderly.',
            'The **vertebral artery** passes through the transverse foramina of **C6–C1** (not C7), loops over the posterior arch of the atlas, and enters the skull through the foramen magnum.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'cn',
      title: 'Cranial nerves overview',
      nodes: [
        {
          type: 'p',
          text: 'There are **12 pairs**, numbered **rostral to caudal** by where they attach to the brain: **I–II forebrain**, **III–IV midbrain**, **V–VIII pons** (VI, VII and VIII emerge at the pontomedullary junction), **IX–XII medulla**. Most have their own exit foramen; some share one (SOF, IAM, jugular foramen).',
        },
        { type: 'slide', n: 64, caption: 'Exit point of each pair of cranial nerves (internal skull base).', identify: ['Cribriform plate (I)', 'Optic canal (II)', 'Superior orbital fissure (III, IV, V1, VI)', 'Foramen rotundum (V2)', 'Foramen ovale (V3)', 'Internal acoustic meatus (VII, VIII)', 'Jugular foramen (IX, X, XI)', 'Hypoglossal canal (XII)'] },
        {
          type: 'table',
          title: 'Morphological groups (by what the target develops from)',
          head: ['Group', 'Nerves', 'Targets'],
          rows: [
            ['**Somatic (cranial myotome) motor**', 'III, IV, VI, XII', 'Extraocular and tongue muscles'],
            ['**Pharyngeal (branchial) arch**', 'V, VII, IX, X, XI', 'Muscles of mastication, facial expression, pharynx, larynx (+ SCM and trapezius for XI)'],
            ['**Special senses**', 'I, II, VIII', 'Smell, vision, hearing and balance'],
          ],
        },
        {
          type: 'table',
          title: 'Function of each nerve (lecture summary)',
          head: ['CN', 'Type', 'Main function'],
          rows: [
            ['**I Olfactory**', 'Sensory', 'Smell from the olfactory mucosa'],
            ['**II Optic**', 'Sensory', 'Vision from the retina'],
            ['**III Oculomotor**', 'Motor + parasympathetic', 'Most extraocular muscles; levator palpebrae; pupil constriction and accommodation'],
            ['**IV Trochlear**', 'Motor', '**Superior oblique**'],
            ['**V Trigeminal**', 'Sensory + motor', 'Sensation of face and scalp; **muscles of mastication** (V3)'],
            ['**VI Abducens**', 'Motor', '**Lateral rectus** (abduction)'],
            ['**VII Facial**', 'Motor + sensory + parasympathetic', 'Facial expression; taste of anterior 2/3 of tongue; lacrimal, submandibular and sublingual glands'],
            ['**VIII Vestibulocochlear**', 'Sensory', 'Hearing and balance'],
            ['**IX Glossopharyngeal**', 'Mixed', 'Mucosa of posterior tongue and pharynx (gag afferent); stylopharyngeus; parotid'],
            ['**X Vagus**', 'Mixed', 'Pharynx and larynx; longest course: thoracic and abdominal viscera'],
            ['**XI Accessory**', 'Motor', '**SCM and trapezius**'],
            ['**XII Hypoglossal**', 'Motor', 'All tongue muscles except palatoglossus'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'The lecture says the superior oblique "controls the downward and inward movement of the eyeball." **Down-and-in is the gaze used to test it**. Its actions are **intorsion, depression and abduction**, and it depresses best when the eye is adducted. A **CN IV palsy** gives vertical diplopia worst looking down and in (reading, stairs), with a **head tilt away** from the lesion.',
            'The lecture says CN V "carries some autonomic fibers to the parotid gland." These are **CN IX parasympathetic fibers** (via the otic ganglion) that only **hitchhike on the auriculotemporal branch of V3**; CN V has no autonomic fibers of its own.',
          ],
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          items: [
            'Function by number: "**S**ome **S**ay **M**arry **M**oney, **B**ut **M**y **B**rother **S**ays **B**ig **B**rains **M**atter **M**ore" (I–XII: S = sensory, M = motor, B = both).',
            '"**LR6 SO4**, the rest 3": lateral rectus = VI, superior oblique = IV, all other extraocular muscles = III.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which bone belongs to the neurocranium rather than the viscerocranium?',
      choices: [
        { text: 'Vomer', why: 'Viscerocranium (unpaired facial bone).' },
        { text: 'Ethmoid', why: 'Correct: one of the 4 unpaired neurocranial bones.' },
        { text: 'Palatine', why: 'Paired facial bone.' },
        { text: 'Lacrimal', why: 'Paired facial bone.' },
        { text: 'Inferior nasal concha', why: 'Paired facial bone.' },
      ],
      answer: 1,
      explanation: 'Neurocranium (8): **frontal, occipital, sphenoid, ethmoid** + paired **parietal and temporal**.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'The spheno-occipital joint between the body of the sphenoid and the basilar occiput is best classified as which joint?',
      choices: [
        { text: 'Suture', why: 'Fibrous; these are on the vault.' },
        { text: 'Symphysis', why: 'Secondary cartilaginous (fibrocartilage).' },
        { text: 'Synchondrosis', why: 'Correct: primary cartilaginous joint of the base that ossifies at 16–30 years.' },
        { text: 'Gomphosis', why: 'Tooth in socket.' },
        { text: 'Synovial', why: 'Only the TMJ in the skull.' },
      ],
      answer: 2,
      explanation: 'Base joints are **synchondroses** (hyaline cartilage): spheno-occipital and spheno-ethmoidal.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'The anterior fontanelle is located at the junction of which sutures?',
      choices: [
        { text: 'Sagittal and lambdoid', why: 'Posterior fontanelle (lambda).' },
        { text: 'Coronal and sagittal', why: 'Correct: the bregma.' },
        { text: 'Coronal and squamous', why: 'Near the pterion (sphenoidal fontanelle).' },
        { text: 'Lambdoid and occipitomastoid', why: 'Near the asterion (mastoid fontanelle).' },
        { text: 'Metopic and coronal', why: 'Metopic runs into it from the front, but the defining junction is coronal/sagittal.' },
      ],
      answer: 1,
      explanation: 'Anterior fontanelle: diamond at **coronal + sagittal** (bregma); last to close (~18 months).',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which four bones meet at the pterion?',
      choices: [
        { text: 'Frontal, parietal, sphenoid, temporal', why: 'Correct: H-shaped junction.' },
        { text: 'Parietal, occipital, temporal, sphenoid', why: 'Occipital meets at the asterion region.' },
        { text: 'Frontal, zygomatic, sphenoid, maxilla', why: 'Orbital margin region.' },
        { text: 'Frontal, nasal, ethmoid, lacrimal', why: 'Medial orbit/nasion.' },
        { text: 'Temporal, occipital, parietal, mastoid', why: 'Mastoid is part of temporal.' },
      ],
      answer: 0,
      explanation: '**Frontal + parietal + greater wing of sphenoid + squamous temporal** = pterion, the weakest spot.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'The Frankfort plane passes through which two landmarks?',
      choices: [
        { text: 'Nasion and inion', why: 'Not the definition.' },
        { text: 'Inferior orbital margin and superior margin of the external acoustic meatus', why: 'Correct.' },
        { text: 'Glabella and opisthion', why: 'No.' },
        { text: 'Superior orbital margin and mastoid tip', why: 'No.' },
        { text: 'Vertex and basion', why: 'Vertical.' },
      ],
      answer: 1,
      explanation: 'Anatomical orientation of the skull: **infraorbital margin + upper edge of the EAM** horizontal.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The foramen spinosum transmits which structure?',
      choices: [
        { text: 'Mandibular nerve', why: 'Foramen ovale.' },
        { text: 'Maxillary nerve', why: 'Foramen rotundum.' },
        { text: 'Middle meningeal artery', why: 'Correct.' },
        { text: 'Internal carotid artery', why: 'Carotid canal.' },
        { text: 'Greater petrosal nerve', why: 'Hiatus for the greater petrosal / foramen lacerum region.' },
      ],
      answer: 2,
      explanation: 'Rotundum V2, ovale V3, **spinosum = middle meningeal artery** (from the maxillary artery).',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which structures pass through the superior orbital fissure?',
      choices: [
        { text: 'CN II and the ophthalmic artery', why: 'Optic canal.' },
        { text: 'CN III, IV, V1 and VI', why: 'Correct (with the superior ophthalmic vein).' },
        { text: 'V2 and the infraorbital artery', why: 'Rotundum / inferior orbital fissure.' },
        { text: 'CN VII and VIII', why: 'Internal acoustic meatus.' },
        { text: 'CN IX, X and XI', why: 'Jugular foramen.' },
      ],
      answer: 1,
      explanation: 'SOF (between lesser and greater wings): **III, IV, V1, VI**.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which nerves exit the skull through the jugular foramen?',
      choices: [
        { text: 'VII and VIII', why: 'IAM.' },
        { text: 'IX, X and XI', why: 'Correct (with the internal jugular vein).' },
        { text: 'X, XI and XII', why: 'XII has its own hypoglossal canal.' },
        { text: 'XII only', why: 'Hypoglossal canal.' },
        { text: 'V3 and IX', why: 'V3 exits via the foramen ovale.' },
      ],
      answer: 1,
      explanation: '**Jugular foramen: IX, X, XI + IJV**.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which feature distinguishes C7 from the typical cervical vertebrae?',
      choices: [
        { text: 'It has no body', why: 'That is C1.' },
        { text: 'It has a dens', why: 'That is C2.' },
        { text: 'It has a long, non-bifid spinous process', why: 'Correct: vertebra prominens.' },
        { text: 'It lacks transverse foramina', why: 'C7 has them (usually only small veins pass).' },
        { text: 'It has a large triangular body', why: 'Cervical bodies are small.' },
      ],
      answer: 2,
      explanation: 'C7 = **vertebra prominens**: longest spinous process, **not bifid**.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Which joint produces most rotation of the head ("shaking the head no")?',
      choices: [
        { text: 'Atlanto-occipital', why: 'Flexion/extension ("yes").' },
        { text: 'Atlanto-axial', why: 'Correct: pivot around the dens.' },
        { text: 'C2–C3 facet joints', why: 'Some rotation, but much less.' },
        { text: 'C7–T1', why: 'No.' },
        { text: 'Temporomandibular', why: 'Jaw, not head.' },
      ],
      answer: 1,
      explanation: '**AA = "no"** (rotation); **OA = "yes"** (flexion/extension).',
      omm: true,
    },
    {
      id: 'f11',
      stem: 'Cranial nerves III, IV, VI and XII form one morphological group because they all:',
      choices: [
        { text: 'Carry parasympathetic fibers', why: 'Only III does.' },
        { text: 'Supply muscles derived from cranial myotomes (extraocular and tongue muscles)', why: 'Correct: the somatic motor group.' },
        { text: 'Supply pharyngeal arch muscles', why: 'That group is V, VII, IX, X, XI.' },
        { text: 'Arise from the midbrain', why: 'Only III and IV.' },
        { text: 'Exit through the superior orbital fissure', why: 'XII does not.' },
      ],
      answer: 1,
      explanation: 'Somatic motor group (myotome-derived muscles): **III, IV, VI, XII**.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which nerve passes through the stylomastoid foramen?',
      choices: [
        { text: 'Glossopharyngeal', why: 'Jugular foramen.' },
        { text: 'Facial', why: 'Correct: its motor branches then enter the parotid.' },
        { text: 'Vestibulocochlear', why: 'Ends in the inner ear.' },
        { text: 'Hypoglossal', why: 'Hypoglossal canal.' },
        { text: 'Accessory', why: 'Jugular foramen.' },
      ],
      answer: 1,
      explanation: 'CN VII enters at the IAM and leaves the skull at the **stylomastoid foramen**.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 9-month-old is brought in after 2 days of vomiting and diarrhea. HR 170, capillary refill 4 s, dry mucous membranes, no tears. Palpating the top of the head, which finding fits this picture?',
      choices: [
        { text: 'Bulging, tense anterior fontanelle', why: 'Raised ICP (meningitis, hydrocephalus).' },
        { text: 'Sunken anterior fontanelle', why: 'Correct: dehydration.' },
        { text: 'Closed anterior fontanelle', why: 'Too early; closes ~18 months.' },
        { text: 'Widened sagittal suture with bulging', why: 'Raised ICP.' },
        { text: 'Pulsatile mass at the lambda', why: 'Not dehydration.' },
      ],
      answer: 1,
      explanation: 'The anterior fontanelle reports **hydration** (sunken) and **ICP** (bulging).',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 19-year-old is struck on the side of the head by a baseball. He is briefly unconscious, then talks normally for an hour before becoming drowsy with a dilated right pupil. CT shows a right biconvex hyperdensity that does not cross the suture lines. Injury to which vessel, at which landmark, is most likely?',
      choices: [
        { text: 'Bridging veins under the vertex', why: 'Subdural (crescent, crosses sutures).' },
        { text: 'Middle meningeal artery deep to the pterion', why: 'Correct: epidural hematoma.' },
        { text: 'Superficial temporal artery at the tragus', why: 'Extracranial.' },
        { text: 'Superior sagittal sinus at the bregma', why: 'Venous, midline.' },
        { text: 'Basilar artery at the clivus', why: 'Posterior fossa; not this pattern.' },
      ],
      answer: 1,
      explanation: 'Pterion fracture tears the **anterior division of the middle meningeal artery** → **epidural hematoma**: lens shape, lucid interval, uncal herniation (CN III).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 24-year-old was hit in the right eye by a squash ball. He has double vision when looking up, the right eye does not elevate fully, and his right cheek and upper lip are numb. Which radiographic sign and which nerve injury explain this?',
      choices: [
        { text: 'Teardrop sign; infraorbital nerve', why: 'Correct: orbital floor blowout.' },
        { text: 'Air-fluid level in the frontal sinus; supraorbital nerve', why: 'Roof/forehead; no entrapment.' },
        { text: 'Widened SOF; oculomotor nerve', why: 'SOF syndrome would give ophthalmoplegia and V1 numbness.' },
        { text: 'Mandibular condyle fracture; inferior alveolar nerve', why: 'Lower lip numbness.' },
        { text: 'Zygomatic arch fracture; zygomaticotemporal nerve', why: 'Trismus, temple numbness.' },
      ],
      answer: 0,
      explanation: '**Blowout fracture** of the orbital floor into the maxillary sinus: **teardrop sign**, **inferior rectus entrapment** (upgaze diplopia) and **infraorbital (V2)** numbness.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'After a high-speed crash, a 33-year-old has bilateral periorbital bruising, clear fluid dripping from the nose that tests positive for β2-transferrin, and a new loss of smell. Fracture of which structure is most likely?',
      choices: [
        { text: 'Petrous temporal bone', why: 'Battle sign, otorrhea, hemotympanum.' },
        { text: 'Cribriform plate of the ethmoid', why: 'Correct: anterior fossa base.' },
        { text: 'Clivus', why: 'Posterior fossa; brainstem/VI signs.' },
        { text: 'Dorsum sellae', why: 'Pituitary region.' },
        { text: 'Occipital condyle', why: 'Lower CN palsies.' },
      ],
      answer: 1,
      explanation: 'Anterior fossa basilar fracture: **raccoon eyes, CSF rhinorrhea, anosmia** (torn olfactory filaments through the cribriform plate).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A 52-year-old has hoarseness, difficulty swallowing, a weak right shoulder shrug and weak head turning to the left. On exam the uvula deviates to the left and the right gag reflex is absent. Tongue protrusion is normal. Imaging will most likely show a mass at the:',
      choices: [
        { text: 'Right hypoglossal canal', why: 'Would weaken the tongue (deviation to the right).' },
        { text: 'Right jugular foramen', why: 'Correct: IX, X, XI with XII spared.' },
        { text: 'Right internal acoustic meatus', why: 'VII/VIII.' },
        { text: 'Right foramen ovale', why: 'V3.' },
        { text: 'Foramen magnum', why: 'Would add long-tract/medullary signs.' },
      ],
      answer: 1,
      explanation: '**Jugular foramen syndrome**: IX (gag afferent), X (hoarseness, uvula away from lesion), XI (SCM/trapezius). XII is spared because it uses the hypoglossal canal.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 10-year-old with Down syndrome wants to join a tackle-football team. Which structure\'s laxity is the main reason to screen him first?',
      choices: [
        { text: 'Alar ligaments limiting flexion', why: 'Alar ligaments check rotation; the main concern is the transverse ligament.' },
        { text: 'Transverse ligament of the atlas', why: 'Correct: atlantoaxial instability.' },
        { text: 'Ligamentum nuchae', why: 'Not the dens restraint.' },
        { text: 'Posterior atlanto-occipital membrane', why: 'Not a stabilizer of the dens.' },
        { text: 'Anterior longitudinal ligament at C7', why: 'Not relevant.' },
      ],
      answer: 1,
      explanation: 'The **transverse ligament** (part of the cruciate) holds the dens against the anterior arch of C1. Laxity (Down syndrome, RA) → **atlantoaxial subluxation** and cord compression.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'An osteopathic physician screens a patient\'s upper neck. With the neck fully flexed, she rotates the head and finds rotation restricted to the right. Which joint is dysfunctional, and why is flexion used?',
      choices: [
        { text: 'Atlanto-occipital; flexion isolates OA sidebending', why: 'OA is tested with nodding plus translation.' },
        { text: 'Atlanto-axial; flexion locks the typical cervical facets so rotation comes mostly from C1 on C2', why: 'Correct.' },
        { text: 'C2–C3; flexion opens these facets', why: 'Flexion is used to remove them, not test them.' },
        { text: 'C7–T1; flexion tests the cervicothoracic junction', why: 'No.' },
        { text: 'TMJ; flexion depresses the mandible', why: 'No.' },
      ],
      answer: 1,
      explanation: 'The **AA joint\'s main motion is rotation**. Flexing the neck locks C2–C7, so remaining rotation is atlanto-axial; restriction to the right = **AA rotated left**.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A 58-year-old woman has double vision when walking down stairs and reading. She tilts her head to the left to compensate. The right eye is higher than the left in primary gaze, worse when looking left. Which nerve is affected?',
      choices: [
        { text: 'Right CN III', why: 'Down-and-out eye, ptosis, dilated pupil.' },
        { text: 'Right CN IV', why: 'Correct: superior oblique palsy.' },
        { text: 'Left CN IV', why: 'Head tilt would be to the right.' },
        { text: 'Right CN VI', why: 'Horizontal diplopia.' },
        { text: 'Left CN VI', why: 'Horizontal diplopia.' },
      ],
      answer: 1,
      explanation: 'Superior oblique: intorts, depresses (best in adduction), abducts. **CN IV palsy** → hypertropia worse looking down and in and to the opposite side; **head tilt away** from the lesion.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c9',
      stem:
        'A newborn has a long, narrow head with a palpable ridge along the top of the skull. The anterior fontanelle is small. Premature fusion of which suture best explains this shape?',
      choices: [
        { text: 'Metopic', why: 'Triangular forehead (trigonocephaly).' },
        { text: 'Unilateral coronal', why: 'Asymmetric forehead (anterior plagiocephaly).' },
        { text: 'Sagittal', why: 'Correct: scaphocephaly.' },
        { text: 'Lambdoid', why: 'Posterior flattening.' },
        { text: 'Squamous', why: 'Rare; not this shape.' },
      ],
      answer: 2,
      explanation: 'The skull grows **perpendicular** to an open suture. A fused **sagittal** suture blocks widening, so the head grows long and narrow (**scaphocephaly**), the most common craniosynostosis.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
