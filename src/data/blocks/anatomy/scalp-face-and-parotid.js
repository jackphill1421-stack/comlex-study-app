// Source: ANATOMY/Scalp, Face and parotid (with voice over).pptx — Dr. A. Imam, MD, PhD (61 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const scalpSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five layers of the scalp, with the subgaleal danger space, an emissary vein, and where subgaleal and subperiosteal blood collects">
<style>
.sp-t{fill:var(--ink);font-size:13px;font-weight:700}
.sp-s{fill:var(--muted);font-size:11px}
.sp-b{fill:var(--ink);font-size:12px;font-weight:700}
.sp-ln{stroke:var(--muted);stroke-width:1}
</style>
<text class="sp-t" x="250" y="18" text-anchor="middle">Layers of the scalp (S-C-A-L-P)</text>
<rect x="20" y="28" width="460" height="28" fill="var(--fill5)" stroke="var(--line)"/>
<text class="sp-b" x="30" y="47">S  Skin</text><text class="sp-s" x="150" y="47">thick, hair, sebaceous glands (cysts)</text>
<rect x="20" y="56" width="460" height="32" fill="var(--fill2)" stroke="var(--line)"/>
<text class="sp-b" x="30" y="77">C  Connective tissue (dense)</text><text class="sp-s" x="250" y="77">vessels + nerves held open → bleeds</text>
<rect x="20" y="88" width="460" height="26" fill="var(--fill1)" stroke="var(--c3)" stroke-width="1.5"/>
<text class="sp-b" x="30" y="106">A  Aponeurosis (galea)</text><text class="sp-s" x="230" y="106">joins frontal + occipital bellies</text>
<rect x="20" y="114" width="460" height="46" fill="var(--paper)" stroke="var(--c2)" stroke-width="2" stroke-dasharray="6 3"/>
<text class="sp-b" x="30" y="134" fill="var(--c2)">L  Loose areolar tissue</text>
<text class="sp-s" x="30" y="150">"DANGER SPACE": emissary veins</text>
<rect x="20" y="160" width="270" height="18" fill="var(--fill4)" stroke="var(--line)"/>
<rect x="306" y="160" width="174" height="18" fill="var(--fill4)" stroke="var(--line)"/>
<text class="sp-b" x="30" y="174">P  Pericranium</text>
<rect x="20" y="178" width="270" height="48" fill="var(--fill1)" stroke="var(--ink)" stroke-width="1"/>
<rect x="306" y="178" width="174" height="48" fill="var(--fill1)" stroke="var(--ink)" stroke-width="1"/>
<text class="sp-s" x="30" y="206">bone (diploë with diploic veins)</text>
<text class="sp-s" x="298" y="242" text-anchor="middle">suture</text>
<rect x="20" y="226" width="460" height="22" fill="var(--fill3)" stroke="var(--line)"/>
<text class="sp-s" x="30" y="241">dura + dural venous sinus</text>
<line x1="380" y1="120" x2="380" y2="236" stroke="var(--c1)" stroke-width="4"/>
<text class="sp-s" x="388" y="140">emissary vein</text>
<text class="sp-s" x="388" y="154">(valveless)</text>
<ellipse cx="300" cy="137" rx="40" ry="12" fill="var(--c2)" opacity="0.55"/>
<ellipse cx="240" cy="186" rx="40" ry="9" fill="var(--c6)" opacity="0.6"/>
<line class="sp-ln" x1="340" y1="137" x2="496" y2="128"/>
<text class="sp-b" x="500" y="124" fill="var(--c2)">Subgaleal hemorrhage</text>
<text class="sp-s" x="500" y="138">in the loose layer;</text>
<text class="sp-s" x="500" y="152">CROSSES sutures,</text>
<text class="sp-s" x="500" y="166">can reach the eyelids</text>
<line class="sp-ln" x1="280" y1="186" x2="496" y2="208"/>
<text class="sp-b" x="500" y="204" fill="var(--c6)">Cephalohematoma</text>
<text class="sp-s" x="500" y="218">under the pericranium;</text>
<text class="sp-s" x="500" y="232">STOPS at sutures</text>
<text class="sp-s" x="500" y="246">(instrumental delivery)</text>
<text class="sp-s" x="20" y="272">S, C and A move together as the "scalp proper"; infection in L can spread through emissary veins to the dural sinuses.</text>
</svg>`

const viiSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Facial nerve leaving the stylomastoid foramen and splitting into five branches within the parotid gland">
<style>
.f7-t{fill:var(--ink);font-size:13px;font-weight:700}
.f7-s{fill:var(--muted);font-size:11px}
.f7-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.f7-n{fill:none;stroke:var(--c4);stroke-width:3.5;stroke-linecap:round}
</style>
<text class="f7-t" x="340" y="18" text-anchor="middle">Facial nerve outside the skull (right side, front →)</text>
<ellipse cx="230" cy="160" rx="76" ry="104" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2" opacity="0.8"/>
<text class="f7-s" x="230" y="250" text-anchor="middle">PAROTID</text>
<circle cx="90" cy="160" r="8" fill="var(--ink)"/>
<text class="f7-s" x="90" y="186" text-anchor="middle">stylomastoid</text>
<text class="f7-s" x="90" y="200" text-anchor="middle">foramen</text>
<path class="f7-n" d="M98,160 L200,160"/>
<path class="f7-n" d="M110,158 C96,130 80,104 60,80"/>
<text class="f7-s" x="20" y="64">posterior auricular</text>
<text class="f7-s" x="20" y="78">→ occipital belly</text>
<path class="f7-n" d="M200,160 C260,110 330,70 420,44"/>
<path class="f7-n" d="M200,160 C270,130 340,104 430,94"/>
<path class="f7-n" d="M200,160 C280,156 360,150 440,146"/>
<path class="f7-n" d="M200,160 C270,190 350,210 430,204"/>
<path class="f7-n" d="M200,160 C250,220 320,260 420,268"/>
<text class="f7-b" x="428" y="40">Temporal</text>
<text class="f7-s" x="500" y="40">frontalis, upper orbicularis oculi</text>
<text class="f7-b" x="438" y="98">Zygomatic</text>
<text class="f7-s" x="510" y="98">orbicularis oculi (closure)</text>
<text class="f7-b" x="448" y="150">Buccal</text>
<text class="f7-s" x="500" y="150">buccinator, upper lip, nose</text>
<text class="f7-b" x="438" y="208">(Marginal) mandibular</text>
<text class="f7-s" x="438" y="222">lower lip, chin</text>
<text class="f7-b" x="428" y="272">Cervical</text>
<text class="f7-s" x="490" y="272">platysma</text>
<text class="f7-s" x="20" y="286">Inside the parotid, deep → superficial: ECA · retromandibular vein · facial nerve (most superficial)</text>
</svg>`

export default {
  summary: [
    '**Scalp** (superciliary arches → superior nuchal line → zygomatic arches): **S**kin, dense **C**onnective tissue (vessels and nerves held open, so wounds **bleed profusely** but heal fast), **A**poneurosis (galea; wounds **gape** only if it is cut transversely), **L**oose areolar tissue (**danger space**: **valveless emissary veins** to diploic veins and **dural sinuses**), **P**ericranium. **Subgaleal hemorrhage** (in the loose layer; crosses sutures; can track into the eyelids = "black eye") vs **cephalohematoma** (subperiosteal; **limited by sutures**; instrumental delivery).',
    '**Scalp supply:** in front of the ear/vertex = **CN V** (supratrochlear, supraorbital (V1); zygomaticotemporal (V2); **auriculotemporal (V3)**); behind = **C2–C3** (great auricular, lesser occipital, **greater occipital (C2)**, third occipital). Arteries: **ECA** (superficial temporal, posterior auricular, occipital) and **ICA via ophthalmic** (supraorbital, supratrochlear), anastomosing at the temple and vertex. Occipitofrontalis: **CN VII**.',
    '**Muscles of facial expression** (skin insertion; all **CN VII**; **sphincters** close orifices, **dilators** open them): orbicularis oculi (palpebral = gentle, orbital = forceful closure), occipitofrontalis, corrugator; nasalis (compressor + dilator naris); **orbicularis oris**; upper and lower dilators of the mouth; **buccinator** (keeps food between the teeth; pierced by the parotid duct); platysma. **CN VII** leaves the **stylomastoid foramen**, gives the posterior auricular branch, and splits in the **parotid** into **temporal, zygomatic, buccal, mandibular, cervical**. **Bell palsy** (LMN): whole half of the face, including the forehead.',
    '**Face sensation:** **V1, V2, V3**; the **angle of the jaw** = **great auricular (C2–C3)**. **Trigeminal neuralgia**: lightning stabs, usually **V2**, from demyelination or a compressing vessel. **Zoster** most often hits **V1**. Arteries: **facial** (tortuous; crosses the mandible at the **anterior border of masseter** → labial branches → **angular**), **superficial temporal** (pulse in front of the tragus; **transverse facial**). Veins: angular → facial; superficial temporal + maxillary → **retromandibular**; anterior facial + anterior retromandibular → **common facial → IJV**. **Danger area**: the **angular vein ↔ ophthalmic veins → cavernous sinus**, and **deep facial vein → pterygoid plexus**; valveless.',
    '**Parotid:** largest salivary gland, between the mandibular ramus and SCM, in a capsule from the **investing fascia** (thick superficial lamina, so swelling is **painful**: **great auricular** nerve; **stylomandibular ligament** separates it from the submandibular gland). Inside, deep → superficial: **ECA** (→ maxillary + superficial temporal), **retromandibular vein**, **facial nerve**. **Secretomotor**: inferior salivatory nucleus → **IX** → tympanic n. → **lesser petrosal** → **otic ganglion** → **auriculotemporal** → gland. **Frey syndrome** after parotidectomy: gustatory **sweating and flushing** from misdirected parasympathetic regrowth into sweat-gland sympathetics. Lymph: lateral face → **parotid** nodes; upper lip and lateral lower lip → **submandibular**; chin and central lower lip → **submental** (**lip cancer**, usually lower lip).',
  ],

  sections: [
    {
      id: 'scalp',
      title: 'Scalp',
      nodes: [
        {
          type: 'table',
          head: ['Region', 'Limits'],
          rows: [
            ['**Face**', 'Below the superciliary arches → inferior border of the mandible; laterally the ears'],
            ['**Scalp**', 'Superciliary arches → **superior nuchal line**; laterally the zygomatic arches'],
          ],
        },
        { type: 'svg', title: 'Scalp layers and bleeding', svg: scalpSvg },
        {
          type: 'table',
          title: 'Layers',
          head: ['Layer', 'Description'],
          rows: [
            ['**Skin**', 'Very thick; many hair follicles and **sebaceous glands** (common site of **sebaceous cysts**)'],
            ['**Connective tissue**', 'Dense; anchors skin to the galea; **highly vascular**, rich in sensory and motor nerves'],
            ['**Aponeurosis (galea aponeurotica)**', 'Flat tendinous sheet joining **frontal and occipital bellies** of occipitofrontalis; freely movable over the pericranium; laterally continuous with the **temporal fascia**; behind to the superior nuchal line'],
            ['**Loose areolar tissue (subaponeurotic)**', 'Separates the galea from the pericranium; contains **emissary veins** linking scalp veins to the **diploic veins** and **intracranial venous sinuses**'],
            ['**Pericranium**', 'Periosteum of the calvaria, **fused at the sutures**'],
          ],
        },
        {
          type: 'table',
          title: 'Nerves and arteries',
          head: ['Region', 'Nerves', 'Arteries'],
          rows: [
            ['**In front of the ears and vertex**', '**Supratrochlear** (V1; forehead near midline), **supraorbital** (V1; to the vertex), **zygomaticotemporal** (V2; small area of temple), **auriculotemporal** (V3; temporal region to near the vertex)', '**Supratrochlear, supraorbital** (ophthalmic ← **ICA**); **superficial temporal** (ECA)'],
            ['**Behind the ears and vertex**', '**Great auricular** (C2–3; behind the ear), **lesser occipital** (C2–3; behind and above the ear), **greater occipital** (**C2** dorsal ramus; most of the back of the scalp), **third occipital** (C3; lower scalp)', '**Posterior auricular, occipital** (ECA)'],
          ],
          caption: 'Muscle: **occipitofrontalis** = **CN VII**. **ICA and ECA territories anastomose** at the junction of forehead and temple (above the outer end of the eyebrow) and at the vertex. Scalp wounds are very **painful** (dense innervation).',
        },
        {
          type: 'list',
          title: 'Veins',
          items: [
            'Superficial veins follow the arteries (superficial temporal, occipital, posterior auricular, supraorbital, supratrochlear).',
            'The deep temporal region drains to the **pterygoid venous plexus** (between temporalis and lateral pterygoid) → maxillary vein.',
            '**Valveless emissary veins** connect scalp veins to the diploic veins and **dural venous sinuses**.',
          ],
        },
        {
          type: 'table',
          title: 'Clinical',
          head: ['Condition', 'Anatomy'],
          rows: [
            ['**Profuse bleeding**', 'The dense **connective tissue layer** holds cut arteries open so they **cannot retract and constrict**; healing is fast because of the rich supply'],
            ['**Infection in the danger space**', 'Spreads through **emissary veins** to the dural sinuses (meningitis, sinus thrombosis); fluid can lift the outer four layers off the pericranium'],
            ['**Gaping lacerations**', 'Scalp wounds **don\'t gape unless the galea is cut transversely** (pull of frontalis/occipitalis); unrepaired transverse galeal tears → asymmetric frontalis pull, forehead deformity'],
            ['**Subgaleal hematoma**', 'Blood **above the periosteum** in the loose layer; not limited by sutures'],
            ['**Cephalohematoma**', 'Blood **beneath the periosteum**; almost always from **instrument-assisted delivery**; limited by sutures'],
            ['**Black eye (raccoon sign)**', 'The subgaleal layer continues into the loose tissue deep to **orbicularis oculi** and the upper eyelid, so blood/fluid tracks down into the lids'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Newborn scalp swellings',
          beyondLecture: true,
          items: [
            '**Caput succedaneum**: edema **above the galea** (in skin/connective tissue), crosses sutures, present at birth, resolves in days.',
            '**Cephalohematoma**: subperiosteal, **doesn\'t cross sutures**, appears hours later, can cause **jaundice** as it resorbs.',
            '**Subgaleal hemorrhage**: crosses sutures and can hold a large share of a newborn\'s blood volume → **hypovolemic shock**; associated with vacuum extraction.',
          ],
        },
        { type: 'slide', n: 4, caption: 'Limits of the scalp and face.', identify: ['Superciliary arches', 'Superior nuchal line', 'Zygomatic arch'] },
        { type: 'slide', n: 6, caption: 'Layers of the scalp.', identify: ['Skin', 'Dense connective tissue', 'Galea aponeurotica', 'Loose areolar tissue', 'Pericranium'] },
        { type: 'slide', n: 8, caption: 'Sensory innervation of the scalp.', identify: ['Supratrochlear and supraorbital', 'Auriculotemporal', 'Greater and lesser occipital'] },
        { type: 'slide', n: 9, caption: 'Arterial supply of the scalp.', identify: ['Superficial temporal', 'Occipital and posterior auricular', 'Supraorbital and supratrochlear'] },
        { type: 'slide', n: 11, caption: 'Venous drainage and emissary veins.', identify: ['Emissary veins', 'Diploic veins', 'Dural sinus'] },
        { type: 'slide', n: 12, caption: 'Danger space and scalp lacerations.', identify: ['Loose areolar layer'] },
        { type: 'slide', n: 13, caption: 'Subgaleal hemorrhage vs cephalohematoma.', identify: ['Blood above the periosteum', 'Blood beneath the periosteum'] },
      ],
    },

    {
      id: 'muscles',
      title: 'Muscles of facial expression',
      nodes: [
        {
          type: 'list',
          items: [
            'Flat muscles just under the skin of the scalp, face and neck; arise from bone and **insert into the dermis**, so they move the skin.',
            'All supplied by **branches of the facial nerve (CN VII)** (derived from the 2nd pharyngeal arch, beyond lecture).',
            'Their main job is to **open and close the facial orifices**; expressions are a side effect.',
            '**Sphincters** (circular fibers) close orifices; **dilators** (vertical or oblique fibers) open them; each sphincter is opposed by a set of dilators.',
          ],
        },
        {
          type: 'table',
          head: ['Region', 'Sphincter', 'Dilators / others'],
          rows: [
            ['**Orbit**', '**Orbicularis oculi**: **palpebral part** = gentle closure (blinking); **orbital part** = forceful closure', '**Occipitofrontalis**: frontal belly to the skin of the eyebrows; occipital belly pulls the scalp back. **Corrugator supercilii**: draws the eyebrows together (vertical frown lines)'],
            ['**Nose**', '**Compressor naris** (transverse part of nasalis: maxilla → dorsum of nose): narrows the nostrils', '**Dilator naris** (alar part: maxilla → ala): widens the nostrils'],
            ['**Mouth**', '**Orbicularis oris**: fibers forming the lips; from the maxilla and cheek muscles into lip skin and mucosa; **purses the lips** (whistling)', 'Lower: **depressor anguli oris, depressor labii inferioris, mentalis**. Upper: **risorius, zygomaticus major and minor, levator labii superioris, levator labii superioris alaeque nasi, levator anguli oris** (like spokes of a wheel)'],
            ['**Cheek**', '—', '**Buccinator**: alveolar processes of maxilla and mandible → orbicularis oris and the **modiolus**; flattens the cheek against the teeth to keep food in place (accessory to mastication); controls the **parotid duct** opening'],
            ['**Neck**', '—', '**Platysma**: from the lower border of the mandible down over the neck to the pectoral fascia; tenses/raises the neck skin; keeps the neck contour'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Frontalis action',
          items: [
            'The slide says the frontal belly "pulls the upper eyelid and opens the eye." Its standard action is to **raise the eyebrows and wrinkle the forehead** (which can help open the eyes wider); the eyelid itself is raised by **levator palpebrae superioris (CN III)** and the superior tarsal muscle (sympathetic).',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Buccinator: motor vs sensory',
          beyondLecture: true,
          items: [
            'Motor to buccinator: **buccal branch of the facial nerve (VII)**.',
            'Sensation of the skin and mucosa over it: **buccal nerve of V3**. A classic trick question.',
          ],
        },
        { type: 'slide', n: 16, caption: 'Orbicularis oculi.', identify: ['Orbital part', 'Palpebral part'] },
        { type: 'slide', n: 17, caption: 'Occipitofrontalis and corrugator supercilii.', identify: ['Frontal belly', 'Corrugator supercilii'] },
        { type: 'slide', n: 18, caption: 'Nasalis.', identify: ['Compressor naris', 'Dilator naris'] },
        { type: 'slide', n: 19, caption: 'Orbicularis oris.', identify: ['Lip sphincter'] },
        { type: 'slide', n: 20, caption: 'Dilators of the mouth.', identify: ['Zygomaticus major and minor', 'Levator labii superioris', 'Depressor anguli oris', 'Mentalis'] },
        { type: 'slide', n: 21, caption: 'Buccinator.', identify: ['Modiolus', 'Parotid duct piercing buccinator'] },
      ],
    },

    {
      id: 'nerves',
      title: 'Facial nerve, Bell palsy and sensory supply of the face',
      nodes: [
        { type: 'svg', title: 'Extracranial facial nerve', svg: viiSvg },
        {
          type: 'table',
          head: ['Branch', 'Supplies'],
          rows: [
            ['**Posterior auricular**', 'Given behind the ear (before the parotid): **occipital belly** of occipitofrontalis'],
            ['**Temporal**', '**Frontal belly** of occipitofrontalis'],
            ['**Zygomatic and buccal**', 'Muscles around the **orbit, nose and upper lip**, including **buccinator**'],
            ['**Mandibular**', 'Muscles of the **lower lip and chin**'],
            ['**Cervical**', '**Platysma**'],
          ],
          caption: 'CN VII exits the **stylomastoid foramen** (behind the TMJ), enters the **parotid**, and divides into its five terminal branches there.',
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Five branches in order',
          beyondLecture: true,
          items: [
            '"**T**o **Z**anzibar **B**y **M**otor **C**ar": **T**emporal, **Z**ygomatic, **B**uccal, **M**andibular, **C**ervical.',
          ],
        },
        {
          type: 'list',
          title: 'Bell palsy (facial nerve lesion)',
          items: [
            'Trauma or inflammation of the **extracranial** CN VII weakens or paralyzes the facial muscles; severity and duration depend on the injury.',
            'Features (one side): can\'t **smile**, **close the eye** or **raise the eyebrow**; **can\'t whistle**; **drooping mouth corner**; can\'t wrinkle the forehead; lost **blink reflex**; slurred speech; mask-like face; altered **taste**.',
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Bell sign and localizing a facial palsy',
          items: [
            'The slide lists "inability to close eyelid (**Bell\'s sign**)." Strictly, **Bell sign** is the **upward rolling of the eyeball** seen when the patient tries to close the eye and can\'t.',
            'Beyond lecture: **LMN (Bell) palsy** paralyzes the **entire half of the face, forehead included**. An **UMN** lesion (stroke) **spares the forehead** (bilateral cortical input) and affects the **contralateral lower face**.',
            'Lesions inside the facial canal can add **hyperacusis** (nerve to stapedius), **loss of taste** on the anterior 2/3 of the tongue (chorda tympani) and **dry eye** (greater petrosal, if proximal).',
          ],
        },
        {
          type: 'table',
          title: 'Sensory supply of the face',
          head: ['Nerve', 'Territory'],
          rows: [
            ['**V1 (ophthalmic)**', 'Forehead, upper eyelid, bridge and **tip of the nose**'],
            ['**V2 (maxillary)**', 'Lower eyelid, cheek, upper lip, side of the nose'],
            ['**V3 (mandibular)**', 'Lower lip, chin, lower jaw, temple (auriculotemporal)'],
            ['**Great auricular (C2–C3)**', 'Skin over the **angle of the mandible** (and parotid)'],
          ],
        },
        {
          type: 'table',
          title: 'Facial pain',
          head: ['Condition', 'Features'],
          rows: [
            ['**Trigeminal neuralgia**', 'Sudden, excruciating "**lightning**" stabs; **V2 most often**; from **demyelination** of the intracranial sensory root, sometimes **compression by an aberrant artery**'],
            ['**Herpes zoster of CN V**', 'VZV in the nerve sheaths of one division; vesicles follow that division; **V1 most often** (**herpes zoster ophthalmicus**)'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Trigeminal neuralgia duration',
          items: [
            'The slide says attacks "may last >15 min." Classic trigeminal neuralgia attacks last **a fraction of a second to about 2 minutes**, often in volleys, triggered by **touch, chewing, shaving or wind**. Long continuous pain suggests another diagnosis.',
            'Beyond lecture: first-line drug **carbamazepine**; **Hutchinson sign** (vesicles on the nose tip) in zoster means the **nasociliary branch of V1** is involved → high risk of **eye** involvement.',
          ],
        },
        { type: 'slide', n: 23, caption: 'Facial nerve and its branches.', identify: ['Stylomastoid foramen', 'Posterior auricular branch', 'Five terminal branches'] },
        { type: 'slide', n: 27, caption: 'Sensory innervation of the face.', identify: ['V1, V2, V3 territories', 'Great auricular over the angle of the jaw'] },
        { type: 'slide', n: 28, caption: 'Trigeminal neuralgia and herpes zoster of CN V.', identify: ['V2 distribution', 'Zoster ophthalmicus'] },
      ],
    },

    {
      id: 'vessels',
      title: 'Vessels and lymphatics of the face',
      nodes: [
        {
          type: 'list',
          title: 'Facial artery',
          items: [
            'From the **ECA** in the **carotid triangle**; loops through the submandibular region and climbs over the **base of the mandible** at the **anterior border of masseter** (palpable pulse).',
            'Runs toward the angle of the mouth and up beside the nose, ending as the **angular artery** at the medial canthus.',
            '**Tortuous** to allow jaw and facial movement.',
            'Branches: **submental** (first, before the face; chin), **inferior labial**, **superior labial** (upper lip, nasal tip and lower septum), **angular** (lower lid, orbicularis oculi, lacrimal sac; the only branch anastomosing with the **infraorbital a.** of the maxillary: superficial–deep link).',
          ],
        },
        {
          type: 'list',
          title: 'Other superficial arteries',
          items: [
            '**Superficial temporal artery** (terminal ECA branch): pulse felt at the **root of the zygomatic arch in front of the tragus**; gives the **transverse facial artery** (lateral lower lid, orbicularis oculi, zygomatic region, parotid gland and duct).',
            '**Infraorbital** (maxillary a.): central cheek. **Supraorbital and supratrochlear** (ophthalmic a.): forehead.',
          ],
        },
        {
          type: 'table',
          title: 'Venous drainage',
          head: ['Vein', 'Course'],
          rows: [
            ['**Angular vein**', 'Supraorbital + supratrochlear veins unite at the **medial canthus**'],
            ['**(Anterior) facial vein**', 'Continuation of the angular vein along the nose, parallel to the facial artery; below the mandible it pierces the deep fascia'],
            ['**Retromandibular vein**', '**Superficial temporal + maxillary veins** within the parotid'],
            ['**Common facial vein**', 'Anterior facial vein + **anterior division of the retromandibular** → **IJV**'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'The danger triangle of the face',
          items: [
            'Facial veins have **no valves** and connect to deep veins: the **angular vein ↔ ophthalmic veins → cavernous sinus** (at the medial canthus), and the **deep facial vein (in front of masseter) ↔ pterygoid plexus**.',
            'The danger area lies **between the angular and deep facial veins** (roughly the nose and upper lip).',
            'Squeezing an infected pimple or boil there can push infected clot backward → **thrombophlebitis** of the facial vein → **cavernous sinus thrombosis** or meningitis.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Cavernous sinus thrombosis',
          beyondLecture: true,
          items: [
            'Fever, headache, **periorbital swelling, proptosis, chemosis**.',
            'Ophthalmoplegia from **CN III, IV, VI** (VI first, as it runs free in the sinus) and **V1/V2** sensory loss; can spread to the opposite side.',
          ],
        },
        {
          type: 'table',
          title: 'Lymphatic drainage',
          head: ['Region', 'Nodes'],
          rows: [
            ['**Lateral face and scalp**', '**Superficial parotid** nodes → deep cervical'],
            ['**Upper lip and lateral lower lip**', '**Submandibular** nodes'],
            ['**Chin and central lower lip**', '**Submental** nodes'],
            ['**All**', 'Superficial ring (submental, submandibular, parotid, mastoid, occipital) → **deep cervical nodes** along the IJV → jugular trunk → thoracic duct (left) / IJV or brachiocephalic (right)'],
          ],
          caption: 'There are no nodes in the scalp or face except the parotid/buccal region.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Lip cancer',
          items: [
            '**Squamous cell carcinoma** of the lip usually involves the **lower lip**; risk factors: **sun exposure** and years of **pipe smoking**.',
            'Central lower lip, floor of mouth and tongue tip → **submental** nodes; lateral lower lip → **submandibular** nodes.',
          ],
        },
        { type: 'slide', n: 30, caption: 'Course of the facial artery.', identify: ['Crossing the mandible in front of masseter', 'Angular artery'] },
        { type: 'slide', n: 31, caption: 'Branches of the facial artery.', identify: ['Submental', 'Inferior and superior labial', 'Angular'] },
        { type: 'slide', n: 33, caption: 'Venous drainage of the face.', identify: ['Angular vein', 'Facial vein', 'Retromandibular vein', 'Common facial vein'] },
        { type: 'slide', n: 34, caption: 'Superficial–deep venous connections.', identify: ['Angular vein to ophthalmic veins', 'Deep facial vein to pterygoid plexus'] },
        { type: 'slide', n: 36, caption: 'Lymphatic drainage of the face.', identify: ['Submental', 'Submandibular', 'Parotid nodes'] },
      ],
    },

    {
      id: 'parotid',
      title: 'Parotid region',
      nodes: [
        {
          type: 'list',
          title: 'Preauricular (parotid) region',
          items: [
            'Over the **ramus and angle of the mandible** in front of the ear.',
            'Contents: **masseter**, transverse facial vessels, **auriculotemporal** and **great auricular** nerves, preauricular nodes, the **parotid gland** with its fascia and duct, and the terminal **facial nerve**.',
          ],
        },
        {
          type: 'table',
          title: 'Parotid gland',
          head: ['Feature', 'Detail'],
          rows: [
            ['**Position**', 'Largest salivary gland; wedge-shaped, **below the auricle** between the **ramus of the mandible** and **SCM**; upper end touches the external acoustic meatus'],
            ['**Capsule**', 'From the **investing layer** of deep cervical fascia, splitting between the mandibular angle and mastoid. **Superficial lamina** thick, unyielding, joins masseter fascia (**parotidomasseteric fascia**) up to the zygomatic arch. **Deep lamina** thin, to the tympanic plate and styloid; thickens as the **stylomandibular ligament** (separates parotid from submandibular gland)'],
            ['**Superficial surface**', 'Skin, superficial fascia, **great auricular** branches, parotid nodes'],
            ['**Anteromedial surface**', '**Masseter**, **ramus**, **medial pterygoid** (facial nerve trunk enters here)'],
            ['**Posteromedial surface**', '**Mastoid** (SCM, posterior digastric), **styloid** (stylohyoid, styloglossus, stylopharyngeus), **carotid sheath** (IJV, ICA, IX, X, XI, XII)'],
            ['**Anterior border**', 'Emerging: **zygomatic** and **buccal** branches of VII, **transverse facial artery**, **parotid duct** and accessory parotid, **mandibular** branch'],
            ['**Base (upper end)**', '**Superficial temporal vessels**, **auriculotemporal nerve**, **temporal** branch of VII'],
            ['**Apex (lower end)**', '**Cervical** branch of VII, divisions of the **retromandibular** vein'],
          ],
        },
        {
          type: 'table',
          title: 'Structures inside the parotid',
          head: ['Depth', 'Structure', 'Notes'],
          rows: [
            ['**Superficial**', '**Facial nerve**', 'Divides between the superficial and deep parts; five branches leave the anterior border'],
            ['**Superficial part**', '**Auriculotemporal nerve**', 'Carries **postganglionic parasympathetic** secretomotor fibers to the gland'],
            ['**Intermediate**', '**Retromandibular vein**', 'Superficial temporal + maxillary veins'],
            ['**Deep**', '**External carotid artery**', 'Splits into **maxillary** and **superficial temporal** arteries'],
          ],
          caption: 'Beyond lecture: the **parotid (Stensen) duct** crosses masseter, pierces **buccinator** and opens opposite the **upper 2nd molar**.',
        },
        {
          type: 'table',
          title: 'Innervation of the parotid',
          head: ['Type', 'Pathway'],
          rows: [
            ['**Parasympathetic (secretomotor)**', '**Inferior salivatory nucleus** → **CN IX** → **tympanic nerve (Jacobson)** → tympanic plexus → **lesser petrosal nerve** → **otic ganglion** (synapse) → **auriculotemporal nerve (V3)** → gland'],
            ['**Sympathetic**', '**Superior cervical ganglion** → plexus on the **external carotid**'],
            ['**Sensory (capsule)**', '**Great auricular nerve**: inflammation (**parotitis**) stretches the tight capsule → sharp pain, worse **chewing**'],
          ],
        },
        {
          type: 'table',
          title: 'Clinical',
          head: ['Condition', 'Anatomy'],
          rows: [
            ['**Frey (auriculotemporal) syndrome**', 'Common late complication of **parotidectomy**: severed **parasympathetic** secretomotor fibers regrow into severed **sympathetic** fibers to facial **sweat glands** → **sweating and flushing over the parotid area when eating**. Test: sweating after a lemon slice'],
            ['**Facial nerve within the gland**', 'Parotid tumors (especially malignant) and parotid surgery can damage CN VII → facial palsy'],
            ['**Parotitis (mumps)**', 'Painful parotid swelling (tight capsule, great auricular nerve)'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Parotid tumors and mumps',
          beyondLecture: true,
          items: [
            'Most parotid tumors are **benign pleomorphic adenomas** (painless, mobile, recur if incompletely excised); **facial nerve palsy** with a parotid mass suggests **malignancy** (e.g., mucoepidermoid carcinoma). **Warthin tumor** is linked to smoking.',
            '**Mumps** (paramyxovirus): bilateral parotitis; complications include **orchitis**, pancreatitis, aseptic meningitis.',
          ],
        },
        { type: 'slide', n: 38, caption: 'Preauricular region.', identify: ['Masseter', 'Parotid gland and duct', 'Branches of the facial nerve'] },
        { type: 'slide', n: 41, caption: 'Parotid fascia.', identify: ['Superficial and deep laminae', 'Stylomandibular ligament'] },
        { type: 'slide', n: 44, caption: 'Relations of the superficial surface.', identify: ['Great auricular nerve', 'Parotid nodes'] },
        { type: 'slide', n: 45, caption: 'Relations of the anteromedial surface.', identify: ['Masseter', 'Ramus', 'Medial pterygoid'] },
        { type: 'slide', n: 46, caption: 'Relations of the posteromedial surface.', identify: ['Mastoid and styloid process', 'Carotid sheath contents'] },
        { type: 'slide', n: 47, caption: 'Structures at the anterior border.', identify: ['Parotid duct', 'Transverse facial artery', 'Zygomatic and buccal branches'] },
        { type: 'slide', n: 50, caption: 'Relations of the base.', identify: ['Auriculotemporal nerve', 'Superficial temporal vessels', 'Temporal branch'] },
        { type: 'slide', n: 51, caption: 'Relations of the apex.', identify: ['Cervical branch', 'Retromandibular vein divisions'] },
        { type: 'slide', n: 52, caption: 'Structures within the parotid.', identify: ['Facial nerve (superficial)', 'Retromandibular vein (intermediate)', 'External carotid (deep)'] },
        { type: 'slide', n: 55, caption: 'Parotid duct and papilla.', identify: ['Duct crossing masseter', 'Parotid papilla'] },
        { type: 'slide', n: 57, caption: 'Nerve supply of the parotid.', identify: ['Tympanic nerve', 'Lesser petrosal nerve', 'Otic ganglion', 'Auriculotemporal nerve'] },
        { type: 'slide', n: 58, caption: 'Frey syndrome.', identify: ['Gustatory sweating over the parotid region'] },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'Which scalp layer is the "danger space," containing valveless emissary veins?',
      choices: [
        { text: 'Dense connective tissue', why: 'Vessels held open; not the danger space.' },
        { text: 'Galea aponeurotica', why: 'No.' },
        { text: 'Loose areolar tissue', why: 'Correct.' },
        { text: 'Pericranium', why: 'No.' },
        { text: 'Skin', why: 'No.' },
      ],
      answer: 2,
      explanation: 'The **loose areolar** layer: infection spreads via **emissary veins** to the dural sinuses.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Why do scalp lacerations bleed so profusely?',
      choices: [
        { text: 'The scalp has no veins', why: 'No.' },
        { text: 'The dense connective tissue holds cut vessels open so they cannot retract', why: 'Correct.' },
        { text: 'The galea compresses the vessels', why: 'No.' },
        { text: 'The pericranium is very vascular', why: 'Not the reason.' },
        { text: 'Emissary veins have valves', why: 'Valveless.' },
      ],
      answer: 1,
      explanation: 'Dense CT prevents **retraction and constriction** of cut arteries.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'A cephalohematoma differs from a subgaleal hemorrhage because it:',
      choices: [
        { text: 'Lies in the loose areolar layer', why: 'Subgaleal.' },
        { text: 'Is beneath the periosteum and limited by sutures', why: 'Correct.' },
        { text: 'Crosses suture lines', why: 'Subgaleal does.' },
        { text: 'Lies in the dense connective tissue', why: 'No.' },
        { text: 'Is always intracranial', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Cephalohematoma: **subperiosteal**, stops at sutures (pericranium fused there).',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Skin of the temple and scalp in front of the ear to near the vertex is supplied mainly by the:',
      choices: [
        { text: 'Greater occipital nerve', why: 'Back of the scalp.' },
        { text: 'Auriculotemporal nerve (V3)', why: 'Correct.' },
        { text: 'Great auricular nerve', why: 'Behind/below the ear.' },
        { text: 'Supraorbital nerve', why: 'Forehead to vertex, medial.' },
        { text: 'Facial nerve', why: 'Motor.' },
      ],
      answer: 1,
      explanation: '**Auriculotemporal (V3)**: temporal scalp anterior to the ear.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'The skin over the angle of the mandible is supplied by the:',
      choices: [
        { text: 'Mandibular division of V', why: 'Spares the angle.' },
        { text: 'Great auricular nerve (C2–C3)', why: 'Correct.' },
        { text: 'Facial nerve', why: 'Motor.' },
        { text: 'Lesser occipital nerve', why: 'Behind the ear.' },
        { text: 'Transverse cervical nerve', why: 'Anterior neck.' },
      ],
      answer: 1,
      explanation: 'The angle of the jaw is **C2–C3 (great auricular)**, a key way to spot nonorganic facial numbness (beyond lecture).',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which part of orbicularis oculi produces gentle closure of the eye (blinking)?',
      choices: [
        { text: 'Orbital part', why: 'Forceful closure.' },
        { text: 'Palpebral part', why: 'Correct.' },
        { text: 'Lacrimal part', why: 'Not described here.' },
        { text: 'Frontalis', why: 'Raises eyebrows.' },
        { text: 'Corrugator', why: 'Frowning.' },
      ],
      answer: 1,
      explanation: '**Palpebral** = gentle; **orbital** = tight closure.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'The buccinator is innervated (motor) by the:',
      choices: [
        { text: 'Buccal nerve of V3', why: 'Sensory to the cheek.' },
        { text: 'Buccal branch of the facial nerve', why: 'Correct.' },
        { text: 'Masseteric nerve', why: 'Masseter.' },
        { text: 'Hypoglossal nerve', why: 'Tongue.' },
        { text: 'Glossopharyngeal nerve', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Buccinator is a facial-expression muscle: **CN VII**.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Infection near the nose can reach the cavernous sinus because the angular vein communicates with the:',
      choices: [
        { text: 'Retromandibular vein', why: 'No.' },
        { text: 'Ophthalmic veins', why: 'Correct.' },
        { text: 'External jugular vein', why: 'No.' },
        { text: 'Superior sagittal sinus directly', why: 'No.' },
        { text: 'Pterygoid plexus only', why: 'Deep facial vein does.' },
      ],
      answer: 1,
      explanation: 'Angular ↔ **ophthalmic veins** → cavernous sinus; valveless.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'The retromandibular vein is formed by the union of the:',
      choices: [
        { text: 'Facial and lingual veins', why: 'No.' },
        { text: 'Superficial temporal and maxillary veins', why: 'Correct.' },
        { text: 'Angular and deep facial veins', why: 'No.' },
        { text: 'Posterior auricular and occipital veins', why: 'No.' },
        { text: 'Anterior and external jugular veins', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Inside the parotid: **superficial temporal + maxillary**.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Of the main structures within the parotid gland, the most superficial is the:',
      choices: [
        { text: 'External carotid artery', why: 'Deepest.' },
        { text: 'Retromandibular vein', why: 'Intermediate.' },
        { text: 'Facial nerve', why: 'Correct.' },
        { text: 'Maxillary artery', why: 'Deep.' },
        { text: 'Internal jugular vein', why: 'Outside the gland.' },
      ],
      answer: 2,
      explanation: 'Superficial → deep: **facial nerve, retromandibular vein, ECA**.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Preganglionic parasympathetic fibers to the parotid gland synapse in the:',
      choices: [
        { text: 'Submandibular ganglion', why: 'Submandibular/sublingual glands.' },
        { text: 'Pterygopalatine ganglion', why: 'Lacrimal/nasal glands.' },
        { text: 'Otic ganglion', why: 'Correct.' },
        { text: 'Ciliary ganglion', why: 'Eye.' },
        { text: 'Superior cervical ganglion', why: 'Sympathetic.' },
      ],
      answer: 2,
      explanation: 'IX → tympanic → **lesser petrosal → otic ganglion** → auriculotemporal.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Lymph from the central part of the lower lip drains first to the:',
      choices: [
        { text: 'Submandibular nodes', why: 'Lateral lower lip, upper lip.' },
        { text: 'Submental nodes', why: 'Correct.' },
        { text: 'Parotid nodes', why: 'Lateral face.' },
        { text: 'Occipital nodes', why: 'Back of scalp.' },
        { text: 'Retropharyngeal nodes', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Chin and **central lower lip → submental**.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 35-year-old woman wakes with the right side of her face drooping. She cannot close her right eye, wrinkle her right forehead or whistle, and food collects in her right cheek. Where is the lesion?',
      choices: [
        { text: 'Left motor cortex (UMN)', why: 'Would spare the forehead.' },
        { text: 'Right facial nerve (LMN), e.g., Bell palsy', why: 'Correct.' },
        { text: 'Right trigeminal nerve', why: 'Sensation/mastication.' },
        { text: 'Right oculomotor nerve', why: 'Ptosis, not inability to close.' },
        { text: 'Right hypoglossal nerve', why: 'Tongue.' },
      ],
      answer: 1,
      explanation: 'Whole half-face including the **forehead** = **LMN CN VII**; buccinator weakness traps food.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 70-year-old with a left hemispheric stroke has a drooping right mouth corner, but he can wrinkle both sides of his forehead and close both eyes. Why is the forehead spared?',
      choices: [
        { text: 'The temporal branch was not injured', why: 'Central lesion.' },
        { text: 'The upper face motor neurons receive bilateral cortical input', why: 'Correct.' },
        { text: 'Frontalis is supplied by V1', why: 'No.' },
        { text: 'The posterior auricular branch supplies frontalis', why: 'Occipitalis.' },
        { text: 'It is a parotid lesion', why: 'Would affect the forehead.' },
      ],
      answer: 1,
      explanation: 'UMN facial palsy: contralateral **lower** face only (bilateral cortical supply to the upper face).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 60-year-old woman has seconds-long electric stabs of pain in her right cheek and upper lip, triggered by brushing her teeth or a breeze. Examination is normal between attacks. Which nerve division is most likely involved?',
      choices: [
        { text: 'V1', why: 'Forehead/eye.' },
        { text: 'V2', why: 'Correct.' },
        { text: 'V3 motor root', why: 'Mastication.' },
        { text: 'Facial nerve', why: 'Motor.' },
        { text: 'Great auricular', why: 'Angle of jaw.' },
      ],
      answer: 1,
      explanation: '**Trigeminal neuralgia**: most often **V2** (cheek, upper lip); demyelination or vascular compression of the root.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 72-year-old has a painful vesicular rash on his forehead and upper eyelid on one side, with vesicles on the tip of the nose. Which division is involved, and why does the nose tip matter?',
      choices: [
        { text: 'V2; involvement of the maxillary sinus', why: 'No.' },
        { text: 'V1; the nasociliary branch also supplies the eye, so ocular involvement is likely', why: 'Correct.' },
        { text: 'V3; the auriculotemporal nerve is involved', why: 'No.' },
        { text: 'Facial nerve; Ramsay Hunt', why: 'Ear vesicles, facial palsy.' },
        { text: 'C2; occipital neuralgia', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Herpes zoster ophthalmicus (V1)**; nose-tip lesions (Hutchinson sign) predict eye involvement.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A teenager squeezes a pimple beside his nose. Days later he has fever, severe headache, a swollen bulging eye and double vision. Which venous pathway spread the infection?',
      choices: [
        { text: 'Facial vein → common facial → IJV', why: 'Away from the brain.' },
        { text: 'Angular vein → ophthalmic veins → cavernous sinus', why: 'Correct.' },
        { text: 'Superficial temporal → retromandibular', why: 'No.' },
        { text: 'Emissary veins of the occiput', why: 'No.' },
        { text: 'Lingual vein → IJV', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Danger triangle: **valveless angular ↔ ophthalmic veins → cavernous sinus thrombosis**.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A newborn delivered by vacuum extraction has a firm swelling over the right parietal bone that does not cross the midline or the suture lines. Where is the blood?',
      choices: [
        { text: 'Subgaleal space', why: 'Crosses sutures.' },
        { text: 'Beneath the pericranium (cephalohematoma)', why: 'Correct.' },
        { text: 'Epidural space', why: 'Intracranial.' },
        { text: 'Dense connective tissue', why: 'Caput is edema.' },
        { text: 'Subdural space', why: 'Intracranial.' },
      ],
      answer: 1,
      explanation: '**Cephalohematoma**: subperiosteal, bounded by sutures; instrument-assisted delivery.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'Eighteen months after a parotidectomy, a 52-year-old notices his left cheek in front of the ear sweats and flushes whenever he eats. What explains this?',
      choices: [
        { text: 'Injury to the great auricular nerve', why: 'Numbness, not sweating.' },
        { text: 'Regrowing parasympathetic secretomotor fibers (auriculotemporal) innervating sweat glands', why: 'Correct.' },
        { text: 'Facial nerve injury', why: 'Weakness.' },
        { text: 'Salivary fistula', why: 'Saliva leak, not sweat.' },
        { text: 'Horner syndrome', why: 'Anhidrosis.' },
      ],
      answer: 1,
      explanation: '**Frey syndrome**: cut parasympathetic fibers re-innervate sweat glands → **gustatory sweating**.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 6-year-old has fever and painful bilateral swelling in front of and below both ears; chewing makes the pain much worse. Why is parotitis so painful?',
      choices: [
        { text: 'The facial nerve is compressed', why: 'Motor.' },
        { text: 'The tight, unyielding capsule is stretched, irritating the great auricular nerve', why: 'Correct.' },
        { text: 'The parotid duct is blocked by stones', why: 'Sialolithiasis, usually submandibular.' },
        { text: 'The auriculotemporal nerve is inflamed', why: 'Secretomotor carrier.' },
        { text: 'The ECA is compressed', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lecture: capsule (investing fascia) + **great auricular** nerve → sharp pain, worse with chewing (**mumps**).',
      omm: false,
    },
    {
      id: 'c9',
      stem:
        'A 58-year-old has a slowly enlarging hard mass in the left parotid and, over the last month, weakness of the left side of the face. What does the facial weakness suggest?',
      choices: [
        { text: 'A benign pleomorphic adenoma', why: 'Usually spares VII.' },
        { text: 'Malignant invasion of the facial nerve within the gland', why: 'Correct.' },
        { text: 'Bell palsy unrelated to the mass', why: 'Coincidence is unlikely.' },
        { text: 'Mumps', why: 'Acute, painful.' },
        { text: 'Frey syndrome', why: 'Post-surgical sweating.' },
      ],
      answer: 1,
      explanation: 'The facial nerve runs through the parotid; palsy with a parotid mass suggests **malignancy**.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
