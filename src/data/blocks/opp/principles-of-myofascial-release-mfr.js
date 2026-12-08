// Source: OPP/F26 Principles of Myofascial Release (MFR).pptx — Eng Huu, DO (37 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const curveSvg = `
<svg viewBox="0 0 680 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Stress-strain curve with toe, elastic and plastic regions, and creep">
<style>
.ss-t{fill:var(--ink);font-size:13px;font-weight:700}
.ss-s{fill:var(--muted);font-size:11px}
</style>
<line x1="60" y1="270" x2="400" y2="270" stroke="var(--line)" stroke-width="1.5"/>
<line x1="60" y1="270" x2="60" y2="40" stroke="var(--line)" stroke-width="1.5"/>
<text class="ss-s" x="230" y="296" text-anchor="middle">Strain (elongation)</text>
<text class="ss-s" x="22" y="155" transform="rotate(-90 22 155)" text-anchor="middle">Stress (load)</text>
<rect x="60" y="40" width="60" height="230" fill="var(--fill3)" opacity="0.6"/>
<rect x="120" y="40" width="130" height="230" fill="var(--fill2)" opacity="0.6"/>
<rect x="250" y="40" width="130" height="230" fill="var(--fill4)" opacity="0.6"/>
<path d="M60 270 C 90 265, 110 250, 120 236 L 250 96 C 290 64, 330 60, 360 86 L 372 120" stroke="var(--c1)" stroke-width="3" fill="none"/>
<circle cx="250" cy="96" r="5" fill="var(--c5)"/>
<text class="ss-t" x="90" y="60" text-anchor="middle">Toe</text>
<text class="ss-s" x="90" y="76" text-anchor="middle">crimp</text>
<text class="ss-s" x="90" y="90" text-anchor="middle">straightens</text>
<text class="ss-t" x="185" y="60" text-anchor="middle">Elastic</text>
<text class="ss-s" x="185" y="76" text-anchor="middle">returns to length</text>
<text class="ss-s" x="185" y="90" text-anchor="middle">(Hooke's law)</text>
<text class="ss-t" x="315" y="140" text-anchor="middle">Plastic</text>
<text class="ss-s" x="315" y="156" text-anchor="middle">permanent</text>
<text class="ss-s" x="315" y="170" text-anchor="middle">elongation</text>
<text class="ss-s" x="258" y="112">yield point</text>
<text class="ss-s" x="372" y="136">failure</text>
<line x1="440" y1="270" x2="650" y2="270" stroke="var(--line)" stroke-width="1.5"/>
<line x1="440" y1="270" x2="440" y2="80" stroke="var(--line)" stroke-width="1.5"/>
<text class="ss-t" x="545" y="60" text-anchor="middle">Creep</text>
<text class="ss-s" x="545" y="296" text-anchor="middle">Time (constant load)</text>
<text class="ss-s" x="425" y="175" transform="rotate(-90 425 175)" text-anchor="middle">Length</text>
<path d="M440 230 L 450 170 C 490 130, 560 112, 640 104" stroke="var(--c3)" stroke-width="3" fill="none"/>
<text class="ss-s" x="470" y="220">gradual elongation</text>
<text class="ss-s" x="470" y="234">under constant stress →</text>
<text class="ss-s" x="470" y="248">the "release" you follow</text>
</svg>`

export default {
  summary: [
    '**Myofascial release (MFR)** = "a system of diagnosis and treatment which engages **continual palpatory feedback** to achieve release of myofascial tissues." **Direct MFR** loads the **restrictive barrier** with constant force until release; **indirect MFR** takes the tissue to **ease** and follows the path of least resistance; **combined MFR** engages both at once (advanced).',
    'On the direct/indirect chart, **MFR sits on the line: it can be direct OR indirect**. Indirect-only: **counterstrain, FPR, functional**. Direct-only: **HVLA, articulatory, muscle energy, soft tissue**. Either: cranial, Still, visceral, lymphatic, BLT/LAS, INR, **MFR**.',
    '**Fascia** wraps and separates everything in a **continuous 3-D web (tensegrity)**, so tension anywhere spreads everywhere. Functions: **packaging, protection, posture, passageways, homeostasis, fascial continuity**. It can **contract** (fibroblasts express **α-smooth muscle actin**), and it is **viscoelastic**: it stiffens with fast loading and yields with slow, sustained loading (**creep**), which is why MFR holds and waits.',
    'Laws to know: **Hooke** (stress ∝ strain within the elastic limit), **Newton\'s 3rd** (equal and opposite reaction), **Davis** (soft tissue remodels to the forms and functions imposed on it). Stress-strain curve: **toe → elastic → plastic** (past yield = permanent change). **Hysteresis** = energy lost between loading and unloading. **Piezoelectricity**: compressed (concave) side becomes **electronegative → osteoblasts** lay down bone.',
    'Mechanoreceptors: **Golgi** (strong stretch/contraction → ↓ tone), **Pacinian** (rapid pressure change and **vibration** → proprioception), **Ruffini** (sustained/tangential pressure → **↓ sympathetic** activity), **interstitial free endings** (most abundant; pressure, light touch, nociception → vasodilation changes). Contraindications for MFR are mostly **relative** (acute sprain, fracture, osteoporosis, malignancy, infection, neurovascular compromise); **absolute** = no consent/cooperation, can\'t position, can\'t respond.',
  ],

  sections: [
    {
      id: 'definition',
      title: 'Definition, types and where MFR fits',
      nodes: [
        { type: 'callout', variant: 'mechanism', title: 'Definition', text: 'MFR is "a system of diagnosis and treatment which engages **continual palpatory feedback** to achieve release of myofascial tissues." The physician **contacts** the myofascial structures, **adjusts** the tissues toward normal position and function, and **promotes a positive change** in the body.' },
        {
          type: 'table',
          head: ['Type', 'What you do'],
          rows: [
            ['**Direct MFR**', 'Engage the **restrictive barrier**; load the tissue with a **constant force** until release occurs'],
            ['**Indirect MFR**', 'Engage the **position of ease**; guide the tissue along the **path of least resistance** until free movement is achieved'],
            ['**Combined MFR**', 'Engage direct and indirect barriers **simultaneously** (advanced)'],
          ],
        },
        {
          type: 'table',
          title: 'Direct vs indirect techniques (lecture chart)',
          head: ['Indirect only', 'Can be either (on the line)', 'Direct only'],
          rows: [
            ['**Counterstrain**', '**Myofascial release**', '**Thrust (HVLA)**'],
            ['**Facilitated positional release**', 'Visceral manipulation', '**Articulatory**'],
            ['**Functional method**', 'Osteopathy in the cranial field', '**Muscle energy**'],
            ['', 'Still technique', '**Soft tissue**'],
            ['', 'Lymphatic techniques', ''],
            ['', 'BLT / LAS', ''],
            ['', 'Integrated neuromuscular release', ''],
          ],
          caption: 'Many board sources list **BLT/LAS as indirect**; the lecture chart draws it across the line.',
        },
        { type: 'slide', n: 6, caption: 'Indirect vs direct techniques: MFR straddles the line.', identify: ['Indirect: functional, counterstrain, FPR', 'Direct: HVLA, articulatory, muscle energy, soft tissue', 'Myofascial release in the middle'] },
        {
          type: 'list',
          title: 'History',
          items: [
            'Myofascial-like techniques were first described by **A.T. Still** and his early students.',
            'The name "Myofascial Release" was given by osteopathic physicians **Robert C. Ward, John Goodridge, John Peckham and Anthony Chila**.',
            'Related or sub-categories: **BLT, FPR**, fascial ligamentous release (FLR), facilitated oscillatory release (FOR), **LAS**, integrated neuromusculoskeletal release (INR), **fascial unwinding**.',
          ],
        },
        {
          type: 'table',
          title: 'Models of MFR',
          head: ['Model', 'Techniques', 'Tissue focus', 'Emphasizes'],
          rows: [
            ['**Biomechanical (Ward)**', 'MFR, integrated NR', 'Muscular-fascial relationships', 'Mechanics, anatomic relationships, tight-loose concepts, tethering, interdependent neural relationships'],
            ['**Fascial continuum of the "big bandage" (Chila)**', 'Fascial-ligamentous release', 'Fascia', 'Fascial continuum; treat **proximal to distal**; fulcrum with leverage, torsion and traction; respiratory assistance; reflexive neurologic reset'],
            ['**Bioenergetic (O\'Connell)**', 'Bioelectric fascial activation and release', 'Fascia', 'Bioresponsive electrical potentials; diaphragms, longitudinal cables, tubes; fascia in homeostasis; holographic diagnosing and treating'],
          ],
        },
        { type: 'slide', n: 13, caption: 'Three models of myofascial release.', identify: ['Ward: biomechanical', 'Chila: fascial continuum', 'O\'Connell: bioenergetic'] },
      ],
    },

    {
      id: 'indications',
      title: 'Indications and contraindications',
      nodes: [
        {
          type: 'list',
          title: 'Indications',
          items: [
            'Part of the **musculoskeletal screening exam**: find regions of motion restriction and tissue texture abnormality.',
            '**Reduce** muscle and fascial tension.',
            '**Stretch** and increase elasticity of shortened, inelastic or fibrotic myofascial structures.',
            'Improve **regional and intersegmental ROM**.',
            'Improve **local circulation** (physical and thermodynamic effects) and **distal circulation** (somatosomatic and somatovisceral reflexes).',
            'Increase **venous and lymphatic drainage** to decrease local or distal swelling and edema.',
            'Improve the overall **immune response**.',
            '**Potentiate** other osteopathic techniques.',
          ],
        },
        {
          type: 'table',
          head: ['Absolute contraindications', 'Relative contraindications (may be regional or local)'],
          rows: [
            ['Lack of patient **consent and/or cooperation**', '**Acute strain or sprain**'],
            ['**Inability to position** the patient appropriately', '**Fracture or dislocation**'],
            ['Inability of the patient to **respond** to treatment (severe illness)', '**Neurologic** or **vascular compromise**'],
            ['', '**Osteoporosis, osteopenia**'],
            ['', '**Malignancy** (in the region treated)'],
            ['', '**Infection** (e.g., osteomyelitis)'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          text:
            'MFR is one of the **gentlest** techniques. It is often chosen when HVLA or vigorous articulation is contraindicated (osteoporosis, elderly, acute pain, post-op). "Relative" means you modify the technique (lighter, indirect, away from the lesion), not that you can never treat.',
        },
      ],
    },

    {
      id: 'fascia',
      title: 'Fascia: definition, origin, functions and continuity',
      nodes: [
        { type: 'p', text: '**Fascia** (Stedman): a sheet of fibrous tissue that **envelops the body beneath the skin**; it also encloses muscles and groups of muscles and separates their layers or groups.' },
        { type: 'callout', variant: 'note', text: 'Still: the osteopathic philosophy "has chosen the fascia as a foundation" and called it "one of, if not the deepest living problem ever brought before the mind of man" (Philosophy of Osteopathy, p. 162).' },
        {
          type: 'list',
          title: 'Functions of fascia',
          items: ['**Packaging**', '**Protection**', '**Posture**', '**Passageways** (for nerves, vessels, lymphatics)', '**Homeostasis**', '**Fascial continuity**'],
        },
        { type: 'list', items: [{ text: 'Embryology: fascia, like other connective tissue, develops from **mesoderm** (the lecture\'s "Origins of fascia" chart).', beyondLecture: true }] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Tensegrity',
          items: [
            'All fascia is interconnected in a **three-dimensional web**, so tension is transmitted throughout the body, from one structure to all others.',
            'Consequence for diagnosis: **find the pattern**, and the **most important dysfunctions within the pattern**, not just the painful spot.',
          ],
        },
        { type: 'slide', n: 29, caption: 'Fascia as an interconnected 3-D web (tensegrity).', identify: ['Continuous fascial planes from head to foot'] },
        {
          type: 'list',
          title: 'Diagnosis of fascia',
          items: [
            '**Passive motion testing** of the fascia in a region identifies a **restrictive barrier** and a **position of ease/bind**, ideally in **three directions**.',
            'Regions: spinal segment, local tissues, **cicatrices (scars)**, internal organs, viscera (including suspensory ligaments), joints.',
          ],
        },
        {
          type: 'list',
          title: 'Layer-by-layer palpation (gently increase pressure)',
          ordered: true,
          items: ['Skin', 'Adipose tissue', 'Superficial fascia', 'Muscles', 'Tendons / ligaments', 'Deep fascia', 'Bones', 'Viscera'],
        },
        { type: 'slide', n: 32, caption: 'Layer-by-layer palpation in cross-section.', identify: ['Superficial fascia above muscle', 'Deep fascia around muscle groups'] },
      ],
    },

    {
      id: 'properties',
      title: 'Properties of fascia: the physics behind MFR',
      nodes: [
        {
          type: 'table',
          head: ['Property', 'Definition'],
          rows: [
            ['**Contractility**', 'Actively creates tension between origin and insertion. Fibroblasts, chondroblasts and osteoblasts can express **α-smooth muscle actin** (Schleip 2005)'],
            ['**Elasticity**', 'Returns to original resting shape when forces are removed'],
            ['**Plasticity**', 'Retains the shape attained by deformation; a load larger than the **yield strength** causes **permanent** deformation'],
            ['**Viscosity**', 'A solid continually yields under stress at a measurable rate of deformation'],
            ['**Stress**', 'Reactions of the body to deleterious forces, infection and abnormal states that disturb homeostasis'],
            ['**Strain**', 'Change in shape a body undergoes when acted on by an external force'],
            ['**Relaxation**', 'Ability to reduce tension between origin and insertion'],
            ['**Creep**', 'Gradual elongation over time under **constant** stress'],
            ['**Hysteresis**', 'Restoration of length after loading is slower and less than the deformation, representing **energy loss**; it lessens with successive cycles (stabilization)'],
            ['**Piezoelectricity**', 'Electric polarization produced by mechanical stress'],
          ],
          caption: 'The lecture also lists irritability and distensibility.',
        },
        {
          type: 'table',
          title: 'Three laws',
          head: ['Law', 'Statement'],
          rows: [
            ['**Hooke\'s law**', 'Stress and strain are **directly proportional** to the force applied, provided the **elastic limit** is not exceeded; then the object returns to its original shape when unloaded'],
            ['**Newton\'s 3rd law**', 'For every action there is an **equal and opposite reaction**'],
            ['**Davis\' law**', 'Every change in the **form or function** of soft tissue is followed by definite changes in its internal architecture and secondary changes in its external shape'],
          ],
        },
        { type: 'svg', title: 'Stress-strain curve and creep', svg: curveSvg },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why MFR uses slow, sustained, light force',
          items: [
            '**Viscoelastic change:** stress depends on strain **and strain rate**. Load fast and fluid can\'t move through the ground substance, so the tissue acts **stiffer**. The same load applied **slowly** lets it yield.',
            '**Creep** is the release you feel under your hands during MFR: hold a constant load and the tissue gradually lengthens. Follow it; don\'t force it.',
            '**Toe region:** little stress lengthens the tissue as the **wavy (crimped) collagen** straightens. **Elastic region:** returns to length. **Plastic region:** permanent elongation.',
            '**Hysteresis** with each cycle explains why repeated gentle loading progressively changes tissue texture.',
          ],
        },
        { type: 'slide', n: 22, caption: 'Stress-strain curve: toe, elastic and plastic regions.', identify: ['Toe region (collagen crimp straightening)', 'Elastic region', 'Plastic region and failure'] },
        { type: 'slide', n: 23, caption: 'Creep: elongation over time at constant stress.', identify: ['Curve rising then flattening over time'] },
        {
          type: 'list',
          title: 'Piezoelectric properties of collagen',
          items: [
            'Collagen acts as a **transducer**: it discharges current when stressed and vibrates when placed in a current.',
            '**Biphasic signal:** negative with stress (load), positive with release (unload). Signal strength = amount of stress; polarity = direction.',
            '**Bone:** the **concave (compressed) side becomes electronegative → osteoblasts** lay down bone; the **electropositive** side stimulates **osteoclasts**. This directs remodeling (a mechanism for Wolff\'s law, beyond lecture).',
            'It releases **chemotactic factors** and creates gradients that direct migration of electrically sensitive repair cells, and it **activates** embryologically plastic connective tissue cells.',
          ],
        },
        { type: 'slide', n: 26, caption: 'The piezoelectric phenomenon (Becker, The Body Electric).', identify: ['Mechanical stress → collagen deformation → piezoelectric effect', 'Negative signal → bone growth; positive → absorption'] },
        {
          type: 'p',
          text:
            '**Research (Dodd 2006, Standley, Meltzer):** fibroblasts under repetitive or acyclic strain change shape and alignment, proliferate, and secrete **IL-6 and nitric oxide**, a proposed basis for fibrosis and tissue texture change after injury. Strained fibroblasts lose their actin-rich pseudopodia; in vitro MFR-like loading reverses some of these inflammatory changes.',
        },
      ],
    },

    {
      id: 'receptors',
      title: 'Fascial mechanoreceptors',
      nodes: [
        {
          type: 'table',
          head: ['Receptor', 'Location', 'Responds to', 'Result of stimulus'],
          rows: [
            ['**Golgi tendon organs**', 'Myotendinous junction, aponeurosis attachments, ligaments of peripheral joints, joint capsules', '**Muscular contraction; strong stretch**', '**Tonus decrease** in related striated motor fibers'],
            ['**Pacinian corpuscles**', 'Myotendinous junctions, deep capsular layers, spinal ligaments, investing muscular tissue', '**Rapid pressure changes and vibration**', '**Proprioceptive feedback** for movement control'],
            ['**Ruffini endings**', 'Ligaments of peripheral joints, **dura mater**, outer capsular layers', '**Sustained pressure; tangential forces**', '**Inhibition of the SNS**'],
            ['**Interstitial (free nerve endings)**', '**Most abundant**; periosteum', 'Rapid and sustained pressure; light touch; nociception', '**Changes in vasodilation**'],
          ],
        },
        { type: 'slide', n: 27, caption: 'Fascial mechanoreceptors (lecture table).', identify: ['Golgi, Pacinian, Ruffini, interstitial'] },
        {
          type: 'callout',
          variant: 'mnemonic',
          beyondLecture: true,
          text: '**R**uffini = **R**elax the sympathetics (sustained, slow, tangential pressure, which is exactly what MFR applies). **P**acinian = **P**ulse (vibration, rapid change). **G**olgi = **G**ive (tone drops with strong stretch).',
        },
      ],
    },

    {
      id: 'stacking',
      title: 'How to do it: stacking',
      nodes: [
        {
          type: 'list',
          ordered: true,
          title: 'Indirect or direct stacking',
          items: [
            'Contact the patient at the **appropriate fascial level**.',
            'Move the tissue in **one plane** toward **ease** (indirect) or **bind** (direct) to a **balance point**.',
            'Add the **next plane**, find its balance point.',
            'Add the **third plane**: "stack" all 3.',
            'Hold until you feel a **"creep"** under your hand.',
            'Follow the creep (**do NOT force or encourage it**) until it stops.',
            'Slowly remove your hands and **reassess**.',
          ],
        },
        {
          type: 'callout',
          variant: 'omm',
          beyondLecture: true,
          text:
            'The regional techniques (thoracolumbar, upper thoracic, thoracic inlet) and respiratory cooperation are in the **MFR: Thoracic & Lumbar** block.',
        },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'Which statement BEST describes direct myofascial release?',
      choices: [
        { text: 'Tissue is positioned toward ease', why: 'Indirect MFR.' },
        { text: 'Tissue is loaded into the restrictive barrier until release occurs', why: 'Correct.' },
        { text: 'Patient contracts against physician resistance', why: 'Muscle energy.' },
        { text: 'Treatment uses a rapid thrust', why: 'HVLA.' },
        { text: 'Motion occurs only in one plane', why: 'MFR stacks three planes.' },
      ],
      answer: 1,
      explanation: 'Lecture question 1: direct MFR engages the **restrictive barrier** with constant force until release.',
      omm: true,
    },
    {
      id: 'f2',
      stem: 'Which mechanoreceptor responds best to rapid pressure changes and vibration?',
      choices: [
        { text: 'Ruffini ending', why: 'Sustained pressure, tangential forces.' },
        { text: 'Golgi tendon organ', why: 'Contraction and strong stretch.' },
        { text: 'Pacinian corpuscle', why: 'Correct.' },
        { text: 'Merkel disc', why: 'Not on the fascial table.' },
        { text: 'Free nerve ending', why: 'Pressure, light touch, nociception.' },
      ],
      answer: 2,
      explanation: '**Pacinian** = rapid pressure changes and **vibration** → proprioceptive feedback.',
      omm: true,
    },
    {
      id: 'f3',
      stem: 'Which mechanoreceptor is most likely to respond to strong stretch?',
      choices: [
        { text: 'Golgi tendon organs', why: 'Correct.' },
        { text: 'Interstitial (free nerve endings)', why: 'Pressure, touch, nociception.' },
        { text: 'Meissner corpuscles', why: 'Not on the fascial table.' },
        { text: 'Pacinian corpuscles', why: 'Vibration.' },
        { text: 'Ruffini endings', why: 'Sustained pressure.' },
      ],
      answer: 0,
      explanation: 'Lecture sample question: **GTO** → strong stretch and contraction → **↓ tonus**.',
      omm: true,
    },
    {
      id: 'f4',
      stem: 'Stimulation of which fascial mechanoreceptor inhibits sympathetic activity?',
      choices: [
        { text: 'Golgi tendon organ', why: 'Decreases motor tone.' },
        { text: 'Pacinian corpuscle', why: 'Proprioception.' },
        { text: 'Ruffini ending', why: 'Correct.' },
        { text: 'Interstitial ending', why: 'Vasodilation changes.' },
        { text: 'Muscle spindle', why: 'Not on the table.' },
      ],
      answer: 2,
      explanation: '**Ruffini** (sustained/tangential pressure; peripheral joint ligaments, dura) → **inhibition of the SNS**.',
      omm: true,
    },
    {
      id: 'f5',
      stem: 'On the lecture\'s direct/indirect chart, which technique is indirect only?',
      choices: [
        { text: 'Myofascial release', why: 'Straddles the line.' },
        { text: 'Counterstrain', why: 'Correct.' },
        { text: 'Muscle energy', why: 'Direct.' },
        { text: 'Soft tissue', why: 'Direct.' },
        { text: 'Articulatory', why: 'Direct.' },
      ],
      answer: 1,
      explanation: 'Indirect-only: **counterstrain, FPR, functional**. MFR can be either.',
      omm: true,
    },
    {
      id: 'f6',
      stem: 'Which law states that soft tissue remodels its architecture in response to changes in its form or function?',
      choices: [
        { text: 'Hooke\'s law', why: 'Stress ∝ strain within the elastic limit.' },
        { text: 'Newton\'s 3rd law', why: 'Action–reaction.' },
        { text: 'Davis\' law', why: 'Correct.' },
        { text: 'Wolff\'s law', why: 'Bone (beyond lecture); Davis\' is the soft-tissue version.' },
        { text: 'Starling\'s law', why: 'Cardiac/capillary physiology.' },
      ],
      answer: 2,
      explanation: '**Davis\' law** = soft tissue adapts its internal architecture to imposed form/function.',
      omm: true,
    },
    {
      id: 'f7',
      stem: 'Gradual elongation of connective tissue over time under constant stress is called:',
      choices: [
        { text: 'Hysteresis', why: 'Energy loss between loading and unloading.' },
        { text: 'Creep', why: 'Correct.' },
        { text: 'Plasticity', why: 'Retaining a deformed shape.' },
        { text: 'Piezoelectricity', why: 'Electrical polarization.' },
        { text: 'Elasticity', why: 'Returning to resting shape.' },
      ],
      answer: 1,
      explanation: '**Creep** = elongation over time at a **constant** load: the release followed during MFR.',
      omm: true,
    },
    {
      id: 'f8',
      stem: 'What does the toe region of the stress-strain curve represent?',
      choices: [
        { text: 'Permanent elongation', why: 'Plastic region.' },
        { text: 'Tissue failure', why: 'End of the curve.' },
        { text: 'Straightening of the wavy (crimped) collagen fibers with little stress', why: 'Correct.' },
        { text: 'Return to original length', why: 'Elastic region.' },
        { text: 'Energy loss', why: 'Hysteresis.' },
      ],
      answer: 2,
      explanation: 'Toe: little stress lengthens tissue as the **collagen crimp straightens**.',
      omm: true,
    },
    {
      id: 'f9',
      stem: 'According to the piezoelectric model, on which side of a bone under bending load is bone laid down?',
      choices: [
        { text: 'The convex side, which becomes electronegative', why: 'The concave side is electronegative.' },
        { text: 'The concave (compressed) side, which becomes electronegative and stimulates osteoblasts', why: 'Correct.' },
        { text: 'The electropositive side', why: 'Stimulates osteoclasts.' },
        { text: 'Both sides equally', why: 'No.' },
        { text: 'Neither; collagen has no electrical properties', why: 'It is piezoelectric.' },
      ],
      answer: 1,
      explanation: 'Compressed (concave) side → **electronegative → osteoblasts**; electropositive → osteoclasts.',
      omm: true,
    },
    {
      id: 'f10',
      stem: 'Which is an ABSOLUTE contraindication to myofascial release?',
      choices: [
        { text: 'Osteoporosis', why: 'Relative.' },
        { text: 'Acute sprain', why: 'Relative.' },
        { text: 'Lack of patient consent', why: 'Correct.' },
        { text: 'Malignancy in the region', why: 'Relative.' },
        { text: 'Fracture', why: 'Relative.' },
      ],
      answer: 2,
      explanation: 'Absolute: **no consent/cooperation, can\'t position, can\'t respond** (severe illness).',
      omm: true,
    },
    {
      id: 'f11',
      stem: 'Why does connective tissue feel stiffer when loaded quickly than when the same load is applied slowly?',
      choices: [
        { text: 'Hooke\'s law fails at low loads', why: 'No.' },
        { text: 'Viscoelasticity: at fast rates fluid exchange can\'t keep up, so stress depends on strain rate', why: 'Correct.' },
        { text: 'Piezoelectric current stiffens collagen', why: 'No.' },
        { text: 'Golgi tendon organs contract the fascia', why: 'No.' },
        { text: 'Fascia has no viscosity', why: 'It does.' },
      ],
      answer: 1,
      explanation: '**Viscoelastic change**: stress is a function of strain **and strain rate**; slow loading lets tissue yield, which is why MFR is slow.',
      omm: true,
    },
    {
      id: 'f12',
      stem: 'Which group of osteopathic physicians named the system "Myofascial Release"?',
      choices: [
        { text: 'Still, Littlejohn, Sutherland', why: 'Still described MFR-like work; the name came later.' },
        { text: 'Ward, Goodridge, Peckham, Chila', why: 'Correct.' },
        { text: 'Jones, Schiowitz, Greenman', why: 'Counterstrain/FPR/textbook authors (beyond lecture).' },
        { text: 'Fryette, Nelson', why: 'Spinal mechanics.' },
        { text: 'Korr, Denslow', why: 'Neurophysiology (beyond lecture).' },
      ],
      answer: 1,
      explanation: 'Named by **Robert Ward, John Goodridge, John Peckham and Anthony Chila**.',
      omm: true,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'An 84-year-old woman with severe osteoporosis (T-score −3.4) has chronic thoracolumbar tension and pain. BP 138/76 mm Hg. She is anxious about "cracking." Which approach is most appropriate?',
      choices: [
        { text: 'HVLA to the thoracolumbar junction', why: 'High risk with severe osteoporosis.' },
        { text: 'Gentle, indirect myofascial release with light force', why: 'Correct.' },
        { text: 'No OMT at all; osteoporosis is absolute', why: 'It is relative for MFR.' },
        { text: 'Vigorous articulatory technique', why: 'Too forceful.' },
        { text: 'Deep prone pressure with full body weight', why: 'Too forceful.' },
      ],
      answer: 1,
      explanation: 'Osteoporosis is a **relative** contraindication for MFR: modify with **light, indirect** force. HVLA is generally avoided in severe osteoporosis (beyond lecture).',
      omm: true,
    },
    {
      id: 'c2',
      stem:
        'During indirect MFR on a 35-year-old\'s thoracolumbar region, the student stacks three planes and holds. After 30 seconds she feels the tissue slowly lengthen under her hands. What should she do?',
      choices: [
        { text: 'Push harder to speed it up', why: 'Lecture: do NOT force or encourage the motion.' },
        { text: 'Follow the creep without forcing it until it stops, then reassess', why: 'Correct.' },
        { text: 'Immediately release and thrust', why: 'No.' },
        { text: 'Have the patient contract against her', why: 'That is MET.' },
        { text: 'Switch to the opposite barrier', why: 'Not indicated.' },
      ],
      answer: 1,
      explanation: 'Stacking: hold until **creep** → **follow** it (don\'t force) → slowly remove hands → **reassess**.',
      omm: true,
    },
    {
      id: 'c3',
      stem:
        'A 45-year-old woman 2 years after a cesarean section has low back pain with no lumbar structural lesion found. Palpation shows tight, restricted fascia around her low transverse scar that pulls when she extends. Which concept best explains a scar affecting her back?',
      choices: [
        { text: 'Fascial continuity / tensegrity', why: 'Correct.' },
        { text: 'Hooke\'s law', why: 'Stress-strain proportionality only.' },
        { text: 'Piezoelectric bone remodeling', why: 'Not a scar-to-back mechanism.' },
        { text: 'Golgi tendon reflex', why: 'Muscle tone.' },
        { text: 'Fryette\'s second principle', why: 'Spinal mechanics.' },
      ],
      answer: 0,
      explanation: 'Fascia forms a **continuous 3-D web**, so tension spreads from one structure to all. **Cicatrices (scars)** are listed as a region to diagnose with fascial motion testing.',
      omm: true,
    },
    {
      id: 'c4',
      stem:
        'A 28-year-old marathon runner with plantar fascia thickening and calf tightness asks why her fascia "got tighter" after she started training. Which law best explains the remodeling?',
      choices: [
        { text: 'Davis\' law', why: 'Correct.' },
        { text: 'Newton\'s 3rd law', why: 'Action–reaction.' },
        { text: 'Hooke\'s law', why: 'Elastic deformation only.' },
        { text: 'Starling\'s law', why: 'No.' },
        { text: 'Laplace\'s law', why: 'Wall tension.' },
      ],
      answer: 0,
      explanation: '**Davis\' law**: changes in soft tissue function lead to changes in its internal architecture and external shape.',
      omm: true,
    },
    {
      id: 'c5',
      stem:
        'A physician is choosing a technique to reduce sympathetic tone in a hospitalized patient with ileus who can\'t tolerate vigorous treatment. He applies slow, sustained, tangential pressure through paraspinal fascia. Which receptor is he targeting?',
      choices: [
        { text: 'Ruffini endings', why: 'Correct.' },
        { text: 'Pacinian corpuscles', why: 'Rapid change and vibration.' },
        { text: 'Golgi tendon organs', why: 'Contraction/strong stretch.' },
        { text: 'Muscle spindles', why: 'Not a fascial receptor on the table.' },
        { text: 'C-polymodal nociceptors', why: 'Pain fibers.' },
      ],
      answer: 0,
      explanation: '**Ruffini**: sustained pressure and tangential force → **SNS inhibition**.',
      omm: true,
    },
    {
      id: 'c6',
      stem:
        'A 60-year-old man has a pathologic fracture of T10 from metastatic prostate cancer, with surrounding paraspinal tension. Vitals: BP 132/80 mm Hg, T 37.0 °C. Which statement best guides OMT?',
      choices: [
        { text: 'Direct MFR over T10 is fine; malignancy is not a concern', why: 'Malignancy and fracture are relative contraindications in the region.' },
        { text: 'Avoid treating the local region; consider gentle MFR in distant areas for comfort', why: 'Correct.' },
        { text: 'HVLA to reduce the fracture', why: 'Contraindicated.' },
        { text: 'All OMT anywhere is absolutely contraindicated', why: 'The contraindications here are relative and regional.' },
        { text: 'Vigorous soft tissue over T10', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lecture: **fracture** and **malignancy in the region** are **relative** contraindications that "may be **regional or local**." Treat around the area, not over it.',
      omm: true,
    },
    {
      id: 'c7',
      stem:
        'A student loads a patient\'s thoracic fascia quickly and firmly; the tissue feels rigid and doesn\'t move. Her attending tells her to use a lighter, slower load and wait. Which property explains the difference?',
      choices: [
        { text: 'Viscoelasticity (strain-rate dependence)', why: 'Correct.' },
        { text: 'Piezoelectricity', why: 'Electrical, not stiffness.' },
        { text: 'Contractility only', why: 'Not the main point.' },
        { text: 'Hysteresis eliminated', why: 'No.' },
        { text: 'Pacinian activation', why: 'Proprioception.' },
      ],
      answer: 0,
      explanation: 'Viscoelastic tissue is **stiffer under fast loading**; a slow, constant load lets **creep** occur.',
      omm: true,
    },
    {
      id: 'c8',
      stem:
        'A 39-year-old has a restricted thoracic region. The physician gently moves the tissue superior/inferior, then left/right, then clockwise/counterclockwise, each time toward freer motion, holding the combined position. Which technique is this?',
      choices: [
        { text: 'Direct MFR', why: 'Toward freer motion = ease.' },
        { text: 'Indirect MFR with stacking', why: 'Correct.' },
        { text: 'Muscle energy', why: 'Requires patient contraction.' },
        { text: 'HVLA', why: 'Thrust.' },
        { text: 'Combined MFR', why: 'Engages both barriers simultaneously.' },
      ],
      answer: 1,
      explanation: '**Indirect** = toward **ease**; **stacking** all three planes to a balance point, then hold and follow the release.',
      omm: true,
    },
  ],
}
