// Source: ANATOMY/01&02 Neck-Fascial Organization & Posterior riangle (with voiceover).pptx — Kamal Abouzaid, MD, PhD (23 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const fasciaSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cross-section of the neck at about C6 showing the layers of deep cervical fascia and the retropharyngeal and danger spaces">
<style>
.nf-t{fill:var(--ink);font-size:13px;font-weight:700}
.nf-s{fill:var(--muted);font-size:11px}
.nf-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.nf-i{fill:var(--ink);font-size:10.5px}
.nf-ln{stroke:var(--muted);stroke-width:1}
</style>
<text class="nf-t" x="250" y="18" text-anchor="middle">Neck in cross-section (~C6), anterior at top</text>
<ellipse cx="250" cy="176" rx="214" ry="142" fill="none" stroke="var(--c1)" stroke-width="3"/>
<ellipse cx="88" cy="118" rx="34" ry="17" fill="var(--fill2)" stroke="var(--c1)" stroke-width="1.5" transform="rotate(-35 88 118)"/>
<ellipse cx="412" cy="118" rx="34" ry="17" fill="var(--fill2)" stroke="var(--c1)" stroke-width="1.5" transform="rotate(35 412 118)"/>
<text class="nf-i" x="88" y="122" text-anchor="middle">SCM</text>
<text class="nf-i" x="412" y="122" text-anchor="middle">SCM</text>
<ellipse cx="150" cy="290" rx="64" ry="18" fill="var(--fill2)" stroke="var(--c1)" stroke-width="1.5"/>
<ellipse cx="350" cy="290" rx="64" ry="18" fill="var(--fill2)" stroke="var(--c1)" stroke-width="1.5"/>
<text class="nf-i" x="150" y="294" text-anchor="middle">trapezius</text>
<text class="nf-i" x="350" y="294" text-anchor="middle">trapezius</text>
<ellipse cx="250" cy="104" rx="92" ry="58" fill="none" stroke="var(--c3)" stroke-width="3"/>
<ellipse cx="200" cy="92" rx="24" ry="16" fill="var(--fill3)"/>
<ellipse cx="300" cy="92" rx="24" ry="16" fill="var(--fill3)"/>
<text class="nf-i" x="200" y="96" text-anchor="middle">thyroid</text>
<text class="nf-i" x="300" y="96" text-anchor="middle">thyroid</text>
<circle cx="250" cy="96" r="20" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5"/>
<text class="nf-i" x="250" y="100" text-anchor="middle">trachea</text>
<ellipse cx="250" cy="138" rx="24" ry="11" fill="var(--fill5)" stroke="var(--ink)" stroke-width="1"/>
<text class="nf-i" x="250" y="142" text-anchor="middle">esoph.</text>
<circle cx="138" cy="158" r="24" fill="var(--paper)" stroke="var(--c2)" stroke-width="3"/>
<circle cx="362" cy="158" r="24" fill="var(--paper)" stroke="var(--c2)" stroke-width="3"/>
<circle cx="130" cy="152" r="6" fill="var(--c2)"/><circle cx="146" cy="152" r="8" fill="var(--c1)"/><circle cx="138" cy="168" r="4" fill="var(--c4)"/>
<circle cx="370" cy="152" r="6" fill="var(--c2)"/><circle cx="354" cy="152" r="8" fill="var(--c1)"/><circle cx="362" cy="168" r="4" fill="var(--c4)"/>
<path d="M160,170 Q250,184 340,170" fill="none" stroke="var(--muted)" stroke-width="2" stroke-dasharray="5 3"/>
<ellipse cx="250" cy="232" rx="116" ry="48" fill="none" stroke="var(--c6)" stroke-width="3"/>
<rect x="222" y="204" width="56" height="40" rx="8" fill="var(--fill1)" stroke="var(--ink)" stroke-width="1.2"/>
<text class="nf-i" x="250" y="228" text-anchor="middle">C6 body</text>
<text class="nf-i" x="175" y="236" text-anchor="middle">scalenes</text>
<text class="nf-i" x="325" y="236" text-anchor="middle">scalenes</text>
<line class="nf-ln" x1="480" y1="44" x2="430" y2="90"/>
<rect x="484" y="36" width="20" height="4" fill="var(--c1)"/>
<text class="nf-b" x="510" y="42" fill="var(--c1)">INVESTING layer</text>
<text class="nf-s" x="510" y="56">encloses SCM, trapezius</text>
<rect x="484" y="80" width="20" height="4" fill="var(--c3)"/>
<text class="nf-b" x="510" y="86" fill="var(--c3)">PRETRACHEAL</text>
<text class="nf-s" x="510" y="100">thyroid, trachea, esophagus</text>
<rect x="484" y="124" width="20" height="4" fill="var(--c2)"/>
<text class="nf-b" x="510" y="130" fill="var(--c2)">CAROTID SHEATH</text>
<text class="nf-s" x="510" y="144">CCA (medial), IJV (lateral),</text>
<text class="nf-s" x="510" y="158">vagus (posterior)</text>
<line class="nf-ln" x1="506" y1="186" x2="300" y2="166"/>
<text class="nf-b" x="510" y="184">Retropharyngeal space</text>
<line class="nf-ln" x1="506" y1="206" x2="300" y2="182"/>
<text class="nf-s" x="510" y="204">--- alar fascia</text>
<line class="nf-ln" x1="506" y1="226" x2="320" y2="192"/>
<text class="nf-b" x="510" y="224">"Danger" space</text>
<text class="nf-s" x="510" y="238">skull base → diaphragm</text>
<rect x="484" y="258" width="20" height="4" fill="var(--c6)"/>
<text class="nf-b" x="510" y="264" fill="var(--c6)">PREVERTEBRAL</text>
<text class="nf-s" x="510" y="278">vertebrae, deep muscles,</text>
<text class="nf-s" x="510" y="292">plexuses, phrenic n.</text>
</svg>`

const ptSvg = `
<svg viewBox="0 0 680 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Right posterior triangle of the neck with the accessory nerve, cutaneous branches of the cervical plexus and other contents">
<style>
.pt-t{fill:var(--ink);font-size:13px;font-weight:700}
.pt-s{fill:var(--muted);font-size:11px}
.pt-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.pt-n{fill:none;stroke-width:3;stroke-linecap:round}
</style>
<text class="pt-t" x="340" y="18" text-anchor="middle">Right posterior triangle, lateral view (front ←)</text>
<path d="M300,36 L346,36 L520,262 L150,262 Z" fill="var(--fill5)" stroke="none"/>
<path d="M250,34 L304,36 L184,262 L128,262 Z" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<text class="pt-b" x="196" y="200" text-anchor="middle" transform="rotate(-62 196 200)" fill="var(--c1)">STERNOCLEIDOMASTOID</text>
<path d="M346,36 L380,36 L580,262 L520,262 Z" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2"/>
<text class="pt-b" x="470" y="150" text-anchor="middle" transform="rotate(49 470 150)" fill="var(--c3)">TRAPEZIUS</text>
<rect x="110" y="262" width="490" height="16" rx="8" fill="var(--fill1)" stroke="var(--ink)" stroke-width="1.5"/>
<text class="pt-s" x="355" y="274" text-anchor="middle">clavicle (middle third = base)</text>
<path d="M210,214 L512,232" stroke="var(--c6)" stroke-width="8" stroke-linecap="round" opacity="0.8"/>
<text class="pt-s" x="380" y="250">inferior belly of omohyoid</text>
<path class="pt-n" d="M252,142 C300,170 380,200 452,214" stroke="var(--c5)"/>
<text class="pt-b" x="300" y="192" fill="var(--c5)">CN XI</text>
<circle cx="262" cy="118" r="7" fill="var(--c4)"/>
<text class="pt-b" x="20" y="106" fill="var(--c4)">Erb point</text>
<text class="pt-s" x="20" y="120">(nerve point of the neck):</text>
<text class="pt-s" x="20" y="134">cutaneous branches emerge</text>
<path class="pt-n" d="M264,112 L292,66" stroke="var(--c4)"/>
<text class="pt-s" x="298" y="86">lesser occipital (C2)</text>
<path class="pt-n" d="M258,112 L222,56" stroke="var(--c4)"/>
<text class="pt-s" x="160" y="48">great auricular (C2–3)</text>
<path class="pt-n" d="M256,120 L150,138" stroke="var(--c4)"/>
<text class="pt-s" x="20" y="160">transverse cervical (C2–3)</text>
<path class="pt-n" d="M264,124 L300,258" stroke="var(--c4)" stroke-dasharray="6 4"/>
<text class="pt-s" x="20" y="186">supraclavicular (C3–4): dashed,</text>
<text class="pt-s" x="20" y="200">down over the clavicle</text>
<path class="pt-n" d="M262,212 L340,258" stroke="var(--c2)" stroke-width="6"/>
<text class="pt-s" x="214" y="296" text-anchor="middle">brachial plexus trunks</text>
<text class="pt-s" x="214" y="306" text-anchor="middle">(low, between scalenes)</text>
<circle cx="318" cy="46" r="5" fill="var(--c1)"/>
<text class="pt-s" x="392" y="46">apex: occipital artery</text>
</svg>`

export default {
  summary: [
    '**Superficial neck:** fatty superficial fascia with cutaneous nerves, superficial veins and nodes, and the **platysma** (pectoral/deltoid fascia → lower mandible; **cervical branch of CN VII**; depresses the mouth angle, wrinkles the neck; **suture its edges separately from skin** to avoid a widened scar). **Anterior jugular veins** join across the **jugular arch** in the **suprasternal space**, then pass deep to SCM into the **EJV**.',
    '**Deep cervical fascia:** **investing** (encircles the neck; splits around **SCM and trapezius**, **parotid** and **submandibular** glands; **stylomandibular ligament**; attaches to hyoid, mandible, mastoid, nuchal line, clavicle, manubrium; suprasternal space). **Pretracheal** (muscular part around the **infrahyoid** muscles + visceral part around **thyroid, trachea, esophagus**; attaches to tracheal rings 2–4; fuses with the carotid sheath; continues as **buccopharyngeal** fascia). **Prevertebral** (tube around the column and its muscles from the skull base to **T4**; covers the cervical plexus and **brachial plexus trunks**; prolongs as the **axillary sheath**). **Carotid sheath**: **CCA/ICA, IJV, vagus**, deep cervical nodes, carotid sinus nerve, sympathetic fibers; the **sympathetic trunk lies behind it, outside**.',
    '**Spaces and infection:** the **retropharyngeal ("danger") space** lies between the buccopharyngeal fascia and the prevertebral fascia (subdivided by the **alar** fascia) and runs from the **skull base through the superior into the posterior mediastinum**. **Retropharyngeal abscess**: most common deep neck infection, mostly **children <4** (suppurating retropharyngeal nodes); dysphagia, fever, stiff neck, noisy breathing; can spread to the mediastinum. **Prevertebral space** (behind the prevertebral fascia): **TB vertebral abscess** lifts the fascia toward the superior mediastinum or points behind SCM.',
    '**SCM:** sternal head (manubrium) + clavicular head (medial third) → **mastoid** + lateral superior nuchal line; **CN XI** (motor; enters 3 cm below the mastoid tip) + **C2–C3** (proprioception). One side: **tilts the head to the same shoulder, turns the face to the opposite side**; both: flex the head, assist forced inspiration. **Lesser supraclavicular fossa** (between the heads) overlies the **IJV**. **Torticollis**: head tilted to one side, chin to the other; **congenital muscular** (fibrosis of SCM) most common.',
    '**Posterior triangle** (SCM, trapezius, middle third of the clavicle; apex at the superior nuchal line; roof = investing fascia; floor = prevertebral fascia over **splenius, levator scapulae, scalenus medius**): **EJV** (posterior auricular + posterior retromandibular; pierces the roof above the clavicle → subclavian v.), **CN XI** (from just above the middle of SCM\'s posterior border, under the roof, to trapezius ~5 cm above the clavicle: **at risk in node biopsy**), **cutaneous cervical plexus branches** at **Erb point** (lesser occipital, great auricular, transverse cervical, supraclavicular), brachial plexus trunks, subclavian vessels, transverse cervical and suprascapular aa., omohyoid. **Virchow node** (left supraclavicular) = upper-abdominal malignancy. **Phrenic nerve (C3–C5, mainly C4)** runs down **scalenus anterior**; a cervical plexus block can paralyze it.',
  ],

  sections: [
    {
      id: 'superficial',
      title: 'Superficial structures',
      nodes: [
        {
          type: 'list',
          items: [
            '**Superficial cervical fascia**: fatty layer between the skin and the investing fascia, with **cutaneous nerves**, superficial vessels and lymph nodes, and (anterolaterally) the **platysma**.',
            'The **deep cervical fascia** compartmentalizes the neck; its planes decide **where infection spreads**, including into the **mediastinum**.',
          ],
        },
        {
          type: 'table',
          head: ['Structure', 'Details'],
          rows: [
            ['**Platysma**', 'Broad thin sheet superficial to the investing fascia, from the fascia over **pectoralis major and deltoid** to the **lower mandible** (some fibers blend into facial muscles); covers the **EJV and anterior jugular veins**. **Nerve: cervical branch of the facial nerve**. Action: **depresses the angle of the mouth**, wrinkles the neck skin'],
            ['**Anterior jugular veins**', 'Begin under the chin, run down beneath platysma, pierce the deep fascia into the **suprasternal space**, join via the **jugular arch**, then pass laterally **deep to SCM** into the **EJV**'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Surgical notes on the platysma',
          items: [
            'Preserve the **cervical branch of the facial nerve** in neck dissections (beyond lecture: injury gives a lower-lip asymmetry, often confused with marginal mandibular injury).',
            'Close the **skin and platysma separately**, or contracting platysma fibers pull the wound apart and leave an ugly scar.',
          ],
        },
        { type: 'slide', n: 3, caption: 'Fascia of the neck in cross-section.', identify: ['Investing, pretracheal and prevertebral layers', 'Carotid sheath'] },
        { type: 'slide', n: 4, caption: 'Platysma.', identify: ['Platysma over the anterior neck', 'Extension onto the face'] },
      ],
    },

    {
      id: 'deep',
      title: 'Deep cervical fascia and carotid sheath',
      nodes: [
        { type: 'svg', title: 'Layers of deep cervical fascia', svg: fasciaSvg },
        {
          type: 'table',
          head: ['Layer', 'Encloses / attachments', 'Key points'],
          rows: [
            ['**Investing**', 'Splits to enclose **SCM** and **trapezius**; posteriorly to the **ligamentum nuchae**; anteriorly to the **hyoid**. Above: lower border of the **mandible**, **mastoid**, superior nuchal line, EOP. Below: **spine and acromion of the scapula, clavicle, manubrium**', 'Splits around the **parotid** (superficial layer to the zygomatic arch) and **submandibular** gland; thickened as the **stylomandibular ligament**; two layers at the jugular notch enclose the **suprasternal space** (anterior jugular veins, jugular arch, sternal head of SCM)'],
            ['**Pretracheal**', 'Thin **muscular** part around the **infrahyoid** muscles; **visceral** part around the **thyroid, trachea and esophagus**', 'Splits around the thyroid and attaches to **tracheal rings 2–4** behind the isthmus; fuses laterally with the **carotid sheath**; limited above by the strap muscles\' attachments (hyoid, oblique line of the thyroid cartilage); continuous behind/above with the **buccopharyngeal** fascia'],
            ['**Alar fascia**', 'Thin loose layer from the cranium to about **C7**', 'Blends laterally with the carotid sheaths; subdivides the retropharyngeal space'],
            ['**Prevertebral**', 'Tubular sheath around the **vertebral column and its muscles**: from the basilar occiput down to blend with the **ALL at T4**; across **scalenus anterior, medius, levator scapulae**; thin under trapezius; to the ligamentum nuchae', 'Covers the **cervical plexus** and **trunks of the brachial plexus**; the **axillary sheath** (subclavian artery + plexus) is its prolongation; pierced by the **four cutaneous cervical plexus branches**'],
            ['**Carotid sheath**', 'Tubular sleeve from the margins of the **carotid canal and jugular foramen** down to the adventitia of the **aortic arch**', 'Contains **common and internal carotid aa.**, **IJV**, **vagus (CN X)**, some deep cervical nodes, **carotid sinus nerve**, sympathetic fibers'],
          ],
          caption: 'The **cervical sympathetic trunk** lies **behind the carotid sheath, outside it**, on the prevertebral fascia.',
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Inside the carotid sheath',
          beyondLecture: true,
          items: [
            '"**I See 10 CC\'s in the IV**": **I**nternal jugular vein, **10** = vagus (CN X), **C**ommon **C**arotid (and internal carotid).',
            'Arrangement: **artery medial, IJV lateral, vagus posterior** between them.',
          ],
        },
        { type: 'slide', n: 6, caption: 'Investing layer of deep cervical fascia.', identify: ['Splitting around SCM and trapezius', 'Parotid and submandibular glands', 'Suprasternal space'] },
        { type: 'slide', n: 7, caption: 'Prevertebral layer.', identify: ['Sheath around the vertebral column', 'Covering of the brachial plexus trunks', 'Axillary sheath'] },
        { type: 'slide', n: 8, caption: 'Pretracheal layer and alar fascia.', identify: ['Envelope of the thyroid', 'Buccopharyngeal continuation', 'Alar fascia'] },
        { type: 'slide', n: 9, caption: 'Carotid sheath.', identify: ['Carotid arteries', 'Internal jugular vein', 'Vagus nerve', 'Sympathetic trunk outside the sheath'] },
      ],
    },

    {
      id: 'spaces',
      title: 'Fascial spaces and spread of infection',
      nodes: [
        {
          type: 'table',
          head: ['Space', 'Boundaries', 'Notes'],
          rows: [
            ['**Retropharyngeal ("danger") space**', 'In front of the **prevertebral fascia**, behind the pharyngeal constrictors and **buccopharyngeal fascia**, laterally the **carotid sheaths** and parapharyngeal spaces; subdivided by the **alar** fascia', 'Runs from the **skull base** through the **superior** into the **posterior mediastinum** (to the diaphragm); lets the pharynx, esophagus, larynx and trachea **slide during swallowing**'],
            ['**Parapharyngeal space**', 'Lateral continuation on each side of the pharynx; upper part in the **infratemporal fossa** (pterygoids, parotid sheath laterally)', '—'],
            ['**Prevertebral space**', 'Closed potential space between the **prevertebral fascia** (front) and **vertebral bodies** (back)', 'Contains prevertebral/paraspinal muscles, **brachial and cervical plexuses**, **phrenic nerve**, **vertebral artery and vein**'],
          ],
          caption: 'Beyond lecture: strictly, the "danger space" is the part **between the alar and prevertebral fascia**; the retropharyngeal space proper (in front of the alar fascia) ends around T1–T2.',
        },
        {
          type: 'table',
          title: 'Spread of infection',
          head: ['Infection', 'Features'],
          rows: [
            ['**Retropharyngeal abscess**', 'Bulge in the pharynx; **most common deep neck infection**. Mostly **children <4** (retropharyngeal nodes present, then regress) after tonsil, throat, sinus or adenoid infection; in adults from **trauma (fish bone)** or **dental** infection. **Dysphagia, odynophagia, fever, stiff neck, noisy breathing**; can extend into the **superior and posterior mediastinum**'],
            ['**Prevertebral (TB) abscess**', 'Pus from a **tuberculous cervical vertebra** lifts the prevertebral fascia down to the **superior mediastinum**; may point laterally as a swelling **behind SCM**, or perforate into the retropharyngeal space; can narrow the airway (e.g., at C3–C4 on MRI)'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Deep neck infection pearls',
          beyondLecture: true,
          items: [
            'Lateral neck X-ray in retropharyngeal abscess: **widened prevertebral soft tissue** (>7 mm at C2 in children); patients hold the neck **extended** and avoid moving it.',
            'Spread down the danger space → **descending necrotizing mediastinitis** (high mortality).',
            '**Ludwig angina**: bilateral **submandibular/sublingual space** cellulitis from a lower molar infection; floor of mouth swelling, tongue pushed up and back → **airway emergency**.',
          ],
        },
        { type: 'slide', n: 10, caption: 'Retropharyngeal and parapharyngeal spaces.', identify: ['Retropharyngeal space', 'Alar fascia', 'Parapharyngeal space'] },
        { type: 'slide', n: 11, caption: 'Prevertebral space.', identify: ['Between prevertebral fascia and vertebral bodies'] },
        { type: 'slide', n: 12, caption: 'Retropharyngeal abscess.', identify: ['Bulging posterior pharyngeal wall', 'Spread to the mediastinum on CT'] },
        { type: 'slide', n: 13, caption: 'Prevertebral abscess.', identify: ['Airway narrowing on MRI'] },
      ],
    },

    {
      id: 'scm',
      title: 'Triangles of the neck and sternocleidomastoid',
      nodes: [
        {
          type: 'list',
          items: [
            'The obliquely placed **SCM** divides each side into **anterior** and **posterior** triangles.',
            '**Posterior triangle**: posterior border of SCM, anterior border of trapezius, clavicle.',
            '**Anterior triangle**: anterior border of SCM, lower border of the mandible, midline; subdivided into **submental, digastric, carotid and muscular** triangles.',
          ],
        },
        {
          type: 'table',
          title: 'Sternocleidomastoid',
          head: ['Feature', 'Detail'],
          rows: [
            ['**Origin**', '**Sternal head** (tendinous): front of the manubrium. **Clavicular head**: superior surface of the **medial third of the clavicle**'],
            ['**Insertion**', 'Thick tendon to the lateral **mastoid process**; thin aponeurosis to the lateral half of the **superior nuchal line**'],
            ['**Nerve**', '**Accessory nerve (CN XI)**: motor, entering ~**3 cm below the mastoid tip**. **C2, C3**: proprioception'],
            ['**One side**', '**Tilts the head toward the same shoulder** and **rotates the face to the opposite side**'],
            ['**Both sides**', 'Draw the head forward; from above, raise the thoracic cage in **forced inspiration**'],
            ['**Relations**', 'Crossed superficially by the **great auricular** and **transverse cervical** nerves and the **EJV**; deep to its upper half the **cervical plexus**, to its lower part the **carotid sheath**'],
          ],
          caption: 'The **lesser supraclavicular fossa**, between the two heads, lies over the lower **IJV**: a site for needle/catheter entry.',
        },
        {
          type: 'table',
          title: 'Torticollis (wry neck)',
          head: ['Type', 'Notes'],
          rows: [
            ['**Congenital muscular**', '**Most common**: fibrous tissue in SCM before or shortly after birth (birth injury)'],
            ['**Spasmodic (cervical dystonia)**', 'Involuntary spasm of SCM/trapezius (the slide prints "dystocia"; the term is **dystonia**)'],
            ['**Rheumatic**', '—'],
            ['**Reflexive**', 'Inflamed lymph nodes irritate the **spinal accessory nerve**'],
          ],
          caption: 'Head **tilted toward** the affected SCM, **chin pointing to the opposite side**; from spasm or contracture of CN XI muscles (SCM, trapezius).',
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'SCM in OMM',
          beyondLecture: true,
          items: [
            'A hypertonic SCM holds the head **side-bent toward** and **rotated away from** the tight muscle (the same posture as torticollis).',
            'Treat with soft tissue/MET or counterstrain (anterior cervical tender points); in infants, gentle stretching for congenital muscular torticollis.',
            'Avoid deep pressure over the **carotid sheath** (carotid sinus) when working anterior to SCM.',
          ],
        },
        { type: 'slide', n: 14, caption: 'Triangles of the neck.', identify: ['Anterior and posterior triangles', 'Sternocleidomastoid'] },
        { type: 'slide', n: 15, caption: 'Sternocleidomastoid.', identify: ['Sternal and clavicular heads', 'Lesser supraclavicular fossa', 'Mastoid insertion'] },
        { type: 'slide', n: 16, caption: 'Actions of SCM and torticollis.', identify: ['Head tilted to the affected side', 'Chin to the opposite side'] },
      ],
    },

    {
      id: 'posterior',
      title: 'Posterior triangle and cervical plexus',
      nodes: [
        {
          type: 'table',
          title: 'Boundaries',
          head: ['Part', 'Formed by'],
          rows: [
            ['**Anterior**', 'Posterior border of **SCM**'],
            ['**Posterior**', 'Anterior border of **trapezius**'],
            ['**Base**', '**Middle third of the clavicle**'],
            ['**Apex**', '**Superior nuchal line**, in the small gap between SCM and trapezius'],
            ['**Roof**', '**Investing fascia** (superficial fascia above it: platysma, **EJV**, cutaneous nerves, superficial nodes)'],
            ['**Floor**', '**Prevertebral fascia** over (top to bottom) **splenius, levator scapulae, scalenus medius**'],
            ['**Subdivisions**', 'Inferior belly of **omohyoid** → larger upper **occipital** triangle, smaller lower **omoclavicular (subclavian)** triangle'],
          ],
        },
        { type: 'svg', title: 'Contents of the posterior triangle', svg: ptSvg },
        {
          type: 'table',
          title: 'Contents',
          head: ['Structure', 'Details'],
          rows: [
            ['**External jugular vein**', 'Deep to platysma; formed by the **posterior auricular** vein + **posterior division of the retromandibular** vein in the lower parotid; crosses SCM obliquely, **pierces the roof** at the anteroinferior angle → **subclavian vein**. Tributaries here: transverse cervical, suprascapular, anterior jugular veins'],
            ['**Accessory nerve (CN XI)**', 'Emerges **just above the middle of SCM\'s posterior border**, runs down and back **stuck to the inner surface of the roof**, disappears under trapezius **~5 cm above the clavicle**'],
            ['**Lesser occipital (C2)**', 'Ascends along the posterior border of SCM: scalp behind the ear'],
            ['**Great auricular (C2, C3)**', 'Ascends across SCM: skin over the **parotid**, ear and mastoid'],
            ['**Transverse cervical (C2, C3)**', 'Crosses the middle of SCM: skin of the **anterior and lateral neck**'],
            ['**Supraclavicular (C3, C4)**', 'Descend: skin over the **clavicle and shoulder**'],
            ['**Brachial plexus trunks**', 'Emerge between **scalenus anterior and medius** within the **axillary sheath**'],
            ['**Muscular branches**', 'To trapezius and levator scapulae (C2–C3; also C3–C4)'],
            ['**Subclavian artery / vein**', 'Artery **behind** scalenus anterior; vein **in front** of its tendon'],
            ['**Transverse cervical and suprascapular aa.**', 'From the **thyrocervical trunk**'],
            ['**Occipital artery**', 'Crosses the **apex**'],
            ['**Lymph nodes**', '2–3 at the apex (subcutaneous); several **above the clavicle**'],
            ['**Omohyoid (inferior belly)**', 'Crosses the lower part, held by a fascial sling'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Clinical: posterior triangle',
          items: [
            'The most common posterior triangle swelling is **enlarged supraclavicular lymph nodes**.',
            'A hard **left supraclavicular node (Virchow node)** can be the first sign of an **upper abdominal malignancy** (beyond lecture: gastric cancer; lymph reaching the thoracic duct near its end; **Troisier sign**).',
            'In **lymph node biopsy**, preserve the **spinal accessory nerve**: it lies just under the roof. Beyond lecture: injury here spares SCM but paralyzes **trapezius** → **shoulder droop** and weak arm **abduction above 90°**/shrug.',
          ],
        },
        {
          type: 'list',
          title: 'Cervical plexus',
          items: [
            'Lies on **scalenus medius**, under SCM, **deep to the prevertebral fascia**; formed by loops of the **anterior rami of C1–C4**, each receiving a **gray ramus** from the **superior cervical ganglion**.',
            '**Cutaneous** branches: lesser occipital, great auricular, transverse cervical, supraclavicular.',
            '**C1** fibers ride with the **hypoglossal nerve** to form the **superior root of the ansa cervicalis** and the nerves to **thyrohyoid** and **geniohyoid**.',
            'Branches to SCM and trapezius join CN XI (**proprioceptive**).',
            '**Inferior root of the ansa cervicalis**: **C2 + C3**, spirals around the **IJV** to join the superior root (C1).',
            '**Phrenic nerve**: mainly **C4** (+ C3, C5); runs **vertically over scalenus anterior**, passes **behind the subclavian vein** into the mediastinum.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why a cervical plexus block is risky in lung disease',
          items: [
            'The block is placed along the **posterior border of SCM at the junction of its upper and middle thirds**: **Erb point** (nerve point of the neck), where the cutaneous branches emerge.',
            'Local anesthetic can spread to the **phrenic nerve (C3–C5)** lying on scalenus anterior → **paralysis of that hemidiaphragm**.',
            'Healthy patients tolerate it; someone with **respiratory disease** may not, so the block is avoided (and **bilateral** blocks are never done).',
          ],
        },
        { type: 'slide', n: 17, caption: 'Boundaries of the posterior triangle.', identify: ['SCM', 'Trapezius', 'Clavicle', 'Floor muscles'] },
        { type: 'slide', n: 18, caption: 'Subdivisions and the external jugular vein.', identify: ['Occipital and omoclavicular triangles', 'External jugular vein'] },
        { type: 'slide', n: 19, caption: 'Nerves in the posterior triangle.', identify: ['Accessory nerve', 'Cutaneous branches of the cervical plexus', 'Brachial plexus trunks'] },
        { type: 'slide', n: 20, caption: 'Vessels and lymph nodes.', identify: ['Subclavian artery and vein', 'Transverse cervical and suprascapular arteries', 'Omohyoid'] },
        { type: 'slide', n: 21, caption: 'Supraclavicular nodes and Virchow node.', identify: ['Enlarged supraclavicular node'] },
        { type: 'slide', n: 22, caption: 'Cervical plexus.', identify: ['Loops of C1–C4', 'Ansa cervicalis', 'Phrenic nerve on scalenus anterior'] },
        { type: 'slide', n: 23, caption: 'Cervical plexus block at Erb point.', identify: ['Posterior border of SCM, upper-middle third'] },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'The platysma is innervated by the:',
      choices: [
        { text: 'Transverse cervical nerve', why: 'Sensory.' },
        { text: 'Cervical branch of the facial nerve', why: 'Correct.' },
        { text: 'Accessory nerve', why: 'SCM, trapezius.' },
        { text: 'Ansa cervicalis', why: 'Infrahyoids.' },
        { text: 'Marginal mandibular nerve only', why: 'Lip depressors.' },
      ],
      answer: 1,
      explanation: 'Platysma is a muscle of facial expression: **cervical branch of CN VII**.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which layer of deep cervical fascia splits to enclose the sternocleidomastoid, trapezius, and the parotid and submandibular glands?',
      choices: [
        { text: 'Pretracheal', why: 'Thyroid, trachea, esophagus.' },
        { text: 'Investing', why: 'Correct.' },
        { text: 'Prevertebral', why: 'Column and deep muscles.' },
        { text: 'Alar', why: 'Retropharyngeal space.' },
        { text: 'Buccopharyngeal', why: 'Pharynx.' },
      ],
      answer: 1,
      explanation: '**Investing** layer: SCM, trapezius, parotid, submandibular gland.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'The axillary sheath is a prolongation of the:',
      choices: [
        { text: 'Investing fascia', why: 'No.' },
        { text: 'Pretracheal fascia', why: 'No.' },
        { text: 'Prevertebral fascia', why: 'Correct.' },
        { text: 'Carotid sheath', why: 'No.' },
        { text: 'Clavipectoral fascia', why: 'Different.' },
      ],
      answer: 2,
      explanation: 'Prevertebral fascia covers the plexus trunks and extends as the **axillary sheath**.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which structure lies outside the carotid sheath, behind it on the prevertebral fascia?',
      choices: [
        { text: 'Vagus nerve', why: 'Inside.' },
        { text: 'Internal jugular vein', why: 'Inside.' },
        { text: 'Cervical sympathetic trunk', why: 'Correct.' },
        { text: 'Common carotid artery', why: 'Inside.' },
        { text: 'Deep cervical lymph nodes', why: 'Some inside.' },
      ],
      answer: 2,
      explanation: 'Lecture: the **sympathetic trunk** lies **between the carotid sheath and the prevertebral fascia**, outside the sheath.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'The retropharyngeal ("danger") space extends inferiorly into the:',
      choices: [
        { text: 'Axilla', why: 'Axillary sheath route.' },
        { text: 'Superior and posterior mediastinum', why: 'Correct.' },
        { text: 'Anterior mediastinum only', why: 'Pretracheal route.' },
        { text: 'Submandibular space', why: 'Above.' },
        { text: 'Carotid sheath', why: 'Lateral boundary.' },
      ],
      answer: 1,
      explanation: 'From the skull base through the **superior into the posterior mediastinum** (to the diaphragm).',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Contraction of the right sternocleidomastoid alone:',
      choices: [
        { text: 'Tilts the head to the left and turns the face to the left', why: 'No.' },
        { text: 'Tilts the head to the right and turns the face to the left', why: 'Correct.' },
        { text: 'Tilts the head to the right and turns the face to the right', why: 'No.' },
        { text: 'Extends the neck only', why: 'No.' },
        { text: 'Elevates the clavicle only', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Ipsilateral **tilt**, contralateral **rotation** of the face.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'The floor of the posterior triangle is formed by the prevertebral fascia over which muscles (top to bottom)?',
      choices: [
        { text: 'SCM, trapezius, omohyoid', why: 'Boundaries.' },
        { text: 'Splenius, levator scapulae, scalenus medius', why: 'Correct.' },
        { text: 'Digastric, stylohyoid, mylohyoid', why: 'Suprahyoid.' },
        { text: 'Sternohyoid, sternothyroid, thyrohyoid', why: 'Infrahyoid.' },
        { text: 'Longus colli and capitis', why: 'Prevertebral muscles, medial.' },
      ],
      answer: 1,
      explanation: 'Floor: **splenius, levator scapulae, scalenus medius** (per lecture).',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'The spinal accessory nerve in the posterior triangle:',
      choices: [
        { text: 'Lies deep to the prevertebral fascia', why: 'That is the cervical plexus.' },
        { text: 'Runs just under the investing fascia (roof) from SCM to trapezius', why: 'Correct.' },
        { text: 'Runs with the subclavian artery', why: 'No.' },
        { text: 'Pierces scalenus anterior', why: 'No.' },
        { text: 'Lies in the carotid sheath', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Adherent to the **inner surface of the roof**: superficial and vulnerable.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'The external jugular vein is formed by the union of the:',
      choices: [
        { text: 'Facial and retromandibular veins', why: 'Common facial vein (to IJV).' },
        { text: 'Posterior auricular vein and posterior division of the retromandibular vein', why: 'Correct.' },
        { text: 'Superficial temporal and maxillary veins', why: 'Retromandibular vein.' },
        { text: 'Anterior jugular veins', why: 'Tributaries.' },
        { text: 'Subclavian and IJV', why: 'Brachiocephalic.' },
      ],
      answer: 1,
      explanation: 'EJV: **posterior auricular + posterior retromandibular** → subclavian vein.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The supraclavicular nerves arise from:',
      choices: [
        { text: 'C2', why: 'Lesser occipital.' },
        { text: 'C2, C3', why: 'Great auricular / transverse cervical.' },
        { text: 'C3, C4', why: 'Correct.' },
        { text: 'C5, C6', why: 'Brachial plexus.' },
        { text: 'C1', why: 'No cutaneous.' },
      ],
      answer: 2,
      explanation: 'Supraclavicular **C3–C4** → skin over the clavicle and shoulder.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'The phrenic nerve descends on the anterior surface of which muscle?',
      choices: [
        { text: 'Scalenus medius', why: 'Plexus lies on it.' },
        { text: 'Scalenus anterior', why: 'Correct.' },
        { text: 'Levator scapulae', why: 'No.' },
        { text: 'Longus colli', why: 'No.' },
        { text: 'SCM', why: 'Deep to SCM, but on scalenus anterior.' },
      ],
      answer: 1,
      explanation: 'Phrenic (C3–C5, mainly C4) runs vertically over **scalenus anterior**, behind the subclavian vein.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'The inferior root of the ansa cervicalis is formed by fibers from:',
      choices: [
        { text: 'C1 only', why: 'Superior root.' },
        { text: 'C2 and C3', why: 'Correct.' },
        { text: 'C3 and C4', why: 'No.' },
        { text: 'C4 and C5', why: 'No.' },
        { text: 'CN XII', why: 'Superior root travels with XII.' },
      ],
      answer: 1,
      explanation: 'Inferior root **C2–C3** spirals around the **IJV**; superior root = **C1** via XII.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 3-year-old with a recent sore throat has fever, drooling, refuses to swallow, holds his neck stiffly and has noisy breathing. The posterior pharyngeal wall bulges forward. Which space is infected, and where can it spread?',
      choices: [
        { text: 'Submandibular space; floor of mouth', why: 'Ludwig angina.' },
        { text: 'Retropharyngeal space; down into the superior and posterior mediastinum', why: 'Correct.' },
        { text: 'Carotid sheath; cranial cavity', why: 'No.' },
        { text: 'Suprasternal space; anterior chest', why: 'No.' },
        { text: 'Parotid space; face', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Retropharyngeal abscess**: children <4 (suppurating retropharyngeal nodes); spreads to the **mediastinum**.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 64-year-old man with weight loss and early satiety has a hard, fixed, nontender node just above the medial end of the left clavicle. What does it most likely indicate?',
      choices: [
        { text: 'Reactive node from a skin infection of the arm', why: 'Axillary.' },
        { text: 'Metastasis from an upper abdominal (e.g., gastric) malignancy: Virchow node', why: 'Correct.' },
        { text: 'Thyroid nodule', why: 'Midline/anterior.' },
        { text: 'Cervical rib', why: 'Bony.' },
        { text: 'Branchial cleft cyst', why: 'Anterior to SCM, young.' },
      ],
      answer: 1,
      explanation: '**Virchow node**: left supraclavicular; upper abdominal cancer via the thoracic duct.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'After a lymph node biopsy in the right posterior triangle, a 38-year-old has a drooping right shoulder and can\'t shrug or raise the arm fully overhead. Head turning is normal. Which nerve was injured, and why is SCM spared?',
      choices: [
        { text: 'Long thoracic; SCM is not involved', why: 'Winging; no shoulder droop.' },
        { text: 'Spinal accessory nerve, injured distal to its SCM branch', why: 'Correct.' },
        { text: 'Suprascapular; SCM is supplied by C2', why: 'Weak abduction start/ER.' },
        { text: 'Dorsal scapular; SCM by C3', why: 'Rhomboids.' },
        { text: 'Phrenic; SCM by C4', why: 'No.' },
      ],
      answer: 1,
      explanation: '**CN XI** crosses the triangle under the roof after supplying SCM → **trapezius** paralysis only.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 3-week-old has a firm, nontender mass in the right side of the neck; the head is tilted to the right and the chin points to the left. Which muscle is involved?',
      choices: [
        { text: 'Left sternocleidomastoid', why: 'Would tilt left.' },
        { text: 'Right sternocleidomastoid', why: 'Correct.' },
        { text: 'Right trapezius', why: 'No.' },
        { text: 'Right scalenus anterior', why: 'No.' },
        { text: 'Right platysma', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Congenital muscular torticollis**: fibrosis of the **right SCM** → tilt right, face left.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'An anesthesiologist is asked to perform a superficial cervical plexus block for carotid surgery in a 70-year-old with severe COPD. Why is this a concern?',
      choices: [
        { text: 'The block anesthetizes the vagus nerve', why: 'No.' },
        { text: 'Spread to the phrenic nerve can paralyze a hemidiaphragm', why: 'Correct.' },
        { text: 'It blocks the recurrent laryngeal nerve only', why: 'Possible, but not the lecture\'s point.' },
        { text: 'It blocks the brachial plexus', why: 'No.' },
        { text: 'It causes Horner syndrome only', why: 'Not the main concern.' },
      ],
      answer: 1,
      explanation: 'Phrenic (C3–C5) lies on scalenus anterior near the injection; respiratory disease can\'t tolerate a paralyzed hemidiaphragm.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'For central venous access, a physician palpates a small triangular depression between the sternal and clavicular heads of SCM just above the clavicle. Which vessel lies beneath it?',
      choices: [
        { text: 'Subclavian artery', why: 'Behind scalenus anterior, lateral.' },
        { text: 'Internal jugular vein', why: 'Correct.' },
        { text: 'External jugular vein', why: 'Superficial, lateral.' },
        { text: 'Common carotid artery', why: 'Medial to the IJV.' },
        { text: 'Anterior jugular vein', why: 'Suprasternal.' },
      ],
      answer: 1,
      explanation: 'The **lesser supraclavicular fossa** overlies the lower **IJV**.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'An emergency physician is closing a deep transverse laceration of the anterior neck. Why should the platysma be sutured as a separate layer from the skin?',
      choices: [
        { text: 'To protect the carotid sheath', why: 'Deeper.' },
        { text: 'Unsutured platysma fibers pull the skin edges apart, widening the scar', why: 'Correct.' },
        { text: 'To prevent EJV thrombosis', why: 'No.' },
        { text: 'Platysma has no blood supply', why: 'No.' },
        { text: 'To reattach the investing fascia', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lecture: suture skin and **platysma** separately, or contraction distorts the wound → ugly scar.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 45-year-old with cervical spine tuberculosis develops a fluctuant swelling behind the left SCM and mild dysphagia. MRI shows a collection anterior to C3–C5 deep to the prevertebral fascia. Which space contains the pus?',
      choices: [
        { text: 'Retropharyngeal space', why: 'In front of the prevertebral fascia.' },
        { text: 'Prevertebral space', why: 'Correct.' },
        { text: 'Pretracheal space', why: 'No.' },
        { text: 'Carotid sheath', why: 'No.' },
        { text: 'Suprasternal space', why: 'No.' },
      ],
      answer: 1,
      explanation: 'TB vertebral pus lifts the **prevertebral fascia**; it can point laterally behind SCM or break into the retropharyngeal space.',
      omm: false,
    },
    {
      id: 'c9',
      stem:
        'A DO finds a hypertonic, tender left SCM in a patient whose head is held side-bent left and rotated right. Which posture would shorten (relax) this muscle for an indirect or counterstrain approach?',
      choices: [
        { text: 'Side-bend right, rotate left', why: 'Lengthens it.' },
        { text: 'Side-bend left, rotate right', why: 'Correct.' },
        { text: 'Pure extension', why: 'No.' },
        { text: 'Side-bend left, rotate left', why: 'Rotating left stretches the left SCM.' },
        { text: 'Pure flexion only', why: 'Incomplete.' },
      ],
      answer: 1,
      explanation: 'Left SCM: **tilts left, turns the face right**; positioning into that posture shortens it.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
