// Source: ANATOMY/UE 04_Joints of the Shoulder Region (with voiceover).pptx — Kamal Abouzaid, MD, PhD (26 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const abdSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Phases of shoulder abduction from 0 to 180 degrees">
<style>
.ab-t{fill:var(--ink);font-size:13px;font-weight:700}
.ab-s{fill:var(--muted);font-size:11px}
.ab-d{fill:var(--ink);font-size:12px}
</style>
<rect x="40" y="90" width="40" height="44" fill="var(--fill3)" stroke="var(--c1)" stroke-width="2"/>
<rect x="80" y="90" width="280" height="44" fill="var(--fill2)" stroke="var(--c3)" stroke-width="2"/>
<rect x="360" y="90" width="110" height="44" fill="var(--fill4)" stroke="var(--c6)" stroke-width="2"/>
<rect x="470" y="90" width="170" height="44" fill="var(--fill5)" stroke="var(--c5)" stroke-width="2"/>
<text class="ab-d" x="40" y="152" text-anchor="middle">0°</text>
<text class="ab-d" x="80" y="152" text-anchor="middle">15°</text>
<text class="ab-d" x="360" y="152" text-anchor="middle">90°</text>
<text class="ab-d" x="470" y="152" text-anchor="middle">120°</text>
<text class="ab-d" x="640" y="152" text-anchor="middle">180°</text>
<text class="ab-t" x="40" y="40" fill="var(--c1)">Supraspinatus</text>
<text class="ab-s" x="40" y="56">initiates; holds head</text>
<text class="ab-s" x="40" y="70">in glenoid</text>
<line x1="60" y1="76" x2="60" y2="90" stroke="var(--c1)" stroke-width="2"/>
<text class="ab-t" x="220" y="117" text-anchor="middle" fill="var(--c3)">Deltoid (acromial fibers)</text>
<text class="ab-t" x="415" y="112" text-anchor="middle" fill="var(--c6)">+ lateral</text>
<text class="ab-t" x="415" y="127" text-anchor="middle" fill="var(--c6)">rotation</text>
<text class="ab-t" x="555" y="112" text-anchor="middle" fill="var(--c5)">Scapular rotation</text>
<text class="ab-s" x="555" y="127" text-anchor="middle">trapezius + serratus anterior</text>
<text class="ab-s" x="40" y="186">Nerves: suprascapular (0–15°) · axillary (15–120°) ·</text>
<text class="ab-s" x="40" y="202">infraspinatus/teres minor rotate the tubercle clear (90–120°) ·</text>
<text class="ab-s" x="40" y="218">spinal accessory (trapezius) + long thoracic (serratus) for 120–180°</text>
<text class="ab-t" x="40" y="252">Lesion → what is lost</text>
<text class="ab-s" x="40" y="270">Supraspinatus tear: can't start · Axillary n.: can't go past 15° · Long thoracic n.: can't go above horizontal</text>
<text class="ab-s" x="40" y="286">Painful arc 60–120° = impingement under the coracoacromial arch</text>
</svg>`

export default {
  summary: [
    'The shoulder complex = **3 synovial joints** (**SC, AC, glenohumeral**) + **2 false (functional) joints**: **scapulothoracic** (two gliding spaces around serratus anterior) and **suprahumeral/subacromial** (humeral head and greater tubercle under the acromion and coracoacromial ligament, with the subacromial bursa between → impingement).',
    '**SC joint** is the **only joint between the upper limb and the axial skeleton**: saddle-shaped but functions as a ball-and-socket, with a **disc**. **Costoclavicular ligament** is the main stabilizer. Dislocation is **rare**; the clavicle breaks first (middle/lateral ⅓ junction). **Posterior SC dislocation** (blow to the front of the chest) threatens the **trachea, esophagus, great vessels and nerves** → prompt management.',
    '**AC joint**: plane joint with fibrocartilage and an incomplete disc. Main stabilizer = **coracoclavicular ligament** (**conoid + trapezoid**). **Grade III** (AC + CC ligaments torn) = **shoulder separation**: the limb\'s weight drops the scapula and the clavicle **tents the skin**.',
    '**Glenohumeral joint**: big head, shallow glenoid (¼ contact), **lax capsule weakest inferiorly** → **most commonly dislocated joint**. Stabilized mainly by the **rotator cuff**; the coracoacromial arch stops upward displacement; **deltoid tone** stops downward displacement. **Anterior dislocation = 97%** (abduction + extension + lateral rotation) with a **Bankart** (anteroinferior labral) tear; **axillary nerve** is the classic injury.',
    'Abduction phases: **0–15° supraspinatus**, **15–90° deltoid**, **90–120° needs lateral rotation** to clear the greater tubercle, **120–180° scapular rotation** by **trapezius + serratus anterior**. **Adhesive capsulitis** (average age 56, **diabetes**) limits **both active and passive** motion.',
  ],

  sections: [
    {
      id: 'complex',
      title: 'The shoulder complex and the false joints',
      nodes: [
        {
          type: 'table',
          head: ['Joint', 'Type', 'Key feature'],
          rows: [
            ['**Sternoclavicular**', 'Synovial, saddle (functions as ball-and-socket)', 'Only UE–axial skeleton joint'],
            ['**Acromioclavicular**', 'Synovial, plane', 'Coracoclavicular ligament holds it'],
            ['**Glenohumeral**', 'Synovial, multiaxial ball-and-socket', 'Most mobile, most dislocated'],
            ['**Scapulothoracic**', 'False (physiological)', 'Two gliding spaces: subscapularis ↔ serratus anterior, and serratus ↔ thoracic wall'],
            ['**Suprahumeral / subacromial**', 'False (physiological)', 'Greater tuberosity and humeral head below; acromion + coracoacromial ligament above; subacromial bursa between'],
          ],
        },
        {
          type: 'p',
          text:
            'The **suprahumeral joint** is the space where **supraspinatus tendon** and **long head of biceps** impingement happen. The scapulothoracic "joint" provides elevation, depression, protraction, retraction and rotation of the scapula.',
        },
        { type: 'slide', n: 5, caption: 'The suprahumeral (subacromial) false joint.', identify: ['Acromion and coracoacromial ligament above', 'Greater tuberosity and humeral head below', 'Subacromial bursa between them'] },
      ],
    },

    {
      id: 'sc',
      title: 'Sternoclavicular joint',
      nodes: [
        {
          type: 'list',
          items: [
            'The **only articulation between the upper limb and the axial skeleton**; the weight of the limb passes to the trunk here.',
            'Three elements: **medial end of the clavicle**, **clavicular notch of the manubrium**, and the **1st costal cartilage**.',
            '**Saddle** synovial joint that **functions as a ball-and-socket**. An **intra-articular disc** splits the cavity into two compartments.',
          ],
        },
        {
          type: 'table',
          title: 'Ligaments',
          head: ['Ligament', 'Role'],
          rows: [
            ['**Costoclavicular**', 'Very strong; **major stabilizer**. Clavicle to 1st rib/costal cartilage'],
            ['Interclavicular', 'Connects the two clavicles across the jugular notch'],
            ['Anterior and posterior sternoclavicular', 'Reinforce the capsule'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the SC joint rarely dislocates',
          text:
            'A fall on the shoulder or outstretched hand sends force **along the length of the clavicle**. The strong ligaments and the disc hold the SC joint, so the weakest point gives instead: the clavicle **fractures near the junction of its middle and lateral thirds**.',
        },
        {
          type: 'table',
          title: 'SC dislocation',
          head: ['Type', 'Mechanism', 'Significance'],
          rows: [
            ['**Anterior** (more common)', 'Blow to the anterior/peripheral shoulder', 'Visible medial clavicle bump; usually benign'],
            ['**Posterior**', 'Blow to the **front of the chest**', 'Clavicle presses into the superior mediastinum → **tracheal, esophageal, vascular and neurologic injury**; potentially life threatening, needs **prompt management**'],
          ],
        },
        { type: 'slide', n: 6, caption: 'Sternoclavicular joint with its disc and ligaments.', identify: ['Articular disc', 'Costoclavicular ligament', 'Interclavicular ligament'] },
        { type: 'slide', n: 7, caption: 'SC dislocation: anterior vs posterior (3D CT reconstruction).', identify: ['Medial clavicle displaced behind the manubrium (posterior)', 'Prominent medial clavicle (anterior)'] },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            'Posterior SC dislocation red flags: **dyspnea, dysphagia, stridor, hoarseness, venous congestion** or a weak arm pulse. CT confirms it; reduction is done with **thoracic surgery** available.',
            'In patients under ~25, a "posterior SC dislocation" is often a **medial clavicular physeal fracture**: the medial physis is the last to close.',
          ],
        },
      ],
    },

    {
      id: 'ac',
      title: 'Acromioclavicular joint and shoulder separation',
      nodes: [
        {
          type: 'list',
          items: [
            '**Plane** synovial joint between the **lateral end of the clavicle** and the **medial border of the acromion**; articular surfaces covered by **fibrocartilage**.',
            'The capsule is thickened superiorly as the **acromioclavicular ligament**. An **incomplete disc** partly divides the cavity.',
            'The **coracoclavicular ligament** (extrinsic, extremely strong) is the **principal stabilizer**.',
          ],
        },
        {
          type: 'table',
          title: 'Coracoclavicular ligament',
          head: ['Part', 'Coracoid attachment', 'Clavicle attachment'],
          rows: [
            ['**Conoid** (inverted cone, medial)', 'Knuckle (root) of the coracoid', '**Conoid tubercle** on the undersurface'],
            ['**Trapezoid** (lateral)', 'Ridge on the upper surface of the coracoid', '**Trapezoid line** on the undersurface'],
          ],
        },
        {
          type: 'table',
          title: 'AC joint injury grades',
          head: ['Grade', 'AC ligament', 'Coracoclavicular ligament', 'Finding'],
          rows: [
            ['**I**', 'Sprained', 'Intact', 'Tender joint, no separation'],
            ['**II**', 'Partially torn', 'Stretched', 'Slight dislocation; disc may be injured; a lump may appear'],
            ['**III**', '**Torn**', '**Torn**', '**Shoulder separation**: the limb\'s weight pulls the scapula down, the acromion drops below the clavicle, and the lateral clavicle **tents the skin**'],
          ],
          caption: 'Mechanism: hard fall onto the shoulder or outstretched limb, or a severe blow to the superolateral back. A **displaced coracoid fracture** produces the same separation, because it frees the CC ligament from below.',
        },
        { type: 'slide', n: 8, caption: 'Acromioclavicular joint and the coracoclavicular ligament.', identify: ['AC ligament on the superior capsule', 'Conoid and trapezoid parts of the CC ligament'] },
        { type: 'slide', n: 10, caption: 'AC joint injury grades and shoulder separation.', identify: ['Grade III: AC and CC ligaments both torn', 'Tenting of the skin by the lateral clavicle', 'Coracoid fracture causing separation'] },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            '**"Shoulder separation" = AC joint injury**; **"shoulder dislocation" = glenohumeral**. Boards use the terms precisely.',
            'Separation is clinically confirmed by a **step-off** at the AC joint; weighted stress radiographs are no longer routine.',
          ],
        },
      ],
    },

    {
      id: 'girdle',
      title: 'Movements of the pectoral girdle',
      nodes: [
        {
          type: 'p',
          text: 'SC and AC joint movements always go with scapular movements. The clavicle\'s lateral end moves in the same direction as the scapula.',
        },
        {
          type: 'table',
          head: ['Movement', 'Prime movers'],
          rows: [
            ['**Elevation** (shrug)', '**Trapezius** (upper) + **levator scapulae**'],
            ['**Depression** (droop)', '**Gravity**; actively **lower serratus anterior** and **pectoralis minor**'],
            ['**Protraction**', '**Serratus anterior** (+ pec minor)'],
            ['**Retraction**', '**Rhomboids** + **middle trapezius**'],
            ['**Upward rotation** (in abduction)', 'Trapezius + serratus anterior; about **60°** of scapular rotation in total'],
            ['**Circumduction**', 'Acromial end of the clavicle moves in a circle; occurs at the **SC joint**'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Lecture vs standard texts: axis of scapular rotation',
          text:
            'The lecture says scapular rotation occurs "around the coracoacromial ligament." Standard texts (Moore, Gray\'s) put the axis of upward rotation **at the AC joint and coracoclavicular ligament**, with the scapula rotating about a point near the root of its spine. Know the lecture wording for school exams; for boards, think **coracoclavicular ligament / AC joint**.',
        },
      ],
    },

    {
      id: 'gh',
      title: 'Glenohumeral joint: structure and stability',
      nodes: [
        {
          type: 'list',
          items: [
            '**Multiaxial ball-and-socket** synovial joint; the large head meets a shallow **glenoid cavity** deepened slightly by the fibrocartilaginous **glenoid labrum**.',
            'The glenoid contacts only **¼ of the humeral head**; **rotator cuff tone** holds the head in place.',
            '**Loose fibrous capsule**: medially to the glenoid margin (including the **supraglenoid tubercle**), laterally to the **anatomical neck**. The **inferior capsule is the weakest part**.',
            'Two capsular openings: (1) between the tubercles for the **long head of biceps**, bridged by the **transverse humeral ligament** (the tendon is **intracapsular but extrasynovial**); (2) an anterior gap where the **subscapular bursa** communicates with the joint.',
            'The **synovial membrane** is **redundant inferiorly** (axillary recess) to allow abduction, and sleeves the biceps tendon.',
          ],
        },
        { type: 'slide', n: 13, caption: 'Glenohumeral joint: glenoid labrum and the shallow socket.', identify: ['Glenoid labrum', 'Humeral head much larger than the glenoid'] },
        {
          type: 'table',
          title: 'Ligaments and bursae',
          head: ['Structure', 'Location', 'Role'],
          rows: [
            ['**Glenohumeral ligaments** (superior, middle, inferior)', 'Anterior capsule → lesser tubercle', 'Weak; a **weak point between the superior and middle bands** anteriorly'],
            ['**Coracohumeral ligament**', 'Superior capsule; root of coracoid → greater tubercle', 'Supports the hanging arm'],
            ['**Coracoacromial arch** (extrinsic)', 'Overhangs the humeral head', '**Prevents superior displacement**'],
            ['**Subacromial bursa**', 'Under the arch and deltoid', 'Doesn\'t normally communicate with the joint'],
            ['**Subscapular bursa**', 'Under subscapularis tendon', '**Communicates** with the joint'],
            ['**Infraspinatus bursa**', 'Under infraspinatus tendon', '**May** communicate with the joint'],
          ],
        },
        { type: 'slide', n: 16, caption: 'Glenohumeral and coracohumeral ligaments and the coracoacromial arch.', identify: ['Superior, middle and inferior glenohumeral ligaments', 'Coracohumeral ligament', 'Coracoacromial ligament'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why it is the most commonly dislocated joint',
          items: [
            'Bony mismatch: the **head is much larger than the glenoid**.',
            'The capsule, though strong, is **very lax**, and the cuff covers it **everywhere except inferiorly**.',
            'Stability therefore depends on **muscles**: mainly the **rotator cuff (SITS)**, helped by the ligaments and the **long heads of biceps and triceps** above and below the head.',
            '**Upward** displacement is blocked by the **coracoacromial arch**; **downward** displacement by **deltoid tone**. That leaves the **antero-inferior** route open.',
          ],
        },
      ],
    },

    {
      id: 'movements',
      title: 'Movements and the abduction mechanism',
      nodes: [
        {
          type: 'table',
          head: ['Movement', 'Prime movers', 'Assistants'],
          rows: [
            ['**Flexion**', 'Clavicular pec major + anterior deltoid', 'Coracobrachialis, short head of biceps'],
            ['**Extension**', 'Latissimus dorsi, teres major, posterior deltoid', 'Sternocostal pec major extends the fully flexed arm'],
            ['**Medial rotation**', '**Subscapularis + teres major**', 'Pec major, anterior deltoid, latissimus'],
            ['**Lateral rotation**', '**Infraspinatus + teres minor**', 'Posterior deltoid'],
            ['**Adduction**', 'Gravity; **pec major, teres major, latissimus** are powerful adductors', '—'],
            ['**Circumduction**', 'Flexion + extension + adduction + abduction in sequence', '—'],
          ],
          caption: 'Rotation is done mainly by the **short scapular muscles**. The glenohumeral joint has more freedom of movement than any other joint in the body.',
        },
        { type: 'svg', title: 'The four phases of abduction', svg: abdSvg },
        {
          type: 'list',
          title: 'Abduction phases (lecture)',
          ordered: true,
          items: [
            '**0–15°: supraspinatus** initiates abduction and holds the head against the glenoid.',
            '**15–90°: acromial deltoid** carries the movement.',
            '**90–120°:** at 90° the articular surface is used up and the **greater tubercle hits bone (a mechanical block)**. **Lateral rotation** (infraspinatus, teres minor) brings more articular surface into play so the deltoid can continue to about 120°.',
            '**120–180°:** further elevation needs **scapular rotation** so the glenoid faces upward: **trapezius + serratus anterior**.',
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Lecture vs standard texts: what the greater tubercle hits',
          text:
            'Slide 19 says the greater tubercle hits the "**supraglenoid tubercle**" at 90°. Standard texts say it hits the **acromion and coracoacromial arch**, which is why lateral rotation (swinging the tubercle backward under the acromion) lets abduction continue. The mechanism (lateral rotation unlocks the block) is the same either way.',
        },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          text:
            '**Scapulohumeral rhythm:** in real life the scapula moves throughout abduction, roughly **2:1 glenohumeral to scapulothoracic** (~120° GH + ~60° scapular = 180°). The lecture\'s phases are a teaching model; the 60° of scapular rotation matches both.',
        },
        { type: 'slide', n: 19, caption: 'The abduction mechanism in four phases.', identify: ['Supraspinatus 0–15°', 'Deltoid 15–90°', 'Lateral rotation 90–120°', 'Scapular rotation 120–180°'] },
      ],
    },

    {
      id: 'dislocation',
      title: 'Glenohumeral dislocation and adhesive capsulitis',
      nodes: [
        {
          type: 'table',
          head: ['Type', 'Frequency', 'Mechanism', 'Notes'],
          rows: [
            ['**Anterior**', '**97%**', 'Abduction (90°) + excessive **extension (horizontal extension)** + **lateral rotation** drives the head **antero-inferiorly**; or a hard blow to the fully abducted arm tilts the head onto the weak inferior capsule', 'Anteroinferior capsule and labrum stripped from the glenoid = **Bankart tear**; repaired surgically for recurrent dislocation'],
            ['**Inferior**', 'Uncommon', 'Often after **avulsion of the greater tubercle**', '—'],
            ['**Posterior**', '**Rare**', '**Seizures, electric shock (including ECT), MVA**', 'Easily missed'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Complications',
          items: [
            '**Axillary nerve injury** (most common): deltoid weakness and numb "regimental badge" area on the lateral upper arm. **Test sensation before and after reduction.**',
            'The **radial nerve** (and the **posterior cord**) may be stretched as the arm is lengthened.',
          ],
        },
        { type: 'slide', n: 22, caption: 'Anterior glenohumeral dislocation and the Bankart lesion.', identify: ['Humeral head antero-inferior to the glenoid', 'Anteroinferior labrum detached'] },
        { type: 'slide', n: 23, caption: 'Nerve complications of dislocation.', identify: ['Axillary nerve on the surgical neck', 'Posterior cord/radial nerve under traction'] },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            '**Hill-Sachs lesion** = impaction fracture of the **posterolateral humeral head** against the glenoid rim in anterior dislocation; pairs with Bankart.',
            'Anterior dislocation: arm held **abducted and externally rotated**, squared-off shoulder (loss of deltoid contour), positive **apprehension test**.',
            'Posterior dislocation: arm locked in **adduction and internal rotation**; "**lightbulb sign**" on AP X-ray; think **seizure** or **electrocution**.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Adhesive capsulitis (frozen shoulder)',
          items: [
            '**Idiopathic**; late middle age (average **56**); **common in diabetes mellitus**.',
            '**Fibrosis and inflammation** of the capsule, bursae, rotator cuff and/or deltoid → **soft-tissue contracture**.',
            'Spontaneous onset with progressive **pain and stiffness**.',
            '**Both active AND passive range of motion are limited.** This separates it from a cuff tear, where passive motion is preserved but active motion is weak or painful.',
            'Secondary causes: **surgery** and **prolonged immobilization**.',
          ],
        },
        { type: 'slide', n: 24, caption: 'Adhesive capsulitis: contracted capsule.', identify: ['Thickened, contracted capsule', 'Loss of the inferior (axillary) recess'] },
      ],
    },

    {
      id: 'opp',
      title: 'OPP / OMT integration',
      beyondLecture: true,
      nodes: [
        {
          type: 'table',
          title: 'Spencer technique (7 stages, articulatory or muscle energy)',
          head: ['Stage', 'Motion'],
          rows: [
            ['1', 'Extension'],
            ['2', 'Flexion'],
            ['3', 'Circumduction with compression'],
            ['4', 'Circumduction with traction'],
            ['5', 'Abduction (with internal rotation in some texts)'],
            ['6', 'Internal rotation (arm behind the back)'],
            ['7', 'Traction/pumping to drain fluid (with the arm abducted or the hand on the physician\'s shoulder)'],
          ],
          caption: 'The scapula is **stabilized** throughout so motion isolates the **glenohumeral joint**. Classic indication: **adhesive capsulitis**.',
        },
        {
          type: 'list',
          items: [
            'Relative contraindications: **unreduced or unstable dislocation**, **fracture**, **acute full-thickness cuff tear**, joint infection or malignancy. Be gentle after recent dislocation (it can recur).',
            '**AC and SC joint** somatic dysfunction (e.g., clavicle restricted in abduction or horizontal flexion) is treated with **muscle energy**; it changes scapular mechanics and the 120–180° phase.',
            'Restricted **upper ribs** and **upper thoracic** segments alter scapulothoracic gliding, so treat them before the glenohumeral joint.',
            'Frozen shoulder in a diabetic: pair OMT with **glycemic control** and home stretching; immobilization makes it worse.',
          ],
        },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'Which joint is the only articulation between the upper limb and the axial skeleton?',
      choices: [
        { text: 'Acromioclavicular', why: 'Between clavicle and scapula (both appendicular).' },
        { text: 'Sternoclavicular', why: 'Correct.' },
        { text: 'Glenohumeral', why: 'Between scapula and humerus.' },
        { text: 'Scapulothoracic', why: 'A false joint with no bony articulation.' },
        { text: 'Costovertebral', why: 'Axial only.' },
      ],
      answer: 1,
      explanation: 'The **SC joint** transmits the weight of the upper limb to the axial skeleton.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'What is the major stabilizing ligament of the sternoclavicular joint?',
      choices: [
        { text: 'Interclavicular', why: 'Helps, but is not the main one.' },
        { text: 'Costoclavicular', why: 'Correct.' },
        { text: 'Coracoclavicular', why: 'AC joint stabilizer.' },
        { text: 'Anterior sternoclavicular', why: 'Capsular reinforcement only.' },
        { text: 'Coracoacromial', why: 'Forms the arch over the GH joint.' },
      ],
      answer: 1,
      explanation: 'Lecture: the **costoclavicular ligament** is very strong and the **major stabilizer** of the SC joint.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which ligament is the principal stabilizer of the acromioclavicular joint?',
      choices: [
        { text: 'Acromioclavicular', why: 'A capsular thickening; it tears first and is weaker.' },
        { text: 'Coracoclavicular', why: 'Correct. Conoid + trapezoid.' },
        { text: 'Coracoacromial', why: 'Doesn\'t cross the AC joint.' },
        { text: 'Coracohumeral', why: 'GH joint.' },
        { text: 'Costoclavicular', why: 'SC joint.' },
      ],
      answer: 1,
      explanation: 'The **coracoclavicular** ligament (conoid + trapezoid) is extrinsic and extremely strong.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'In a grade III AC joint injury, which ligaments are torn?',
      choices: [
        { text: 'None; they are only sprained', why: 'Grade I.' },
        { text: 'AC partially, CC stretched', why: 'Grade II.' },
        { text: 'Both AC and coracoclavicular', why: 'Correct.' },
        { text: 'Coracoclavicular only', why: 'The AC ligament fails first.' },
        { text: 'Costoclavicular', why: 'SC joint.' },
      ],
      answer: 2,
      explanation: 'Grade III = **AC + CC torn** → **shoulder separation** with the clavicle tenting the skin.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'What is the weakest part of the glenohumeral joint capsule?',
      choices: [
        { text: 'Superior', why: 'Coracohumeral ligament and supraspinatus.' },
        { text: 'Anterior', why: 'Subscapularis and GH ligaments, though there is a weak spot between the superior and middle bands.' },
        { text: 'Posterior', why: 'Infraspinatus and teres minor.' },
        { text: 'Inferior', why: 'Correct.' },
        { text: 'All parts are equally strong', why: 'No.' },
      ],
      answer: 3,
      explanation: 'The **inferior capsule** has no cuff support and is redundant for abduction, so it is weakest.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The tendon of the long head of biceps relates to the shoulder joint how?',
      choices: [
        { text: 'Extracapsular and extrasynovial', why: 'It is inside the capsule.' },
        { text: 'Intracapsular and intrasynovial', why: 'A synovial sleeve wraps it, but it stays outside the synovial cavity.' },
        { text: 'Intracapsular but extrasynovial', why: 'Correct.' },
        { text: 'It attaches to the infraglenoid tubercle', why: 'Long head of triceps.' },
        { text: 'It passes under the coracohumeral ligament only', why: 'No.' },
      ],
      answer: 2,
      explanation: 'Long head of biceps: from the **supraglenoid tubercle**, **intracapsular but extrasynovial**, held in the groove by the **transverse humeral ligament**.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which structure prevents superior displacement of the humeral head?',
      choices: [
        { text: 'Deltoid tone', why: 'Prevents downward displacement.' },
        { text: 'Coracoacromial arch', why: 'Correct.' },
        { text: 'Inferior glenohumeral ligament', why: 'Anteroinferior restraint.' },
        { text: 'Transverse humeral ligament', why: 'Holds the biceps tendon.' },
        { text: 'Long head of triceps', why: 'Below the head.' },
      ],
      answer: 1,
      explanation: '**Arch above** blocks upward displacement; **deltoid tone** blocks downward displacement.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which bursa usually communicates with the glenohumeral joint cavity?',
      choices: [
        { text: 'Subacromial', why: 'Only if the cuff is torn.' },
        { text: 'Subdeltoid', why: 'Same as subacromial.' },
        { text: 'Subscapular', why: 'Correct.' },
        { text: 'Olecranon', why: 'Elbow.' },
        { text: 'Subcutaneous acromial', why: 'Superficial.' },
      ],
      answer: 2,
      explanation: '**Subscapular bursa communicates**; infraspinatus bursa may; subacromial does not (unless the cuff is torn).',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which muscles are the main medial rotators of the arm?',
      choices: [
        { text: 'Infraspinatus and teres minor', why: 'Lateral rotators.' },
        { text: 'Subscapularis and teres major', why: 'Correct.' },
        { text: 'Supraspinatus and deltoid', why: 'Abductors.' },
        { text: 'Coracobrachialis and biceps', why: 'Flexors.' },
        { text: 'Rhomboids and trapezius', why: 'Scapular muscles.' },
      ],
      answer: 1,
      explanation: 'Medial rotation: **subscapularis + teres major** (assisted by pec major, anterior deltoid, latissimus). Lateral: infraspinatus + teres minor.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Which muscles rotate the scapula to allow abduction from 120° to 180°?',
      choices: [
        { text: 'Rhomboids and levator scapulae', why: 'Downward rotation/retraction and elevation.' },
        { text: 'Trapezius and serratus anterior', why: 'Correct.' },
        { text: 'Pectoralis minor and subclavius', why: 'Depress/stabilize.' },
        { text: 'Deltoid and supraspinatus', why: 'Glenohumeral abductors.' },
        { text: 'Latissimus and teres major', why: 'Adductors.' },
      ],
      answer: 1,
      explanation: '**Trapezius + serratus anterior** turn the glenoid upward for the final phase.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which movement is required to continue abduction beyond 90°?',
      choices: [
        { text: 'Medial rotation of the humerus', why: 'Would jam the tubercle harder.' },
        { text: 'Lateral rotation of the humerus', why: 'Correct.' },
        { text: 'Scapular depression', why: 'Opposes elevation.' },
        { text: 'Elbow extension', why: 'Not relevant.' },
        { text: 'Protraction only', why: 'Not the unlocking movement.' },
      ],
      answer: 1,
      explanation: 'At 90° the greater tubercle meets a mechanical block. **Lateral rotation** (infraspinatus, teres minor) brings more articular surface into play.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'What percentage of glenohumeral dislocations are anterior?',
      choices: [
        { text: '50%', why: 'Too low.' },
        { text: '70%', why: 'Too low.' },
        { text: '85%', why: 'Too low.' },
        { text: '97%', why: 'Correct.' },
        { text: '100%', why: 'Posterior and inferior dislocations occur.' },
      ],
      answer: 3,
      explanation: 'Lecture: **anterior = 97%** of shoulder dislocations.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 19-year-old football player was struck hard in the front of the chest by a helmet. He now has hoarseness and trouble swallowing. BP 122/76 mm Hg, pulse 104/min, RR 22/min, SpO2 96%. There is a depression lateral to the manubrium on the left, and the left arm is slightly cool. Which injury is most likely?',
      choices: [
        { text: 'Anterior SC dislocation', why: 'Causes a visible bump, not compression.' },
        { text: 'Posterior SC dislocation', why: 'Correct.' },
        { text: 'Grade III AC separation', why: 'Lateral; no mediastinal signs.' },
        { text: 'Midshaft clavicle fracture', why: 'Doesn\'t cause these mediastinal signs with a depression at the manubrium.' },
        { text: 'Anterior GH dislocation', why: 'Squared-off shoulder.' },
      ],
      answer: 1,
      explanation:
        'Lecture: a **blow to the front of the chest** → **posterior SC dislocation**, which can injure the **trachea, esophagus, vessels and nerves** and needs **prompt management**. Get a CT; reduce with thoracic surgery available.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 24-year-old cyclist fell directly onto the point of his right shoulder. Vitals are normal. The lateral end of the clavicle is prominent and tents the skin, and the shoulder looks dropped. X-ray shows a widened coracoclavicular distance. Which structures are torn?',
      choices: [
        { text: 'AC ligament only', why: 'Grade II at most; no CC widening.' },
        { text: 'AC and coracoclavicular ligaments', why: 'Correct. Grade III separation.' },
        { text: 'Costoclavicular ligament', why: 'SC joint.' },
        { text: 'Glenohumeral ligaments', why: 'GH dislocation.' },
        { text: 'Coracoacromial ligament', why: 'Not a clavicular stabilizer.' },
      ],
      answer: 1,
      explanation:
        'Lecture: **Grade III** = AC + **CC** torn → the limb\'s weight pulls the scapula down, the **acromion passes below the clavicle** and the clavicle **tents the skin** ("shoulder separation").',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 22-year-old rugby player\'s arm was forced into abduction, extension and external rotation during a tackle. He holds the arm slightly abducted and externally rotated, and the shoulder looks squared off. Pulse 98/min, BP 128/80 mm Hg. Before reduction, which neurologic exam is most important?',
      choices: [
        { text: 'Sensation over the lateral upper arm and deltoid contraction', why: 'Correct. Axillary nerve.' },
        { text: 'Thumb-index pinch', why: 'Anterior interosseous.' },
        { text: 'Little finger sensation', why: 'Ulnar.' },
        { text: 'Scapular winging', why: 'Long thoracic.' },
        { text: 'Biceps reflex only', why: 'Musculocutaneous; less commonly injured.' },
      ],
      answer: 0,
      explanation:
        'Lecture: **anterior dislocation (97%)** from abduction + extension + lateral rotation; the **axillary nerve** is the classic complication. Document the regimental badge area and deltoid function **before and after reduction**.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 20-year-old swimmer has had three anterior shoulder dislocations in a year. Vitals are normal. MRI shows the anteroinferior labrum and capsule detached from the glenoid rim. What is this lesion, and what is the surgical goal?',
      choices: [
        { text: 'SLAP tear; tenodesis of the biceps', why: 'Superior labrum.' },
        { text: 'Bankart tear; reattach the capsule and labrum to the glenoid rim', why: 'Correct.' },
        { text: 'Hill-Sachs lesion; humeral head replacement', why: 'A head impaction defect.' },
        { text: 'Rotator cuff tear; tendon repair', why: 'Not the described lesion.' },
        { text: 'Adhesive capsulitis; capsular release', why: 'Opposite problem.' },
      ],
      answer: 1,
      explanation:
        'Lecture: in anterior dislocation the **anterior/inferior capsule and labrum** are stripped = **Bankart tear**. Reattaching them to the glenoid rim is key to treating **recurrent** dislocation.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 38-year-old man is brought in after a generalized tonic-clonic seizure. He holds his right arm adducted and internally rotated and can\'t externally rotate it. BP 140/88 mm Hg, pulse 110/min. The AP X-ray looks almost normal. What is the most likely diagnosis?',
      choices: [
        { text: 'Anterior GH dislocation', why: 'Arm abducted and externally rotated.' },
        { text: 'Posterior GH dislocation', why: 'Correct.' },
        { text: 'Inferior GH dislocation', why: 'Arm locked overhead (luxatio erecta).' },
        { text: 'Grade III AC separation', why: 'Clavicle step-off.' },
        { text: 'Adhesive capsulitis', why: 'Gradual onset.' },
      ],
      answer: 1,
      explanation:
        'Lecture: **posterior dislocation is rare** and associated with **seizures, electric shock and MVAs**. It is easy to miss on AP view ("lightbulb sign"); get an **axillary or scapular Y view** (beyond lecture).',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 57-year-old woman with type 2 diabetes (HbA1c 8.9%) has 4 months of gradually worsening right shoulder pain and stiffness with no injury. BP 134/82 mm Hg. External rotation and abduction are markedly limited, and the examiner can\'t passively move the arm further either. Strength is normal within the available range. Which finding best separates this from a rotator cuff tear?',
      choices: [
        { text: 'Loss of passive as well as active range of motion', why: 'Correct.' },
        { text: 'Pain with abduction', why: 'Present in both.' },
        { text: 'Night pain', why: 'Present in both.' },
        { text: 'Age over 50', why: 'Both.' },
        { text: 'Weakness of external rotation', why: 'Favors a cuff tear.' },
      ],
      answer: 0,
      explanation:
        'Lecture: **adhesive capsulitis** (average age **56**, **common in diabetes**): capsular contracture limits **both active and passive** ROM. A cuff tear limits **active** motion with **passive motion preserved**.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 64-year-old man fell on his outstretched hand. X-ray shows an avulsion of the greater tubercle, and the humeral head lies below the glenoid. Vitals are normal. Which type of dislocation is this, according to the lecture?',
      choices: [
        { text: 'Anterior', why: 'Doesn\'t specifically follow tubercle avulsion.' },
        { text: 'Posterior', why: 'Seizure/shock.' },
        { text: 'Inferior', why: 'Correct.' },
        { text: 'Superior', why: 'Blocked by the arch.' },
        { text: 'Intrathoracic', why: 'Extremely rare.' },
      ],
      answer: 2,
      explanation:
        'Lecture: **inferior dislocation often occurs after avulsion of the greater tubercle**. With the supraspinatus attachment gone, the head slides through the weak inferior capsule.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 30-year-old woman with a long thoracic nerve injury after a chest tube placement can abduct her arm only to about 90°. Vitals are normal. Which phase of abduction is lost, and why?',
      choices: [
        { text: '0–15°; supraspinatus can\'t initiate', why: 'Suprascapular nerve is intact.' },
        { text: '15–90°; deltoid is paralyzed', why: 'Axillary is intact.' },
        { text: '120–180°; serratus anterior can\'t rotate the glenoid upward', why: 'Correct.' },
        { text: '90–120°; infraspinatus can\'t laterally rotate', why: 'Suprascapular is intact.' },
        { text: 'None; abduction is normal', why: 'She is limited.' },
      ],
      answer: 2,
      explanation:
        'Final-phase abduction needs **scapular rotation by trapezius + serratus anterior**. With serratus paralyzed she can\'t go above horizontal and the scapula wings.',
      omm: false,
    },
    {
      id: 'c9',
      stem:
        'A 58-year-old man with diabetes and 6 months of right frozen shoulder is referred for OMT. X-rays are normal, and there is no fracture, instability or infection. Vitals are normal. Which osteopathic approach is most appropriate?',
      choices: [
        { text: 'HVLA to the glenohumeral joint at the end of each range', why: 'Not standard and risky for the capsule and humerus.' },
        { text: 'Spencer technique with the scapula stabilized, plus treatment of upper ribs/thoracic SD and a home stretching program', why: 'Correct.' },
        { text: 'Sling immobilization for 6 weeks', why: 'Immobilization is a cause of frozen shoulder.' },
        { text: 'OMT is contraindicated in diabetics', why: 'No.' },
        { text: 'Lymphatic pump only', why: 'Doesn\'t address the contracture.' },
      ],
      answer: 1,
      explanation:
        'Adhesive capsulitis limits motion through capsular contracture. **Spencer** articulatory/muscle energy stages work the glenohumeral joint through each restricted plane **with the scapula fixed**. Treat contributing rib and thoracic SD; avoid immobilization, which the lecture lists as a secondary cause.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
