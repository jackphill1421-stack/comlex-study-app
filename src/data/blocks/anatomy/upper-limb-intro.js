// Source: ANATOMY/UE 01_IntroConceptualOverveiw (with voiceover).pptx — Kamal Abouzaid, MD, PhD (22 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const dermSvg = `
<svg viewBox="0 0 780 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Upper limb dermatomes, preaxial and postaxial">
<style>
.dm-t{fill:var(--ink);font-size:15px;font-weight:800;text-anchor:middle}
.dm-s{fill:var(--muted);font-size:11px}
.dm-l{fill:var(--ink);font-size:12px;font-weight:600}
</style>
<rect x="80" y="70" width="90" height="80" fill="var(--fill4)"/><text class="dm-t" x="125" y="115">C4/C5</text>
<rect x="80" y="150" width="90" height="80" fill="var(--fill3)"/><text class="dm-t" x="125" y="195">T2</text>
<rect x="170" y="70" width="190" height="80" fill="var(--fill1)"/><text class="dm-t" x="265" y="115">C5</text>
<rect x="170" y="150" width="190" height="80" fill="var(--fill2)"/><text class="dm-t" x="265" y="195">T1</text>
<rect x="360" y="70" width="320" height="80" fill="var(--fill5)"/><text class="dm-t" x="470" y="115">C6</text>
<rect x="360" y="150" width="320" height="80" fill="var(--fill4)"/><text class="dm-t" x="470" y="195">C8</text>
<rect x="580" y="125" width="100" height="50" fill="var(--fill3)" stroke="var(--line)"/><text class="dm-t" x="630" y="156">C7</text>
<rect x="80" y="70" width="600" height="160" fill="none" stroke="var(--line)" stroke-width="2" rx="6"/>
<line x1="80" y1="150" x2="580" y2="150" stroke="var(--ink)" stroke-width="2" stroke-dasharray="7 5"/>
<text class="dm-s" x="215" y="145">ventral axial line: segments jump across it (C5/C6 ↔ T1/C8)</text>
<text class="dm-l" x="80" y="58">PREAXIAL border = lateral / radial (more cranial segments)</text>
<text class="dm-l" x="80" y="252">POSTAXIAL border = medial / ulnar (more caudal segments)</text>
<text class="dm-s" x="688" y="100">thumb</text><text class="dm-s" x="688" y="154">middle finger</text><text class="dm-s" x="688" y="210">little finger</text>
<text class="dm-s" x="80" y="282">shoulder / axilla</text><text class="dm-s" x="250" y="282">arm</text><text class="dm-s" x="440" y="282">forearm</text><text class="dm-s" x="610" y="282">hand</text>
<text class="dm-s" x="80" y="305">Schematic "unrolled" limb: numbers run down the preaxial side (C5 → C6 → C7) and back up the postaxial side (C8 → T1 → T2).</text>
</svg>`

export default {
  summary: [
    '**Terms:** proximal/distal (toward/away from the trunk, not superior/inferior); **ulnar = medial, radial = lateral, volar = anterior, dorsal = posterior**. The limb bud grows out with the **thumb cranial**, so the **lateral (preaxial)** side gets **cranial segments (C5–C7)** and the **medial (postaxial)** side gets **caudal segments (C8–T2)**, separated by the **axial line**.',
    '**Dermatome** = skin supplied by one spinal nerve; segmental fibers reach the skin through **multisegmental named nerves**. Loss within one named nerve\'s map → that nerve; loss covering **two named nerves** → the **spinal segment**. The shoulder skin comes from the **cervical plexus (supraclavicular nerves)**.',
    '**Myotomes:** shoulder abduct/flex/lateral rotate **C5**; adduct/extend/medial rotate **C6–8**; elbow flex **C5–6**, extend **C7–8**; supinate **C6**, pronate **C7–8**; wrist flex and extend **C6–7**; long finger flexors/extensors **C7–8**; hand intrinsics **T1**.',
    '**Veins:** **cephalic** (lateral; deltopectoral groove; pierces the clavipectoral fascia → axillary v.); **basilic** (medial; pierces deep fascia at mid-/lower-third arm → joins the brachial venae comitantes → axillary v.); median cubital connects them. **Venae comitantes** = countercurrent heat exchange. **Lymph follows veins:** lateral → infraclavicular nodes; medial → lateral axillary (± cubital) nodes.',
    '**Collateral circulation** needs time; **end arteries** have none, so sudden occlusion → infarction. **Deep fascia** makes compartments (functional units sharing a nerve) → **compartment syndrome** (6 P\'s → **fasciotomy**). **Internervous plane** (e.g., deltopectoral) = safe surgical route. The **growth plate has smooth curved edges**; a fracture is **sharp and uneven**.',
  ],

  sections: [
    {
      id: 'dermatomes',
      title: 'Terms, dermatomes and cutaneous nerves',
      nodes: [
        {
          type: 'table',
          title: 'Terms of relationship',
          head: ['Term', 'Meaning'],
          rows: [
            ['Proximal', 'Nearer to the trunk or point of origin (not necessarily superior)'],
            ['Distal', 'Farther from the trunk or point of origin (not necessarily inferior)'],
            ['Ulnar / Radial', 'Medial / Lateral'],
            ['Volar / Dorsal', 'Anterior / Posterior'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          text:
            'A migrating structure always **drags its nerve with it**, so adult innervation reflects embryonic origin. The upper limb buds out at the neck–trunk junction with the **thumb cranial**. So the **lateral (preaxial)** side is supplied by **more cranial segments** and the **medial (postaxial)** side by **more caudal** ones. Dermatomes run in order **down the preaxial side and back up the postaxial side**. Where two **non-consecutive** segments meet (e.g., C5/C6 against T1/C8) is the **axial line**.',
        },
        { type: 'svg', title: 'Preaxial vs postaxial dermatomes', svg: dermSvg, caption: 'Schematic. Real dermatome maps vary between atlases (the lecture shows the two common versions).' },
        {
          type: 'table',
          title: 'Board-level dermatome landmarks',
          beyondLecture: true,
          head: ['Dermatome', 'Landmark'],
          rows: [
            ['C4', 'Shoulder tip / top of the shoulder'],
            ['C5', 'Lateral arm (over deltoid)'],
            ['C6', '**Thumb** and lateral forearm'],
            ['C7', '**Middle finger**'],
            ['C8', '**Little finger** and medial forearm'],
            ['T1', 'Medial arm/upper forearm'],
            ['T2', 'Axilla / upper medial arm'],
          ],
        },
        { type: 'slide', n: 4, caption: 'Development of the limb bud and the two common dermatome maps.', identify: ['Preaxial (cranial) and postaxial (caudal) borders', 'Ventral axial line'] },
        {
          type: 'list',
          title: 'Cutaneous nerves',
          items: [
            'Most come from the **brachial plexus (C5–T1)**, but the **shoulder** is supplied by the **cervical plexus** (**supraclavicular nerves**).',
            'Arm: lateral, medial and posterior cutaneous nerves of the arm. Forearm: lateral, medial and posterior cutaneous nerves of the forearm. Hand: cutaneous branches of the median, ulnar and radial nerves.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          text:
            '**Dermatome vs named nerve:** if the sensory loss matches **one peripheral nerve\'s map**, the lesion is on that nerve. If it falls along a **dermatome covered by two different peripheral nerves**, the problem is at the **spinal segment or root**.',
        },
        { type: 'slide', n: 6, caption: 'Peripheral nerve territories vs dermatomes in the hand.', identify: ['M, U, R autonomous zones', 'C6, C7, C8 dermatomes crossing nerve borders'] },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          text:
            '**Referred shoulder-tip pain (C4):** diaphragmatic irritation (phrenic C3–C5), e.g., from blood under the diaphragm, a subphrenic abscess or gallbladder disease, is felt in the supraclavicular (C3–C4) skin over the shoulder.',
        },
      ],
    },

    {
      id: 'myotomes',
      title: 'Segmental supply of muscles (myotomes)',
      nodes: [
        {
          type: 'list',
          items: [
            'A **myotome** = embryonic muscle mass on one side supplied by **one** spinal segment.',
            'Most muscles get roughly equal supply from **two adjacent segments**, so most muscles contain **more than one myotome**.',
            '**Muscles sharing a primary action on a joint are supplied by the same (usually two) segments.**',
          ],
        },
        {
          type: 'table',
          title: 'Upper limb movements and their segments (lecture table)',
          head: ['Joint', 'Movement', 'Segment'],
          rows: [
            ['Shoulder', 'Abduct, flex, laterally rotate', '**C5**'],
            ['', 'Adduct, extend, medially rotate', '**C6, 7, 8**'],
            ['Elbow', 'Flex', '**C5, 6**'],
            ['', 'Extend', '**C7, 8**'],
            ['Forearm', 'Supinate', '**C6**'],
            ['', 'Pronate', '**C7, 8**'],
            ['Wrist', 'Flex', '**C6, 7**'],
            ['', 'Extend', '**C6, 7**'],
            ['Fingers and thumb (long tendons)', 'Flex', '**C7, 8**'],
            ['', 'Extend', '**C7, 8**'],
            ['Hand (intrinsic muscles)', '—', '**T1**'],
          ],
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          beyondLecture: true,
          items: [
            'Notice the pattern: **proximal joints use higher segments**, and each joint\'s two opposite movements are supplied by **consecutive segment pairs** (elbow flex C5–6 / extend C7–8).',
            'Reflexes: **biceps C5–6**, **brachioradialis C6**, **triceps C7 (lecture: C7–C8)**.',
          ],
        },
      ],
    },

    {
      id: 'veins-lymph',
      title: 'Veins and lymphatics',
      nodes: [
        {
          type: 'table',
          head: ['Vein', 'Course'],
          rows: [
            ['**Cephalic**', 'From the **lateral** dorsal venous network → lateral wrist → anterolateral forearm and arm. Communicates with the **median cubital** vein at the elbow. Runs up the **deltopectoral groove**, **pierces the clavipectoral fascia**, and joins the terminal **axillary vein**'],
            ['**Basilic**', 'From the **medial** dorsal venous network → medial forearm and lower arm. At the **junction of the middle and lower thirds of the arm** it **pierces the brachial (deep) fascia**, runs up beside the brachial artery, and joins the brachial **venae comitantes** to form the **axillary vein**'],
            ['**Median cubital**', 'Runs obliquely across the front of the elbow from cephalic to basilic'],
            ['**Deep veins (venae comitantes)**', 'Deep to the deep fascia; usually **paired**, named after their arteries; form a network around the artery = **countercurrent heat exchanger** (warm arterial blood warms cold venous return)'],
            ['**Perforating veins**', 'Connect superficial and deep veins'],
          ],
        },
        {
          type: 'p',
          text:
            '**Valves** break up the column of blood, prevent stagnation, relieve dependent parts of excess pressure, and allow flow **only toward the heart**.',
        },
        { type: 'slide', n: 8, caption: 'Cephalic vein from the dorsal venous network to the deltopectoral groove.', identify: ['Cephalic vein on the lateral forearm and arm', 'Median cubital vein at the elbow', 'Deltopectoral groove'] },
        {
          type: 'table',
          title: 'Lymphatics (follow the veins)',
          head: ['Vessels', 'Drain to'],
          rows: [
            ['Superficial: **thumb and lateral side** (with the cephalic vein)', '**Infraclavicular** nodes'],
            ['Superficial: **medial side incl. medial digits** (with the basilic vein)', '**Lateral axillary** nodes; some first enter the **cubital nodes** above the medial epicondyle, whose efferents go to the lateral axillary nodes'],
            ['Deep vessels', '**Lateral axillary** nodes'],
          ],
        },
        { type: 'slide', n: 12, caption: 'Superficial lymphatics of the upper limb and their nodes.', identify: ['Cubital (supratrochlear) nodes', 'Infraclavicular nodes along the cephalic vein', 'Lateral axillary nodes'] },
      ],
    },

    {
      id: 'arteries',
      title: 'Anastomoses, collateral circulation and end arteries',
      nodes: [
        {
          type: 'list',
          items: [
            '**Anastomoses** between branches of an artery give potential detours (**collateral circulation**) if the main path is blocked by joint position, disease or surgical ligation.',
            '**End (terminal, segmental) arteries** don\'t anastomose with neighbors. Occlusion → **acute ischemia (infarction)** and loss of function.',
            '**Potential collateral circulation** = pre-existing but non-functional anastomoses that can **enlarge over time**.',
            '**Potential collaterals need time to open.** They are usually **insufficient for sudden occlusion or ligation**, but **gradual occlusion (chronic ischemia)** activates them.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          beyondLecture: true,
          text:
            'Why time matters: higher flow and shear stress through a small anastomotic channel trigger **arteriogenesis** (vessel remodeling and widening) over days to weeks. A slowly narrowing artery gives the collaterals time to grow before the main channel closes. A sudden clot doesn\'t.',
        },
        { type: 'slide', n: 14, caption: 'End arteries vs potential collateral circulation.', identify: ['Collateral pathway enlarging around a slowly narrowed artery', 'End artery with no detour'] },
      ],
    },

    {
      id: 'fascia',
      title: 'Deep fascia, compartments, planes and compartment syndrome',
      nodes: [
        {
          type: 'list',
          title: 'Investing deep fascia',
          items: [
            'Fibrous membrane wrapping the limbs; **anchored to periosteum** wherever it passes over bone.',
            '**Intermuscular septa** extend between muscle groups, often to the periosteum.',
            'Transverse thickenings over tendons form **retinacula** (wrist, ankle) and the **fibrous sheaths** of the digits.',
            '**Deep fascia is very sensitive**; its nerve supply is that of the **overlying skin**.',
            'Muscle groups **sharing the same nerve supply** sit in one **fascial compartment**, which is why compartments are "**functional units**".',
            'Deep fascia limits the outward expansion of contracting muscle (helping venous return), and **limits the spread of infection and malignancy**. Crossing a fascial plane means a wider surgical clearance.',
          ],
        },
        {
          type: 'table',
          title: 'Fascial planes',
          head: ['Plane', 'Definition', 'Use'],
          rows: [
            ['**Neurovascular plane**', 'Where nerves and vessels run between muscle layers (body wall: between the middle and deepest layers)', 'Knowing it tells you where the bundle is'],
            ['**Internervous plane**', 'Between muscles supplied by **different nerves**', 'Surgical access to bone or joint **without denervating** muscle. E.g., the **deltopectoral groove** (deltoid: axillary n.; pectoralis major: pectoral nn.) for the axilla, shoulder or proximal humerus'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Compartment syndrome',
          items: [
            'Excess pressure builds inside a closed fascial compartment, usually from **bleeding (fracture)** or **swelling after a crush injury** (even without a fracture).',
            'The tough fascia **can\'t expand**, so pressure rises until it **exceeds capillary perfusion pressure**. Tissue in the compartment becomes ischemic (muscle and nerve die first), even while the big artery still has a pulse.',
            'An **emergency**: decompress by **fasciotomy** to prevent permanent damage or death.',
            'Signs: **Pain, Paresthesia, Pallor, Paralysis, Pulselessness, Poikilothermia**.',
            { text: '**Pain out of proportion** and **pain on passive stretch** of the compartment\'s muscles come first. **Pulselessness and paralysis are late.** Don\'t wait for them.', beyondLecture: true },
          ],
        },
        { type: 'slide', n: 18, caption: 'Compartment syndrome and fasciotomy.', identify: ['Fasciotomy incisions releasing the forearm compartments'] },
      ],
    },

    {
      id: 'bursae-joints-bone',
      title: 'Bursae, joints, bone development and growth plates',
      nodes: [
        {
          type: 'list',
          title: 'Bursae',
          items: [
            '**Closed sacs of serous membrane** whose lining secretes lubricating fluid; found where there is **friction**.',
            '**Subcutaneous** (skin over bony prominences), **subfascial** (beneath deep fascia), **subtendinous** (tendon over bone). **Synovial tendon sheaths** are elongated bursae wrapped around tendons.',
            '**Subcutaneous/subfascial bursitis** → painless or painful **swelling**. **Subtendinous bursitis and tenosynovitis** → **pain during muscle movement**.',
          ],
        },
        { type: 'slide', n: 19, caption: 'Bursae and synovial tendon sheaths.', identify: ['Synovial sheath wrapping a tendon (mesotendon)', 'Bursa as a flattened sac between structures'] },
        {
          type: 'table',
          title: 'Joint types',
          head: ['Type', 'Features', 'Examples'],
          rows: [
            ['**Fibrous**', 'Bones separated only by fibrous tissue; negligible movement', 'Skull sutures; distal tibiofibular **syndesmosis**'],
            ['**Primary cartilaginous (synchondrosis)**', 'Hyaline cartilage', '**Epiphyseal growth plate** (beyond lecture: 1st sternocostal joint)'],
            ['**Secondary cartilaginous (symphysis)**', 'Fibrocartilage', '(beyond lecture: pubic symphysis, intervertebral discs)'],
            ['**Synovial**', 'Hyaline-covered bone ends; **fibrous capsule** reinforced by ligaments, lined with **synovial membrane** (which covers all non-articular surfaces inside, attached at the articular margins); ± discs or menisci', 'Most limb joints'],
          ],
        },
        {
          type: 'table',
          title: 'Bone development',
          head: ['Process', 'Description', 'Examples'],
          rows: [
            ['**Intramembranous**', 'Osteoblasts lay down bone directly in fibrous tissue (no cartilage model)', 'Skull vault, face, **clavicle**; growth in thickness (sub-periosteal)'],
            ['**Endochondral**', 'A hyaline cartilage model is gradually replaced by bone', 'Most bones'],
          ],
        },
        {
          type: 'list',
          items: [
            '**Primary ossification center**: middle of the shaft (**diaphysis**), before birth.',
            '**Secondary centers**: in the ends (**epiphyses**), usually after birth.',
            'The growing end of the diaphysis = **metaphysis**; the cartilage between metaphysis and epiphysis = **epiphyseal plate** (a cartilaginous joint).',
            'When ossification crosses the plate, epiphysis and diaphysis **fuse** and growth stops.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Growth plate vs fracture on X-ray',
          items: [
            'At a **growth plate**, the edges of the diaphysis and epiphysis are **smoothly curved**.',
            'A **fracture** always leaves a **sharp, often uneven** bone edge.',
            'A displaced plate or separated epiphysis can cause **angulation of the growing bone** if untreated.',
            { text: 'Compare with the other side when in doubt. A **widened** proximal humeral physis in a young pitcher = "Little League shoulder" (physeal stress injury).', beyondLecture: true },
          ],
        },
        { type: 'slide', n: 22, caption: 'Normal vs widened proximal humeral growth plate; epiphyseal injury.', identify: ['Smooth curved physeal line (normal)', 'Widened physis (injury)'] },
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
            '**Fascial continuity:** the deep fascia is one continuous, richly innervated sheet (same nerves as the overlying skin). Myofascial restriction in one compartment can be felt far away. This is the basis of **myofascial release** and fascial "tracking".',
            '**Lymph follows veins** and drains to the axillary/infraclavicular nodes and then the **thoracic inlet**. Open the inlet first in any upper-limb lymphatic treatment.',
            'Dermatome/myotome knowledge links **cervical SD and radiculopathy** to limb symptoms. Examine C5–T1 segmental motion when limb findings follow a segmental pattern.',
            '**Compartment syndrome** is an absolute contraindication to local OMT; it needs emergency fasciotomy.',
          ],
        },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'A dermatome is best defined as:',
      choices: [
        { text: 'The skin area supplied by one named peripheral nerve', why: 'That is a peripheral nerve\'s cutaneous field.' },
        { text: 'The skin area supplied by a single spinal nerve', why: 'Correct.' },
        { text: 'The muscle mass supplied by one spinal segment', why: 'That is a myotome.' },
        { text: 'The autonomous zone of a nerve', why: 'Only the area supplied exclusively by one peripheral nerve.' },
        { text: 'Skin supplied by the cervical plexus', why: 'Too narrow.' },
      ],
      answer: 1,
      explanation: '**Dermatome** = skin supplied by **one spinal nerve**. Its fibers reach the skin via **multisegmental named nerves**.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Why is the lateral (preaxial) side of the upper limb supplied by more cranial spinal segments?',
      choices: [
        { text: 'The limb rotates 180° during development', why: 'Not the lecture\'s explanation.' },
        { text: 'The limb bud grows with the thumb cranial, and structures drag their nerves with them', why: 'Correct.' },
        { text: 'The cervical plexus supplies the lateral limb', why: 'Only the shoulder.' },
        { text: 'Lateral muscles are larger', why: 'Irrelevant.' },
        { text: 'The medial side develops first', why: 'Not the reason.' },
      ],
      answer: 1,
      explanation: 'The limb grows out with the **thumb (preaxial border) cranial**, so the lateral side gets cranial segments (C5–C7) and the medial side caudal ones (C8–T2).',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'The skin over the top of the shoulder is supplied by which nerves?',
      choices: [
        { text: 'Superior lateral cutaneous nerve of the arm', why: 'Lower deltoid.' },
        { text: 'Supraclavicular nerves of the cervical plexus', why: 'Correct.' },
        { text: 'Intercostobrachial nerve', why: 'Axilla and upper medial arm.' },
        { text: 'Medial cutaneous nerve of the arm', why: 'Medial arm.' },
        { text: 'Suprascapular nerve', why: 'Mainly motor and articular.' },
      ],
      answer: 1,
      explanation: 'Most upper-limb cutaneous nerves come from the brachial plexus, but the **shoulder** is supplied by the **cervical plexus (supraclavicular nerves)**.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'According to the lecture\'s myotome table, elbow extension is supplied by which segments?',
      choices: [
        { text: 'C5, 6', why: 'Elbow flexion.' },
        { text: 'C6', why: 'Supination.' },
        { text: 'C7, 8', why: 'Correct.' },
        { text: 'T1', why: 'Hand intrinsics.' },
        { text: 'C5', why: 'Shoulder abduction/flexion/lateral rotation.' },
      ],
      answer: 2,
      explanation: 'Elbow: **flex C5–6, extend C7–8**.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'The intrinsic muscles of the hand are supplied predominantly by which segment?',
      choices: [
        { text: 'C6', why: 'Supination; wrist flexion/extension.' },
        { text: 'C7', why: 'Long flexors/extensors with C8.' },
        { text: 'T1', why: 'Correct.' },
        { text: 'C5', why: 'Proximal shoulder movements.' },
        { text: 'T2', why: 'Mostly sensory (axilla).' },
      ],
      answer: 2,
      explanation: 'Hand intrinsics = **T1**. That is why Klumpke (C8–T1) and Pancoast tumors cause intrinsic wasting.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Forearm supination is supplied mainly by which segment?',
      choices: [
        { text: 'C6', why: 'Correct.' },
        { text: 'C7, 8', why: 'Pronation.' },
        { text: 'C5 only', why: 'Shoulder.' },
        { text: 'T1', why: 'Intrinsics.' },
        { text: 'C8 only', why: 'Not supination.' },
      ],
      answer: 0,
      explanation: 'Forearm: **supinate C6**, **pronate C7–8**.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'The cephalic vein ends by:',
      choices: [
        { text: 'Joining the basilic vein in the axilla', why: 'The basilic forms the axillary vein with the venae comitantes.' },
        { text: 'Piercing the clavipectoral fascia to join the terminal axillary vein', why: 'Correct.' },
        { text: 'Draining into the internal jugular vein', why: 'No.' },
        { text: 'Piercing the brachial fascia at mid-arm', why: 'That is the basilic vein.' },
        { text: 'Becoming the brachial vein', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Cephalic: lateral forearm/arm → **deltopectoral groove** → **pierces the clavipectoral fascia** → **axillary vein**.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Where does the basilic vein pierce the deep (brachial) fascia?',
      choices: [
        { text: 'At the wrist', why: 'Too distal.' },
        { text: 'In the cubital fossa', why: 'It is still superficial there.' },
        { text: 'Near the junction of the middle and lower thirds of the arm', why: 'Correct.' },
        { text: 'In the deltopectoral groove', why: 'Cephalic vein.' },
        { text: 'At the lateral border of the 1st rib', why: 'Where the axillary vein becomes the subclavian.' },
      ],
      answer: 2,
      explanation: 'Basilic: medial forearm → **pierces the deep fascia near the middle/lower-third junction of the arm** → runs with the brachial artery → joins the venae comitantes → **axillary vein**.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Venae comitantes wrapped around an artery function as:',
      choices: [
        { text: 'A countercurrent heat exchanger', why: 'Correct. Warm arterial blood warms cooler venous return.' },
        { text: 'The main superficial drainage of the limb', why: 'They are deep veins.' },
        { text: 'Lymphatic channels', why: 'No.' },
        { text: 'End arteries', why: 'They are veins.' },
        { text: 'Valveless shunts', why: 'They have valves.' },
      ],
      answer: 0,
      explanation: 'Deep paired **venae comitantes** surround the artery in a network → **countercurrent heat exchange**.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'An end (terminal) artery is one that:',
      choices: [
        { text: 'Ends in a capillary bed', why: 'All arteries do eventually.' },
        { text: 'Does not anastomose with adjacent arteries, so occlusion causes infarction', why: 'Correct.' },
        { text: 'Has extensive collaterals', why: 'Opposite.' },
        { text: 'Is always large', why: 'Size isn\'t the definition.' },
        { text: 'Occurs only in the limbs', why: 'No.' },
      ],
      answer: 1,
      explanation: '**End arteries** don\'t anastomose with neighbors. Occlusion → **acute ischemia/infarction** and loss of function.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which is an example of an internervous plane used surgically?',
      choices: [
        { text: 'The plane between FDS and FDP', why: 'A neurovascular plane.' },
        { text: 'The deltopectoral groove between deltoid and pectoralis major', why: 'Correct. Deltoid (axillary n.) vs pectoralis major (pectoral nn.).' },
        { text: 'The interosseous membrane', why: 'Separates compartments.' },
        { text: 'The carpal tunnel', why: 'A fibro-osseous tunnel.' },
        { text: 'Between biceps and brachialis (both musculocutaneous)', why: 'Same nerve, so not internervous.' },
      ],
      answer: 1,
      explanation: '**Internervous plane** = between muscles supplied by **different nerves**, so incising there denervates neither. The **deltopectoral groove** is the classic example.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'On a radiograph, how is a normal epiphyseal growth plate distinguished from a fracture?',
      choices: [
        { text: 'The growth plate has sharp, uneven edges', why: 'That describes a fracture.' },
        { text: 'The growth plate has smoothly curved diaphyseal and epiphyseal edges; a fracture leaves sharp, uneven edges', why: 'Correct.' },
        { text: 'Growth plates are only visible in adults', why: 'They close in adulthood.' },
        { text: 'Fractures are always smooth', why: 'No.' },
        { text: 'There is no way to distinguish them', why: 'Edge character distinguishes them.' },
      ],
      answer: 1,
      explanation: 'Lecture: at the plate the edges are **smoothly curved**; **fractures always leave a sharp, often uneven edge**.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 19-year-old motorcyclist has a crushed right forearm without a fracture. Six hours later he has severe forearm pain not relieved by IV morphine, worse when the nurse passively extends his fingers. BP 128/76 mm Hg, pulse 112/min. The forearm is tense; the radial pulse is still palpable, and capillary refill is 3 seconds. What explains why a palpable pulse doesn\'t exclude the diagnosis?',
      choices: [
        { text: 'Compartment pressure exceeds capillary perfusion pressure long before it exceeds arterial pressure', why: 'Correct.' },
        { text: 'The radial artery doesn\'t pass through any forearm compartment', why: 'It runs in the anterior compartment.' },
        { text: 'Compartment syndrome only occurs with fractures', why: 'The lecture lists crush without fracture.' },
        { text: 'A pulse means the deep fascia has torn and decompressed', why: 'No.' },
        { text: 'Pain on passive stretch is a late sign', why: 'It is an early sign.' },
      ],
      answer: 0,
      explanation:
        'Lecture: compartment syndrome follows **bleeding or crush swelling** inside unyielding fascia. Rising pressure first cuts off **capillary (tissue) perfusion**. Large arteries keep pulsing until very late, so **pulselessness is a late sign**. Pain out of proportion and on passive stretch → urgent **fasciotomy**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A 66-year-old man with a history of smoking has slowly progressive occlusion of his left subclavian artery over years and only mild arm fatigue. BP is 152/90 mm Hg in the right arm and 118/76 mm Hg in the left. A 40-year-old trauma patient whose brachial artery is suddenly ligated at the elbow develops a pale, cold hand. Which principle explains the difference?',
      choices: [
        { text: 'Older patients have more end arteries', why: 'No.' },
        { text: 'Potential collateral pathways need time to enlarge; gradual occlusion lets them develop, but sudden ligation doesn\'t', why: 'Correct.' },
        { text: 'The subclavian artery is an end artery', why: 'It has many anastomoses.' },
        { text: 'Venae comitantes take over arterial flow', why: 'Veins don\'t replace arterial supply.' },
        { text: 'Collaterals open instantly in young patients', why: 'They don\'t.' },
      ],
      answer: 1,
      explanation:
        'Lecture: potential collaterals **require time to open adequately** and are **insufficient for sudden occlusion or ligation**. **Gradual occlusion (chronic ischemia)** activates them.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 45-year-old man has numbness over the right thumb, the lateral forearm, and the dorsal lateral hand. Vitals are normal. The area crosses the territories of the lateral antebrachial cutaneous nerve, the superficial radial nerve, and the median digital nerves. Where is the lesion most likely?',
      choices: [
        { text: 'Superficial radial nerve', why: 'Wouldn\'t cover the lateral forearm or median digital skin.' },
        { text: 'Median nerve at the wrist', why: 'Spares the forearm and dorsal hand.' },
        { text: 'C6 spinal nerve or root', why: 'Correct. A single dermatome spanning several named nerves.' },
        { text: 'Musculocutaneous nerve', why: 'Forearm only.' },
        { text: 'Lateral cord', why: 'Would also cause motor findings; the superficial radial nerve is posterior cord.' },
      ],
      answer: 2,
      explanation:
        'Lecture: sensory loss along a dermatome **covered by two or more different peripheral nerves** → lesion at the **spinal segment**. Thumb + lateral forearm = **C6**.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 52-year-old woman has neck pain radiating down the back of the right arm to the middle finger. Vitals are normal. She has weak elbow extension, weak wrist flexion and weak finger extension, and the triceps reflex is reduced. Which segment is most likely affected?',
      choices: [
        { text: 'C5', why: 'Shoulder abduction and elbow flexion.' },
        { text: 'C6', why: 'Elbow flexion, supination, wrist extension; thumb.' },
        { text: 'C7', why: 'Correct. Elbow extension, wrist flexion, finger extension; middle finger.' },
        { text: 'C8', why: 'Finger flexion and little finger.' },
        { text: 'T1', why: 'Intrinsics.' },
      ],
      answer: 2,
      explanation:
        'Myotome table: elbow extension C7–8, wrist flexion C6–7, long finger extensors C7–8. The overlap is **C7**. Middle finger dermatome and the triceps reflex fit **C7 radiculopathy**, the most common cervical radiculopathy.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A 61-year-old man with a 45-pack-year smoking history has 3 months of right shoulder and medial arm pain and weakness of the small hand muscles. BP 138/84 mm Hg, weight down 6 kg. There is wasting of the first dorsal interosseous and hypothenar muscles, a small right pupil and right ptosis. Chest imaging shows a right lung apex mass. Which segment explains the hand wasting?',
      choices: [
        { text: 'C5', why: 'Shoulder.' },
        { text: 'C6', why: 'Supination, thumb.' },
        { text: 'C7', why: 'Elbow extension, middle finger.' },
        { text: 'T1', why: 'Correct. Intrinsic hand muscles; T1 also carries the head\'s sympathetic outflow (Horner).' },
        { text: 'T4', why: 'Not upper limb.' },
      ],
      answer: 3,
      explanation:
        '**Hand intrinsics = T1** (lecture). An apical (**Pancoast**) tumor invades the **lower trunk/T1** and the **sympathetic chain/stellate ganglion** → intrinsic wasting + **Horner syndrome** + medial arm pain.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 9-year-old boy has an infected scratch on the tip of his left little finger. Temperature 38.0 °C, pulse 110/min. Red streaks run up the medial forearm, and a tender, enlarged node is felt just above the medial epicondyle. Which nodes are these, and where will lymph go next?',
      choices: [
        { text: 'Infraclavicular nodes; then apical axillary', why: 'Lateral-side (cephalic) drainage.' },
        { text: 'Cubital nodes; then lateral axillary nodes', why: 'Correct.' },
        { text: 'Pectoral nodes; then central axillary', why: 'Breast/trunk drainage.' },
        { text: 'Deep cervical nodes', why: 'Not direct upper-limb drainage.' },
        { text: 'Popliteal nodes', why: 'Lower limb.' },
      ],
      answer: 1,
      explanation:
        'Lecture: superficial lymphatics from the **medial side (including the medial digits)** follow the basilic vein. Some enter the **cubital nodes proximal to the medial epicondyle**, whose efferents go to the **lateral axillary nodes**.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 13-year-old baseball pitcher has 4 weeks of proximal arm pain when throwing. Vitals are normal. A radiograph of the throwing-side proximal humerus shows a radiolucent line across the neck region with **smooth, curved** margins that is **wider** than on the opposite side; there is no sharp cortical break. What is the best interpretation?',
      choices: [
        { text: 'Acute surgical-neck fracture', why: 'A fracture would show a sharp, uneven edge.' },
        { text: 'Widened growth plate from a physeal stress injury', why: 'Correct. Smooth edges = physis; widening compared with the other side = injury.' },
        { text: 'Normal adult humerus', why: 'A 13-year-old\'s plate is open, and it is wider than the other side.' },
        { text: 'Osteosarcoma', why: 'Would show aggressive bone destruction and periosteal reaction.' },
        { text: 'Anterior dislocation', why: 'The head would be out of the glenoid.' },
      ],
      answer: 1,
      explanation:
        'Lecture: at the **growth plate the edges are smoothly curved**, while a fracture leaves **sharp, uneven** edges. A displaced or widened plate can lead to angulation. Comparing with the other side shows widening = "Little League shoulder".',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 58-year-old carpet layer has a large, soft swelling over his kneecap that is barely painful, while his coworker has sharp pain at the front of the shoulder only when lifting the arm against resistance, with no visible swelling. Vitals are normal in both. Which pairing is correct?',
      choices: [
        { text: 'Both have subcutaneous bursitis', why: 'The second has pain with movement and no swelling.' },
        { text: 'First: subcutaneous bursitis (swelling); second: subtendinous bursitis/tenosynovitis (pain during muscle movement)', why: 'Correct.' },
        { text: 'First: tenosynovitis; second: subcutaneous bursitis', why: 'Reversed.' },
        { text: 'Both have compartment syndrome', why: 'No.' },
        { text: 'Both are synovial joint effusions', why: 'Not the described pattern.' },
      ],
      answer: 1,
      explanation:
        'Lecture: **subcutaneous/subfascial bursitis** → painless or painful **swelling**; **subtendinous bursitis and tenosynovitis** → **pain during muscle movement**.',
      omm: false,
    },
    {
      id: 'c9',
      stem:
        'An orthopedic surgeon approaches a proximal humerus fracture through the groove between deltoid and pectoralis major in a 72-year-old woman. BP 144/86 mm Hg. A medical student asks why this route is preferred. What is the best answer, and which superficial structure must be protected?',
      choices: [
        { text: 'It\'s a neurovascular plane; protect the axillary artery', why: 'It is an internervous plane, and the axillary artery is deeper and medial.' },
        { text: 'It\'s an internervous plane (axillary n. vs pectoral nn.), so neither muscle is denervated; protect the cephalic vein in the groove', why: 'Correct.' },
        { text: 'Both muscles share one nerve, so cutting between them is harmless', why: 'They have different nerves.' },
        { text: 'There\'s no deep fascia there', why: 'There is.' },
        { text: 'It avoids the basilic vein', why: 'The basilic is medial.' },
      ],
      answer: 1,
      explanation:
        'Lecture: an **internervous plane** lies between muscles supplied by different nerves. The **deltopectoral groove** is the classic one (deltoid: axillary n.; pectoralis major: medial and lateral pectoral nn.). The **cephalic vein** runs in the groove before piercing the clavipectoral fascia.',
      omm: false,
    },
  ],
}
