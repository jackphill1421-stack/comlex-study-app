// Source: ANATOMY/Temporal, Infratemporal and Pterygopalatine fossae (with voiceover).pptx — Dr. A. Imam, MD, PhD (47 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const maxSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three parts of the maxillary artery relative to the lateral pterygoid muscle and their branches">
<style>
.mx-t{fill:var(--ink);font-size:13px;font-weight:700}
.mx-s{fill:var(--muted);font-size:11px}
.mx-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.mx-br{fill:none;stroke:var(--c2);stroke-width:2.5;stroke-linecap:round}
</style>
<text class="mx-t" x="340" y="18" text-anchor="middle">Maxillary artery (posterior ← → anterior)</text>
<rect x="250" y="110" width="170" height="64" rx="16" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2"/>
<text class="mx-b" x="335" y="134" text-anchor="middle" fill="var(--c3)">LATERAL PTERYGOID</text>
<path d="M30,150 L660,150" fill="none" stroke="var(--c2)" stroke-width="8" stroke-linecap="round" opacity="0.9"/>
<text class="mx-s" x="20" y="292">Begins from the ECA behind the neck of the mandible; ends in the pterygopalatine fossa.</text>
<text class="mx-b" x="140" y="40" text-anchor="middle">1st: MANDIBULAR</text>
<text class="mx-s" x="140" y="54" text-anchor="middle">branches enter bone</text>
<path class="mx-br" d="M90,148 L74,74"/><text class="mx-s" x="20" y="68">middle meningeal</text>
<text class="mx-s" x="20" y="82">(foramen spinosum)</text>
<path class="mx-br" d="M130,148 L150,74"/><text class="mx-s" x="140" y="70">accessory meningeal</text>
<text class="mx-s" x="140" y="84">(foramen ovale)</text>
<path class="mx-br" d="M110,152 L100,228"/><text class="mx-s" x="30" y="242">inferior alveolar</text>
<text class="mx-s" x="30" y="256">(mandibular canal)</text>
<path class="mx-br" d="M170,152 L190,218"/><text class="mx-s" x="150" y="232">deep auricular,</text>
<text class="mx-s" x="150" y="246">anterior tympanic</text>
<text class="mx-b" x="335" y="60" text-anchor="middle">2nd: PTERYGOID</text>
<text class="mx-s" x="335" y="74" text-anchor="middle">muscular, no foramina</text>
<text class="mx-s" x="335" y="88" text-anchor="middle">deep temporal, masseteric,</text>
<text class="mx-s" x="335" y="102" text-anchor="middle">pterygoid, buccal</text>
<text class="mx-b" x="560" y="40" text-anchor="middle">3rd: PTERYGOPALATINE</text>
<text class="mx-s" x="560" y="54" text-anchor="middle">in the PPF, through foramina</text>
<path class="mx-br" d="M480,148 L466,90"/><text class="mx-s" x="430" y="84">posterior sup. alveolar</text>
<path class="mx-br" d="M560,148 L572,96"/><text class="mx-s" x="560" y="90">infraorbital</text>
<path class="mx-br" d="M520,152 L510,210"/><text class="mx-s" x="440" y="224">descending palatine</text>
<path class="mx-br" d="M600,152 L612,206"/><text class="mx-s" x="560" y="220">sphenopalatine</text>
<text class="mx-s" x="560" y="234">(nasal cavity)</text>
<text class="mx-s" x="440" y="270">+ pharyngeal, artery of the pterygoid canal</text>
</svg>`

const v3Svg = `
<svg viewBox="0 0 680 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Branches of the mandibular nerve from its trunk, anterior division and posterior division">
<style>
.v3-t{fill:var(--ink);font-size:13px;font-weight:700}
.v3-s{fill:var(--muted);font-size:11px}
.v3-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.v3-n{fill:none;stroke:var(--c4);stroke-width:3;stroke-linecap:round}
</style>
<text class="v3-t" x="340" y="18" text-anchor="middle">Mandibular nerve (V3): through the foramen ovale into the infratemporal fossa</text>
<rect x="290" y="34" width="100" height="30" rx="8" fill="var(--fill2)" stroke="var(--c1)" stroke-width="1.5"/>
<text class="v3-b" x="340" y="54" text-anchor="middle">V3 TRUNK</text>
<path class="v3-n" d="M290,50 L200,50"/><text class="v3-s" x="196" y="46" text-anchor="end">nervus spinosus (dura)</text>
<path class="v3-n" d="M390,50 L470,50"/><text class="v3-s" x="476" y="46">n. to medial pterygoid</text>
<text class="v3-s" x="476" y="60">(+ tensor tympani, tensor veli palatini)</text>
<path class="v3-n" d="M320,64 L170,110"/>
<path class="v3-n" d="M360,64 L510,110"/>
<rect x="70" y="104" width="200" height="28" rx="8" fill="var(--fill3)" stroke="var(--c3)" stroke-width="1.5"/>
<text class="v3-b" x="170" y="123" text-anchor="middle" fill="var(--c3)">ANTERIOR division (motor)</text>
<rect x="410" y="104" width="220" height="28" rx="8" fill="var(--fill4)" stroke="var(--c6)" stroke-width="1.5"/>
<text class="v3-b" x="520" y="123" text-anchor="middle" fill="var(--c6)">POSTERIOR division (sensory)</text>
<text class="v3-s" x="30" y="156">• masseteric → masseter</text>
<text class="v3-s" x="30" y="174">• deep temporal → temporalis</text>
<text class="v3-s" x="30" y="192">• n. to lateral pterygoid</text>
<text class="v3-s" x="30" y="210">• buccal: SENSORY only</text>
<text class="v3-s" x="44" y="224">(cheek skin + mucosa)</text>
<text class="v3-s" x="400" y="156">• auriculotemporal: encircles middle meningeal a.;</text>
<text class="v3-s" x="412" y="170">temple + auricle; carries otic → parotid fibers</text>
<text class="v3-s" x="400" y="190">• lingual: general sensation, anterior 2/3 tongue;</text>
<text class="v3-s" x="412" y="204">joined by CHORDA TYMPANI (VII: taste + to</text>
<text class="v3-s" x="412" y="218">submandibular ganglion)</text>
<text class="v3-s" x="400" y="238">• inferior alveolar: n. to mylohyoid (motor:</text>
<text class="v3-s" x="412" y="252">mylohyoid, ant. digastric), then mandibular canal</text>
<text class="v3-s" x="412" y="266">→ lower teeth → mental n. (chin, lower lip)</text>
<rect x="250" y="250" width="120" height="40" rx="10" fill="var(--fill1)" stroke="var(--ink)" stroke-width="1"/>
<text class="v3-b" x="310" y="268" text-anchor="middle">Otic ganglion</text>
<text class="v3-s" x="310" y="282" text-anchor="middle">below foramen ovale</text>
</svg>`

export default {
  summary: [
    '**Temporal fossa:** between the superior temporal line and the zygomatic arch; floor = frontal, parietal, squamous temporal and **greater wing of sphenoid** meeting at the H-shaped **pterion**. Contents: **temporalis**, **superficial temporal a.** (pulse), middle and **deep temporal** vessels, **deep temporal nn.**, **auriculotemporal (V3)** and **zygomaticotemporal (V2)** nerves. **Temporal fascia** (continuous with the galea) splits below around a fat pad to the zygomatic arch; loss of the pad = **temple hollowing**.',
    '**Muscles of mastication (all V3):** **temporalis** (temporal fossa/fascia → coronoid; **elevates + retracts**), **masseter** (zygomatic arch → lateral ramus; **elevates**, protracts; spasm = **lockjaw**), **lateral pterygoid** (upper head: infratemporal crest → **TMJ capsule/disc**; lower head: lateral pterygoid plate → **pterygoid fovea**; **protracts, depresses (opens), side to side**), **medial pterygoid** (medial surface of lateral plate + maxillary tuberosity → medial ramus; **elevates**, protracts, side to side). Medial pterygoid + masseter form a **sling** around the ramus.',
    '**TMJ:** modified hinge synovial joint; condyle with the mandibular fossa and **articular tubercle**; surfaces covered by **fibrocartilage** (no hyaline); an **articular disc** (lateral pterygoid attached in front) divides it: **lower compartment = hinge** (depression/elevation), **upper = gliding** (protraction/retraction, side to side). Ligaments: **lateral** (capsular thickening; prevents posterior dislocation), **sphenomandibular**, **stylomandibular**. **Anterior dislocation** (yawning, a big bite, a blow to the open jaw): condyle slips in front of the tubercle; mouth stuck open.',
    '**Infratemporal fossa** (below the middle cranial fossa, between the ramus and the lateral pterygoid plate/pharynx; roof with the **foramen ovale and spinosum**): pterygoids, temporalis tendon, sphenomandibular ligament, **maxillary artery** (1st part → middle meningeal (**spinosum**), accessory meningeal, inferior alveolar, deep auricular, anterior tympanic; 2nd → muscular; 3rd → in the PPF), **pterygoid venous plexus** (links to the **cavernous sinus** via the inferior ophthalmic vein and foramen ovale; pumped by lateral pterygoid), **V3** (trunk: nervus spinosus, n. to medial pterygoid; anterior division motor + **buccal (sensory)**; posterior division **auriculotemporal, lingual, inferior alveolar**), **chorda tympani** (joins lingual), **lesser petrosal** → **otic ganglion**.',
    '**Pterygopalatine fossa** (behind the maxilla, in front of the pterygoid process, medial = palatine bone; **crossroads**): **foramen rotundum** (V2, from the middle cranial fossa), **pterygoid canal** (nerve of the pterygoid canal), **inferior orbital fissure** (orbit), **pharyngeal canal**, **greater/lesser palatine canals** (palate), **sphenopalatine foramen** (nasal cavity), **pterygomaxillary fissure** (infratemporal fossa). Contents: **3rd part of the maxillary a.** (posterior superior alveolar, infraorbital, descending palatine, pharyngeal, artery of pterygoid canal, **sphenopalatine**), **V2**, **pterygopalatine (Meckel) ganglion**: parasympathetic from the **greater petrosal (VII)** (synapse), sympathetic from the **deep petrosal**, sensory from V2 → **lacrimal, nasal, palatal and pharyngeal glands** (hay fever symptoms).',
  ],

  sections: [
    {
      id: 'temporal',
      title: 'Temporal fossa',
      nodes: [
        {
          type: 'table',
          title: 'Boundaries',
          head: ['Boundary', 'Formed by'],
          rows: [
            ['**Anterior**', 'Zygomatic and frontal bones'],
            ['**Posterior / superior**', 'Inferior temporal line and supramastoid crest; superior temporal line'],
            ['**Inferior**', '**Zygomatic arch** (temporal process of the zygomatic bone + zygomatic process of the temporal bone)'],
            ['**Floor**', 'Frontal, parietal, temporal and **greater wing of sphenoid**; these meet at the H-shaped **pterion**'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Pterion and the middle meningeal artery',
          beyondLecture: true,
          items: [
            'The **anterior division of the middle meningeal artery** runs just deep to the thin bone at the **pterion**.',
            'A blow to the temple fractures it → **epidural hematoma**: brief loss of consciousness, a **lucid interval**, then rapid deterioration with ipsilateral blown pupil (uncal herniation); **biconvex (lens-shaped)** bleed that doesn\'t cross sutures.',
          ],
        },
        {
          type: 'table',
          title: 'Contents',
          head: ['Structure', 'Notes'],
          rows: [
            ['**Temporalis**', 'Fills the fossa'],
            ['**Superficial temporal artery**', 'Terminal ECA branch; pulse felt in the temple'],
            ['**Middle temporal artery**', 'From the superficial temporal; to temporalis'],
            ['**Deep temporal arteries**', 'From the maxillary a.; to temporalis and fascia'],
            ['**Deep temporal nerves**', 'Anterior and posterior; motor to **temporalis** (V3 anterior division)'],
            ['**Auriculotemporal nerve**', 'V3: skin of the **temple and external ear**'],
            ['**Zygomaticotemporal nerve**', 'V2: skin of the temple; also carries postganglionic parasympathetic fibers toward the **lacrimal gland**'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Auriculotemporal nerve: which division?',
          items: [
            'The temporal fossa slide calls the auriculotemporal nerve a branch of the **anterior** division of V3. Later slides (and all standard texts) place it in the **posterior** division, which is right.',
          ],
        },
        {
          type: 'list',
          title: 'Temporal fascia',
          items: [
            'Dense fibrous sheet over temporalis; superficial fibers of the muscle arise from its inner surface. Crossed superficially by the **superficial temporal vessels and auriculotemporal nerve**.',
            'Above, continuous with the **epicranial aponeurosis**, attached along the superior temporal line.',
            'Below, it **splits** into superficial and deep laminae attached to the lateral and medial margins of the **zygomatic arch**, enclosing a **fat pad**, the zygomaticotemporal nerve and deep temporal artery branches.',
            '**Hollowing of the temples**: atrophy of that fat pad (ischemia or denervation) → cosmetic deformity.',
          ],
        },
        { type: 'slide', n: 3, caption: 'Temporal fossa and pterion.', identify: ['Superior and inferior temporal lines', 'Pterion', 'Zygomatic arch'] },
        { type: 'slide', n: 4, caption: 'Contents of the temporal fossa.', identify: ['Temporalis', 'Superficial temporal artery', 'Auriculotemporal nerve'] },
        { type: 'slide', n: 5, caption: 'Temporal fascia.', identify: ['Superficial and deep laminae', 'Intrafascial fat pad'] },
      ],
    },

    {
      id: 'mastication',
      title: 'Muscles of mastication and the TMJ',
      nodes: [
        {
          type: 'table',
          head: ['Muscle', 'Origin', 'Insertion', 'Action', 'Nerve'],
          rows: [
            ['**Temporalis**', '**Inferior temporal line**, floor of the temporal fossa, temporal fascia', 'Tip, anterior border and medial surface of the **coronoid process**', '**Elevates**; posterior fibers **retract**', '**Deep temporal nn.** (anterior division)'],
            ['**Masseter**', 'Lower border and inner surface of the **zygomatic arch** (superficial and deep heads)', '**Lateral surface of the ramus**', '**Elevates**; protracts (superficial fibers)', '**Masseteric n.** (anterior division)'],
            ['**Lateral pterygoid**', 'Upper head: **infratemporal crest of the greater wing of sphenoid**. Lower head: **lateral surface of the lateral pterygoid plate**', 'Upper head: **TMJ capsule/disc**. Lower head: **pterygoid fovea** of the condylar neck', '**Protracts**, **depresses** (opens), **side to side** (pushes to the opposite side)', 'Anterior division'],
            ['**Medial pterygoid**', 'Superficial head: **maxillary tuberosity**. Deep head: **medial surface of the lateral pterygoid plate**', '**Medial surface of the ramus** near the angle', '**Elevates**, protracts, side to side', '**Trunk** of V3 (n. to medial pterygoid)'],
          ],
          caption: 'All four come from the **1st pharyngeal arch** and are supplied by **V3**. **Masseter + medial pterygoid** form a **sling** around the ramus.',
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Only one muscle opens the jaw',
          items: [
            'Three muscles **close** the jaw (temporalis, masseter, medial pterygoid); only the **lateral pterygoid** actively **opens** it, pulling the condyle and disc forward onto the articular tubercle (helped by gravity, digastric and the other suprahyoids).',
            'Beyond lecture: with a **unilateral V3 lesion**, the healthy lateral pterygoid pushes the jaw across, so the mandible **deviates toward the paralyzed side** on opening.',
          ],
        },
        {
          type: 'list',
          title: 'Relations of the lateral pterygoid',
          items: [
            'Through its **upper border**: **deep temporal** and **masseteric** nerves.',
            'Through its **lower border**: **lingual** and **inferior alveolar** nerves (+ maxillary artery).',
            'Between its **two heads**: **buccal nerve** and **maxillary artery**.',
          ],
        },
        {
          type: 'table',
          title: 'Temporomandibular joint',
          head: ['Feature', 'Detail'],
          rows: [
            ['**Type**', '**Modified hinge synovial** joint'],
            ['**Surfaces**', '**Mandibular condyle** with the **mandibular fossa** and **articular tubercle (eminence)** of the temporal bone; both covered by **fibrocartilage** (**no hyaline cartilage** in the TMJ)'],
            ['**Articular disc**', 'Divides the joint completely into **upper and lower** cavities; thicker at the periphery, thinner centrally; attached to the capsule; front receives fibers of the **lateral pterygoid**'],
            ['**Articular eminence**', 'Front of the fossa; limits forward gliding of the condyle in opening'],
            ['**Capsule**', 'Lax but strong; mandibular neck below; articular eminence and squamotympanic fissure above'],
            ['**Lateral ligament**', 'Capsular thickening, tubercle → mandibular neck; **prevents posterior dislocation**'],
            ['**Sphenomandibular ligament**', 'Sphenoid spine → mandible (lingula)'],
            ['**Stylomandibular ligament**', 'Thickening of the parotid fascia; helps support the jaw'],
            ['**Movements**', '**Lower compartment**: hinge (**depression/elevation**). **Upper compartment**: gliding (**protraction/retraction**, side to side)'],
          ],
        },
        {
          type: 'list',
          title: 'Dislocation of the TMJ',
          items: [
            'Yawning or a large bite → excessive lateral pterygoid pull → the condyle passes **in front of the articular tubercle**: the mouth stays **open** and can\'t close.',
            'Most commonly, a **sideways blow to the open jaw** dislocates the TMJ on the struck side; mandibular fractures may accompany it.',
            'Surgery here risks the **facial nerve** branches over the joint and the **auriculotemporal** articular branches (injury → joint laxity/instability).',
          ],
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'TMJ dysfunction in OMM',
          beyondLecture: true,
          items: [
            'Look for deviation on opening, clicking (disc displacement), tender **lateral pterygoid/masseter**, and related cervical and cranial findings (temporal bone, sphenoid).',
            'Treatment includes soft tissue to masseter/temporalis, **MET for jaw opening/closing**, and counterstrain; reduce an acute anterior dislocation by pressing the molars **down and back** (thumbs wrapped).',
          ],
        },
        { type: 'slide', n: 7, caption: 'Temporalis.', identify: ['Origin in the temporal fossa', 'Insertion on the coronoid process'] },
        { type: 'slide', n: 10, caption: 'Masseter.', identify: ['Superficial and deep heads', 'Insertion on the lateral ramus'] },
        { type: 'slide', n: 12, caption: 'Lateral pterygoid and its relations.', identify: ['Upper and lower heads', 'Nerves emerging around it'] },
        { type: 'slide', n: 13, caption: 'Actions of the lateral pterygoid.', identify: ['Protraction', 'Depression'] },
        { type: 'slide', n: 14, caption: 'Medial pterygoid.', identify: ['Superficial and deep heads', 'Insertion on the medial ramus'] },
        { type: 'slide', n: 17, caption: 'Muscles of mastication from behind.', identify: ['Pterygomasseteric sling'] },
        { type: 'slide', n: 18, caption: 'Temporomandibular joint.', identify: ['Articular disc', 'Upper and lower compartments', 'Articular tubercle'] },
        { type: 'slide', n: 19, caption: 'Supports of the TMJ.', identify: ['Lateral ligament', 'Sphenomandibular ligament', 'Stylomandibular ligament'] },
        { type: 'slide', n: 20, caption: 'Movements at the TMJ.', identify: ['Hinge in the lower compartment', 'Gliding in the upper compartment'] },
      ],
    },

    {
      id: 'itf',
      title: 'Infratemporal fossa: maxillary artery and pterygoid plexus',
      nodes: [
        {
          type: 'table',
          title: 'Boundaries and connections',
          head: ['Boundary', 'Formed by'],
          rows: [
            ['**Lateral**', 'Medial surface of the **ramus** of the mandible'],
            ['**Medial**', '**Lateral pterygoid plate** and lateral wall of the pharynx'],
            ['**Anterior**', 'Posterior surface of the **maxilla** (with the pterygomaxillary fissure)'],
            ['**Posterior**', 'Tympanic plate, **mastoid and styloid** processes'],
            ['**Roof**', 'Infratemporal surface of the **greater wing of sphenoid** (**foramen ovale, foramen spinosum**)'],
            ['**Floor**', 'None: continuous with the tissue spaces of the neck beside the pharynx'],
          ],
          caption: 'Connections: **middle cranial fossa** (foramen ovale), **temporal fossa** (deep to the zygomatic arch), **pterygopalatine fossa** (pterygomaxillary fissure, anteromedially), **orbit** (inferior orbital fissure), neck (below).',
        },
        {
          type: 'list',
          title: 'Contents',
          items: [
            'Muscles: **temporalis tendon**, **medial and lateral pterygoids**. Ligament: **sphenomandibular**.',
            'Vessels: **maxillary artery** and branches; **pterygoid venous plexus**.',
            'Nerves: **V3** and branches, **chorda tympani** (VII), **lesser petrosal** (IX), **otic ganglion**.',
          ],
        },
        { type: 'svg', title: 'Maxillary artery', svg: maxSvg },
        {
          type: 'table',
          head: ['Part', 'Branches'],
          rows: [
            ['**1st (mandibular)**: before lateral pterygoid; branches **enter bone**', '**Middle meningeal** (**foramen spinosum** → dura; anterior/posterior divisions behind the pterion), **inferior alveolar** (mandibular canal → lower teeth → **mental** branch), **accessory meningeal** (foramen ovale; main supply of the **trigeminal ganglion**), **deep auricular** (EAM, TMJ), **anterior tympanic** (squamotympanic fissure → eardrum)'],
            ['**2nd (pterygoid)**: on lateral pterygoid; **no foramina**', '**Deep temporal**, **masseteric**, **pterygoid** (×2), **buccal**: the muscles of mastication and the buccinator area'],
            ['**3rd (pterygopalatine)**: in the PPF; branches follow the **pterygopalatine ganglion** branches', '**Posterior superior alveolar**, **infraorbital** (→ anterior superior alveolar), **descending palatine** (→ greater and lesser palatine), **pharyngeal**, **artery of the pterygoid canal**, **sphenopalatine** ("**PID PAS**")'],
          ],
          caption: 'The **larger** terminal branch of the ECA (arises in the parotid); winds around the **mandibular neck**, passes between the neck and the **sphenomandibular ligament**, then between the **two heads of lateral pterygoid**, and through the **pterygomaxillary fissure** into the PPF. Supplies the deep face and the **cranial dura**.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Sphenopalatine artery and epistaxis',
          beyondLecture: true,
          items: [
            '**Posterior epistaxis** (older patients, hypertension, heavy bleeding into the throat) usually comes from the **sphenopalatine artery**.',
            '**Anterior epistaxis** (most nosebleeds, children) comes from **Kiesselbach plexus** on the anterior septum (sphenopalatine, anterior ethmoidal, greater palatine, superior labial).',
          ],
        },
        {
          type: 'list',
          title: 'Pterygoid venous plexus',
          items: [
            'Network of small veins around and within **lateral pterygoid**; tributaries match the maxillary artery branches, plus the **deep facial vein**.',
            'Drains into the short **maxillary vein** (deep to the mandibular neck) → joins the superficial temporal vein in the parotid → **retromandibular vein**.',
            'Connected to the **cavernous sinus** directly by an emissary vein through the **foramen ovale** and indirectly via the **inferior ophthalmic vein** (through the inferior orbital fissure): **facial infection can reach the cavernous sinus**.',
            'Connected to the facial vein via the **deep facial vein** (alternate drainage if the maxillary vein is blocked).',
            'Acts as a "**peripheral heart**": lateral pterygoid contraction (chewing, talking) pumps blood out of the plexus.',
          ],
        },
        { type: 'slide', n: 22, caption: 'Infratemporal fossa.', identify: ['Ramus of the mandible', 'Lateral pterygoid plate', 'Foramen ovale and spinosum'] },
        { type: 'slide', n: 23, caption: 'Connections of the infratemporal fossa.', identify: ['Foramen ovale', 'Pterygomaxillary fissure', 'Inferior orbital fissure'] },
        { type: 'slide', n: 24, caption: 'Contents of the infratemporal fossa.', identify: ['Pterygoid muscles', 'Maxillary artery', 'V3 branches'] },
        { type: 'slide', n: 25, caption: 'Course of the maxillary artery.', identify: ['Three parts around lateral pterygoid'] },
        { type: 'slide', n: 26, caption: 'Branches of the 1st part.', identify: ['Middle meningeal through foramen spinosum', 'Inferior alveolar'] },
        { type: 'slide', n: 27, caption: 'Branches of the 2nd part.', identify: ['Muscular branches'] },
        { type: 'slide', n: 29, caption: 'Pterygoid venous plexus.', identify: ['Plexus around lateral pterygoid', 'Maxillary vein'] },
        { type: 'slide', n: 30, caption: 'Connections of the pterygoid plexus.', identify: ['Cavernous sinus', 'Deep facial vein'] },
      ],
    },

    {
      id: 'v3',
      title: 'Mandibular nerve, otic ganglion and nerve blocks',
      nodes: [
        { type: 'svg', title: 'Branches of V3', svg: v3Svg },
        {
          type: 'table',
          head: ['Group', 'Branch', 'Supplies'],
          rows: [
            ['**Trunk**', '**Nerve to medial pterygoid**', '**Medial pterygoid, tensor veli palatini, tensor tympani**'],
            ['**Trunk**', '**Nervus spinosus** (sensory)', 'Dura of the middle cranial fossa'],
            ['**Anterior division**', '**Masseteric**, **deep temporal**, **n. to lateral pterygoid**', 'Masseter, temporalis, lateral pterygoid'],
            ['**Anterior division**', '**Buccal** (pure sensory)', 'Skin and mucosa over **buccinator**'],
            ['**Posterior division**', '**Auriculotemporal**', 'Two roots **encircle the middle meningeal artery**; skin of the temple and auricle; carries **otic ganglion** fibers to the **parotid**'],
            ['**Posterior division**', '**Lingual**', 'General sensation, **anterior 2/3 of the tongue**; carries the **chorda tympani** (taste, anterior 2/3)'],
            ['**Posterior division**', '**Inferior alveolar** (mixed)', 'Gives the **nerve to mylohyoid** (mylohyoid, anterior digastric) before the mandibular foramen; then the **lower teeth**; exits the mental foramen as the **mental nerve** (chin, lower lip)'],
          ],
          caption: 'V3 is the largest division of CN V; leaves the skull through the **foramen ovale** as a short trunk between **lateral pterygoid and tensor veli palatini**, then divides into a small **anterior** (mostly motor) and a large **posterior** (mostly sensory) division.',
        },
        {
          type: 'table',
          title: 'Otic ganglion and chorda tympani',
          head: ['Structure', 'Details'],
          rows: [
            ['**Otic ganglion**', 'Small parasympathetic ganglion **just below the foramen ovale**; lateral: **V3 trunk**; medial: cartilaginous **auditory tube**; posterior: **middle meningeal a.** Preganglionic fibers arrive in the **lesser petrosal nerve (IX)**; postganglionic fibers ride the **auriculotemporal** nerve to the **parotid**'],
            ['**Chorda tympani**', 'Branch of **CN VII** (special sensory **taste** + preganglionic parasympathetic to the submandibular ganglion); joins the **lingual nerve** to reach the **anterior 2/3 of the tongue**; passes near the otic ganglion'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Where the chorda tympani branches',
          items: [
            'The slide says the chorda tympani arises "inside the **internal ear** cavity." It actually leaves the facial nerve in the **facial canal**, crosses the **middle ear** (over the tympanic membrane, by the malleus), and exits through the **petrotympanic fissure** into the infratemporal fossa.',
          ],
        },
        {
          type: 'table',
          title: 'Nerve blocks and injuries',
          head: ['Procedure / injury', 'Anatomy and effect'],
          rows: [
            ['**Mandibular nerve block**', 'Anesthetic near V3 as it enters the infratemporal fossa: numbs the **auriculotemporal, inferior alveolar, lingual and buccal** territories'],
            ['**Inferior alveolar nerve block**', 'Anesthetic around the **mandibular foramen** (medial ramus): all **lower teeth to the midline**, plus the **lower lip, labial gingiva and chin** (mental branch)'],
            ['**Lingual nerve injury**', 'Most often from **third molar extraction**: numbness/paresthesia of the anterior tongue, sometimes **altered taste** (chorda tympani), tongue biting, trouble chewing'],
          ],
        },
        { type: 'slide', n: 32, caption: 'Branches from the V3 trunk and anterior division.', identify: ['Nerve to medial pterygoid', 'Masseteric and deep temporal nerves', 'Buccal nerve'] },
        { type: 'slide', n: 33, caption: 'Branches of the posterior division.', identify: ['Auriculotemporal around the middle meningeal artery', 'Lingual with chorda tympani', 'Inferior alveolar'] },
        { type: 'slide', n: 36, caption: 'Otic ganglion and chorda tympani.', identify: ['Otic ganglion below foramen ovale', 'Lesser petrosal nerve', 'Chorda tympani joining lingual'] },
      ],
    },

    {
      id: 'ppf',
      title: 'Pterygopalatine fossa',
      nodes: [
        {
          type: 'list',
          items: [
            'Small inverted-teardrop space **behind the apex of the orbit**, narrowing down toward the hard palate: the **neurovascular crossroads** between orbit, nasal cavity, nasopharynx, oral cavity and infratemporal fossa.',
            'Boundaries: **anterior** = back of the **maxillary sinus**; **posterior** = **pterygoid process** of sphenoid; **medial** = **perpendicular plate of the palatine bone**; **lateral** = open to the infratemporal fossa (pterygomaxillary fissure); **superior** = small part of the greater wing of sphenoid.',
            'Contents: **3rd part of the maxillary artery** and its veins, **maxillary nerve (V2)**, **pterygopalatine ganglion**.',
          ],
        },
        {
          type: 'table',
          title: 'Openings of the pterygopalatine fossa',
          head: ['Opening', 'Leads to', 'Transmits'],
          rows: [
            ['**Foramen rotundum**', 'Middle cranial fossa', '**Maxillary nerve (V2)**'],
            ['**Pterygoid canal**', 'Foramen lacerum', '**Nerve** (greater + deep petrosal), artery and vein of the pterygoid canal'],
            ['**Inferior orbital fissure**', 'Orbit', 'Infraorbital vessels, zygomatic and orbital branches of V2'],
            ['**Pharyngeal canal**', 'Nasopharynx', 'Pharyngeal branches of V2 and the maxillary a.'],
            ['**Greater and lesser palatine canals**', 'Hard and soft palate', 'Descending palatine vessels, greater and lesser palatine nerves'],
            ['**Sphenopalatine foramen**', 'Nasal cavity', '**Sphenopalatine vessels**, **nasopalatine nerve**'],
            ['**Pterygomaxillary fissure**', 'Infratemporal fossa', 'Terminal **maxillary artery**, posterior superior alveolar nerve'],
          ],
        },
        {
          type: 'table',
          title: 'Maxillary nerve (V2)',
          head: ['Where', 'Branches'],
          rows: [
            ['**Course**', 'Pure sensory; trigeminal ganglion → **foramen rotundum** → PPF → **inferior orbital fissure** → floor of the orbit → **infraorbital foramen** as the **infraorbital nerve**'],
            ['**In the fossa**', '**Zygomatic nerve** (→ zygomaticofacial and **zygomaticotemporal**, which carries postganglionic secretomotor fibers toward the **lacrimal gland**), **posterior superior alveolar**, **two ganglionic branches** (suspend the ganglion)'],
            ['**Outside the fossa**', '**Infraorbital** → **middle** and **anterior superior alveolar** nerves'],
          ],
        },
        {
          type: 'table',
          title: 'Pterygopalatine (sphenopalatine, Meckel) ganglion',
          head: ['Fiber type', 'Source', 'Synapse?'],
          rows: [
            ['**Preganglionic parasympathetic**', 'Superior salivatory nucleus → **greater petrosal nerve (CN VII)** → nerve of the pterygoid canal', '**Yes** (the only fibers that synapse)'],
            ['**Postganglionic sympathetic**', '**Superior cervical ganglion** → internal carotid plexus → **deep petrosal nerve** → nerve of the pterygoid canal', 'No: pass through'],
            ['**Sensory**', '**V2** via the ganglionic branches', 'No: pass through'],
          ],
          caption: 'Largest of the four parasympathetic ganglia of the head; hangs from V2 near the sphenopalatine foramen. Branches: **greater palatine**, **lesser palatine**, **posterior superior/inferior lateral nasal**, **nasopalatine**, **pharyngeal**, **orbital**. Targets: **lacrimal gland** and mucous glands of the **nose, palate and pharynx**.',
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Hay fever and the pterygopalatine ganglion',
          items: [
            '**Allergic rhinitis** produces **nasal congestion, runny nose, sneezing**, itching and **tearing** with allergic conjunctivitis: exactly the glands driven by the pterygopalatine ganglion.',
            'Beyond lecture: a lesion of the **greater petrosal nerve** (or proximal CN VII) gives a **dry eye and dry nose** on that side; **cluster headache** involves this pathway (ipsilateral tearing and rhinorrhea), and sphenopalatine ganglion blocks are used to treat it.',
          ],
        },
        { type: 'slide', n: 37, caption: 'Pterygopalatine fossa.', identify: ['Behind the maxilla', 'Pterygoid process', 'Perpendicular plate of palatine'] },
        { type: 'slide', n: 38, caption: 'Connections of the pterygopalatine fossa.', identify: ['Foramen rotundum', 'Pterygoid canal', 'Sphenopalatine foramen'] },
        { type: 'slide', n: 40, caption: '3rd part of the maxillary artery.', identify: ['Posterior superior alveolar', 'Infraorbital', 'Descending palatine', 'Sphenopalatine'] },
        { type: 'slide', n: 42, caption: 'Branches of the maxillary nerve.', identify: ['Zygomatic nerve', 'Posterior superior alveolar nerve', 'Infraorbital nerve'] },
        { type: 'slide', n: 43, caption: 'Pterygopalatine ganglion.', identify: ['Greater petrosal nerve', 'Deep petrosal nerve', 'Nerve of the pterygoid canal'] },
        { type: 'slide', n: 44, caption: 'Branches of the pterygopalatine ganglion.', identify: ['Greater and lesser palatine', 'Nasopalatine', 'Pharyngeal'] },
        { type: 'slide', n: 46, caption: 'Structures passing through the openings of the fossa.', identify: ['Summary table'] },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'Which bones meet at the pterion?',
      choices: [
        { text: 'Frontal, parietal, occipital, temporal', why: 'Occipital is posterior.' },
        { text: 'Frontal, parietal, squamous temporal, greater wing of sphenoid', why: 'Correct.' },
        { text: 'Parietal, temporal, occipital, mastoid', why: 'Asterion region.' },
        { text: 'Frontal, zygomatic, maxilla, sphenoid', why: 'No.' },
        { text: 'Nasal, frontal, maxilla, lacrimal', why: 'No.' },
      ],
      answer: 1,
      explanation: 'H-shaped **pterion** in the floor of the temporal fossa.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Temporalis inserts on the ___ and its posterior fibers ___ the mandible.',
      choices: [
        { text: 'Condylar neck; depress', why: 'Lateral pterygoid.' },
        { text: 'Coronoid process; retract', why: 'Correct.' },
        { text: 'Angle; protract', why: 'No.' },
        { text: 'Lateral ramus; protract', why: 'Masseter.' },
        { text: 'Medial ramus; elevate', why: 'Medial pterygoid.' },
      ],
      answer: 1,
      explanation: 'Temporalis → **coronoid**; elevates; posterior fibers **retract**.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which muscle of mastication depresses (opens) the mandible?',
      choices: [
        { text: 'Masseter', why: 'Elevates.' },
        { text: 'Temporalis', why: 'Elevates.' },
        { text: 'Medial pterygoid', why: 'Elevates.' },
        { text: 'Lateral pterygoid', why: 'Correct.' },
        { text: 'Buccinator', why: 'Facial expression.' },
      ],
      answer: 3,
      explanation: '**Lateral pterygoid** protracts and depresses; the other three close.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'The articular surfaces of the TMJ are covered by:',
      choices: [
        { text: 'Hyaline cartilage', why: 'Lecture: none in the TMJ.' },
        { text: 'Fibrocartilage', why: 'Correct.' },
        { text: 'Elastic cartilage', why: 'No.' },
        { text: 'Synovial membrane', why: 'Lines non-articular surfaces.' },
        { text: 'Periosteum', why: 'No.' },
      ],
      answer: 1,
      explanation: 'TMJ: **fibrocartilage**, no hyaline cartilage.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Gliding movements (protraction/retraction) of the TMJ occur mainly in the:',
      choices: [
        { text: 'Lower compartment', why: 'Hinge.' },
        { text: 'Upper compartment', why: 'Correct.' },
        { text: 'Both equally', why: 'No.' },
        { text: 'Neither; at the disc only', why: 'No.' },
        { text: 'Sphenomandibular ligament', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Upper = **gliding**; lower = **hinge**.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The middle meningeal artery enters the skull through the:',
      choices: [
        { text: 'Foramen ovale', why: 'Accessory meningeal, V3.' },
        { text: 'Foramen spinosum', why: 'Correct.' },
        { text: 'Foramen rotundum', why: 'V2.' },
        { text: 'Foramen lacerum', why: 'No.' },
        { text: 'Carotid canal', why: 'ICA.' },
      ],
      answer: 1,
      explanation: 'Middle meningeal (1st part of maxillary) → **foramen spinosum**.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Branches from which part of the maxillary artery do NOT enter bony foramina?',
      choices: [
        { text: '1st (mandibular)', why: 'Enter bone.' },
        { text: '2nd (pterygoid)', why: 'Correct.' },
        { text: '3rd (pterygopalatine)', why: 'Enter foramina.' },
        { text: 'All enter foramina', why: 'No.' },
        { text: 'None enter foramina', why: 'No.' },
      ],
      answer: 1,
      explanation: '2nd part: **muscular branches** only.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'The nerve to mylohyoid is a branch of the:',
      choices: [
        { text: 'Lingual nerve', why: 'No.' },
        { text: 'Inferior alveolar nerve', why: 'Correct.' },
        { text: 'Buccal nerve', why: 'Sensory.' },
        { text: 'Auriculotemporal nerve', why: 'No.' },
        { text: 'Facial nerve', why: 'Posterior digastric.' },
      ],
      answer: 1,
      explanation: 'Given off by the **inferior alveolar** before the mandibular foramen.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Taste fibers from the anterior two-thirds of the tongue reach the brain via the chorda tympani, which joins which nerve in the infratemporal fossa?',
      choices: [
        { text: 'Inferior alveolar', why: 'No.' },
        { text: 'Lingual', why: 'Correct.' },
        { text: 'Buccal', why: 'No.' },
        { text: 'Hypoglossal', why: 'Motor.' },
        { text: 'Glossopharyngeal', why: 'Posterior 1/3.' },
      ],
      answer: 1,
      explanation: 'Chorda tympani (VII) rides the **lingual nerve**.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Preganglionic parasympathetic fibers reach the otic ganglion via the:',
      choices: [
        { text: 'Greater petrosal nerve (VII)', why: 'Pterygopalatine ganglion.' },
        { text: 'Lesser petrosal nerve (IX)', why: 'Correct.' },
        { text: 'Chorda tympani', why: 'Submandibular ganglion.' },
        { text: 'Deep petrosal nerve', why: 'Sympathetic.' },
        { text: 'Auriculotemporal nerve', why: 'Postganglionic carrier.' },
      ],
      answer: 1,
      explanation: 'IX → tympanic → **lesser petrosal** → otic ganglion → auriculotemporal → parotid.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which fibers synapse in the pterygopalatine ganglion?',
      choices: [
        { text: 'Sympathetic fibers from the deep petrosal nerve', why: 'Pass through.' },
        { text: 'Sensory fibers from V2', why: 'Pass through.' },
        { text: 'Preganglionic parasympathetic fibers from the greater petrosal nerve', why: 'Correct.' },
        { text: 'Motor fibers to the muscles of mastication', why: 'No.' },
        { text: 'All of these', why: 'Only parasympathetic.' },
      ],
      answer: 2,
      explanation: 'Only the **greater petrosal (VII)** preganglionic fibers synapse.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'The pterygopalatine fossa communicates with the nasal cavity through the:',
      choices: [
        { text: 'Foramen rotundum', why: 'Middle cranial fossa.' },
        { text: 'Pterygomaxillary fissure', why: 'Infratemporal fossa.' },
        { text: 'Sphenopalatine foramen', why: 'Correct.' },
        { text: 'Inferior orbital fissure', why: 'Orbit.' },
        { text: 'Greater palatine canal', why: 'Palate.' },
      ],
      answer: 2,
      explanation: '**Sphenopalatine foramen**: sphenopalatine vessels, nasopalatine nerve.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'After a huge yawn, a 30-year-old cannot close her mouth; the jaw is fixed open and there is a hollow in front of each ear. What has happened?',
      choices: [
        { text: 'Posterior dislocation of the TMJ', why: 'Prevented by the lateral ligament/tympanic plate.' },
        { text: 'Bilateral anterior dislocation: condyles slipped in front of the articular tubercles', why: 'Correct.' },
        { text: 'Masseter spasm (trismus)', why: 'Mouth would be closed.' },
        { text: 'Mandibular nerve palsy', why: 'No.' },
        { text: 'Disc displacement without reduction', why: 'Limited opening, not stuck open.' },
      ],
      answer: 1,
      explanation: 'Excessive **lateral pterygoid** pull carries the condyles **anterior to the articular tubercles**; mouth stays open.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'After an inferior alveolar nerve block for a lower molar filling, the patient\'s lower lip and chin on that side are numb. Why are the lip and chin affected?',
      choices: [
        { text: 'The buccal nerve was blocked', why: 'Cheek.' },
        { text: 'The mental nerve is the continuation of the inferior alveolar nerve', why: 'Correct.' },
        { text: 'The facial nerve was blocked', why: 'Would cause weakness.' },
        { text: 'The great auricular was blocked', why: 'Angle of jaw.' },
        { text: 'The auriculotemporal was blocked', why: 'Temple.' },
      ],
      answer: 1,
      explanation: 'The IAN supplies the lower teeth, then exits as the **mental nerve** (lower lip, chin).',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'After a difficult lower third molar extraction, a 24-year-old has numbness of the right anterior tongue and food tastes different on that side. Which nerve was injured, and why is taste affected?',
      choices: [
        { text: 'Hypoglossal; it carries taste', why: 'Motor only.' },
        { text: 'Lingual; the chorda tympani (taste) travels with it', why: 'Correct.' },
        { text: 'Inferior alveolar; it supplies taste buds', why: 'No.' },
        { text: 'Glossopharyngeal; anterior 2/3', why: 'Posterior 1/3.' },
        { text: 'Buccal; cheek', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lingual nerve lies close to the 3rd molar; it carries **chorda tympani** taste fibers.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 19-year-old is struck on the side of the head with a baseball, is briefly unconscious, then talks normally for an hour before becoming drowsy with a dilated ipsilateral pupil. CT shows a lens-shaped hyperdense collection under the temporal bone. Which vessel is bleeding?',
      choices: [
        { text: 'Bridging veins', why: 'Subdural, crescent.' },
        { text: 'Middle meningeal artery (deep to the pterion)', why: 'Correct.' },
        { text: 'Superficial temporal artery', why: 'Extracranial.' },
        { text: 'Basilar artery', why: 'No.' },
        { text: 'Cavernous sinus', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Pterion fracture → **middle meningeal artery** → **epidural hematoma** with a lucid interval.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A patient with a dental abscess develops facial swelling, then proptosis and ophthalmoplegia. Besides the facial vein route, through which deep venous pathway can infection from the infratemporal region reach the cavernous sinus?',
      choices: [
        { text: 'Pterygoid plexus → emissary vein through foramen ovale / inferior ophthalmic vein', why: 'Correct.' },
        { text: 'Retromandibular → external jugular vein', why: 'Away from the brain.' },
        { text: 'Lingual vein → IJV', why: 'No.' },
        { text: 'Occipital emissary veins', why: 'Posterior.' },
        { text: 'Vertebral venous plexus', why: 'No.' },
      ],
      answer: 0,
      explanation: '**Pterygoid plexus** links to the cavernous sinus via the **foramen ovale** emissary and the **inferior ophthalmic** vein.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'After a skull base tumor resection, a 50-year-old has a persistently dry right eye and dry right nostril, but normal facial movement. Which nerve was most likely injured?',
      choices: [
        { text: 'Lesser petrosal', why: 'Parotid.' },
        { text: 'Greater petrosal', why: 'Correct.' },
        { text: 'Chorda tympani', why: 'Taste, submandibular.' },
        { text: 'Deep petrosal', why: 'Sympathetic.' },
        { text: 'Zygomatic branch of VII', why: 'Motor.' },
      ],
      answer: 1,
      explanation: '**Greater petrosal** → pterygopalatine ganglion → **lacrimal and nasal glands**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 72-year-old hypertensive man has heavy bleeding from the nose that runs down his throat despite anterior packing. Which artery is most likely the source?',
      choices: [
        { text: 'Anterior ethmoidal', why: 'Superior/anterior.' },
        { text: 'Sphenopalatine', why: 'Correct.' },
        { text: 'Superior labial', why: 'Kiesselbach, anterior.' },
        { text: 'Facial', why: 'External.' },
        { text: 'Lingual', why: 'Tongue.' },
      ],
      answer: 1,
      explanation: '**Posterior epistaxis**: **sphenopalatine** (3rd part of the maxillary artery, through the sphenopalatine foramen).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A patient with a right V3 lesion (e.g., from a skull base tumor at the foramen ovale) opens his mouth. To which side does the jaw deviate, and why?',
      choices: [
        { text: 'Left; the left lateral pterygoid is weak', why: 'Left is normal.' },
        { text: 'Right; the intact left lateral pterygoid pushes the jaw toward the paralyzed side', why: 'Correct.' },
        { text: 'No deviation', why: 'There is deviation.' },
        { text: 'Left; the right masseter pulls', why: 'Masseter is paralyzed.' },
        { text: 'Right; the right temporalis is overactive', why: 'Paralyzed.' },
      ],
      answer: 1,
      explanation: 'Lateral pterygoid **pushes to the opposite side**; with right paralysis the jaw swings **to the right** (also wasting and numbness in V3).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c9',
      stem:
        'A 26-year-old with seasonal allergies has sneezing, a runny nose and watery, itchy eyes every spring. Which ganglion\'s parasympathetic output drives the nasal secretions and tearing?',
      choices: [
        { text: 'Ciliary', why: 'Pupil, accommodation.' },
        { text: 'Otic', why: 'Parotid.' },
        { text: 'Pterygopalatine (sphenopalatine)', why: 'Correct.' },
        { text: 'Submandibular', why: 'Submandibular/sublingual glands.' },
        { text: 'Superior cervical', why: 'Sympathetic.' },
      ],
      answer: 2,
      explanation: 'Lecture: **hay fever** symptoms map to the **pterygopalatine ganglion** targets (lacrimal and nasal glands).',
      omm: false,
    },
  ],
}
