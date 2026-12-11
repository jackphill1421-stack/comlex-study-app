// Source: POP HEALTH › Module 13 - Digital Health, Data, and Population Analytics - slide deck.pptx — Kelsey Keel, PhD, MPH (37 slides)
// Stock photos of people (slides 5–12, 14–15) are not reproduced; their text is covered below.
// Content marked beyondLecture is board-standard material not on the slides.

const iaSvg = `<svg viewBox="0 0 680 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Incidence and prevalence shown as a bathtub. New cases (incidence) flow in through the faucet; the water in the tub is prevalence, all existing cases at a point in time; cases leave through the drain by cure or death. Prevalence is roughly incidence times average duration. A long-lasting, non-fatal disease such as type 1 diabetes has low incidence but high prevalence; a new treatment that prolongs survival without curing increases prevalence; a rapidly fatal or rapidly cured disease keeps prevalence low. Cumulative incidence is new cases during a period divided by the population initially at risk (for example 50 of 9,800 equals 5.1 per 1,000 per year). Point prevalence is all existing cases divided by the total population at that time. On the right, the population health analytic cycle: define the population and outcome; collect and validate data; stratify to find variation and disparities; investigate causes and partner with communities; act, monitor and refine; each cycle informs the next.">
<style>.ia-t{fill:var(--ink);font-size:13px;font-weight:700}.ia-h{fill:var(--ink);font-size:10.5px;font-weight:700}.ia-v{fill:var(--ink);font-size:9.6px}.ia-s{fill:var(--muted);font-size:9.4px}</style>
<defs><marker id="ia-ar" viewBox="0 0 8 8" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker><marker id="ia-bar" viewBox="0 0 8 8" markerWidth="9" markerHeight="9" refX="4" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M4,0 L4,8" stroke="var(--c1)" stroke-width="2.4"/></marker></defs>
<text class="ia-t" x="340" y="18" text-anchor="middle">Incidence fills the tub; prevalence is what is in it</text>
<path d="M40,60 L120,60 L120,78 L104,78 L104,70 L40,70 z" fill="var(--fill2)" stroke="var(--c2)" stroke-width="1.4"/>
<text class="ia-h" x="40" y="52" text-anchor="start">INCIDENCE (new cases/time)</text>
<line x1="112" y1="84" x2="112" y2="92" stroke="var(--c2)" stroke-width="3" stroke-linecap="round"/>
<line x1="112" y1="98" x2="112" y2="106" stroke="var(--c2)" stroke-width="3" stroke-linecap="round"/>
<line x1="112" y1="112" x2="112" y2="120" stroke="var(--c2)" stroke-width="3" stroke-linecap="round"/>
<line x1="112" y1="126" x2="112" y2="134" stroke="var(--c2)" stroke-width="3" stroke-linecap="round"/>
<path d="M40,130 L40,230 Q40,250 60,250 L260,250 Q280,250 280,230 L280,130" fill="none" stroke="var(--ink)" stroke-width="2"/>
<path d="M42,160 L278,160 L278,230 Q278,248 260,248 L60,248 Q42,248 42,230 z" fill="var(--fill2)" opacity="0.9"/>
<text class="ia-h" x="160" y="195" text-anchor="middle">PREVALENCE</text>
<text class="ia-v" x="160" y="211" text-anchor="middle">(all existing cases now)</text>
<line x1="240" y1="250" x2="240" y2="272" stroke="var(--ink)" stroke-width="2"/>
<line x1="240" y1="272" x2="290" y2="288" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#ia-ar)"/>
<text class="ia-v" x="296" y="292" text-anchor="start">Out: cure or death</text>
<rect x="300" y="60" width="120" height="34" rx="6" fill="var(--fill4)" stroke="var(--line)" stroke-width="1"/>
<text class="ia-h" x="360" y="82" text-anchor="middle">P ≈ I × duration</text>
<text class="ia-s" x="300" y="112" text-anchor="start">↑ duration (e.g., new</text>
<text class="ia-s" x="300" y="125" text-anchor="start">drug prolongs life, no</text>
<text class="ia-s" x="300" y="138" text-anchor="start">cure) → ↑ prevalence</text>
<rect x="20" y="304" width="400" height="88" rx="8" fill="var(--paper)" stroke="var(--line)" stroke-width="1"/>
<text class="ia-v" x="30" y="322" text-anchor="start">Cumulative incidence = new cases in period ÷ population at risk</text>
<text class="ia-s" x="30" y="338" text-anchor="start">   e.g., 50 ÷ 9,800 × 1,000 = 5.1 per 1,000 per year (risk)</text>
<text class="ia-v" x="30" y="356" text-anchor="start">Point prevalence = all existing cases ÷ total population at that time</text>
<text class="ia-s" x="30" y="372" text-anchor="start">   e.g., 250 ÷ 10,000 = 2.5% (burden, service needs)</text>
<text class="ia-s" x="30" y="386" text-anchor="start">Type 1 diabetes: low incidence, lifelong → high prevalence</text>
<text class="ia-h" x="555" y="60" text-anchor="middle">From data to action</text>
<line x1="580.1" y1="151.2" x2="606.3" y2="170.3" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#ia-ar)"/>
<line x1="623.4" y1="219.1" x2="613.4" y2="250.0" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#ia-ar)"/>
<line x1="572.2" y1="281.3" x2="539.8" y2="281.3" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#ia-ar)"/>
<line x1="497.2" y1="251.9" x2="487.2" y2="221.0" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#ia-ar)"/>
<line x1="502.1" y1="171.4" x2="528.3" y2="152.4" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#ia-ar)"/>
<circle cx="555.0" cy="133.0" r="30" fill="var(--fill1)" stroke="var(--c1)" stroke-width="1.5"/>
<text class="ia-h" x="555.0" y="130.0" text-anchor="middle">1</text>
<text class="ia-s" x="555.0" y="143.0" text-anchor="middle">Define</text>
<circle cx="633.0" cy="189.7" r="30" fill="var(--fill1)" stroke="var(--c1)" stroke-width="1.5"/>
<text class="ia-h" x="633.0" y="186.7" text-anchor="middle">2</text>
<text class="ia-s" x="633.0" y="199.7" text-anchor="middle">Collect</text>
<circle cx="603.2" cy="281.3" r="30" fill="var(--fill1)" stroke="var(--c1)" stroke-width="1.5"/>
<text class="ia-h" x="603.2" y="278.3" text-anchor="middle">3</text>
<text class="ia-s" x="603.2" y="291.3" text-anchor="middle">Stratify</text>
<circle cx="506.8" cy="281.3" r="30" fill="var(--fill1)" stroke="var(--c1)" stroke-width="1.5"/>
<text class="ia-h" x="506.8" y="278.3" text-anchor="middle">4</text>
<text class="ia-s" x="506.8" y="291.3" text-anchor="middle">Investigate</text>
<circle cx="477.0" cy="189.7" r="30" fill="var(--fill1)" stroke="var(--c1)" stroke-width="1.5"/>
<text class="ia-h" x="477.0" y="186.7" text-anchor="middle">5</text>
<text class="ia-s" x="477.0" y="199.7" text-anchor="middle">Act &amp; refine</text>
<text class="ia-v" x="555" y="219" text-anchor="middle">Improve health</text>
<text class="ia-s" x="555" y="336" text-anchor="middle">Stratify by geography, insurance,</text>
<text class="ia-s" x="555" y="349" text-anchor="middle">language, age to expose disparities;</text>
<text class="ia-s" x="555" y="362" text-anchor="middle">an observed gap is not proof of cause</text>
<text class="ia-s" x="555" y="375" text-anchor="middle">(avoid the ecological fallacy)</text>
</svg>`

export default {
  summary: [
    '**Digital health** is the systematic use of information and communications technology, computer science and data to support decisions by individuals, the workforce and health systems (CDC). It can reduce inefficiency and cost and improve access, quality and personalization. **Technology is a tool**: it is **not a substitute for equitable access or a therapeutic relationship**.',
    'Tools: **telehealth** (access across distance), **remote patient monitoring** (BP cuffs, CGMs, scales, oximeters), **wearables**, **mHealth apps**, **EHRs**, **patient portals**, **clinical decision support** (interaction alerts, screening reminders), **AI/ML**, population **analytics** (registries, dashboards, GIS) and digital **surveillance** (electronic case reporting, syndromic surveillance). **Augmented intelligence** means AI **supports, not replaces**, clinical judgment.',
    'Across prevention: **primary** (vaccine reminders, education), **secondary** (EHR screening alerts, outreach to patients overdue for colorectal screening), **tertiary** (home BP monitoring, chronic disease dashboards). **Digital equity**: broadband, device cost, digital literacy and language barriers can exclude patients, so digital health should **reduce barriers, not create new ones**.',
    '**Incidence** = **new** cases ÷ population **at risk** over a period (risk); **prevalence** = **all existing** cases ÷ total population at a point (burden). **Prevalence ≈ incidence × duration**, so long, non-fatal diseases (type 1 diabetes) have low incidence but high prevalence. Outcomes: **morbidity**, **mortality** (e.g., infant mortality per 1,000 live births), **care quality** (screening completion, BP control).',
    '**Surveillance** is ongoing, systematic collection, analysis, interpretation and dissemination (reportable diseases, syndromic, chronic). The **analytic cycle**: define → collect/validate → **stratify** → investigate with communities → intervene/monitor/refine. Data sources: **CDC WONDER, NHANES, County Health Rankings, Census, state health departments, PubMed**. Use data responsibly: protect privacy, **avoid the ecological fallacy**, check data quality, engage communities.',
  ],
  sections: [
    {
      id: 'tools',
      title: 'Digital health tools',
      nodes: [
        {
          type: 'table',
          title: 'Digital health technologies and their uses',
          head: ['Technology', 'Examples', 'Clinical/population use'],
          rows: [
            ['**Telehealth/telemedicine**', 'Video and phone visits, secure messaging, virtual specialty consults', '**Expands access**, especially with transportation or geographic barriers'],
            ['**Remote patient monitoring (RPM)**', 'Connected BP monitors, **continuous glucose monitors**, digital scales, pulse oximeters', 'Monitors chronic conditions between visits'],
            ['**Wearables**', 'Smartwatches, fitness trackers, wearable ECG, activity sensors', 'Activity, heart rate, sleep, selected physiology'],
            ['**Mobile health (mHealth)**', 'Medication reminders, nutrition and activity apps, symptom trackers', 'Health promotion, self-management, preventive behaviors'],
            ['**Electronic health records (EHRs)**', 'Digital records, **e-prescribing**, electronic documentation', 'Organizes information; **care coordination and quality improvement**'],
            ['**Patient portals**', 'Online labs, scheduling, refill requests, secure messaging', 'Engagement, communication, access to information'],
            ['**Clinical decision support (CDS)**', '**Drug-interaction and medication safety alerts**, automated screening reminders', 'Flags risk; applies evidence-based recommendations'],
            ['**AI and machine learning**', 'AI-assisted image analysis, predictive risk models, documentation tools', 'Diagnosis, risk identification, decision-making'],
            ['**Population health analytics**', '**EHR-based registries**, dashboards, **geographic information systems (GIS)**', 'Disease patterns, **care gaps**, geographic differences'],
            ['**Digital public health surveillance**', '**Electronic case reporting**, **syndromic surveillance**, electronic registries', 'Monitoring, **outbreak detection**, public health response'],
          ],
        },
        { type: 'slide', n: 13, caption: 'Artificial intelligence (computational methods that recognize patterns, classify, generate content or predict) vs augmented intelligence (an approach in which AI supports human expertise without replacing professional judgment).', identify: ['Artificial intelligence: what the technology does', 'Augmented intelligence: how it is used', 'Support, not replace'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why "augmented" intelligence',
          text: 'Models are trained on past data, so they inherit its **gaps and biases** (e.g., underrepresented groups, missing social context) and can be confidently wrong outside the data they were trained on. The clinician supplies what the model lacks (exam, context, patient values) and remains **accountable**. That is why the AMA and the lecture frame AI as a tool that **supports** judgment. Automation bias (over-trusting alerts) and alert fatigue (ignoring them) are the two failure modes.',
          beyondLecture: true,
        },
        { type: 'slide', n: 17, caption: 'Digital tools across prevention. Primary (prevent disease): digital education, vaccination reminders, activity tracking, e.g., portal reminders for immunizations. Secondary (detect early): EHR screening alerts, automated reminders, population outreach, e.g., patients overdue for colorectal cancer screening. Tertiary (reduce complications): RPM, chronic disease dashboards, virtual follow-up, e.g., home BP monitoring.', identify: ['Primary prevention', 'Secondary prevention', 'Tertiary prevention'] },
        {
          type: 'list',
          items: [
            '**Hypertension case (slide 18):** a 54-year-old with office BP 152/94. Digital tools: **monitor** (connected home BP shows patterns over time), **support** (activity tracking, lifestyle goals, virtual follow-up), **identify gaps** (EHR dashboards flag patients with uncontrolled BP).',
            '**Osteopathic lens:** treat the whole person. Consider **stress, nutrition, physical activity, sleep, medication access and social circumstances** alongside the readings.',
            '**Digital equity (slide 19):** Patient A has reliable internet, an affordable BP monitor, comfort with apps and accessible telehealth, so can participate. Patient B faces unreliable broadband, device cost, limited digital literacy and language/accessibility needs, so **may be excluded**. Physician’s role: **assess barriers, offer alternatives (phone visits, loaner devices, interpreters), monitor disparities**. Digital health should reduce barriers to care, not create new ones.',
          ],
        },
      ],
    },
    {
      id: 'measures',
      title: 'Population health measures',
      nodes: [
        {
          type: 'list',
          items: [
            '**From individual records to population measures:** step 1, individual EHR data (e.g., BP readings: Patient A 152/94 uncontrolled, B 128/78 controlled, C 146/92 uncontrolled). Step 2, combine across a defined population and calculate a measure: **numerator** = patients meeting the definition (120 uncontrolled), **denominator** = eligible patients (300 with hypertension) → **40%** uncontrolled.',
          ],
        },
        { type: 'svg', title: 'Incidence, prevalence and the analytic cycle', svg: iaSvg },
        { type: 'slide', n: 22, caption: 'Incidence: new cases in a defined population over time. Cumulative incidence = new cases during the period ÷ population initially at risk; e.g., 50 new cases among 9,800 disease-free people = 5.1 per 1,000 per year. Incidence measures risk, not how many people currently have the disease.', identify: ['Cumulative incidence formula', 'Population at risk (9,800)', 'New cases (50)', '5.1 per 1,000'] },
        { type: 'slide', n: 23, caption: 'Prevalence: all existing cases at a point or period. Point prevalence = existing cases ÷ total population at that time; prevalence depends on incidence and disease duration. (The slide’s example has a numerator mismatch; see the note below.)', identify: ['Point prevalence formula', 'Total population (10,000)', 'Existing cases', 'Incidence × duration'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Slide 23’s example numbers don’t match',
          text: 'The example box says **50** individuals currently living with the condition, but the calculation uses **250 ÷ 10,000 = 2.5%**. With 50 cases, point prevalence is **50 ÷ 10,000 = 0.5%**. The formula is right; use one consistent numerator. (250 cases gives 2.5%.)',
        },
        {
          type: 'table',
          title: 'Incidence vs prevalence',
          head: ['', 'Incidence', 'Prevalence'],
          rows: [
            ['**Counts**', '**New** cases', '**All existing** cases'],
            ['**Denominator**', 'Population **at risk** (disease-free at start)', '**Total** population at that time'],
            ['**Answers**', 'How many people **develop** the disease over time? (risk, trends)', 'How many people **currently have** it? (burden, service needs)'],
            ['**Best study design**', 'Cohort', 'Cross-sectional'],
            ['**↑ survival without cure** (e.g., new HIV therapy)', 'No change', '**↑**'],
            ['**Effective primary prevention** (e.g., vaccine)', '**↓**', '↓ over time'],
            ['**Faster cure / higher case fatality**', 'No change', '**↓**'],
            ['**Example**', 'Type 1 diabetes: few new cases/year', 'Lifelong → large prevalence'],
          ],
          caption: 'Lecture: definitions, formulas and the type 1 diabetes example. Effects of changes and study designs are board-standard.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Prevalence and predictive value',
          text: 'Prevalence determines **predictive values**: as prevalence (pretest probability) rises, **PPV rises and NPV falls**; sensitivity and specificity do **not** change. That is why a screening test performs differently in a high-risk clinic than in the general population.',
          beyondLecture: true,
        },
        { type: 'slide', n: 25, caption: 'Beyond cases: morbidity (illness and disability, e.g., diabetes prevalence, disability rates, complications), mortality (deaths, e.g., infant mortality, heart disease mortality, age-adjusted death rates) and care quality (screening completion, avoidable admissions, BP control).', identify: ['Morbidity', 'Mortality', 'Care quality'] },
        {
          type: 'table',
          title: 'Vital statistics',
          head: ['Data', 'Content', 'Examples'],
          rows: [
            ['**Birth data**', 'Births and maternal–infant health', 'Live births, birthweight, gestational age'],
            ['**Death data**', 'Mortality and causes of death', 'Underlying cause of death, age at death, trends'],
            ['**Population indicators**', 'Measures derived from vital records', '**Infant mortality rate** (deaths before age 1 per **1,000 live births**), birth rates, cause-specific death rates'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Rates and age adjustment',
          items: [
            '**Infant mortality** = deaths < 1 yr ÷ live births × 1,000; **neonatal** < 28 days; **maternal mortality** per 100,000 live births.',
            '**Age-adjusted rates** remove differences in age structure, so an older population (e.g., Florida) can be compared fairly with a younger one; crude rates can mislead.',
            '**Case fatality rate** = deaths from a disease ÷ people with that disease (a proportion, not a true rate).',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'surveillance',
      title: 'Surveillance and data sources',
      nodes: [
        { type: 'slide', n: 26, caption: 'Public health surveillance: ongoing systematic collection, analysis, interpretation and dissemination of health data (collect → analyze → interpret → share and act). Examples: reportable diseases (measles, TB), syndromic surveillance (ED symptoms and visit patterns), chronic disease monitoring.', identify: ['Collect', 'Analyze', 'Interpret', 'Share & act', 'Reportable / syndromic / chronic'] },
        {
          type: 'table',
          title: 'Types of surveillance',
          head: ['Type', 'How it works', 'Example'],
          rows: [
            ['**Passive**', 'Clinicians and labs report notifiable diseases as required', 'Most state reportable disease systems; cheap but under-reports'],
            ['**Active**', 'Health department actively seeks cases', 'Calling hospitals during an outbreak; more complete, costly'],
            ['**Syndromic**', 'Near-real-time pre-diagnostic data (ED chief complaints, OTC sales)', 'Early detection of influenza-like illness or bioterrorism'],
            ['**Sentinel**', 'Selected sites report in detail', 'ILINet influenza surveillance'],
          ],
          beyondLecture: true,
        },
        { type: 'slide', n: 28, caption: 'Where physicians can find population data: CDC WONDER (mortality, births, queryable datasets), NHANES (nationally representative interviews, exams and labs), County Health Rankings & Roadmaps (county indicators), US Census Bureau (demographics), state health departments (surveillance data), PubMed (research literature).', identify: ['CDC WONDER', 'NHANES', 'County Health Rankings', 'Census', 'State health departments', 'PubMed'] },
        {
          type: 'list',
          items: [
            '**Technology-supported evidence search:** (1) **identify** the problem with population data (e.g., low hypertension control in a community); (2) **search** PubMed with keywords, **MeSH terms** and filters (e.g., home BP monitoring AND hypertension); (3) **appraise and apply**: study quality, relevance, feasibility, patient needs, fit with the population.',
          ],
        },
      ],
    },
    {
      id: 'gaps',
      title: 'From data to action: care gaps and disparities',
      nodes: [
        { type: 'slide', n: 31, caption: 'The analytic cycle: define the population and outcome; collect and validate data; stratify results to find variation and disparities; investigate causes and partner with communities; intervene, monitor and refine. Each cycle informs the next.', identify: ['Define', 'Collect', 'Stratify', 'Investigate', 'Act & refine'] },
        {
          type: 'list',
          items: [
            '**Identifying preventive care gaps (slide 32):** (1) use an **EHR registry** to find patients due for a service (e.g., colorectal cancer screening); (2) measure completion with consistent definitions: **completed screenings ÷ eligible patients × 100**; (3) **stratify** by geography, insurance, language or age; (4) investigate barriers and documentation gaps (transportation, scheduling, cost, outside records) and respond with targeted outreach.',
            '**Clinical takeaway:** an EHR can flag a **potential** gap, but understanding and closing it takes **clinical judgment** and attention to the patient’s circumstances (screening done elsewhere, declined, or contraindicated).',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Slide 32 formula typo',
          text: 'Slide 32 shows "Completed screening **+** eligible patients × 100" and "HER registry". The completion rate is completed ÷ eligible × 100 (a proportion), and "HER" means **EHR**.',
        },
        { type: 'slide', n: 33, caption: 'Illustrative dashboard: Practice A screened 720 of 900 eligible patients (80%); Practice B screened 420 of 700 (60%). The 20-percentage-point difference is an observed difference, not proof of a specific cause.', identify: ['Practice A 80%', 'Practice B 60%', '20 percentage points', 'Observed, not causal'] },
        { type: 'slide', n: 34, caption: 'Rural hypertension control: 74% of urban vs 51% of rural patients have documented BP control (23-percentage-point gap). Steps: validate (definitions, measurement, data completeness), investigate (transportation, affordability, follow-up access, connectivity), intervene (accessible monitoring, follow-up, support), evaluate and refine.', identify: ['Urban 74%', 'Rural 51%', 'Validate', 'Investigate', 'Intervene', 'Evaluate'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Percentage points vs percent',
          text: 'From 60% to 80% is a **20-percentage-point** (absolute) difference but a **33% relative** increase (20 ÷ 60). Absolute differences tell you how many more patients are affected, the basis for **NNT** (1 ÷ absolute risk reduction). Relative differences sound larger, so always check which one a report uses.',
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Responsible use of population data',
          head: ['Principle', 'Meaning'],
          rows: [
            ['**Protect privacy**', 'Use authorized data; safeguard PHI; **minimum necessary** access (HIPAA)'],
            ['**Avoid the ecological fallacy**', 'Population-level patterns **do not determine** an individual patient’s characteristics or outcomes'],
            ['**Evaluate data quality**', 'Missing data, small samples, **selection bias**, differing definitions'],
            ['**Engage communities**', 'Include patient and community perspectives in interpreting differences and designing interventions'],
          ],
          caption: 'Population data inform clinical decisions; they do not replace individualized assessment or clinical judgment.',
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Cumulative incidence is calculated as:',
      choices: [
        { text: 'New cases during a period ÷ population initially at risk', why: 'Correct.' },
        { text: 'All existing cases ÷ total population', why: 'Prevalence.' },
        { text: 'Deaths ÷ cases', why: 'Case fatality.' },
        { text: 'New cases ÷ existing cases', why: 'No.' },
        { text: 'Existing cases × duration', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Measures risk.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'In a town of 9,800 disease-free people, 50 develop the disease over 1 year. The cumulative incidence is about:',
      choices: [
        { text: '5.1 per 1,000 per year', why: 'Correct.' },
        { text: '50 per 1,000', why: 'No.' },
        { text: '0.5 per 1,000', why: 'No.' },
        { text: '2.5%', why: 'Prevalence example.' },
        { text: '196 per 1,000', why: 'No.' },
      ],
      answer: 0,
      explanation: '50 ÷ 9,800 × 1,000.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Prevalence is approximately equal to:',
      choices: [
        { text: 'Incidence × average disease duration', why: 'Correct.' },
        { text: 'Incidence ÷ duration', why: 'No.' },
        { text: 'Mortality × incidence', why: 'No.' },
        { text: 'Incidence − mortality', why: 'No.' },
        { text: 'Sensitivity × specificity', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Steady-state relationship.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'A new drug prolongs survival in a chronic disease but does not cure it. What happens to incidence and prevalence?',
      choices: [
        { text: 'Incidence unchanged; prevalence increases', why: 'Correct.' },
        { text: 'Both increase', why: 'Incidence unchanged.' },
        { text: 'Both decrease', why: 'No.' },
        { text: 'Incidence decreases; prevalence unchanged', why: 'No.' },
        { text: 'Incidence increases; prevalence decreases', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Longer duration.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'f5',
      stem: '"Augmented intelligence" emphasizes that AI:',
      choices: [
        { text: 'Supports clinicians without replacing their judgment', why: 'Correct.' },
        { text: 'Replaces clinical decision-making', why: 'Opposite.' },
        { text: 'Is only used for billing', why: 'No.' },
        { text: 'Is free of bias', why: 'No.' },
        { text: 'Generates content only', why: 'That is AI generally.' },
      ],
      answer: 0,
      explanation: 'Human remains accountable.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'An EHR alert identifying patients overdue for colorectal cancer screening supports which level of prevention?',
      choices: [
        { text: 'Secondary', why: 'Correct.' },
        { text: 'Primary', why: 'No.' },
        { text: 'Tertiary', why: 'No.' },
        { text: 'Quaternary', why: 'No.' },
        { text: 'None', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Early detection.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Monitoring emergency department chief complaints for a rise in influenza-like illness is:',
      choices: [
        { text: 'Syndromic surveillance', why: 'Correct.' },
        { text: 'Reportable disease surveillance', why: 'Confirmed diagnoses.' },
        { text: 'Vital statistics', why: 'Births/deaths.' },
        { text: 'A cohort study', why: 'No.' },
        { text: 'Clinical decision support', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Pre-diagnostic data.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which data source provides nationally representative interview, physical exam and laboratory data on US adults?',
      choices: [
        { text: 'NHANES', why: 'Correct.' },
        { text: 'CDC WONDER', why: 'Queryable mortality/births.' },
        { text: 'County Health Rankings', why: 'County indicators.' },
        { text: 'US Census', why: 'Demographics.' },
        { text: 'PubMed', why: 'Literature.' },
      ],
      answer: 0,
      explanation: 'Exams and labs.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Infant mortality rate is expressed as deaths before age 1 per:',
      choices: [
        { text: '1,000 live births', why: 'Correct.' },
        { text: '100,000 population', why: 'No.' },
        { text: '1,000 women', why: 'No.' },
        { text: '100,000 live births', why: 'Maternal mortality.' },
        { text: '1,000 pregnancies', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Vital statistics indicator.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Concluding that a patient must have low income because she lives in a low-income county is an example of:',
      choices: [
        { text: 'Ecological fallacy', why: 'Correct.' },
        { text: 'Selection bias', why: 'No.' },
        { text: 'Lead-time bias', why: 'No.' },
        { text: 'Confounding', why: 'No.' },
        { text: 'Recall bias', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Group data ≠ individual.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Drug-interaction alerts in the EHR are an example of:',
      choices: [
        { text: 'Clinical decision support', why: 'Correct.' },
        { text: 'Remote patient monitoring', why: 'No.' },
        { text: 'mHealth', why: 'No.' },
        { text: 'GIS', why: 'No.' },
        { text: 'Syndromic surveillance', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Medication safety.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Public health surveillance is defined as:',
      choices: [
        { text: 'Ongoing systematic collection, analysis, interpretation and dissemination of health data', why: 'Correct.' },
        { text: 'A one-time survey', why: 'Ongoing.' },
        { text: 'Individual diagnosis', why: 'No.' },
        { text: 'Billing review', why: 'No.' },
        { text: 'Randomized trial', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Continuous monitoring and reassessment.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A clinic dashboard shows Practice A screened 720 of 900 eligible patients and Practice B screened 420 of 700. The medical director says Practice B’s physicians are less diligent. Best response?',
      choices: [
        { text: 'The 20-point gap is an observed difference; stratify and investigate causes (patient mix, access, documentation) before concluding', why: 'Correct.' },
        { text: 'Agree and discipline Practice B', why: 'Not proven.' },
        { text: 'The difference is 33 percentage points', why: '80% vs 60% = 20 points.' },
        { text: 'Ignore the data', why: 'No.' },
        { text: 'Stop screening at Practice B', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Observed difference, not causal proof.',
      omm: false,
    },
    {
      id: 'c2',
      stem: 'A 54-year-old rural man has office BP 152/94. He has no broadband, limited smartphone skills and cannot afford a BP cuff. The clinic’s new program relies on an app-connected monitor. Best approach?',
      choices: [
        { text: 'Offer alternatives (loaner cuff, phone check-ins, paper log) and monitor for digital disparities', why: 'Correct.' },
        { text: 'Exclude him from the program', why: 'Widens the gap.' },
        { text: 'Require him to buy a smartphone', why: 'No.' },
        { text: 'Rely on yearly office readings only', why: 'Suboptimal.' },
        { text: 'Increase medication without data', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Reduce barriers, don’t create them.',
      omm: false,
    },
    {
      id: 'c3',
      stem: 'A county of 10,000 people has 250 people currently living with a condition. Point prevalence is:',
      choices: [
        { text: '2.5%', why: 'Correct.' },
        { text: '0.5%', why: 'That would be 50 cases.' },
        { text: '25%', why: 'No.' },
        { text: '5.1 per 1,000', why: 'Incidence example.' },
        { text: 'Cannot be calculated', why: 'It can.' },
      ],
      answer: 0,
      explanation: '250 ÷ 10,000.',
      omm: false,
    },
    {
      id: 'c4',
      stem: 'An EHR registry flags a 66-year-old as overdue for colorectal cancer screening. At the visit, he reports a normal colonoscopy 4 years ago at another health system. Best next step?',
      choices: [
        { text: 'Obtain and document the outside report; he is not due', why: 'Correct.' },
        { text: 'Order a colonoscopy because the EHR says so', why: 'Unnecessary.' },
        { text: 'Order FIT anyway', why: 'Not indicated.' },
        { text: 'Remove him from the registry without records', why: 'Document.' },
        { text: 'Ignore the alert permanently', why: 'No.' },
      ],
      answer: 0,
      explanation: 'EHR flags a potential gap; clinical judgment confirms.',
      omm: false,
    },
    {
      id: 'c5',
      stem: 'An AI sepsis model flags a 40-year-old post-op patient as high risk. Vitals: HR 88, BP 124/78, T 37.1 °C, RR 14; he is comfortable and ambulating. What is the most appropriate use of the alert?',
      choices: [
        { text: 'Reassess the patient and integrate the alert with clinical findings before acting', why: 'Correct.' },
        { text: 'Start broad-spectrum antibiotics because the model said so', why: 'Automation bias.' },
        { text: 'Disable all alerts', why: 'No.' },
        { text: 'Transfer to ICU', why: 'No.' },
        { text: 'Ignore it without examining', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Augmented, not replaced.',
      omm: false,
    },
    {
      id: 'c6',
      stem: 'EHR data show 74% of urban vs 51% of rural hypertensive patients have controlled BP. According to the lecture, what is the first step?',
      choices: [
        { text: 'Validate the data: confirm BP definitions, measurement and completeness', why: 'Correct.' },
        { text: 'Close rural clinics', why: 'No.' },
        { text: 'Conclude rural patients are nonadherent', why: 'No.' },
        { text: 'Intervene before checking data', why: 'Validate first.' },
        { text: 'Publish the result as causal', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Validate → investigate → intervene → evaluate.',
      omm: false,
    },
    {
      id: 'c7',
      stem: 'A health department wants to know the leading causes of death in its state over 10 years. Best data source?',
      choices: [
        { text: 'CDC WONDER', why: 'Correct.' },
        { text: 'NHANES', why: 'Exam/lab survey.' },
        { text: 'PubMed', why: 'Literature.' },
        { text: 'Patient portal', why: 'No.' },
        { text: 'US Census', why: 'Demographics.' },
      ],
      answer: 0,
      explanation: 'Queryable mortality data.',
      omm: false,
    },
    {
      id: 'c8',
      stem: 'A 54-year-old with hypertension (152/94) uses a home monitor. Readings are higher on workdays; he sleeps 5 hours and has neck and upper back tension with tenderness at the suboccipitals and upper thoracic paraspinals. Which plan best reflects the lecture’s osteopathic lens?',
      choices: [
        { text: 'Use the data with a whole-person plan: address stress, sleep, activity, medication access; consider OMT for somatic dysfunction as an adjunct', why: 'Correct.' },
        { text: 'Only increase antihypertensive dose', why: 'Ignores context.' },
        { text: 'Discontinue home monitoring', why: 'No.' },
        { text: 'Treat with OMT alone and stop medications', why: 'Unsafe.' },
        { text: 'Refer to cardiology only', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Treat the person, not just the number.',
      omm: true,
    },
  ],
}
