// Source: ANATOMY/UE 03_Pectoral Region and Breast (with voiceover).pptx — Kamal Abouzaid, MD, PhD (27 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const quadSvg = `
<svg viewBox="0 0 640 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Breast quadrants with cancer frequency and lymph drainage">
<style>
.bq-t{fill:var(--ink);font-size:14px;font-weight:700}
.bq-s{fill:var(--muted);font-size:11px}
.bq-n{fill:var(--ink);font-size:20px;font-weight:700}
</style>
<circle cx="230" cy="190" r="120" fill="var(--fill1)" stroke="var(--line)" stroke-width="2"/>
<path d="M230 190 L230 70 A120 120 0 0 1 350 190 Z" fill="var(--fill3)" stroke="var(--line)" stroke-width="1.5"/>
<path d="M326 118 C 380 80, 420 60, 460 55 L 470 80 C 430 90, 390 110, 345 145 Z" fill="var(--fill3)" stroke="var(--line)" stroke-width="1.5"/>
<line x1="110" y1="190" x2="350" y2="190" stroke="var(--line)" stroke-width="1.5"/>
<line x1="230" y1="70" x2="230" y2="310" stroke="var(--line)" stroke-width="1.5"/>
<circle cx="230" cy="190" r="22" fill="var(--paper)" stroke="var(--c5)" stroke-width="2"/>
<text class="bq-n" x="290" y="140" text-anchor="middle">60%</text>
<text class="bq-s" x="290" y="158" text-anchor="middle">upper outer</text>
<text class="bq-n" x="170" y="140" text-anchor="middle">15%</text>
<text class="bq-s" x="170" y="158" text-anchor="middle">upper inner</text>
<text class="bq-n" x="290" y="250" text-anchor="middle">10%</text>
<text class="bq-s" x="290" y="268" text-anchor="middle">lower outer</text>
<text class="bq-n" x="170" y="250" text-anchor="middle">5%</text>
<text class="bq-s" x="170" y="268" text-anchor="middle">lower inner</text>
<text class="bq-s" x="230" y="186" text-anchor="middle">10%</text>
<text class="bq-s" x="230" y="200" text-anchor="middle">central</text>
<text class="bq-s" x="398" y="48">axillary tail</text>
<text class="bq-s" x="40" y="60">MEDIAL (sternum)</text>
<text class="bq-s" x="372" y="230">LATERAL (axilla)</text>
<text class="bq-t" x="470" y="120" fill="var(--c1)">Lymph drainage</text>
<text class="bq-s" x="470" y="140">~75% → axillary nodes</text>
<text class="bq-s" x="470" y="156">(mostly pectoral group)</text>
<text class="bq-s" x="470" y="176">medial → parasternal</text>
<text class="bq-s" x="470" y="192">(along internal thoracic)</text>
<text class="bq-s" x="470" y="212">inferior → abdominal</text>
<text class="bq-s" x="470" y="228">posterior → intercostal</text>
<text class="bq-s" x="470" y="248">cross-connections to</text>
<text class="bq-s" x="470" y="264">the opposite breast</text>
<text class="bq-s" x="40" y="326">Left breast, anterior view. Percentages = share of carcinomas by site of origin.</text>
</svg>`

export default {
  summary: [
    '**Clavipectoral fascia** encloses **subclavius** and **pectoralis minor**, continues down as the **suspensory ligament of the axilla**, and its thick upper part is the **costocoracoid membrane**. Four structures pierce it: **cephalic vein and lymphatics** (going in) and **lateral pectoral nerve and thoracoacromial artery** (coming out).',
    '**Pectoralis major** (medial + lateral pectoral nn.) adducts and medially rotates; the **clavicular head flexes**, the **sternocostal head extends the flexed arm**. **Pec minor** (medial pectoral n.) depresses the shoulder tip. **Serratus anterior** (**long thoracic n.**) protracts, rotates the glenoid **upward** and holds the scapula to the chest wall → paralysis gives a **winged scapula** and inability to abduct above horizontal.',
    '**Breast** = modified sweat gland in superficial fascia over ribs **2–6**, sternal edge to anterior axillary line, with an **axillary tail**. The **retromammary space** lets it move on the pectoral fascia. Cancer shortening **Cooper (suspensory) ligaments** → **dimpling**; dermal lymphatic involvement → **peau d\'orange**; invasion of lactiferous ducts → **nipple retraction**.',
    'Blood: **internal thoracic perforators** (largest in the **2nd–3rd spaces**), **lateral thoracic**, intercostals, pectoral branch of thoracoacromial. Sensation: intercostal nerves **T2–T6**; **nipple = T4 (or T5)**. Lymph: **~75% to axillary (pectoral) nodes**, medial part to **parasternal nodes**.',
    'The **upper outer quadrant** is the most common site of breast cancer (largest share of glandular tissue, including the axillary tail). The **sentinel node** is the first node draining the tumor; axillary clearance risks **lymphedema** of the arm. **Gynecomastia** = estrogen/androgen imbalance; drug causes include **spironolactone, digoxin, furosemide, HAART**. Male breast cancer = **1.5%** of all breast cancers.',
  ],

  sections: [
    {
      id: 'surface',
      title: 'Surface landmarks, dermatomes and fascia',
      nodes: [
        {
          type: 'table',
          head: ['Landmark', 'Dermatome'],
          rows: [
            ['Over the clavicle', '**C4**'],
            ['Sternal angle / manubrium', '**T2**'],
            ['Nipple', '**T4** (lecture also lists T4–T5)'],
            ['Xiphoid process', '**T6**'],
          ],
          caption: 'Note the C4 → T2 jump on the upper chest: C5–T1 have moved out to the upper limb.',
        },
        {
          type: 'list',
          title: 'Pectoral fascia',
          items: [
            'Thin deep fascia covering **pectoralis major**, attached to the clavicle and sternum and continuous with the axillary fascia laterally.',
            'The breast sits on it, separated by the loose **retromammary space**.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Clavipectoral fascia',
          items: [
            'Deep layer: splits around **subclavius** above and **pectoralis minor** below.',
            'The part between them, thickened above, is the **costocoracoid membrane** (with the **costocoracoid ligament** from the 1st rib to the coracoid).',
            'Below pec minor it continues as the **suspensory ligament of the axilla**, which attaches to the axillary fascia and pulls the armpit skin up when the arm is abducted.',
            '**Four structures pierce it:** **cephalic vein** and **lymphatics** pass **in** toward the axilla; the **lateral pectoral nerve** and **thoracoacromial artery** pass **out** to the pectoral muscles.',
          ],
        },
        { type: 'slide', n: 3, caption: 'Dermatomes of the anterior chest wall.', identify: ['C4 over the clavicle', 'T2 at the manubrium', 'T4 at the nipple', 'T6 at the xiphoid'] },
        { type: 'slide', n: 5, caption: 'Clavipectoral fascia enclosing subclavius and pectoralis minor.', identify: ['Costocoracoid ligament between the clavicle and pec minor', 'Suspensory ligament of the axilla'] },
        { type: 'slide', n: 6, caption: 'The four structures that pierce the clavipectoral fascia.', identify: ['Cephalic vein and lymphatics passing in', 'Lateral pectoral nerve and thoracoacromial artery passing out'] },
      ],
    },

    {
      id: 'muscles',
      title: 'Pectoral muscles and serratus anterior',
      nodes: [
        {
          type: 'table',
          head: ['Muscle', 'Origin', 'Insertion', 'Nerve', 'Action'],
          rows: [
            ['**Pectoralis major**', '**Clavicular head:** medial ½ of clavicle. **Sternocostal head:** sternum, costal cartilages 1–7, external oblique aponeurosis', '**Lateral lip of the intertubercular sulcus** via a bilaminar, U-shaped tendon', '**Medial + lateral pectoral** (C5–T1)', 'Adducts and **medially rotates** the arm. Clavicular head **flexes**; sternocostal head **extends the flexed arm**'],
            ['**Pectoralis minor**', 'Ribs **3–5** near the costal cartilages', '**Coracoid process**', '**Medial pectoral** (C8, T1)', 'Depresses the shoulder tip; assists protraction.'],
            ['**Subclavius**', '**1st rib** and costal cartilage', 'Groove on the **middle ⅓ of the clavicle**', 'Nerve to subclavius (upper trunk; C5, C6)', '**Stabilizes the SC joint** (pulls the clavicle medially)'],
            ['**Serratus anterior**', 'Outer surfaces of the upper **8 ribs** (8 digitations)', 'Costal surface of the **medial border** of the scapula, mostly at the **inferior angle**', '**Long thoracic** (C5–C7, from the roots)', '**Protracts** ("boxer\'s muscle"); lower fibers **rotate the glenoid upward**; tone **holds the scapula against the chest wall**'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the pec major tendon twists',
          text:
            'The two laminae of the tendon cross: the **clavicular (upper) fibers insert lowest** on the humerus and the **sternocostal (lower) fibers insert highest**. When the arm is raised overhead, this twist untwists, which keeps the fibers from over-stretching. The free lower border of pec major forms the **anterior axillary fold**.',
        },
        {
          type: 'list',
          title: 'Deltopectoral groove',
          items: [
            'Between the deltoid and the clavicular head of pec major.',
            'Contains the **cephalic vein**, which dives through the **clavipectoral (deltopectoral) triangle** to join the axillary vein.',
            'The **coracoid process** is palpable deep in the triangle.',
            'An **internervous plane** (axillary n. vs pectoral nn.) → the standard **deltopectoral surgical approach** to the shoulder.',
          ],
        },
        { type: 'slide', n: 9, caption: 'Deltopectoral groove and clavipectoral triangle.', identify: ['Cephalic vein in the groove', 'Clavipectoral triangle below the clavicle', 'Coracoid tip palpable in the triangle'] },
        { type: 'slide', n: 10, caption: 'Pectoralis minor from ribs 3–5 to the coracoid process.', identify: ['Origin on ribs 3, 4, 5', 'Insertion on the coracoid process'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Long thoracic nerve injury → winged scapula',
          items: [
            'The nerve runs **on the superficial (lateral) surface of serratus anterior** in the midaxillary line, so it is exposed to stab wounds, **mastectomy/axillary dissection**, chest tubes and heavy pressure on the shoulder (backpacks).',
            'Paralysis: the **medial border and inferior angle lift off the chest wall**, most obvious when the patient **pushes against a wall**.',
            'The patient **can\'t abduct above the horizontal**, because serratus can\'t rotate the glenoid upward.',
            'Also weak **protraction** (can\'t punch or push).',
          ],
        },
        { type: 'slide', n: 14, caption: 'Serratus anterior and the long thoracic nerve; winged scapula.', identify: ['Digitations on the upper eight ribs', 'Long thoracic nerve on the muscle surface', 'Medial border lifting off the chest wall'] },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            '**Medial winging** = long thoracic n. (serratus anterior). **Lateral winging** = spinal accessory n. (trapezius) or dorsal scapular n. (rhomboids).',
            '"**SALT**": **S**erratus **A**nterior = **L**ong **T**horacic.',
            'Pec **minor** is supplied by the **medial** pectoral nerve even though the nerve is named for its cord (medial cord), not its position. The **lateral** pectoral nerve supplies **major** only.',
          ],
        },
      ],
    },

    {
      id: 'breast',
      title: 'Breast: structure, blood and nerve supply',
      nodes: [
        {
          type: 'list',
          items: [
            'A **modified sweat gland** (so it has **no capsule**) in the **superficial fascia**. Develops from week 4 along the **milk line** (axilla to groin); **supernumerary nipples** or glands can form lower on it.',
            'Lobules develop only in females at puberty. The resting breast is mostly **fibrous and fatty tissue**; alveoli bud off in pregnancy; lobules and ducts atrophy after menopause.',
            'Extent: **ribs 2–6** vertically; **lateral sternal border** to the **anterior (or mid-) axillary line** horizontally.',
            'It overlies **pectoralis major** and **serratus anterior**.',
            '**Axillary tail:** a prolongation of the upper outer quadrant toward the axilla. Usually in subcutaneous fat; rarely it **penetrates the deep fascia** of the axillary floor and lies next to the axillary nodes.',
            '**Retromammary space:** loose areolar tissue between the breast and the pectoral fascia → normal mobility.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Suspensory (Cooper) ligaments',
          items: [
            'Fibrous strands connecting the **dermis** to the ducts and the deep fascia; best developed superiorly, they keep the young breast protuberant. Their atrophy gives the **pendulous** breast of old age.',
            'A tumor that infiltrates and **shortens** them pulls the overlying skin in → **dimpling**.',
            'Tumor in the **subdermal lymphatics** causes skin edema around the anchored hair follicles → **peau d\'orange** (orange-peel skin).',
            'Subareolar cancer invading the **lactiferous ducts** causes **nipple retraction**.',
            { text: 'Tumor reaching the **retromammary space and pec major** fixes the breast to the chest wall: it no longer moves when the patient contracts pec major (hands pressed on hips).', beyondLecture: true },
          ],
        },
        {
          type: 'list',
          title: 'Nipple, areola and glandular tissue',
          items: [
            'The **nipple** is a conical projection just below the center of the breast. **Smooth muscle** in it causes erection.',
            'The **areola** has large sebaceous **areolar glands** that form **Montgomery tubercles**, most obvious in pregnancy.',
            '**15–20 lobules** of glandular tissue, each drained by a **lactiferous duct** that converges radially and has a dilated **lactiferous sinus** before opening on the nipple tip.',
            'A **congenitally inverted nipple** is a minor anomaly that can make breastfeeding hard; a **newly retracted** nipple suggests subareolar cancer.',
          ],
        },
        { type: 'slide', n: 15, caption: 'Breast development along the milk line; supernumerary nipples.', identify: ['Milk line from axilla to inguinal region', 'Supernumerary nipple below the normal breast'] },
        { type: 'slide', n: 17, caption: 'Suspensory ligaments of Cooper; dimpling and peau d\'orange.', identify: ['Ligaments from dermis to deep fascia', 'Skin dimpling over a tumor'] },
        {
          type: 'table',
          title: 'Blood supply',
          head: ['Artery', 'Source', 'Note'],
          rows: [
            ['**Medial mammary branches (perforators)**', '**Internal thoracic** (subclavian)', 'Largest through the **2nd and 3rd intercostal spaces**; main supply to the medial breast'],
            ['**Lateral thoracic**', '2nd part of axillary', 'Lateral breast'],
            ['**Pectoral branch of thoracoacromial**', '2nd part of axillary', 'Deep surface'],
            ['**Anterior and posterior intercostal** perforators', 'Internal thoracic / thoracic aorta', 'Supplement the main supply'],
          ],
          caption: 'Veins follow the arteries, mainly to the **internal thoracic** and **axillary** veins (also posterior intercostal and pectoral veins).',
        },
        {
          type: 'p',
          text:
            '**Nerves:** anterior and lateral cutaneous branches of the **2nd–6th intercostal nerves**. The **nipple** is supplied by the **4th (or 5th)** intercostal nerve.',
        },
        {
          type: 'callout',
          variant: 'note',
          beyondLecture: true,
          items: [
            'Posterior intercostal veins connect to the **vertebral (Batson) venous plexus**, a valveless route for breast cancer to reach the **vertebrae** and skull.',
            'Milk **production and ejection** are controlled by hormones (**prolactin, oxytocin**), not the cutaneous nerves.',
          ],
        },
        { type: 'slide', n: 20, caption: 'Arterial supply of the breast.', identify: ['Internal thoracic perforators in the 2nd–3rd spaces', 'Lateral thoracic artery'] },
      ],
    },

    {
      id: 'lymph',
      title: 'Lymphatic drainage and breast cancer',
      nodes: [
        { type: 'svg', title: 'Quadrants, cancer frequency and lymph drainage', svg: quadSvg, caption: 'The upper outer quadrant has the most glandular tissue (including the axillary tail), so most cancers start there.' },
        {
          type: 'table',
          head: ['Region of breast', 'Main drainage'],
          rows: [
            ['Lateral quadrants, nipple, areola (**~75%** of drainage)', '**Axillary nodes**, mainly the **anterior (pectoral)** group, then central → apical → subclavian trunk'],
            ['**Medial** quadrants', '**Parasternal** nodes along the internal thoracic vessels; can cross to the **opposite breast**'],
            ['**Inferior** quadrants', '**Abdominal** (subdiaphragmatic) nodes via the rectus sheath'],
            ['A few lymphatics along the intercostal vessels', '**Posterior intercostal** nodes'],
          ],
          caption: 'Superficial lymphatics connect with those of the **opposite breast**. Some lymphatics drain directly to other axillary groups.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Breast cancer signs',
          items: [
            'Change in breast **size or shape**; a hard, fixed, painless **lump**.',
            '**Skin dimpling** (Cooper ligaments) and **peau d\'orange** (lymphatic obstruction).',
            '**Nipple retraction** or new inversion; **bloody nipple discharge**.',
            'Hard **axillary nodes**.',
            '**Mammography** is the preferred screening exam: a mass with **high density** and an **ill-defined margin** is suspicious (most benign lesions have well-defined margins).',
          ],
        },
        { type: 'slide', n: 22, caption: 'Lymphatic drainage of the breast to axillary and parasternal nodes.', identify: ['Pectoral (anterior) axillary nodes', 'Parasternal nodes along the internal thoracic vessels'] },
        { type: 'slide', n: 24, caption: 'Breast cancer signs and origin of tumors by quadrant.', identify: ['Peau d\'orange and skin dimpling', 'Nipple retraction', 'Upper outer quadrant as the most common site'] },
        {
          type: 'list',
          title: 'Sentinel node and lymphedema',
          items: [
            'The **sentinel node** is the first node to receive lymph from the tumor. Dye or radiotracer injected near the tumor finds it; if it is **free of tumor**, full axillary dissection can usually be avoided.',
            '**Axillary node clearance** removes the lymphatic outflow of the arm → **lymphedema** of the upper limb. Dissection also endangers the **long thoracic** (winged scapula), **thoracodorsal** (latissimus), and **intercostobrachial** (numb medial arm) nerves.',
          ],
        },
        { type: 'slide', n: 25, caption: 'Mammography.', identify: ['High-density mass with an ill-defined margin'] },
        { type: 'slide', n: 26, caption: 'Sentinel node localization and lymphedema after nodal clearance.', identify: ['Sentinel node receiving the first drainage', 'Swollen upper limb (lymphedema)'] },
      ],
    },

    {
      id: 'male',
      title: 'Male breast and gynecomastia',
      nodes: [
        {
          type: 'list',
          items: [
            'The male breast is rudimentary: small ducts, no lobules, mostly fat and fibrous tissue.',
            '**Gynecomastia** = benign enlargement of male glandular tissue from an **estrogen/androgen imbalance** (too much estrogen effect, too little androgen effect).',
            'Slight temporary enlargement at **puberty** is normal. Pathologic gynecomastia after puberty is relatively rare (<1%), mostly at **age 50–70** or drug-related.',
            'Causes: **reduced androgen production** (hypogonadism), **androgen resistance** (testicular feminization), **increased estrogen** (testicular tumors, lung cancer, liver disease).',
            'Drugs (up to **10%** of cases): anti-androgens for prostate disease, **spironolactone**, **digoxin**, **furosemide**, and **HAART** in HIV.',
            '**Male breast cancer = 1.5%** of all breast cancers; **highly invasive** and often found **late**.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          beyondLecture: true,
          items: [
            '**Spironolactone** blocks androgen receptors and inhibits testosterone synthesis → relative estrogen excess.',
            'Other high-yield causes: **cirrhosis** (less hepatic estrogen clearance, more aromatization), **Klinefelter syndrome** (47,XXY; also raises male breast cancer risk), **ketoconazole**, **cimetidine**, **marijuana**, testicular tumors (Leydig cell, hCG-secreting), hyperthyroidism, anabolic steroids (aromatized to estrogen).',
            'Male breast cancer risk factors: **BRCA2**, Klinefelter, radiation, high estrogen states.',
          ],
        },
        { type: 'slide', n: 27, caption: 'Male breast and gynecomastia.', identify: ['Glandular enlargement under the areola'] },
      ],
    },

    {
      id: 'opp',
      title: 'OPP / OMT integration',
      beyondLecture: true,
      nodes: [
        {
          type: 'list',
          items: [
            'The **pectoral traction** and **thoracic inlet (myofascial release)** techniques are lymphatic pump adjuncts. They relax the pectoral fascia and open the thoracic inlet so lymph can drain into the terminal lymphatic ducts.',
            'Post-mastectomy **lymphedema** is often treated with lymphatic techniques once the incision has healed. **Active, untreated cancer** at the site is a relative contraindication to lymphatic pumping in most OPP curricula.',
            'Tight **pectoralis minor** pulls the coracoid forward and down (rounded shoulders) and can compress the neurovascular bundle under it (**pectoralis minor syndrome**, a thoracic outlet variant). Treat with muscle energy, counterstrain or myofascial release.',
            'Anterior **counterstrain tender points** for the upper ribs lie near the pectoral attachments; rib dysfunction can mimic chest wall pain.',
          ],
        },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'Which structure does NOT pierce the clavipectoral fascia?',
      choices: [
        { text: 'Cephalic vein', why: 'Pierces it on its way to the axillary vein.' },
        { text: 'Lateral pectoral nerve', why: 'Pierces it to reach pec major.' },
        { text: 'Thoracoacromial artery', why: 'Pierces it.' },
        { text: 'Long thoracic nerve', why: 'Correct. It runs on serratus anterior in the medial axillary wall.' },
        { text: 'Lymphatic vessels', why: 'Pierce it to reach the apical nodes.' },
      ],
      answer: 3,
      explanation: 'Four piercers: **cephalic vein + lymphatics** (in), **lateral pectoral nerve + thoracoacromial artery** (out).',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which action is performed by the clavicular head of pectoralis major but not by the sternocostal head?',
      choices: [
        { text: 'Adduction', why: 'Both heads.' },
        { text: 'Medial rotation', why: 'Both heads.' },
        { text: 'Flexion of the arm', why: 'Correct.' },
        { text: 'Extension of the flexed arm', why: 'Sternocostal head.' },
        { text: 'Lateral rotation', why: 'Neither.' },
      ],
      answer: 2,
      explanation: 'Whole muscle: adduction + medial rotation. **Clavicular head flexes**; **sternocostal head extends the flexed arm** back to the side.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Pectoralis minor inserts on which structure?',
      choices: [
        { text: 'Acromion', why: 'No.' },
        { text: 'Coracoid process', why: 'Correct.' },
        { text: 'Lesser tubercle', why: 'Subscapularis.' },
        { text: 'Lateral lip of the intertubercular sulcus', why: 'Pec major.' },
        { text: 'Medial border of the scapula', why: 'Serratus anterior.' },
      ],
      answer: 1,
      explanation: 'Pec minor: **ribs 3–5 → coracoid process**; medial pectoral nerve.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which nerve supplies serratus anterior?',
      choices: [
        { text: 'Dorsal scapular', why: 'Rhomboids and levator scapulae.' },
        { text: 'Thoracodorsal', why: 'Latissimus dorsi.' },
        { text: 'Long thoracic', why: 'Correct.' },
        { text: 'Medial pectoral', why: 'Pec minor and part of major.' },
        { text: 'Spinal accessory', why: 'Trapezius.' },
      ],
      answer: 2,
      explanation: '**SALT**: Serratus Anterior = Long Thoracic (C5–C7 roots).',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'What is the vertical extent of the adult female breast on the chest wall?',
      choices: [
        { text: 'Ribs 1–4', why: 'Too high.' },
        { text: 'Ribs 2–6', why: 'Correct.' },
        { text: 'Ribs 4–8', why: 'Too low.' },
        { text: 'Ribs 3–5', why: 'That is pec minor\'s origin.' },
        { text: 'Ribs 6–10', why: 'Too low.' },
      ],
      answer: 1,
      explanation: 'Breast: **ribs 2–6**, lateral sternal border to the anterior axillary line, plus the axillary tail.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Skin dimpling over a breast carcinoma is caused by tumor pulling on which structure?',
      choices: [
        { text: 'Lactiferous ducts', why: 'Cause nipple retraction.' },
        { text: 'Suspensory (Cooper) ligaments', why: 'Correct.' },
        { text: 'Subdermal lymphatics', why: 'Cause peau d\'orange.' },
        { text: 'Pectoral fascia', why: 'Causes fixation to the chest wall.' },
        { text: 'Montgomery glands', why: 'Areolar sebaceous glands.' },
      ],
      answer: 1,
      explanation: 'Shortened **Cooper ligaments → dimpling**; blocked lymphatics → peau d\'orange; ducts → nipple retraction.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'About 75% of lymph from the breast drains to which nodes?',
      choices: [
        { text: 'Parasternal', why: 'Medial quadrants only.' },
        { text: 'Axillary (mainly pectoral group)', why: 'Correct.' },
        { text: 'Supraclavicular', why: 'Later spread.' },
        { text: 'Deep cervical', why: 'No.' },
        { text: 'Abdominal', why: 'Inferior quadrants only.' },
      ],
      answer: 1,
      explanation: '**~75% → axillary**, mostly the anterior (pectoral) group first.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which quadrant of the breast is the most common site of carcinoma?',
      choices: [
        { text: 'Upper inner', why: '~15%.' },
        { text: 'Upper outer', why: 'Correct. ~60%.' },
        { text: 'Lower outer', why: '~10%.' },
        { text: 'Lower inner', why: '~5%.' },
        { text: 'Central (subareolar)', why: '~10%.' },
      ],
      answer: 1,
      explanation: '**Upper outer ~60%**: it has the most glandular tissue, including the axillary tail.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'The largest arterial perforators to the breast arise from which artery, through which spaces?',
      choices: [
        { text: 'Lateral thoracic; 4th–5th spaces', why: 'Lateral thoracic doesn\'t perforate.' },
        { text: 'Internal thoracic; 2nd–3rd spaces', why: 'Correct.' },
        { text: 'Thoracodorsal; 6th space', why: 'Supplies latissimus.' },
        { text: 'Superior thoracic; 1st space', why: 'Small; supplies the 1st–2nd spaces.' },
        { text: 'Musculophrenic; 7th–9th spaces', why: 'Lower chest wall.' },
      ],
      answer: 1,
      explanation: 'Medial mammary branches of the **internal thoracic** artery are largest in the **2nd and 3rd intercostal spaces**.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Which dermatome is at the level of the nipple?',
      choices: [
        { text: 'T2', why: 'Manubrium/sternal angle.' },
        { text: 'T4', why: 'Correct.' },
        { text: 'T6', why: 'Xiphoid.' },
        { text: 'T10', why: 'Umbilicus.' },
        { text: 'C4', why: 'Clavicle.' },
      ],
      answer: 1,
      explanation: '**T4 = nipple**, T6 = xiphoid, T10 = umbilicus.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which muscle stabilizes the sternoclavicular joint by pulling the clavicle medially?',
      choices: [
        { text: 'Pectoralis minor', why: 'Acts on the coracoid.' },
        { text: 'Subclavius', why: 'Correct.' },
        { text: 'Sternocleidomastoid', why: 'Elevates the clavicle slightly; mainly moves the head.' },
        { text: 'Trapezius', why: 'Elevates/retracts the scapula.' },
        { text: 'Serratus anterior', why: 'Protracts.' },
      ],
      answer: 1,
      explanation: '**Subclavius** (1st rib → middle ⅓ of clavicle; nerve to subclavius) stabilizes the SC joint.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which drug from this list is a recognized cause of gynecomastia?',
      choices: [
        { text: 'Spironolactone', why: 'Correct. Androgen receptor antagonist.' },
        { text: 'Lisinopril', why: 'Not a classic cause.' },
        { text: 'Metformin', why: 'No.' },
        { text: 'Hydrochlorothiazide', why: 'Not a classic cause.' },
        { text: 'Amoxicillin', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Lecture causes: **spironolactone, digoxin, furosemide, HAART**. Spironolactone blocks androgen receptors.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 56-year-old woman notices a change in her left breast. Vitals are normal. Exam: a 3-cm hard, irregular mass in the upper outer quadrant; the overlying skin is thickened with enlarged pores like an orange peel. What produces the skin change?',
      choices: [
        { text: 'Shortening of Cooper ligaments', why: 'Causes dimpling.' },
        { text: 'Obstruction of subdermal lymphatics with skin edema', why: 'Correct. Peau d\'orange.' },
        { text: 'Tumor invasion of pec major', why: 'Causes fixation.' },
        { text: 'Retraction of the lactiferous ducts', why: 'Causes nipple inversion.' },
        { text: 'Venous thrombosis of the thoracoepigastric vein', why: 'Mondor disease: a cord-like vein.' },
      ],
      answer: 1,
      explanation:
        'Lecture: **peau d\'orange** = **lymphatic obstruction** → skin edema dimpled at the hair follicles. Dimpling is Cooper ligament traction. Both signal local invasion. Upper outer = most common site.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 49-year-old woman has a breast mass. When she presses her hands firmly on her hips, the mass and breast no longer move freely over the chest wall. BP 128/78 mm Hg. Which space has the tumor invaded?',
      choices: [
        { text: 'Retromammary space and pectoral fascia', why: 'Correct.' },
        { text: 'Subareolar plexus', why: 'Would affect the nipple.' },
        { text: 'Clavipectoral triangle', why: 'No.' },
        { text: 'Quadrangular space', why: 'Posterior shoulder.' },
        { text: 'Axillary sheath', why: 'Would affect the neurovascular bundle.' },
      ],
      answer: 0,
      explanation:
        'Contracting **pec major** (hands on hips) tests mobility. Normally the breast glides on the loose **retromammary space**. A tumor that invades the space and **pectoral fascia** fixes it to the muscle.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 45-year-old woman had a modified radical mastectomy with axillary node dissection. Two weeks later she can\'t push a door open with her right arm and can\'t raise the arm above her head. Vitals are normal. When she pushes against a wall, the medial border of the right scapula lifts away from the chest. Which nerve was injured?',
      choices: [
        { text: 'Thoracodorsal', why: 'Weak extension/adduction (latissimus); no winging.' },
        { text: 'Long thoracic', why: 'Correct.' },
        { text: 'Spinal accessory', why: 'Lateral winging, shoulder droop; not in the axilla.' },
        { text: 'Axillary', why: 'Deltoid; abduction past 15° lost, no winging.' },
        { text: 'Medial pectoral', why: 'Pec minor/major weakness only.' },
      ],
      answer: 1,
      explanation:
        'Lecture: **long thoracic nerve** paralysis → **winged scapula**, **can\'t push**, **can\'t abduct above the horizontal** (no upward rotation of the glenoid). It lies on serratus anterior in the axilla, so axillary dissection puts it at risk.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'Eight months after left mastectomy with full axillary clearance, a 61-year-old woman has a heavy, swollen left arm that pits slightly. Vitals: T 36.8 °C, pulse 74/min. No erythema or calf tenderness. Which procedure would most likely have avoided this?',
      choices: [
        { text: 'Sentinel node biopsy with no further dissection if negative', why: 'Correct.' },
        { text: 'Preserving the cephalic vein', why: 'Venous; the problem is lymphatic.' },
        { text: 'Preserving the long thoracic nerve', why: 'Prevents winging, not edema.' },
        { text: 'Dividing pec minor', why: 'Gives access to apical nodes; doesn\'t protect lymph flow.' },
        { text: 'Removing the parasternal nodes too', why: 'More nodes removed = more risk.' },
      ],
      answer: 0,
      explanation:
        'Lecture: **axillary clearance → lymphedema**. A negative **sentinel node** (the first draining node) means the axilla is likely clear and the rest can be left, which preserves lymphatic outflow.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 66-year-old man with heart failure on furosemide, digoxin and spironolactone has 3 months of bilateral tender subareolar enlargement. BP 118/70 mm Hg. The tissue is rubbery, centered under each areola, with no skin changes or nodes. Which mechanism best explains this?',
      choices: [
        { text: 'Androgen receptor blockade causing a relative estrogen excess', why: 'Correct.' },
        { text: 'Lymphatic obstruction', why: 'Would cause edema/peau d\'orange.' },
        { text: 'Male breast carcinoma', why: 'Usually a firm, eccentric, unilateral mass.' },
        { text: 'Fat deposition only', why: 'Pseudogynecomastia lacks a firm glandular disc.' },
        { text: 'Prolactin-secreting tumor', why: 'Possible, but the drug list explains this.' },
      ],
      answer: 0,
      explanation:
        'Lecture: **gynecomastia** = estrogen/androgen imbalance; drugs include **spironolactone, digoxin and furosemide**. Spironolactone is the classic culprit: it **blocks androgen receptors**. Switching to **eplerenone** often helps (beyond lecture).',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 52-year-old woman has a cancer in the upper inner quadrant of the right breast. Axillary sentinel node biopsy is negative, but CT shows an enlarged node beside the sternum in the 2nd intercostal space. What explains this route?',
      choices: [
        { text: 'Medial breast drains along internal thoracic vessels to parasternal nodes', why: 'Correct.' },
        { text: 'Retrograde flow from the subclavian trunk', why: 'Not the usual route.' },
        { text: 'Spread along the cephalic vein', why: 'Venous, not lymphatic.' },
        { text: 'Inferior quadrant drainage to abdominal nodes', why: 'Wrong quadrant.' },
        { text: 'Lab error; axillary nodes always drain first', why: '25% of drainage isn\'t axillary.' },
      ],
      answer: 0,
      explanation:
        'Lecture: **medial** quadrants drain to **parasternal nodes** along the internal thoracic artery. A negative axillary sentinel doesn\'t rule them out, and they can also connect to the opposite breast.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'During a deltopectoral approach to the shoulder, the surgeon develops the plane between deltoid and pec major and finds a vein running in the groove toward the clavipectoral triangle. Which vein is it, and where does it drain?',
      choices: [
        { text: 'Basilic; brachial vein', why: 'Medial arm.' },
        { text: 'Cephalic; axillary vein', why: 'Correct.' },
        { text: 'Thoracoepigastric; femoral vein', why: 'Anterolateral trunk.' },
        { text: 'Lateral thoracic; subclavian vein', why: 'Lateral chest wall.' },
        { text: 'Median cubital; brachial', why: 'Elbow.' },
      ],
      answer: 1,
      explanation:
        'The **cephalic vein** runs in the **deltopectoral groove**, then pierces the **clavipectoral fascia** to drain into the **axillary vein**. The groove is an internervous plane (axillary vs pectoral nerves).',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 34-year-old man has tingling of the medial forearm and hand and arm fatigue when working overhead. Vitals are normal; the radial pulse weakens with the arm abducted and externally rotated. Structural exam: rounded, protracted shoulders, a coracoid that sits forward and down, and a tight, tender pectoralis minor. Which treatment approach best targets the mechanism?',
      choices: [
        { text: 'HVLA to the 1st rib only', why: 'May help scalene-type compression, but ignores the pec minor finding.' },
        { text: 'Myofascial release/muscle energy to pectoralis minor and the thoracic inlet, plus postural correction', why: 'Correct.' },
        { text: 'Lymphatic pump for edema', why: 'No edema.' },
        { text: 'Sacral rocking', why: 'Unrelated.' },
        { text: 'Immediate surgical first rib resection', why: 'Reserved for failed conservative care.' },
      ],
      answer: 1,
      explanation:
        'The brachial plexus cords and axillary vessels pass **under pec minor** near the coracoid. A short pec minor compresses them during abduction (**pectoralis minor syndrome**, a thoracic outlet variant). Lengthen it and free the inlet before any surgery.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c9',
      stem:
        'A 3-day-old boy has bilateral breast swelling with a small amount of milky discharge. Vitals are normal for age. The swelling is soft and nontender. What is the best explanation?',
      choices: [
        { text: 'Exposure to maternal estrogen across the placenta', why: 'Correct. Physiologic neonatal gynecomastia ("witch\'s milk").' },
        { text: 'Klinefelter syndrome', why: 'Gynecomastia appears at puberty.' },
        { text: 'Neonatal mastitis', why: 'Would be red, hot, tender, often unilateral.' },
        { text: 'Supernumerary breast along the milk line', why: 'Ectopic, not on the normal breast.' },
        { text: 'Prolactinoma', why: 'Not in a neonate.' },
      ],
      answer: 0,
      explanation:
        '**Newborn** breast tissue enlarges from **maternal estrogen**; it resolves in weeks. Don\'t squeeze it (risk of mastitis). The other physiologic peaks are puberty and old age.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
