// Source: OPP/22 Things to Know Now and Forever OPP.pdf — collected by John Jones, DO (1-page handout)
// Content marked beyondLecture is board-standard material not on the handout.

const timelineSvg = `
<svg viewBox="0 0 680 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Osteopathic history timeline: 1874, 1892, 1896, 1973">
<style>
.tl-y{fill:var(--ink);font-size:18px;font-weight:700}
.tl-s{fill:var(--muted);font-size:11px}
.tl-b{fill:var(--ink);font-size:12px;font-weight:700}
</style>
<line x1="40" y1="70" x2="640" y2="70" stroke="var(--line)" stroke-width="4" stroke-linecap="round"/>
<g>
<circle cx="80" cy="70" r="10" fill="var(--c1)"/>
<text class="tl-y" x="80" y="44" text-anchor="middle" fill="var(--c1)">1874</text>
<text class="tl-b" x="80" y="104" text-anchor="middle">Still "discovers"</text>
<text class="tl-b" x="80" y="120" text-anchor="middle">osteopathy</text>
<text class="tl-s" x="80" y="140" text-anchor="middle">Andrew Taylor Still,</text>
<text class="tl-s" x="80" y="154" text-anchor="middle">MD, DO</text>
</g>
<g>
<circle cx="260" cy="70" r="10" fill="var(--c3)"/>
<text class="tl-y" x="260" y="44" text-anchor="middle" fill="var(--c3)">1892</text>
<text class="tl-b" x="260" y="104" text-anchor="middle">First school</text>
<text class="tl-s" x="260" y="124" text-anchor="middle">American School of</text>
<text class="tl-s" x="260" y="138" text-anchor="middle">Osteopathy</text>
<text class="tl-s" x="260" y="152" text-anchor="middle">Kirksville, Missouri</text>
</g>
<g>
<circle cx="430" cy="70" r="10" fill="var(--c6)"/>
<text class="tl-y" x="430" y="44" text-anchor="middle" fill="var(--c6)">1896</text>
<text class="tl-b" x="430" y="104" text-anchor="middle">First state license</text>
<text class="tl-s" x="430" y="124" text-anchor="middle">VERMONT</text>
</g>
<g>
<circle cx="600" cy="70" r="10" fill="var(--c5)"/>
<text class="tl-y" x="600" y="44" text-anchor="middle" fill="var(--c5)">1973</text>
<text class="tl-b" x="600" y="104" text-anchor="middle">Last state to license</text>
<text class="tl-b" x="600" y="120" text-anchor="middle">osteopathic medicine</text>
<text class="tl-s" x="600" y="140" text-anchor="middle">MISSISSIPPI</text>
</g>
</svg>`

const modelsSvg = `
<svg viewBox="0 0 680 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five models of somatic function and dysfunction">
<style>
.md-t{fill:var(--ink);font-size:13px;font-weight:700}
.md-s{fill:var(--muted);font-size:10.5px}
.md-c{fill:var(--ink);font-size:13px;font-weight:700}
</style>
<circle cx="340" cy="126" r="54" fill="var(--fill1)" stroke="var(--c5)" stroke-width="2"/>
<text class="md-c" x="340" y="122" text-anchor="middle">The patient</text>
<text class="md-s" x="340" y="138" text-anchor="middle">body · mind · spirit</text>
<g>
<rect x="10" y="10" width="200" height="66" rx="10" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<text class="md-t" x="110" y="34" text-anchor="middle" fill="var(--c1)">1 Biomechanical</text>
<text class="md-s" x="110" y="54" text-anchor="middle">posture, motion, structure</text>
</g>
<g>
<rect x="470" y="10" width="200" height="66" rx="10" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2"/>
<text class="md-t" x="570" y="34" text-anchor="middle" fill="var(--c3)">2 Respiratory-Circulatory</text>
<text class="md-s" x="570" y="54" text-anchor="middle">breathing, blood, lymph flow</text>
</g>
<g>
<rect x="10" y="176" width="200" height="66" rx="10" fill="var(--fill4)" stroke="var(--c6)" stroke-width="2"/>
<text class="md-t" x="110" y="200" text-anchor="middle" fill="var(--c6)">3 Neurologic</text>
<text class="md-s" x="110" y="220" text-anchor="middle">autonomic, reflexes, pain</text>
</g>
<g>
<rect x="470" y="176" width="200" height="66" rx="10" fill="var(--fill2)" stroke="var(--c2)" stroke-width="2"/>
<text class="md-t" x="570" y="200" text-anchor="middle" fill="var(--c2)">4 Metabolic-Energy</text>
<text class="md-s" x="570" y="220" text-anchor="middle">energy use, nutrition, immunity</text>
</g>
<g>
<rect x="240" y="190" width="200" height="52" rx="10" fill="var(--fill3)" stroke="var(--c4)" stroke-width="2"/>
<text class="md-t" x="340" y="212" text-anchor="middle" fill="var(--c4)">5 Behavioral</text>
<text class="md-s" x="340" y="230" text-anchor="middle">psychosocial, habits</text>
</g>
<line x1="210" y1="60" x2="292" y2="100" stroke="var(--line)" stroke-width="1.5"/>
<line x1="470" y1="60" x2="388" y2="100" stroke="var(--line)" stroke-width="1.5"/>
<line x1="210" y1="192" x2="292" y2="152" stroke="var(--line)" stroke-width="1.5"/>
<line x1="470" y1="192" x2="388" y2="152" stroke="var(--line)" stroke-width="1.5"/>
<line x1="340" y1="180" x2="340" y2="190" stroke="var(--line)" stroke-width="1.5"/>
</svg>`

export default {
  summary: [
    '**History:** osteopathy was founded by **Andrew Taylor Still, MD, DO**, who said he discovered it in **1874**. The first school, the **American School of Osteopathy**, opened in **1892** in **Kirksville, Missouri**. **Vermont** was the first state to license osteopathy (**1896**); **Mississippi** was the last to license osteopathic medicine (**1973**).',
    '**Philosophy in five words:** "**Seek health in your patients.**" Still\'s "**the rule of the artery is supreme**" sums up the circulatory basis of his thinking.',
    '**The four tenets (know them word for word):** (1) The human being is a **dynamic unit of function** (body, mind and spirit). (2) The body possesses **self-regulatory mechanisms** that are **self-healing** in nature. (3) **Structure and function are interrelated** at all levels. (4) **Rational treatment is based on these principles.**',
    '**OMT basics:** the two most common complaints that suggest OMT are **pain** and **restriction of motion**. In somatic dysfunction, **muscle length and tension** and **joint surface apposition** are set to pathological values, and they are the first gross values that OMT resets.',
    '**Five models of somatic function and dysfunction:** **Biomechanical, Respiratory-Circulatory, Neurologic, Metabolic-Energy, Behavioral**.',
  ],

  sections: [
    {
      id: 'history',
      title: 'Osteopathic history (items 1–5, 16–17)',
      nodes: [
        { type: 'svg', title: 'Timeline', svg: timelineSvg },
        {
          type: 'table',
          head: ['#', 'Question', 'Answer'],
          rows: [
            ['1', 'Founder of the osteopathic profession', '**Andrew Taylor Still, MD, DO**'],
            ['2', 'Year he said he discovered osteopathy', '**1874**'],
            ['3', 'First osteopathic medical school', '**American School of Osteopathy**'],
            ['4', 'Year founded', '**1892**'],
            ['5', 'Where', '**Kirksville, Missouri**'],
            ['16', 'First state to license osteopathy', '**Vermont, 1896**'],
            ['17', 'Last state to license osteopathic medicine', '**Mississippi, 1973**'],
          ],
          caption: 'Mississippi being last is worth remembering at a Mississippi school.',
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Keeping the dates straight',
          items: [
            '**74 → 92 → 96**: discover, school, first license (Vermont).',
            'Anchor on "**the school came 18 years after the discovery**" and "**licensure 4 years after the school**".',
            'Last state: **Mississippi 1973**, almost a full century after 1874.',
          ],
        },
      ],
    },

    {
      id: 'philosophy',
      title: 'Philosophy and the four tenets (items 6–10, 15)',
      nodes: [
        {
          type: 'callout',
          variant: 'boards',
          title: 'Osteopathic philosophy in about five words',
          text: '**"Seek health in your patients."** The focus is on finding and supporting health, not only on naming disease.',
        },
        {
          type: 'list',
          title: 'The four tenets (word for word)',
          ordered: true,
          items: [
            'The human being is a **dynamic unit of function** (body, mind and spirit).',
            'The body possesses **self-regulatory mechanisms** that are **self-healing** in nature.',
            '**Structure and function are interrelated** at all levels.',
            '**Rational treatment is based on these principles.**',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'If asked for the last tenet on its own',
          text: '"Rational treatment is based on knowledge of **body unity**, its **self-regulatory, self-healing mechanisms**, and that **structure and function are interrelated at all levels**." (It restates the first three.)',
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: '"The rule of the artery is supreme"',
          items: [
            'Still\'s point: tissues stay healthy only when **blood can reach them and drain away**.',
            'Somatic dysfunction that impedes arterial supply, venous return or lymph flow impairs the tissue\'s ability to heal itself.',
            'This idea is the root of the **respiratory-circulatory model** and of lymphatic OMT.',
          ],
        },
      ],
    },

    {
      id: 'omt',
      title: 'Why patients need OMT (items 11–14)',
      nodes: [
        {
          type: 'table',
          head: ['#', 'Question', 'Answer'],
          rows: [
            ['11–12', 'The two most common complaints that suggest OMT', '**Pain** and **restriction of motion**'],
            ['13–14', 'The two muscle/bone values set to pathological levels in somatic dysfunction, and the first gross values OMT resets', '**Muscle length and tension**; **joint surface apposition**'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why those two values',
          items: [
            'Somatic dysfunction is held by **altered muscle length/tension** (hypertonic, shortened muscle from facilitated reflexes) and **altered joint apposition** (facets held in a non-neutral position).',
            'OMT works on exactly these: MET, counterstrain and soft tissue reset **muscle length and tone**; articulatory and HVLA restore **joint apposition**. Function (motion, circulation, comfort) follows.',
          ],
        },
      ],
    },

    {
      id: 'models',
      title: 'Five models of somatic function and dysfunction (items 18–22)',
      nodes: [
        { type: 'svg', title: 'The five models', svg: modelsSvg },
        {
          type: 'table',
          head: ['Model', 'Focus', 'Example of OMT aimed at it'],
          rows: [
            ['**Biomechanical**', 'Posture, motion, structural integration', 'Treat somatic dysfunction to restore motion and balance', ],
            ['**Respiratory-Circulatory**', 'Breathing mechanics; arterial, venous and lymphatic flow', 'Thoracic inlet release, diaphragm doming, lymphatic pumps'],
            ['**Neurologic**', 'Autonomic balance, reflexes, pain', 'Rib raising (sympathetic), suboccipital release (parasympathetic)'],
            ['**Metabolic-Energy**', 'Energy expenditure, nutrition, immune and endocrine function', 'Reduce wasted energy from restricted motion; support immunity'],
            ['**Behavioral**', 'Psychological, social and lifestyle factors', 'Address stress, habits, education alongside OMT'],
          ],
          caption: 'The "Focus" and "Example" columns summarize standard OPP teaching; the handout lists only the five names.',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Remember the five',
          text: '"**B**ig **R**ed **N**urses **M**ake **B**eds": **B**iomechanical, **R**espiratory-circulatory, **N**eurologic, **M**etabolic-energy, **B**ehavioral.',
        },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'Who founded the osteopathic medical profession?',
      choices: [
        { text: 'William Garner Sutherland, DO', why: 'Founder of cranial osteopathy.' },
        { text: 'Andrew Taylor Still, MD, DO', why: 'Correct.' },
        { text: 'Fred Mitchell Sr., DO', why: 'Muscle energy.' },
        { text: 'Lawrence Jones, DO', why: 'Counterstrain.' },
        { text: 'J. Martin Littlejohn, DO', why: 'Founded osteopathy in Britain, not the profession.' },
      ],
      answer: 1,
      explanation: '**Andrew Taylor Still, MD, DO** founded osteopathy (discovered, by his account, in **1874**).',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'In what year did Still say he discovered osteopathy?',
      choices: [
        { text: '1864', why: 'Too early.' },
        { text: '1874', why: 'Correct.' },
        { text: '1892', why: 'First school.' },
        { text: '1896', why: 'Vermont license.' },
        { text: '1917', why: 'No.' },
      ],
      answer: 1,
      explanation: '**1874**: discovery. 1892: first school. 1896: first state license (Vermont).',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'The first osteopathic medical school was founded in what year and place?',
      choices: [
        { text: '1874, Baldwin City, Kansas', why: 'Wrong year and place.' },
        { text: '1892, Kirksville, Missouri', why: 'Correct: American School of Osteopathy.' },
        { text: '1896, Burlington, Vermont', why: 'Vermont licensed first, but the school wasn\'t there.' },
        { text: '1898, Philadelphia, Pennsylvania', why: 'No.' },
        { text: '1973, Hattiesburg, Mississippi', why: 'No.' },
      ],
      answer: 1,
      explanation: '**American School of Osteopathy, 1892, Kirksville, Missouri**.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which state was first to license the practice of osteopathy, and when?',
      choices: [
        { text: 'Missouri, 1892', why: 'School founding, not licensure.' },
        { text: 'Vermont, 1896', why: 'Correct.' },
        { text: 'Mississippi, 1973', why: 'Last state.' },
        { text: 'California, 1962', why: 'No.' },
        { text: 'Kansas, 1874', why: 'No.' },
      ],
      answer: 1,
      explanation: 'First: **Vermont (1896)**. Last: **Mississippi (1973)**.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which was the last state to license the practice of osteopathic medicine?',
      choices: [
        { text: 'Vermont', why: 'First.' },
        { text: 'California', why: 'No.' },
        { text: 'Mississippi', why: 'Correct (1973).' },
        { text: 'Missouri', why: 'No.' },
        { text: 'New York', why: 'No.' },
      ],
      answer: 2,
      explanation: '**Mississippi, 1973**.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which phrase best expresses osteopathic philosophy in about five words?',
      choices: [
        { text: 'Find it, fix it, leave it alone', why: 'A Still saying about technique, not the five-word philosophy on this list.' },
        { text: 'Seek health in your patients', why: 'Correct.' },
        { text: 'Treat the symptom, not the cause', why: 'Opposite.' },
        { text: 'Structure determines disease', why: 'Incomplete.' },
        { text: 'The rule of the artery is supreme', why: 'Item 15, a different principle.' },
      ],
      answer: 1,
      explanation: '"**Seek health in your patients.**"',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which is the exact wording of an osteopathic tenet?',
      choices: [
        { text: 'The body is a machine that can be repaired', why: 'Not a tenet.' },
        { text: 'The body possesses self-regulatory mechanisms that are self-healing in nature', why: 'Correct.' },
        { text: 'Disease is caused only by spinal lesions', why: 'No.' },
        { text: 'Medication should be avoided', why: 'No.' },
        { text: 'Structure governs function only in the spine', why: '"At all levels."' },
      ],
      answer: 1,
      explanation: 'Tenets: dynamic **unit of function**; **self-regulatory, self-healing**; **structure and function interrelated at all levels**; **rational treatment based on these principles**.',
      omm: false,
    },
    {
      id: 'f8',
      stem: '"The rule of the artery is ____."',
      choices: [
        { text: 'absolute', why: 'Not Still\'s word.' },
        { text: 'supreme', why: 'Correct.' },
        { text: 'primary', why: 'No.' },
        { text: 'universal', why: 'No.' },
        { text: 'fundamental', why: 'No.' },
      ],
      answer: 1,
      explanation: '"The rule of the artery is **supreme**."',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'What are the two most common presenting complaints that may indicate a need for OMT?',
      choices: [
        { text: 'Fever and fatigue', why: 'Not on the list.' },
        { text: 'Pain and restriction of motion', why: 'Correct.' },
        { text: 'Weakness and numbness', why: 'Neuro complaints; not the answer.' },
        { text: 'Edema and erythema', why: 'No.' },
        { text: 'Headache and nausea', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Items 11–12: **pain** and **restriction of motion**.',
      omm: true,
    },
    {
      id: 'f10',
      stem: 'Which two values in muscles and bones are set to pathological levels in somatic dysfunction and are the first gross values reset by OMT?',
      choices: [
        { text: 'Bone density and muscle mass', why: 'No.' },
        { text: 'Muscle length and tension; joint surface apposition', why: 'Correct.' },
        { text: 'Nerve conduction velocity and reflex speed', why: 'No.' },
        { text: 'Skin temperature and moisture', why: 'TART findings, not these values.' },
        { text: 'Blood pressure and heart rate', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Items 13–14: **muscle length and tension** and **joint surface apposition**.',
      omm: true,
    },
    {
      id: 'f11',
      stem: 'Which is NOT one of the five models of somatic function and dysfunction?',
      choices: [
        { text: 'Biomechanical', why: 'One of the five.' },
        { text: 'Respiratory-Circulatory', why: 'One of the five.' },
        { text: 'Genetic', why: 'Correct: not a model.' },
        { text: 'Metabolic-Energy', why: 'One of the five.' },
        { text: 'Behavioral', why: 'One of the five.' },
      ],
      answer: 2,
      explanation: 'The five: **Biomechanical, Respiratory-Circulatory, Neurologic, Metabolic-Energy, Behavioral**.',
      omm: true,
    },
    {
      id: 'f12',
      stem: 'How many years passed between Still\'s discovery of osteopathy and the founding of the first school?',
      choices: [
        { text: '4', why: 'No.' },
        { text: '12', why: 'No.' },
        { text: '18', why: 'Correct: 1874 → 1892.' },
        { text: '22', why: '1874 → 1896 (Vermont).' },
        { text: '99', why: '1874 → 1973 (Mississippi).' },
      ],
      answer: 2,
      explanation: '1874 → 1892 = **18 years**.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 45-year-old with COPD has a barrel chest, flattened diaphragm and ankle edema. The physician focuses OMT on the thoracic inlet, diaphragm and rib motion to improve breathing and fluid return. Which model of somatic function is primarily being applied?',
      choices: [
        { text: 'Biomechanical', why: 'Some overlap, but the goal is respiration and circulation.' },
        { text: 'Respiratory-Circulatory', why: 'Correct.' },
        { text: 'Neurologic', why: 'Not the main focus.' },
        { text: 'Metabolic-Energy', why: 'Secondary.' },
        { text: 'Behavioral', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Improving **breathing mechanics and fluid flow** = **respiratory-circulatory** model.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A 35-year-old with chronic stress, poor sleep and tension headaches is counseled on stress management and sleep hygiene in addition to receiving OMT. Which model does the counseling reflect?',
      choices: [
        { text: 'Biomechanical', why: 'No.' },
        { text: 'Respiratory-Circulatory', why: 'No.' },
        { text: 'Neurologic', why: 'Partly, but counseling is behavioral.' },
        { text: 'Metabolic-Energy', why: 'No.' },
        { text: 'Behavioral', why: 'Correct.' },
      ],
      answer: 4,
      explanation: 'Addressing **psychosocial and lifestyle** factors = **behavioral** model.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 60-year-old with postoperative ileus receives rib raising at T10–L2 to normalize sympathetic tone to the gut. Which model is most directly applied?',
      choices: [
        { text: 'Behavioral', why: 'No.' },
        { text: 'Neurologic', why: 'Correct: autonomic modulation.' },
        { text: 'Biomechanical', why: 'Not the goal.' },
        { text: 'Metabolic-Energy', why: 'No.' },
        { text: 'Respiratory-Circulatory', why: 'Not the main goal here.' },
      ],
      answer: 1,
      explanation: 'Targeting **sympathetic tone** = **neurologic** model.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A 28-year-old comes in with low back pain and inability to bend forward fully after lifting boxes. Which statement best links this presentation to the "22 Things" list?',
      choices: [
        { text: 'Pain and restriction of motion are the two most common complaints suggesting a need for OMT', why: 'Correct.' },
        { text: 'Back pain is a contraindication to OMT', why: 'No.' },
        { text: 'Only imaging decides whether OMT is needed', why: 'No.' },
        { text: 'Restriction of motion is irrelevant to OMT', why: 'It is one of the two.' },
        { text: 'OMT addresses only the behavioral model', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Items 11–12: **pain** and **restriction of motion**.',
      omm: true,
    },
    {
      id: 'c5',
      stem:
        'After an OMT session for an acute thoracic somatic dysfunction, a patient\'s paraspinal hypertonicity resolves and the facet moves freely. Which values has OMT reset first, according to the list?',
      choices: [
        { text: 'Bone density and cartilage thickness', why: 'No.' },
        { text: 'Muscle length/tension and joint surface apposition', why: 'Correct.' },
        { text: 'Heart rate variability', why: 'No.' },
        { text: 'Blood glucose', why: 'No.' },
        { text: 'Nerve conduction', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Items 13–14: OMT first resets **muscle length and tension** and **joint surface apposition**.',
      omm: true,
    },
    {
      id: 'c6',
      stem:
        'A classmate summarizes the 4th tenet as "Treat the patient however you like." Which is the correct full statement if asked on its own?',
      choices: [
        { text: 'Rational treatment is based on knowledge of body unity, its self-regulatory, self-healing mechanisms, and that structure and function are interrelated at all levels', why: 'Correct.' },
        { text: 'Treatment should avoid medication', why: 'No.' },
        { text: 'Treatment is based on the most painful area', why: 'No.' },
        { text: 'Structure is more important than function', why: 'No.' },
        { text: 'The body heals only with manipulation', why: 'No.' },
      ],
      answer: 0,
      explanation: 'The handout gives this expanded wording for the 4th tenet asked separately.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A physician explains that a varicose vein ulcer heals slowly because venous congestion limits oxygen and nutrient delivery to the tissue. Which of Still\'s sayings best fits?',
      choices: [
        { text: '"Find it, fix it, leave it alone"', why: 'Technique advice.' },
        { text: '"The rule of the artery is supreme"', why: 'Correct.' },
        { text: '"Seek health in your patients"', why: 'Philosophy, but not circulation-specific.' },
        { text: '"To find health should be the object of the doctor"', why: 'Not on this list.' },
        { text: 'None of these', why: 'No.' },
      ],
      answer: 1,
      explanation: '"**The rule of the artery is supreme**": tissue health depends on unimpeded circulation.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'An athlete with chronic fatigue from compensatory gait patterns that waste energy is treated to restore efficient motion and reduce energy expenditure. Which model is emphasized?',
      choices: [
        { text: 'Metabolic-Energy', why: 'Correct.' },
        { text: 'Behavioral', why: 'No.' },
        { text: 'Neurologic', why: 'No.' },
        { text: 'Respiratory-Circulatory', why: 'No.' },
        { text: 'None', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Reducing **energy expenditure** from inefficient motion = **metabolic-energy** model.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
