// Source: POP HEALTH › Osteopathic Medicine from a Population Health Perspective.pptx — Kristie Petree, DO, AOBNMM (34 slides)
// Historical portraits, stock photos and decorative slides are not reproduced; their text is covered below.
// Content marked beyondLecture is board-standard material not on the slides.

const upSvg = `<svg viewBox="0 0 680 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Upstream versus downstream care mapped to levels of prevention and the osteopathic physician’s role. Upstream (primary prevention) addresses factors before disease: prevention, health education, healthy environments, injury prevention, community and policy interventions, exercise, nutrition, vaccination and smoking cessation; OMT and ergonomic counseling can support healthy movement. Midstream (secondary prevention) detects disease early: screening, blood pressure and diabetes screening, early identification of musculoskeletal (somatic) dysfunction before it becomes chronic. Downstream (tertiary prevention) treats disease after it develops: medication, surgery, hospitalization, rehabilitation, chronic disease and pain management, functional restoration; OMT supports function and recovery. Below, the case of Mr. M, a 52-year-old warehouse worker with COPD, hypertension, obesity and chronic low back pain labeled non-compliant: individually he works 10-hour shifts six days a week, relies on public transport and cannot afford physical therapy; at the population level his community has high occupational injury, limited primary care and few physical therapy services, so the response spans OMT and home exercise, flexible or telehealth visits, employer ergonomics, and advocacy for local services.">
<style>.up-t{fill:var(--ink);font-size:13px;font-weight:700}.up-h{fill:var(--ink);font-size:10.5px;font-weight:700}.up-v{fill:var(--ink);font-size:9.6px}.up-s{fill:var(--muted);font-size:9.3px}</style>
<defs><marker id="up-ar" viewBox="0 0 8 8" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker><marker id="up-bar" viewBox="0 0 8 8" markerWidth="9" markerHeight="9" refX="4" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M4,0 L4,8" stroke="var(--c1)" stroke-width="2.4"/></marker></defs>
<text class="up-t" x="340" y="18" text-anchor="middle">Upstream to downstream: where the DO can act</text>
<path d="M14,40 C200,30 300,70 420,62 C540,54 600,74 666,70" fill="none" stroke="var(--c2)" stroke-width="5" opacity="0.5"/>
<line x1="600" y1="72" x2="662" y2="70" stroke="var(--c2)" stroke-width="2" marker-end="url(#up-ar)"/>
<text class="up-h" x="20" y="56" text-anchor="start">UPSTREAM</text>
<text class="up-h" x="660" y="90" text-anchor="end">DOWNSTREAM</text>
<rect x="14" y="100" width="212" height="154" rx="8" fill="var(--fill3)" stroke="var(--line)" stroke-width="1"/>
<text class="up-h" x="24" y="118" text-anchor="start">Primary: prevent onset</text>
<text class="up-v" x="24" y="138" text-anchor="start">Exercise, nutrition, sleep</text>
<text class="up-v" x="24" y="154" text-anchor="start">Vaccination; smoking prevention</text>
<text class="up-v" x="24" y="170" text-anchor="start">Injury prevention; healthy</text>
<text class="up-v" x="24" y="186" text-anchor="start">environments; education</text>
<text class="up-v" x="24" y="202" text-anchor="start">Community + policy action</text>
<line x1="24" y1="216" x2="216" y2="216" stroke="var(--line)"/>
<text class="up-s" x="24" y="232" text-anchor="start">DO: counsel, ergonomics,</text>
<text class="up-s" x="24" y="246" text-anchor="start">OMT for healthy mechanics</text>
<rect x="234" y="100" width="212" height="154" rx="8" fill="var(--fill2)" stroke="var(--line)" stroke-width="1"/>
<text class="up-h" x="244" y="118" text-anchor="start">Secondary: detect early</text>
<text class="up-v" x="244" y="138" text-anchor="start">Screening (USPSTF)</text>
<text class="up-v" x="244" y="154" text-anchor="start">BP and diabetes screening</text>
<text class="up-v" x="244" y="170" text-anchor="start">Early diagnosis before</text>
<text class="up-v" x="244" y="186" text-anchor="start">complications</text>
<text class="up-v" x="244" y="202" text-anchor="start">Early somatic dysfunction</text>
<line x1="244" y1="216" x2="436" y2="216" stroke="var(--line)"/>
<text class="up-s" x="244" y="232" text-anchor="start">DO: structural exam finds</text>
<text class="up-s" x="244" y="246" text-anchor="start">dysfunction before chronic</text>
<rect x="454" y="100" width="212" height="154" rx="8" fill="var(--fill1)" stroke="var(--line)" stroke-width="1"/>
<text class="up-h" x="464" y="118" text-anchor="start">Tertiary: limit damage</text>
<text class="up-v" x="464" y="138" text-anchor="start">Medication, surgery,</text>
<text class="up-v" x="464" y="154" text-anchor="start">hospitalization</text>
<text class="up-v" x="464" y="170" text-anchor="start">Rehabilitation; chronic</text>
<text class="up-v" x="464" y="186" text-anchor="start">disease and pain management</text>
<text class="up-v" x="464" y="202" text-anchor="start">Functional restoration</text>
<line x1="464" y1="216" x2="656" y2="216" stroke="var(--line)"/>
<text class="up-s" x="464" y="232" text-anchor="start">DO: OMT for function,</text>
<text class="up-s" x="464" y="246" text-anchor="start">recovery, pain</text>
<rect x="14" y="268" width="652" height="144" rx="8" fill="var(--paper)" stroke="var(--line)" stroke-width="1"/>
<text class="up-h" x="26" y="286" text-anchor="start">Case: "Mr. M," 52, warehouse worker; COPD, HTN, obesity, chronic LBP; "non-compliant" (missed visits)</text>
<text class="up-h" x="26" y="306" text-anchor="start">Individual lens</text>
<text class="up-h" x="346" y="306" text-anchor="start">Population lens</text>
<text class="up-v" x="26" y="324" text-anchor="start">10-h shifts × 6 days; public transit only</text>
<text class="up-v" x="346" y="324" text-anchor="start">Is he isolated? Community has high</text>
<text class="up-v" x="26" y="340" text-anchor="start">Can’t afford PT; misses work for pain</text>
<text class="up-v" x="346" y="340" text-anchor="start">occupational injury, limited primary care,</text>
<text class="up-v" x="26" y="356" text-anchor="start">→ OMT + home exercise program</text>
<text class="up-v" x="346" y="356" text-anchor="start">few PT services → shared upstream causes</text>
<text class="up-v" x="26" y="372" text-anchor="start">→ evening/telehealth visits; one-stop care</text>
<text class="up-v" x="346" y="372" text-anchor="start">→ employer ergonomics, workplace safety</text>
<text class="up-v" x="26" y="388" text-anchor="start">→ "barriers," not "non-compliance"</text>
<text class="up-v" x="346" y="388" text-anchor="start">→ advocate for local PT/clinic access</text>
<line x1="334" y1="296" x2="334" y2="402" stroke="var(--line)"/>
</svg>`

export default {
  summary: [
    '**Osteopathic medicine** is a system of practice with a **holistic, comprehensive** approach that uses **manipulation of musculoskeletal tissues along with** drugs and surgery to prevent and treat disease. **Allopathic medicine** emphasizes diagnosing and treating disease with conventional, evidence-based measures. DOs and MDs share the same goal and **full, unlimited practice rights**. "**Osteopath**" is an antiquated term in the US; outside the US it can mean a non-physician manual practitioner.',
    '**OPP** = the philosophy of **structure–function unity**. **OMM** = applying that philosophy plus structural diagnosis and OMT to patient management. **OMT** = manually guided forces to improve physiologic function and homeostasis altered by **somatic dysfunction**. The **four tenets**: the person is a **unit** of body, mind and spirit; the body **self-regulates and self-heals**; **structure and function are reciprocally interrelated**; rational treatment rests on these principles.',
    'The whole person **doesn’t exist in a vacuum**: health is shaped by genetics, behavior, family, work and living environment, access to care, social and economic conditions, and community resources. **Population health** (CDC) is health systems, agencies and organizations **working together to improve outcomes for the communities they serve**. One child with a rash is an individual problem; **several children with the same rash** suggest shared risk factors and a population-level intervention.',
    '**Upstream** interventions address the causes before disease (prevention, education, healthy environments, injury prevention, community/policy action); **downstream** care treats disease after it develops (medication, surgery, hospitalization, rehab). The DO can act at **every level**: **primary** (exercise, nutrition, vaccination, injury prevention), **secondary** (screening, BP/diabetes screening, **early identification of musculoskeletal dysfunction**), **tertiary** (rehab, chronic disease and pain management, functional restoration). OMT is a tool at all three.',
    '**Why OMT is underused:** time, no financial incentive, discomfort with techniques, patient not expecting it, no treatment room, clinics built around volume. **Resources shape practice**: resource-rich, resource-limited and rural settings differ in primary care, specialists, PT/OT, medications and imaging; in rural areas the **ER is often first-line**. Role of the DO: treat the individual, address risk factors, recognize social/environmental influences, identify barriers, promote prevention, advocate, and join system-level change. "**Non-compliance**" is often a **barrier** problem.',
  ],
  sections: [
    {
      id: 'definitions',
      title: 'What osteopathic medicine is',
      nodes: [
        {
          type: 'table',
          title: 'Osteopathic vs allopathic medicine',
          head: ['', 'Osteopathic medicine (DO)', 'Allopathic medicine (MD)'],
          rows: [
            ['**Emphasis**', '**Holistic, comprehensive** approach to the patient', 'Diagnosing and treating **disease**'],
            ['**Tools**', 'Manipulation of musculoskeletal tissues (**OMT**) **plus** drugs, surgery and other measures', 'Conventional, evidence-based measures (drugs, surgery)'],
            ['**Goal**', 'Prevent and treat disease', 'Same: improve health'],
            ['**Licensure**', 'Full, unlimited practice rights; COMLEX (and optionally USMLE)', 'Full, unlimited practice rights; USMLE'],
          ],
          caption: 'Since 2020 DO and MD graduates match through a single GME accreditation system (ACGME).',
        },
        {
          type: 'table',
          title: 'Related professions',
          head: ['Professional', 'Training and scope'],
          rows: [
            ['**Osteopathic physician (DO)**', '**Full, unlimited medical practice rights**; diagnosis and treatment grounded in osteopathic philosophy'],
            ['**Osteopath**', 'A practitioner meeting national standards in their country to practice diagnosis and treatment based on osteopathic philosophy; **antiquated** term for a US osteopathic physician (in many countries a non-physician manual therapist)'],
            ['**Chiropractor (DC)**', 'Doctor of Chiropractic degree focused on **spinal alignment and function**; scope may include supplements, acupuncture or homeopathy; **regulated by each state**; not a physician'],
            ['**Massage therapist**', 'Manual work on muscles and soft tissue (Swedish, sports, prenatal, trigger point, deep tissue, etc.); **44 states** regulate training standards'],
            ['**Physical therapist (PT/DPT)**', 'Movement specialist: promote movement, reduce pain, restore motion, prevent disability; **state licensure required in all states**, **physician referral not required** (direct access); most programs now award a DPT'],
          ],
        },
        {
          type: 'table',
          title: 'OPP, OMM, OMT',
          head: ['Term', 'Definition'],
          rows: [
            ['**Osteopathic principles and practice (OPP)**', 'A concept of health care, supported by expanding science, built on the **unity of structure (anatomy) and function (physiology)**; emphasizes the tenets'],
            ['**Osteopathic manipulative medicine (OMM)**', 'Applying osteopathic philosophy, **structural diagnosis** and OMT to the diagnosis and management of a patient'],
            ['**Osteopathic manipulative treatment (OMT)**', '**Manually guided forces** applied by an osteopathic physician to **improve physiologic function and/or support homeostasis** altered by **somatic dysfunction**'],
          ],
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'The four tenets of osteopathic medicine',
          items: [
            '1. The body is a **unit**; the person is a unit of **body, mind and spirit**.',
            '2. The body is capable of **self-regulation, self-healing and health maintenance**.',
            '3. **Structure and function are reciprocally interrelated.**',
            '4. **Rational treatment** is based on understanding body unity, self-regulation and the interrelationship of structure and function.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Somatic dysfunction: the diagnosis OMT treats',
          text: 'Somatic dysfunction is **impaired or altered function of related components of the somatic (body framework) system**: skeletal, arthrodial and myofascial structures, and related vascular, lymphatic and neural elements. It is diagnosed by **TART**: **T**issue texture changes, **A**symmetry, **R**estriction of motion, **T**enderness (at least one required, usually tissue texture or restriction). This is the structural finding OMT targets at any prevention level.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'population',
      title: 'From the individual to the population',
      nodes: [
        {
          type: 'list',
          items: [
            '**The whole person does not exist in a vacuum.** Individual (body, mind, spirit) health is influenced by **genetics, behavior, family and relationships, work and living environment, access to health care, social and economic conditions, and community resources**.',
            '**Population health (CDC):** "an opportunity for health care systems, agencies and organizations to work together in order to improve the health outcomes of the communities they serve."',
            '**From individual to population:** one pediatric patient with a rash → consider that child’s risk factors and SDOH. **Several pediatric patients with the same rash** → look for **shared risk factors**, **patterns within a community**, and a **population-level intervention** (e.g., an outbreak, a school or environmental exposure).',
          ],
        },
        { type: 'svg', title: 'Upstream vs downstream, prevention levels, and the case of Mr. M', svg: upSvg },
        { type: 'slide', n: 18, caption: 'Upstream vs downstream: upstream addresses factors that contribute to disease (prevention, health education, healthy environments, injury prevention, community and policy interventions); downstream treats disease after it develops (medication, surgery, hospitalization, rehabilitation, symptom-focused interventions).', identify: ['Upstream', 'Downstream', 'Prevention', 'Symptom-focused interventions'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the tenets point upstream',
          text: 'If **structure and function are interrelated** and the body **self-regulates**, then disease often reflects conditions that overwhelmed those self-regulatory capacities, such as posture and load at work, inactivity, poor sleep, chronic stress or poor nutrition. Correcting those conditions, in one patient (OMT, ergonomics, exercise) or across a community (workplace safety, parks, transit), restores the body’s ability to maintain health. That is primary prevention. The **"unit" tenet** extends naturally from the body to the **person in their environment**.',
        },
        {
          type: 'table',
          title: 'Clinical case: "Mr. M."',
          head: ['Individual facts', 'Population questions'],
          rows: [
            ['52-year-old **warehouse worker**: COPD, hypertension, obesity, chronic low back pain', 'Is Mr. M an isolated case?'],
            ['Labeled **"non-compliant"**: recurrent missed appointments', 'Does the community have **high rates of occupational injury**?'],
            ['Works **10-hour shifts, 6 days a week**; relies entirely on **public transportation**', 'Is **primary care access** limited?'],
            ['Can’t afford **physical therapy**; frequently misses work because of pain', 'Are there **few PT services**?'],
          ],
          caption: 'Reframe "non-compliance" as barriers (time, transport, cost) and respond at both levels: an individualized plan plus upstream advocacy.',
        },
      ],
    },
    {
      id: 'prevention',
      title: 'Prevention through an osteopathic lens',
      nodes: [
        {
          type: 'callout',
          variant: 'mnemonic',
          title: '"An ounce of prevention is worth a pound of cure." (Benjamin Franklin)',
          text: 'Prevention asks one question: **can we intervene before disease progresses?**',
        },
        {
          type: 'table',
          title: 'Levels of prevention and the DO’s tools',
          head: ['Level', 'Goal', 'Lecture examples', 'Osteopathic application'],
          rows: [
            ['**Primary**', 'Prevent disease **before it occurs**', 'Exercise, nutrition, vaccination, **injury prevention**, smoking prevention and cessation, healthy environments', 'Counsel on movement, posture, ergonomics; OMT to maintain healthy mechanics and lymphatic flow'],
            ['**Secondary**', '**Detect early**; intervene before complications', 'Screening, early diagnosis, BP monitoring, diabetes screening, **early identification of musculoskeletal dysfunction**', 'Structural exam finds somatic dysfunction (and viscerosomatic clues) before it becomes chronic'],
            ['**Tertiary**', '**Reduce complications**; improve function after disease develops', 'Rehabilitation, chronic disease management, preventing disability, pain management, functional restoration', 'OMT for chronic LBP, post-op ileus, pneumonia/COPD (rib raising, lymphatics), post-stroke function'],
          ],
        },
        {
          type: 'list',
          items: [
            '**OMT** is "an added tool in the osteopathic toolbelt" that can treat patients at **all levels of care**: primary, secondary and tertiary.',
            'The osteopathic physician can intervene at **multiple levels at once**: prevent disease and promote health, detect disease early, and limit disability while optimizing function.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Evidence boards like for OMT',
          items: [
            '**Chronic low back pain**: OMT reduces pain and improves function (OSTEOPATHIC Health Outcomes in Chronic Low Back Pain trial, Licciardone 2013); recommended among non-drug options in the ACP LBP guideline (spinal manipulation).',
            '**Pneumonia in older adults** (MOPSE trial): OMT adjunct shortened length of stay and reduced respiratory failure/death in the per-protocol analysis.',
            '**Post-op ileus**: OMT associated with faster return of bowel function and shorter stays.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'barriers',
      title: 'Barriers, resources and the DO’s role',
      nodes: [
        { type: 'slide', n: 26, caption: 'Why don’t we use OMT more often? "It takes too much time." "There is no financial incentive." "I don’t feel comfortable performing the techniques." "The patient isn’t expecting it." "There isn’t a treatment room available." "The clinic is structured around volume."', identify: ['Time', 'Financial incentive', 'Comfort/skill', 'Patient expectation', 'Space', 'Volume-based clinic'] },
        {
          type: 'table',
          title: 'System-level barriers to OMT and possible solutions',
          head: ['Barrier', 'Solution'],
          rows: [
            ['**Time** ("If you have 20 minutes… what determines how you spend them?")', 'Short, targeted techniques (muscle energy, counterstrain, rib raising) built into visits; dedicated OMT visits'],
            ['**No financial incentive / reimbursement**', 'Correct documentation and billing of OMT codes (98925–98929, by number of body regions) with a separate E/M service (modifier -25); advocacy for payment'],
            ['**Physician discomfort / limited training**', 'Continuing OMM education, mentorship, residency OMM curricula, **NMM/OMM specialists** for referral'],
            ['**Patient not expecting it**', 'Explain, obtain consent, set expectations'],
            ['**No treatment room / table**', 'Seated and bedside techniques; plan clinic design'],
            ['**Volume-structured clinics**', 'Value-based payment models that reward outcomes; team-based care'],
          ],
          caption: 'Barriers from the lecture; solutions and billing details are added.',
          beyondLecture: true,
        },
        { type: 'slide', n: 29, caption: 'Care in different health care settings: resource-rich (primary, urgent and after-hours care; specialists readily available; easy access to medications, imaging and PT/OT/speech), resource-limited (less primary care, ER as main after-hours option; specialists with long waits or travel; delayed medications and imaging; therapy with long waits), community/rural (ER as first line for many; limited specialists; medications and imaging may need travel; therapies limited or unavailable).', identify: ['Resource-rich', 'Resource-limited', 'Community / rural'] },
        {
          type: 'list',
          items: [
            '**Resource limitations matter.** Health systems differ in physician availability, specialist access, PT availability, medication access, diagnostic resources, insurance coverage and infrastructure.',
            '**Where PT and specialists are scarce, OMT is a low-cost, in-office tool** for musculoskeletal and some visceral complaints, often the most accessible option a rural DO can offer.',
          ],
        },
        { type: 'slide', n: 30, caption: 'The system shapes clinical practice: an individual physician’s intention does not equal actual clinical practice; clinical care is influenced by scheduling, staffing, reimbursement, physical space, access to equipment, training, institutional culture, patient population and health care policy.', identify: ['Physician intention ≠ practice', 'Scheduling', 'Reimbursement', 'Institutional culture', 'Policy'] },
        {
          type: 'table',
          title: 'Role of the osteopathic physician',
          head: ['Level', 'Actions'],
          rows: [
            ['**Individual**', 'Treat the individual patient; address modifiable risk factors'],
            ['**Context**', 'Recognize social and environmental influences; identify barriers to care'],
            ['**Prevention**', 'Promote preventive care'],
            ['**Community/system**', 'Advocate for healthier communities; participate in system-level change'],
          ],
          caption: '"The osteopathic approach begins with the individual, but it does not have to end there."',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'How COMLEX tests this',
          items: [
            'Match a scenario to the **tenet** it illustrates (e.g., treating rib dysfunction to improve ventilation = structure–function).',
            'Classify an intervention as primary, secondary or tertiary prevention, including OMT examples.',
            'Choose a response that addresses **barriers** (transport, cost, work schedule) rather than blaming "non-compliance".',
            'Know contraindications before applying OMT: e.g., no **HVLA** with osteoporosis, fracture, malignancy at the site, or vertebral artery disease; lymphatic pump not over an acute fracture or with untreated malignancy spread concerns.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which statement best defines osteopathic manipulative treatment (OMT)?',
      choices: [
        { text: 'Manually guided forces applied by an osteopathic physician to improve physiologic function altered by somatic dysfunction', why: 'Correct.' },
        { text: 'A philosophy of structure–function unity', why: 'OPP.' },
        { text: 'Applying philosophy, structural diagnosis and OMT to patient management', why: 'OMM.' },
        { text: 'Spinal adjustment by a chiropractor', why: 'Chiropractic.' },
        { text: 'Soft-tissue massage for relaxation', why: 'Massage therapy.' },
      ],
      answer: 0,
      explanation: 'OPP ⊃ OMM ⊃ OMT.',
      omm: true,
    },
    {
      id: 'f2',
      stem: 'Which is NOT one of the four tenets of osteopathic medicine?',
      choices: [
        { text: 'All disease originates from spinal misalignment', why: 'Correct. Not a tenet.' },
        { text: 'The body is a unit of body, mind and spirit', why: 'Tenet 1.' },
        { text: 'The body is capable of self-regulation and self-healing', why: 'Tenet 2.' },
        { text: 'Structure and function are reciprocally interrelated', why: 'Tenet 3.' },
        { text: 'Rational treatment is based on these principles', why: 'Tenet 4.' },
      ],
      answer: 0,
      explanation: 'Four tenets.',
      omm: true,
    },
    {
      id: 'f3',
      stem: 'Which professional has full, unlimited medical practice rights?',
      choices: [
        { text: 'Osteopathic physician (DO)', why: 'Correct.' },
        { text: 'Chiropractor (DC)', why: 'Limited, state-regulated.' },
        { text: 'Physical therapist (DPT)', why: 'Limited scope.' },
        { text: 'Massage therapist', why: 'No.' },
        { text: 'Non-physician osteopath (outside US)', why: 'Manual practice only.' },
      ],
      answer: 0,
      explanation: '"Osteopath" is antiquated for US DOs.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'According to the lecture, which is true of physical therapists in the US?',
      choices: [
        { text: 'State licensure is required in all states, but physician referral is not', why: 'Correct.' },
        { text: 'Physician referral is required in all states', why: 'Direct access.' },
        { text: 'Licensure is optional', why: 'No.' },
        { text: 'They can prescribe opioids', why: 'No.' },
        { text: 'They hold unlimited practice rights', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Most programs award DPT.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Early identification of musculoskeletal dysfunction before symptoms become chronic is which level of prevention?',
      choices: [
        { text: 'Secondary', why: 'Correct.' },
        { text: 'Primary', why: 'Before onset.' },
        { text: 'Tertiary', why: 'After disease.' },
        { text: 'Quaternary', why: 'No.' },
        { text: 'Not prevention', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Lecture lists it under secondary.',
      omm: true,
    },
    {
      id: 'f6',
      stem: 'Functional restoration and pain management after a disease has developed are examples of:',
      choices: [
        { text: 'Tertiary prevention', why: 'Correct.' },
        { text: 'Primary prevention', why: 'No.' },
        { text: 'Secondary prevention', why: 'No.' },
        { text: 'Upstream intervention', why: 'Downstream.' },
        { text: 'Health promotion', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Reduce complications, improve function.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which is an "upstream" intervention?',
      choices: [
        { text: 'Community injury-prevention policy', why: 'Correct.' },
        { text: 'Surgery', why: 'Downstream.' },
        { text: 'Hospitalization', why: 'Downstream.' },
        { text: 'Rehabilitation', why: 'Downstream.' },
        { text: 'Symptom-focused medication', why: 'Downstream.' },
      ],
      answer: 0,
      explanation: 'Addresses causes before disease.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Several children at one school present with the same rash. According to the lecture, this should prompt:',
      choices: [
        { text: 'A search for shared risk factors and a population-level intervention', why: 'Correct.' },
        { text: 'Treating each child individually only', why: 'Misses the pattern.' },
        { text: 'Ignoring it as coincidence', why: 'No.' },
        { text: 'Referring all to dermatology', why: 'No.' },
        { text: 'Closing the school immediately', why: 'Premature.' },
      ],
      answer: 0,
      explanation: 'From individual to population.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Somatic dysfunction is diagnosed using which findings?',
      choices: [
        { text: 'Tissue texture changes, asymmetry, restriction of motion, tenderness (TART)', why: 'Correct.' },
        { text: 'Fever, leukocytosis, rash', why: 'No.' },
        { text: 'Imaging only', why: 'Clinical diagnosis.' },
        { text: 'Lab markers', why: 'No.' },
        { text: 'Patient self-report only', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Structural exam.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'f10',
      stem: 'Which was listed in the lecture as a reason OMT is underused?',
      choices: [
        { text: 'Clinics structured around patient volume', why: 'Correct.' },
        { text: 'OMT is illegal in some states', why: 'No.' },
        { text: 'OMT has no indications', why: 'No.' },
        { text: 'Patients always refuse it', why: 'No.' },
        { text: 'It requires general anesthesia', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Also time, incentive, comfort, space.',
      omm: true,
    },
    {
      id: 'f11',
      stem: 'In a community/rural setting, the lecture notes that the first line of care for many patients is often:',
      choices: [
        { text: 'The emergency room', why: 'Correct.' },
        { text: 'A specialist', why: 'Limited.' },
        { text: 'Urgent care', why: 'Resource-rich.' },
        { text: 'Physical therapy', why: 'Limited.' },
        { text: 'Telehealth only', why: 'Not stated.' },
      ],
      answer: 0,
      explanation: 'Less primary care access.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'The CDC defines population health as:',
      choices: [
        { text: 'Health systems, agencies and organizations working together to improve outcomes for the communities they serve', why: 'Correct.' },
        { text: 'Treatment of individual patients', why: 'Clinical care.' },
        { text: 'Government-run insurance', why: 'No.' },
        { text: 'Census counting', why: 'No.' },
        { text: 'Hospital accreditation', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Collaborative.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'Mr. M, 52, a warehouse worker with COPD, HTN, obesity and chronic LBP, has missed 4 appointments. He works 10-hour shifts 6 days/week, uses public transit, and can’t afford PT. Best approach?',
      choices: [
        { text: 'Explore barriers and adapt: evening/telehealth visits, in-office OMT and a home exercise program, and community resources', why: 'Correct.' },
        { text: 'Dismiss him for non-compliance', why: 'Ignores barriers.' },
        { text: 'Refer to PT he can’t afford', why: 'Won’t happen.' },
        { text: 'Prescribe opioids for back pain', why: 'No.' },
        { text: 'Order lumbar MRI', why: 'Not indicated.' },
      ],
      answer: 0,
      explanation: 'Reframe "non-compliance" as barriers.',
      omm: true,
    },
    {
      id: 'c2',
      stem: 'After seeing several warehouse workers with similar low back injuries from the same employer, a DO meets with the company about lifting equipment and shift breaks. This action is best described as:',
      choices: [
        { text: 'Upstream, primary prevention through system-level advocacy', why: 'Correct.' },
        { text: 'Tertiary prevention', why: 'Prevents new injuries.' },
        { text: 'Secondary prevention', why: 'Not screening.' },
        { text: 'Outside a physician’s role', why: 'Lecture: participate in system change.' },
        { text: 'Downstream care', why: 'No.' },
      ],
      answer: 0,
      explanation: 'From individual to population.',
      omm: false,
    },
    {
      id: 'c3',
      stem: 'A 70-year-old hospitalized with pneumonia receives rib raising and thoracic lymphatic pump in addition to antibiotics. T 38.0 °C, RR 22, SpO₂ 93% on 2 L. Which level of prevention does the OMT represent?',
      choices: [
        { text: 'Tertiary: limiting complications and improving function in established disease', why: 'Correct.' },
        { text: 'Primary', why: 'Disease present.' },
        { text: 'Secondary', why: 'Not early detection.' },
        { text: 'Quaternary', why: 'No.' },
        { text: 'Not prevention', why: 'No.' },
      ],
      answer: 0,
      explanation: 'OMT works at all three levels.',
      omm: true,
    },
    {
      id: 'c4',
      stem: 'A rural DO has no PT within 60 miles. A 40-year-old farmer has acute mechanical low back pain without red flags. Exam: L3 ERS(R), right psoas hypertonicity. Best option given resources?',
      choices: [
        { text: 'In-office OMT (e.g., muscle energy, counterstrain), activity advice and home exercises', why: 'Correct.' },
        { text: 'Immediate MRI', why: 'No red flags.' },
        { text: 'Refer to a distant spine surgeon', why: 'Not indicated.' },
        { text: 'Bed rest for 2 weeks', why: 'Harmful.' },
        { text: 'Nothing can be done without PT', why: 'OMT available.' },
      ],
      answer: 0,
      explanation: 'Resources shape practice.',
      omm: true,
    },
    {
      id: 'c5',
      stem: 'A DO notices tissue texture changes and restricted motion at T10–L1 on the right in an asymptomatic 45-year-old at a routine physical, and orders a urinalysis, which shows microscopic hematuria. This illustrates:',
      choices: [
        { text: 'Secondary prevention using a viscerosomatic finding to detect early disease', why: 'Correct.' },
        { text: 'Primary prevention', why: 'No.' },
        { text: 'Tertiary prevention', why: 'No.' },
        { text: 'Overdiagnosis', why: 'Reasonable workup.' },
        { text: 'Upstream policy', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Kidney/ureter viscerosomatic T10–L1.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem: 'A new DO in a high-volume clinic with 15-minute slots wants to provide OMT but feels she lacks time and a table. Which solution best addresses these barriers?',
      choices: [
        { text: 'Use brief seated/bedside techniques, schedule dedicated OMT visits and document/bill OMT appropriately', why: 'Correct.' },
        { text: 'Stop offering OMT', why: 'Loses a tool.' },
        { text: 'Perform OMT without consent to save time', why: 'No.' },
        { text: 'Refer all patients to chiropractors', why: 'No.' },
        { text: 'Extend all visits to 1 hour', why: 'Infeasible.' },
      ],
      answer: 0,
      explanation: 'System barriers need system solutions.',
      omm: true,
    },
    {
      id: 'c7',
      stem: 'A patient asks the difference between his DO and an osteopath he saw while living in the UK. Best answer?',
      choices: [
        { text: 'A US DO is a fully licensed physician; a UK osteopath is a manual practitioner without full medical practice rights', why: 'Correct.' },
        { text: 'They are identical', why: 'No.' },
        { text: 'UK osteopaths can prescribe and operate', why: 'No.' },
        { text: 'US DOs cannot prescribe', why: 'No.' },
        { text: 'DOs only perform manipulation', why: 'No.' },
      ],
      answer: 0,
      explanation: '"Osteopath" is antiquated in the US.',
      omm: false,
    },
    {
      id: 'c8',
      stem: 'A 60-year-old with type 2 diabetes and neuropathy lives in a food desert, works nights and has no sidewalks near home. Beyond medication, which plan best reflects the lecture?',
      choices: [
        { text: 'Address risk factors and barriers individually and advocate for community resources (healthy food access, safe walking spaces)', why: 'Correct.' },
        { text: 'Increase insulin only', why: 'Downstream only.' },
        { text: 'Tell him to move', why: 'Not practical.' },
        { text: 'Refer to endocrinology only', why: 'No.' },
        { text: 'Document non-compliance', why: 'No.' },
      ],
      answer: 0,
      explanation: 'The approach begins with the individual but doesn’t end there.',
      omm: false,
    },
  ],
}
