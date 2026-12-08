// Source: OPP/F26 Soft Tissue- Thoracic and Lumbar .pptx — Eng Huu, DO (15 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const forceSvg = `
<svg viewBox="0 0 680 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Force directions for thoracic and lumbar soft tissue techniques, posterior view">
<style>
.sf-t{fill:var(--ink);font-size:13px;font-weight:700}
.sf-s{fill:var(--muted);font-size:11px}
</style>
<defs><marker id="sfA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="var(--ink)"/></marker></defs>
<g>
<text class="sf-t" x="110" y="26" text-anchor="middle">Prone pressure</text>
<line x1="110" y1="40" x2="110" y2="300" stroke="var(--line)" stroke-width="2" stroke-dasharray="3 6"/>
<rect x="64" y="40" width="30" height="260" rx="10" fill="var(--fill2)" stroke="var(--line)"/>
<rect x="126" y="40" width="30" height="260" rx="10" fill="var(--fill2)" stroke="var(--line)"/>
<circle cx="141" cy="160" r="14" fill="var(--fill4)" stroke="var(--c1)" stroke-width="2"/>
<line x1="150" y1="160" x2="200" y2="140" stroke="var(--c1)" stroke-width="3" marker-end="url(#sfA)"/>
<text class="sf-s" x="110" y="322" text-anchor="middle">thenar/thumb on the FAR gutter;</text>
<text class="sf-s" x="110" y="336" text-anchor="middle">push anterolateral, away from spine</text>
</g>
<g>
<text class="sf-t" x="340" y="26" text-anchor="middle">Counter pressure</text>
<line x1="340" y1="40" x2="340" y2="300" stroke="var(--line)" stroke-width="2" stroke-dasharray="3 6"/>
<rect x="294" y="40" width="30" height="260" rx="10" fill="var(--fill2)" stroke="var(--line)"/>
<rect x="356" y="40" width="30" height="260" rx="10" fill="var(--fill2)" stroke="var(--line)"/>
<line x1="309" y1="200" x2="309" y2="110" stroke="var(--c3)" stroke-width="3" marker-end="url(#sfA)"/>
<line x1="371" y1="120" x2="371" y2="210" stroke="var(--c3)" stroke-width="3" marker-end="url(#sfA)"/>
<text class="sf-s" x="262" y="150" text-anchor="end">fingers</text>
<text class="sf-s" x="262" y="164" text-anchor="end">cephalad</text>
<text class="sf-s" x="402" y="170">fingers</text>
<text class="sf-s" x="402" y="184">caudad</text>
<text class="sf-s" x="340" y="322" text-anchor="middle">anterior + longitudinal pressure</text>
<text class="sf-s" x="340" y="336" text-anchor="middle">toward each set of fingertips</text>
</g>
<g>
<text class="sf-t" x="570" y="26" text-anchor="middle">Lateral recumbent traction</text>
<line x1="540" y1="40" x2="540" y2="300" stroke="var(--line)" stroke-width="2" stroke-dasharray="3 6"/>
<rect x="556" y="40" width="30" height="260" rx="10" fill="var(--fill2)" stroke="var(--line)"/>
<path d="M556 130 Q 610 170 556 210" stroke="var(--c6)" stroke-width="2" fill="none"/>
<line x1="586" y1="170" x2="640" y2="170" stroke="var(--c6)" stroke-width="3" marker-end="url(#sfA)"/>
<text class="sf-s" x="570" y="322" text-anchor="middle">fingerpads hook the UPPER-side muscles;</text>
<text class="sf-s" x="570" y="336" text-anchor="middle">draw laterally like a bowstring</text>
</g>
</svg>`

export default {
  summary: [
    '**Soft tissue technique** is a **direct** technique: rhythmic or sustained **stretching, kneading, inhibitory pressure and traction** applied to muscle and fascia, usually **perpendicular** (lateral stretch) or **parallel** (linear stretch) to the fibers. Use it to **relax hypertonic muscle, improve circulation and lymph flow, and prepare tissue** for other techniques.',
    '**TART tissue texture tells acute from chronic.** **Acute**: warm, sweaty (moist), erythematous, boggy/ropy, rigid, painful. **Chronic**: cool, dry, pale or blanched, atrophic, fibrotic ("ropy"), painful.',
    '**Thoracic prone pressure:** stand on one side, thumb + thenar eminence on the **opposite** paravertebral gutter (between SPs and TPs), push **anterolaterally, away from the spine**, sustained (inhibitory) or intermittent (kneading). **Counter pressure:** one hand fingers **cephalad**, the other **caudad**, push **anterior + toward the fingertips**; start superficial and go deeper as tissue relaxes.',
    '**Lateral recumbent traction:** patient on their side; fingerpads hook the **upper-side** paravertebrals and draw them **laterally like a bowstring**, forearms leveraging on the thorax and hip. Above ~**T9** the cephalad hand blocks the **anterior shoulder** from rolling forward; below T9 both hands work the paraspinals.',
    '**Lumbar prone traction:** cephalad hand on the **sacral base, fingers caudad**; other palm straddles the **lumbar SPs, fingers cephalad**; separate the hands. **Prone pressure with counter leverage:** heel of the hand on the **far** paravertebrals, lift the **far ASIS**, then lower it slowly against resistance (3 distinct steps). **Seated:** patient\'s weight drops onto your arm, rotate toward you, push the far paraspinals **anterolateral**.',
  ],

  sections: [
    {
      id: 'basics',
      title: 'Purpose, evaluation and tissue texture',
      nodes: [
        {
          type: 'list',
          title: 'Purposes of soft tissue treatment (beyond the slides, FOM/Atlas)',
          items: [
            '**Relax hypertonic** muscle and reduce muscle spasm.',
            '**Stretch and increase elasticity** of shortened fascia.',
            'Improve **local circulation** and **venous/lymphatic** drainage.',
            'Provide **general relaxation** and reduce nociceptive input.',
            'Serve as a **diagnostic tool** and **prepare** tissues for other techniques (e.g., before HVLA or MET).',
          ],
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Palpable tissue texture abnormalities (TTA) in somatic dysfunction',
          head: ['**Acute**', '**Chronic**'],
          rows: [
            ['Warm', 'Cool'],
            ['Sweaty (moist)', 'Dry'],
            ['Erythematous', 'Pale or blanched'],
            ['Ropy / boggy', 'Atrophic'],
            ['Rigid', 'Fibrotic (can feel ropy)'],
            ['Painful', 'Painful'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why acute feels different from chronic',
          beyondLecture: true,
          items: [
            '**Acute:** local inflammation and the axon reflex release vasodilators (substance P, CGRP). Sympathetic sudomotor activity rises → **warm, red, moist, boggy** tissue with an active **red reflex**.',
            '**Chronic:** prolonged sympathetic **vasoconstriction** and disuse → **cool, pale, dry**, **atrophic/fibrotic** tissue; the red reflex fades quickly (or blanches).',
          ],
        },
        {
          type: 'list',
          title: 'Evaluation before treating',
          items: [
            'History, ROS, physical exam: **strength, sensation, DTRs, pulses, special tests**.',
            'Osteopathic exam: **observe** skin and static asymmetry; **active** then **passive** ROM (active first in injured patients, children and the elderly); **palpate** for TART and segmental diagnosis.',
            '**Layer-by-layer** palpation: skin → adipose → superficial fascia → muscle → tendons/ligaments → deep fascia → bone → viscera.',
          ],
        },
        { type: 'slide', n: 7, caption: 'Superficial back muscles: know your anatomy.', identify: ['Trapezius', 'Latissimus dorsi', 'Rhomboids'] },
        { type: 'slide', n: 8, caption: 'Intermediate and deep back muscles.', identify: ['Erector spinae columns in the paravertebral gutter', 'Multifidus and rotatores'] },
        {
          type: 'list',
          title: 'Body mechanics for every technique',
          items: [
            'Feet **shoulder-width apart, one foot in front** of the other.',
            'Keep **face, neck, shoulders and upper extremities relaxed**; use body weight, not arm strength.',
            '**Look at and observe** the tissue first; **retest** at the end.',
          ],
        },
      ],
    },

    {
      id: 'thoracic',
      title: 'Thoracic techniques',
      nodes: [
        { type: 'svg', title: 'Force directions (posterior view)', svg: forceSvg },
        {
          type: 'list',
          title: 'Prone pressure / prone pressure with thumb (thoracic and lumbar)',
          ordered: true,
          items: [
            'Patient **prone**, arms off the sides or beside the body.',
            'Stand at the side; place your **thumb and thenar eminence** on the **opposite side** of the spine, in the **paravertebral gutter between the spinous and transverse processes**.',
            'Reinforce with the other hand or place it in tandem along the spine.',
            'Exert **anterolateral** pressure **directed away from the spine**.',
            'Maintain as **sustained inhibitory pressure** or use **intermittent kneading**.',
            'Repeat at various levels; **retest**.',
            '"With thumb": the same, but focus pressure through the **thumbs** in addition to thenar and hypothenar regions.',
          ],
        },
        { type: 'slide', n: 10, caption: 'Prone pressure / prone pressure with thumb.', identify: ['Thenar eminence in the far paravertebral gutter', 'Force anterolateral, away from the spine'] },
        {
          type: 'list',
          title: 'Thoracic prone pressure with counter pressure',
          ordered: true,
          items: [
            'Patient **prone**.',
            'One hand on one side of the spine with **fingers pointing cephalad**; the other hand on the other side with **fingers pointing caudad**.',
            'Exert **simultaneous anterior and longitudinal** pressure (toward your fingertips). Adjust to tissue compliance, condition and tolerance.',
            'Use a **repetitive traction** motion until the tissues relax.',
            'Start **superficial** and progress **deeper** as the superficial tissues relax. **Retest.**',
          ],
        },
        { type: 'slide', n: 11, caption: 'Thoracic prone pressure with counter pressure.', identify: ['Hands on opposite sides pointing cephalad and caudad'] },
        {
          type: 'list',
          title: 'Thoracic and lumbar lateral recumbent traction',
          ordered: true,
          items: [
            'Patient **lateral recumbent**, lower arm supporting the head if there is no pillow; you **face the patient**.',
            'Grasp the **upper-side** paravertebral muscles just lateral to the spinous processes with your **finger pads**.',
            'Draw them **laterally (and cephalad/caudad) away from the spine**, like drawing back a **bowstring**, until resistance.',
            'Rest your **forearms on the thorax and hip** as levers; apply lateral traction until the tissues relax, then slowly release.',
            'Mid and upper thoracic: the **cephalad hand braces the anterior glenohumeral region** so the shoulder doesn\'t roll forward. From about **T9** down, use **both hands** on the paraspinals.',
            'Repeat until the tissues relax; **retest**.',
          ],
        },
        { type: 'slide', n: 12, caption: 'Lateral recumbent traction: hand placement moving down the spine.', identify: ['Finger pads hooking the upper-side paraspinals', 'Forearms leveraging on thorax and hip'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Prone trapezius traction',
          text: 'Listed in the objectives but not detailed on the slides; see the Atlas of Osteopathic Techniques, ch. 7, and the Canvas videos.',
        },
      ],
    },

    {
      id: 'lumbar',
      title: 'Lumbar and seated techniques',
      nodes: [
        {
          type: 'list',
          title: 'Lumbar prone traction',
          ordered: true,
          items: [
            'Patient **prone**; stand at the side.',
            '**Cephalad hand over the sacral base**, fingers pointing **caudad**.',
            'Other palm **straddles the lumbar spinous processes**, fingers pointing **cephalad**.',
            'Exert a **mild separating** (traction) force in the direction the fingers point; intermittent or sustained.',
            'Option: the cephalad hand may sit on **one side** of the spinous processes. Repeat; **retest**.',
          ],
        },
        { type: 'slide', n: 13, caption: 'Lumbar prone traction.', identify: ['Hand on the sacral base pointing caudad', 'Hand straddling the lumbar SPs pointing cephalad'] },
        {
          type: 'list',
          title: 'Lumbar prone pressure with counter leverage (3 distinct steps)',
          ordered: true,
          items: [
            'Heel of your **cephalad** hand on the lumbar paravertebrals on the **contralateral (far)** side.',
            'Your **caudad** hand grasps the **contralateral ASIS** and **lifts it toward the ceiling**.',
            'Apply **anterior and lateral** force to stretch the paravertebrals like a **bowstring**; hold the stretch with the cephalad hand.',
            'Let the **ASIS return** to the table **slowly**, resisting gently with the caudad hand.',
            'Repeat as needed; **retest**.',
          ],
        },
        { type: 'slide', n: 14, caption: 'Lumbar prone pressure with counter leverage.', identify: ['Heel of hand on the far paraspinals', 'Lifting the far ASIS'] },
        {
          type: 'list',
          title: 'Seated thoracic and lumbar soft tissue',
          ordered: true,
          items: [
            'Patient **seated**; you stand **behind**, on the side **opposite** the side to be treated.',
            'Patient puts the **treatment-side hand behind the neck**; the opposite hand grasps that **elbow**.',
            'Reach **under the near axilla** and grasp the patient\'s **far arm** just proximal to the elbow.',
            'Place the **heel of your posterior hand** on the paravertebral muscles on the **contralateral (far)** side.',
            'Patient lets their **weight drop forward** onto your arm; **rotate** them **toward you** with your anterior hand.',
            'Posterior hand pushes the paravertebrals **laterally and anteriorly**, away from the spine. Repeat; **retest**.',
          ],
        },
        { type: 'slide', n: 15, caption: 'Seated thoracic and lumbar soft tissue.', identify: ['Physician\'s arm under the axilla', 'Heel of hand on the far paraspinals'] },
      ],
    },

    {
      id: 'safety',
      title: 'Indications and contraindications',
      beyondLecture: true,
      nodes: [
        {
          type: 'table',
          head: ['Indications', 'Relative contraindications'],
          rows: [
            ['TART findings with **hypertonic, ropy or boggy** paraspinals', '**Acute** strain/sprain or fresh injury in the area'],
            ['Preparing tissue before MET/HVLA', '**Fracture**, **osteoporosis**, **bleeding disorder/anticoagulation** (bruising)'],
            ['Pain or stress-related muscle tension', '**Skin** infection, wound, burn or tumor at the site'],
            ['Improving lymph/venous return', '**DVT** in the area; patient can\'t tolerate pressure'],
          ],
          caption: 'Soft tissue is **direct**: it engages the tissue barrier. Use lighter pressure in acute or frail patients.',
        },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'Which tissue texture finding suggests an ACUTE somatic dysfunction?',
      choices: [
        { text: 'Cool and dry', why: 'Chronic.' },
        { text: 'Warm, moist and erythematous', why: 'Correct.' },
        { text: 'Pale and atrophic', why: 'Chronic.' },
        { text: 'Fibrotic and blanched', why: 'Chronic.' },
        { text: 'Painless', why: 'Both are typically painful.' },
      ],
      answer: 1,
      explanation: 'Acute: **warm, sweaty, erythematous, ropy/boggy, rigid, painful**. Chronic: **cool, dry, pale, atrophic, fibrotic**.',
      omm: true,
    },
    {
      id: 'f2',
      stem: 'In thoracic prone pressure, where are the thumb and thenar eminence placed, and in which direction is force applied?',
      choices: [
        { text: 'Same side of the spine on the spinous processes; straight down', why: 'Not on the SPs and not the near side.' },
        { text: 'Opposite side, in the gutter between SPs and TPs; anterolateral, away from the spine', why: 'Correct.' },
        { text: 'On the ribs at the angle; medial', why: 'No.' },
        { text: 'On the transverse processes; cephalad', why: 'No.' },
        { text: 'On the scapula; caudad', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Opposite paravertebral gutter; **anterolateral force away from the spine**, sustained or kneading.',
      omm: true,
    },
    {
      id: 'f3',
      stem: 'In thoracic prone pressure with counter pressure, how are the hands positioned?',
      choices: [
        { text: 'Both hands pointing cephalad on the same side', why: 'No.' },
        { text: 'One hand on each side; one points cephalad, the other caudad, pressing anterior and toward the fingertips', why: 'Correct.' },
        { text: 'Hands stacked on the spinous processes', why: 'No.' },
        { text: 'One hand on the ASIS', why: 'Lumbar counter leverage.' },
        { text: 'Fingerpads hooking the paraspinals laterally', why: 'Lateral recumbent traction.' },
      ],
      answer: 1,
      explanation: 'Fingers **cephalad** on one side, **caudad** on the other; **anterior + longitudinal** pressure.',
      omm: true,
    },
    {
      id: 'f4',
      stem: 'During thoracic lateral recumbent traction, what does the cephalad hand do in the mid and upper thoracic region?',
      choices: [
        { text: 'Lifts the ASIS', why: 'Lumbar counter leverage.' },
        { text: 'Braces the anterior glenohumeral region so the shoulder doesn\'t roll forward', why: 'Correct.' },
        { text: 'Pushes the spinous processes', why: 'No.' },
        { text: 'Holds the occiput', why: 'No.' },
        { text: 'Nothing; both hands always work the paraspinals', why: 'Only below about T9.' },
      ],
      answer: 1,
      explanation: 'Above ~**T9** the cephalad hand counters the anterior shoulder; below it, both hands work the paraspinals.',
      omm: true,
    },
    {
      id: 'f5',
      stem: 'In lumbar prone traction, where is the cephalad hand placed?',
      choices: [
        { text: 'On the lower thoracic spine, fingers cephalad', why: 'The cephalad hand is on the sacrum, fingers caudad.' },
        { text: 'Over the sacral base, fingers pointing caudad', why: 'Correct.' },
        { text: 'On the far ASIS', why: 'Counter leverage.' },
        { text: 'On the iliac crest', why: 'No.' },
        { text: 'Under the axilla', why: 'Seated technique.' },
      ],
      answer: 1,
      explanation: 'Sacral base (fingers **caudad**) + palm straddling lumbar SPs (fingers **cephalad**) → separate.',
      omm: true,
    },
    {
      id: 'f6',
      stem: 'In lumbar prone pressure with counter leverage, which landmark does the caudad hand lift?',
      choices: [
        { text: 'The near ASIS', why: 'The contralateral (far) ASIS.' },
        { text: 'The contralateral (far) ASIS', why: 'Correct.' },
        { text: 'The ischial tuberosity', why: 'No.' },
        { text: 'The greater trochanter', why: 'No.' },
        { text: 'The PSIS', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Heel of the cephalad hand on the **far** paraspinals; caudad hand lifts the **far ASIS**, then lowers it slowly.',
      omm: true,
    },
    {
      id: 'f7',
      stem: 'How many distinct steps does lumbar prone pressure with counter leverage have, per the lecture?',
      choices: [
        { text: 'One', why: 'No.' },
        { text: 'Two', why: 'No.' },
        { text: 'Three', why: 'Correct.' },
        { text: 'Five', why: 'No.' },
        { text: 'Seven', why: 'That is Spencer.' },
      ],
      answer: 2,
      explanation: 'Lecture: performed as **3 distinct steps**: lift the ASIS, stretch the paraspinals, slowly lower against resistance.',
      omm: true,
    },
    {
      id: 'f8',
      stem: 'In seated thoracic/lumbar soft tissue, where does the physician stand?',
      choices: [
        { text: 'In front of the patient', why: 'No.' },
        { text: 'Behind, on the side opposite the side being treated', why: 'Correct.' },
        { text: 'Behind, on the same side as the side being treated', why: 'Opposite side.' },
        { text: 'At the head of the table', why: 'No.' },
        { text: 'Kneeling at the side', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Stand **behind**, on the side **opposite** the treated side; reach under the near axilla to grasp the far arm.',
      omm: true,
    },
    {
      id: 'f9',
      stem: 'Which tissue texture is characteristic of CHRONIC somatic dysfunction?',
      choices: [
        { text: 'Boggy and warm', why: 'Acute.' },
        { text: 'Erythematous', why: 'Acute.' },
        { text: 'Cool, dry and atrophic or fibrotic', why: 'Correct.' },
        { text: 'Sweaty', why: 'Acute.' },
        { text: 'Edematous and hot', why: 'Acute.' },
      ],
      answer: 2,
      explanation: 'Chronic: **cool, dry, pale/blanched, atrophic, fibrotic (ropy)**.',
      omm: true,
    },
    {
      id: 'f10',
      stem: 'When using counter pressure, how should pressure depth progress?',
      choices: [
        { text: 'Start deep, then lighten', why: 'Reversed.' },
        { text: 'Start superficial and add pressure as the superficial tissues relax', why: 'Correct.' },
        { text: 'Constant maximal pressure', why: 'No.' },
        { text: 'Pressure doesn\'t matter', why: 'Adjust to compliance and tolerance.' },
        { text: 'Only use thrusts', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Begin **superficial**, progress **deeper** as tissue relaxes; adjust to compliance, condition and tolerance.',
      omm: true,
    },
    {
      id: 'f11',
      stem: 'Soft tissue technique is classified as which type of technique?',
      choices: [
        { text: 'Indirect', why: 'No.' },
        { text: 'Direct', why: 'Correct.' },
        { text: 'Either, like MFR', why: 'The lecture chart places it on the direct side.' },
        { text: 'Combined only', why: 'No.' },
        { text: 'Neither', why: 'No.' },
      ],
      answer: 1,
      explanation: 'On the Principles of MFR chart, **soft tissue is direct**.',
      omm: true,
    },
    {
      id: 'f12',
      stem: 'In lateral recumbent traction, which side\'s paravertebral muscles are treated?',
      choices: [
        { text: 'The side against the table', why: 'You treat the upper side.' },
        { text: 'The upper side', why: 'Correct.' },
        { text: 'Both at once', why: 'No.' },
        { text: 'Only the abdominal muscles', why: 'No.' },
        { text: 'Only the trapezius', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Grasp the **upper-side** paraspinals just lateral to the SPs and draw them laterally.',
      omm: true,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 32-year-old warehouse worker strained his low back lifting yesterday. T 36.9 °C, BP 128/80 mm Hg. Left L2–L4 paraspinals are warm, moist, boggy and tender. Which description fits?',
      choices: [
        { text: 'Chronic somatic dysfunction', why: 'Findings are acute.' },
        { text: 'Acute somatic dysfunction', why: 'Correct.' },
        { text: 'Normal tissue', why: 'Abnormal.' },
        { text: 'Viscerosomatic reflex from the heart', why: 'Wrong levels and history.' },
        { text: 'Atrophic myopathy', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Warm, moist, boggy, tender** = **acute** TTA. Choose gentle, lighter soft tissue in the acute phase.',
      omm: true,
    },
    {
      id: 'c2',
      stem:
        'A 64-year-old woman with 10 years of mid-back stiffness has cool, dry, pale paraspinal skin from T4–T8 with thin, fibrotic, ropy underlying muscle. Which findings indicate this is chronic?',
      choices: [
        { text: 'Cool, dry, pale and fibrotic', why: 'Correct.' },
        { text: 'Warm, red and boggy', why: 'Acute.' },
        { text: 'Edematous and sweaty', why: 'Acute.' },
        { text: 'No TTA at all', why: 'There are TTA.' },
        { text: 'Rigid and erythematous', why: 'Acute.' },
      ],
      answer: 0,
      explanation: 'Chronic: **cool, dry, pale/blanched, atrophic, fibrotic**.',
      omm: true,
    },
    {
      id: 'c3',
      stem:
        'A student performs prone pressure for right thoracic paraspinal hypertonicity. She stands on the patient\'s right and pushes down on the right paraspinals toward the table. Her attending corrects her. What is the correct setup?',
      choices: [
        { text: 'Stand on the left and push anterolaterally on the right paraspinals, away from the spine', why: 'Correct.' },
        { text: 'Stand on the right and pull the paraspinals medially', why: 'No.' },
        { text: 'Press directly on the spinous processes', why: 'No.' },
        { text: 'Use a thrust', why: 'Not soft tissue.' },
        { text: 'Push cephalad only', why: 'That is the counter pressure variant.' },
      ],
      answer: 0,
      explanation: 'Contact the **opposite** side\'s gutter and push **anterolateral, away from the spine**.',
      omm: true,
    },
    {
      id: 'c4',
      stem:
        'A 70-year-old man with severe kyphosis, a painful shoulder and difficulty lying prone needs paraspinal soft tissue from T2 to T12. Which technique best fits his limitations?',
      choices: [
        { text: 'Prone pressure with counter pressure', why: 'He can\'t lie prone.' },
        { text: 'Lateral recumbent traction, bracing the anterior shoulder above T9', why: 'Correct.' },
        { text: 'Lumbar prone traction', why: 'Wrong region and position.' },
        { text: 'HVLA', why: 'Not soft tissue.' },
        { text: 'Lumbar counter leverage', why: 'Wrong region and prone.' },
      ],
      answer: 1,
      explanation: '**Lateral recumbent** avoids prone; above **T9** the cephalad hand braces the shoulder.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'During lumbar counter leverage, a student lifts the far ASIS and then lets it drop back to the table quickly. The patient winces. What should she change?',
      choices: [
        { text: 'Lift the near ASIS instead', why: 'The far ASIS is correct.' },
        { text: 'Slow the return of the ASIS with firm but gentle resistance while maintaining the paraspinal stretch', why: 'Correct.' },
        { text: 'Add a thrust at the end', why: 'No.' },
        { text: 'Remove the cephalad hand', why: 'It maintains the stretch.' },
        { text: 'Stand on the same side', why: 'Position is fine.' },
      ],
      answer: 1,
      explanation: 'The ASIS should return **slowly**, controlled by the caudad hand, while the cephalad hand holds the **bowstring** stretch.',
      omm: true,
    },
    {
      id: 'c6',
      stem:
        'A 45-year-old on warfarin (INR 3.1) has thoracic paraspinal spasm. Vitals are normal. Which soft tissue approach is most appropriate?',
      choices: [
        { text: 'Deep vigorous kneading', why: 'Bruising risk.' },
        { text: 'Light, gentle pressure (or an indirect technique) with attention to bruising', why: 'Correct.' },
        { text: 'No treatment ever on anticoagulation', why: 'Relative, not absolute.' },
        { text: 'HVLA', why: 'Not soft tissue and higher risk.' },
        { text: 'Full-body-weight prone pressure', why: 'Too forceful.' },
      ],
      answer: 1,
      explanation: 'Anticoagulation is a **relative** contraindication: use **lighter** force or an indirect method.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 25-year-old with right lumbar paraspinal tightness is seated because he can\'t tolerate lying down after a long flight. The physician stands behind him on the left. Which description of the rest of the setup is correct?',
      choices: [
        { text: 'Patient\'s right hand behind his neck, left hand holds the right elbow; physician reaches under the left axilla to grasp the right arm; heel of the posterior hand on the right paraspinals; rotate toward the physician and push anterolateral', why: 'Correct.' },
        { text: 'Physician on the right pushes the right paraspinals medially', why: 'Wrong side and direction.' },
        { text: 'Patient lies prone', why: 'He is seated.' },
        { text: 'Physician thrusts at L3', why: 'Not soft tissue.' },
        { text: 'Patient\'s hands on the knees; no rotation', why: 'Incomplete.' },
      ],
      answer: 0,
      explanation: 'Seated: stand **opposite** the treated side; patient\'s treatment-side hand behind the neck; reach under the near axilla to the far arm; **rotate toward you** and push the far paraspinals **anterolaterally**.',
      omm: true,
    },
    {
      id: 'c8',
      stem:
        'Before HVLA to a T6 somatic dysfunction, a physician first applies prone pressure until the paraspinal hypertonicity decreases. What is the main reason for doing soft tissue first?',
      choices: [
        { text: 'Soft tissue is the definitive treatment for all SD', why: 'No.' },
        { text: 'It relaxes hypertonic tissue, making the subsequent technique more comfortable and effective', why: 'Correct.' },
        { text: 'It is legally required', why: 'No.' },
        { text: 'It diagnoses fractures', why: 'No.' },
        { text: 'It replaces the need to retest', why: 'Always retest.' },
      ],
      answer: 1,
      explanation: 'Soft tissue **prepares** the area by reducing hypertonicity, so later techniques work better.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
