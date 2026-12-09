// Source: ANATOMY/Fall 2021 Suboccipital region (with voiceover).pptx — Dr. A. Imam, MD, PhD (12 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const triSvg = `
<svg viewBox="0 0 680 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Suboccipital muscles and triangle, posterior view of one side">
<style>
.so-t{fill:var(--ink);font-size:13px;font-weight:700}
.so-s{fill:var(--muted);font-size:11px}
.so-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.so-m{stroke-linecap:round;opacity:0.85}
</style>
<rect x="20" y="30" width="330" height="30" rx="6" fill="var(--fill1)" stroke="var(--ink)" stroke-width="1.5"/>
<text class="so-s" x="40" y="50">Occipital bone (inferior nuchal line)</text>
<line x1="340" y1="24" x2="340" y2="304" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="5 4"/>
<text class="so-s" x="344" y="312">midline</text>
<path d="M112,186 C180,198 260,200 332,196" fill="none" stroke="var(--ink)" stroke-width="9" stroke-linecap="round" opacity="0.35"/>
<rect x="312" y="248" width="26" height="22" rx="5" fill="var(--fill1)" stroke="var(--ink)" stroke-width="1.5"/>
<text class="so-s" x="322" y="286" text-anchor="middle">C2 spine</text>
<text class="so-s" x="60" y="206">C1 TP</text>
<line class="so-m" x1="328" y1="188" x2="322" y2="66" stroke="var(--c2)" stroke-width="20"/>
<line class="so-m" x1="318" y1="250" x2="240" y2="66" stroke="var(--c1)" stroke-width="18"/>
<line class="so-m" x1="118" y1="178" x2="150" y2="64" stroke="var(--c3)" stroke-width="16"/>
<line class="so-m" x1="314" y1="256" x2="124" y2="188" stroke="var(--c6)" stroke-width="18"/>
<path d="M96,150 C120,172 150,180 220,182 C250,182 262,170 272,140" fill="none" stroke="var(--c5)" stroke-width="6" stroke-linecap="round"/>
<line x1="206" y1="184" x2="194" y2="150" stroke="var(--c4)" stroke-width="3" stroke-linecap="round"/>
<path d="M250,300 C250,270 262,262 286,236 C300,200 296,120 290,26" fill="none" stroke="var(--c4)" stroke-width="3" stroke-dasharray="6 3" stroke-linecap="round"/>
<text class="so-b" x="186" y="126" text-anchor="middle">Suboccipital</text>
<text class="so-b" x="186" y="140" text-anchor="middle">triangle</text>
<g>
<rect x="380" y="40" width="14" height="14" rx="3" fill="var(--c2)"/>
<text class="so-b" x="402" y="51">Rectus capitis posterior minor</text>
<text class="so-s" x="402" y="65">C1 posterior tubercle → occiput (medial)</text>
<rect x="380" y="78" width="14" height="14" rx="3" fill="var(--c1)"/>
<text class="so-b" x="402" y="89">Rectus capitis posterior major</text>
<text class="so-s" x="402" y="103">C2 spine → occiput (lateral)</text>
<rect x="380" y="116" width="14" height="14" rx="3" fill="var(--c3)"/>
<text class="so-b" x="402" y="127">Obliquus capitis superior</text>
<text class="so-s" x="402" y="141">C1 transverse process → occiput</text>
<rect x="380" y="154" width="14" height="14" rx="3" fill="var(--c6)"/>
<text class="so-b" x="402" y="165">Obliquus capitis inferior</text>
<text class="so-s" x="402" y="179">C2 spine → C1 TP (no skull attachment)</text>
<rect x="380" y="198" width="14" height="6" rx="2" fill="var(--c5)"/>
<text class="so-b" x="402" y="206">Vertebral artery (on C1 posterior arch)</text>
<rect x="380" y="222" width="14" height="4" rx="2" fill="var(--c4)"/>
<text class="so-b" x="402" y="228">Suboccipital n. (C1 dorsal ramus)</text>
<text class="so-s" x="402" y="242">motor only, in the triangle</text>
<line x1="380" y1="262" x2="394" y2="262" stroke="var(--c4)" stroke-width="3" stroke-dasharray="6 3"/>
<text class="so-b" x="402" y="266">Greater occipital n. (C2 dorsal ramus)</text>
<text class="so-s" x="402" y="280">emerges below OCI, pierces semispinalis</text>
</g>
</svg>`

export default {
  summary: [
    '**Suboccipital region:** a pyramidal space below the **external occipital protuberance**, deep to **trapezius, SCM, splenius and semispinalis**, containing the posterior aspects of **C1 and C2**. Joints: **occipital condyles–C1** (atlanto-occipital, synovial), **C1–C2** (two lateral facet joints + the **dens pivot** with the anterior arch of C1), **C2–C3** (facet joints + the **first intervertebral disc**).',
    '**Four suboccipital muscles:** **rectus capitis posterior major** (C2 spine → lateral inferior nuchal line), **rectus capitis posterior minor** (C1 posterior tubercle → medial inferior nuchal line), **obliquus capitis superior** (C1 TP → occiput), **obliquus capitis inferior** (C2 spine → C1 TP; the **only "capitis" muscle with no skull attachment**). All supplied by the **suboccipital nerve (dorsal ramus of C1, no cutaneous branch)** and the **vertebral and occipital arteries**. Mainly **postural**: extend the head on the atlas and rotate it on the axis.',
    '**Suboccipital triangle:** boundaries **RCP major, obliquus capitis superior, obliquus capitis inferior**; **floor** = posterior atlanto-occipital membrane + posterior arch of C1; **roof** = **semispinalis capitis**; **contents** = **vertebral artery** (and veins) + **suboccipital nerve**.',
    '**Cutaneous nerves:** **greater occipital** = **dorsal ramus of C2** (emerges below obliquus capitis inferior, ascends to the posterior scalp; skin over the neck and occiput). **Lesser occipital** = **ventral rami C2–C3** (scalp behind the ear). **Third occipital** = dorsal ramus C3. Dorsal rami **C3–C7** supply the intrinsic back muscles and overlying skin segmentally.',
  ],

  sections: [
    {
      id: 'region',
      title: 'Region, joints, atlas and axis',
      nodes: [
        {
          type: 'list',
          items: [
            'Region **deep to the superior part of the posterior cervical region**, under **trapezius, sternocleidomastoid, splenius and semispinalis**.',
            '**Pyramidal space** inferior to the **external occipital protuberance**, including the posterior aspects of **C1 and C2**.',
          ],
        },
        {
          type: 'table',
          title: 'Skull–C1–C2–C3 articulations',
          head: ['Level', 'Joint(s)', 'Type'],
          rows: [
            ['**Occiput–C1**', 'Occipital condyles on the **superior articular facets** of C1', '**Synovial** (atlanto-occipital)'],
            ['**C1–C2**', 'Inferior facets of C1 on the superior facets of C2 (lateral atlanto-axial); **dens** with the facet on the **anterior arch of C1**', '**Synovial**; the median joint is a **pivot**'],
            ['**C2–C3**', 'Inferior facets of C2 on superior facets of C3 (**zygapophyseal**); C2–C3 bodies with the **first intervertebral disc**', 'Synovial (facets) + **symphysis** (disc)'],
          ],
          caption: 'There is **no disc between the occiput and C1 or between C1 and C2**; the first disc is at **C2–C3**.',
        },
        {
          type: 'table',
          title: 'Features of C1 and C2',
          head: ['Atlas (C1)', 'Axis (C2)'],
          rows: [
            ['Anterior and posterior **tubercles**', '**Dens (odontoid process)**'],
            ['Anterior and posterior **arches**', 'Spinous process (large, bifid)'],
            ['**Groove for the vertebral artery** on the posterior arch', 'Transverse process'],
            ['Transverse process + **transverse foramen**', 'Transverse foramen'],
            ['Superior articular facets (for the condyles)', 'Superior articular facets (for C1)'],
            ['Vertebral foramen; inferior articular facets', 'Vertebral foramen; inferior articular processes'],
          ],
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'Motion at the craniocervical junction',
          beyondLecture: true,
          items: [
            '**OA (C0–C1)**: mainly **flexion/extension** ("yes" joint); side-bending and rotation occur to **opposite** sides.',
            '**AA (C1–C2)**: mainly **rotation** ("no" joint), about **50% of total cervical rotation**. To test AA rotation in isolation, **fully flex the neck** to lock out C2–C7, then rotate.',
            '**Typical cervicals (C2–C7)**: side-bending and rotation to the **same** side.',
          ],
        },
        { type: 'slide', n: 3, caption: 'Suboccipital region from behind.', identify: ['External occipital protuberance', 'Mastoid process', 'Posterior arch of C1', 'C2 spinous process'] },
        { type: 'slide', n: 4, caption: 'Skull–C1–C2–C3 articulations.', identify: ['Atlanto-occipital joint', 'Lateral atlanto-axial joint', 'C2–C3 facet joint and first disc'] },
        { type: 'slide', n: 5, caption: 'Atlas (C1).', identify: ['Anterior and posterior arches', 'Groove for the vertebral artery', 'Superior articular facets', 'Transverse foramen'] },
        { type: 'slide', n: 6, caption: 'Axis (C2).', identify: ['Dens', 'Spinous process', 'Superior articular facets'] },
      ],
    },

    {
      id: 'muscles',
      title: 'Suboccipital muscles and triangle',
      nodes: [
        {
          type: 'table',
          head: ['Muscle', 'Origin', 'Insertion'],
          rows: [
            ['**Rectus capitis posterior major**', '**Spinous process of C2**', '**Lateral** part of the inferior nuchal line'],
            ['**Rectus capitis posterior minor**', '**Posterior tubercle** of the posterior arch of **C1**', '**Medial** part of the inferior nuchal line'],
            ['**Obliquus capitis inferior**', '**Spinous process of C2**', '**Transverse process of C1**'],
            ['**Obliquus capitis superior**', '**Transverse process of C1**', 'Occipital bone between the superior and inferior nuchal lines'],
          ],
          caption: '**Nerve:** suboccipital nerve (**dorsal ramus of C1**; no cutaneous distribution). **Blood:** vertebral and occipital arteries. **Action:** mainly postural; extend the head on the atlas, rotate it on the axis.',
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Keeping the four straight',
          items: [
            'The **rectus** muscles run **straight up** to the skull; the **major** comes from the **bigger** bone\'s spine (**C2**), the **minor** from the small posterior tubercle of **C1**.',
            'The **obliques** both use the **C1 transverse process**: the **inferior** runs down-and-in to the C2 spine, the **superior** runs up to the skull.',
            '**Obliquus capitis inferior** is the odd one: a "capitis" muscle that **never touches the skull**.',
          ],
        },
        { type: 'svg', title: 'Suboccipital triangle', svg: triSvg },
        {
          type: 'table',
          title: 'Suboccipital triangle',
          head: ['Part', 'Structure'],
          rows: [
            ['**Superomedial boundary**', 'Rectus capitis posterior **major**'],
            ['**Superolateral boundary**', 'Obliquus capitis **superior**'],
            ['**Inferolateral boundary**', 'Obliquus capitis **inferior**'],
            ['**Floor**', '**Posterior atlanto-occipital membrane** + **posterior arch of C1**'],
            ['**Roof**', '**Semispinalis capitis**'],
            ['**Contents**', '**Vertebral artery** (and veins) + **suboccipital nerve**'],
          ],
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'Suboccipital release',
          beyondLecture: true,
          items: [
            'The patient lies supine; the physician\'s **finger pads rest under the occiput** in the suboccipital area and the **head\'s weight** provides a gentle inhibitory pressure until the tissue relaxes.',
            'Used for **tension-type and cervicogenic headache** and before treating the OA/AA joints; relaxing the suboccipitals may also ease pressure on the **greater occipital nerve**.',
            'Before **HVLA** to the upper cervical spine, screen for **atlantoaxial instability** (rheumatoid arthritis, **Down syndrome**) and vertebral artery symptoms; these are contraindications.',
          ],
        },
        { type: 'slide', n: 7, caption: 'Suboccipital muscles: origins and insertions.', identify: ['Rectus capitis posterior major and minor', 'Obliquus capitis superior and inferior'] },
        { type: 'slide', n: 8, caption: 'Suboccipital muscles in posterior view.', identify: ['Four suboccipital muscles', 'Suboccipital nerve'] },
        { type: 'slide', n: 9, caption: 'Suboccipital triangle.', identify: ['Boundaries', 'Vertebral artery', 'Suboccipital nerve'] },
      ],
    },

    {
      id: 'nerves',
      title: 'Nerves of the posterior head and neck',
      nodes: [
        {
          type: 'table',
          head: ['Nerve', 'Origin', 'Course', 'Distribution'],
          rows: [
            ['**Suboccipital**', '**Dorsal ramus C1**', 'Between the cranium and C1 into the suboccipital triangle', '**Suboccipital muscles** (no skin)'],
            ['**Greater occipital**', '**Dorsal ramus C2**', 'Emerges **below obliquus capitis inferior**, ascends to the posterior scalp (pierces semispinalis capitis)', 'Skin over the neck and **occipital** scalp'],
            ['**Lesser occipital**', '**Ventral rami C2–C3**', 'Directly to the skin (from the cervical plexus)', 'Skin of the superoposterior neck and scalp **behind the ear**'],
            ['**Third occipital**', 'Dorsal ramus C3', 'Medial to the greater occipital', 'Skin of the lower occiput'],
            ['**Dorsal rami C3–C7**', 'Dorsal rami C3–C7', 'Segmentally', '**Intrinsic back muscles** and overlying skin next to the column'],
          ],
          caption: 'C1 usually has **no dermatome** (its dorsal ramus is the purely motor suboccipital nerve); the back of the scalp is **C2**.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Occipital neuralgia',
          beyondLecture: true,
          items: [
            'Paroxysmal shooting pain from the **suboccipital area over the back of the scalp** toward the vertex, with tenderness where the **greater occipital nerve** emerges (about 2–3 cm lateral to the external occipital protuberance).',
            'Often from compression by tight suboccipital/semispinalis muscles; treated with OMT, a **greater occipital nerve block**, and treating the cause.',
          ],
        },
        { type: 'slide', n: 10, caption: 'Greater and lesser occipital nerves.', identify: ['Greater occipital nerve (C2 dorsal ramus)', 'Lesser occipital nerve (C2–C3 ventral rami)', 'Semispinalis capitis'] },
        { type: 'slide', n: 11, caption: 'Nerve supply of the posterior head and neck.', identify: ['C2 dermatome over the occiput', 'Greater, lesser and third occipital nerves', 'Dorsal vs ventral rami territories'] },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'The suboccipital nerve is the:',
      choices: [
        { text: 'Ventral ramus of C1', why: 'No.' },
        { text: 'Dorsal ramus of C1', why: 'Correct.' },
        { text: 'Dorsal ramus of C2', why: 'Greater occipital.' },
        { text: 'Ventral rami of C2–C3', why: 'Lesser occipital.' },
        { text: 'Spinal accessory nerve', why: 'CN XI.' },
      ],
      answer: 1,
      explanation: '**Suboccipital n. = C1 dorsal ramus**; motor to the suboccipital muscles; **no cutaneous distribution**.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'The greater occipital nerve arises from the:',
      choices: [
        { text: 'Dorsal ramus of C1', why: 'Suboccipital.' },
        { text: 'Dorsal ramus of C2', why: 'Correct.' },
        { text: 'Ventral rami of C2–C3', why: 'Lesser occipital.' },
        { text: 'Dorsal ramus of C3', why: 'Third occipital.' },
        { text: 'Cervical plexus', why: 'Ventral rami.' },
      ],
      answer: 1,
      explanation: '**Greater occipital = C2 dorsal ramus**.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'The lesser occipital nerve arises from:',
      choices: [
        { text: 'Dorsal ramus of C2', why: 'Greater occipital.' },
        { text: 'Ventral rami of C2–C3', why: 'Correct.' },
        { text: 'Dorsal ramus of C1', why: 'No.' },
        { text: 'Ventral rami of C3–C4', why: 'No.' },
        { text: 'CN V3', why: 'Face.' },
      ],
      answer: 1,
      explanation: 'Lesser occipital: **ventral rami C2–C3** (cervical plexus); skin behind the ear.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which suboccipital muscle has no attachment to the skull?',
      choices: [
        { text: 'Rectus capitis posterior major', why: 'Inserts on the occiput.' },
        { text: 'Rectus capitis posterior minor', why: 'Inserts on the occiput.' },
        { text: 'Obliquus capitis superior', why: 'Inserts on the occiput.' },
        { text: 'Obliquus capitis inferior', why: 'Correct.' },
        { text: 'Semispinalis capitis', why: 'Not a suboccipital muscle; attaches to skull.' },
      ],
      answer: 3,
      explanation: '**Obliquus capitis inferior**: C2 spine → C1 TP.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which muscle does NOT form a boundary of the suboccipital triangle?',
      choices: [
        { text: 'Rectus capitis posterior major', why: 'Boundary.' },
        { text: 'Obliquus capitis superior', why: 'Boundary.' },
        { text: 'Obliquus capitis inferior', why: 'Boundary.' },
        { text: 'Rectus capitis posterior minor', why: 'Correct: medial to the triangle.' },
        { text: 'All of these are boundaries', why: 'No.' },
      ],
      answer: 3,
      explanation: 'Boundaries: **RCP major, OC superior, OC inferior**.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The floor of the suboccipital triangle is formed by:',
      choices: [
        { text: 'Semispinalis capitis', why: 'Roof.' },
        { text: 'Posterior atlanto-occipital membrane and posterior arch of C1', why: 'Correct.' },
        { text: 'Splenius capitis', why: 'Superficial.' },
        { text: 'Ligamentum nuchae', why: 'Midline.' },
        { text: 'Tectorial membrane', why: 'Inside the canal.' },
      ],
      answer: 1,
      explanation: 'Floor: **posterior atlanto-occipital membrane + posterior arch of C1**; roof: **semispinalis capitis**.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'The contents of the suboccipital triangle are:',
      choices: [
        { text: 'Greater occipital nerve and occipital artery', why: 'They lie superficial/below.' },
        { text: 'Vertebral artery and suboccipital nerve', why: 'Correct.' },
        { text: 'Internal carotid artery and CN XII', why: 'No.' },
        { text: 'Spinal accessory nerve', why: 'Posterior triangle.' },
        { text: 'Deep cervical artery only', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Vertebral artery** (with veins) and **suboccipital nerve**.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Rectus capitis posterior minor originates from the:',
      choices: [
        { text: 'Spinous process of C2', why: 'RCP major and OC inferior.' },
        { text: 'Posterior tubercle of C1', why: 'Correct.' },
        { text: 'Transverse process of C1', why: 'OC superior origin.' },
        { text: 'Occipital bone', why: 'Insertion.' },
        { text: 'Dens', why: 'No.' },
      ],
      answer: 1,
      explanation: 'RCP minor: **C1 posterior tubercle** → medial inferior nuchal line.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'The dens of C2 forms which type of joint with the anterior arch of C1?',
      choices: [
        { text: 'Hinge', why: 'No.' },
        { text: 'Pivot (synovial)', why: 'Correct.' },
        { text: 'Symphysis', why: 'No disc here.' },
        { text: 'Saddle', why: 'No.' },
        { text: 'Syndesmosis', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Median atlanto-axial joint = synovial **pivot** (rotation).',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The first intervertebral disc is located between:',
      choices: [
        { text: 'Occiput and C1', why: 'No disc.' },
        { text: 'C1 and C2', why: 'No disc.' },
        { text: 'C2 and C3', why: 'Correct.' },
        { text: 'C7 and T1', why: 'No.' },
        { text: 'L5 and S1', why: 'Last.' },
      ],
      answer: 2,
      explanation: 'C2–C3: facet joints + **first IVD** (symphysis).',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'The main actions of the suboccipital muscles are:',
      choices: [
        { text: 'Flexion of the neck', why: 'They are posterior.' },
        { text: 'Postural: extend the head on the atlas and rotate it on the axis', why: 'Correct.' },
        { text: 'Elevation of the scapula', why: 'Levator/trapezius.' },
        { text: 'Lateral flexion of the lumbar spine', why: 'No.' },
        { text: 'Swallowing', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Mainly **postural**; extension at C0–C1, rotation at C1–C2.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which structure lies in a groove on the superior surface of the posterior arch of the atlas?',
      choices: [
        { text: 'Greater occipital nerve', why: 'Emerges below OCI.' },
        { text: 'Vertebral artery', why: 'Correct.' },
        { text: 'Occipital artery', why: 'Superficial.' },
        { text: 'Internal jugular vein', why: 'Anterior.' },
        { text: 'Spinal accessory nerve', why: 'No.' },
      ],
      answer: 1,
      explanation: 'The **vertebral artery** curves over the posterior arch of C1 before entering the foramen magnum.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 34-year-old office worker has shooting pain from the base of the skull over the back of the scalp toward the vertex. Pressing about 2 cm lateral to the external occipital protuberance reproduces it. Which nerve is involved and what is its origin?',
      choices: [
        { text: 'Lesser occipital; ventral rami C2–C3', why: 'Behind the ear.' },
        { text: 'Greater occipital; dorsal ramus C2', why: 'Correct.' },
        { text: 'Suboccipital; dorsal ramus C1', why: 'No skin.' },
        { text: 'Great auricular; C2–C3', why: 'Ear and parotid.' },
        { text: 'Supraorbital; CN V1', why: 'Forehead.' },
      ],
      answer: 1,
      explanation: 'Occipital neuralgia: **greater occipital nerve (C2 dorsal ramus)**, occiput and posterior scalp.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'During a posterior approach to the craniocervical junction, the surgeon dissects in the suboccipital triangle on top of the posterior arch of C1. Which structure is at greatest risk of serious bleeding?',
      choices: [
        { text: 'Occipital artery', why: 'More superficial.' },
        { text: 'Vertebral artery', why: 'Correct.' },
        { text: 'Internal carotid artery', why: 'Anterior.' },
        { text: 'Deep cervical vein only', why: 'Minor.' },
        { text: 'Ascending pharyngeal artery', why: 'Anterior.' },
      ],
      answer: 1,
      explanation: 'The **vertebral artery** lies in its groove on the posterior arch of C1 within the triangle.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'After an injury to the C1 dorsal ramus, a patient has weakness of fine postural head movements. What sensory loss is expected?',
      choices: [
        { text: 'Occipital scalp', why: 'C2.' },
        { text: 'Behind the ear', why: 'C2–C3 ventral rami.' },
        { text: 'None: the suboccipital nerve has no cutaneous distribution', why: 'Correct.' },
        { text: 'Angle of the jaw', why: 'Great auricular.' },
        { text: 'Over the shoulder', why: 'Supraclaviculars.' },
      ],
      answer: 2,
      explanation: 'The suboccipital nerve is **purely motor** to the suboccipital muscles.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 45-year-old with tension headaches has hypertonic, tender tissue just below the occiput. With the patient supine, the physician places the finger pads under the occiput and lets the weight of the head rest on them until the tissue softens. Which muscle group is primarily treated?',
      choices: [
        { text: 'Scalenes', why: 'Lateral neck.' },
        { text: 'Suboccipital muscles', why: 'Correct.' },
        { text: 'Levator scapulae', why: 'Scapula.' },
        { text: 'Longus colli', why: 'Anterior.' },
        { text: 'Trapezius only', why: 'Superficial; not this technique\'s target.' },
      ],
      answer: 1,
      explanation: '**Suboccipital release** (inhibitory pressure) relaxes the suboccipitals; it can also relieve greater occipital nerve irritation.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'To isolate motion testing of the atlanto-axial joint, a DO fully flexes the patient\'s cervical spine and then rotates the head. Why flex first?',
      choices: [
        { text: 'Flexion locks the OA joint so only rotation remains at C0–C1', why: 'No.' },
        { text: 'Full flexion locks C2–C7, so rotation that remains occurs mainly at C1–C2', why: 'Correct.' },
        { text: 'Flexion opens the transverse foramina', why: 'No.' },
        { text: 'Flexion relaxes the alar ligaments to allow more rotation', why: 'No.' },
        { text: 'It prevents vertebral artery compression', why: 'Not the reason.' },
      ],
      answer: 1,
      explanation: 'AA = "no" joint (about half of cervical rotation). Flexion **locks the typical cervicals**, leaving rotation at C1–C2.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 12-year-old with Down syndrome is referred for OMT for neck stiffness. What must be considered before any high-velocity treatment of the upper cervical spine?',
      choices: [
        { text: 'Cervical rib', why: 'Thoracic outlet.' },
        { text: 'Atlantoaxial instability from transverse ligament laxity', why: 'Correct.' },
        { text: 'Spina bifida occulta', why: 'Lumbosacral.' },
        { text: 'Os odontoideum is always present', why: 'Not always.' },
        { text: 'Torticollis', why: 'Not the main risk.' },
      ],
      answer: 1,
      explanation: 'Down syndrome (and RA) → **atlantoaxial instability**; HVLA at C1–C2 is contraindicated until excluded.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'After a lymph node biopsy behind the sternocleidomastoid, a patient has numbness of the scalp just behind the ear. Which nerve and spinal origin?',
      choices: [
        { text: 'Greater occipital; dorsal ramus C2', why: 'Occiput, medial.' },
        { text: 'Lesser occipital; ventral rami C2–C3', why: 'Correct.' },
        { text: 'Suboccipital; dorsal ramus C1', why: 'Motor only.' },
        { text: 'Third occipital; dorsal ramus C3', why: 'Lower occiput.' },
        { text: 'Auriculotemporal; V3', why: 'In front of the ear.' },
      ],
      answer: 1,
      explanation: 'Lesser occipital (**C2–C3 ventral rami**): skin of the superoposterior neck and scalp **behind the ear**.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A physician performing a greater occipital nerve block wants the point where the nerve emerges in the suboccipital region. Below which muscle does the nerve first appear?',
      choices: [
        { text: 'Rectus capitis posterior minor', why: 'Medial.' },
        { text: 'Obliquus capitis inferior', why: 'Correct.' },
        { text: 'Obliquus capitis superior', why: 'Lateral boundary.' },
        { text: 'Splenius cervicis', why: 'No.' },
        { text: 'Levator scapulae', why: 'No.' },
      ],
      answer: 1,
      explanation: 'The greater occipital nerve **emerges inferior to obliquus capitis inferior**, then ascends through semispinalis capitis.',
      omm: false,
    },
  ],
}
