// Source: OPP/OPP, OMT or OMM.pdf — Eva B. Shay, DO (1-page glossary, created July 2018, updated July 2019; from the Glossary of Osteopathic Terminology and FOM 4th ed.)
// Content marked beyondLecture is board-standard material not on the handout.

export default {
  summary: [
    '**OPP** = Osteopathic Principles and Practice: the **philosophy** AND the **medical school course**. **OMT** = osteopathic manipulative **Treatment**: hands-on diagnosis and treatment. It is **never "therapy"**: physicians **evaluate, diagnose and treat**; therapy is what a physician prescribes for a technician.',
    '**OMM** = Osteopathic Manipulative **Medicine**: incorporating osteopathic medicine **and OMT** into the **total care** of the patient. **NMM-OMM** (Neuromusculoskeletal Medicine–OMM) is the **specialty**, requiring an **ONMM residency and board certification**.',
    'An **OMT method** is a group of techniques sharing unifying principles (soft tissue, myofascial release, counterstrain). An **OMT technique** is one specific procedure (**Dalrymple pedal pump, Galbreath mandibular drainage, pectoral traction, CV-4**).',
    '**Osteopathic physician** = full, unlimited medical practice rights; **all US-trained DOs**. **Osteopath** = trained in osteopathic principles but **not a physician**, trained outside the US, **no unlimited practice rights anywhere**. **Osteopathic practitioner** = an osteopath, an osteopathic physician, **or an MD** trained in osteopathic principles.',
    '**Osteopathic medicine** = a complete system of care by physicians with an **unlimited license**, combining the patient\'s needs with current medicine, surgery and obstetrics; emphasizes **structure-function** and the body\'s **ability to heal itself**. The four tenets are the same 2011 version.',
  ],

  sections: [
    {
      id: 'terms',
      title: 'Know the difference: terms',
      nodes: [
        {
          type: 'table',
          head: ['Term', 'Meaning'],
          rows: [
            ['**OPP** (Osteopathic Principles and Practice)', 'The **osteopathic philosophy** AND the **course** in which you learn its principles, practice and philosophy'],
            ['**OMT** (Osteopathic Manipulative **Treatment**)', 'Hands-on **diagnosis and treatment** using osteopathic evaluation, diagnosis and manipulative methods'],
            ['**OMT method**', 'A **group of techniques** sharing distinct unifying principles that guide individualized treatment (soft tissue, myofascial release, counterstrain, etc.)'],
            ['**OMT technique**', 'A **specific** manual procedure (Dalrymple pedal pump, Galbreath mandibular drainage, pectoral traction, CV-4)'],
            ['**Osteopathic medicine**', 'Incorporating osteopathic philosophy into the art of medicine: a complete system of care by physicians with an **unlimited license**, combining the patient\'s needs with current medicine, surgery and obstetrics'],
            ['**OMM** (Osteopathic Manipulative **Medicine**)', 'Incorporating osteopathic medicine **and OMT** into the **total care** of a patient'],
            ['**NMM-OMM**', 'Neuromusculoskeletal Medicine–OMM (often just "NMM" or "OMM"): a **specialty** requiring an **ONMM residency and board certification**'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Treatment, not therapy',
          text:
            'OMT is **NOT "therapy."** Therapy is what a physician **prescribes** for a **technician** to perform through a treatment plan (physical therapy, respiratory therapy). As physicians, DOs **evaluate, diagnose and treat**. Write "osteopathic manipulative **treatment**" in notes and orders.',
        },
        {
          type: 'table',
          title: 'Method vs technique',
          head: ['OMT method (family)', 'Example specific technique (beyond handout)'],
          rows: [
            ['Lymphatic', '**Dalrymple pedal pump**, thoracic (Miller) pump, **pectoral traction**, **Galbreath mandibular drainage**'],
            ['Osteopathy in the cranial field', '**CV-4** (compression of the 4th ventricle), venous sinus drainage'],
            ['Soft tissue', 'Prone pressure, lateral stretch'],
            ['Myofascial release', 'Thoracic inlet release, diaphragm release'],
            ['Counterstrain', 'A specific tender point and its position of ease'],
          ],
          beyondLecture: true,
        },
      ],
    },

    {
      id: 'people',
      title: 'Who is who: physician, osteopath, practitioner',
      nodes: [
        {
          type: 'table',
          head: ['Title', 'Definition', 'Practice rights'],
          rows: [
            ['**Osteopathic physician**', 'Has met the national academic and professional standards of their country to practice diagnosis and treatment based on osteopathic principles. **All US-trained DOs** are osteopathic physicians', '**Full, unlimited** medical practice rights'],
            ['**Osteopath**', 'Trained in osteopathic principles, practices and philosophy but **not a physician**; trained **outside the US**', '**No unlimited rights anywhere** in the world'],
            ['**Osteopathic practitioner**', 'Umbrella term: an **osteopath**, an **osteopathic physician**, **or an allopathic (MD) physician** trained in osteopathic principles, practices and philosophy', 'Depends on which of the three'],
          ],
          caption: 'Individual countries set the standards for osteopathic physicians practicing within them.',
        },
        {
          type: 'list',
          title: 'Osteopathic philosophy (same four tenets)',
          ordered: true,
          items: [
            'The human being is a **dynamic unit of function** (body, mind and spirit).',
            'The body possesses **self-regulatory mechanisms that are self-healing** in nature.',
            '**Structure and function are interrelated at all levels.**',
            '**Rational treatment** is based on these principles.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          text:
            'Definitions come from the **AACOM Glossary of Osteopathic Terminology**, the source COMLEX uses. Expect at least one item testing exact wording, e.g., "OMT" vs "OMM," or that an MD trained in OMT is an "osteopathic practitioner" but not an "osteopathic physician."',
        },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'Which term refers to both the osteopathic philosophy and the medical school course that teaches it?',
      choices: [
        { text: 'OMT', why: 'The hands-on treatment.' },
        { text: 'OPP', why: 'Correct.' },
        { text: 'OMM', why: 'Integrating osteopathic medicine and OMT into total patient care.' },
        { text: 'NMM', why: 'The specialty.' },
        { text: 'ONMM', why: 'The residency.' },
      ],
      answer: 1,
      explanation: '**OPP** = Osteopathic Principles and Practice: the philosophy **and** the course.',
      omm: true,
    },
    {
      id: 'f2',
      stem: 'Why should OMT not be called "therapy"?',
      choices: [
        { text: 'Therapy is a trademarked word', why: 'No.' },
        { text: 'Therapy is prescribed by a physician for a technician to perform; physicians evaluate, diagnose and treat', why: 'Correct.' },
        { text: 'OMT is only diagnostic', why: 'It is diagnosis and treatment.' },
        { text: 'Insurance won\'t pay for therapy', why: 'Not the handout\'s reason.' },
        { text: 'It is only used in surgery', why: 'No.' },
      ],
      answer: 1,
      explanation: 'OMT is a **treatment** performed by a **physician**, not a therapy delegated to a technician.',
      omm: true,
    },
    {
      id: 'f3',
      stem: 'Which is an OMT technique rather than an OMT method?',
      choices: [
        { text: 'Soft tissue', why: 'Method.' },
        { text: 'Myofascial release', why: 'Method.' },
        { text: 'Counterstrain', why: 'Method.' },
        { text: 'Dalrymple pedal pump', why: 'Correct.' },
        { text: 'Muscle energy', why: 'Method.' },
      ],
      answer: 3,
      explanation: 'Techniques are **specific procedures**: Dalrymple pedal pump, Galbreath mandibular drainage, pectoral traction, **CV-4**.',
      omm: true,
    },
    {
      id: 'f4',
      stem: 'Osteopathic Manipulative Medicine (OMM) is best defined as:',
      choices: [
        { text: 'Hands-on diagnosis and treatment only', why: 'That is OMT.' },
        { text: 'Incorporating osteopathic medicine and OMT into the total care of a patient', why: 'Correct.' },
        { text: 'A course in medical school', why: 'OPP.' },
        { text: 'A specific technique', why: 'No.' },
        { text: 'Practice by non-physician osteopaths', why: 'No.' },
      ],
      answer: 1,
      explanation: '**OMM** = osteopathic medicine + OMT in **total patient care**.',
      omm: true,
    },
    {
      id: 'f5',
      stem: 'Which requirement is needed to practice the medical specialty NMM-OMM?',
      choices: [
        { text: 'Only a DO degree', why: 'A specialty needs residency and boards.' },
        { text: 'An ONMM residency and board certification', why: 'Correct.' },
        { text: 'A course in OPP', why: 'All DO students take OPP.' },
        { text: 'International osteopath training', why: 'No.' },
        { text: 'A chiropractic license', why: 'No.' },
      ],
      answer: 1,
      explanation: 'NMM-OMM is a **specialty**: **ONMM residency + board certification**.',
      omm: true,
    },
    {
      id: 'f6',
      stem: 'Which statement about an "osteopath" (as defined in the glossary) is correct?',
      choices: [
        { text: 'Has full unlimited practice rights in the US', why: 'No.' },
        { text: 'Trained outside the US, not a physician, with no unlimited rights anywhere', why: 'Correct.' },
        { text: 'Any US-trained DO', why: 'That is an osteopathic physician.' },
        { text: 'An MD trained in OMT', why: 'Osteopathic practitioner.' },
        { text: 'A board-certified NMM-OMM specialist', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Osteopath** = non-physician, trained outside the US, no unlimited practice rights.',
      omm: true,
    },
    {
      id: 'f7',
      stem: 'An allopathic physician (MD) trained in osteopathic principles and OMT can be called:',
      choices: [
        { text: 'An osteopathic physician', why: 'Reserved for those meeting osteopathic physician standards (e.g., US DOs).' },
        { text: 'An osteopath', why: 'Osteopaths are non-physicians.' },
        { text: 'An osteopathic practitioner', why: 'Correct.' },
        { text: 'An NMM-OMM specialist', why: 'Requires ONMM residency and boards.' },
        { text: 'A DO', why: 'No.' },
      ],
      answer: 2,
      explanation: '**Osteopathic practitioner** includes osteopaths, osteopathic physicians **and MDs** trained in osteopathic principles.',
      omm: true,
    },
    {
      id: 'f8',
      stem: 'Which of these is described in the handout as an OMT technique?',
      choices: [
        { text: 'Lymphatic approach', why: 'Method.' },
        { text: 'CV-4', why: 'Correct.' },
        { text: 'Cranial osteopathy', why: 'Method.' },
        { text: 'Balanced ligamentous tension', why: 'Method.' },
        { text: 'Visceral', why: 'Method.' },
      ],
      answer: 1,
      explanation: 'Handout technique examples: **Dalrymple pedal pump, Galbreath mandibular drainage, pectoral traction, CV-4**.',
      omm: true,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A DO is writing a hospital note after treating a patient\'s rib dysfunction with muscle energy and rib raising. Which phrase follows the glossary?',
      choices: [
        { text: '"Patient received osteopathic manipulative therapy."', why: 'OMT is not therapy.' },
        { text: '"Osteopathic manipulative treatment performed: muscle energy and rib raising."', why: 'Correct.' },
        { text: '"OPP performed."', why: 'OPP is the philosophy/course.' },
        { text: '"NMM performed."', why: 'NMM is a specialty.' },
        { text: '"Osteopath adjustment."', why: 'Not glossary language.' },
      ],
      answer: 1,
      explanation: 'Use **osteopathic manipulative treatment**. Physicians **evaluate, diagnose and treat**.',
      omm: true,
    },
    {
      id: 'c2',
      stem:
        'An attending asks a student which "method" he plans to use for a patient\'s ankle edema. The student answers "the Dalrymple pedal pump." What should the student have said?',
      choices: [
        { text: 'Nothing; the pedal pump is a method', why: 'It is a technique.' },
        { text: 'The method is the lymphatic approach; the pedal pump is a technique within it', why: 'Correct.' },
        { text: 'The method is OMM', why: 'OMM is the practice of medicine with OMT.' },
        { text: 'The method is OPP', why: 'No.' },
        { text: 'The method is counterstrain', why: 'Wrong family.' },
      ],
      answer: 1,
      explanation: 'A **method** is a family sharing unifying principles; the **pedal pump** is a specific **technique** of the lymphatic method.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A patient from Australia says her "osteopath" at home treats her back. She asks whether that person could also manage her diabetes medications. Which reply is accurate?',
      choices: [
        { text: 'Yes; osteopaths are physicians everywhere', why: 'Osteopaths are non-physicians.' },
        { text: 'No; non-US osteopaths are not physicians and lack unlimited practice rights', why: 'Correct.' },
        { text: 'Only if they did an ONMM residency', why: 'That is a US physician residency.' },
        { text: 'Yes, if they are called osteopathic practitioners', why: 'The umbrella term doesn\'t confer rights.' },
        { text: 'Only for insulin', why: 'No.' },
      ],
      answer: 1,
      explanation: 'An **osteopath** is trained outside the US and **not a physician**, with **no unlimited practice rights anywhere**.',
      omm: true,
    },
    {
      id: 'c4',
      stem:
        'A family-medicine DO treats a patient\'s hypertension with medication, counsels on diet, refers for sleep apnea testing, and uses OMT for coexisting thoracic somatic dysfunction. Which term best describes this overall approach?',
      choices: [
        { text: 'OMT', why: 'OMT is only the hands-on part.' },
        { text: 'OMM: osteopathic medicine and OMT incorporated into total care', why: 'Correct.' },
        { text: 'NMM-OMM specialty practice', why: 'She\'s a family physician.' },
        { text: 'OPP course', why: 'No.' },
        { text: 'Osteopathy (non-physician)', why: 'No.' },
      ],
      answer: 1,
      explanation: '**OMM** = osteopathic medicine **plus** OMT in the **total care** of the patient.',
      omm: true,
    },
    {
      id: 'c5',
      stem:
        'A fourth-year student wants to spend her career doing mostly manipulative medicine for complex musculoskeletal patients and to be board certified in it. Which pathway is required?',
      choices: [
        { text: 'No extra training; all DOs are certified in OMM', why: 'Board certification requires residency.' },
        { text: 'ONMM residency and board certification in NMM-OMM', why: 'Correct.' },
        { text: 'A physical therapy license', why: 'Different profession.' },
        { text: 'International osteopathy school', why: 'Non-physician.' },
        { text: 'Any surgical residency', why: 'No.' },
      ],
      answer: 1,
      explanation: '**NMM-OMM** is a specialty requiring **ONMM residency** and **board certification**.',
      omm: true,
    },
    {
      id: 'c6',
      stem:
        'An MD sports-medicine physician completed a continuing-education program in OMT and uses it in her practice. How does the glossary classify her?',
      choices: [
        { text: 'Osteopathic physician', why: 'That term means meeting osteopathic physician standards, e.g., a US DO.' },
        { text: 'Osteopathic practitioner', why: 'Correct.' },
        { text: 'Osteopath', why: 'Osteopaths are non-physicians.' },
        { text: 'NMM-OMM specialist', why: 'Requires an ONMM residency.' },
        { text: 'None; MDs cannot be included', why: 'The practitioner term includes them.' },
      ],
      answer: 1,
      explanation: '**Osteopathic practitioner** includes **allopathic physicians** trained in osteopathic principles, practices and philosophy.',
      omm: true,
    },
    {
      id: 'c7',
      stem:
        'A DO treats a postoperative patient\'s fluid congestion with thoracic inlet release, pectoral traction and a pedal pump. Which statement correctly labels these?',
      choices: [
        { text: 'All three are methods', why: 'They are specific procedures.' },
        { text: 'All three are specific OMT techniques; the lymphatic approach is the method', why: 'Correct.' },
        { text: 'They are three types of OPP', why: 'No.' },
        { text: 'They are NMM specialties', why: 'No.' },
        { text: 'They are physical therapy', why: 'OMT is not therapy.' },
      ],
      answer: 1,
      explanation: 'Each is a specific **technique** (pectoral traction and the pedal pump are named in the handout); the unifying **method** is lymphatic.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'An international medical graduate trained as a full physician abroad (with unlimited practice rights there) and also studied osteopathic principles. Which statement best fits the glossary?',
      choices: [
        { text: 'He is an osteopath', why: 'Osteopaths are non-physicians.' },
        { text: 'He may be an osteopathic physician under his country\'s standards; each country sets its own', why: 'Correct.' },
        { text: 'Only US DOs can ever be osteopathic physicians', why: 'The glossary says countries set their own standards; all US DOs qualify.' },
        { text: 'He is automatically NMM-OMM certified', why: 'No.' },
        { text: 'He has no practice rights anywhere', why: 'He is a physician.' },
      ],
      answer: 1,
      explanation: 'An **osteopathic physician** has **full unlimited practice rights** under **national** standards; individual countries set those standards. **All US DOs** are osteopathic physicians.',
      omm: true,
    },
  ],
}
