// Source: ANATOMY/OMS1 General Introduction to Anatomy.pptx — Dr. A. Imam, MD, PhD (54 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const planesSvg = `
<svg viewBox="0 0 680 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The median, sagittal, coronal and horizontal planes drawn through a schematic standing figure">
<style>
.pl-t{fill:var(--ink);font-size:13px;font-weight:700}
.pl-s{fill:var(--muted);font-size:11px}
.pl-b{font-size:11.5px;font-weight:700}
.pl-body{fill:var(--fill1);stroke:var(--ink);stroke-width:1.5}
</style>
<text class="pl-t" x="340" y="18" text-anchor="middle">Anatomical planes (figure in anatomical position, facing you)</text>
<circle class="pl-body" cx="170" cy="58" r="20"/>
<rect class="pl-body" x="140" y="80" width="60" height="100" rx="12"/>
<rect class="pl-body" x="116" y="84" width="20" height="96" rx="8"/>
<rect class="pl-body" x="204" y="84" width="20" height="96" rx="8"/>
<rect class="pl-body" x="144" y="182" width="24" height="110" rx="8"/>
<rect class="pl-body" x="172" y="182" width="24" height="110" rx="8"/>
<line x1="170" y1="30" x2="170" y2="300" stroke="var(--c1)" stroke-width="3"/>
<line x1="132" y1="30" x2="132" y2="300" stroke="var(--c1)" stroke-width="2" stroke-dasharray="6 4"/>
<line x1="80" y1="150" x2="260" y2="150" stroke="var(--c4)" stroke-width="3"/>
<text class="pl-b" x="176" y="312" fill="var(--c1)">median</text>
<text class="pl-b" x="90" y="312" fill="var(--c1)">sagittal</text>
<text class="pl-b" x="266" y="154" fill="var(--c4)">horizontal</text>
<rect x="360" y="40" width="300" height="62" rx="10" fill="var(--fill2)" stroke="var(--c1)" stroke-width="1.5"/>
<text class="pl-b" x="374" y="60" fill="var(--c1)">MEDIAN (midsagittal)</text>
<text class="pl-s" x="374" y="78">Vertical, front to back, through the midline</text>
<text class="pl-s" x="374" y="94">→ equal right and left halves</text>
<rect x="360" y="110" width="300" height="46" rx="10" fill="var(--fill2)" stroke="var(--c1)" stroke-width="1.5" stroke-dasharray="6 4"/>
<text class="pl-b" x="374" y="130" fill="var(--c1)">SAGITTAL (parasagittal)</text>
<text class="pl-s" x="374" y="146">Any plane parallel to the median plane</text>
<rect x="360" y="164" width="300" height="62" rx="10" fill="var(--fill3)" stroke="var(--c3)" stroke-width="1.5"/>
<text class="pl-b" x="374" y="184" fill="var(--c3)">CORONAL (frontal)</text>
<text class="pl-s" x="374" y="202">Vertical, side to side, ⟂ median plane</text>
<text class="pl-s" x="374" y="218">→ front and back parts (= this page here)</text>
<rect x="360" y="234" width="300" height="62" rx="10" fill="var(--fill4)" stroke="var(--c4)" stroke-width="1.5"/>
<text class="pl-b" x="374" y="254" fill="var(--c4)">HORIZONTAL (transverse / axial)</text>
<text class="pl-s" x="374" y="272">Right angles to median and coronal planes</text>
<text class="pl-s" x="374" y="288">→ upper and lower parts (CT/MRI slices)</text>
</svg>`

const ctSvg = `
<svg viewBox="0 0 680 262" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Axial CT convention: the slice is viewed from the patient's feet, so the patient's left is on the viewer's right">
<style>
.ct-t{fill:var(--ink);font-size:13px;font-weight:700}
.ct-s{fill:var(--muted);font-size:11px}
.ct-b{fill:var(--ink);font-size:11.5px;font-weight:700}
</style>
<text class="ct-t" x="340" y="18" text-anchor="middle">Axial images are viewed from BELOW (from the patient's feet)</text>
<ellipse cx="210" cy="136" rx="130" ry="76" fill="var(--fill1)" stroke="var(--ink)" stroke-width="2"/>
<text class="ct-b" x="210" y="50" text-anchor="middle">ANTERIOR (top of image)</text>
<text class="ct-b" x="210" y="230" text-anchor="middle">POSTERIOR</text>
<circle cx="210" cy="184" r="14" fill="var(--fill5)" stroke="var(--line)"/>
<text class="ct-s" x="210" y="188" text-anchor="middle">spine</text>
<ellipse cx="150" cy="128" rx="34" ry="26" fill="var(--fill3)" stroke="var(--c3)" stroke-width="1.5"/>
<text class="ct-s" x="150" y="132" text-anchor="middle">liver</text>
<ellipse cx="272" cy="122" rx="26" ry="20" fill="var(--fill4)" stroke="var(--c6)" stroke-width="1.5"/>
<text class="ct-s" x="272" y="126" text-anchor="middle">stomach</text>
<text class="ct-b" x="44" y="140" text-anchor="middle" fill="var(--c3)">PT R</text>
<text class="ct-b" x="376" y="140" text-anchor="middle" fill="var(--c6)">PT L</text>
<text class="ct-s" x="20" y="254">Viewer's LEFT</text>
<text class="ct-s" x="320" y="254">Viewer's RIGHT</text>
<rect x="410" y="66" width="256" height="130" rx="10" fill="var(--fill2)" stroke="var(--c1)" stroke-width="1.5"/>
<text class="ct-b" x="424" y="88">Rule</text>
<text class="ct-s" x="424" y="108">Imagine standing at the foot of the bed</text>
<text class="ct-s" x="424" y="124">looking up at the supine patient.</text>
<text class="ct-s" x="424" y="146">• Patient's RIGHT = your LEFT</text>
<text class="ct-s" x="424" y="164">• So the liver appears on the image's left</text>
<text class="ct-s" x="424" y="182">• Same as facing a patient in clinic</text>
</svg>`

export default {
  summary: [
    '**Anatomical position**: standing erect, face forward, upper limbs at the sides with **palms facing forward**. Every directional term assumes this position, whether the patient is standing or lying down.',
    'The four planes: **median** (midsagittal), **sagittal** (parallel to median), **coronal** (frontal) and **horizontal** (transverse/axial, the plane of CT and MRI slices).',
    'Axial images are **viewed from below**, so the **patient\'s left is on the viewer\'s right**.',
    'Movements come in opposing pairs, each tied to a plane: **flexion/extension** (sagittal), **abduction/adduction** and **lateral flexion** (coronal), **rotation** (around a long axis). Special terms cover the foot (**dorsi/plantarflexion, inversion/eversion**), forearm (**pronation/supination**), thumb (**opposition**), and girdles and jaw (**protraction/retraction, elevation/depression**).',
    'Anatomy can be learned **regionally** (one region at a time: the dissection approach) or **systemically** (one system across the whole body); clinical and surface anatomy apply both to the patient in front of you.',
  ],
  sections: [
    {
      id: 'what',
      title: 'What anatomy is and how we study it',
      nodes: [
        {
          type: 'p',
          text: '**Anatomy** (Greek *anatomia*, "to cut up") is the study of the structure and organization of the body: the exact **form, position, size and relationships** of its parts. Doctors need it because almost every exam finding, image and procedure is a question about **where something is and what lies next to it**.',
        },
        {
          type: 'table',
          title: 'Subdisciplines',
          head: ['Subdiscipline', 'Studies'],
          rows: [
            ['**Gross (macroscopic) anatomy**', 'Structures visible to the naked eye'],
            ['**Histology (microscopic anatomy)**', 'Tissues and cells under the microscope'],
            ['**Embryology (developmental anatomy)**', 'How structures form; explains variants and congenital defects'],
            ['**Neuroanatomy**', 'Brain, spinal cord and nerves'],
            ['**Clinical anatomy**', 'Structure and function as they relate to medical practice'],
            ['**Surface anatomy**', 'Projection of deep structures onto the body surface; "living anatomy," the basis of **palpation** and the physical exam'],
          ],
        },
        {
          type: 'table',
          title: 'Regional vs systemic approach',
          head: ['Approach', 'How it works', 'Divisions'],
          rows: [
            ['**Regional**', 'Each region is studied separately, all its systems at once', 'Head and neck; upper and lower limbs; trunk (thorax and back, abdomen, pelvis and perineum)'],
            ['**Systemic**', 'Each system is followed through the whole body', 'Skeletal (osteology), articular (arthrology), muscular (myology), nervous (neurology), circulatory (angiology), GI, respiratory, urinary, reproductive, endocrine, integumentary (dermatology)'],
          ],
        },
        {
          type: 'callout',
          variant: 'omm',
          items: [
            'Surface anatomy and palpation are the core skills of the osteopathic structural exam: finding **landmarks** (spinous processes, iliac crests, PSIS, ribs) is how you locate **somatic dysfunction** and describe **TART** findings in a precise, reproducible way.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'position',
      title: 'Anatomical position, regions and planes',
      nodes: [
        {
          type: 'p',
          text: 'Why a standard position? A note that says "pain above the 5th left rib" must mean the same thing whether the patient was standing or lying down. Terms are therefore always given **as if the body were in anatomical position**: standing erect, head and eyes forward, upper limbs at the sides with **palms forward**, feet together.',
        },
        {
          type: 'list',
          title: 'Regions: precise anatomical words',
          items: [
            'Regional names are descriptive, without exact borders, but they matter clinically.',
            'Anatomically, **arm** = shoulder to elbow only, and **leg** = knee to ankle only. In everyday speech "arm" includes the forearm and "leg" includes the thigh.',
          ],
        },
        { type: 'svg', title: 'Anatomical planes', svg: planesSvg },
        { type: 'svg', title: 'Viewing convention for axial images', svg: ctSvg },
        { type: 'slide', n: 21, caption: 'Left and right on horizontal sections: viewed from below by convention.', identify: ['Section viewed from below vs from above', 'Patient\'s left on the viewer\'s right'] },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'On every axial CT or MRI question, orient first: **anterior is at the top and the patient\'s right is on the image\'s left** (liver on the left of the image, spleen and stomach on the right). Then read the anatomy.',
            'Coronal images are viewed **as if facing the patient** (the same right-left flip); sagittal images usually show anterior on the viewer\'s left.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'position-terms',
      title: 'Terms of position and relationship',
      nodes: [
        {
          type: 'table',
          title: 'Paired directional terms',
          head: ['Term', 'Meaning', 'Example'],
          rows: [
            ['**Anterior (ventral) / posterior (dorsal)**', 'Toward the front / back (ventral and dorsal are used mostly for surfaces)', 'The nose is anterior to the ear'],
            ['**Superior / inferior**', 'Above / below', 'The head is superior to the neck'],
            ['**Medial / lateral**', 'Nearer to / farther from the midline (median plane)', 'The big toe is medial to the little toe'],
            ['**Proximal / distal**', 'Nearer to / farther from the origin or trunk', 'The arm is proximal to the forearm; the hand is distal to it'],
            ['**Superficial / deep**', 'Nearer to / farther from the surface', 'Skin is superficial to muscle'],
            ['**External / internal**', 'Outside / inside (a cavity or organ)', 'External vs internal surface of the skull'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          items: [
            'Proximal and distal are used mainly for the **limbs** and for tubes (e.g., proximal colon), where "superior/inferior" would change with limb position.',
            'Other paired terms used in clinic: **ipsilateral/contralateral** (same/opposite side), **cranial (rostral)/caudal**, and **palmar/dorsal** of the hand, **plantar/dorsal** of the foot.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'movement',
      title: 'Terms of movement',
      nodes: [
        {
          type: 'p',
          text: 'Movements happen **in a plane around an axis** that runs perpendicular to that plane. Flexion and extension happen in the sagittal plane (around a transverse axis); abduction, adduction and lateral flexion happen in the coronal plane (around an anteroposterior axis); rotation happens around a long (vertical) axis.',
        },
        {
          type: 'table',
          title: 'General movements',
          head: ['Movement', 'Definition', 'Plane / notes'],
          rows: [
            ['**Flexion**', 'Bending: decreasing the angle between parts', 'Sagittal; usually anterior bending'],
            ['**Extension**', 'Straightening: increasing the angle', 'Sagittal; beyond anatomical position = **hyperextension**'],
            ['**Lateral flexion**', 'Bending the trunk (or neck) to the side', 'Coronal'],
            ['**Abduction**', 'Moving a limb **away** from the midline', 'Coronal'],
            ['**Adduction**', 'Moving a limb **toward** the midline', 'Coronal'],
            ['**Rotation**', 'Turning around the long axis (medial/internal or lateral/external)', 'Horizontal plane'],
            ['**Circumduction**', 'Circular movement: flexion → abduction → extension → adduction in sequence', 'Ball-and-socket and condyloid joints (shoulder, hip)'],
          ],
        },
        {
          type: 'table',
          title: 'Special movements',
          head: ['Movement', 'Definition', 'Where'],
          rows: [
            ['**Dorsiflexion / plantarflexion**', 'Toes up toward the shin / pointing the foot down', 'Ankle (talocrural) joint'],
            ['**Inversion / eversion**', 'Sole turned to face **medially** / **laterally**', 'Subtalar and transverse tarsal joints'],
            ['**Pronation / supination**', 'Medial rotation of the forearm so the palm faces **posteriorly** / returning the palm to face **anteriorly**', 'Proximal and distal radioulnar joints'],
            ['**Opposition**', 'Bringing the thumb pad to a finger pad', 'Thumb carpometacarpal (saddle) joint'],
            ['**Protraction / retraction**', 'Moving a part **anteriorly** / **posteriorly**', 'Scapula, mandible'],
            ['**Elevation / depression**', 'Raising / lowering a part', 'Scapula (shrug), mandible'],
          ],
        },
        { type: 'slide', n: 31, caption: 'Dorsiflexion and plantarflexion of the foot.', identify: ['Dorsiflexion', 'Plantarflexion'] },
        { type: 'slide', n: 48, caption: 'Inversion and eversion of the foot.', identify: ['Inversion: sole faces medially', 'Eversion: sole faces laterally'] },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            '"Flexion is anterior bending" has exceptions. The **knee** flexes **posteriorly** (the leg moves backward), because the lower limb rotates medially during development.',
            'The **thumb** is rotated 90° relative to the fingers, so its **flexion/extension happen in the coronal plane** and its **abduction/adduction in the sagittal plane**.',
            'Finger abduction/adduction is defined relative to the **middle finger**, and toe abduction/adduction relative to the **2nd toe**, not the body midline.',
          ],
          beyondLecture: true,
        },
        { type: 'slide', n: 53, caption: 'Summary of movements of the limbs and digits.', identify: ['Abduction/adduction of fingers', 'Opposition of thumb', 'Pronation/supination', 'Inversion/eversion'] },
        {
          type: 'callout',
          variant: 'mnemonic',
          items: [
            '**Supination**: hold a bowl of **soup** (palm up when the elbow is flexed).',
            '**In**version: the sole turns **in** (toward the midline): the usual ankle-sprain mechanism.',
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'Movement words carry clinical anatomy:',
            '**Inversion sprain** tears the **anterior talofibular ligament** first.',
            '**Supination** is powered mostly by the **biceps brachii** (with the elbow flexed), the classic sign of a distal biceps rupture.',
            '**Opposition** is lost with **median nerve** (thenar) injury, e.g., carpal tunnel syndrome ("ape hand").',
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'omm',
          items: [
            'Osteopathic motion testing uses the same vocabulary in three planes: **flexion/extension, sidebending (lateral flexion) and rotation**, so a vertebral somatic dysfunction is written like "T5 F RR SR" (flexed, rotated and sidebent right).',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which feature is part of the standard anatomical position?',
      choices: [
        { text: 'Palms facing the thighs', why: 'That is the relaxed standing position; anatomical position has palms forward.' },
        { text: 'Palms facing forward', why: 'Correct.' },
        { text: 'Lying supine', why: 'Terms are described as if standing, even when supine.' },
        { text: 'Arms abducted to 90°', why: 'Upper limbs at the sides.' },
        { text: 'Head turned to one side', why: 'Face forward.' },
      ],
      answer: 1,
      explanation: 'Standing erect, face forward, **palms forward**, upper limbs at the sides.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which plane divides the body into equal right and left halves?',
      choices: [
        { text: 'Coronal', why: 'Front and back.' },
        { text: 'Horizontal', why: 'Upper and lower.' },
        { text: 'Median (midsagittal)', why: 'Correct.' },
        { text: 'Parasagittal', why: 'Unequal right and left parts.' },
        { text: 'Oblique', why: 'Not a standard plane.' },
      ],
      answer: 2,
      explanation: 'The **median plane** is the one sagittal plane through the midline.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'CT and MRI slices are taken in which plane?',
      choices: [
        { text: 'Median', why: 'Sagittal reconstructions exist, but standard slices are axial.' },
        { text: 'Coronal', why: 'Reconstructions only.' },
        { text: 'Horizontal (transverse/axial)', why: 'Correct.' },
        { text: 'Parasagittal', why: 'No.' },
        { text: 'Frontal', why: 'Same as coronal.' },
      ],
      answer: 2,
      explanation: 'Axial = **horizontal**, at right angles to the median and coronal planes.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'By convention, an axial CT image is displayed as if viewed from which direction?',
      choices: [
        { text: 'From above (the head)', why: 'The opposite of the convention.' },
        { text: 'From below (the feet)', why: 'Correct: so the patient\'s left is on the viewer\'s right.' },
        { text: 'From the patient\'s right side', why: 'That is a sagittal view.' },
        { text: 'From behind', why: 'No.' },
        { text: 'It varies by scanner', why: 'The convention is standard.' },
      ],
      answer: 1,
      explanation: 'Sections are **viewed from below**: "a patient\'s left is a doctor\'s right."',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which statement uses "proximal" correctly?',
      choices: [
        { text: 'The wrist is proximal to the elbow', why: 'Distal.' },
        { text: 'The knee is proximal to the hip', why: 'Distal.' },
        { text: 'The arm is proximal to the forearm', why: 'Correct.' },
        { text: 'The fingertips are proximal to the palm', why: 'Distal.' },
        { text: 'The ankle is proximal to the knee', why: 'Distal.' },
      ],
      answer: 2,
      explanation: 'Proximal = **nearer the origin (trunk)**; the arm is proximal to the forearm.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'In anatomical position, the little toe is ____ to the big toe.',
      choices: [
        { text: 'Medial', why: 'The big toe is medial.' },
        { text: 'Lateral', why: 'Correct: farther from the midline.' },
        { text: 'Proximal', why: 'Same level.' },
        { text: 'Superior', why: 'Same level.' },
        { text: 'Deep', why: 'Not depth.' },
      ],
      answer: 1,
      explanation: 'Medial/lateral refer to the **median plane**; the little toe is lateral.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Moving the upper limb away from the side of the body in the coronal plane is:',
      choices: [
        { text: 'Flexion', why: 'Sagittal plane.' },
        { text: 'Abduction', why: 'Correct.' },
        { text: 'Lateral rotation', why: 'Around a long axis.' },
        { text: 'Protraction', why: 'Anterior movement (scapula).' },
        { text: 'Elevation', why: 'Raising the scapula/shoulder.' },
      ],
      answer: 1,
      explanation: '**Abduction** = away from the midline in the coronal plane.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Turning the sole of the foot to face medially is:',
      choices: [
        { text: 'Eversion', why: 'Sole faces laterally.' },
        { text: 'Inversion', why: 'Correct.' },
        { text: 'Dorsiflexion', why: 'Toes up toward the shin.' },
        { text: 'Pronation', why: 'Forearm term (used loosely for the foot).' },
        { text: 'Adduction', why: 'Not the defined term.' },
      ],
      answer: 1,
      explanation: '**Inversion**: sole faces medially. Eversion: sole faces laterally.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Starting in anatomical position, which movement turns the palm to face posteriorly?',
      choices: [
        { text: 'Supination', why: 'Brings the palm forward.' },
        { text: 'Pronation', why: 'Correct: medial rotation of the forearm.' },
        { text: 'Flexion of the wrist', why: 'Bends the wrist, does not turn the palm.' },
        { text: 'Medial rotation of the arm at the shoulder only', why: 'The defined forearm movement is pronation.' },
        { text: 'Opposition', why: 'Thumb movement.' },
      ],
      answer: 1,
      explanation: '**Pronation** = medial rotation of the forearm so the palm faces posteriorly.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Bringing the pad of the thumb to the pad of the little finger is called:',
      choices: [
        { text: 'Adduction', why: 'Part of it, but not the named movement.' },
        { text: 'Flexion', why: 'Part of it, but not the named movement.' },
        { text: 'Opposition', why: 'Correct.' },
        { text: 'Circumduction', why: 'A circle.' },
        { text: 'Retraction', why: 'Posterior movement.' },
      ],
      answer: 2,
      explanation: '**Opposition**: thumb pad to finger pad.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Moving the mandible forward (jutting the chin) is:',
      choices: [
        { text: 'Elevation', why: 'Closing the jaw.' },
        { text: 'Depression', why: 'Opening the jaw.' },
        { text: 'Protraction', why: 'Correct: anterior movement.' },
        { text: 'Retraction', why: 'Posterior movement.' },
        { text: 'Extension', why: 'Not the jaw term.' },
      ],
      answer: 2,
      explanation: 'Protraction = **anteriorly**; retraction = posteriorly.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Studying each body system, such as the circulatory system, throughout the whole body is called:',
      choices: [
        { text: 'Regional anatomy', why: 'One region, all systems.' },
        { text: 'Systemic anatomy', why: 'Correct.' },
        { text: 'Surface anatomy', why: 'Surface projections.' },
        { text: 'Embryology', why: 'Development.' },
        { text: 'Histology', why: 'Microscopic.' },
      ],
      answer: 1,
      explanation: '**Systemic** = one system across the body; **regional** = one region at a time (dissection).',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A first-year resident reviews an abdominal CT. A large homogeneous organ occupies the left side of the image, and the aorta lies just anterior and slightly to the image\'s right of the vertebral body. Which organ is it, and on which side of the patient?',
      choices: [
        { text: 'Spleen; patient\'s left', why: 'Would appear on the image\'s right.' },
        { text: 'Liver; patient\'s right', why: 'Correct: the image\'s left is the patient\'s right.' },
        { text: 'Liver; patient\'s left', why: 'Would mean situs inversus.' },
        { text: 'Stomach; patient\'s right', why: 'Stomach is on the left.' },
        { text: 'Cannot be determined from axial images', why: 'The viewing convention determines it.' },
      ],
      answer: 1,
      explanation: 'Axial images are viewed from the feet: **image left = patient right**. A large organ there is the liver; the aorta sits slightly to the patient\'s left of midline.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 21-year-old basketball player lands on another player\'s foot, rolling the ankle so that the sole turns toward the other foot. He has swelling and tenderness just anterior to the lateral malleolus. Which movement caused the injury, and which ligament is most likely torn?',
      choices: [
        { text: 'Eversion; deltoid ligament', why: 'Eversion injures the medial side.' },
        { text: 'Inversion; anterior talofibular ligament', why: 'Correct.' },
        { text: 'Dorsiflexion; Achilles tendon', why: 'Not the mechanism.' },
        { text: 'Inversion; deltoid ligament', why: 'Deltoid is medial and resists eversion.' },
        { text: 'Plantarflexion; calcaneofibular ligament only', why: 'ATFL is torn first.' },
      ],
      answer: 1,
      explanation: 'Sole toward the midline = **inversion**, usually with plantarflexion: the **ATFL** tears first.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A patient lying supine on the exam table has a laceration on the side of the forearm nearest the thumb, halfway between the elbow and wrist. How should it be documented in anatomical terms?',
      choices: [
        { text: 'Medial forearm, because the patient is lying down', why: 'Terms always assume anatomical position.' },
        { text: 'Lateral (radial) mid-forearm', why: 'Correct: the thumb side is lateral in anatomical position.' },
        { text: 'Posterior forearm', why: 'Thumb side is lateral, not posterior.' },
        { text: 'Proximal arm', why: 'The arm is above the elbow.' },
        { text: 'Inferior forearm', why: 'Not the convention for limbs.' },
      ],
      answer: 1,
      explanation: 'With palms forward, the **thumb is lateral**. The patient\'s actual position does not change the terms.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 45-year-old woman has numbness of the thumb, index and middle fingers at night. She cannot touch the tip of her thumb to the tip of her little finger, and her thenar eminence is flattened. Which movement is lost?',
      choices: [
        { text: 'Adduction of the thumb', why: 'Adductor pollicis is ulnar-innervated.' },
        { text: 'Opposition', why: 'Correct: median-innervated thenar muscles.' },
        { text: 'Supination', why: 'Biceps/supinator.' },
        { text: 'Wrist extension', why: 'Radial nerve.' },
        { text: 'Finger abduction', why: 'Dorsal interossei (ulnar).' },
      ],
      answer: 1,
      explanation: 'Carpal tunnel compresses the **median nerve** → thenar weakness → loss of **opposition**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A 38-year-old felt a pop in the front of the elbow while lifting a heavy box. Turning a screwdriver clockwise with his right hand is now weak. Which movement is weakened?',
      choices: [
        { text: 'Pronation', why: 'Pronator teres/quadratus are intact.' },
        { text: 'Supination', why: 'Correct: the biceps is the strongest supinator.' },
        { text: 'Wrist flexion', why: 'Not biceps.' },
        { text: 'Shoulder abduction', why: 'Deltoid.' },
        { text: 'Elbow extension', why: 'Triceps.' },
      ],
      answer: 1,
      explanation: 'Distal **biceps tendon rupture** weakens **supination** (and elbow flexion).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'During an osteopathic exam, the patient bends the trunk to the right while standing, keeping the shoulders in the same coronal plane. Which movement and plane are being tested?',
      choices: [
        { text: 'Rotation; horizontal plane', why: 'Rotation turns the trunk around a vertical axis.' },
        { text: 'Lateral flexion (sidebending); coronal plane', why: 'Correct.' },
        { text: 'Flexion; sagittal plane', why: 'Forward bending.' },
        { text: 'Abduction; coronal plane', why: 'Limb term.' },
        { text: 'Circumduction; multiple planes', why: 'No circle.' },
      ],
      answer: 1,
      explanation: '**Lateral flexion** of the trunk occurs in the **coronal** plane; OMM calls it sidebending.',
      omm: true,
    },
    {
      id: 'c7',
      stem:
        'A patient\'s note reads: "Stab wound, left anterior chest wall, superficial to the 5th rib, 2 cm lateral to the midclavicular line." The attending wants to know which plane would show the wound tract and the rib on a single CT image. Which is best?',
      choices: [
        { text: 'Median', why: 'The wound is not in the midline.' },
        { text: 'Horizontal (axial)', why: 'Correct: one slice through the 5th-rib level shows the tract from skin to rib.' },
        { text: 'Sagittal through the right midclavicular line', why: 'Wrong side.' },
        { text: 'Coronal through the spine', why: 'Too posterior.' },
        { text: 'No plane can show both', why: 'An axial slice at that level does.' },
      ],
      answer: 1,
      explanation: 'An **axial** slice at the wound level shows depth from **superficial to deep** (skin → rib). Note the precise terms the note used: left, anterior, superficial, lateral.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A child sprains her knee. The examiner describes "flexion of the knee" as the heel moving toward the buttock. A student argues that flexion should always be forward bending. Which explanation is correct?',
      choices: [
        { text: 'The student is right; knee flexion is anterior', why: 'The leg moves posteriorly.' },
        { text: 'Knee flexion is posterior because the lower limb rotates medially during development', why: 'Correct.' },
        { text: 'Knee bending toward the buttock is extension', why: 'It decreases the joint angle: flexion.' },
        { text: 'The knee moves only in the coronal plane', why: 'Sagittal.' },
        { text: 'Flexion is defined by the direction the foot points', why: 'By the change in joint angle.' },
      ],
      answer: 1,
      explanation: 'Flexion = **decreasing the joint angle**. Usually anterior, but the knee (and below) flexes **posteriorly** after limb rotation in development.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
