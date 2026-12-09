// Source: ANATOMY/01 Thoracic Wall_ PPT (with voiceover) (1).pptx — Kamal Abouzaid, MD, PhD (41 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const icsSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Intercostal space in vertical section: three muscle layers, the vein-artery-nerve bundle under the upper rib, and safe needle positions">
<style>
.ic-t{fill:var(--ink);font-size:13px;font-weight:700}
.ic-s{fill:var(--muted);font-size:11px}
.ic-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.ic-r{fill:var(--ink);font-size:11px;font-weight:700}
.ic-ln{stroke:var(--muted);stroke-width:1}
</style>
<text class="ic-t" x="340" y="18" text-anchor="middle">Intercostal space, vertical section</text>
<text class="ic-s" x="150" y="40" text-anchor="middle">OUTSIDE</text>
<rect x="346" y="30" width="324" height="262" rx="12" fill="var(--fill5)"/>
<text class="ic-s" x="560" y="50" text-anchor="middle">PLEURAL CAVITY / LUNG</text>
<rect x="200" y="50" width="124" height="56" rx="18" fill="var(--fill1)" stroke="var(--ink)" stroke-width="1.5"/>
<text class="ic-s" x="250" y="82" text-anchor="middle">rib above</text>
<rect x="200" y="214" width="124" height="56" rx="18" fill="var(--fill1)" stroke="var(--ink)" stroke-width="1.5"/>
<text class="ic-s" x="250" y="246" text-anchor="middle">rib below</text>
<rect x="206" y="106" width="28" height="108" fill="var(--fill2)" stroke="var(--c1)"/>
<rect x="238" y="106" width="28" height="108" fill="var(--fill3)" stroke="var(--c3)"/>
<rect x="292" y="106" width="28" height="108" fill="var(--fill4)" stroke="var(--c6)"/>
<text class="ic-r" transform="translate(224,160) rotate(-90)" text-anchor="middle">External</text>
<text class="ic-r" transform="translate(256,160) rotate(-90)" text-anchor="middle">Internal</text>
<text class="ic-r" transform="translate(310,160) rotate(-90)" text-anchor="middle">Innermost</text>
<line x1="338" y1="34" x2="338" y2="290" stroke="var(--c2)" stroke-width="2.5"/>
<circle cx="279" cy="116" r="6" fill="var(--c1)"/>
<circle cx="279" cy="132" r="6" fill="var(--c2)"/>
<circle cx="279" cy="148" r="6" fill="var(--c4)"/>
<circle cx="279" cy="204" r="4" fill="var(--c4)"/>
<line class="ic-ln" x1="286" y1="116" x2="420" y2="96"/>
<text class="ic-b" x="424" y="100" fill="var(--c1)">Vein</text>
<line class="ic-ln" x1="286" y1="132" x2="420" y2="122"/>
<text class="ic-b" x="424" y="126" fill="var(--c2)">Artery</text>
<line class="ic-ln" x1="286" y1="148" x2="420" y2="148"/>
<text class="ic-b" x="424" y="152" fill="var(--c4)">Nerve</text>
<text class="ic-s" x="424" y="170">V-A-N top to bottom, in the costal groove,</text>
<text class="ic-s" x="424" y="184">between internal and innermost layers</text>
<line class="ic-ln" x1="284" y1="204" x2="420" y2="206"/>
<text class="ic-s" x="424" y="210">collateral branches (upper border of rib below)</text>
<text class="ic-s" x="424" y="282">parietal pleura + endothoracic fascia</text>
<line x1="160" y1="100" x2="226" y2="110" stroke="var(--c3)" stroke-width="2.5"/>
<path d="M226,110 L216,104 L215,114 Z" fill="var(--c3)"/>
<text class="ic-b" x="16" y="94" fill="var(--c3)">Intercostal nerve block</text>
<text class="ic-s" x="16" y="108">at the lower border of the rib</text>
<line x1="160" y1="206" x2="330" y2="206" stroke="var(--c6)" stroke-width="2.5"/>
<path d="M334,206 L322,200 L322,212 Z" fill="var(--c6)"/>
<text class="ic-b" x="16" y="200" fill="var(--c6)">Thoracentesis / chest tube</text>
<text class="ic-s" x="16" y="214">just ABOVE the rib below</text>
</svg>`

const azySvg = `
<svg viewBox="0 0 680 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Azygos system of veins, anterior view">
<style>
.az-t{fill:var(--ink);font-size:13px;font-weight:700}
.az-s{fill:var(--muted);font-size:11px}
.az-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.az-v{fill:none;stroke-width:6;stroke-linecap:round;stroke-linejoin:round}
</style>
<text class="az-t" x="340" y="18" text-anchor="middle">Azygos system, anterior view (patient's right on the left)</text>
<rect x="325" y="50" width="30" height="250" rx="6" fill="var(--fill1)" stroke="var(--ink)" stroke-width="1.2"/>
<text class="az-s" x="340" y="98" text-anchor="middle">T4</text>
<text class="az-s" x="340" y="166" text-anchor="middle">T8</text>
<text class="az-s" x="340" y="187" text-anchor="middle">T9</text>
<path class="az-v" d="M470,40 L232,40" stroke="var(--c1)"/>
<text class="az-s" x="478" y="44">L. brachiocephalic v.</text>
<path class="az-v" d="M232,32 L232,150" stroke="var(--c1)"/>
<text class="az-b" x="222" y="140" text-anchor="end" fill="var(--c1)">SVC</text>
<path class="az-v" d="M300,300 L300,104 C300,80 270,78 236,90" stroke="var(--c2)"/>
<text class="az-b" x="292" y="250" text-anchor="end" fill="var(--c2)">AZYGOS</text>
<text class="az-s" x="292" y="264" text-anchor="end">R. ascending lumbar + subcostal</text>
<text class="az-s" x="230" y="76" text-anchor="end">arches over R. lung root (T4)</text>
<path class="az-v" d="M390,300 L390,196" stroke="var(--c3)"/>
<path d="M390,196 L304,192" fill="none" stroke="var(--c3)" stroke-width="5" stroke-dasharray="7 4"/>
<text class="az-b" x="400" y="250" fill="var(--c3)">HEMIAZYGOS</text>
<text class="az-s" x="400" y="264">from back of L. renal v.;</text>
<text class="az-s" x="400" y="278">L. post. intercostals 9–11 + subcostal</text>
<path class="az-v" d="M390,112 L390,176" stroke="var(--c6)"/>
<path d="M390,176 L304,172" fill="none" stroke="var(--c6)" stroke-width="5" stroke-dasharray="7 4"/>
<text class="az-b" x="400" y="140" fill="var(--c6)">ACCESSORY HEMIAZYGOS</text>
<text class="az-s" x="400" y="154">L. post. intercostals 5–8</text>
<path class="az-v" d="M390,100 L390,60 L420,40" stroke="var(--c5)"/>
<text class="az-b" x="400" y="80" fill="var(--c5)">L. superior intercostal v.</text>
<text class="az-s" x="400" y="94">spaces 2–4 → L. brachiocephalic</text>
<text class="az-s" x="400" y="210">crosses behind aorta + thoracic duct (T8, T9)</text>
<text class="az-s" x="292" y="196" text-anchor="end">R. superior intercostal v.</text>
<text class="az-s" x="292" y="210" text-anchor="end">(spaces 2–4) → azygos</text>
</svg>`

export default {
  summary: [
    '**Skeleton:** 12 thoracic vertebrae, 12 pairs of ribs + costal cartilages, sternum; a truncated cone roofed by the **suprapleural membrane (Sibson fascia**: C7 TP → inner border of rib 1) and floored by the domed diaphragm. **Inlet** = T1 body, first ribs/cartilages, manubrium (kidney-shaped, slopes down and forward). **Outlet** = T12, ribs 11–12, costal cartilages 7–12 (costal margin), closed by the diaphragm. **Sternal angle** (manubriosternal joint) = **T4/T5 disc**, **2nd costal cartilage**; **xiphisternal junction** = 7th cartilage.',
    '**Ribs:** **true 1–7** (vertebrosternal), **false 8–12**: **vertebrochondral 8–10**, **floating 11–12**. A typical rib\'s **head** has two facets (own vertebra + the one above); the **tubercle** meets the TP of its own vertebra; the **costal groove** runs along the inner lower border. Atypical: **rib 1** (one head facet, broad flat surfaces), **rib 2** (flat, twice as long), **rib 10** (single head facet), **ribs 11–12** (no neck or tubercle). **Joints:** rib 1–manubrium = **primary cartilaginous**; ribs 2–7–sternum = **plane synovial**; costochondral = **primary cartilaginous**; costovertebral and costotransverse = **plane synovial** (none at ribs 11–12).',
    '**Cervical rib (1%) → thoracic outlet syndrome:** **neurogenic** (most common; brachial plexus between rib 1 and the scalenes; worse with the arm overhead), **venous** (subclavian vein between clavicle and rib 1 → thrombosis; sudden swollen, discolored arm), **arterial** (rarest; subclavian artery → **post-stenotic aneurysm**, limb ischemia).',
    '**Intercostal muscles:** **external** (down and forward; to the costochondral junction, then a membrane; **inspiration**), **internal** (down and back; sternum to the rib angle; **expiration**, but the **interchondral part elevates** in forced inspiration), **innermost / subcostales / transversus thoracis** (depressors). The **neurovascular bundle (V-A-N)** lies in the **costal groove between the internal and innermost layers**, so a **chest tube/thoracentesis needle goes just above the rib below**.',
    '**Vessels and lymph:** posterior intercostal aa. from the **superior intercostal a.** (spaces 1–2; costocervical trunk) and the **aorta** (3–11); **internal thoracic a.** (subclavian) → anterior intercostals 1–6, ends at the **6th space** as **superior epigastric + musculophrenic** (anterior intercostals 7–11). **Azygos** (R. ascending lumbar + subcostal) arches over the right lung root into the **SVC**; **hemiazygos** (back of L. renal v.) crosses at **T9**, **accessory hemiazygos** at **T8**; they are collateral routes when the **SVC or IVC is obstructed**. Lymph: front → **parasternal** nodes; back → **posterior intercostal** nodes (upper → bronchomediastinal trunk, lower → **thoracic duct**). **Shingles** follows a dermatome because VZV lies dormant in one **dorsal root ganglion**.',
  ],

  sections: [
    {
      id: 'skeleton',
      title: 'Skeletal framework, apertures and the sternum',
      nodes: [
        {
          type: 'list',
          items: [
            'Shaped like a **truncated cone**: narrowest above, widening below, flattened front to back.',
            'Skeleton: **12 thoracic vertebrae, 12 pairs of ribs and costal cartilages, sternum**.',
            '**Roof**: suprapleural membrane. **Floor**: the diaphragm, which domes up high, so the thoracic cavity is **much smaller** than the bony cage suggests (the cage also protects the **liver, spleen, upper stomach and kidneys**).',
            'Functions: protect viscera, **mechanical framework for respiration**, muscle attachments.',
          ],
        },
        {
          type: 'table',
          head: ['Structure', 'Formed by / attachments', 'Notes'],
          rows: [
            ['**Suprapleural membrane (Sibson fascia)**', 'Extension of the **endothoracic fascia**; **TP of C7** above, **inner margin of rib 1** laterally', 'Receives scalene fibers; covers the **cervical pleura**'],
            ['**Superior aperture (inlet)**', '**Body of T1**, **first ribs and cartilages**, **manubrium**', '**Kidney-shaped**; slopes **downward and forward**'],
            ['**Inferior aperture (outlet)**', '**Body of T12**, **ribs 11 and 12**, **costal cartilages 7–12** (costal margin)', 'Closed by the **diaphragm**'],
          ],
          caption: 'Beyond lecture: clinicians often call the superior aperture the "thoracic outlet" (hence thoracic outlet syndrome).',
        },
        {
          type: 'table',
          title: 'Sternum',
          head: ['Part', 'Features'],
          rows: [
            ['**Manubrium**', '**Jugular (suprasternal) notch**; clavicular notches for the **SC joints**; lateral border with the **1st costal cartilage**; inferior border with the body'],
            ['**Sternal angle (of Louis)**', 'Manubriosternal joint (**symphysis**) at the **T4/T5 disc**; the **2nd costal cartilage** articulates here: count ribs and spaces from it'],
            ['**Body**', 'Lateral notches for **costal cartilages 3–6**'],
            ['**Xiphoid process**', 'May be **bifid**; the **7th costal cartilage** meets the xiphisternal junction'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'The sternal angle plane',
          beyondLecture: true,
          items: [
            'The horizontal plane through the sternal angle and T4/T5 marks the **arch of the aorta** (begins and ends), the **tracheal bifurcation (carina)**, the **azygos arch into the SVC**, the border of the **superior and inferior mediastinum**, and the **ligamentum arteriosum / left recurrent laryngeal nerve** hooking under the arch.',
          ],
        },
        {
          type: 'list',
          title: 'Sternal bone marrow',
          items: [
            'The sternum is **subcutaneous**, so a needle can pass through the hard cortex into the **marrow cavity**.',
            'Aspirated marrow is examined microscopically to diagnose blood diseases such as **leukemia**.',
          ],
        },
        { type: 'slide', n: 5, caption: 'Thoracic skeleton.', identify: ['Thoracic vertebrae', 'Ribs and costal cartilages', 'Sternum'] },
        { type: 'slide', n: 7, caption: 'Suprapleural membrane (Sibson fascia).', identify: ['Attachment to the C7 transverse process', 'Inner border of rib 1', 'Cervical pleura'] },
        { type: 'slide', n: 8, caption: 'Superior and inferior thoracic apertures.', identify: ['T1, rib 1, manubrium', 'T12, ribs 11–12, costal margin'] },
        { type: 'slide', n: 9, caption: 'Manubrium.', identify: ['Jugular notch', 'Clavicular notch', 'Facet for the 1st costal cartilage'] },
        { type: 'slide', n: 10, caption: 'Body and xiphoid; sternal angle.', identify: ['Sternal angle with the 2nd cartilage', 'Notches for cartilages 3–6', 'Xiphisternal junction'] },
      ],
    },

    {
      id: 'ribs',
      title: 'Vertebrae, ribs and joints',
      nodes: [
        {
          type: 'table',
          title: 'Thoracic vertebrae and the ribs',
          head: ['Vertebra', 'Rib articulations'],
          rows: [
            ['**Typical**', '**Superior demifacet** → part of the head of its **own rib**; **inferior demifacet** → head of the **rib below**; **transverse costal facet** → **tubercle** of its own rib'],
            ['**T1**', '**Complete** superior facet for the single facet on the head of **rib 1**; small inferior demifacet for rib 2'],
            ['**T10**', 'Only its own rib; **one complete facet** on the body, no inferior demifacet'],
            ['**T11, T12**', 'One complete facet on the body; **no transverse costal facets**'],
          ],
        },
        {
          type: 'table',
          title: 'Classifying ribs',
          head: ['Class', 'Ribs', 'Anterior attachment'],
          rows: [
            ['**True (vertebrosternal)**', '**1–7**', 'Directly to the sternum by their own cartilages'],
            ['**False: vertebrochondral**', '**8–10**', 'Cartilage joins the cartilage above (costal margin)'],
            ['**False: floating**', '**11–12**', '**None**'],
          ],
        },
        {
          type: 'list',
          title: 'Typical rib',
          items: [
            'Anterior end continuous with its **costal cartilage**.',
            '**Head**: two facets separated by a crest. The **superior** facet meets the inferior demifacet of the **vertebra above**; the **inferior** facet meets the superior demifacet of **its own** vertebra.',
            '**Neck**: short flat part between head and tubercle.',
            '**Tubercle**: medial **articular** part (facet for the TP of its own vertebra) + lateral **non-articular** part (ligaments).',
            '**Shaft**: slopes down and back to the **angle**, then twists forward. Sharp lower border with the **costal groove** on its inner surface.',
          ],
        },
        {
          type: 'table',
          title: 'Atypical ribs',
          head: ['Rib', 'Features'],
          rows: [
            ['**1**', 'Broad **superior and inferior** surfaces; slopes down from T1 to the manubrium; **one** facet on the head; roughened upper surface (muscle/ligament attachments)'],
            ['**2**', 'Flat like rib 1 but **twice as long**; articulates like a typical rib'],
            ['**10**', '**Single** head facet for its own vertebra; joins the costal margin'],
            ['**11, 12**', 'Only the bodies of their own vertebrae; **no neck or tubercle**; short, little curve, pointed anteriorly'],
          ],
        },
        {
          type: 'table',
          title: 'Joints of the thoracic wall',
          head: ['Joint', 'Type'],
          rows: [
            ['**Rib 1 – manubrium** (sternocostal)', '**Primary cartilaginous (synchondrosis)**'],
            ['**Ribs 2–7 – sternum** (sternocostal)', '**Plane synovial**'],
            ['**Costochondral**', '**Primary cartilaginous** (no movement)'],
            ['**Interchondral** (cartilages 6–7, 7–8, 8–9)', '**Plane synovial**; 9–10 is **fibrous**'],
            ['**Costovertebral** (head)', '**Plane synovial**'],
            ['**Costotransverse** (tubercle–TP)', '**Plane synovial**; non-articular tubercle takes the lateral costotransverse ligament; **absent for ribs 11–12**'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why upper and lower ribs move differently',
          items: [
            'At **costotransverse joints 1–7**, the ribs **rotate**, raising the sternum forward: the **anteroposterior** diameter increases.',
            'At **costotransverse joints 8–10**, the ribs **glide**, lifting the lateral shafts: the **transverse** diameter increases.',
          ],
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'Rib motion in OMM',
          beyondLecture: true,
          items: [
            'Upper ribs (1–5) move mostly in **pump-handle** motion (AP diameter); lower ribs (6–10) in **bucket-handle** motion (transverse diameter); ribs **11–12** in **caliper** motion (no anterior attachment).',
            'The **sympathetic chain ganglia** lie on the **rib heads**, so **rib raising** is used to normalize sympathetic tone and improve chest wall motion and lymphatic flow.',
          ],
        },
        {
          type: 'table',
          title: 'Thoracic outlet syndrome (cervical rib in about 1%)',
          head: ['Type', 'What is compressed', 'Picture'],
          rows: [
            ['**Neurogenic**', '**Brachial plexus** between **rib 1 and the scalenes** (scalene triangle and/or subpectoral space)', 'Numbness, tingling, wasting, pain in the nerve distribution; **worse with the arm overhead**'],
            ['**Venous**', '**Subclavian vein** between the **clavicle and rib 1** → **thrombus**', '**Sudden swollen, discolored arm**; needs thrombolysis and surgical decompression'],
            ['**Arterial**', '**Subclavian artery**, with a **cervical rib** or first-rib anomaly', '**Rarest**; **post-stenotic aneurysm**; upper limb **ischemia** → urgent surgery'],
          ],
        },
        {
          type: 'table',
          title: 'Chest wall anomalies',
          head: ['Anomaly', 'Description'],
          rows: [
            ['**Pectus carinatum (pigeon chest)**', '**Projecting** sternum; unequal growth of the costal cartilages'],
            ['**Pectus excavatum (funnel chest)**', '**Sunken** sternum; cause unknown, may be inherited; severe cases can impair **heart and lung** function'],
          ],
        },
        { type: 'slide', n: 12, caption: 'Typical thoracic vertebra and rib articulations.', identify: ['Superior and inferior costal demifacets', 'Transverse costal facet'] },
        { type: 'slide', n: 13, caption: 'Atypical thoracic vertebrae.', identify: ['T1 complete superior facet', 'T10 single facet', 'T11–T12 without TP facets'] },
        { type: 'slide', n: 14, caption: 'True, false and floating ribs.', identify: ['Ribs 1–7', 'Ribs 8–10 joining the costal margin', 'Ribs 11–12'] },
        { type: 'slide', n: 15, caption: 'Typical rib.', identify: ['Head with two facets and crest', 'Neck and tubercle', 'Angle', 'Costal groove'] },
        { type: 'slide', n: 16, caption: 'First rib.', identify: ['Single head facet', 'Broad superior surface'] },
        { type: 'slide', n: 18, caption: 'Ribs 10, 11 and 12.', identify: ['Single head facet', 'No neck or tubercle on ribs 11–12'] },
        { type: 'slide', n: 19, caption: 'Cervical rib and thoracic outlet syndrome.', identify: ['Cervical rib on X-ray', 'Brachial plexus and subclavian vessels crossing rib 1'] },
        { type: 'slide', n: 20, caption: 'Sternocostal and costochondral joints.', identify: ['Rib 1 synchondrosis', 'Synovial joints of ribs 2–7'] },
        { type: 'slide', n: 21, caption: 'Interchondral joints.', identify: ['Interchondral joints 6–9'] },
        { type: 'slide', n: 23, caption: 'Costotransverse joint and rib movements.', identify: ['Tubercle on the transverse process', 'Lateral costotransverse ligament'] },
        { type: 'slide', n: 24, caption: 'Pectus carinatum and pectus excavatum.', identify: ['Projecting sternum', 'Sunken sternum'] },
      ],
    },

    {
      id: 'spaces',
      title: 'Intercostal spaces, muscles and nerves',
      nodes: [
        {
          type: 'list',
          items: [
            '**11 spaces** between adjacent ribs, filled by the intercostal muscles, supplied segmentally by the **anterior rami of T1–T11**.',
            'Main job of the intercostals: keep the spaces **rigid**, so they don\'t **bulge out in expiration** or get **sucked in during inspiration**.',
            'Superficial: deep fascia, superficial fascia, skin, and upper-limb/back muscles. Deep: the **endothoracic fascia** (loose, fatty) separating the wall from the **pleura**.',
          ],
        },
        {
          type: 'table',
          head: ['Muscle', 'Fibers / extent', 'Action'],
          rows: [
            ['**External intercostal** (outer)', '**Down and forward**, from the sharp lower border of the rib above to the upper border of the rib below; vertebral column → **costochondral junction**, then the **external intercostal membrane** to the sternum', '**Inspiration**: raises ribs; supports the space'],
            ['**Internal intercostal** (middle)', '**Down and back**, from the costal groove to the rib below; **sternum → rib angle**, then the **internal intercostal membrane**', '**Expiration**: lowers ribs. **Interosseous** part depresses in forced expiration; **interchondral** part **elevates** in forced inspiration'],
            ['**Innermost intercostal** (inner complex)', 'Inner surfaces of ribs, **lateral** wall', 'With the internal intercostals (depressor)'],
            ['**Subcostales** (inner complex)', '**Paravertebral gutter**; inner surface of one rib to the 2nd or 3rd rib below', 'Depress ribs'],
            ['**Transversus thoracis** (inner complex)', '**Back of the sternum** → costal cartilages **2–6**', 'Depresses the costal cartilages'],
          ],
          caption: 'All supplied by the related **intercostal nerves**.',
        },
        { type: 'svg', title: 'The intercostal space and where to put a needle', svg: icsSvg },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why "go above the rib" for a chest tube',
          items: [
            'The main **vein, artery and nerve** run in the **costal groove** under the **upper** rib, in the plane between the internal intercostal and the inner muscle complex.',
            'A needle or trocar placed **just above the rib that forms the lower boundary** of the space avoids the main bundle (only small collateral branches run there).',
            'An **intercostal nerve block** does the opposite: it targets the nerve, so the needle goes to the **lower border of the rib** above.',
          ],
        },
        {
          type: 'list',
          title: 'Intercostal nerves',
          items: [
            '**Ventral rami** of the thoracic spinal nerves (mixed), running in the **neurovascular plane** between the **internal intercostal** and the **inner complex**.',
            '**T7–T11** and the **subcostal nerve (T12)** continue to supply the **anterior abdominal wall**.',
            '**T1** gives a small branch to the 1st space and mostly **joins the brachial plexus**.',
            'Branches: **collateral** (muscles, **parietal pleura**), **lateral cutaneous** (pierces muscles to the skin), **anterior cutaneous** (upper six spaces; pierces the front of the space).',
          ],
        },
        {
          type: 'list',
          title: 'Intercostal nerve block (INB)',
          items: [
            'Anesthesia/analgesia of the chest and abdominal wall, by **landmarks or ultrasound**.',
            'Indications: thoracotomy, VATS, **chest tube placement**, breast surgery, **rib fractures**, upper abdominal procedures.',
            'For rib fractures, especially with lung disease, good analgesia prevents **respiratory failure, atelectasis and infection** (patients can breathe deeply and cough).',
            '**Several levels** are often needed because adjacent intercostal nerves **overlap**.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Shingles (herpes zoster)',
          items: [
            '**VZV** enters sensory ganglia during **varicella (chickenpox)** and stays **latent** in a **dorsal root ganglion**.',
            'On reactivation it travels down that ganglion\'s sensory fibers, so the **burning pain**, redness and **vesicles** follow **one dermatome**, usually on **one side of the trunk**.',
          ],
        },
        { type: 'slide', n: 3, caption: 'Thoracic dermatomes, anterior and posterior.', identify: ['T4 at the nipple', 'T10 at the umbilicus'] },
        { type: 'slide', n: 4, caption: 'Herpes zoster in a thoracic dermatome.', identify: ['Unilateral band of vesicles', 'Dorsal root ganglion'] },
        { type: 'slide', n: 27, caption: 'External intercostal muscle.', identify: ['Fibers running down and forward', 'External intercostal membrane anteriorly'] },
        { type: 'slide', n: 28, caption: 'Internal intercostal muscle.', identify: ['Fibers running down and back', 'Internal intercostal membrane posteriorly'] },
        { type: 'slide', n: 29, caption: 'Innermost intercostal.', identify: ['Innermost layer on the lateral wall'] },
        { type: 'slide', n: 31, caption: 'Transversus thoracis, posterior view of the anterior wall.', identify: ['Origin on the back of the sternum', 'Slips to cartilages 2–6'] },
        { type: 'slide', n: 32, caption: 'Neurovascular bundle and needle placement.', identify: ['Costal groove', 'V-A-N order', 'Needle just above the lower rib'] },
        { type: 'slide', n: 40, caption: 'Course and branches of a typical intercostal nerve.', identify: ['Collateral branch', 'Lateral cutaneous branch', 'Anterior cutaneous branch'] },
        { type: 'slide', n: 41, caption: 'Intercostal nerve block.', identify: ['Needle at the lower border of the rib', 'Ultrasound-guided approach'] },
      ],
    },

    {
      id: 'vessels',
      title: 'Arteries, veins and lymphatics',
      nodes: [
        {
          type: 'table',
          title: 'Arteries',
          head: ['Artery', 'Origin', 'Supplies / branches'],
          rows: [
            ['**Posterior intercostals, spaces 1–2**', '**Superior (supreme) intercostal a.**, from the **costocervical trunk**', 'Posterior upper two spaces'],
            ['**Posterior intercostals, spaces 3–11**', '**Thoracic aorta**', 'Dorsal, lateral and **collateral** branches (collateral runs low in the space)'],
            ['**Internal thoracic a.**', '**Subclavian a.**; runs deep to the cartilages beside the sternum', 'Pericardiacophrenic, **anterior intercostal**, anterior perforating; ends in the **6th space** as **superior epigastric + musculophrenic**'],
            ['**Anterior intercostals**', 'Spaces **1–6** from the **internal thoracic**; **7–11** from the **musculophrenic**', 'Anastomose with the posterior intercostals'],
          ],
        },
        {
          type: 'table',
          title: 'Veins',
          head: ['Vein', 'Drains into'],
          rows: [
            ['**Anterior intercostal vv.**', '**Internal thoracic** and **musculophrenic** veins'],
            ['**1st posterior intercostal v.**', '**Brachiocephalic** (or vertebral) vein'],
            ['**2nd–4th posterior intercostals**', 'Unite as the **superior intercostal v.**: **right → azygos**, **left → left brachiocephalic**'],
            ['**Lower eight posterior intercostals**', '**Azygos** (right); **hemiazygos** and **accessory hemiazygos** (left)'],
          ],
        },
        { type: 'svg', title: 'Azygos system', svg: azySvg },
        {
          type: 'table',
          title: 'Azygos system',
          head: ['Vein', 'Origin and course', 'Tributaries'],
          rows: [
            ['**Azygos**', 'Union of the **right ascending lumbar and subcostal** veins; enters through the **aortic opening** (lateral to the thoracic duct), ascends in the posterior mediastinum, **arches over the root of the right lung** into the **SVC**', 'Right posterior intercostals, **right bronchial**, pericardial, mediastinal, **esophageal** veins; hemiazygos systems; connects with the **vertebral venous plexuses**'],
            ['**Hemiazygos**', 'From the **back of the left renal vein**; pierces the left diaphragm; ascends left of the vertebrae to **T9**, then crosses right **behind the aorta and thoracic duct** to the azygos', '**Left subcostal** and left posterior intercostals **9–11**'],
            ['**Accessory hemiazygos**', 'Begins as the left **5th** posterior intercostal; descends to **T8**, then crosses right behind the aorta and duct to the azygos', 'Left posterior intercostals **5–8**'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Collateral routes between the venae cavae',
          items: [
            '**IVC obstruction**: blood from the abdomen, back and thorax returns through the **azygos, hemiazygos and accessory hemiazygos** veins to the SVC.',
            '**SVC obstruction above the azygos**: blood from the head and arms runs **down the veins of the abdominal wall**, back to the right atrium through the **IVC and the azygos system**.',
            'Clinically: dilated, tortuous veins on the chest and abdominal wall.',
          ],
        },
        {
          type: 'list',
          title: 'Lymphatic drainage',
          items: [
            'Lymph vessels follow the arteries.',
            '**Anterior** parts of the spaces → **parasternal nodes** (along the internal thoracic a.) → **bronchomediastinal trunk**.',
            '**Posterior** parts → **posterior intercostal nodes**: **upper** ones → bronchomediastinal trunk; **lower** ones → **thoracic duct**.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Internal thoracic artery on boards',
          beyondLecture: true,
          items: [
            'The **left internal thoracic (mammary) artery** is the graft of choice for **CABG** to the LAD.',
            'In **coarctation of the aorta**, enlarged intercostal collaterals erode the lower rib borders: **rib notching** (ribs 3–8) on chest X-ray.',
          ],
        },
        { type: 'slide', n: 33, caption: 'Posterior intercostal arteries.', identify: ['Superior intercostal artery', 'Posterior intercostals from the aorta', 'Collateral branch'] },
        { type: 'slide', n: 34, caption: 'Internal thoracic artery.', identify: ['Anterior intercostal branches', 'Superior epigastric and musculophrenic terminal branches'] },
        { type: 'slide', n: 35, caption: 'Intercostal veins.', identify: ['Superior intercostal veins', 'Drainage into the azygos system'] },
        { type: 'slide', n: 36, caption: 'Azygos vein.', identify: ['Arch over the right lung root', 'Junction with the SVC'] },
        { type: 'slide', n: 37, caption: 'Hemiazygos and accessory hemiazygos veins.', identify: ['Crossing at T9 and T8', 'Behind the aorta and thoracic duct'] },
        { type: 'slide', n: 38, caption: 'Collateral venous routes.', identify: ['Azygos system bridging SVC and IVC'] },
        { type: 'slide', n: 39, caption: 'Lymphatic drainage of the thoracic wall.', identify: ['Parasternal nodes', 'Posterior intercostal nodes', 'Thoracic duct'] },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'The sternal angle lies at the level of:',
      choices: [
        { text: 'T2, where the 1st costal cartilage attaches', why: 'Jugular notch region.' },
        { text: 'The T4/T5 disc, where the 2nd costal cartilage attaches', why: 'Correct.' },
        { text: 'T6, where the 4th costal cartilage attaches', why: 'No.' },
        { text: 'T9, the xiphisternal junction', why: 'No.' },
        { text: 'T10, the 7th costal cartilage', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Sternal angle = manubriosternal joint, **T4/T5**, **2nd costal cartilage**.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Ribs 8–10 are classified as:',
      choices: [
        { text: 'True (vertebrosternal)', why: '1–7.' },
        { text: 'False, vertebrochondral', why: 'Correct.' },
        { text: 'Floating', why: '11–12.' },
        { text: 'Atypical', why: 'Only rib 10 among them.' },
        { text: 'Cervical', why: 'No.' },
      ],
      answer: 1,
      explanation: 'True 1–7; false 8–12 (**vertebrochondral 8–10**, floating 11–12).',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'The joint between the first rib and the manubrium is a:',
      choices: [
        { text: 'Plane synovial joint', why: 'Ribs 2–7.' },
        { text: 'Primary cartilaginous joint (synchondrosis)', why: 'Correct.' },
        { text: 'Secondary cartilaginous joint', why: 'Manubriosternal.' },
        { text: 'Fibrous syndesmosis', why: 'No.' },
        { text: 'Saddle joint', why: 'SC joint.' },
      ],
      answer: 1,
      explanation: 'Rib 1–manubrium: **synchondrosis**; ribs 2–7: plane synovial.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'The head of a typical (e.g., 6th) rib articulates with:',
      choices: [
        { text: 'Only the body of T6', why: 'Two facets.' },
        { text: 'The bodies of T5 and T6', why: 'Correct.' },
        { text: 'The bodies of T6 and T7', why: 'Reversed.' },
        { text: 'The transverse process of T6', why: 'Tubercle.' },
        { text: 'The sternum', why: 'Anterior end.' },
      ],
      answer: 1,
      explanation: 'Superior head facet → vertebra **above**; inferior head facet → its **own** vertebra.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which ribs have no neck or tubercle?',
      choices: [
        { text: '1 and 2', why: 'They have tubercles.' },
        { text: '8 and 9', why: 'Typical.' },
        { text: '10 only', why: 'Single facet but a tubercle.' },
        { text: '11 and 12', why: 'Correct.' },
        { text: '7 and 8', why: 'Typical.' },
      ],
      answer: 3,
      explanation: 'Ribs **11–12**: no neck, no tubercle, no costotransverse joints.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The superior thoracic aperture is bounded by:',
      choices: [
        { text: 'T12, ribs 11–12 and the costal margin', why: 'Inferior aperture.' },
        { text: 'Body of T1, first ribs and their cartilages, and the manubrium', why: 'Correct.' },
        { text: 'C7, the clavicles and the manubrium', why: 'Clavicles are not part of it.' },
        { text: 'T4, rib 2 and the sternal angle', why: 'No.' },
        { text: 'The diaphragm', why: 'Floor.' },
      ],
      answer: 1,
      explanation: 'Inlet: **T1, rib 1 + cartilage, manubrium**; kidney-shaped, slopes down and forward.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'The suprapleural membrane (Sibson fascia) attaches to the:',
      choices: [
        { text: 'Spinous process of C7 and the clavicle', why: 'No.' },
        { text: 'Transverse process of C7 and the inner border of rib 1', why: 'Correct.' },
        { text: 'Body of T1 and rib 2', why: 'No.' },
        { text: 'Manubrium and sternal angle', why: 'No.' },
        { text: 'Scalene tubercle only', why: 'Incomplete.' },
      ],
      answer: 1,
      explanation: 'Extension of the **endothoracic fascia**; covers the **cervical pleura**.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'In the costal groove, the intercostal structures from superior to inferior are:',
      choices: [
        { text: 'Nerve, artery, vein', why: 'Reversed.' },
        { text: 'Vein, artery, nerve', why: 'Correct.' },
        { text: 'Artery, vein, nerve', why: 'No.' },
        { text: 'Artery, nerve, vein', why: 'No.' },
        { text: 'Vein, nerve, artery', why: 'No.' },
      ],
      answer: 1,
      explanation: '**V-A-N**, between the **internal** and **innermost** intercostal layers.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which muscle\'s fibers run downward and forward and are most active in inspiration?',
      choices: [
        { text: 'Internal intercostal (interosseous part)', why: 'Down and back; expiration.' },
        { text: 'External intercostal', why: 'Correct.' },
        { text: 'Innermost intercostal', why: 'Depressor.' },
        { text: 'Transversus thoracis', why: 'Depressor.' },
        { text: 'Subcostales', why: 'Depressor.' },
      ],
      answer: 1,
      explanation: 'External intercostal: "**hands in pockets**" direction; elevates ribs.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The internal thoracic artery ends in the 6th intercostal space by dividing into:',
      choices: [
        { text: 'Anterior and posterior intercostals', why: 'No.' },
        { text: 'Superior epigastric and musculophrenic arteries', why: 'Correct.' },
        { text: 'Inferior epigastric and deep circumflex iliac', why: 'External iliac branches.' },
        { text: 'Pericardiacophrenic and bronchial', why: 'No.' },
        { text: 'Thoracoacromial and lateral thoracic', why: 'Axillary.' },
      ],
      answer: 1,
      explanation: 'Terminal branches: **superior epigastric + musculophrenic**.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'The posterior intercostal arteries of the first two spaces arise from the:',
      choices: [
        { text: 'Thoracic aorta', why: 'Spaces 3–11.' },
        { text: 'Superior intercostal artery (costocervical trunk)', why: 'Correct.' },
        { text: 'Internal thoracic artery', why: 'Anterior intercostals.' },
        { text: 'Musculophrenic artery', why: 'Anterior 7–11.' },
        { text: 'Thyrocervical trunk', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Superior (supreme) intercostal** from the **costocervical trunk** → spaces 1–2.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'The hemiazygos vein arises from the:',
      choices: [
        { text: 'Right ascending lumbar and subcostal veins', why: 'Azygos.' },
        { text: 'Back of the left renal vein', why: 'Correct.' },
        { text: 'Left 5th posterior intercostal vein', why: 'Accessory hemiazygos.' },
        { text: 'Left brachiocephalic vein', why: 'No.' },
        { text: 'Inferior phrenic vein', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Hemiazygos: back of the **left renal vein**; crosses at **T9** to the azygos.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 68-year-old woman has 3 days of burning pain in a band from her right mid-back around to just below the right breast, followed by clustered vesicles in the same band, stopping at the midline. Where is the virus reactivating?',
      choices: [
        { text: 'Sympathetic chain ganglion at T5', why: 'Not where VZV lies latent.' },
        { text: 'The right T5 dorsal root ganglion', why: 'Correct.' },
        { text: 'The right T5 ventral horn', why: 'Motor.' },
        { text: 'Skin nerve endings throughout the trunk', why: 'Would not be dermatomal.' },
        { text: 'Intercostal artery', why: 'No.' },
      ],
      answer: 1,
      explanation: 'VZV lies latent in a **dorsal root ganglion**; reactivation spreads down its sensory fibers → **one dermatome**, one side.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 58-year-old with a large pleural effusion needs a thoracentesis in the 8th intercostal space at the posterior axillary line. Where should the needle enter, and why?',
      choices: [
        { text: 'Just below the 8th rib, to stay in the costal groove', why: 'That is where the V-A-N run.' },
        { text: 'Just above the 9th rib, to avoid the main neurovascular bundle', why: 'Correct.' },
        { text: 'In the middle of the space', why: 'Risks the collateral and main branches.' },
        { text: 'Through the 8th rib', why: 'No.' },
        { text: 'Parasternally', why: 'Wrong site; internal thoracic vessels.' },
      ],
      answer: 1,
      explanation: 'The main **V-A-N** hugs the **lower border of the rib above**; go **just above the rib below**.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 27-year-old woman has numbness and tingling along the medial forearm and hand and wasting of the small hand muscles, worse when she works with her arms overhead. X-ray shows an extra rib from C7. What is compressed?',
      choices: [
        { text: 'Subclavian vein', why: 'Swollen, discolored arm.' },
        { text: 'Lower trunk of the brachial plexus (neurogenic TOS)', why: 'Correct.' },
        { text: 'Subclavian artery', why: 'Ischemia; rarest.' },
        { text: 'Long thoracic nerve', why: 'Winging.' },
        { text: 'Median nerve at the wrist', why: 'Not ulnar side + positional.' },
      ],
      answer: 1,
      explanation: '**Neurogenic TOS** (most common): plexus between rib 1/cervical rib and the scalenes; C8–T1 symptoms; worse overhead.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 19-year-old swimmer suddenly develops a swollen, bluish, heavy right arm after intense training. Duplex ultrasound shows a subclavian vein thrombus. Where is the vein compressed?',
      choices: [
        { text: 'Between the anterior and middle scalenes', why: 'Plexus and artery pass here; the vein is in front of anterior scalene.' },
        { text: 'Between the clavicle and the first rib', why: 'Correct.' },
        { text: 'Under pectoralis minor only', why: 'Not the lecture\'s site.' },
        { text: 'In the cubital fossa', why: 'No.' },
        { text: 'At the superior vena cava', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Venous TOS**: subclavian vein between **clavicle and rib 1** → thrombosis; thrombolysis + decompression (beyond lecture: Paget-Schroetter).',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 61-year-old with lung cancer has facial swelling and distended veins over the chest and upper abdominal wall. Imaging shows the SVC obstructed above the azygos entry. How does upper-body blood reach the heart?',
      choices: [
        { text: 'Through the pulmonary veins', why: 'No.' },
        { text: 'Down the veins of the anterior abdominal wall to the IVC, and through the azygos system', why: 'Correct.' },
        { text: 'Through the coronary sinus', why: 'No.' },
        { text: 'Through the portal vein', why: 'No.' },
        { text: 'It cannot; the patient will die immediately', why: 'Collaterals exist.' },
      ],
      answer: 1,
      explanation: 'Lecture: blood drains **inferiorly through abdominal wall veins** to the **IVC and azygos system** (e.g., thoracoepigastric veins).',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 70-year-old with COPD has three right rib fractures, shallow breathing and a weak cough. Which approach best reduces his risk of atelectasis and pneumonia, and why might several levels be needed?',
      choices: [
        { text: 'Strapping the chest; one level is enough', why: 'Strapping worsens ventilation.' },
        { text: 'Intercostal nerve blocks; adjacent intercostal nerves overlap', why: 'Correct.' },
        { text: 'Phrenic nerve block', why: 'Would paralyze the diaphragm.' },
        { text: 'Brachial plexus block', why: 'Upper limb.' },
        { text: 'Stellate ganglion block', why: 'Sympathetic.' },
      ],
      answer: 1,
      explanation: '**INB** for rib fractures; analgesia allows deep breaths and coughing; overlapping innervation requires **multiple levels**.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 14-year-old boy has a sunken lower sternum, exercise intolerance and, on echo, compression of the right heart. What is the diagnosis?',
      choices: [
        { text: 'Pectus carinatum', why: 'Projecting sternum.' },
        { text: 'Pectus excavatum', why: 'Correct.' },
        { text: 'Cervical rib', why: 'No.' },
        { text: 'Scoliosis', why: 'No.' },
        { text: 'Bifid xiphoid', why: 'Normal variant.' },
      ],
      answer: 1,
      explanation: '**Funnel chest**; severe cases impair heart and lung function.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'During a structural exam, a DO watches the upper ribs move the sternum forward with inhalation, while the lower ribs swing outward laterally. What joint motion explains the upper-rib pattern?',
      choices: [
        { text: 'Gliding at costotransverse joints 8–10, increasing transverse diameter', why: 'Lower ribs.' },
        { text: 'Rotation at costotransverse joints 1–7, increasing anteroposterior diameter', why: 'Correct.' },
        { text: 'Caliper motion at ribs 11–12', why: 'Floating ribs.' },
        { text: 'Movement at the costochondral joints', why: 'These don\'t move.' },
        { text: 'Rotation at the sternocostal joint of rib 1', why: 'Synchondrosis.' },
      ],
      answer: 1,
      explanation: 'Lecture: CT joints 1–7 **rotate** (AP diameter, OMM "**pump-handle**"); 8–10 **glide** (transverse, "**bucket-handle**").',
      omm: true,
    },
    {
      id: 'c9',
      stem:
        'A hematologist needs bone marrow from an adult in whom the iliac crest can\'t be used. Which bone is subcutaneous and easy to enter with a needle for aspiration?',
      choices: [
        { text: 'Clavicle', why: 'Not a marrow site.' },
        { text: 'Sternum', why: 'Correct.' },
        { text: 'Scapula', why: 'Covered by muscle.' },
        { text: 'First rib', why: 'Deep, near vessels.' },
        { text: 'Body of T4', why: 'Deep.' },
      ],
      answer: 1,
      explanation: 'The **sternum** is subcutaneous; marrow can be aspirated (e.g., to diagnose **leukemia**).',
      omm: false,
    },
  ],
}
