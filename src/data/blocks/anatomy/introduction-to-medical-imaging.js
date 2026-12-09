// Source: ANATOMY/Fall 2021 Introduction to medical imaging (with voiceover) (2).pptx — Dr. A. Imam, MD, PhD (41 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const densitySvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Radiographic densities from black to white: air, fat, soft tissue and fluid, bone, and metal or contrast, with approximate CT Hounsfield units">
<style>
.dn-t{fill:var(--ink);font-size:13px;font-weight:700}
.dn-s{fill:var(--muted);font-size:11px}
.dn-b{fill:var(--ink);font-size:12px;font-weight:700}
.dn-w{fill:#ffffff;font-size:12px;font-weight:700}
.dn-k{fill:#111111;font-size:12px;font-weight:700}
</style>
<text class="dn-t" x="340" y="18" text-anchor="middle">X-ray and CT: attenuation sets the grey level</text>
<rect x="20" y="40" width="124" height="110" fill="#0b0b0b" stroke="var(--line)"/>
<rect x="150" y="40" width="124" height="110" fill="#4a4a4a" stroke="var(--line)"/>
<rect x="280" y="40" width="124" height="110" fill="#8c8c8c" stroke="var(--line)"/>
<rect x="410" y="40" width="124" height="110" fill="#e2e2e2" stroke="var(--line)"/>
<rect x="540" y="40" width="124" height="110" fill="#ffffff" stroke="var(--line)"/>
<text class="dn-w" x="82" y="90" text-anchor="middle">AIR</text>
<text class="dn-w" x="82" y="108" text-anchor="middle">black</text>
<text class="dn-w" x="212" y="90" text-anchor="middle">FAT</text>
<text class="dn-w" x="212" y="108" text-anchor="middle">dark grey</text>
<text class="dn-k" x="342" y="84" text-anchor="middle">SOFT TISSUE</text>
<text class="dn-k" x="342" y="100" text-anchor="middle">= FLUID</text>
<text class="dn-k" x="342" y="116" text-anchor="middle">light grey</text>
<text class="dn-k" x="472" y="90" text-anchor="middle">BONE</text>
<text class="dn-k" x="472" y="108" text-anchor="middle">near white</text>
<text class="dn-k" x="602" y="90" text-anchor="middle">METAL /</text>
<text class="dn-k" x="602" y="108" text-anchor="middle">CONTRAST</text>
<line x1="20" y1="172" x2="664" y2="172" stroke="var(--ink)" stroke-width="1.5"/>
<polygon points="664,172 654,166 654,178" fill="var(--ink)"/>
<text class="dn-s" x="20" y="192">Least attenuation (most x-rays reach detector)</text>
<text class="dn-s" x="664" y="192" text-anchor="end">Most attenuation (fewest reach detector)</text>
<text class="dn-b" x="20" y="222">Approximate CT values (Hounsfield units)</text>
<text class="dn-s" x="82" y="244" text-anchor="middle">−1000</text>
<text class="dn-s" x="212" y="244" text-anchor="middle">≈ −100</text>
<text class="dn-s" x="342" y="244" text-anchor="middle">water 0; tissue 20–80</text>
<text class="dn-s" x="472" y="244" text-anchor="middle">+400 to +1000</text>
<text class="dn-s" x="602" y="244" text-anchor="middle">&gt; +1000</text>
<text class="dn-s" x="20" y="276">Plain film cannot separate blood from heart muscle (both "soft tissue"). Contrast or</text>
<text class="dn-s" x="20" y="292">a different modality (CT with contrast, MRI, US) is needed to tell fluid from tissue.</text>
</svg>`

const modalitySvg = `
<svg viewBox="0 0 680 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three ways images are made: transmission (x-ray, fluoroscopy, CT), reflection (ultrasound) and emission (MRI)">
<style>
.md-t{fill:var(--ink);font-size:13px;font-weight:700}
.md-s{fill:var(--muted);font-size:11px}
.md-b{font-size:12px;font-weight:700}
.md-pt{fill:var(--fill1);stroke:var(--ink);stroke-width:1.5}
</style>
<defs><marker id="md-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="var(--c1)"/></marker></defs>
<text class="md-t" x="340" y="18" text-anchor="middle">Where the signal comes from</text>
<text class="md-b" x="113" y="44" text-anchor="middle" fill="var(--c1)">TRANSMISSION</text>
<rect x="20" y="74" width="20" height="56" rx="4" fill="var(--fill5)" stroke="var(--line)"/>
<text class="md-s" x="30" y="148" text-anchor="middle">tube</text>
<ellipse class="md-pt" cx="113" cy="102" rx="34" ry="44"/>
<rect x="186" y="62" width="14" height="80" fill="var(--fill2)" stroke="var(--c1)"/>
<text class="md-s" x="193" y="158" text-anchor="middle">detector</text>
<line x1="42" y1="102" x2="182" y2="102" stroke="var(--c1)" stroke-width="2" marker-end="url(#md-ar)"/>
<text class="md-s" x="113" y="184" text-anchor="middle">Beam passes THROUGH the body</text>
<text class="md-s" x="113" y="200" text-anchor="middle">X-ray, fluoroscopy, CT</text>
<text class="md-s" x="113" y="216" text-anchor="middle">(ionizing radiation)</text>
<text class="md-b" x="340" y="44" text-anchor="middle" fill="var(--c3)">REFLECTION</text>
<rect x="250" y="88" width="30" height="28" rx="6" fill="var(--fill3)" stroke="var(--c3)"/>
<text class="md-s" x="265" y="132" text-anchor="middle">probe</text>
<ellipse class="md-pt" cx="350" cy="102" rx="44" ry="44"/>
<line x1="372" y1="64" x2="372" y2="140" stroke="var(--c3)" stroke-width="2.5"/>
<path d="M282,96 L366,96" stroke="var(--c3)" stroke-width="2" fill="none" marker-end="url(#md-ar)"/>
<path d="M366,110 L286,110" stroke="var(--c3)" stroke-width="2" fill="none" stroke-dasharray="5 3" marker-end="url(#md-ar)"/>
<text class="md-s" x="340" y="184" text-anchor="middle">Sound echoes off tissue interfaces</text>
<text class="md-s" x="340" y="200" text-anchor="middle">Ultrasound (probe sends AND receives)</text>
<text class="md-s" x="340" y="216" text-anchor="middle">(no ionizing radiation)</text>
<text class="md-b" x="567" y="44" text-anchor="middle" fill="var(--c6)">EMISSION</text>
<rect x="500" y="56" width="134" height="96" rx="20" fill="none" stroke="var(--c6)" stroke-width="2" stroke-dasharray="6 4"/>
<text class="md-s" x="567" y="70" text-anchor="middle">magnet + RF pulse</text>
<ellipse class="md-pt" cx="567" cy="110" rx="34" ry="30"/>
<circle cx="555" cy="104" r="4" fill="var(--c6)"/>
<circle cx="578" cy="116" r="4" fill="var(--c6)"/>
<path d="M600,100 Q616,92 630,100" stroke="var(--c6)" stroke-width="2" fill="none"/>
<text class="md-s" x="567" y="184" text-anchor="middle">Signal comes FROM hydrogen protons</text>
<text class="md-s" x="567" y="200" text-anchor="middle">inside the body after RF perturbation</text>
<text class="md-s" x="567" y="216" text-anchor="middle">MRI (no ionizing radiation)</text>
</svg>`

export default {
  summary: [
    'Five major modalities: **radiography (x-ray)**, **fluoroscopy**, **CT**, **MRI** and **ultrasound**. X-ray, fluoroscopy and CT use **ionizing radiation** (transmission); ultrasound uses **sound** (reflection); MRI uses a **magnetic field + radio waves** acting on hydrogen protons (emission).',
    'In x-ray and CT, brightness = **attenuation**: **air black → fat dark grey → soft tissue/fluid light grey → bone white** (metal and contrast whitest). Plain film cannot tell blood from heart muscle; **contrast** (barium for the gut, **iodine** for vessels and kidneys) separates them.',
    '**Projection** images (radiographs) superimpose everything, so you need **two views at 90°** (e.g., AP and lateral). **Tomographic** images (CT, MRI, US) are slices in a plane, viewable as axial, coronal or sagittal (**multiplanar reformation**).',
    '**MRI**: on **T1**, fat is bright and water dark ("anatomy"); on **T2**, **water is bright** ("pathology": edema, CSF, cysts). **Ultrasound**: **high frequency = better resolution but shallow**; low frequency = deeper but coarser.',
    'Match the tool to the question: **CT** for acute bleeding, trauma and chest/abdomen; **MRI** for brain, spine, joints and soft tissue; **US** for gallbladder, kidneys, obstetrics and the heart (echo); **x-ray** first for bones, chest and pneumonia.',
  ],
  sections: [
    {
      id: 'basics',
      title: 'Radiology and how images are made',
      nodes: [
        {
          type: 'p',
          text: '**Radiology** is the specialty that supervises and interprets imaging and reports to the referring physician. The radiologist separates **normal from abnormal**, **characterizes** an abnormality, determines its **extent (stage)**, suggests a **diagnosis/differential**, and recommends **further exams or follow-up**.',
        },
        {
          type: 'p',
          text: 'Every modality works the same way at heart: **an energy source is directed into tissue, and the image records how the tissue interacts with it**. What differs is the energy (x-rays, sound, radio waves in a magnet), so each modality "sees" a different tissue property.',
        },
        { type: 'svg', title: 'Transmission, reflection and emission imaging', svg: modalitySvg },
        {
          type: 'table',
          title: 'Projection vs tomographic images',
          head: ['', 'Projection', 'Tomographic'],
          rows: [
            ['**What it shows**', 'Whole structure collapsed onto one plane', 'A thin slice (section) in a specific plane'],
            ['**Modalities**', 'Radiography, fluoroscopy', 'CT, MRI, ultrasound'],
            ['**Depth**', 'Superimposes structures, so **no depth** information', 'Depth preserved; a stack of slices covers a volume'],
            ['**Practical rule**', 'Take **2 projections at 90°** (AP + lateral)', 'Review all slices; reformat into other planes'],
          ],
        },
        { type: 'slide', n: 10, caption: 'Lateral foot radiograph: one of the two orthogonal projections needed because a projection image has no depth.', identify: ['Calcaneus', 'Talus', 'Superimposed metatarsals'] },
        {
          type: 'list',
          title: 'Labeling views',
          items: [
            'View letters name the **direction the beam travels**: **AP** = anterior to posterior (beam enters the front, detector behind); **PA** = posterior to anterior.',
            'A standard **chest x-ray is PA**: the heart sits close to the detector, so it is magnified less. On an **AP** film (portable, supine patients) the heart looks **falsely enlarged**.',
            '"RT" markers on images mark the patient\'s right side.',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          items: [
            'The chest-film point is board-standard but not on the slides: never call cardiomegaly on an AP film without caution.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'xray',
      title: 'X-ray radiography, contrast studies and fluoroscopy',
      nodes: [
        {
          type: 'p',
          text: '**How x-rays are made:** electrons from a heated **cathode filament** are accelerated by a high voltage into a **rotating anode**. Their sudden deceleration converts ~**98% of the energy into heat** and only ~**2% into x-rays**. The beam passes through the patient, and what survives exposes the film or detector.',
        },
        {
          type: 'p',
          text: '**Why bone is white:** tissues **attenuate** (absorb and scatter) x-rays in proportion to their density and atomic number. Bone stops the most x-rays, so little reaches the detector and it stays white. Air stops almost none, so the detector is fully exposed: black. **Radiodensity** is the amount of blackening on the film.',
        },
        { type: 'svg', title: 'Radiographic densities', svg: densitySvg },
        { type: 'slide', n: 22, caption: 'Chest radiograph showing the basic densities.', identify: ['Air (lungs, trachea)', 'Soft tissue (heart, diaphragm)', 'Fat (along the chest wall)', 'Bone (ribs, clavicles, spine)'] },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'The lecture teaches **four** basic densities (air, fat, soft tissue, bone). Most radiology texts add a fifth, **metal/contrast**, which is whiter than bone. It matters for recognizing barium, iodine, surgical hardware and foreign bodies.',
          ],
        },
        {
          type: 'list',
          title: 'Uses, strengths and limits of plain film',
          items: [
            'Typical exams: chest, mammography, abdomen, spine, extremities and joints, skull.',
            'The usual **first test**: cheap, fast, everywhere. Its sensitivity and specificity are lower than newer modalities.',
            'Classic plain-film diagnoses: **fractures**, **arthritis**, **pneumonia**, **bone tumors** (especially benign), **congenital skeletal anomalies**.',
            'Risk: a **very small increased lifetime cancer risk** from ionizing radiation, **greater in children**.',
          ],
        },
        {
          type: 'table',
          title: 'Contrast radiography',
          head: ['Agent', 'Route', 'Exam', 'Shows'],
          rows: [
            ['**Barium** (inert particulate)', 'Oral', '**Upper GI** series', 'Outline, size and patency of esophagus and stomach'],
            ['**Barium** + air (double contrast)', 'Rectal', '**Barium enema**', 'Colon wall and mucosa (air distends, barium coats)'],
            ['**Iodine** (water soluble)', 'IV', '**IV pyelogram (IVP)**', 'Kidneys **filter** iodine: shows collecting systems, ureters, bladder **and renal function**'],
            ['**Iodine**', 'Intra-arterial (catheter)', '**Arteriogram**', 'Lumen of arteries (stenosis, aneurysm, bleeding)'],
          ],
          caption: 'A "scout" film without contrast is taken first for comparison.',
        },
        { type: 'slide', n: 24, caption: 'Barium studies: upper GI and barium enema compared with a plain scout film.', identify: ['Barium-filled stomach', 'Double-contrast colon (air + barium)', 'Scout film without contrast'] },
        { type: 'slide', n: 25, caption: 'Iodinated contrast: intravenous pyelogram and arteriogram.', identify: ['Renal pelvis and calyces', 'Ureters', 'Contrast-filled arteries'] },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'Iodinated contrast risks: **contrast-induced nephropathy** (check creatinine; hydrate) and **allergic-type reactions** (premedicate with steroids + antihistamine if prior reaction).',
            'Hold **metformin** around iodinated contrast in patients with impaired renal function (lactic acidosis risk).',
            'If a **perforation** is suspected, use **water-soluble** contrast, not barium (barium in the peritoneum causes severe peritonitis).',
          ],
          beyondLecture: true,
        },
        {
          type: 'list',
          title: 'Fluoroscopy',
          items: [
            'A **continuous x-ray beam** displayed on a monitor: an **x-ray "movie"** of moving structures.',
            'Used to guide procedures: **cardiac catheterization**, **arthrography** (joint imaging), **lumbar puncture**, IV/arterial catheter placement and **biopsies**.',
            'The trade-off: real-time imaging at a higher cumulative radiation dose than a single film.',
          ],
        },
      ],
    },
    {
      id: 'ct',
      title: 'Computed tomography (CT)',
      nodes: [
        {
          type: 'p',
          text: 'CT is still x-ray, but the tube and detectors **rotate helically** around the patient. Detectors count the photons that get through from many angles, and a computer assigns each voxel a **density number** (Hounsfield unit): denser tissue lets fewer photons through, so it gets a higher number and looks brighter. The result is **contiguous axial slices** with far better soft-tissue separation than a plain film.',
        },
        { type: 'slide', n: 12, caption: 'Head CT: multiple slices are reviewed to cover the whole volume.', identify: ['Reference (scout) image', 'Skull (white)', 'Brain parenchyma (grey)', 'Ventricles (darker)'] },
        { type: 'slide', n: 30, caption: 'Abdominal CT without and with intravascular iodinated contrast.', identify: ['Aorta brightening with contrast', 'Enhancing kidneys', 'Liver and spleen'] },
        {
          type: 'list',
          title: 'Key points',
          items: [
            '**IV iodinated contrast** makes vessels and well-perfused organs stand out from the background greyscale. **Oral contrast** marks the bowel.',
            'Axial datasets can be **reformatted** into coronal and sagittal planes (**multiplanar reformation, MPR**), the lecture\'s recommended way to learn cross-sectional anatomy.',
            'Convention reminder: axial slices are viewed **from the feet**, so the patient\'s right is on the image\'s left.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**Non-contrast head CT** is the first study for **suspected stroke or head trauma**: acute blood is **bright (hyperdense)**, and excluding hemorrhage comes before thrombolysis.',
            'CT is the workhorse for **trauma**, **PE (CT angiography)**, **kidney stones (non-contrast)**, appendicitis and most acute abdominal pain in adults.',
            'Dose: one abdominal CT ≈ hundreds of chest x-rays. Prefer **ultrasound or MRI in children and pregnancy** when they can answer the question.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'us',
      title: 'Ultrasound',
      nodes: [
        {
          type: 'p',
          text: 'A hand-held **transducer** sends **high-frequency sound** into the body and listens for **echoes** reflected from tissue interfaces: it is both **transmitter and receiver**. Images are **tomographic** (planes are often called **longitudinal** and **transverse**). There is **no ionizing radiation**, it is cheap and portable, and it shows motion in **real time**.',
        },
        {
          type: 'table',
          title: 'Frequency trade-off',
          head: ['Probe', 'Resolution', 'Penetration', 'Use'],
          rows: [
            ['**High frequency** (e.g., 10–15 MHz linear)', 'High', '**Shallow**', 'Superficial structures: **neck/thyroid**, vessels, MSK, line placement'],
            ['**Low frequency** (e.g., 2–5 MHz curved)', 'Lower', '**Deep**', '**Abdomen**, pelvis, obstetrics'],
          ],
        },
        { type: 'slide', n: 34, caption: 'Ultrasound probes: curved low-frequency (deep, abdomen) vs linear high-frequency (superficial, neck).', identify: ['Curved array probe', 'Linear array probe'] },
        {
          type: 'list',
          title: 'Strengths and weaknesses',
          items: [
            'Excellent for the **gallbladder**, **kidneys**, **obstetrics** and the **heart (echocardiography)**.',
            'Sound does not pass through **gas** or **bone**: bowel gas and lungs block the view, and the adult head is poorly seen.',
            'Highly **operator dependent**.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'Ultrasound vocabulary: fluid is **anechoic (black)** with **posterior acoustic enhancement**; gallstones are **echogenic** with **posterior shadowing**.',
            'First-line imaging for **RUQ pain/cholecystitis**, **suspected ectopic pregnancy** (transvaginal), **DVT**, **testicular torsion** (Doppler), **pyloric stenosis** and the **FAST exam** in trauma.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'mri',
      title: 'Magnetic resonance imaging (MRI)',
      nodes: [
        {
          type: 'p',
          text: 'MRI puts the patient in a strong magnetic field so **hydrogen protons** line up, then knocks them out of line with a **radio-frequency pulse**. As protons relax back, they **emit a radio signal** that builds the image. Tissues differ in how fast they relax (T1 and T2 times), so by timing the measurements the scanner can weight contrast toward fat or toward water. There is **no ionizing radiation**.',
        },
        {
          type: 'table',
          title: 'T1 vs T2 (the basic rule)',
          head: ['', 'T1-weighted', 'T2-weighted'],
          rows: [
            ['**Water / CSF / edema**', '**Dark**', '**Bright**'],
            ['**Fat**', '**Bright**', 'Lecture: dark (see warning)'],
            ['**Best for**', 'Anatomy; fat-containing lesions; post-gadolinium enhancement', 'Pathology: edema, inflammation, cysts, most tumors'],
          ],
        },
        { type: 'slide', n: 37, caption: 'Sagittal lumbar spine MRI: T1 (CSF dark) vs T2 (CSF bright).', identify: ['Spinal cord', 'Cerebrospinal fluid', 'Intervertebral disc'] },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'The slide says fat is "darkest" on T2. On the **fast spin-echo T2 images used clinically, fat stays fairly bright** (look at the bright subcutaneous fat behind the spine on the slide\'s own T2 image). That is why **fat-suppressed T2 (or STIR)** is used to make edema stand out.',
            'The reliable board rule is about **water**: **dark on T1, bright on T2** ("**W**orld **W**ar **II**": **w**ater **w**hite on T**2**).',
          ],
        },
        { type: 'slide', n: 38, caption: 'MRI examples: brain, spine and knee.', identify: ['Brain gray-white differentiation', 'Spinal cord and discs', 'Knee ligaments and menisci'] },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'MRI is the test for **brain (MS plaques, posterior fossa)**, **spinal cord compression / cauda equina**, **ligament and meniscal tears**, **osteomyelitis** and **soft-tissue tumors**.',
            '**Contraindications**: some **pacemakers/defibrillators**, **ferromagnetic aneurysm clips**, **cochlear implants**, **metal fragments in the eye** (screen metalworkers with x-ray).',
            '**Gadolinium** in severe kidney disease → **nephrogenic systemic fibrosis**. Long scans, claustrophobia and cost are practical limits.',
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'omm',
          items: [
            'Imaging before OMT: an **HVLA thrust is not performed** over a suspected fracture, metastasis, osteomyelitis or significant instability. Red flags (trauma, cancer history, fever, neuro deficit) get imaging first: x-ray for bone, MRI for cord and soft tissue.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'choosing',
      title: 'Choosing a modality',
      nodes: [
        {
          type: 'table',
          title: 'Clinical applications by region (lecture tables)',
          head: ['Region', 'X-ray / CT', 'Ultrasound', 'MRI'],
          rows: [
            ['**Chest**', 'Widely used; **CT excellent**', 'Not useful, **except the heart**', 'Growing cardiac role'],
            ['**Abdomen**', 'X-ray needs contrast; **CT excellent**', '**Excellent**, but **gas** is a problem', 'Minor role'],
            ['**Head**', 'X-ray for bone; **CT for bleeding and trauma**', 'Poor', '**Standard**'],
            ['**Cardiovascular**', '**Excellent with catheter-injected contrast** (angiography)', 'Real time, non-invasive, cheap; poorer images', 'High resolution; **myocardial viability**'],
            ['**Skeletal / muscular**', '**Strong for the skeleton**', 'Not used (lecture)', '**Excellent**'],
          ],
        },
        {
          type: 'table',
          title: 'Modality comparison',
          head: ['Modality', 'Energy', 'Image type', 'Main advantage', 'Main drawback'],
          rows: [
            ['**X-ray**', 'Ionizing', 'Projection', 'Cheap, fast, bone and chest', 'Superimposition; 4–5 densities only'],
            ['**Fluoroscopy**', 'Ionizing', 'Projection, real time', 'Guides procedures; shows motion', 'Higher cumulative dose'],
            ['**CT**', 'Ionizing', 'Tomographic', 'Fast; great for trauma, blood, chest, abdomen', 'Dose; iodinated contrast risks'],
            ['**Ultrasound**', 'Sound', 'Tomographic, real time', 'No radiation; cheap; bedside', 'Gas and bone block it; operator dependent'],
            ['**MRI**', 'Magnet + RF', 'Tomographic', 'Best soft-tissue contrast; no radiation', 'Slow, costly; metal contraindications'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'The lecture table says ultrasound is "not used" for the skeletal/muscular system. Musculoskeletal ultrasound is now widely used for **tendons** (rotator cuff, Achilles), **effusions**, **guided injections** and pediatric hips (**DDH screening**), though not for bone itself.',
          ],
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which imaging modality does NOT use ionizing radiation and builds its image from signal emitted by hydrogen protons inside the body?',
      choices: [
        { text: 'CT', why: 'Ionizing, transmission.' },
        { text: 'Fluoroscopy', why: 'Ionizing, transmission.' },
        { text: 'MRI', why: 'Correct: emission imaging.' },
        { text: 'Ultrasound', why: 'No ionizing radiation, but it is reflection imaging with sound.' },
        { text: 'Plain radiography', why: 'Ionizing.' },
      ],
      answer: 2,
      explanation: 'MRI: magnet + RF pulse; protons **emit** the signal.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Why are two radiographic views at 90° (AP and lateral) routinely obtained?',
      choices: [
        { text: 'To reduce the radiation dose', why: 'Two views add dose.' },
        { text: 'Projection images superimpose structures and give no depth information', why: 'Correct.' },
        { text: 'To create a 3-D reconstruction', why: 'That is CT.' },
        { text: 'Because one view cannot show bone', why: 'Bone shows on one view.' },
        { text: 'To calibrate the detector', why: 'No.' },
      ],
      answer: 1,
      explanation: 'A projection collapses depth; a second orthogonal view localizes a finding.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Of the energy from electrons striking the anode in an x-ray tube, approximately how much becomes heat?',
      choices: [
        { text: '2%', why: 'That is the x-ray fraction.' },
        { text: '25%', why: 'No.' },
        { text: '50%', why: 'No.' },
        { text: '75%', why: 'No.' },
        { text: '98%', why: 'Correct: why the anode rotates.' },
      ],
      answer: 4,
      explanation: '~98% heat, ~2% x-rays.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'On a plain chest radiograph, which pair of substances cannot be distinguished from each other?',
      choices: [
        { text: 'Air and fat', why: 'Different densities.' },
        { text: 'Fat and bone', why: 'Different.' },
        { text: 'Blood and heart muscle', why: 'Correct: both soft-tissue (water) density.' },
        { text: 'Bone and air', why: 'Opposite ends of the scale.' },
        { text: 'Metal and air', why: 'Opposite ends.' },
      ],
      answer: 2,
      explanation: 'Fluid and soft tissue share one density on plain film; contrast or another modality is needed.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which tissue is the darkest on a plain radiograph?',
      choices: [
        { text: 'Bone', why: 'White.' },
        { text: 'Muscle', why: 'Light grey.' },
        { text: 'Fat', why: 'Dark grey, not black.' },
        { text: 'Air', why: 'Correct: minimum attenuation.' },
        { text: 'Blood', why: 'Soft-tissue density.' },
      ],
      answer: 3,
      explanation: 'Air attenuates least → most exposure → **black**.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'An intravenous pyelogram gives information about renal function because the contrast agent is:',
      choices: [
        { text: 'Barium, which is absorbed by the gut', why: 'Barium is not absorbed and is not given IV.' },
        { text: 'Iodine, which is filtered by the kidneys', why: 'Correct.' },
        { text: 'Gadolinium, which binds tubular cells', why: 'MRI agent.' },
        { text: 'Air, which outlines the ureters', why: 'No.' },
        { text: 'Technetium', why: 'Nuclear medicine.' },
      ],
      answer: 1,
      explanation: 'Water-soluble **iodine** is filtered → excreted contrast outlines the collecting system and reflects function.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which imaging technique is best described as an "x-ray movie" used to guide catheter placement?',
      choices: [
        { text: 'CT', why: 'Slices, not continuous real-time projection.' },
        { text: 'Fluoroscopy', why: 'Correct.' },
        { text: 'MRI', why: 'Not x-ray.' },
        { text: 'Mammography', why: 'Static films.' },
        { text: 'Ultrasound', why: 'Real time, but sound.' },
      ],
      answer: 1,
      explanation: 'Continuous x-ray beam to a monitor: catheterization, arthrography, LP, biopsies.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Reformatting an axial CT dataset into coronal and sagittal images is called:',
      choices: [
        { text: 'Fluoroscopy', why: 'Real-time x-ray.' },
        { text: 'Multiplanar reformation (MPR)', why: 'Correct.' },
        { text: 'Double contrast', why: 'Barium + air.' },
        { text: 'Doppler', why: 'Ultrasound flow.' },
        { text: 'T2 weighting', why: 'MRI contrast.' },
      ],
      answer: 1,
      explanation: '**MPR** reslices the volume into any of the standard planes.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'A high-frequency (10–15 MHz) linear ultrasound probe is best for which exam?',
      choices: [
        { text: 'Liver in an obese adult', why: 'Too deep; needs low frequency.' },
        { text: 'Thyroid gland', why: 'Correct: superficial, high resolution.' },
        { text: 'Third-trimester fetus', why: 'Deep; curved low-frequency probe.' },
        { text: 'Kidneys', why: 'Deep.' },
        { text: 'Adult brain through the skull', why: 'Bone blocks sound.' },
      ],
      answer: 1,
      explanation: 'High frequency = **high resolution, shallow**: neck/thyroid, vessels.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'On a T2-weighted MRI, cerebrospinal fluid appears:',
      choices: [
        { text: 'Black', why: 'That is T1.' },
        { text: 'Bright', why: 'Correct: water is bright on T2.' },
        { text: 'The same as bone cortex', why: 'Cortex is dark on both.' },
        { text: 'Invisible', why: 'No.' },
        { text: 'Darker than on T1', why: 'Opposite.' },
      ],
      answer: 1,
      explanation: '"World War II": **water white on T2**; water is dark on T1.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which statement about plain radiography is correct?',
      choices: [
        { text: 'It has higher sensitivity than MRI for soft-tissue tumors', why: 'Lower.' },
        { text: 'Its cancer risk from radiation is greater in children', why: 'Correct.' },
        { text: 'It uses no ionizing radiation', why: 'It does.' },
        { text: 'It produces tomographic slices', why: 'Projection.' },
        { text: 'It is rarely the first test', why: 'Usually first.' },
      ],
      answer: 1,
      explanation: 'Very small added lifetime cancer risk, **higher in children**.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Ultrasound images of the abdomen are often degraded by:',
      choices: [
        { text: 'Bowel gas', why: 'Correct: air reflects sound almost completely.' },
        { text: 'Fluid in the bladder', why: 'Fluid is an acoustic window.' },
        { text: 'Iodinated contrast', why: 'Not used.' },
        { text: 'The magnetic field', why: 'Not MRI.' },
        { text: 'Ionizing radiation scatter', why: 'Not ultrasound.' },
      ],
      answer: 0,
      explanation: 'Gas blocks ultrasound; the lecture table flags "problems with gas" in the abdomen.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 72-year-old man is brought in 45 minutes after sudden right-sided weakness and aphasia. BP 182/96, glucose 110. Which study comes first, and why?',
      choices: [
        { text: 'MRI brain with gadolinium, because it is the most sensitive', why: 'Too slow for the first study.' },
        { text: 'Non-contrast head CT, to exclude hemorrhage before thrombolysis', why: 'Correct.' },
        { text: 'Skull radiographs', why: 'Do not show brain or blood.' },
        { text: 'Carotid ultrasound', why: 'Later work-up.' },
        { text: 'CT with IV contrast only', why: 'Contrast could mask blood; non-contrast first.' },
      ],
      answer: 1,
      explanation: 'Fast and widely available; acute blood is **hyperdense**. No bleed → consider tPA/thrombectomy (CTA next).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A 44-year-old woman has RUQ pain after fatty meals, fever 38.3 °C and a positive Murphy sign. Which imaging study is first-line?',
      choices: [
        { text: 'Abdominal CT with contrast', why: 'Less sensitive for stones; dose.' },
        { text: 'Right upper quadrant ultrasound', why: 'Correct.' },
        { text: 'Plain abdominal film', why: 'Most gallstones are not radiopaque.' },
        { text: 'MRI abdomen', why: 'Not first line.' },
        { text: 'Barium swallow', why: 'Esophagus.' },
      ],
      answer: 1,
      explanation: 'Gallbladder = ultrasound territory: **echogenic stones with shadowing**, wall thickening, pericholecystic fluid.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 58-year-old with known lung cancer has 2 weeks of worsening thoracic back pain, new leg weakness and a T10 sensory level. Before any manipulation is considered, which study is most appropriate?',
      choices: [
        { text: 'Thoracic spine x-ray only', why: 'Misses cord compression and early marrow disease.' },
        { text: 'MRI of the whole spine', why: 'Correct: metastatic cord compression.' },
        { text: 'Ultrasound of the spine', why: 'Bone blocks sound.' },
        { text: 'Fluoroscopy', why: 'Not diagnostic.' },
        { text: 'No imaging; start HVLA for T10 dysfunction', why: 'Red flags: thrust is contraindicated.' },
      ],
      answer: 1,
      explanation: 'MRI shows cord, marrow and soft tissue. Cancer history + neuro deficit = **red flags**; no HVLA.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A portable AP chest film in the ICU shows an apparently enlarged cardiac silhouette. A PA film the next day shows a normal heart size. What best explains the difference?',
      choices: [
        { text: 'The heart shrank with diuresis overnight', why: 'Possible but not the projection effect asked.' },
        { text: 'On an AP film the heart is farther from the detector and is magnified', why: 'Correct.' },
        { text: 'PA films use a lower dose', why: 'Not the reason.' },
        { text: 'AP films reverse right and left', why: 'No.' },
        { text: 'Soft tissue is denser on PA films', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Beam direction names the view. In **PA**, the heart lies against the detector (less magnification); **AP** films exaggerate heart size.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A 66-year-old with diabetes on metformin (eGFR 38) needs a contrast-enhanced abdominal CT. Which precaution is most appropriate?',
      choices: [
        { text: 'Switch to a barium enema', why: 'Different question; not equivalent.' },
        { text: 'Hydrate, and hold metformin around the iodinated contrast study', why: 'Correct.' },
        { text: 'Give gadolinium instead at a double dose', why: 'NSF risk with low GFR.' },
        { text: 'No precautions are needed', why: 'Renal risk exists.' },
        { text: 'Premedicate with insulin', why: 'Irrelevant.' },
      ],
      answer: 1,
      explanation: '**Iodine** is renally cleared: risk of **contrast-induced nephropathy**; metformin is held to avoid **lactic acidosis**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 52-year-old welder needs an MRI for knee pain. Which part of his history must be checked before scanning?',
      choices: [
        { text: 'Previous CT scans', why: 'No MRI risk.' },
        { text: 'Possible metal fragments in the eyes', why: 'Correct: orbital x-ray screening.' },
        { text: 'Iodine allergy', why: 'MRI uses gadolinium, not iodine.' },
        { text: 'Recent barium study', why: 'Not a contraindication.' },
        { text: 'Pregnancy of his partner', why: 'No.' },
      ],
      answer: 1,
      explanation: 'The magnet can move ferromagnetic fragments: **orbital foreign bodies** can blind. Also ask about pacemakers, clips, cochlear implants.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A radiologist reviews a lumbar MRI. On one sequence the CSF around the cauda equina is dark; on another it is bright, and a herniated disc compressing a nerve root is easier to see against the bright fluid. Which sequence makes the CSF bright?',
      choices: [
        { text: 'T1-weighted', why: 'CSF is dark on T1.' },
        { text: 'T2-weighted', why: 'Correct.' },
        { text: 'Non-contrast CT', why: 'Not MRI.' },
        { text: 'Fluoroscopy', why: 'Not MRI.' },
        { text: 'Doppler', why: 'Ultrasound.' },
      ],
      answer: 1,
      explanation: 'Water/CSF **bright on T2** ("myelogram effect"), outlining the thecal sac and any disc indenting it.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 30-year-old falls on an outstretched hand. Wrist x-rays (PA and lateral) are normal, but there is tenderness in the anatomical snuffbox. Which statement about the initial films is correct?',
      choices: [
        { text: 'Two normal views rule out any fracture', why: 'Scaphoid fractures are often occult initially.' },
        { text: 'Plain films are first-line for fractures but have limited sensitivity; immobilize and repeat or get MRI', why: 'Correct.' },
        { text: 'Ultrasound is the gold standard for the scaphoid', why: 'No.' },
        { text: 'Fluoroscopy should have been first', why: 'No.' },
        { text: 'Only CT can show any wrist fracture', why: 'X-ray often does.' },
      ],
      answer: 1,
      explanation: 'X-ray is the first study for fractures (lecture), but its **sensitivity is limited**. Snuffbox tenderness → **thumb spica** and repeat film or **MRI** (avascular necrosis risk).',
      omm: false,
      beyondLecture: true,
    },
  ],
}
