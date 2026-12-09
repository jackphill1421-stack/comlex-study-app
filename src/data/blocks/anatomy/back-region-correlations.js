// Source: ANATOMY/Back Region Correlations with voice over.pptx — Dr. A. Imam, MD, PhD (43 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const lpSvg = `
<svg viewBox="0 0 680 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Layers a lumbar puncture needle passes, from skin to the lumbar cistern">
<style>
.lp-t{fill:var(--ink);font-size:13px;font-weight:700}
.lp-s{fill:var(--muted);font-size:11px}
.lp-b{fill:var(--ink);font-size:10.5px;font-weight:700}
</style>
<text class="lp-t" x="340" y="18" text-anchor="middle">Lumbar puncture: needle path in the midline (posterior → anterior)</text>
<line x1="20" y1="40" x2="640" y2="40" stroke="var(--ink)" stroke-width="3"/>
<path d="M640,33 L660,40 L640,47 Z" fill="var(--ink)"/>
<g>
<rect x="20" y="56" width="62" height="130" fill="var(--fill5)" stroke="var(--line)"/>
<text class="lp-b" x="51" y="114" text-anchor="middle">Skin</text>
<rect x="82" y="56" width="62" height="130" fill="var(--fill4)" stroke="var(--line)"/>
<text class="lp-b" x="113" y="114" text-anchor="middle">Fat</text>
<rect x="144" y="56" width="62" height="130" fill="var(--fill1)" stroke="var(--line)"/>
<text class="lp-b" x="175" y="108" text-anchor="middle">Supra-</text>
<text class="lp-b" x="175" y="122" text-anchor="middle">spinous</text>
<text class="lp-b" x="175" y="136" text-anchor="middle">lig.</text>
<rect x="206" y="56" width="62" height="130" fill="var(--fill1)" stroke="var(--line)"/>
<text class="lp-b" x="237" y="108" text-anchor="middle">Inter-</text>
<text class="lp-b" x="237" y="122" text-anchor="middle">spinous</text>
<text class="lp-b" x="237" y="136" text-anchor="middle">lig.</text>
<rect x="268" y="56" width="62" height="130" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2"/>
<text class="lp-b" x="299" y="108" text-anchor="middle">Lig.</text>
<text class="lp-b" x="299" y="122" text-anchor="middle">flavum</text>
<text class="lp-s" x="299" y="138" text-anchor="middle">"pop"</text>
<rect x="330" y="56" width="62" height="130" fill="var(--fill4)" stroke="var(--line)"/>
<text class="lp-b" x="361" y="108" text-anchor="middle">Epidural</text>
<text class="lp-b" x="361" y="122" text-anchor="middle">fat +</text>
<text class="lp-b" x="361" y="136" text-anchor="middle">veins</text>
<rect x="392" y="56" width="62" height="130" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<text class="lp-b" x="423" y="114" text-anchor="middle">Dura</text>
<text class="lp-s" x="423" y="130" text-anchor="middle">"pop"</text>
<rect x="454" y="56" width="62" height="130" fill="var(--paper)" stroke="var(--line)" stroke-dasharray="4 3"/>
<text class="lp-b" x="485" y="108" text-anchor="middle">Subdural</text>
<text class="lp-b" x="485" y="122" text-anchor="middle">space</text>
<text class="lp-s" x="485" y="138" text-anchor="middle">(potential)</text>
<rect x="516" y="56" width="62" height="130" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<text class="lp-b" x="547" y="114" text-anchor="middle">Arachnoid</text>
<rect x="578" y="56" width="82" height="130" fill="var(--fill3)" stroke="var(--c6)" stroke-width="2"/>
<text class="lp-b" x="619" y="102" text-anchor="middle">LUMBAR</text>
<text class="lp-b" x="619" y="116" text-anchor="middle">CISTERN</text>
<text class="lp-s" x="619" y="132" text-anchor="middle">CSF + cauda</text>
<text class="lp-s" x="619" y="146" text-anchor="middle">equina</text>
</g>
<text class="lp-s" x="20" y="212">Level: <tspan font-weight="700" fill="var(--ink)">L3–L4 or L4–L5</tspan> (cord ends at L1–L2). Landmark: the <tspan font-weight="700" fill="var(--ink)">supracrestal line</tspan> crosses the L4 spine.</text>
<text class="lp-s" x="20" y="232">Stay in the <tspan font-weight="700" fill="var(--ink)">median plane</tspan>: floating roots move away from the needle; roots near their lateral dural sleeves can’t.</text>
<text class="lp-s" x="20" y="252"><tspan font-weight="700" fill="var(--ink)">Flex the back</tspan> (sitting or fetal position) to spread the spinous processes.</text>
<text class="lp-s" x="20" y="272">The needle never meets the PLL, which lies in front of the cistern.</text>
</svg>`

const crucSvg = `
<svg viewBox="0 0 680 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Craniovertebral ligaments seen from behind with the canal opened">
<style>
.cr-t{fill:var(--ink);font-size:13px;font-weight:700}
.cr-s{fill:var(--muted);font-size:11px}
.cr-b{fill:var(--ink);font-size:11.5px;font-weight:700}
</style>
<text class="cr-t" x="340" y="18" text-anchor="middle">Ligaments of the dens, posterior view (tectorial membrane removed)</text>
<path d="M150,80 Q340,40 530,80" fill="none" stroke="var(--ink)" stroke-width="3"/>
<text class="cr-s" x="340" y="42" text-anchor="middle">margin of the foramen magnum (occiput)</text>
<ellipse cx="236" cy="78" rx="34" ry="12" fill="var(--fill1)" stroke="var(--ink)" stroke-width="1.5"/>
<ellipse cx="444" cy="78" rx="34" ry="12" fill="var(--fill1)" stroke="var(--ink)" stroke-width="1.5"/>
<rect x="150" y="140" width="80" height="60" rx="10" fill="var(--fill1)" stroke="var(--ink)" stroke-width="1.5"/>
<rect x="450" y="140" width="80" height="60" rx="10" fill="var(--fill1)" stroke="var(--ink)" stroke-width="1.5"/>
<text class="cr-s" x="190" y="218" text-anchor="middle">lateral mass C1</text>
<text class="cr-s" x="490" y="218" text-anchor="middle">lateral mass C1</text>
<rect x="250" y="236" width="180" height="50" rx="10" fill="var(--fill1)" stroke="var(--ink)" stroke-width="1.5"/>
<text class="cr-s" x="340" y="300" text-anchor="middle">body of C2</text>
<ellipse cx="340" cy="170" rx="24" ry="58" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/>
<line x1="330" y1="120" x2="250" y2="86" stroke="var(--c3)" stroke-width="7" stroke-linecap="round"/>
<line x1="350" y1="120" x2="430" y2="86" stroke="var(--c3)" stroke-width="7" stroke-linecap="round"/>
<rect x="331" y="62" width="18" height="96" rx="4" fill="var(--c1)" opacity="0.85"/>
<rect x="331" y="182" width="18" height="60" rx="4" fill="var(--c1)" opacity="0.85"/>
<rect x="226" y="160" width="228" height="20" rx="6" fill="var(--c6)" opacity="0.9"/>
<text class="cr-b" x="20" y="102" fill="var(--c3)">Alar ligaments</text>
<text class="cr-s" x="20" y="116">dens → sides of the</text>
<text class="cr-s" x="20" y="130">foramen magnum; check rotation</text>
<text class="cr-b" x="560" y="120" fill="var(--c1)">Superior band</text>
<text class="cr-s" x="560" y="134">dens → occiput</text>
<text class="cr-b" x="560" y="250" fill="var(--c1)">Inferior band</text>
<text class="cr-s" x="560" y="264">dens → C2 body</text>
<text class="cr-b" x="20" y="250" fill="var(--c6)">Transverse ligament</text>
<text class="cr-s" x="20" y="264">holds the dens against the</text>
<text class="cr-s" x="20" y="278">anterior arch of C1</text>
<line x1="132" y1="246" x2="226" y2="178" stroke="var(--muted)" stroke-width="1"/>
<text class="cr-s" x="560" y="186">Transverse + bands</text>
<text class="cr-b" x="560" y="200">= CRUCIATE ligament</text>
</svg>`

export default {
  summary: [
    '**Back pain triage:** **nonspecific** (acute <6 wk, subacute 6–12 wk, chronic >12 wk; negative straight-leg raise; no red flags), **radicular** (radiation down the leg; **positive SLR**), or **serious pathology** (**red flags**: age **<20 or >55**, significant **trauma**, **fever**, unexplained **weight loss**, **cauda equina** signs, **progressive neurologic deficit**). The most common cause of LBP is **back strain** (erector spinae).',
    '**Pattern recognition:** **osteoporotic fracture** (older, sudden pain, point tenderness; plain films), **spinal stenosis** (worse with **extension/walking**, better **sitting**; CT/MRI), **herniated disc** (radicular, worse with **flexion/sitting**; MRI), **infection/abscess** (IV drug use, diabetes, cancer, transplant; fever, night pain, high ESR; **urgent MRI** if deficits), **ankylosing spondylitis** (young adult, worse with **rest**, better with **motion**; films lag years), **malignancy** (older, weight loss, night pain, anemia; **bone scan most sensitive**), **Pott disease** (TB crossing discs → collapse, kyphosis, deficits), **visceral** causes (pancreatitis, pyelonephritis, cholecystitis).',
    '**Degenerative terms:** **spondylosis** = degeneration; **spondylolysis** = fracture of the **pars interarticularis**; **spondylolisthesis** = **slippage** of a vertebral body on the one below (antero-/retrolisthesis); **osteophytes** narrow the foramina. **L5** is most vulnerable: the **largest lumbar nerve** exits the **smallest foramen**.',
    '**Lumbar puncture:** cord ends at **L1–L2**, so enter at **L3–L4 or L4–L5** (**supracrestal line = L4 spine**), in the **midline**, with the back **flexed**. Layers: skin, fat, **supraspinous**, **interspinous**, **ligamentum flavum**, epidural fat/veins, **dura**, subdural space, **arachnoid** → **lumbar cistern**. **Post-LP headache**: CSF loss lets the brain sag and stretch the pain-sensitive dura; lie flat.',
    '**C1 (atlas) fracture:** stability from the **anterior/posterior atlanto-occipital membranes**, the **cruciate ligament** (transverse ligament + superior/inferior bands), **alar ligaments** (limit rotation) and **tectorial membrane** (upward continuation of the **PLL**). Laterally displaced lateral masses can injure the **vertebral artery**, endangering **PICA** (lateral medullary signs). **MRI:** CSF is **dark on T1**, **bright on T2**.',
  ],

  sections: [
    {
      id: 'pain',
      title: 'Back pain: causes and diagnostic categories',
      nodes: [
        {
          type: 'table',
          title: 'Causes of back pain (partial list)',
          head: ['Category', 'Examples'],
          rows: [
            ['**Trauma / mechanical**', 'Disc herniation, spondylolysis, vertebral fracture, arthritis, muscle strain/ligament sprain, soft-tissue injury'],
            ['**Vascular**', 'Spinal cord infarct, subarachnoid hemorrhage, **spinal epidural hematoma**'],
            ['**Infectious / inflammatory / neoplastic**', 'Osteomyelitis, arachnoiditis, primary or **metastatic** tumors'],
            ['**Degenerative / developmental**', 'Scoliosis, degenerative joint disease, ALS'],
            ['**Referred (non-neurologic)**', 'Normal and **ectopic pregnancy**, menses, **UTI**, **renal stone**'],
          ],
          caption: 'Back pain is one of the most common reasons people seek care; history and exam reveal the cause in most cases.',
        },
        {
          type: 'table',
          title: 'Three diagnostic categories',
          head: ['Category', 'Features'],
          rows: [
            ['**Nonspecific back pain**', '**Acute <6 weeks**, **subacute 6–12 weeks**, **chronic >12 weeks**; **negative straight-leg raise**; no red flags'],
            ['**Radicular syndrome**', 'LBP **radiating down the leg**; **positive straight-leg raise**; no red flags'],
            ['**Serious pathology**', 'Needs work-up: **red flags**'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Red flags (from the lecture)',
          items: [
            'Age **younger than 20 or older than 55**',
            '**Significant trauma**',
            '**Fever**',
            '**Unexplained weight loss**',
            'Neurologic signs of **cauda equina** (beyond lecture: **saddle anesthesia**, urinary retention/incontinence, bilateral leg weakness, lost anal tone: emergency MRI and surgery)',
            '**Progressive neurologic deficit**',
          ],
        },
        {
          type: 'table',
          title: 'Differential diagnosis',
          head: ['Condition', 'Clues', 'Confirm'],
          rows: [
            ['**Osteoporotic vertebral fracture**', 'Older or osteoporosis risk; **acute** pain; **point tenderness** at the level', '**Plain radiographs**: compression or burst fracture'],
            ['**Spinal stenosis**', 'Pain **worse with extension**; one- or two-sided leg symptoms **worse with walking, better with sitting**', '**CT or MRI**'],
            ['**Herniated disc**', '**Radicular** pain **worse with flexion or sitting**; ± foot numbness/weakness', '**MRI** (level and type)'],
            ['**Spinal infection / epidural abscess**', '**IV drug use, diabetes, cancer, transplant**; fever, **night pain**, night sweats, **high ESR**', '**MRI** (study of choice); **urgent** if any deficit → admit + spine surgery consult'],
            ['**Ankylosing spondylitis**', 'Inflammatory; low back/**SI joints**; starts late teens–early adulthood; **worse with immobility, better with motion**; vertebrae can fuse', 'Radiographs, but changes appear **years after symptoms**'],
            ['**Malignancy**', 'Older; **weight loss, night pain**, significant **anemia**, cancer history, no response to therapy', 'Often seen on plain films; **bone scan most sensitive**'],
            ['**Pott disease (spinal TB)**', 'Infection **breaks through discs** to involve **multiple vertebrae** and soft tissue → collapse, **kyphosis/scoliosis**, cord/root compression; sinus tracts', 'Imaging + TB work-up'],
            ['**Abdominal pathology**', '**Pancreatitis, pyelonephritis, cholecystitis** radiate to the back', 'Work-up of the organ'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Board extras for the differential',
          beyondLecture: true,
          items: [
            '**Ankylosing spondylitis**: **HLA-B27**, young men, morning stiffness >30 min, reduced lumbar flexion (**Schober test**), **sacroiliitis** first, "**bamboo spine**" late; uveitis and aortic regurgitation.',
            '**Neurogenic claudication** (stenosis) is relieved by **leaning forward** (the "shopping-cart sign") and pedal pulses are normal; vascular claudication is relieved by standing still.',
            '**Epidural abscess** classic triad: back pain, fever, neurologic deficit; most often **Staph aureus**.',
            'For suspected **cord compression from metastasis**, the test of choice is **MRI** (bone scan detects bony mets but not cord compression).',
          ],
        },
        {
          type: 'table',
          title: 'Sprain vs strain',
          head: ['', 'Back sprain', 'Back strain'],
          rows: [
            ['**Tissue**', '**Ligament** only (or ligament–bone attachment), no fracture or dislocation', '**Muscle** fibers stretched or microscopically torn'],
            ['**Cause**', 'Excessively strong contractions with movement, e.g., excessive **extension or rotation**', 'Weight poorly balanced on the column; muscles moving the lumbar IV joints, especially **erector spinae**'],
            ['**Notes**', '—', '**Most common cause of low back pain**'],
          ],
          caption: 'Both trigger protective **spasm** (sudden involuntary contraction) → cramps, pain, distorted posture. Lift by **crouching**, keeping the back straight and using the **buttocks and lower limbs**, not the back as a lever.',
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'OMT and the back pain work-up',
          beyondLecture: true,
          items: [
            'Uncomplicated strain/sprain with **paraspinal spasm** and segmental somatic dysfunction is a core indication for OMT (soft tissue, MET, counterstrain, HVLA when appropriate).',
            '**Red-flag pathology** (fracture, infection, malignancy, cauda equina, unstable spine) must be **excluded first**; **HVLA** is contraindicated over **osteoporotic, infected, malignant or fused (ankylosing spondylitis)** segments.',
          ],
        },
        { type: 'slide', n: 3, caption: 'Diagnostic categories of low back pain.', identify: ['Nonspecific vs radicular vs serious pathology', 'Straight-leg raise'] },
        { type: 'slide', n: 5, caption: 'Osteoporotic vertebral compression fracture.', identify: ['Wedged vertebral body on the lateral film'] },
        { type: 'slide', n: 6, caption: 'Spinal stenosis.', identify: ['Narrowed canal on MRI'] },
        { type: 'slide', n: 7, caption: 'Herniated disc.', identify: ['Disc material compressing the root on MRI'] },
        { type: 'slide', n: 8, caption: 'Spinal infection/epidural abscess.', identify: ['Abnormal signal in the vertebra/disc space on MRI'] },
        { type: 'slide', n: 9, caption: 'Ankylosing spondylitis vs normal spine.', identify: ['Fused vertebrae (bamboo appearance)'] },
        { type: 'slide', n: 10, caption: 'Malignancy causing back pain.', identify: ['Bone scan hot spots'] },
        { type: 'slide', n: 13, caption: 'Pott disease.', identify: ['Collapsed vertebrae', 'Destroyed disc', 'Kyphotic angulation'] },
        { type: 'slide', n: 14, caption: 'Back sprains, strains and spasm.', identify: ['Erector spinae', 'Proper lifting posture'] },
      ],
    },

    {
      id: 'degen',
      title: 'Degenerative disorders and nerve root pain',
      nodes: [
        {
          type: 'table',
          head: ['Term', 'Meaning'],
          rows: [
            ['**Spondylosis**', 'General term for **degenerative** changes of the spine'],
            ['**Spondylolysis**', '**Fracture of the pars interarticularis** (the part of the lamina between the superior and inferior facets)'],
            ['**Spondylolisthesis**', '**Displacement of a vertebral body** relative to the one below'],
            ['**Anterolisthesis**', 'Upper vertebra slips **anteriorly** (the usual form with spondylolysis)'],
            ['**Retrolisthesis**', 'Upper vertebra slips **posteriorly**'],
            ['**Osteophytes**', 'Bony spurs where adjacent vertebrae meet, from chronic degeneration'],
            ['**Spinal stenosis**', 'Congenital or acquired **narrowing of the spinal canal**'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why L5 is the most vulnerable root',
          items: [
            'Osteoarthritic **osteophytes** grow into the **intervertebral foramina** and compress the exiting segmental nerve, causing pain in its distribution.',
            'The **L5 spinal nerve** is the **largest** lumbar nerve but exits through the **smallest intervertebral foramen** (L5–S1), so it has the least room.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Spondylolysis and spondylolisthesis on boards',
          beyondLecture: true,
          items: [
            'Classic patient: **adolescent athlete** with repetitive **hyperextension** (gymnast, football lineman, diver), low back pain worse with extension, usually at **L5**.',
            'Oblique X-ray: a "**collar on the Scottie dog**" (the pars defect).',
            'Spondylolisthesis: a palpable **step-off** of the spinous processes; can produce L5 radicular symptoms.',
          ],
        },
        { type: 'slide', n: 12, caption: 'Osteophytes encroaching on the intervertebral foramen.', identify: ['Osteophyte', 'Compressed spinal nerve'] },
        { type: 'slide', n: 16, caption: 'Spondylosis, spondylolysis and spondylolisthesis.', identify: ['Pars interarticularis defect', 'Anterior slip of the vertebral body'] },
      ],
    },

    {
      id: 'lp',
      title: 'Case 1: lumbar puncture',
      nodes: [
        {
          type: 'p',
          text: 'A 22-year-old man with fever, lethargy and a stiff neck is suspected to have **meningitis**; CSF from a lumbar puncture grows bacteria, and he recovers with treatment.',
        },
        { type: 'svg', title: 'Layers crossed by the LP needle', svg: lpSvg },
        {
          type: 'table',
          head: ['Question', 'Answer'],
          rows: [
            ['**Where, and what landmark?**', 'The spinal cord ends at the **lower border of L1 or upper border of L2**, so enter between **L3–L4 or L4–L5** (the **lumbar cistern**). The **supracrestal line** (joining the tops of the iliac crests) crosses the **L4 spinous process**.'],
            ['**Why the midline?**', 'In the cistern the roots **float in CSF** and drift away from the needle, but near their **fixed lateral dural sleeves** they can\'t move, so stay in the **median plane**.'],
            ['**Layers crossed?**', 'Skin, fat, **supraspinous**, **interspinous**, between/through the **ligamenta flava**, epidural fat and veins, **dura**, subdural space, **arachnoid**.'],
            ['**Patient position?**', '**Flex the back** as much as possible (sitting up or lying in the **fetal position**) to **widen the spaces between the spinous processes**.'],
            ['**Severe headache afterward?**', 'The dura is rich in **stretch-sensitive pain receptors**. Losing even a little CSF lets the **brain sag** and **stretch the dura**. Prevent/treat by lying flat with the head slightly lower (**no pillow**).'],
            ['**Other uses of LP?**', '**Spinal anesthesia** (spinal block) and injecting **radiologic contrast** (myelography).'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Epidural vs spinal anesthesia',
          beyondLecture: true,
          items: [
            '**Epidural**: the needle stops after the **ligamentum flavum** (loss of resistance) in the epidural fat; a catheter can stay in place (labor).',
            '**Spinal**: the needle continues through **dura and arachnoid** into the CSF.',
            '**Caudal epidural**: through the **sacral hiatus** (between the sacral cornua).',
          ],
        },
        { type: 'slide', n: 18, caption: 'Level for lumbar puncture.', identify: ['Conus medullaris at L1–L2', 'L3–L4 and L4–L5 interspaces', 'Supracrestal line at L4'] },
        { type: 'slide', n: 19, caption: 'Layers traversed by the needle.', identify: ['Supraspinous and interspinous ligaments', 'Ligamentum flavum', 'Dura and arachnoid'] },
        { type: 'slide', n: 20, caption: 'Positioning for lumbar puncture.', identify: ['Flexed spine', 'Widened interspinous space'] },
      ],
    },

    {
      id: 'c1fx',
      title: 'Case 2: fracture of the atlas',
      nodes: [
        {
          type: 'p',
          text: 'A 17-year-old dives into an unfamiliar lake and has neck pain with a normal neurologic exam. Radiographs show a **fracture of the ring of the atlas**.',
        },
        {
          type: 'list',
          title: 'How the atlas differs',
          items: [
            '**Lacks a body**.',
            '**Anterior and posterior arches** with anterior and posterior **tubercles**.',
            'Posterior arch **grooved for the vertebral artery and vein**.',
            '**Lateral masses**.',
          ],
        },
        {
          type: 'table',
          title: 'Joints and ligaments of the occipito-atlanto-axial complex',
          head: ['Structure', 'Description'],
          rows: [
            ['**Atlanto-occipital joints**', 'Condyles on the superior facets of C1; **condyloid** joints with thin capsules'],
            ['**Anterior / posterior atlanto-occipital membranes**', 'From the anterior/posterior arches of C1 to the anterior/posterior margins of the **foramen magnum**'],
            ['**Atlanto-axial joints (3)**', 'Two **lateral** (C1 inferior facets on C2 superior facets) + a **median pivot** (dens with the anterior arch of C1)'],
            ['**Transverse ligament of the atlas**', 'Strong band between the **lateral masses** that holds the **dens** against the anterior arch'],
            ['**Superior and inferior bands**', 'Dens → **occipital bone** (superior) and dens → **body of C2** (inferior)'],
            ['**Cruciate (cruciform) ligament**', '**Transverse ligament + superior and inferior bands**'],
            ['**Alar ligaments**', 'Dens → **lateral margins of the foramen magnum**; **check excessive rotation**'],
            ['**Tectorial membrane**', 'Upward **continuation of the PLL** from the body of C2 to the occipital bone'],
          ],
        },
        { type: 'svg', title: 'Cruciate and alar ligaments', svg: crucSvg },
        {
          type: 'list',
          title: 'How blood flow is compromised',
          items: [
            'If the **lateral masses are displaced laterally**, the **vertebral artery** can be disrupted.',
            'The **posterior inferior cerebellar arteries (PICA)** are especially vulnerable; each arises from its vertebral artery just before the two join to form the **basilar artery**.',
            'Reduced PICA flow (lecture): **ipsilateral** loss of **CN V, IX, X and XI**, **cerebellar** dysfunction, **Horner syndrome**, and **contralateral loss of pain and temperature** (body).',
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Lateral medullary (Wallenberg) syndrome: lecture vs standard list',
          items: [
            'The lecture lists ipsilateral **CN V, IX, X, XI**. Standard texts list the **spinal trigeminal nucleus (V)**: ipsilateral facial pain/temperature loss; **vestibular nuclei (VIII)**: vertigo, nystagmus; and **nucleus ambiguus (IX, X)**: **dysphagia, hoarseness**, decreased gag. **CN XI is not usually part of it**.',
            'Plus **ipsilateral Horner**, **ipsilateral ataxia**, and **contralateral body pain/temperature loss** (spinothalamic tract). For boards, the nucleus ambiguus signs are the giveaway that the lesion is lateral (PICA), not medial.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Upper cervical fractures',
          beyondLecture: true,
          items: [
            '**Jefferson fracture**: burst fracture of the **C1 ring** from **axial loading** (diving, a blow to the top of the head); lateral masses spread apart. Often **no neurologic deficit**, because the canal widens. If the lateral masses overhang C2 by a lot on the **open-mouth view**, the **transverse ligament** is likely torn (unstable).',
            '**Hangman fracture**: bilateral fracture of the **pars of C2** from hyperextension.',
            '**Odontoid (dens) fracture**: most often at the base of the dens (type II); prone to nonunion.',
          ],
        },
        { type: 'slide', n: 23, caption: 'Morphology of the atlas.', identify: ['Anterior and posterior arches and tubercles', 'Lateral masses', 'Groove for the vertebral artery'] },
        { type: 'slide', n: 24, caption: 'Atlanto-occipital membranes.', identify: ['Anterior atlanto-occipital membrane', 'Posterior atlanto-occipital membrane'] },
        { type: 'slide', n: 25, caption: 'Cruciate ligament, alar ligaments and tectorial membrane.', identify: ['Transverse ligament of the atlas', 'Superior and inferior bands', 'Alar ligaments', 'Tectorial membrane'] },
        { type: 'slide', n: 26, caption: 'Vertebral arteries and PICA.', identify: ['Vertebral artery over the posterior arch of C1', 'PICA', 'Basilar artery'] },
      ],
    },

    {
      id: 'imaging',
      title: 'Imaging of the back',
      nodes: [
        {
          type: 'table',
          head: ['Modality', 'What to identify'],
          rows: [
            ['**Cervical X-ray (AP and lateral)**', 'Vertebral bodies, **uncus of the body (uncinate process)**, zygapophyseal joints, articular processes, spinous processes, transverse processes, first rib; lateral view: anterior arch of C1, **dens**, median atlanto-axial joint, **vertebra prominens**'],
            ['**Open-mouth (odontoid) view**', '**Dens** between the **lateral masses of C1**; inferior facets of C1 on superior facets of C2; spinous process of C2'],
            ['**Lumbar lateral X-ray**', 'Bodies T11–S3, pedicles, laminae, intervertebral foramina, zygapophyseal joints, articular processes, lumbosacral joint'],
            ['**CT (axial)**', 'Back muscles: trapezius, rhomboids, latissimus dorsi, **erector spinae (iliocostalis, longissimus, spinalis)**, **transversospinales (multifidus)**, plus scapular muscles'],
            ['**MRI**', 'Distinguish **T1** (CSF **dark/hypointense**) from **T2** (CSF **bright/hyperintense**); cord ending at **L1–L2**, cauda equina roots, nucleus pulposus vs annulus, degenerated discs (dark on T2)'],
          ],
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'T1 vs T2',
          beyondLecture: true,
          items: [
            '"**World War 2**": **W**ater is **W**hite on T**2**.',
            'On **T1**, fat is bright and water (CSF) is dark: best for anatomy. On **T2**, fluid is bright: best for edema, disc hydration and pathology.',
          ],
        },
        { type: 'slide', n: 29, caption: 'Cervical spine, AP radiograph.', identify: ['Uncinate processes', 'Zygapophyseal joints', 'Spinous processes', 'First rib'] },
        { type: 'slide', n: 30, caption: 'Cervical spine, lateral radiograph.', identify: ['Anterior arch of C1', 'Dens', 'Vertebra prominens (C7)', 'Zygapophyseal joints'] },
        { type: 'slide', n: 31, caption: 'Open-mouth (odontoid) view.', identify: ['Dens', 'Lateral masses of C1', 'Inferior facet of C1 on superior facet of C2'] },
        { type: 'slide', n: 32, caption: 'Lumbar spine, lateral radiograph.', identify: ['Lamina and pedicle', 'Intervertebral foramen', 'Zygapophyseal joint', 'Lumbosacral joint'] },
        { type: 'slide', n: 35, caption: 'Axial CT through the back muscles.', identify: ['Erector spinae', 'Transversospinales', 'Trapezius and rhomboids'] },
        { type: 'slide', n: 40, caption: 'T1- vs T2-weighted MRI.', identify: ['CSF dark on T1', 'CSF bright on T2'] },
        { type: 'slide', n: 41, caption: 'Cervical spine MRI.', identify: ['Medulla', 'Cerebellar tonsils', 'Posterior vertebral line'] },
        { type: 'slide', n: 42, caption: 'Lumbar spine MRI.', identify: ['Termination of the cord at L1–L2', 'Cauda equina', 'Nucleus pulposus and annulus', 'Degenerated disc'] },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'According to the lecture, the most common cause of low back pain is:',
      choices: [
        { text: 'Disc herniation', why: 'Common, but not the most common.' },
        { text: 'Back strain (muscle, especially erector spinae)', why: 'Correct.' },
        { text: 'Spinal stenosis', why: 'Older adults.' },
        { text: 'Malignancy', why: 'Rare.' },
        { text: 'Pott disease', why: 'Rare.' },
      ],
      answer: 1,
      explanation: '**Back strain** is the most common cause of LBP.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'A back sprain, by definition, involves:',
      choices: [
        { text: 'Muscle fibers only', why: 'Strain.' },
        { text: 'Ligament or its attachment to bone, without fracture or dislocation', why: 'Correct.' },
        { text: 'A disc herniation', why: 'No.' },
        { text: 'A pars fracture', why: 'Spondylolysis.' },
        { text: 'Nerve root compression', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Sprain = **ligament**; strain = **muscle**.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which is NOT listed as a red flag for low back pain?',
      choices: [
        { text: 'Age over 55', why: 'Red flag.' },
        { text: 'Unexplained weight loss', why: 'Red flag.' },
        { text: 'Fever', why: 'Red flag.' },
        { text: 'Pain for 3 weeks after lifting with a negative straight-leg raise', why: 'Correct: nonspecific acute LBP.' },
        { text: 'Progressive neurologic deficit', why: 'Red flag.' },
      ],
      answer: 3,
      explanation: 'Red flags: age <20 or >55, trauma, fever, weight loss, cauda equina signs, progressive deficit.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Leg pain that worsens with walking and spinal extension and improves with sitting suggests:',
      choices: [
        { text: 'Herniated disc', why: 'Worse with flexion/sitting.' },
        { text: 'Spinal stenosis', why: 'Correct.' },
        { text: 'Ankylosing spondylitis', why: 'Better with motion.' },
        { text: 'Osteoporotic fracture', why: 'Point tenderness.' },
        { text: 'Pyelonephritis', why: 'Fever, CVA tenderness.' },
      ],
      answer: 1,
      explanation: 'Extension narrows the canal and foramina; flexion (sitting) opens them.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Spondylolysis is:',
      choices: [
        { text: 'General degeneration of the spine', why: 'Spondylosis.' },
        { text: 'A fracture of the pars interarticularis', why: 'Correct.' },
        { text: 'Slippage of one vertebra on another', why: 'Spondylolisthesis.' },
        { text: 'A bony spur', why: 'Osteophyte.' },
        { text: 'Narrowing of the canal', why: 'Stenosis.' },
      ],
      answer: 1,
      explanation: '-**lysis** = break (pars); -**listhesis** = slip; -**osis** = degeneration.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Why is the L5 spinal nerve most vulnerable to osteophyte compression?',
      choices: [
        { text: 'It has no dural sleeve', why: 'No.' },
        { text: 'It is the largest lumbar nerve and exits the smallest intervertebral foramen', why: 'Correct.' },
        { text: 'It passes through the sacral hiatus', why: 'No.' },
        { text: 'It lacks a dorsal ramus', why: 'No.' },
        { text: 'It runs inside the conus medullaris', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lecture: largest nerve, smallest foramen.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'In an adult, the spinal cord usually ends at:',
      choices: [
        { text: 'T12', why: 'Too high.' },
        { text: 'Lower border of L1 / upper border of L2', why: 'Correct.' },
        { text: 'L4', why: 'LP level.' },
        { text: 'S2', why: 'Dural sac ends here.' },
        { text: 'Coccyx', why: 'Filum terminale.' },
      ],
      answer: 1,
      explanation: 'Conus at **L1–L2**, so LP is safe at **L3–L4 or L4–L5**.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'The supracrestal line (joining the highest points of the iliac crests) crosses which spinous process?',
      choices: [
        { text: 'L1', why: 'No.' },
        { text: 'L2', why: 'No.' },
        { text: 'L4', why: 'Correct.' },
        { text: 'S1', why: 'No.' },
        { text: 'T12', why: 'No.' },
      ],
      answer: 2,
      explanation: 'Supracrestal line = **L4 spine**.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'A lumbar puncture needle in the midline does NOT pass through which structure?',
      choices: [
        { text: 'Supraspinous ligament', why: 'Traversed.' },
        { text: 'Interspinous ligament', why: 'Traversed.' },
        { text: 'Ligamentum flavum', why: 'Traversed.' },
        { text: 'Posterior longitudinal ligament', why: 'Correct: it lies in front of the cistern.' },
        { text: 'Dura mater', why: 'Traversed.' },
      ],
      answer: 3,
      explanation: 'The PLL is on the back of the vertebral bodies, **anterior** to the CSF.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The tectorial membrane is the upward continuation of the:',
      choices: [
        { text: 'Anterior longitudinal ligament', why: 'Anterior atlanto-occipital membrane.' },
        { text: 'Posterior longitudinal ligament', why: 'Correct.' },
        { text: 'Ligamentum flavum', why: 'Posterior atlanto-occipital membrane.' },
        { text: 'Nuchal ligament', why: 'No.' },
        { text: 'Alar ligament', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Tectorial membrane: **PLL** from C2 body to the occiput.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which ligaments check excessive rotation at the atlanto-axial joint?',
      choices: [
        { text: 'Alar ligaments', why: 'Correct.' },
        { text: 'Inferior band of the cruciate ligament', why: 'No.' },
        { text: 'Ligamentum flavum', why: 'No.' },
        { text: 'Anterior atlanto-occipital membrane', why: 'No.' },
        { text: 'Supraspinous ligament', why: 'No.' },
      ],
      answer: 0,
      explanation: '**Alar ligaments** (dens → sides of the foramen magnum).',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'On which MRI sequence is CSF bright (hyperintense)?',
      choices: [
        { text: 'T1', why: 'Dark.' },
        { text: 'T2', why: 'Correct.' },
        { text: 'Both', why: 'No.' },
        { text: 'Neither', why: 'No.' },
        { text: 'Only with contrast', why: 'No.' },
      ],
      answer: 1,
      explanation: 'CSF: **dark on T1**, **bright on T2**.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 22-year-old with bacterial meningitis develops a severe headache after lumbar puncture that is worse sitting up and better lying flat. What is the mechanism?',
      choices: [
        { text: 'Bleeding into the epidural space', why: 'Would cause back pain/deficit.' },
        { text: 'CSF leak lowers CSF volume, the brain sags and stretches the pain-sensitive dura', why: 'Correct.' },
        { text: 'Direct injury to the conus medullaris', why: 'Below the conus.' },
        { text: 'Worsening meningitis', why: 'Postural pattern points to low pressure.' },
        { text: 'Migraine triggered by stress', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Post-LP headache: low CSF volume → **sagging brain stretches dura**; lie flat without a pillow (beyond lecture: an epidural blood patch for persistent cases).',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'Before a lumbar puncture, the patient is asked to curl into the fetal position on her side. What is the anatomic reason?',
      choices: [
        { text: 'It moves the conus up to T10', why: 'Not that much.' },
        { text: 'Flexion widens the spaces between the lumbar spinous processes', why: 'Correct.' },
        { text: 'It relaxes the ALL', why: 'Irrelevant.' },
        { text: 'It closes the epidural space', why: 'No.' },
        { text: 'It drains CSF downward', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Flexing the spine **opens the interspinous spaces** for the needle.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 71-year-old woman with osteoporosis lifts a bag of groceries and has sudden mid-back pain with point tenderness over one spinous process. Neurologic exam is normal. What is the most likely diagnosis and first imaging?',
      choices: [
        { text: 'Disc herniation; MRI', why: 'Radicular pattern absent.' },
        { text: 'Osteoporotic compression fracture; plain radiographs', why: 'Correct.' },
        { text: 'Spinal stenosis; CT', why: 'Chronic, positional.' },
        { text: 'Epidural abscess; urgent MRI', why: 'No fever/risk factors.' },
        { text: 'Malignancy; bone scan', why: 'No weight loss/night pain.' },
      ],
      answer: 1,
      explanation: 'Lecture: acute pain, older/osteoporosis, point tenderness → **compression fracture**, confirmed on **plain films**.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 26-year-old man has 6 months of low back and buttock pain that is worst in the morning and after long drives and improves with exercise. Lumbar flexion is reduced. Radiographs are normal. What is the most likely diagnosis?',
      choices: [
        { text: 'Lumbar strain', why: 'Mechanical: worse with activity.' },
        { text: 'Ankylosing spondylitis', why: 'Correct.' },
        { text: 'Spinal stenosis', why: 'Older; worse walking.' },
        { text: 'Pott disease', why: 'Systemic symptoms.' },
        { text: 'Spondylolisthesis', why: 'Worse with extension/activity.' },
      ],
      answer: 1,
      explanation: 'Inflammatory pain (young, **worse with rest, better with motion**); X-ray changes lag years. Beyond lecture: HLA-B27, sacroiliitis.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 41-year-old man who injects drugs has 1 week of severe thoracic back pain, fever, night sweats, an ESR of 98 mm/h, and new weakness in both legs. What is the next step?',
      choices: [
        { text: 'Physical therapy and NSAIDs', why: 'Red flags present.' },
        { text: 'Plain radiographs in 6 weeks', why: 'Delay.' },
        { text: 'Urgent MRI, hospitalization and spine surgery consultation', why: 'Correct.' },
        { text: 'OMT with HVLA', why: 'Contraindicated.' },
        { text: 'Bone scan as an outpatient', why: 'Too slow; MRI is the study of choice.' },
      ],
      answer: 2,
      explanation: 'Suspected **epidural abscess** with a deficit: **urgent MRI**, admit, spine surgeon.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 35-year-old man from a TB-endemic region has months of back pain, weight loss and a sharply angulated thoracic hump. Imaging shows destruction of two adjacent vertebral bodies and the disc between them. What is the diagnosis?',
      choices: [
        { text: 'Osteoporotic fracture', why: 'Doesn\'t destroy the disc.' },
        { text: 'Pott disease (tuberculous spondylitis)', why: 'Correct.' },
        { text: 'Ankylosing spondylitis', why: 'Fusion, not destruction.' },
        { text: 'Scheuermann disease', why: 'Adolescent wedging.' },
        { text: 'Multiple myeloma', why: 'Spares the disc.' },
      ],
      answer: 1,
      explanation: 'TB **crosses discs** to involve **multiple vertebrae** → collapse and kyphosis (gibbus), possible cord compression.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'After diving into shallow water, a 17-year-old has a fracture of the ring of C1 with laterally displaced lateral masses. Hours later he develops vertigo, hoarseness, dysphagia, a left Horner syndrome, left limb ataxia, and loss of pain and temperature on the right side of his body. Which artery is compromised?',
      choices: [
        { text: 'Anterior spinal artery', why: 'Medial medullary signs.' },
        { text: 'Left posterior inferior cerebellar artery (from the vertebral artery)', why: 'Correct.' },
        { text: 'Right internal carotid', why: 'Cortical signs.' },
        { text: 'Basilar artery', why: 'Pons, bilateral.' },
        { text: 'Left superior cerebellar artery', why: 'Upper cerebellum/pons.' },
      ],
      answer: 1,
      explanation: 'Displaced lateral masses injure the **vertebral artery → PICA** → lateral medullary syndrome (ipsilateral signs, contralateral body pain/temperature).',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 72-year-old man has bilateral buttock and thigh pain after walking two blocks that eases when he sits or leans on a shopping cart. Pedal pulses are normal. What is the best confirmatory study?',
      choices: [
        { text: 'Ankle-brachial index', why: 'Vascular claudication; pulses are normal.' },
        { text: 'CT or MRI of the lumbar spine', why: 'Correct.' },
        { text: 'Bone scan', why: 'Malignancy.' },
        { text: 'ESR', why: 'Infection/inflammation.' },
        { text: 'Plain films only', why: 'Won\'t show the canal.' },
      ],
      answer: 1,
      explanation: 'Neurogenic claudication = **spinal stenosis**; confirm with **CT or MRI**.',
      omm: false,
    },
    {
      id: 'c9',
      stem:
        'A 15-year-old gymnast has 2 months of low back pain that is worse with back extension. An oblique lumbar radiograph shows a "collar" on the neck of the Scottie dog at L5. What is the diagnosis?',
      choices: [
        { text: 'Spondylosis', why: 'Degeneration in older adults.' },
        { text: 'Spondylolysis (pars interarticularis fracture)', why: 'Correct.' },
        { text: 'Spondylolisthesis', why: 'Requires slippage.' },
        { text: 'Disc herniation', why: 'Radicular, worse with flexion.' },
        { text: 'Ankylosing spondylitis', why: 'Inflammatory pattern.' },
      ],
      answer: 1,
      explanation: 'Repetitive hyperextension stresses the **pars interarticularis** → **spondylolysis**; if the body slips forward, **spondylolisthesis**.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
