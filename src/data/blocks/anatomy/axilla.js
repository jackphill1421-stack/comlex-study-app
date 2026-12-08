// Source: ANATOMY/UE 05_Axilla (with voiceover).pptx — Kamal Abouzaid, MD, PhD (18 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const axArterySvg = `
<svg viewBox="0 0 820 350" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Axillary artery parts and branches">
<style>
.ax-t{fill:var(--ink);font-size:13px}
.ax-b{fill:var(--ink);font-size:13px;font-weight:700}
.ax-s{fill:var(--muted);font-size:11px}
.ax-a{stroke:var(--c1);stroke-width:10;fill:none;stroke-linecap:round}
.ax-br{stroke:var(--c1);stroke-width:4;fill:none;stroke-linecap:round}
.ax-d{stroke:var(--line);stroke-width:2;stroke-dasharray:6 5}
</style>
<rect x="250" y="70" width="170" height="160" rx="10" fill="var(--fill5)" stroke="var(--c5)" stroke-width="2"/>
<text class="ax-b" x="258" y="222" fill="var(--c5)">Pectoralis minor</text>

<line class="ax-d" x1="90" y1="40" x2="90" y2="260"/>
<line class="ax-d" x1="720" y1="40" x2="720" y2="260"/>
<text class="ax-s" x="10" y="34">Lateral border of 1st rib</text>
<text class="ax-s" x="810" y="34" text-anchor="end">Inferior border of teres major</text>
<text class="ax-s" x="8" y="140">Subclavian a.</text>
<text class="ax-s" x="728" y="140">Brachial a.</text>

<path class="ax-a" d="M90 150 L720 150"/>

<!-- part 1 -->
<path class="ax-br" d="M165 150 L150 95"/>
<text class="ax-t" x="100" y="86">Superior thoracic</text>
<text class="ax-b" x="170" y="190" text-anchor="middle">1st part</text>
<text class="ax-s" x="170" y="206" text-anchor="middle">1 branch</text>

<!-- part 2 -->
<path class="ax-br" d="M300 150 L300 120 L270 50"/>
<text class="ax-t" x="200" y="44">Thoracoacromial</text>
<text class="ax-s" x="200" y="58">pierces clavipectoral fascia</text>
<path class="ax-br" d="M385 150 L385 250 L360 290"/>
<text class="ax-t" x="352" y="308" text-anchor="end">Lateral thoracic</text>
<text class="ax-s" x="352" y="322" text-anchor="end">lower border pec minor; big in females</text>
<text class="ax-b" x="335" y="190" text-anchor="middle">2nd part</text>
<text class="ax-s" x="335" y="206" text-anchor="middle">2 branches</text>

<!-- part 3 -->
<path class="ax-br" d="M470 150 L470 230"/>
<path class="ax-br" d="M470 230 L455 285"/><path class="ax-br" d="M470 230 L520 290"/>
<text class="ax-t" x="478" y="222">Subscapular (largest)</text>
<text class="ax-s" x="455" y="302" text-anchor="middle">Circumflex scapular</text>
<text class="ax-s" x="455" y="316" text-anchor="middle">(triangular space)</text>
<text class="ax-s" x="526" y="334">Thoracodorsal</text>
<path class="ax-br" d="M560 150 L585 80"/>
<text class="ax-t" x="520" y="70">Anterior circumflex humeral</text>
<path class="ax-br" d="M640 150 L670 240"/>
<text class="ax-t" x="600" y="262">Posterior circumflex</text>
<text class="ax-t" x="600" y="278">humeral</text>
<text class="ax-s" x="600" y="294">+ axillary n., quadrangular space</text>
<text class="ax-b" x="590" y="190" text-anchor="middle">3rd part</text>
<text class="ax-s" x="590" y="206" text-anchor="middle">3 branches</text>
</svg>`

export default {
  summary: [
    'The axilla is a **four-sided pyramid** between arm and chest wall. **Apex (cervicoaxillary canal)** = posterior surface of the **clavicle**, lateral border of the **1st rib**, superior border of the **scapula**; it opens to the root of the neck. **Walls:** anterior = pec major + pec minor/clavipectoral fascia; posterior = subscapularis, teres major, latissimus dorsi; medial = upper 4 ribs + intercostals + serratus anterior; lateral = intertubercular groove.',
    '**Axillary artery:** lateral border of the **1st rib → inferior border of teres major** (then brachial artery). **Pectoralis minor** splits it into 3 parts with **1, 2 and 3 branches**: superior thoracic | thoracoacromial, lateral thoracic | subscapular, anterior and posterior circumflex humeral ("**S**crew **T**he **L**awyer, **S**ave **A** **P**atient").',
    'The **subscapular artery** is the largest branch. Its **circumflex scapular** branch (triangular space) joins the **scapular anastomosis**, the route that keeps the limb perfused if the axillary artery is tied off between the 1st rib and the subscapular origin. The **posterior circumflex humeral** artery travels with the **axillary nerve** through the quadrangular space.',
    '**Axillary vein** = continuation of the **basilic vein**, lies **medial** to the artery, becomes the subclavian vein at the outer border of the 1st rib; receives the **cephalic vein**. The **thoracoepigastric vein** links lateral thoracic (→ SVC) to superficial epigastric (→ IVC), a collateral when either cava is blocked.',
    '**Lymph nodes (5 groups):** pectoral/anterior (**most of the breast**), subscapular/posterior, humeral/lateral (**most of the upper limb**), central, **apical (receives all groups)**. Superficial lymph from the **thumb and lateral arm/forearm** follows the **cephalic vein** to the **infraclavicular nodes**.',
  ],

  sections: [
    {
      id: 'boundaries',
      title: 'Shape, apex and walls',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          text:
            'The axilla is basically a **protected tunnel** for everything going from the neck to the limb. Because its apex points **up and medially toward the root of the neck**, the plexus, vessels and lymphatics run continuously from the neck into the arm. Infection, tumor or anesthetic can follow the same path in either direction.',
        },
        {
          type: 'list',
          title: 'Course of the neurovascular structures',
          items: [
            'Inferolaterally through the **cervicoaxillary canal** from (or to) the neck',
            'Then **deep to the clavipectoral fascia and pectoral muscles**',
            'Then inferolaterally into the limb',
          ],
        },
        {
          type: 'table',
          head: ['Part', 'Formed by', 'Notes'],
          rows: [
            ['**Apex** (inlet, cervicoaxillary canal)', 'Posterior surface of the **clavicle**, lateral border of the **1st rib**, superior border of the **scapula**', 'Axillary artery, vein, lymphatics and nerves pass through'],
            ['**Base / floor** (axillary fossa)', 'Skin, subcutaneous tissue, **axillary fascia** from arm to thoracic wall', 'Concave downward; the **suspensory ligament** attaches to the fascial floor from above'],
            ['**Anterior wall**', 'Two layers: **pectoralis major**, and **pectoralis minor + clavipectoral fascia**', '**Anterior axillary fold** = lowest part (pectoralis major)'],
            ['**Posterior wall**', '**Subscapularis** above; **teres major** and **latissimus dorsi** below', '**Posterior axillary fold** = teres major + latissimus dorsi'],
            ['**Medial wall**', '**Upper 4 ribs** and intercostal muscles, upper digitations of **serratus anterior**', 'Long thoracic and intercostobrachial nerves lie here'],
            ['**Lateral wall**', '**Intertubercular groove** (bony)', 'Very narrow because the anterior and posterior walls converge on it'],
          ],
        },
        {
          type: 'slide',
          n: 4,
          caption: 'The axilla as a pyramid: apex at the cervicoaxillary canal, base, and walls.',
          identify: ['Apex bounded by clavicle, 1st rib and scapula', 'Anterior, posterior, medial and lateral walls', 'Clavipectoral fascia around pectoralis minor and subclavius'],
        },
        {
          type: 'slide',
          n: 9,
          caption: 'Transverse section through the axilla (inferior view) and medial view of the lateral wall.',
          identify: ['Pectoralis major and minor (anterior wall)', 'Subscapularis, teres major, latissimus dorsi (posterior wall)', 'Serratus anterior and ribs (medial wall)', 'Intertubercular groove (lateral wall)'],
        },
      ],
    },

    {
      id: 'contents',
      title: 'Contents of the axilla',
      nodes: [
        {
          type: 'list',
          items: [
            '**Axillary artery** and its branches',
            '**Axillary vein** and its tributaries',
            '**Infraclavicular part of the brachial plexus** (cords and branches)',
            '**Axillary lymph nodes**',
            'The **intercostobrachial** and **long thoracic** nerves: they relate to the **medial wall** and are not true contents',
            'Axillary fat and areolar tissue that everything is embedded in',
            'Muscles passing through: **biceps brachii** and **coracobrachialis**',
            '**Axillary tail of the breast** (may pierce the axillary fascia and enter the axilla)',
          ],
        },
        {
          type: 'p',
          text:
            'The **axillary artery and the cords of the brachial plexus** are enclosed in the **axillary sheath**, projected down from the **prevertebral fascia** of the neck (see *Brachial Plexus*).',
        },
        {
          type: 'slide',
          n: 10,
          caption: 'Cross-section of the axilla showing the axillary sheath around the artery and cords, the axillary vein outside it, and the lymph nodes in the fat.',
          identify: ['Axillary sheath with artery and lateral/medial/posterior cords', 'Axillary vein medial to the artery', 'Axillary lymph nodes (green)', 'Long thoracic nerve on serratus anterior'],
        },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            '**Axillary dissection** puts the **long thoracic nerve** (medial wall → winged scapula), **thoracodorsal nerve** (posterior wall → weak latissimus) and **intercostobrachial nerve** (numb axilla/upper medial arm) at risk.',
            'The **intercostobrachial nerve** is the **lateral cutaneous branch of T2**, not a plexus branch. It is the nerve most often cut in axillary surgery.',
          ],
        },
      ],
    },

    {
      id: 'artery',
      title: 'Axillary artery: parts and branches',
      nodes: [
        {
          type: 'p',
          text:
            'Begins at the **lateral border of the 1st rib** as the continuation of the subclavian artery; ends at the **inferior border of teres major**, where it becomes the **brachial artery**. **Pectoralis minor** crosses it and divides it into **three parts**: proximal to, deep to, and distal to the muscle.',
        },
        { type: 'svg', title: 'Three parts, six branches', svg: axArterySvg, caption: 'Part number = number of branches (1, 2, 3).' },
        {
          type: 'callout',
          variant: 'mnemonic',
          text: '"**S**crew **T**he **L**awyer, **S**ave **A** **P**atient" = **S**uperior thoracic · **T**horacoacromial, **L**ateral thoracic · **S**ubscapular, **A**nterior circumflex humeral, **P**osterior circumflex humeral.',
        },
        {
          type: 'table',
          head: ['Part', 'Branch', 'Course / supply (lecture)'],
          rows: [
            ['1st (1 branch)', '**Superior thoracic**', 'Very small; runs between pectoralis major and minor and supplies them'],
            ['2nd (2 branches)', '**Thoracoacromial**', 'Emerges at the **upper border of pec minor**, **pierces the clavipectoral fascia**, divides into **pectoral, clavicular, acromial and deltoid** branches'],
            ['', '**Lateral thoracic**', 'Runs along the **lower border of pec minor**. **Large in females; supplies the lateral breast**'],
            ['3rd (3 branches)', '**Subscapular**', '**Largest branch**; runs along the lower border of subscapularis to the inferior angle of the scapula. Gives the **circumflex scapular** (through the **triangular space** to the infraspinous and subscapular fossae, joining the scapular anastomosis) and continues as the **thoracodorsal**'],
            ['', '**Anterior circumflex humeral**', 'Passes in front of the intertubercular sulcus; joins the posterior circumflex to form an **arterial circle around the surgical neck**'],
            ['', '**Posterior circumflex humeral**', '**Much larger** than the anterior; runs with the **axillary nerve** through the **quadrangular space**'],
          ],
        },
        {
          type: 'slide',
          n: 12,
          caption: 'Branches of the 1st and 2nd parts.',
          identify: ['Superior thoracic artery', 'Thoracoacromial trunk and its four branches', 'Lateral thoracic artery along the lower border of pec minor'],
        },
        {
          type: 'slide',
          n: 13,
          caption: 'Branches of the 3rd part and the anastomosis around the scapula.',
          identify: ['Subscapular → circumflex scapular + thoracodorsal', 'Anterior and posterior circumflex humeral arteries around the surgical neck', 'Suprascapular and dorsal scapular arteries joining the scapular anastomosis'],
        },
        { type: 'heading', text: 'If the axillary artery has to be ligated' },
        {
          type: 'callout',
          variant: 'mechanism',
          beyondLecture: true,
          text:
            'The **scapular anastomosis** links the **subclavian** system (suprascapular and dorsal scapular arteries, via the thyrocervical trunk and subclavian) with the **subscapular** artery (via the circumflex scapular). If the axillary artery is tied off **between the 1st rib and the origin of the subscapular artery** (1st or 2nd part), blood runs subclavian → suprascapular/dorsal scapular → circumflex scapular → subscapular, **backwards into the 3rd part**, and on to the limb. Ligation **distal to the subscapular** cuts off this bypass, so limb perfusion is at risk.',
        },
        {
          type: 'table',
          title: 'Spaces of the posterior axilla',
          beyondLecture: true,
          head: ['Space', 'Boundaries', 'Contents'],
          rows: [
            ['**Quadrangular space**', 'Teres minor (above), teres major (below), long head of triceps (medial), surgical neck of humerus (lateral)', '**Axillary nerve + posterior circumflex humeral artery**'],
            ['**Triangular space**', 'Teres minor, teres major, long head of triceps (lateral)', '**Circumflex scapular artery**'],
            ['**Triangular interval**', 'Teres major (above), long head of triceps (medial), humerus/lateral head of triceps (lateral)', '**Radial nerve + profunda brachii artery**'],
          ],
        },
      ],
    },

    {
      id: 'artery-clinical',
      title: 'Axillary artery: clinical correlations',
      nodes: [
        {
          type: 'list',
          items: [
            'Its pulse is felt in the **inferior part of the lateral wall** of the axilla. **Compressing it against the humerus** here can control bleeding from more distal arteries.',
            '**Anterior dislocation of the humerus** can compress the **axillary artery** and the **cords and branches** of the brachial plexus.',
            {
              text: '**Axillary artery aneurysm:**',
              sub: [
                'May compress the brachial plexus → **neurological symptoms**',
                'Often from **penetrating trauma**',
                'Also from **forceful closed reduction of a chronic anterior shoulder dislocation** or **improper use of crutches**',
              ],
            },
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            '**Crutch palsy:** leaning on the axillary pad compresses the plexus in the axilla. The **radial nerve** is the classic victim → **wrist drop plus triceps weakness** (the lesion is proximal to the triceps branches). The fix is weight-bearing through the hands with the pad 2–3 finger-breadths below the axilla.',
            '**Anterior shoulder dislocation** most often injures the **axillary nerve** (flat deltoid, numb "regimental badge" patch, weak abduction).',
          ],
        },
        {
          type: 'slide',
          n: 14,
          caption: 'Angiogram of an axillary artery aneurysm.',
          identify: ['Saccular dilation of the axillary artery', 'Its position next to the plexus cords'],
        },
      ],
    },

    {
      id: 'vein',
      title: 'Axillary vein and the thoracoepigastric collateral',
      nodes: [
        {
          type: 'table',
          head: ['Feature', 'Axillary vein (lecture)'],
          rows: [
            ['Begins as', 'Continuation of the **basilic vein**'],
            ['Receives', '**Venae comitantes of the brachial artery**, veins matching the axillary artery\'s branches, and the **cephalic vein**'],
            ['Position', '**Medial** to the axillary artery'],
            ['Ends', 'Becomes the **subclavian vein at the outer border of the 1st rib**'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          text:
            'The **lateral thoracic vein** (upper limb → **SVC**) joins the **superficial epigastric vein** (lower limb → **IVC**) through the **thoracoepigastric vein**. If either vena cava is blocked, blood reroutes through this superficial channel, and the veins on the chest and abdominal wall become visibly dilated.',
        },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          text:
            '**SVC obstruction** (classically from a **right upper lobe lung cancer** or lymphoma): facial/arm swelling, distended neck veins, dilated chest-wall veins with flow **downward** toward the IVC. **IVC obstruction** gives dilated abdominal-wall veins with flow **upward**. Portal hypertension gives caput medusae radiating from the umbilicus instead.',
        },
        {
          type: 'slide',
          n: 17,
          caption: 'CT of an upper-lobe mass obstructing the SVC and azygos, with superficial venous collaterals on the anterior trunk wall.',
          identify: ['Tumor obstructing the SVC (red arrow)', 'Lateral thoracic, thoracoepigastric and superficial epigastric veins'],
        },
      ],
    },

    {
      id: 'lymph',
      title: 'Axillary lymph nodes',
      nodes: [
        {
          type: 'table',
          head: ['Group', 'Location', 'Receives lymph from'],
          rows: [
            ['**Pectoral (anterior)**', 'Along the **lateral thoracic vein**, lower border of pec minor', 'Upper half of the trunk **anteriorly** and **the major part of the breast**'],
            ['**Subscapular (posterior)**', 'Along the **subscapular vein**', 'Upper half of the trunk **posteriorly** and the **axillary tail of the breast**'],
            ['**Humeral (lateral)**', '**Medial** aspect of the axillary vein', '**Most of the upper limb**'],
            ['**Central**', 'In the axillary fat', 'The three groups above'],
            ['**Apical**', 'Apex of the axilla', '**All the groups above** (and the infraclavicular nodes)'],
          ],
        },
        {
          type: 'p',
          text:
            'Superficial lymphatics from the **thumb** and the **lateral forearm and arm** follow the **cephalic vein** to the **infraclavicular (deltopectoral) nodes**, which drain to the **apical** nodes, bypassing the humeral group.',
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Lecture vs textbooks',
          text:
            'The lecture assigns the **axillary tail of the breast** to the **subscapular (posterior)** group. Most texts say the pectoral (anterior) nodes are the first stop for nearly all breast lymph, including the tail. For a school exam, use the lecture version. For boards, "breast cancer → pectoral/anterior axillary nodes first" is the safe answer.',
        },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            '~75% of breast lymph goes to the **axillary nodes** (pectoral first). Medial-quadrant tumors can go to **parasternal (internal thoracic)** nodes.',
            'Surgical **levels**: **I** lateral to/below pec minor, **II** behind pec minor, **III** medial to/above pec minor (apical). Spread to level III means worse prognosis.',
            '**Sentinel node biopsy** samples the first draining node; full axillary dissection carries a risk of **arm lymphedema**.',
            'Infection of the **medial fingers/hand** drains first to the **cubital (epitrochlear)** nodes; the **thumb/lateral hand** drains along the cephalic vein to the **infraclavicular** nodes.',
          ],
        },
        {
          type: 'slide',
          n: 18,
          caption: 'Axillary lymph node groups and lymph drainage of the breast.',
          identify: ['Pectoral, subscapular, humeral, central and apical groups', 'Infraclavicular nodes along the cephalic vein', 'Parasternal drainage of the medial breast'],
        },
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
            '**All upper-limb and breast lymph ends at the apical nodes → subclavian lymph trunk → venous angle** at the thoracic inlet. So the osteopathic lymphatic sequence starts by **opening the thoracic inlet** (thoracic inlet MFR, first-rib and clavicle SD), then works distally.',
            '**Pectoral traction** (lifting pec major at the anterior axillary fold during deep breathing) stretches the anterior wall fascia and uses the respiratory pump to move axillary lymph. It is useful for **post-mastectomy lymphedema** and upper-limb congestion.',
            '**Effleurage/petrissage** of the arm should be done **after** proximal drainage has been opened, so fluid has somewhere to go.',
            'Contraindications to lymphatic technique: **untreated malignancy at the treatment site** (relative), **acute DVT**, **necrotizing soft-tissue infection**, or anything that needs surgery.',
          ],
        },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'The apex (cervicoaxillary canal) of the axilla is bounded by which structures?',
      choices: [
        { text: 'Clavicle, 1st rib and superior border of the scapula', why: 'Correct. Posterior surface of the clavicle, lateral border of the 1st rib, superior border of the scapula.' },
        { text: 'Pectoralis major, latissimus dorsi and the humerus', why: 'These form parts of the anterior wall, posterior fold and lateral wall.' },
        { text: 'Clavicle, coracoid process and acromion', why: 'These are shoulder-girdle landmarks, not the apex boundaries.' },
        { text: '1st rib, scalene muscles and sternum', why: 'This describes the superior thoracic aperture region, not the axillary apex.' },
        { text: 'Upper 4 ribs, serratus anterior and intercostals', why: 'These form the medial wall.' },
      ],
      answer: 0,
      explanation: 'Apex = **posterior surface of clavicle + lateral border of 1st rib + superior border of scapula**. Everything passes through it between the neck and the axilla.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'The posterior axillary fold is formed by which muscles?',
      choices: [
        { text: 'Pectoralis major', why: 'Forms the anterior axillary fold.' },
        { text: 'Subscapularis alone', why: 'Forms the upper part of the posterior wall, not the fold.' },
        { text: 'Teres major and latissimus dorsi', why: 'Correct.' },
        { text: 'Serratus anterior', why: 'Part of the medial wall.' },
        { text: 'Coracobrachialis and short head of biceps', why: 'These pass through the axilla.' },
      ],
      answer: 2,
      explanation: '**Posterior wall** = subscapularis above, teres major and latissimus dorsi below. The **posterior axillary fold** = teres major + latissimus dorsi. The anterior fold = pectoralis major.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'The lateral wall of the axilla is formed by which structure?',
      choices: [
        { text: 'Intertubercular groove of the humerus', why: 'Correct. Narrow because the anterior and posterior walls converge on it.' },
        { text: 'Lateral border of the scapula', why: 'Part of the posterior region, not the lateral wall.' },
        { text: 'Coracoid process', why: 'Attachment for pec minor, coracobrachialis and short head of biceps.' },
        { text: 'Deltoid muscle', why: 'Lies outside the axilla.' },
        { text: 'Clavipectoral fascia', why: 'Part of the anterior wall.' },
      ],
      answer: 0,
      explanation: 'The lateral wall is the **bony intertubercular groove**; it is very narrow.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Where does the axillary artery begin and end?',
      choices: [
        { text: 'Begins at the sternoclavicular joint; ends at the lateral border of pec minor', why: 'Both landmarks are wrong.' },
        { text: 'Begins at the lateral border of the 1st rib; ends at the inferior border of teres major', why: 'Correct.' },
        { text: 'Begins at the medial border of anterior scalene; ends at the surgical neck', why: 'The first landmark defines a part of the subclavian artery.' },
        { text: 'Begins at the inferior border of the clavicle; ends at the cubital fossa', why: 'The artery ending in the cubital fossa is the brachial.' },
        { text: 'Begins at the lateral border of the 1st rib; ends at the inferior border of pec minor', why: 'Pec minor divides the artery into parts; it doesn\'t end it.' },
      ],
      answer: 1,
      explanation: 'Subclavian → **axillary at the lateral border of the 1st rib** → **brachial at the inferior border of teres major**.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which branch arises from the second part of the axillary artery?',
      choices: [
        { text: 'Superior thoracic artery', why: '1st part.' },
        { text: 'Lateral thoracic artery', why: 'Correct (the other 2nd-part branch is the thoracoacromial).' },
        { text: 'Subscapular artery', why: '3rd part.' },
        { text: 'Posterior circumflex humeral artery', why: '3rd part.' },
        { text: 'Anterior circumflex humeral artery', why: '3rd part.' },
      ],
      answer: 1,
      explanation: '1st part: superior thoracic. **2nd part: thoracoacromial, lateral thoracic.** 3rd part: subscapular, anterior and posterior circumflex humeral.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which is the largest branch of the axillary artery?',
      choices: [
        { text: 'Thoracoacromial', why: 'A short trunk with four branches, but not the largest.' },
        { text: 'Posterior circumflex humeral', why: 'Larger than the anterior circumflex, but not the largest overall.' },
        { text: 'Subscapular', why: 'Correct.' },
        { text: 'Lateral thoracic', why: 'Large in females, but not the largest.' },
        { text: 'Superior thoracic', why: 'The smallest.' },
      ],
      answer: 2,
      explanation: 'The **subscapular artery** is the largest. It gives the **circumflex scapular** (triangular space) and continues as the **thoracodorsal**.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which artery accompanies the axillary nerve through the quadrangular space?',
      choices: [
        { text: 'Circumflex scapular artery', why: 'Goes through the triangular space.' },
        { text: 'Profunda brachii artery', why: 'Goes through the triangular interval with the radial nerve.' },
        { text: 'Posterior circumflex humeral artery', why: 'Correct.' },
        { text: 'Anterior circumflex humeral artery', why: 'Passes anterior to the intertubercular sulcus.' },
        { text: 'Thoracodorsal artery', why: 'Runs with the thoracodorsal nerve to latissimus dorsi.' },
      ],
      answer: 2,
      explanation: 'The **posterior circumflex humeral artery** runs with the **axillary nerve** through the **quadrangular space** and anastomoses with the anterior circumflex around the surgical neck.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'The thoracoacromial artery pierces which fascia before dividing into its four branches?',
      choices: [
        { text: 'Axillary fascia', why: 'Forms the floor of the axilla.' },
        { text: 'Clavipectoral fascia', why: 'Correct. It then divides into pectoral, clavicular, acromial and deltoid branches.' },
        { text: 'Prevertebral fascia', why: 'Forms the axillary sheath.' },
        { text: 'Deep fascia of the arm', why: 'The thoracoacromial artery doesn\'t enter the arm.' },
        { text: 'Pretracheal fascia', why: 'A neck fascial layer.' },
      ],
      answer: 1,
      explanation: 'The thoracoacromial emerges at the **upper border of pec minor**, **pierces the clavipectoral fascia**, and divides into **pectoral, clavicular, acromial and deltoid** branches.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'The axillary vein is the continuation of which vein?',
      choices: [
        { text: 'Cephalic vein', why: 'A tributary of the axillary vein, not its origin.' },
        { text: 'Basilic vein', why: 'Correct.' },
        { text: 'Median cubital vein', why: 'Connects the cephalic and basilic veins at the elbow.' },
        { text: 'Subclavian vein', why: 'The axillary vein becomes the subclavian at the outer border of the 1st rib.' },
        { text: 'Lateral thoracic vein', why: 'A tributary.' },
      ],
      answer: 1,
      explanation: 'Axillary vein = **continuation of the basilic vein**; lies **medial** to the artery; receives the **cephalic** vein; becomes the **subclavian** at the outer border of the 1st rib.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Which group of axillary lymph nodes receives lymph from all the other axillary groups?',
      choices: [
        { text: 'Pectoral (anterior)', why: 'Drains the anterior upper trunk and most of the breast.' },
        { text: 'Humeral (lateral)', why: 'Drains most of the upper limb.' },
        { text: 'Central', why: 'Receives the pectoral, subscapular and humeral groups, but then drains to the apical group.' },
        { text: 'Apical', why: 'Correct. The final common axillary group.' },
        { text: 'Subscapular (posterior)', why: 'Drains the posterior upper trunk and, per the lecture, the axillary tail.' },
      ],
      answer: 3,
      explanation: 'Pectoral, subscapular, humeral → **central** → **apical**. The **apical** nodes receive from all groups (and the infraclavicular nodes) and drain to the subclavian trunk.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which axillary node group receives most of the lymph from the breast?',
      choices: [
        { text: 'Pectoral (anterior)', why: 'Correct.' },
        { text: 'Humeral (lateral)', why: 'Drains most of the upper limb.' },
        { text: 'Apical', why: 'Receives secondarily from all groups.' },
        { text: 'Infraclavicular', why: 'Drains the thumb and lateral arm via the cephalic vein.' },
        { text: 'Central', why: 'A secondary group.' },
      ],
      answer: 0,
      explanation: 'The **pectoral (anterior)** group, along the lateral thoracic vein at the lower border of pec minor, receives **the major part of the breast**.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Superficial lymphatics from the thumb and lateral forearm travel with the cephalic vein to which nodes?',
      choices: [
        { text: 'Cubital (epitrochlear) nodes', why: 'These receive the medial fingers and medial forearm.' },
        { text: 'Humeral (lateral) axillary nodes', why: 'Receive most upper-limb lymph, but this lateral superficial stream bypasses them.' },
        { text: 'Infraclavicular nodes', why: 'Correct. They then drain to the apical nodes.' },
        { text: 'Pectoral nodes', why: 'Receive breast and anterior trunk lymph.' },
        { text: 'Deep cervical nodes', why: 'Not the first stop for upper-limb lymph.' },
      ],
      answer: 2,
      explanation: 'Thumb and lateral arm/forearm → along the **cephalic vein** → **infraclavicular (deltopectoral) nodes** → **apical** nodes.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 33-year-old man is stabbed in the right axilla. In the OR, the surgeon finds a laceration of the axillary artery deep to pectoralis minor and ligates it at that site while preparing a repair. BP 104/66 mm Hg, pulse 112/min after resuscitation. The right hand stays warm with a weak radial pulse and capillary refill of 3 seconds. Which pathway best explains the continued perfusion of the limb?',
      choices: [
        { text: 'Anterior circumflex humeral → posterior circumflex humeral anastomosis', why: 'Both branch from the 3rd part, distal to the ligature, so they can\'t bring blood around it.' },
        { text: 'Suprascapular/dorsal scapular arteries → circumflex scapular → subscapular → 3rd part of the axillary artery', why: 'Correct. The scapular anastomosis connects the subclavian system to the subscapular artery.' },
        { text: 'Internal thoracic → superior epigastric → inferior epigastric', why: 'This is a trunk collateral (e.g., for aortic coarctation), not a route into the limb.' },
        { text: 'Profunda brachii → radial recurrent arteries', why: 'These are elbow anastomoses distal to the axilla.' },
        { text: 'Thoracoacromial → lateral thoracic', why: 'Both arise from the 2nd part, at the ligated segment.' },
      ],
      answer: 1,
      explanation:
        'Step 1: the ligature is on the **2nd part** (deep to pec minor), **proximal to the subscapular artery**. Step 2: the **scapular anastomosis** lets subclavian blood (suprascapular, dorsal scapular) enter the **circumflex scapular → subscapular** artery and flow **backwards** into the 3rd part, then into the brachial artery. Ligation distal to the subscapular origin would remove this bypass.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A 22-year-old wrestler has an anterior dislocation of the left shoulder, which is reduced in the ED. BP 128/80 mm Hg, pulse 92/min. Afterward he cannot abduct the arm past about 15° and has numbness over the lower lateral deltoid. Radial pulse and hand strength are normal. Which other structure runs with the injured nerve and is also at risk?',
      choices: [
        { text: 'Circumflex scapular artery', why: 'Runs through the triangular space, not with the axillary nerve.' },
        { text: 'Posterior circumflex humeral artery', why: 'Correct. Runs with the axillary nerve through the quadrangular space around the surgical neck.' },
        { text: 'Profunda brachii artery', why: 'Runs with the radial nerve through the triangular interval and spiral groove.' },
        { text: 'Lateral thoracic artery', why: 'Runs on the medial wall along pec minor.' },
        { text: 'Thoracodorsal artery', why: 'Runs with the thoracodorsal nerve to latissimus dorsi.' },
      ],
      answer: 1,
      explanation:
        'Step 1: weak abduction (deltoid) + numb lower lateral deltoid (superior lateral cutaneous nerve of the arm) after anterior dislocation = **axillary nerve injury**. Step 2: the axillary nerve leaves the axilla through the **quadrangular space** with the **posterior circumflex humeral artery**.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 67-year-old man has used axillary crutches for 4 months after a knee fracture and rests his full weight on the pads. Temperature 36.8 °C, BP 146/88 mm Hg, pulse 78/min. He has a pulsatile mass high in the right axilla with a bruit, plus 3 weeks of progressive numbness and weakness of the right hand. The right radial pulse is weaker than the left. What is the most likely diagnosis?',
      choices: [
        { text: 'Thoracic outlet syndrome from a cervical rib', why: 'A cervical rib wouldn\'t cause a pulsatile axillary mass, and the trigger here is crutch pressure.' },
        { text: 'Axillary artery aneurysm compressing the brachial plexus', why: 'Correct. Improper crutch use is a cause the lecture lists, and an aneurysm can compress the plexus.' },
        { text: 'Isolated radial nerve compression in the spiral groove', why: 'This wouldn\'t cause a pulsatile mass or a weaker pulse.' },
        { text: 'Axillary lymphadenopathy from metastatic cancer', why: 'Lymph nodes aren\'t pulsatile and don\'t cause a bruit.' },
        { text: 'Subclavian steal syndrome', why: 'This causes arm claudication and vertebrobasilar symptoms, without an axillary mass.' },
      ],
      answer: 1,
      explanation:
        'Lecture: an **axillary artery aneurysm** may come from **penetrating trauma**, **forceful reduction of a chronic anterior dislocation**, or **improper crutch use**, and can **compress the brachial plexus** → neurological symptoms. Pulsatile mass + bruit + weaker distal pulse = aneurysm. Plain crutch palsy (radial nerve) has no vascular findings.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 58-year-old woman has a 2-cm hard, fixed mass in the upper outer quadrant of the left breast. BP 132/80 mm Hg, pulse 76/min, BMI 29. She has no skin changes. Which lymph nodes are most likely to be involved first?',
      choices: [
        { text: 'Apical axillary nodes', why: 'They receive lymph from all groups, but are not usually the first stop.' },
        { text: 'Pectoral (anterior) axillary nodes', why: 'Correct. They receive the major part of the breast.' },
        { text: 'Humeral (lateral) axillary nodes', why: 'These drain the upper limb.' },
        { text: 'Parasternal (internal thoracic) nodes', why: 'These mainly drain the medial quadrants.' },
        { text: 'Infraclavicular nodes', why: 'These drain the thumb and lateral arm via the cephalic vein.' },
      ],
      answer: 1,
      explanation:
        'The **pectoral (anterior) group**, along the lateral thoracic vein at the lower border of pec minor, receives **the major part of the breast**. From there lymph goes to the central, then apical nodes.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 64-year-old man with a 50-pack-year smoking history has 3 weeks of facial swelling, morning headaches, and swelling of both arms. BP 152/94 mm Hg, pulse 96/min, SpO₂ 94%. Neck veins are distended, and prominent superficial veins run down the lateral chest and upper abdominal wall. CT shows a right upper lobe mass compressing the superior vena cava. Which vein connects the upper-limb venous system to the IVC tributaries and explains the dilated trunk-wall veins?',
      choices: [
        { text: 'Azygos vein', why: 'The azygos is a deep collateral, and the CT shows it is also blocked here.' },
        { text: 'Thoracoepigastric vein', why: 'Correct. It links the lateral thoracic vein (→ SVC) with the superficial epigastric vein (→ IVC).' },
        { text: 'Paraumbilical veins', why: 'These are portosystemic collaterals (caput medusae).' },
        { text: 'Cephalic vein', why: 'Drains the lateral arm into the axillary vein; it doesn\'t cross the trunk wall.' },
        { text: 'Internal jugular vein', why: 'Drains into the obstructed SVC system.' },
      ],
      answer: 1,
      explanation:
        'Lecture: the **thoracoepigastric vein** joins the **lateral thoracic vein** (upper limb → SVC) to the **superficial epigastric vein** (lower limb → IVC), a collateral when either cava is blocked. In SVC obstruction blood flows **down** these chest-wall veins into the IVC system.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 49-year-old woman had a right axillary lymph node dissection 2 weeks ago. Vitals are normal. She has numbness of the skin of the axilla and the upper medial arm. Shoulder and elbow strength are normal, and the scapula doesn\'t wing. Which nerve was most likely injured?',
      choices: [
        { text: 'Long thoracic nerve', why: 'A motor nerve; its injury causes winging, which she doesn\'t have.' },
        { text: 'Intercostobrachial nerve', why: 'Correct. The lateral cutaneous branch of T2 crosses the axilla to the upper medial arm.' },
        { text: 'Thoracodorsal nerve', why: 'Motor to latissimus dorsi; no sensory loss.' },
        { text: 'Medial cutaneous nerve of the forearm', why: 'Supplies the medial forearm, not the axilla.' },
        { text: 'Axillary nerve', why: 'Supplies skin over the lower deltoid laterally.' },
      ],
      answer: 1,
      explanation:
        'The **intercostobrachial nerve** (lateral cutaneous branch of the **2nd intercostal nerve**, not a plexus branch) pierces the medial wall, **crosses the axilla**, and supplies the **axillary skin and upper medial arm**. It runs through the fat that is removed in a node dissection.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 35-year-old carpenter cut the pad of his right thumb 4 days ago. Temperature 38.1 °C, pulse 98/min. Red streaks run up the lateral forearm and arm. Which lymph nodes are most likely to be enlarged and tender first?',
      choices: [
        { text: 'Cubital (epitrochlear) nodes', why: 'These drain the medial fingers and medial forearm.' },
        { text: 'Humeral (lateral) axillary nodes', why: 'These drain most of the limb, but the lateral superficial stream from the thumb bypasses them.' },
        { text: 'Infraclavicular (deltopectoral) nodes', why: 'Correct. Thumb and lateral arm lymph follows the cephalic vein here.' },
        { text: 'Subscapular axillary nodes', why: 'These drain the posterior upper trunk.' },
        { text: 'Pectoral axillary nodes', why: 'These drain the breast and anterior trunk.' },
      ],
      answer: 2,
      explanation:
        'Lecture: superficial lymphatics from the **thumb and lateral forearm/arm follow the cephalic vein** to the **infraclavicular nodes**, which drain to the **apical** nodes. Red streaks along that line = **lymphangitis** following the lymph channels.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'During a right lumpectomy with sentinel node biopsy in a 46-year-old woman, a surgeon dissects along the inferolateral border of pectoralis minor and encounters a sizable artery running down the lateral chest wall toward the lateral breast. BP 118/72 mm Hg, pulse 70/min. Which artery is it, and from which part of the axillary artery does it arise?',
      choices: [
        { text: 'Superior thoracic artery, 1st part', why: 'A very small branch running between the pectoral muscles.' },
        { text: 'Lateral thoracic artery, 2nd part', why: 'Correct. Runs along the lower border of pec minor; large in females, supplying the lateral breast.' },
        { text: 'Thoracodorsal artery, 3rd part', why: 'Runs on the posterior wall to latissimus dorsi.' },
        { text: 'Thoracoacromial artery, 2nd part', why: 'Emerges at the upper border of pec minor and pierces the clavipectoral fascia.' },
        { text: 'Internal thoracic artery, subclavian', why: 'Runs parasternally and supplies the medial breast.' },
      ],
      answer: 1,
      explanation:
        'The **lateral thoracic artery** (2nd part) runs along the **lower border of pec minor**. Lecture: it is **large in females and supplies the lateral aspect of the breast**. The pectoral lymph nodes lie along its vein.',
      omm: false,
    },
    {
      id: 'c9',
      stem:
        'A 54-year-old woman has swelling of the left arm 8 months after a left mastectomy with axillary node dissection. She has had no radiation in the last 6 months and no signs of recurrence. Temperature 36.9 °C, BP 124/78 mm Hg. Duplex ultrasound shows no DVT. The arm has pitting edema without redness. Structural exam shows restricted thoracic inlet motion and an elevated left first rib. Which is the most appropriate first step in her OMT sequence?',
      choices: [
        { text: 'Effleurage starting at the hand and moving proximally', why: 'Distal techniques first push fluid toward a blocked outflow.' },
        { text: 'Open the thoracic inlet (thoracic inlet MFR, first-rib treatment) before distal drainage', why: 'Correct. Clear the terminal drainage site first.' },
        { text: 'HVLA to the left first rib before any other technique', why: 'Not the standard first step, and gentler indirect/direct inlet techniques are preferred in a post-surgical patient.' },
        { text: 'Rib raising at T10–L2', why: 'These levels serve the lower extremity and pelvis.' },
        { text: 'Avoid all lymphatic techniques after mastectomy', why: 'There\'s no active malignancy or infection here; lymphatic OMT is reasonable.' },
      ],
      answer: 1,
      explanation:
        'All upper-limb and breast lymph drains **apical nodes → subclavian lymph trunk → venous angle at the thoracic inlet**. Lymphatic OMT goes **proximal to distal**: first open the **thoracic inlet**, then pectoral traction, then distal arm techniques.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
