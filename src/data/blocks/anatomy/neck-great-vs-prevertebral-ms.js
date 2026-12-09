// Source: ANATOMY/04 Neck-Great Vs & Prevertebral Ms (with voiceover).pptx — Kamal Abouzaid, MD, PhD (22 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const ecaSvg = `
<svg viewBox="0 0 680 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Branches of the external carotid artery: three from the front, two from the back, one medial, and two terminal">
<style>
.ec-t{fill:var(--ink);font-size:13px;font-weight:700}
.ec-s{fill:var(--muted);font-size:11px}
.ec-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.ec-a{fill:none;stroke:var(--c2);stroke-width:5;stroke-linecap:round}
.ec-br{fill:none;stroke:var(--c2);stroke-width:3;stroke-linecap:round}
</style>
<text class="ec-t" x="300" y="18" text-anchor="middle">Right carotid arteries, lateral view (front ←)</text>
<path class="ec-a" d="M300,272 L300,222"/>
<path d="M302,222 C318,170 326,110 334,40" fill="none" stroke="var(--c1)" stroke-width="5" stroke-linecap="round" stroke-dasharray="8 4"/>
<text class="ec-s" x="342" y="60">ICA: no branches in the neck</text>
<path class="ec-a" d="M298,222 C292,170 276,110 262,46"/>
<path class="ec-br" d="M262,48 L268,36"/>
<text class="ec-b" x="276" y="42">Superficial temporal</text>
<path class="ec-br" d="M266,70 L170,74"/>
<text class="ec-b" x="164" y="78" text-anchor="end">Maxillary</text>
<path class="ec-br" d="M296,206 L200,246"/>
<text class="ec-b" x="194" y="252" text-anchor="end">1 Superior thyroid</text>
<path class="ec-br" d="M290,180 L184,184"/>
<text class="ec-b" x="178" y="188" text-anchor="end">2 Lingual</text>
<path class="ec-br" d="M286,158 L186,132"/>
<text class="ec-b" x="180" y="134" text-anchor="end">3 Facial</text>
<path class="ec-br" d="M290,164 L420,140"/>
<text class="ec-b" x="426" y="144">Occipital</text>
<path class="ec-br" d="M276,96 L420,90"/>
<text class="ec-b" x="426" y="94">Posterior auricular</text>
<path class="ec-br" d="M300,214 C306,190 306,160 308,120" stroke-dasharray="3 3"/>
<text class="ec-b" x="426" y="196">Ascending pharyngeal</text>
<line x1="422" y1="192" x2="310" y2="170" stroke="var(--muted)" stroke-width="1"/>
<text class="ec-s" x="426" y="210">(medial, between ICA and pharynx)</text>
<text class="ec-s" x="310" y="268">CCA</text>
<text class="ec-s" x="310" y="236">bifurcation: upper border of thyroid cartilage (C4)</text>
<text class="ec-s" x="20" y="290">Front (3): superior thyroid, lingual, facial · Back (2): occipital, posterior auricular</text>
<text class="ec-s" x="20" y="304">Medial (1): ascending pharyngeal · Terminal (2, in parotid): maxillary, superficial temporal</text>
</svg>`

const subSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three parts of the subclavian artery relative to scalenus anterior and their branches">
<style>
.sb-t{fill:var(--ink);font-size:13px;font-weight:700}
.sb-s{fill:var(--muted);font-size:11px}
.sb-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.sb-br{fill:none;stroke:var(--c2);stroke-width:3;stroke-linecap:round}
</style>
<text class="sb-t" x="340" y="18" text-anchor="middle">Right subclavian artery, anterior view (medial ← → lateral)</text>
<path d="M60,214 C150,120 470,120 620,206" fill="none" stroke="var(--c2)" stroke-width="10" stroke-linecap="round"/>
<path class="sb-br" d="M172,150 L182,48"/>
<text class="sb-b" x="186" y="52">Vertebral</text>
<text class="sb-s" x="186" y="66">→ C6 transverse foramen</text>
<path class="sb-br" d="M238,136 L250,92"/>
<path class="sb-br" d="M250,92 L214,80"/><path class="sb-br" d="M250,92 L260,72"/><path class="sb-br" d="M250,92 L292,84"/>
<text class="sb-b" x="296" y="78">Thyrocervical trunk</text>
<text class="sb-s" x="296" y="92">inf. thyroid, transverse</text>
<text class="sb-s" x="296" y="106">cervical, suprascapular</text>
<path class="sb-br" d="M206,142 L206,280"/>
<text class="sb-b" x="212" y="278">Internal thoracic</text>
<rect x="450" y="40" width="44" height="236" rx="10" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2" opacity="0.9"/>
<text class="sb-b" x="472" y="60" text-anchor="middle" fill="var(--c3)">Ant.</text>
<text class="sb-b" x="472" y="74" text-anchor="middle" fill="var(--c3)">scalene</text>
<line x1="464" y1="86" x2="464" y2="250" stroke="var(--c4)" stroke-width="3"/>
<text class="sb-s" x="444" y="268" text-anchor="end">phrenic n. on it</text>
<path class="sb-br" d="M484,132 L510,76" stroke-dasharray="5 3"/>
<text class="sb-b" x="516" y="70">Costocervical trunk</text>
<text class="sb-s" x="516" y="84">(2nd part, behind muscle)</text>
<path class="sb-br" d="M560,152 L590,128"/>
<text class="sb-b" x="660" y="106" text-anchor="end">Dorsal scapular</text>
<text class="sb-s" x="660" y="120" text-anchor="end">(3rd part)</text>
<path d="M150,236 L620,236" fill="none" stroke="var(--c1)" stroke-width="7" stroke-linecap="round" opacity="0.8"/>
<text class="sb-s" x="220" y="256">subclavian VEIN (in front of muscle)</text>
<text class="sb-b" x="120" y="200" text-anchor="middle">1st part</text>
<text class="sb-b" x="520" y="212" text-anchor="middle">2nd</text>
<text class="sb-b" x="590" y="212" text-anchor="middle">3rd part</text>
<text class="sb-s" x="590" y="226" text-anchor="middle">→ axillary a. at rib 1</text>
</svg>`

export default {
  summary: [
    '**Common carotid:** left from the **aortic arch**, right from the **brachiocephalic trunk**; **no branches** before it divides at the **upper border of the thyroid cartilage (C4)**. In the carotid sheath: artery **medial**, **IJV lateral**, **vagus deep between them**; sympathetic trunk behind, outside the sheath. **Carotid sinus** (dilation at the bifurcation/ICA origin) = **baroreceptor** (**CN IX** via the carotid sinus nerve, + X). **Carotid body** (deep to the bifurcation) = **chemoreceptor** for O2 (IX, X). Pulse: press back against the **carotid tubercle of C6** (Chassaignac).',
    '**External carotid:** ascends in front of the ICA, deep to the posterior digastric and stylohyoid, into the **parotid**, ending behind the mandibular neck as the **maxillary** and **superficial temporal** arteries. Branches: **3 from the front** (superior thyroid (1st; superior laryngeal a. with the internal laryngeal n.), **lingual** (deep to hyoglossus; crossed by **XII**), **facial** (deep to the submandibular gland, onto the face at the **anterior edge of masseter**)); **2 from the back** (occipital, posterior auricular); **1 medial** (ascending pharyngeal). **ICA** has **no neck branches** and enters the **carotid canal**.',
    '**IJV:** continuation of the **sigmoid sinus** through the **jugular foramen** (with **IX, X, XI**); superior bulb receives the inferior petrosal sinus; tributaries: pharyngeal, facial, lingual, superior and middle thyroid; joins the **subclavian vein** behind the sternal end of the clavicle → **brachiocephalic vein**. **Right IJV** is a straight route to the SVC/right heart for central lines. **Subclavian vein** (only tributary: **EJV**) runs **in front of scalenus anterior**; the **thoracic duct (left)** and **right lymphatic duct** enter at the IJV–subclavian junction.',
    '**Prevertebral muscles:** rectus capitis anterior/lateralis (C1), **longus capitis** (C1–C4), **longus colli**; **scalenus anterior** (C3–C6 anterior tubercles → **scalene tubercle of rib 1**; C4–C6; key landmark), **scalenus medius** (lateral flexor; C3–C8), scalenus posterior (→ rib 2). **Cervical sympathetic trunk** (deep to the sheath, in prevertebral fascia; **no white rami**): **superior** (C2–C3; gray rami to C1–C4; internal carotid plexus), **middle** (C6; C5–C6), **inferior** (often fused with T1 = **stellate**, on the neck of rib 1; C7–C8) ganglia, each giving a cardiac nerve. Lesion → **Horner**: **ptosis, miosis, anhidrosis**, enophthalmos, vasodilation.',
    '**Subclavian artery** (right from brachiocephalic, left from the arch) arches **behind scalenus anterior**: **1st part** (medial) = **vertebral** (to C6 foramen), **thyrocervical trunk** (inferior thyroid, transverse cervical, suprascapular), **internal thoracic**; **2nd** (behind) = **costocervical trunk** (superior intercostal + deep cervical); **3rd** (lateral) = **dorsal scapular**; becomes the **axillary** at the outer border of rib 1. **Subclavian steal** (stenosis before the vertebral origin, usually left): arm exercise reverses vertebral flow → vertigo, diplopia, syncope. **Phrenic (C3–C5)** descends on scalenus anterior, between the subclavian vein and artery. **Vagus** exits the middle jugular foramen (superior and inferior ganglia), runs in the sheath, passes **in front of the subclavian artery**.',
  ],

  sections: [
    {
      id: 'carotid',
      title: 'Carotid arteries',
      nodes: [
        {
          type: 'list',
          title: 'Common carotid artery',
          items: [
            'Left: from the **arch of the aorta**. Right: from the **brachiocephalic trunk**. **No branches** before its bifurcation.',
            'In the **medial** part of the carotid sheath; **IJV lateral**, **vagus deep between them**; the **sympathetic trunk** lies deep to the artery, **outside** the sheath.',
            'Covered superficially by the **infrahyoid muscles and SCM**; medially the trachea and esophagus (higher, larynx and pharynx); the thyroid lies anteromedially, and the **inferior thyroid artery crosses deep** to the sheath.',
            'Divides into **external and internal carotids** at the **upper border of the thyroid cartilage (C4)**.',
          ],
        },
        {
          type: 'table',
          head: ['Structure', 'Location', 'Function', 'Nerve'],
          rows: [
            ['**Carotid sinus**', 'Slight dilation of the terminal CCA / start of the ICA', '**Baroreceptor** (blood pressure)', '**CN IX** (carotid sinus nerve) + **CN X**'],
            ['**Carotid body**', 'Small reddish-brown mass on the **medial (deep) side** of the bifurcation', '**Chemoreceptor** (blood O2)', 'Mainly **carotid sinus nerve (IX)** + X'],
          ],
          caption: 'The carotid pulse is felt by pressing backward between the larynx/trachea and SCM, against the **anterior tubercle of C6** (carotid tubercle of Chassaignac).',
        },
        { type: 'svg', title: 'Branches of the external carotid artery', svg: ecaSvg },
        {
          type: 'table',
          title: 'External carotid artery branches',
          head: ['Branch', 'Origin side', 'Course / notes'],
          rows: [
            ['**Superior thyroid**', 'Front (**1st branch**)', 'Down and forward to the upper pole of the thyroid; branches: SCM a., cricothyroid a., **superior laryngeal a.** (pierces the thyrohyoid membrane with the **internal laryngeal n.**)'],
            ['**Lingual**', 'Front, above superior thyroid (tip of greater horn of hyoid)', 'Forward **deep to hyoglossus**; its loop is crossed laterally by the **hypoglossal n.**'],
            ['**Facial**', 'Front, above lingual (sometimes a **linguofacial trunk**)', 'Deep to the posterior digastric and **submandibular gland**; onto the face at the mandible **just in front of masseter**'],
            ['**Occipital**', 'Back, level of the facial', 'Up and back **deep to the posterior digastric**'],
            ['**Posterior auricular**', 'Back, inside the parotid', 'Back, superficial to the styloid, onto the mastoid'],
            ['**Ascending pharyngeal**', '**Medial**, just above the ECA origin', 'Up between the ICA and pharynx'],
            ['**Maxillary, superficial temporal**', 'Terminal, in the **parotid**, behind the mandibular neck', '—'],
          ],
          caption: 'The ECA supplies most structures outside the cranium; it lies **anterior** to the ICA, deep to the posterior belly of digastric and stylohyoid, and enters the parotid. The **ICA** starts lateral to the ECA, moves posteromedially, has **no branches** in the neck, and enters the **carotid canal**.',
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'ECA branches in order',
          beyondLecture: true,
          items: [
            '"**S**ome **A**natomists **L**ike **F**reaking **O**ut **P**oor **M**edical **S**tudents": **S**uperior thyroid, **A**scending pharyngeal, **L**ingual, **F**acial, **O**ccipital, **P**osterior auricular, **M**axillary, **S**uperficial temporal.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Carotid sinus reflex',
          beyondLecture: true,
          items: [
            'Stretch of the sinus → **IX** afferents → medulla → **vagal** slowing of the heart and vasodilation. Carotid massage can terminate SVT.',
            '**Carotid sinus hypersensitivity** (older adults): a tight collar or head turning causes bradycardia/syncope.',
            '**Carotid endarterectomy** for symptomatic stenosis at the bifurcation; watch the **hypoglossal** and **vagus/superior laryngeal** nerves.',
          ],
        },
        { type: 'slide', n: 2, caption: 'Common carotid artery in the neck.', identify: ['Carotid sheath relations', 'Infrahyoid muscles and SCM overlying it'] },
        { type: 'slide', n: 3, caption: 'Carotid bifurcation.', identify: ['Upper border of the thyroid cartilage', 'Carotid sinus'] },
        { type: 'slide', n: 4, caption: 'Carotid sinus and carotid body.', identify: ['Carotid sinus nerve (IX)', 'Carotid body'] },
        { type: 'slide', n: 6, caption: 'Anterior branches of the external carotid.', identify: ['Superior thyroid', 'Lingual', 'Facial'] },
        { type: 'slide', n: 7, caption: 'Posterior and medial branches of the external carotid.', identify: ['Occipital', 'Posterior auricular', 'Ascending pharyngeal'] },
        { type: 'slide', n: 8, caption: 'Internal carotid artery.', identify: ['No branches in the neck', 'Carotid canal'] },
      ],
    },

    {
      id: 'veins',
      title: 'Internal jugular and subclavian veins',
      nodes: [
        {
          type: 'list',
          title: 'Internal jugular vein',
          items: [
            'Dilated continuation of the **sigmoid sinus**; emerges through the **jugular foramen** with **CN IX, X and XI** and immediately enters the carotid sheath.',
            '**Superior jugular bulb** at its start receives the **inferior petrosal sinus** (first tributary); an **inferior bulb** near its end.',
            'Other tributaries: **pharyngeal, facial, lingual, superior and middle thyroid** veins.',
            'Joins the **subclavian vein** behind the sternal end of the clavicle to form the **brachiocephalic vein**.',
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Slide typo',
          items: [
            'One slide says the IJV "joins the subclavian **artery**" to form the brachiocephalic vein. It joins the **subclavian vein**.',
          ],
        },
        {
          type: 'list',
          title: 'Subclavian vein and the lymph ducts',
          items: [
            'Continuation of the **axillary vein** at the outer border of rib 1; runs **in front of scalenus anterior**; joins the IJV → brachiocephalic vein.',
            'Its **only tributary is the external jugular vein**.',
            'The **thoracic duct** (left) and **right lymphatic duct** (right) empty into the **angle where the IJV and subclavian vein meet**.',
          ],
        },
        {
          type: 'table',
          title: 'Central venous access',
          head: ['Route', 'Anatomy / notes'],
          rows: [
            ['**Right IJV**', 'Straight path through the **right brachiocephalic vein → SVC → right heart**: used for **right heart catheterization** (pressures); entered at the **lesser supraclavicular fossa** between the two heads of SCM'],
            ['**Subclavian**', '**Most common** approach (per lecture). Complications: **infection, pneumothorax** (dome of pleura), **puncture of the subclavian artery**'],
            ['**Femoral**', 'Alternative'],
          ],
          caption: 'Indications: IV fluids/nutrition, medications, **central venous pressure** monitoring in critically ill patients.',
        },
        { type: 'slide', n: 9, caption: 'Internal jugular vein.', identify: ['Superior bulb', 'Tributaries', 'Union with the subclavian vein'] },
        { type: 'slide', n: 19, caption: 'Subclavian vein and terminal lymph ducts.', identify: ['Subclavian vein in front of scalenus anterior', 'Thoracic duct at the venous angle'] },
      ],
    },

    {
      id: 'prevert',
      title: 'Prevertebral muscles and the cervical sympathetic trunk',
      nodes: [
        {
          type: 'table',
          head: ['Muscle', 'Attachments', 'Nerve', 'Action / notes'],
          rows: [
            ['**Rectus capitis anterior**', 'Occipital condyle → lateral mass and TP of atlas', '**C1**', 'Flexes the head'],
            ['**Rectus capitis lateralis**', 'Jugular process → TP of atlas', '**C1**', 'Lateral flexion'],
            ['**Longus capitis**', 'Basiocciput → anterior tubercles of **C3–C6** TPs', 'Ventral rami **C1–C4**', 'Flexes the head'],
            ['**Longus colli**', 'Anterior tubercle of atlas, bodies **C2–C7, T1–T3** → anterior tubercles C3–C6', 'Anterior rami', 'Flexes the neck'],
            ['**Scalenus anterior**', 'Anterior tubercles of **C3–C6** → **scalene tubercle** on the upper surface of **rib 1**', 'Anterior rami **C4–C6**', '**Key landmark**; flexes/rotates the neck; stabilizes rib 1'],
            ['**Scalenus medius**', 'Cervical TPs → rib 1 between its neck and the subclavian groove', 'Anterior rami **C3–C8**', 'Mainly **lateral flexion**'],
            ['**Scalenus posterior**', 'Lower cervical TPs → **rib 2**', '—', 'Small'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why scalenus anterior is the landmark of the root of the neck',
          items: [
            '**In front of it**: the **phrenic nerve** (on its surface) and the **subclavian vein**.',
            '**Behind it**: the **subclavian artery** (2nd part) and the **brachial plexus roots/trunks** (between anterior and medius = the **scalene triangle**).',
            'It divides the subclavian artery into three parts.',
          ],
        },
        {
          type: 'table',
          title: 'Cervical sympathetic trunk',
          head: ['Ganglion', 'Position', 'Branches'],
          rows: [
            ['**Superior cervical**', 'Large; in front of **C2–C3**', 'Gray rami to **C1–C4**; **superior cardiac** nerve; **internal carotid nerve/plexus** into the skull; plexus on the ECA branches'],
            ['**Middle cervical**', 'Smallest; at **C6**', 'Gray rami to **C5–C6**; **middle cardiac** nerve'],
            ['**Inferior cervical**', 'Often fused with T1 = **stellate (cervicothoracic)** ganglion, in front of the **neck of rib 1**', 'Gray rami to **C7–C8**; **inferior cardiac** nerve'],
          ],
          caption: 'The trunk runs **medial to the vertebral artery**, **deep to the carotid sheath** (outside it, in the prevertebral fascia), and **receives no white rami**: its preganglionic fibers come up from **T1–T4**.',
        },
        {
          type: 'table',
          title: 'Horner syndrome (lesion of the cervical sympathetic pathway)',
          head: ['Sign', 'Cause'],
          rows: [
            ['**Miosis**', 'Paralysis of the **dilator pupillae**'],
            ['**Ptosis** (partial)', 'Paralysis of the **superior tarsal** smooth muscle'],
            ['**Enophthalmos**', 'Sinking of the eyeball (apparent)'],
            ['**Anhidrosis**', 'No sympathetic supply to **sweat glands**'],
            ['**Vasodilation** (flushing)', 'No sympathetic tone to facial vessels'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Horner on boards',
          beyondLecture: true,
          items: [
            'Classic causes: **Pancoast tumor** at the lung apex (stellate ganglion/T1), **carotid dissection** (painful Horner), lateral medullary stroke, **stellate ganglion block**, neck surgery.',
            'Only partial ptosis, because levator palpebrae (CN III) still works.',
          ],
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'Sympathetic levels for the head, neck and arm',
          beyondLecture: true,
          items: [
            'Preganglionic sympathetics to the **head and neck** arise from **T1–T4** and synapse in the cervical ganglia; the **upper extremity** from **T2–T8**.',
            'Upper thoracic and rib-head somatic dysfunction (and cervical fascial restrictions near the ganglia) can therefore affect head/neck and arm sympathetic tone; treat with rib raising and upper-thoracic techniques.',
          ],
        },
        { type: 'slide', n: 11, caption: 'Prevertebral muscles.', identify: ['Longus capitis', 'Longus colli', 'Rectus capitis anterior and lateralis'] },
        { type: 'slide', n: 12, caption: 'Scalene muscles.', identify: ['Scalenus anterior to the scalene tubercle', 'Scalenus medius', 'Scalenus posterior'] },
        { type: 'slide', n: 13, caption: 'Cervical sympathetic trunk.', identify: ['Superior, middle and inferior (stellate) ganglia', 'Cardiac nerves'] },
        { type: 'slide', n: 14, caption: 'Horner syndrome.', identify: ['Ptosis', 'Miosis'] },
      ],
    },

    {
      id: 'root',
      title: 'Root of the neck: subclavian artery, phrenic and vagus nerves',
      nodes: [
        { type: 'svg', title: 'Subclavian artery and its branches', svg: subSvg },
        {
          type: 'table',
          head: ['Part', 'Position', 'Branches'],
          rows: [
            ['**1st**', '**Medial** to scalenus anterior', '**Vertebral** (upper convexity → apex of the pyramidal space between scalene and longus muscles → **foramen transversarium of C6**, then C5–C1), **thyrocervical trunk** (lateral to the vertebral; → **transverse cervical, inferior thyroid, suprascapular**), **internal thoracic** (lower surface; down over the lung apex)'],
            ['**2nd**', '**Behind** scalenus anterior', '**Costocervical trunk**: back over the suprapleural membrane to the neck of rib 1 → **superior intercostal** + **deep cervical** (up behind the cervical TPs)'],
            ['**3rd**', '**Lateral** to scalenus anterior, to the outer border of rib 1', '**Dorsal scapular**: laterally through the brachial plexus, then deep to levator scapulae'],
          ],
          caption: 'Right subclavian from the **brachiocephalic trunk**, left from the **arch of the aorta**; both arch up and laterally **deep to scalenus anterior** and become the **axillary artery** at the outer border of rib 1.',
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Subclavian steal syndrome',
          items: [
            'Rare, usually **left**: **stenosis of the subclavian artery proximal to the vertebral artery** lowers pressure beyond it.',
            'Blood goes up the **opposite vertebral** to the **basilar** artery and may flow **backward down the same-side vertebral** to feed the arm, away from the brainstem.',
            'Symptoms appear when the arm\'s demand rises with **exercise**: vertigo, diplopia, dysphagia, dysarthria, visual loss, syncope. Beyond lecture: **lower BP and weaker pulse in the affected arm** (difference >15–20 mmHg).',
          ],
        },
        {
          type: 'list',
          title: 'Nerves at the root of the neck',
          items: [
            '**Phrenic nerve (C3, C4, C5)**: branch of the cervical plexus; passes round the **lateral border of scalenus anterior**, descends on its **front**, then passes **between the subclavian vein and artery** into the thorax.',
            '**Vagus nerve**: through the **middle compartment of the jugular foramen** (small **superior ganglion** there; elongated **inferior ganglion** just below the skull); descends **in the carotid sheath**; at the root of the neck passes **in front of the subclavian artery** into the superior mediastinum. Branches: meningeal, auricular, carotid body, pharyngeal, **superior laryngeal**, cardiac, **recurrent laryngeal**.',
          ],
        },
        { type: 'slide', n: 15, caption: 'Subclavian artery and its parts.', identify: ['Three parts around scalenus anterior'] },
        { type: 'slide', n: 16, caption: 'Branches of the 1st part.', identify: ['Vertebral artery', 'Thyrocervical trunk', 'Internal thoracic artery'] },
        { type: 'slide', n: 17, caption: 'Costocervical trunk and dorsal scapular artery.', identify: ['Superior intercostal and deep cervical arteries', 'Dorsal scapular through the plexus'] },
        { type: 'slide', n: 18, caption: 'Subclavian steal syndrome.', identify: ['Proximal subclavian stenosis', 'Reversed flow in the vertebral artery'] },
        { type: 'slide', n: 21, caption: 'Phrenic nerve.', identify: ['On scalenus anterior', 'Between subclavian vein and artery'] },
        { type: 'slide', n: 22, caption: 'Vagus nerve in the neck.', identify: ['Superior and inferior ganglia', 'In the carotid sheath', 'In front of the subclavian artery'] },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'The common carotid artery bifurcates at the level of the:',
      choices: [
        { text: 'Hyoid body (C3)', why: 'Slightly higher.' },
        { text: 'Upper border of the thyroid cartilage (C4)', why: 'Correct.' },
        { text: 'Cricoid cartilage (C6)', why: 'Lower.' },
        { text: 'Angle of the mandible (C2)', why: 'Higher.' },
        { text: 'Jugular notch', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Bifurcation at the **upper border of the thyroid cartilage, C4**.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'The carotid sinus is a ___ innervated mainly by ___.',
      choices: [
        { text: 'Chemoreceptor; CN X', why: 'Carotid body is the chemoreceptor.' },
        { text: 'Baroreceptor; CN IX (carotid sinus nerve)', why: 'Correct.' },
        { text: 'Baroreceptor; sympathetic trunk', why: 'No.' },
        { text: 'Chemoreceptor; CN XII', why: 'No.' },
        { text: 'Thermoreceptor; CN IX', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Sinus = **pressure** (IX + X); body = **O2** chemoreceptor.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'The first branch of the external carotid artery is the:',
      choices: [
        { text: 'Lingual', why: 'Second (from the front).' },
        { text: 'Superior thyroid', why: 'Correct.' },
        { text: 'Facial', why: 'Third front branch.' },
        { text: 'Occipital', why: 'Posterior.' },
        { text: 'Maxillary', why: 'Terminal.' },
      ],
      answer: 1,
      explanation: '**Superior thyroid** (front) is first.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which external carotid branch arises from its medial aspect?',
      choices: [
        { text: 'Ascending pharyngeal', why: 'Correct.' },
        { text: 'Posterior auricular', why: 'Back.' },
        { text: 'Facial', why: 'Front.' },
        { text: 'Lingual', why: 'Front.' },
        { text: 'Occipital', why: 'Back.' },
      ],
      answer: 0,
      explanation: '3 front, 2 back, **1 medial (ascending pharyngeal)**, 2 terminal.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which statement about the internal carotid artery in the neck is correct?',
      choices: [
        { text: 'It gives the superior thyroid artery', why: 'ECA.' },
        { text: 'It has no branches in the neck', why: 'Correct.' },
        { text: 'It enters the skull through the foramen magnum', why: 'Carotid canal.' },
        { text: 'It lies outside the carotid sheath', why: 'Inside.' },
        { text: 'It is anterior to the ECA throughout', why: 'Posteromedial above the origin.' },
      ],
      answer: 1,
      explanation: 'ICA: **no neck branches**, enters the **carotid canal**.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which cranial nerves accompany the internal jugular vein through the jugular foramen?',
      choices: [
        { text: 'VII, VIII', why: 'Internal acoustic meatus.' },
        { text: 'IX, X, XI', why: 'Correct.' },
        { text: 'X, XII', why: 'XII: hypoglossal canal.' },
        { text: 'V3, IX', why: 'No.' },
        { text: 'XI, XII', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Jugular foramen: **IJV + IX, X, XI**.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Scalenus anterior inserts on the:',
      choices: [
        { text: 'Scalene tubercle of the first rib', why: 'Correct.' },
        { text: 'Second rib', why: 'Scalenus posterior.' },
        { text: 'First rib behind the subclavian groove', why: 'Scalenus medius.' },
        { text: 'Clavicle', why: 'No.' },
        { text: 'C7 transverse process', why: 'No.' },
      ],
      answer: 0,
      explanation: 'C3–C6 anterior tubercles → **scalene tubercle of rib 1**.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'The superior cervical ganglion lies at the level of:',
      choices: [
        { text: 'C1', why: 'No.' },
        { text: 'C2–C3', why: 'Correct.' },
        { text: 'C6', why: 'Middle ganglion.' },
        { text: 'C7–T1', why: 'Stellate.' },
        { text: 'T4', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Superior **C2–C3**; middle **C6**; inferior/stellate at the neck of rib 1.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Why does the cervical sympathetic trunk receive no white rami communicantes?',
      choices: [
        { text: 'Cervical nerves have no sympathetic fibers', why: 'They receive gray rami.' },
        { text: 'Preganglionic neurons are only in the T1–L2 lateral horn; cervical fibers ascend from upper thoracic levels', why: 'Correct.' },
        { text: 'It is parasympathetic', why: 'No.' },
        { text: 'White rami join the vagus', why: 'No.' },
        { text: 'It is a sensory chain', why: 'No.' },
      ],
      answer: 1,
      explanation: 'White rami exist only at **T1–L2**; cervical ganglia get fibers that **ascend** the trunk.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Branches of the first part of the subclavian artery are:',
      choices: [
        { text: 'Vertebral, thyrocervical trunk, internal thoracic', why: 'Correct.' },
        { text: 'Costocervical trunk only', why: '2nd part.' },
        { text: 'Dorsal scapular only', why: '3rd part.' },
        { text: 'Superior thyroid and lingual', why: 'ECA.' },
        { text: 'Thoracoacromial and lateral thoracic', why: 'Axillary.' },
      ],
      answer: 0,
      explanation: '1st part: **vertebral, thyrocervical, internal thoracic**.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'The thyrocervical trunk gives which three branches?',
      choices: [
        { text: 'Inferior thyroid, transverse cervical, suprascapular', why: 'Correct.' },
        { text: 'Superior thyroid, lingual, facial', why: 'ECA.' },
        { text: 'Superior intercostal, deep cervical, vertebral', why: 'No.' },
        { text: 'Internal thoracic, inferior thyroid, dorsal scapular', why: 'No.' },
        { text: 'Ascending pharyngeal, occipital, posterior auricular', why: 'ECA.' },
      ],
      answer: 0,
      explanation: 'Thyrocervical: **inferior thyroid, transverse cervical, suprascapular**.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'The thoracic duct empties into the:',
      choices: [
        { text: 'Right subclavian vein', why: 'Right lymphatic duct.' },
        { text: 'Junction of the left internal jugular and left subclavian veins', why: 'Correct.' },
        { text: 'Superior vena cava', why: 'No.' },
        { text: 'Azygos vein', why: 'No.' },
        { text: 'Left external jugular vein', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Left venous angle (IJV + subclavian).',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 63-year-old heavy smoker has right shoulder pain radiating down the medial arm, a drooping right eyelid, a small right pupil and a dry right side of the face. Imaging shows a mass at the right lung apex. What has the tumor invaded?',
      choices: [
        { text: 'Right phrenic nerve', why: 'Diaphragm.' },
        { text: 'Cervical sympathetic chain/stellate ganglion (and lower plexus)', why: 'Correct.' },
        { text: 'Right vagus', why: 'Hoarseness.' },
        { text: 'Oculomotor nerve', why: 'Complete ptosis, dilated pupil.' },
        { text: 'Facial nerve', why: 'Facial weakness.' },
      ],
      answer: 1,
      explanation: '**Pancoast tumor** → **Horner** (ptosis, miosis, anhidrosis) + C8–T1 pain.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 68-year-old gets dizzy and has double vision when he paints a ceiling with his left arm. The left radial pulse is weaker and left arm BP is 30 mmHg lower than the right. What is the diagnosis?',
      choices: [
        { text: 'Carotid sinus hypersensitivity', why: 'Neck pressure.' },
        { text: 'Left subclavian steal (stenosis proximal to the vertebral artery)', why: 'Correct.' },
        { text: 'Thoracic outlet syndrome', why: 'No BP difference typical.' },
        { text: 'Basilar migraine', why: 'No arm trigger.' },
        { text: 'Vertebral artery dissection', why: 'No exercise link.' },
      ],
      answer: 1,
      explanation: 'Arm exercise steals blood **backward down the left vertebral** → brainstem symptoms.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'After placement of a left subclavian central line, a patient becomes short of breath with decreased breath sounds on the left. What complication is most likely, and why?',
      choices: [
        { text: 'Carotid puncture', why: 'Different site.' },
        { text: 'Pneumothorax; the cervical pleura/lung apex lies just below the subclavian vein', why: 'Correct.' },
        { text: 'Thoracic duct injury only', why: 'Chylothorax; less acute.' },
        { text: 'Phrenic nerve block', why: 'No.' },
        { text: 'Air embolism', why: 'Possible, but not these findings.' },
      ],
      answer: 1,
      explanation: 'Lecture: subclavian CVC complications include **pneumothorax**, infection, subclavian artery puncture.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 75-year-old faints while shaving and turning his head in a tight collar. His heart rate drops sharply when the right side of his neck at the level of the thyroid cartilage is pressed. Which receptor and afferent nerve are involved?',
      choices: [
        { text: 'Carotid body; vagus', why: 'Chemoreceptor.' },
        { text: 'Carotid sinus; glossopharyngeal (carotid sinus nerve)', why: 'Correct.' },
        { text: 'Aortic arch; phrenic', why: 'No.' },
        { text: 'Stellate ganglion; sympathetic', why: 'No.' },
        { text: 'Vertebral artery; C1', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Carotid sinus hypersensitivity**: baroreceptor at the bifurcation (C4), afferent **IX**, efferent vagus.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A cardiologist plans right heart catheterization to measure chamber pressures. Which vein gives the straightest path from the neck to the right atrium?',
      choices: [
        { text: 'Left external jugular', why: 'Angled into the subclavian.' },
        { text: 'Right internal jugular', why: 'Correct.' },
        { text: 'Left internal jugular', why: 'Crosses via the left brachiocephalic.' },
        { text: 'Right anterior jugular', why: 'Small.' },
        { text: 'Vertebral vein', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Right IJV → right brachiocephalic → **SVC → RA** in a nearly straight line.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'An anesthesiologist injects local anesthetic near the anterior tubercle of C6 to block pain in the left arm. Minutes later, the patient has left ptosis, miosis and a warm, dry left face. Which structure was blocked?',
      choices: [
        { text: 'Left phrenic nerve', why: 'Diaphragm.' },
        { text: 'Left cervicothoracic (stellate) ganglion / sympathetic trunk', why: 'Correct.' },
        { text: 'Left recurrent laryngeal nerve', why: 'Hoarseness.' },
        { text: 'Left vagus', why: 'No.' },
        { text: 'Left accessory nerve', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Stellate ganglion block** → expected **Horner syndrome** (a sign of a successful block).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'To control severe bleeding from the tongue, a surgeon ligates an ECA branch deep to hyoglossus, taking care of a nerve that crosses the artery\'s loop laterally. Which artery and which nerve?',
      choices: [
        { text: 'Facial artery; marginal mandibular nerve', why: 'Superficial.' },
        { text: 'Lingual artery; hypoglossal nerve', why: 'Correct.' },
        { text: 'Superior thyroid artery; external laryngeal nerve', why: 'Thyroid.' },
        { text: 'Ascending pharyngeal; vagus', why: 'No.' },
        { text: 'Occipital artery; accessory nerve', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Lingual artery** loop is crossed laterally by **CN XII**.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'During a scalenectomy for thoracic outlet syndrome, the surgeon must identify a nerve running vertically on the front of scalenus anterior. Injury would cause:',
      choices: [
        { text: 'Winged scapula', why: 'Long thoracic.' },
        { text: 'Paralysis of the ipsilateral hemidiaphragm', why: 'Correct: phrenic nerve.' },
        { text: 'Hoarseness', why: 'RLN.' },
        { text: 'Horner syndrome', why: 'Sympathetics.' },
        { text: 'Weak shoulder shrug', why: 'CN XI.' },
      ],
      answer: 1,
      explanation: '**Phrenic (C3–C5)** descends on scalenus anterior.',
      omm: false,
    },
    {
      id: 'c9',
      stem:
        'In an emergency, a physician checks for a carotid pulse. Where is the artery most reliably compressed against bone?',
      choices: [
        { text: 'Against the hyoid bone', why: 'No.' },
        { text: 'Against the anterior tubercle of the C6 transverse process (carotid tubercle)', why: 'Correct.' },
        { text: 'Against the mastoid process', why: 'No.' },
        { text: 'Against the clavicle', why: 'Subclavian.' },
        { text: 'Against the angle of the mandible', why: 'Facial a. is at the mandible.' },
      ],
      answer: 1,
      explanation: 'Press back between the larynx and SCM onto **Chassaignac tubercle (C6)**.',
      omm: false,
    },
  ],
}
