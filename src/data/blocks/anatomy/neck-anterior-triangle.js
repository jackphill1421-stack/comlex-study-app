// Source: ANATOMY/03 Neck-Anterior Triangle (with voiceover).pptx — Kamal Abouzaid, MD, PhD (25 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const triSvg = `
<svg viewBox="0 0 680 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Subdivisions of the anterior triangle of the neck: submental, digastric, carotid and muscular triangles">
<style>
.at-t{fill:var(--ink);font-size:13px;font-weight:700}
.at-s{fill:var(--muted);font-size:11px}
.at-b{fill:var(--ink);font-size:11.5px;font-weight:700}
</style>
<text class="at-t" x="340" y="18" text-anchor="middle">Right anterior triangle, lateral view (front ←)</text>
<path d="M60,66 L196,146 L60,148 Z" fill="var(--fill5)"/>
<path d="M84,70 L320,72 L366,52 L196,146 Z" fill="var(--fill2)"/>
<path d="M196,150 L362,58 L254,215 Z" fill="var(--fill4)"/>
<path d="M60,152 L186,156 L254,215 L200,290 L60,290 Z" fill="var(--fill3)"/>
<path d="M60,60 L84,68 L320,72 L338,36" fill="none" stroke="var(--ink)" stroke-width="5" stroke-linejoin="round"/>
<text class="at-s" x="200" y="62" text-anchor="middle">mandible</text>
<line x1="60" y1="40" x2="60" y2="296" stroke="var(--line)" stroke-width="2" stroke-dasharray="5 4"/>
<text class="at-s" x="64" y="306">midline</text>
<path d="M382,36 L200,292" stroke="var(--c1)" stroke-width="14" stroke-linecap="round" opacity="0.8"/>
<text class="at-b" x="330" y="196" text-anchor="middle" transform="rotate(-54 330 196)" fill="var(--c1)">STERNOCLEIDOMASTOID</text>
<path d="M86,72 L194,146" stroke="var(--c3)" stroke-width="5" stroke-linecap="round"/>
<path d="M198,146 L370,50" stroke="var(--c3)" stroke-width="5" stroke-linecap="round"/>
<path d="M190,158 L258,214" stroke="var(--c6)" stroke-width="5" stroke-linecap="round"/>
<rect x="176" y="144" width="30" height="12" rx="4" fill="var(--fill1)" stroke="var(--ink)" stroke-width="1.5"/>
<text class="at-s" x="150" y="172" text-anchor="end">hyoid</text>
<text class="at-b" x="104" y="128" text-anchor="middle">Submental</text>
<text class="at-b" x="224" y="98" text-anchor="middle">Digastric</text>
<text class="at-s" x="224" y="112" text-anchor="middle">(submandibular gland)</text>
<text class="at-b" x="262" y="148" text-anchor="middle">Carotid</text>
<text class="at-b" x="130" y="226" text-anchor="middle">Muscular</text>
<text class="at-s" x="130" y="240" text-anchor="middle">(infrahyoids, viscera)</text>
<g>
<line x1="440" y1="70" x2="464" y2="70" stroke="var(--c3)" stroke-width="5"/>
<text class="at-b" x="472" y="74">Digastric bellies</text>
<text class="at-s" x="472" y="88">anterior: n. to mylohyoid (V3)</text>
<text class="at-s" x="472" y="102">posterior: facial n. (VII)</text>
<line x1="440" y1="130" x2="464" y2="130" stroke="var(--c6)" stroke-width="5"/>
<text class="at-b" x="472" y="134">Omohyoid, superior belly</text>
<text class="at-s" x="472" y="148">ansa cervicalis</text>
<line x1="440" y1="182" x2="464" y2="182" stroke="var(--c1)" stroke-width="10" opacity="0.8"/>
<text class="at-b" x="472" y="186">SCM (anterior border)</text>
<text class="at-s" x="472" y="230">Carotid triangle: carotid sheath</text>
<text class="at-s" x="472" y="244">(artery medial, IJV lateral,</text>
<text class="at-s" x="472" y="258">vagus posterior), ansa cervicalis</text>
</g>
</svg>`

const thySvg = `
<svg viewBox="0 0 680 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Thyroid gland from behind with its arteries, the laryngeal nerves and the parathyroid glands">
<style>
.th-t{fill:var(--ink);font-size:13px;font-weight:700}
.th-s{fill:var(--muted);font-size:11px}
.th-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.th-a{fill:none;stroke:var(--c2);stroke-width:5;stroke-linecap:round}
.th-n{fill:none;stroke:var(--c4);stroke-width:3;stroke-linecap:round}
</style>
<text class="th-t" x="340" y="18" text-anchor="middle">Thyroid gland, posterior view</text>
<rect x="318" y="40" width="44" height="270" rx="16" fill="var(--fill1)" stroke="var(--ink)" stroke-width="1.2"/>
<text class="th-s" x="340" y="300" text-anchor="middle">trachea</text>
<ellipse cx="280" cy="170" rx="44" ry="84" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2"/>
<ellipse cx="400" cy="170" rx="44" ry="84" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2"/>
<circle cx="300" cy="118" r="9" fill="var(--c5)"/>
<circle cx="300" cy="222" r="9" fill="var(--c5)"/>
<circle cx="380" cy="118" r="9" fill="var(--c5)"/>
<circle cx="380" cy="222" r="9" fill="var(--c5)"/>
<path class="th-a" d="M200,40 C230,52 252,70 270,92"/>
<path class="th-a" d="M480,40 C450,52 428,70 410,92"/>
<path class="th-n" d="M206,30 C240,56 270,70 304,80" stroke-dasharray="6 3"/>
<path class="th-a" d="M170,290 C190,240 230,230 260,240 C272,244 278,250 282,252"/>
<path class="th-a" d="M510,290 C490,240 450,230 420,240 C408,244 402,250 398,252"/>
<path class="th-n" d="M310,312 C312,240 312,160 314,62"/>
<path class="th-n" d="M370,312 C368,240 368,160 366,62"/>
<text class="th-b" x="20" y="44" fill="var(--c2)">Superior thyroid a.</text>
<text class="th-s" x="20" y="58">1st branch of ECA → upper pole</text>
<text class="th-b" x="20" y="88" fill="var(--c4)">External laryngeal n.</text>
<text class="th-s" x="20" y="102">runs with it → cricothyroid</text>
<text class="th-b" x="20" y="210" fill="var(--c2)">Inferior thyroid a.</text>
<text class="th-s" x="20" y="224">thyrocervical trunk → lower pole</text>
<text class="th-b" x="520" y="160" fill="var(--c4)">Recurrent laryngeal n.</text>
<text class="th-s" x="520" y="174">tracheoesophageal groove,</text>
<text class="th-s" x="520" y="188">tangled with inferior</text>
<text class="th-s" x="520" y="202">thyroid a. branches</text>
<text class="th-b" x="520" y="110" fill="var(--c5)">Parathyroids (4)</text>
<text class="th-s" x="520" y="124">superior: constant</text>
<text class="th-s" x="520" y="138">inferior: variable</text>
<text class="th-s" x="20" y="300">blood mainly from the inferior thyroid a.</text>
</svg>`

export default {
  summary: [
    '**Anterior triangle** (anterior border of SCM, lower border of the mandible, midline): **submental** (anterior bellies of digastric + hyoid; floor **mylohyoid**; submental nodes and veins), **digastric/submandibular** (both digastric bellies + mandible; filled by the **submandibular gland**; nodes, **CN XII**, facial a./v., mylohyoid n.), **carotid** (posterior belly of digastric, **superior belly of omohyoid**, SCM; **carotid sheath**: artery medial, **IJV lateral**, **vagus posterior**; ansa cervicalis on the sheath), **muscular** (superior omohyoid, SCM, midline; infrahyoids and viscera).',
    '**Hyoid:** U-shaped; **articulates with no bone**; slung from the styloid by the stylohyoid ligament and bound to the thyroid cartilage by the thyrohyoid membrane; props the airway open. **Fractured in manual strangulation**; failure to elevate it in swallowing → **aspiration**. **Suprahyoids**: **digastric** (posterior belly **CN VII**, anterior belly **n. to mylohyoid**; depresses the mandible, elevates the hyoid), **stylohyoid** (**CN VII**), **mylohyoid** (floor of the mouth; **n. to mylohyoid from the inferior alveolar, V3**), **geniohyoid** (**C1 via CN XII**).',
    '**Infrahyoids (strap muscles):** **sternohyoid**, **sternothyroid** (to the oblique line of the thyroid cartilage), **omohyoid** (ansa cervicalis), and **thyrohyoid** (**C1 via CN XII**). All **depress the larynx/hyoid**: for voice resonance and the end of swallowing.',
    '**Thyroid:** two lobes + **isthmus over tracheal rings 2–4**, in **pretracheal fascia**; lobes from the oblique line of the thyroid cartilage to ring 6; pyramidal lobe (usually left). **Superior thyroid a.** (1st branch of the **ECA**) runs with the **external laryngeal n.** (cricothyroid); **inferior thyroid a.** (**thyrocervical trunk**) is entwined with the **recurrent laryngeal n.**; **thyroid ima** (3%; brachiocephalic/arch/right CCA). Veins: superior → IJV/facial, middle → IJV, inferior → **left brachiocephalic**. Lymph → deep cervical. **Left RLN** hooks the **aortic arch**, **right RLN** the **subclavian a.**',
    '**Surgery and clinic:** a **goiter** can grow down (retrosternal) but **not up** (sternothyroid attaches to the oblique line); post-thyroidectomy **hemorrhage** inside the capsule compresses the trachea; unilateral **RLN** injury → **hoarseness**; removal of all **parathyroids** (4, behind the lobes; supplied mainly by the **inferior thyroid a.**) → **hypocalcemic tetany** (laryngeal spasm can kill), so the posterior lobes are preserved. **Trachea** starts at **C6** (cricoid); **tracheostomy** divides the isthmus and opens rings 2–3; **cricothyrotomy** in emergencies. **Esophagus** begins at the lower cricoid, behind the trachea; RLNs in the groove between them.',
  ],

  sections: [
    {
      id: 'triangles',
      title: 'Subdivisions of the anterior triangle',
      nodes: [
        { type: 'svg', title: 'Triangles of the anterior neck', svg: triSvg },
        {
          type: 'table',
          head: ['Triangle', 'Boundaries', 'Floor / roof', 'Contents'],
          rows: [
            ['**Submental** (unpaired)', '**Anterior bellies of both digastrics**; base: **body of the hyoid**', 'Floor: **mylohyoid** muscles and their raphe', '2–4 **submental lymph nodes**; **submental veins** (join to form the anterior jugular veins)'],
            ['**Digastric (submandibular)**', 'Anterior and **posterior bellies of digastric**; base: **mandible** + a line from the angle to the mastoid', 'Floor: **mylohyoid** (front), **hyoglossus** (back). Roof: skin, superficial fascia (platysma, cervical branch of VII, transverse cervical n.), deep fascia', '**Submandibular gland** (nearly fills it), submandibular nodes, **hypoglossal n. (XII)**, mylohyoid n. and vessels, **facial artery and vein**, submental vessels; behind: lower **parotid**, **ECA**, **retromandibular v.**'],
            ['**Carotid**', '**Posterior belly of digastric** (anterosuperior), **superior belly of omohyoid** (anteroinferior), **anterior border of SCM** (posterior)', '—', '**Carotid sheath**: carotid arteries **medially**, **IJV laterally**, **vagus posteriorly** (CCA replaced above by the ICA); **ansa cervicalis** on its anterolateral surface; **deep cervical nodes** along the IJV'],
            ['**Muscular**', '**Superior belly of omohyoid**, anterior border of **SCM**, **median plane**', '—', '**Infrahyoid muscles** and the **viscera** (thyroid, larynx, trachea, esophagus)'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Carotid triangle pearls',
          beyondLecture: true,
          items: [
            'The **common carotid bifurcates** at the upper border of the **thyroid cartilage (C4)**, in the carotid triangle: the **carotid sinus** (baroreceptor, **CN IX**) and **carotid body** (chemoreceptor) are here.',
            '**Carotid sinus massage** slows the heart (vagal reflex): used for SVT; avoid in older patients with bruits.',
            'The carotid pulse is felt here, at the anterior border of SCM.',
          ],
        },
        { type: 'slide', n: 2, caption: 'Anterior triangle and its subdivisions.', identify: ['Submental, digastric, carotid, muscular triangles'] },
        { type: 'slide', n: 3, caption: 'Submental triangle.', identify: ['Anterior bellies of digastric', 'Mylohyoid floor', 'Submental nodes'] },
        { type: 'slide', n: 4, caption: 'Digastric triangle boundaries.', identify: ['Anterior and posterior bellies of digastric', 'Mandible'] },
        { type: 'slide', n: 5, caption: 'Digastric triangle contents.', identify: ['Submandibular gland', 'Hypoglossal nerve', 'Facial artery and vein'] },
        { type: 'slide', n: 6, caption: 'Carotid triangle.', identify: ['Carotid sheath', 'Ansa cervicalis', 'Internal jugular vein'] },
        { type: 'slide', n: 7, caption: 'Muscular triangle.', identify: ['Infrahyoid muscles', 'Superior belly of omohyoid'] },
      ],
    },

    {
      id: 'hyoid',
      title: 'Hyoid bone and suprahyoid muscles',
      nodes: [
        {
          type: 'list',
          title: 'Hyoid bone',
          items: [
            'U-shaped, between the mandible and thyroid cartilage: **body, greater horns, lesser horns**.',
            '**Articulates with no other bone**: suspended from the **styloid process** by the **stylohyoid ligament**, bound to the thyroid cartilage by the **thyrohyoid membrane**.',
            'Anchors the anterior neck muscles and acts as a **prop to keep the airway open**.',
            '**Fracture** occurs in **manual strangulation**. Inability to elevate the hyoid in swallowing → **aspiration pneumonia**.',
          ],
        },
        {
          type: 'table',
          title: 'Suprahyoid muscles',
          head: ['Muscle', 'Attachments', 'Nerve', 'Action'],
          rows: [
            ['**Digastric**', 'Posterior belly: **mastoid notch** (digastric groove). Anterior belly: **digastric fossa** of the mandible. **Intermediate tendon** in a fibrous sling on the hyoid (body–greater horn junction)', 'Posterior belly: **facial n. (VII)**. Anterior belly: **n. to mylohyoid (V3)**', '**Depresses the mandible** (assists lateral pterygoid in opening); **elevates the hyoid** in swallowing'],
            ['**Stylohyoid**', 'Back of the **styloid process** → splits around the digastric tendon → body–greater horn junction', '**Facial n.**', '**Retracts and elevates** the hyoid'],
            ['**Mylohyoid**', '**Mylohyoid line** of the mandible → midline **raphe** (anterior ¾) and body of the hyoid (posterior ¼)', '**N. to mylohyoid** (inferior alveolar, **V3**)', 'Forms the **floor of the mouth** ("diaphragm"); raises the tongue and hyoid in swallowing'],
            ['**Geniohyoid**', '**Inferior mental spine** (genial tubercle) → upper border of the hyoid body', '**C1 via the hypoglossal n.**', '**Protracts and elevates** the hyoid; depresses the mandible if the hyoid is fixed'],
          ],
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Why the digastric has two nerves',
          beyondLecture: true,
          items: [
            'The **anterior belly** comes from the **1st pharyngeal arch** (nerve: **V3**, like mylohyoid, the muscles of mastication and tensor tympani/veli palatini).',
            'The **posterior belly** comes from the **2nd arch** (nerve: **VII**, like stylohyoid, stapedius and the muscles of facial expression).',
          ],
        },
        { type: 'slide', n: 8, caption: 'Hyoid bone.', identify: ['Body', 'Greater and lesser horns'] },
        { type: 'slide', n: 9, caption: 'Digastric.', identify: ['Anterior and posterior bellies', 'Intermediate tendon and sling'] },
        { type: 'slide', n: 10, caption: 'Stylohyoid.', identify: ['Split around the digastric tendon'] },
        { type: 'slide', n: 11, caption: 'Mylohyoid.', identify: ['Mylohyoid line', 'Midline raphe', 'Floor of the mouth'] },
        { type: 'slide', n: 12, caption: 'Geniohyoid.', identify: ['Inferior mental spine', 'Above mylohyoid'] },
      ],
    },

    {
      id: 'infrahyoid',
      title: 'Infrahyoid muscles',
      nodes: [
        {
          type: 'table',
          head: ['Muscle', 'Attachments', 'Nerve'],
          rows: [
            ['**Sternohyoid**', 'Back of the upper **manubrium**, SC joint region and clavicle → **lower border of the hyoid body**', '**Ansa cervicalis**'],
            ['**Sternothyroid**', 'Deep to sternohyoid; back of the **manubrium** → **oblique line of the thyroid cartilage**', '**Ansa cervicalis**'],
            ['**Thyrohyoid**', 'Short; between the **greater horn of the hyoid** and the **oblique line of the thyroid cartilage**; deep to sternohyoid and omohyoid', '**Branch of CN XII carrying C1 fibers**'],
            ['**Omohyoid**', 'Superior belly from the **lower border of the hyoid**, passing deep to SCM over the **carotid sheath** → intermediate tendon held to the **clavicle** by a sling of investing fascia → inferior belly to the **upper border of the scapula** and transverse scapular ligament', 'Superior belly: **superior root** of the ansa; inferior belly: **ansa cervicalis**'],
          ],
          caption: 'Actions: **all depress the larynx and hyoid** (sternothyroid acts directly on the thyroid cartilage; the rest on the hyoid). Lowering the larynx enlarges the **resonating chambers** (voice quality) and is needed at the **end of swallowing**.',
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Infrahyoid nerve supply',
          beyondLecture: true,
          items: [
            '"**C1–C3 keeps the strap muscles free**": the **ansa cervicalis (C1–C3)** supplies sternohyoid, sternothyroid and omohyoid.',
            '**Thyrohyoid** and **geniohyoid** get **C1 alone**, hitchhiking on **CN XII** (XII itself supplies only tongue muscles).',
          ],
        },
        { type: 'slide', n: 13, caption: 'Sternohyoid.', identify: ['Manubrium to hyoid'] },
        { type: 'slide', n: 14, caption: 'Sternothyroid.', identify: ['Manubrium to the oblique line of the thyroid cartilage'] },
        { type: 'slide', n: 15, caption: 'Thyrohyoid.', identify: ['Hyoid to thyroid cartilage', 'C1 branch via XII'] },
        { type: 'slide', n: 16, caption: 'Omohyoid.', identify: ['Superior and inferior bellies', 'Intermediate tendon and sling'] },
      ],
    },

    {
      id: 'thyroid',
      title: 'Thyroid and parathyroid glands',
      nodes: [
        {
          type: 'list',
          title: 'Thyroid gland',
          items: [
            'Two lobes joined by an **isthmus** in front of **tracheal rings 2–4** (its back adheres to them).',
            'Lobes run from the **oblique line of the thyroid cartilage** to the **6th tracheal ring**, enclosed in **pretracheal fascia**; pear-shaped (narrow upper pole, broad lower pole), triangular in section.',
            'Relations: front = **sternothyroid and sternohyoid**; medial = larynx and upper trachea, with lower pharynx/upper esophagus behind; posterior = overlaps the **carotid sheath**.',
            'A **pyramidal lobe** often rises from the isthmus, usually **left** of midline.',
          ],
        },
        { type: 'svg', title: 'Thyroid vessels and nerves at risk', svg: thySvg },
        {
          type: 'table',
          title: 'Blood supply and drainage',
          head: ['Vessel', 'Origin / termination', 'Relation'],
          rows: [
            ['**Superior thyroid a.**', '**First branch of the external carotid**; anterior branch to the isthmus, posterior branch down the back of the gland (anastomoses with the inferior thyroid)', '**External laryngeal n.** lies immediately behind it, descending to **cricothyroid**'],
            ['**Inferior thyroid a.**', '**Thyrocervical trunk**; arches up and medially **behind the carotid sheath**, then down to the lower pole', '**Recurrent laryngeal n.** closely related to its branches (always deep to pretracheal fascia)'],
            ['**Thyroid ima a.**', 'In ~**3%**; from the **brachiocephalic trunk**, aortic arch or right common carotid → lower isthmus', 'At risk in **tracheostomy**'],
            ['**Superior thyroid v.**', '→ **IJV** or facial vein', '—'],
            ['**Middle thyroid v.**', '→ **IJV**', '—'],
            ['**Inferior thyroid vv.**', '→ mainly **left brachiocephalic v.**', '—'],
            ['**Lymph**', 'Mainly **deep cervical** nodes along the IJV; a few to **paratracheal** nodes', '—'],
          ],
        },
        {
          type: 'list',
          title: 'Recurrent laryngeal nerves',
          items: [
            '**Left**: hooks around the **arch of the aorta** in the superior mediastinum, then ascends in the **tracheoesophageal groove**.',
            '**Right**: hooks around the **right subclavian artery** at the root of the neck and ascends lateral to the trachea, passing **in front of, behind, or between** the branches of the inferior thyroid artery.',
          ],
        },
        {
          type: 'table',
          title: 'Clinical: thyroid surgery and goiter',
          head: ['Issue', 'Anatomy'],
          rows: [
            ['**Goiter**', 'Non-neoplastic, non-inflammatory enlargement (iodine deficiency); may compress the **trachea, esophagus, recurrent laryngeal nerves**'],
            ['**Direction of growth**', 'Anterior, posterior, inferior or lateral, **not superior** (sternothyroid attaches to the oblique line); **retrosternal** extension is common'],
            ['**Near-total thyroidectomy**', 'The **posterior part of each lobe is left** to spare the **parathyroids**'],
            ['**Postoperative hemorrhage**', 'Blood collects inside the **fibrous capsule** and can **compress the trachea**'],
            ['**Recurrent laryngeal nerve injury**', 'Unilateral: **hoarseness**. Bruising or hematoma pressure: temporary **aphonia** or **laryngeal spasm**'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Laryngeal nerve injuries and thyroid embryology',
          beyondLecture: true,
          items: [
            '**External laryngeal nerve** (ligated with the superior thyroid artery): **cricothyroid** paralysis → **can\'t tense the cords; loss of high pitch**, voice fatigue (singers). Ligate the artery **close to the gland**.',
            '**Bilateral RLN** injury: both cords in the paramedian position → **stridor and airway obstruction**.',
            'The RLN supplies **all intrinsic laryngeal muscles except cricothyroid**, plus sensation **below the vocal folds**.',
            '**Thyroglossal duct cyst**: midline neck mass that **moves up when the tongue is protruded** (attached to the foramen cecum); the pyramidal lobe is a remnant of the duct.',
          ],
        },
        {
          type: 'list',
          title: 'Parathyroid glands',
          items: [
            'Small, **brownish-yellow**, usually **two on each side** behind the thyroid lobes.',
            '**Superior** glands are **constant**, usually inside the thyroid\'s pretracheal capsule.',
            '**Inferior** glands are **variable**: behind the lower pole, inside the thyroid, outside the sheath in the neck, or in the **superior mediastinum** (beyond lecture: they descend with the thymus from the **3rd pharyngeal pouch**; superior ones come from the 4th).',
            'Blood: superior–inferior thyroid anastomosis, **mainly the inferior thyroid artery**; veins and lymph as for the thyroid.',
            'Loss of all parathyroids → **hypocalcemic tetany** (twitching, cramps); laryngeal and respiratory muscle spasm can be **fatal** without prompt treatment.',
          ],
        },
        { type: 'slide', n: 18, caption: 'Thyroid gland.', identify: ['Lobes and isthmus over rings 2–4', 'Pyramidal lobe', 'Pretracheal fascia'] },
        { type: 'slide', n: 19, caption: 'Arterial supply of the thyroid.', identify: ['Superior thyroid artery with the external laryngeal nerve', 'Inferior thyroid artery with the recurrent laryngeal nerve', 'Thyroid ima'] },
        { type: 'slide', n: 20, caption: 'Venous and lymphatic drainage.', identify: ['Superior, middle and inferior thyroid veins'] },
        { type: 'slide', n: 21, caption: 'Recurrent laryngeal nerves.', identify: ['Left around the aortic arch', 'Right around the subclavian artery', 'Tracheoesophageal groove'] },
        { type: 'slide', n: 22, caption: 'Goiter.', identify: ['Enlarged thyroid'] },
        { type: 'slide', n: 23, caption: 'Parathyroid glands.', identify: ['Superior and inferior parathyroids behind the lobes'] },
      ],
    },

    {
      id: 'airway',
      title: 'Trachea and esophagus',
      nodes: [
        {
          type: 'table',
          head: ['Structure', 'Details'],
          rows: [
            ['**Trachea (cervical part)**', 'Begins at **C6**, attached to the lower border of the **cricoid cartilage** by the cricotracheal ligament; midline, against the front of the esophagus; from the cricoid to the **jugular notch**, sloping down and back into the thorax'],
            ['**Esophagus (cervical part)**', 'Begins at the **lower border of the cricoid**, continuous with the pharynx; in front of the **prevertebral fascia**, behind the trachea; **thoracic duct** behind its lower left border; **RLNs** in the grooves between trachea and esophagus'],
          ],
        },
        {
          type: 'table',
          title: 'Airway procedures',
          head: ['Procedure', 'Anatomy'],
          rows: [
            ['**Tracheotomy**', 'An **incision** into the trachea'],
            ['**Tracheostomy**', 'A small part of the wall is removed to form a **stoma** to the skin. The **thyroid isthmus** is usually **divided** and the opening made through **tracheal rings 2–3**'],
            ['**Cricothyrotomy**', 'Emergency airway access (beyond lecture: through the **cricothyroid membrane**, between the thyroid and cricoid cartilages; relatively avascular, below the vocal folds)'],
          ],
        },
        { type: 'slide', n: 24, caption: 'Trachea and tracheostomy.', identify: ['Cricoid cartilage at C6', 'Isthmus over rings 2–4'] },
        { type: 'slide', n: 25, caption: 'Cervical esophagus.', identify: ['Esophagus behind the trachea', 'Recurrent laryngeal nerves in the groove'] },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'The floor of the submental triangle is formed by the:',
      choices: [
        { text: 'Hyoglossus', why: 'Digastric triangle, posterior.' },
        { text: 'Mylohyoid muscles and their raphe', why: 'Correct.' },
        { text: 'Geniohyoid', why: 'Deep to mylohyoid.' },
        { text: 'Platysma', why: 'Superficial.' },
        { text: 'Thyrohyoid membrane', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Submental floor: **mylohyoid**; contents: submental nodes and veins.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'The structure that nearly fills the digastric triangle is the:',
      choices: [
        { text: 'Parotid gland', why: 'Only its lower part behind.' },
        { text: 'Submandibular gland', why: 'Correct.' },
        { text: 'Thyroid gland', why: 'Muscular triangle.' },
        { text: 'Carotid sheath', why: 'Carotid triangle.' },
        { text: 'Sublingual gland', why: 'Above mylohyoid.' },
      ],
      answer: 1,
      explanation: 'Digastric (submandibular) triangle: **submandibular gland**, nodes, XII, facial vessels.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which muscle does NOT bound the carotid triangle?',
      choices: [
        { text: 'Posterior belly of digastric', why: 'Boundary.' },
        { text: 'Superior belly of omohyoid', why: 'Boundary.' },
        { text: 'Sternocleidomastoid', why: 'Boundary.' },
        { text: 'Anterior belly of digastric', why: 'Correct: submental/digastric triangles.' },
        { text: 'All of these bound it', why: 'No.' },
      ],
      answer: 3,
      explanation: 'Carotid: **posterior digastric, superior omohyoid, SCM**.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Within the carotid sheath, the vagus nerve lies:',
      choices: [
        { text: 'Medial to the artery', why: 'No.' },
        { text: 'Lateral to the IJV', why: 'No.' },
        { text: 'Posterior, between the artery and the IJV', why: 'Correct.' },
        { text: 'Anterior to the artery', why: 'Ansa cervicalis lies on the front.' },
        { text: 'Outside the sheath', why: 'Sympathetic trunk.' },
      ],
      answer: 2,
      explanation: 'Artery **medial**, IJV **lateral**, vagus **posterior**.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which statement about the hyoid bone is correct?',
      choices: [
        { text: 'It articulates with the mandible', why: 'No bony articulation.' },
        { text: 'It does not articulate with any other bone', why: 'Correct.' },
        { text: 'It articulates with C3', why: 'No.' },
        { text: 'It articulates with the thyroid cartilage by a synovial joint', why: 'Membrane.' },
        { text: 'It articulates with the styloid process', why: 'Ligament only.' },
      ],
      answer: 1,
      explanation: 'Hyoid hangs by the stylohyoid ligament and thyrohyoid membrane; **fractured in strangulation**.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The posterior belly of the digastric is supplied by the:',
      choices: [
        { text: 'Nerve to mylohyoid', why: 'Anterior belly.' },
        { text: 'Facial nerve', why: 'Correct.' },
        { text: 'Hypoglossal nerve', why: 'No.' },
        { text: 'Ansa cervicalis', why: 'No.' },
        { text: 'Glossopharyngeal nerve', why: 'Stylopharyngeus.' },
      ],
      answer: 1,
      explanation: 'Posterior belly: **VII** (2nd arch); anterior belly: **n. to mylohyoid** (V3, 1st arch).',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'The nerve to mylohyoid is a branch of the:',
      choices: [
        { text: 'Lingual nerve', why: 'No.' },
        { text: 'Inferior alveolar nerve (V3)', why: 'Correct.' },
        { text: 'Facial nerve', why: 'No.' },
        { text: 'Hypoglossal nerve', why: 'No.' },
        { text: 'Cervical plexus', why: 'No.' },
      ],
      answer: 1,
      explanation: 'N. to mylohyoid: **inferior alveolar (V3)** → mylohyoid + anterior belly of digastric.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Geniohyoid and thyrohyoid are supplied by:',
      choices: [
        { text: 'The ansa cervicalis (C2–C3)', why: 'Sternohyoid, sternothyroid, omohyoid.' },
        { text: 'C1 fibers carried by the hypoglossal nerve', why: 'Correct.' },
        { text: 'The facial nerve', why: 'No.' },
        { text: 'The mylohyoid nerve', why: 'No.' },
        { text: 'The vagus', why: 'No.' },
      ],
      answer: 1,
      explanation: '**C1 via XII** to geniohyoid and thyrohyoid.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'The first branch of the external carotid artery, closely accompanied by the external laryngeal nerve, is the:',
      choices: [
        { text: 'Lingual artery', why: 'Second/third.' },
        { text: 'Superior thyroid artery', why: 'Correct.' },
        { text: 'Facial artery', why: 'No.' },
        { text: 'Inferior thyroid artery', why: 'Thyrocervical trunk.' },
        { text: 'Ascending pharyngeal artery', why: 'Medial branch.' },
      ],
      answer: 1,
      explanation: '**Superior thyroid a.** (1st ECA branch) + **external laryngeal n.** to cricothyroid.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The recurrent laryngeal nerve is most closely related to which artery near the thyroid?',
      choices: [
        { text: 'Superior thyroid', why: 'External laryngeal.' },
        { text: 'Inferior thyroid', why: 'Correct.' },
        { text: 'Thyroid ima', why: 'Midline, inconstant.' },
        { text: 'Lingual', why: 'No.' },
        { text: 'Vertebral', why: 'No.' },
      ],
      answer: 1,
      explanation: 'RLN runs among the branches of the **inferior thyroid artery** (thyrocervical trunk).',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'The inferior thyroid veins drain mainly into the:',
      choices: [
        { text: 'Internal jugular vein', why: 'Superior/middle.' },
        { text: 'Left brachiocephalic vein', why: 'Correct.' },
        { text: 'External jugular vein', why: 'No.' },
        { text: 'Facial vein', why: 'Superior sometimes.' },
        { text: 'Azygos vein', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Inferior thyroid veins → **left brachiocephalic**.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'A goiter cannot enlarge upward because of the attachment of which muscle to the oblique line of the thyroid cartilage?',
      choices: [
        { text: 'Sternohyoid', why: 'Hyoid.' },
        { text: 'Sternothyroid', why: 'Correct.' },
        { text: 'Omohyoid', why: 'Hyoid.' },
        { text: 'Cricothyroid', why: 'No.' },
        { text: 'Platysma', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Sternothyroid** → oblique line: blocks upward growth; retrosternal extension is common.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'The day after a total thyroidectomy, a 45-year-old woman has a weak, breathy, hoarse voice. Laryngoscopy shows the left vocal fold fixed near the midline. Which nerve was injured, and near which artery?',
      choices: [
        { text: 'External laryngeal; superior thyroid a.', why: 'Pitch loss, not a fixed cord.' },
        { text: 'Left recurrent laryngeal; inferior thyroid a.', why: 'Correct.' },
        { text: 'Vagus; common carotid', why: 'Not in the field.' },
        { text: 'Hypoglossal; lingual a.', why: 'Tongue.' },
        { text: 'Phrenic; transverse cervical a.', why: 'Diaphragm.' },
      ],
      answer: 1,
      explanation: 'Unilateral **RLN** injury → **hoarseness**; RLN tangled with the **inferior thyroid artery** branches.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'After thyroid surgery, a professional singer\'s speaking voice is normal but she cannot reach high notes and her voice tires quickly. Which nerve was most likely ligated, and with which vessel?',
      choices: [
        { text: 'Recurrent laryngeal; inferior thyroid a.', why: 'Hoarseness/cord paralysis.' },
        { text: 'External laryngeal; superior thyroid a.', why: 'Correct.' },
        { text: 'Internal laryngeal; superior laryngeal a.', why: 'Sensory above the cords.' },
        { text: 'Glossopharyngeal; lingual a.', why: 'No.' },
        { text: 'Ansa cervicalis; IJV', why: 'Strap muscles.' },
      ],
      answer: 1,
      explanation: '**External laryngeal** (cricothyroid tenses the cords) runs with the **superior thyroid a.**',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'Two days after a total thyroidectomy, a 50-year-old has perioral tingling, carpopedal spasm and a positive Chvostek sign. What explains this, and why is the posterior part of each lobe usually preserved?',
      choices: [
        { text: 'Hypothyroidism; to preserve thyroid tissue', why: 'Too early; not tetany.' },
        { text: 'Hypocalcemia from removal of the parathyroids, which lie behind the lobes', why: 'Correct.' },
        { text: 'RLN injury; the nerve runs behind the lobes', why: 'Voice, not tetany.' },
        { text: 'Hyperkalemia', why: 'No.' },
        { text: 'Thyroid storm', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Loss of **parathyroids** → hypocalcemic **tetany** (laryngeal spasm can be fatal); near-total thyroidectomy spares the posterior lobes.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'Hours after thyroidectomy, a patient develops a tense, expanding neck swelling and inspiratory stridor. Where has blood collected, and what is the immediate risk?',
      choices: [
        { text: 'In the retropharyngeal space; mediastinitis', why: 'Not the mechanism.' },
        { text: 'Within the thyroid\'s fibrous capsule/pretracheal space; tracheal compression', why: 'Correct.' },
        { text: 'In the carotid sheath; stroke', why: 'No.' },
        { text: 'Subcutaneously only; cosmetic', why: 'Stridor = airway.' },
        { text: 'In the pleural cavity; pneumothorax', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lecture: postoperative hemorrhage collects within the capsule and can **compress the trachea** (beyond lecture: open the wound at the bedside).',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'At autopsy of a woman found dead, the medical examiner notes a fracture of the greater horn of the hyoid bone. What mechanism does this most strongly suggest?',
      choices: [
        { text: 'Hanging from a height', why: 'Less specific.' },
        { text: 'Manual strangulation', why: 'Correct.' },
        { text: 'Fall onto the occiput', why: 'No.' },
        { text: 'Drowning', why: 'No.' },
        { text: 'Choking on food', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lecture: hyoid fractures occur in **manual strangulation** (compression of the throat).',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'An elective tracheostomy is performed in an adult on long-term ventilation. Which structure is usually divided, and which tracheal rings are opened?',
      choices: [
        { text: 'Cricoid cartilage; rings 1–2', why: 'Avoid the cricoid (stenosis).' },
        { text: 'Thyroid isthmus; rings 2–3', why: 'Correct.' },
        { text: 'Sternohyoid; rings 5–6', why: 'Too low.' },
        { text: 'Thyroid ima; rings 6–7', why: 'No.' },
        { text: 'Cricothyroid membrane; no rings', why: 'Cricothyrotomy.' },
      ],
      answer: 1,
      explanation: 'Divide the **isthmus** (over rings 2–4) and open **rings 2–3**.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'An unconscious trauma patient with massive facial injuries cannot be intubated or ventilated. What is the fastest surgical airway, and through what structure?',
      choices: [
        { text: 'Tracheostomy through rings 2–3', why: 'Slower; elective.' },
        { text: 'Cricothyrotomy through the cricothyroid membrane', why: 'Correct.' },
        { text: 'Needle through the thyrohyoid membrane', why: 'Above the cords.' },
        { text: 'Incision through the thyroid isthmus', why: 'Bleeding.' },
        { text: 'Puncture of the suprasternal notch', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lecture: **cricothyrotomy** gives emergency access (beyond lecture: via the cricothyroid membrane).',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 60-year-old woman with a large multinodular goiter has dyspnea when lying flat; CT shows the gland extending behind the sternum. Why did it grow downward rather than upward?',
      choices: [
        { text: 'The isthmus is fixed to the cricoid', why: 'No.' },
        { text: 'Sternothyroid attaches to the oblique line of the thyroid cartilage, blocking upward growth', why: 'Correct.' },
        { text: 'Gravity only', why: 'Not the anatomic reason.' },
        { text: 'The pretracheal fascia ends at the hyoid', why: 'No.' },
        { text: 'The carotid sheaths prevent upward growth', why: 'Lateral.' },
      ],
      answer: 1,
      explanation: '**Sternothyroid** limits upward expansion; **retrosternal** extension is common.',
      omm: false,
    },
    {
      id: 'c9',
      stem:
        'A 7-year-old has a painless midline neck mass just below the hyoid that moves upward when he sticks out his tongue. What is the most likely diagnosis?',
      choices: [
        { text: 'Branchial cleft cyst', why: 'Lateral, along SCM.' },
        { text: 'Thyroglossal duct cyst', why: 'Correct.' },
        { text: 'Cystic hygroma', why: 'Posterior triangle, infant.' },
        { text: 'Dermoid cyst', why: 'Doesn\'t move with the tongue.' },
        { text: 'Reactive lymph node', why: 'Not midline/tongue-linked.' },
      ],
      answer: 1,
      explanation: 'The thyroid descends from the **foramen cecum**; a duct remnant cyst **rises with tongue protrusion**.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
