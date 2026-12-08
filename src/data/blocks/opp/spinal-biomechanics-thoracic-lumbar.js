// Source: OPP/F26 Intro to Spinal Biomechanics - Thoracic and Lumbar Regions EBW.pptx — Ethan Worthington, DO (50 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const fryetteSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fryette type I group curve versus type II single segment">
<style>
.fy-t{fill:var(--ink);font-size:14px;font-weight:700}
.fy-s{fill:var(--muted);font-size:11px}
.fy-v{fill:var(--ink);font-size:11px;font-weight:700}
</style>
<text class="fy-t" x="170" y="26" text-anchor="middle" fill="var(--c1)">TYPE I (neutral) — group</text>
<path d="M170 50 Q 222 150 170 250" stroke="var(--line)" stroke-width="1.5" fill="none" stroke-dasharray="5 4"/>
<g fill="var(--fill2)" stroke="var(--c1)" stroke-width="1.5">
<rect x="150" y="52" width="44" height="22" rx="4" transform="rotate(-8 172 63)"/>
<rect x="164" y="94" width="44" height="22" rx="4" transform="rotate(-14 186 105)"/>
<rect x="172" y="139" width="44" height="22" rx="4"/>
<rect x="164" y="184" width="44" height="22" rx="4" transform="rotate(14 186 195)"/>
<rect x="150" y="226" width="44" height="22" rx="4" transform="rotate(8 172 237)"/>
</g>
<text class="fy-v" x="194" y="154" text-anchor="middle">apex</text>
<text class="fy-s" x="60" y="150">concave</text>
<text class="fy-s" x="60" y="164">(left)</text>
<text class="fy-s" x="250" y="150">convex</text>
<text class="fy-s" x="250" y="164">(right)</text>
<text class="fy-s" x="170" y="276" text-anchor="middle">Sidebent LEFT (toward concavity)</text>
<text class="fy-s" x="170" y="292" text-anchor="middle">Rotated RIGHT (toward convexity)</text>
<text class="fy-v" x="170" y="312" text-anchor="middle">e.g. T1–T5 N SL RR · long restrictors · chronic</text>
<line x1="340" y1="20" x2="340" y2="320" stroke="var(--line)" stroke-width="1"/>
<text class="fy-t" x="510" y="26" text-anchor="middle" fill="var(--c3)">TYPE II (non-neutral) — single</text>
<g fill="var(--fill1)" stroke="var(--line)" stroke-width="1.5">
<rect x="488" y="70" width="44" height="22" rx="4"/>
<rect x="488" y="196" width="44" height="22" rx="4"/>
</g>
<rect x="484" y="124" width="52" height="24" rx="4" fill="var(--fill4)" stroke="var(--c3)" stroke-width="2" transform="rotate(-16 510 136)"/>
<text class="fy-v" x="510" y="140" text-anchor="middle">L3</text>
<text class="fy-s" x="545" y="85">segment above</text>
<text class="fy-s" x="545" y="205">L4 (reference</text>
<text class="fy-s" x="545" y="219">segment below)</text>
<text class="fy-s" x="410" y="136">flexed or</text>
<text class="fy-s" x="410" y="150">extended</text>
<text class="fy-s" x="510" y="286" text-anchor="middle">Sidebent RIGHT and rotated RIGHT</text>
<text class="fy-s" x="510" y="300" text-anchor="middle">(same side; rotation toward concavity)</text>
<text class="fy-v" x="510" y="318" text-anchor="middle">e.g. L3 E RR SR · short restrictors · acute</text>
</svg>`

const rule3Svg = `
<svg viewBox="0 0 680 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Thoracic rule of threes">
<style>
.r3-t{fill:var(--ink);font-size:13px;font-weight:700}
.r3-s{fill:var(--muted);font-size:11px}
</style>
<g stroke="var(--line)" stroke-width="1.2">
<line x1="40" y1="70" x2="640" y2="70" stroke-dasharray="4 4"/>
<line x1="40" y1="150" x2="640" y2="150" stroke-dasharray="4 4"/>
</g>
<text class="r3-s" x="40" y="62">TPs of the SAME vertebra</text>
<text class="r3-s" x="40" y="166">TPs of the vertebra BELOW</text>
<g>
<rect x="88" y="62" width="34" height="16" rx="4" fill="var(--fill2)" stroke="var(--line)"/>
<circle cx="105" cy="70" r="7" fill="var(--c1)"/>
<text class="r3-t" x="105" y="200" text-anchor="middle">T1–T3</text>
<text class="r3-s" x="105" y="216" text-anchor="middle">(+T12)</text>
<text class="r3-s" x="105" y="232" text-anchor="middle">same level</text>
</g>
<g>
<rect x="238" y="62" width="34" height="16" rx="4" fill="var(--fill2)" stroke="var(--line)"/>
<line x1="255" y1="78" x2="255" y2="110" stroke="var(--c3)" stroke-width="3"/>
<circle cx="255" cy="110" r="7" fill="var(--c3)"/>
<text class="r3-t" x="255" y="200" text-anchor="middle">T4–T6</text>
<text class="r3-s" x="255" y="216" text-anchor="middle">(+T11)</text>
<text class="r3-s" x="255" y="232" text-anchor="middle">½ level down</text>
</g>
<g>
<rect x="388" y="62" width="34" height="16" rx="4" fill="var(--fill2)" stroke="var(--line)"/>
<line x1="405" y1="78" x2="405" y2="150" stroke="var(--c6)" stroke-width="3"/>
<circle cx="405" cy="150" r="7" fill="var(--c6)"/>
<text class="r3-t" x="405" y="200" text-anchor="middle">T7–T9</text>
<text class="r3-s" x="405" y="216" text-anchor="middle">(+T10)</text>
<text class="r3-s" x="405" y="232" text-anchor="middle">1 full level down</text>
</g>
<g>
<rect x="538" y="62" width="34" height="16" rx="4" fill="var(--fill2)" stroke="var(--line)"/>
<line x1="555" y1="78" x2="555" y2="110" stroke="var(--c5)" stroke-width="3" stroke-dasharray="3 3"/>
<circle cx="555" cy="110" r="7" fill="var(--c5)"/>
<text class="r3-t" x="555" y="200" text-anchor="middle">T10–T12</text>
<text class="r3-s" x="555" y="216" text-anchor="middle">regress quickly:</text>
<text class="r3-s" x="555" y="232" text-anchor="middle">T10 full → T11 ½ → T12 same</text>
</g>
<text class="r3-s" x="340" y="28" text-anchor="middle">Dot = tip of the spinous process. Box = the vertebra's own transverse processes.</text>
</svg>`

export default {
  summary: [
    '**Superior facet orientation (BUM-BUL-BUM):** cervical **B**ackward-**U**pward-**M**edial (coronal); thoracic **B**ackward-**U**pward-**L**ateral (coronal) → rotation and sidebending are easy; lumbar **B**ackward-(slightly **U**pward)-**M**edial (**sagittal**) → flexion/extension easy, **rotation very limited** (5–15° each side).',
    '**Cardinal motions:** flexion/extension = **transverse axis, sagittal plane**; rotation = **vertical (longitudinal) axis, transverse plane**; sidebending = **AP axis, coronal plane**. Motion is always that of the **superior vertebra relative to the one below**, referenced to the **superior anterior** body. In **right rotation** the **right TP is posterior**.',
    '**Fryette I (neutral):** group curve (≥3), **sidebending and rotation opposite**, rotation **toward the convexity**; long restrictors; chronic, discomfort. **Fryette II (non-neutral):** single segment in **flexion or extension**, **sidebending and rotation same side**, rotation **toward the concavity**; short restrictors; acute pain. Groups of type I often **compensate for a type II at the apex or an end**. **Fryette III (Nelson):** motion in one plane **reduces** motion in the others; no type III dysfunction.',
    'Name dysfunction by its **position of ease** (positional language, **-ed/-ent**: flexed, rotated, sidebent). Restriction language uses **-ing/-ion** and the word "restricted." **T3 FRSR = T3 restricted in extension, left sidebending and left rotation**: same segment, two viewpoints.',
    '**Rule of 3s:** **T1–3** spinous tip at its **own** TPs; **T4–6** **halfway** to the TPs below; **T7–9** at the TPs **one level below**; **T10** like T9, **T11** like T4–6, **T12** like T1–3. **Motion testing:** P→A pressure on the **left** TP rotates the vertebra **right**. Resistance on the right TPs of T5–9 in neutral → **T5–9 N RR SL**.',
  ],

  sections: [
    {
      id: 'anatomy',
      title: 'Vertebral anatomy and facet orientation',
      nodes: [
        {
          type: 'list',
          items: [
            'Vertebrae: **7 cervical, 12 thoracic, 5 lumbar, 5 sacral (fused), 3–4 coccygeal (fused)**.',
            '**Vertebral unit:** two adjacent vertebrae with their disc and arthrodial, ligamentous, muscular, vascular, neural and lymphatic elements. "Motion of T3" means **T3 relative to T4**.',
            'Functions: transfer weight and bending of the head and trunk to the pelvis; allow motion between head, trunk and pelvis; **protect the spinal cord**.',
          ],
        },
        {
          type: 'table',
          title: 'Superior facet orientation: BUM - BUL - BUM',
          head: ['Region', 'Superior facet faces', 'Plane', 'Spinous process'],
          rows: [
            ['Typical **cervical**', '**B**ackward, **U**pward, **M**edial (BUM)', 'Coronal', 'Bifid (C2–C6) (beyond lecture)'],
            ['Typical **thoracic**', '**B**ackward, **U**pward, **L**ateral (BUL); slightly convex', 'Coronal', '**"Pointy"**, long, sloping down'],
            ['Typical **lumbar**', '**B**ackward, slightly **U**pward, **M**edial (BUM); some sources say only **BM**', '**Sagittal**', '**"Spade-like"**, broad, horizontal'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why facet orientation decides motion',
          items: [
            'Facets glide along their own plane. **Thoracic** facets lie in the **coronal** plane, which permits **rotation and sidebending**; the **ribs** are what limit thoracic motion (beyond lecture).',
            '**Lumbar** facets lie close to the **sagittal** plane, so the inferior facet of the vertebra above is "boxed in" by the superior facets below: **flexion/extension is free**, while **rotation is blocked** (lumbar rotation only **5–15°** each side).',
          ],
        },
        { type: 'slide', n: 7, caption: 'BUM-BUL-BUM: superior facet orientation by region.', identify: ['Cervical BUM', 'Thoracic BUL', 'Lumbar BUM (or BM) in the sagittal plane'] },
        { type: 'slide', n: 9, caption: 'Typical thoracic vertebra (T7).', identify: ['Superior facets facing backward, upward, lateral', '"Pointy" spinous process'] },
        { type: 'slide', n: 10, caption: 'Typical lumbar vertebra (L4).', identify: ['Superior facets facing backward and medial', '"Spade-like" spinous process'] },
      ],
    },

    {
      id: 'motion',
      title: 'Cardinal motions, planes and range of motion',
      nodes: [
        {
          type: 'table',
          head: ['Motion', 'Axis', 'Plane', 'Spinous processes', 'Transverse processes'],
          rows: [
            ['**Flexion**', '**Transverse**', '**Sagittal**', '**Separate** from the one below', '**Separate** from the one below'],
            ['**Extension**', 'Transverse', 'Sagittal', '**Approximate** the one below', '**Approximate** the one below'],
            ['**Rotation**', '**Vertical (longitudinal)**', '**Transverse (horizontal/axial)**', 'Move slightly to the side **opposite** the rotation', 'TP on the side of rotation goes **posterior**; opposite TP goes **anterior**'],
            ['**Sidebending**', '**AP (medial)**', '**Coronal (frontal)**', 'Move slightly to the opposite side', 'On the **concave** (sidebent) side the TPs **approximate**; on the **convex** side they **separate**'],
          ],
          caption: 'Translational motions also occur: anterior/posterior, lateral, compression/distraction.',
        },
        { type: 'slide', n: 13, caption: 'Cardinal axes and planes of spinal motion.', identify: ['Transverse axis / sagittal plane: flexion-extension', 'Vertical axis / transverse plane: rotation', 'AP axis / coronal plane: sidebending'] },
        { type: 'slide', n: 24, caption: 'Vertebra rotated left: the left transverse process moves posterior.', identify: ['Posterior TP on the side of rotation'] },
        { type: 'slide', n: 29, caption: 'Vertebra sidebent right: transverse processes approximate on the right (concave) side.', identify: ['Approximation on the concave side', 'Separation on the convex side'] },
        {
          type: 'table',
          title: 'Normal regional ranges of motion (degrees, FOM4)',
          head: ['Region', 'Flexion', 'Extension', 'Rotation (one side)', 'Sidebending (one side)'],
          rows: [
            ['Cervical', '45–90', '45–90', '70–90', '30–45'],
            ['Thoracic', 'Flex + ext combined 40–110', '—', '60–90', '35–95'],
            ['Lumbar', '70–90', '30–45', '**5–15**', '15–65'],
          ],
        },
        {
          type: 'list',
          title: 'What limits ROM',
          items: ['Thickness, elasticity and compressibility of the **discs**', '**Shape and orientation of the facet (zygapophyseal) joints**', 'Tension of the facet joint capsules', 'Resistance of back muscles and ligaments'],
        },
      ],
    },

    {
      id: 'fryette',
      title: 'Fryette\'s principles',
      nodes: [
        {
          type: 'p',
          text: 'Principles I and II were described by **Harrison Fryette, DO**; Principle III by **C.R. Nelson, DO**. **Principles I and II apply to thoracic and lumbar motion only.**',
        },
        { type: 'svg', title: 'Type I vs type II', svg: fryetteSvg },
        {
          type: 'table',
          head: ['', '**Type I (neutral mechanics)**', '**Type II (non-neutral mechanics)**'],
          rows: [
            ['Position', '**Neutral** (no significant flexion or extension)', '**Flexed or extended**'],
            ['Segments', '**Group** (typically **≥3**), though an isolated level is possible', '**Single** segment'],
            ['Coupling', 'Sidebending and rotation **opposite**', 'Sidebending and rotation **same side**'],
            ['Rotation goes toward', '**Convexity**', '**Concavity**'],
            ['Sequence', '**Sidebending first**, then rotation ("SB X, then rot Y")', '**Rotation first**, then sidebending ("rot X, then SB X")'],
            ['Muscles', '**Long restrictors**', '**Short restrictors**'],
            ['Clinical', '**Chronic**; discomfort rather than pain; often **compensatory**', '**Acute pain**'],
            ['Example', '**L1–4 N SL RR** (or T1–5 N RR SL)', '**L3 E RR SR**; T6 F RR SR'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'How type I and type II relate',
          text:
            'Groups of **type I** dysfunction usually **compensate for a single type II** dysfunction, which typically sits at the **apex** of the group or at **either end** of it. Treat the type II (the "key lesion") and the compensatory curve often relaxes.',
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Principle III ("Nelson\'s rule")',
          text:
            'Initiating motion of a segment in any plane **modifies (generally reduces)** its motion in the other planes. Example: a flexed segment rotates less. **There is no type III somatic dysfunction.**',
        },
        { type: 'slide', n: 35, caption: 'Type I group: sidebent left, rotated right.', identify: ['Group sidebent to the left', 'Rotation to the right (convexity)'] },
        { type: 'slide', n: 37, caption: 'Type I mechanics viewed posterior to anterior.', identify: ['Spinous processes deviate toward the concavity', 'Bodies rotate into the convexity'] },
        { type: 'slide', n: 40, caption: 'Type II: a flexed segment sidebends and rotates to the same side.', identify: ['Neutral vs flexed spine', 'Same-side sidebending and rotation'] },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            '**Cervical spine exception:** C2–C7 always couple sidebending and rotation to the **same side** (type II-like) regardless of flexion/extension. **OA** couples **opposite**. **AA** mostly rotates. Fryette I/II are for T and L only.',
            'Type II diagnosis trick: the segment\'s rotation asymmetry gets **worse** in the direction of its restriction and **better** in its position of ease. **Flexed** dysfunction: asymmetry improves in flexion and worsens in extension. **Extended**: improves in extension, worsens in flexion. **Neutral**: about the same in both.',
          ],
        },
      ],
    },

    {
      id: 'nomenclature',
      title: 'Nomenclature and documentation',
      nodes: [
        {
          type: 'list',
          items: [
            'Somatic dysfunction is named for the segment\'s **ease of motion** (freedom of movement, position of ease, the way it "likes to go"), which is the **opposite of its restriction**.',
            'Restriction language is used **only when you say "restricted."**',
            'Segmental motion describes the **superior** vertebra of the unit relative to the one **below**. The reference point is the **superior anterior aspect of the vertebral body**.',
          ],
        },
        { type: 'slide', n: 16, caption: 'Reference point for vertebral motion: the superior anterior aspect of the body.', identify: ['Superior anterior body'] },
        {
          type: 'table',
          title: 'Two ways to describe the same segment',
          head: ['Language', 'Word endings', 'Example (same segment)'],
          rows: [
            ['**Positional (position of ease)** — the default', '**-ed / -ent**: flexed, extended, rotated, sidebent', 'T3 **flexed, sidebent right, rotated right** (T3 FSRRR, T3 FRSR)'],
            ['**Motion restriction**', '**-ing / -ion**: flexion, extension, rotation, sidebending', 'T3 **restricted in extension, left sidebending and left rotation**'],
          ],
        },
        {
          type: 'table',
          title: 'Documentation abbreviations',
          head: ['Letter', 'Meaning'],
          rows: [['N', 'Neutral'], ['F', 'Flexed'], ['E', 'Extended'], ['R', 'Rotated **or** Right (by position)'], ['L', 'Left'], ['S', 'Sidebent']],
          caption: 'Type I: **L5 NRLSR** = L5 RLSR = L5 neutral, rotated left, sidebent right. T1–7 NRRSL = T1–7 RRSL. Type II: **L5 FRRSR** = L5 FRSR. Neutral groups may be written sidebending first (**T4 NSLRR**) because sidebending happens first in neutral mechanics. T4 NSLRR = T4 NRRSL = T4 SLRR = T4 RRSL.',
        },
      ],
    },

    {
      id: 'rule3',
      title: 'Rule of 3s and motion testing',
      nodes: [
        { type: 'svg', title: 'Thoracic rule of 3s', svg: rule3Svg },
        {
          type: 'table',
          head: ['Vertebrae', 'Tip of spinous process lies…', 'To find the TPs from the spinous tip'],
          rows: [
            ['**T1, T2, T3** (and **T12**)', 'In the **same plane** as its own TPs', 'Go **straight lateral**'],
            ['**T4, T5, T6** (and **T11**)', '**Halfway** between its own TPs and those of the vertebra below', 'Go **half a level up**'],
            ['**T7, T8, T9** (and **T10**)', 'Level with the TPs of the **vertebra below**', 'Go **one full level up**'],
            ['**T10, T11, T12**', 'Start like T9 and regress rapidly until T12 is like T1', '—'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Motion testing rotation (layer-by-layer to the TPs)',
          items: [
            'Posterior-to-anterior pressure on the **left TP** pushes the left side forward → tries to rotate the vertebra **RIGHT**.',
            'P→A pressure on the **right TP** → tries to rotate it **LEFT**.',
            'The side that **yields** shows the **ease**; the side that **resists** shows the **restriction**. Name the dysfunction by the ease.',
            'Lecture example (T3, type I group SL RR; same for T6 type II): the **left** TP springs easily (right rotation is free), the **right** TP resists (left rotation is restricted) → **rotated right**.',
            { text: 'Shortcut: the TP that is **posterior/prominent** and **resists springing** is on the side of rotation.', beyondLecture: true },
          ],
        },
        { type: 'slide', n: 41, caption: 'Motion testing T6 rotation with P→A pressure on each transverse process.', identify: ['Ease with pressure on the left TP', 'Restriction with pressure on the right TP'] },
      ],
    },

    {
      id: 'opp',
      title: 'Putting it together for COMLEX',
      beyondLecture: true,
      nodes: [
        {
          type: 'list',
          ordered: true,
          title: 'Diagnosing a thoracic or lumbar segment',
          items: [
            'Find the segment (Rule of 3s, landmarks).',
            'Find which TP is **posterior** (or which resists P→A pressure) → **rotation** side.',
            'Recheck that asymmetry in **flexion and extension**: if it **improves in flexion** → **F**; **improves in extension** → **E**; **unchanged** → **N**.',
            'Apply Fryette: **N → sidebending opposite** rotation (type I, usually a group). **F or E → sidebending same side** (type II, single segment).',
            'Write it positionally: e.g., **T8 F RL SL**, **L1–L4 N SR RL**.',
          ],
        },
        {
          type: 'callout',
          variant: 'omm',
          text:
            'Treatment setup is the mirror image of the diagnosis. **Direct** techniques (MET, HVLA) take the segment **into its barriers** (for T8 FRLSL → extend, rotate right, sidebend right). **Indirect** techniques (counterstrain, FPR, BLT) take it **into its ease** (flex, rotate left, sidebend left).',
        },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'Which way do the superior facets of a typical thoracic vertebra face?',
      choices: [
        { text: 'Backward, upward, medial', why: 'Cervical (BUM).' },
        { text: 'Backward, upward, lateral', why: 'Correct. BUL.' },
        { text: 'Backward and medial in the sagittal plane', why: 'Lumbar.' },
        { text: 'Forward and lateral', why: 'No.' },
        { text: 'Directly superior', why: 'No.' },
      ],
      answer: 1,
      explanation: '**BUM-BUL-BUM**: cervical BUM, thoracic **BUL**, lumbar BUM (or BM).',
      omm: true,
    },
    {
      id: 'f2',
      stem: 'Lumbar facets lie close to which plane, and which motion does this most restrict?',
      choices: [
        { text: 'Coronal; flexion', why: 'Lumbar facets are sagittal; flexion is free.' },
        { text: 'Sagittal; rotation', why: 'Correct.' },
        { text: 'Transverse; sidebending', why: 'No.' },
        { text: 'Sagittal; extension', why: 'Extension is allowed (30–45°).' },
        { text: 'Coronal; rotation', why: 'Coronal is thoracic.' },
      ],
      answer: 1,
      explanation: 'Sagittal lumbar facets block rotation: **5–15°** each side.',
      omm: true,
    },
    {
      id: 'f3',
      stem: 'Rotation of the spine occurs around which axis and in which plane?',
      choices: [
        { text: 'Transverse axis; sagittal plane', why: 'Flexion/extension.' },
        { text: 'AP axis; coronal plane', why: 'Sidebending.' },
        { text: 'Vertical axis; transverse plane', why: 'Correct.' },
        { text: 'Vertical axis; coronal plane', why: 'Plane is wrong.' },
        { text: 'AP axis; transverse plane', why: 'No.' },
      ],
      answer: 2,
      explanation: 'Rotation: **vertical (longitudinal) axis, transverse (horizontal) plane**.',
      omm: true,
    },
    {
      id: 'f4',
      stem: 'When T6 is rotated right, which transverse process is posterior?',
      choices: [
        { text: 'Left', why: 'Goes anterior.' },
        { text: 'Right', why: 'Correct.' },
        { text: 'Both', why: 'No.' },
        { text: 'Neither; they move superiorly', why: 'No.' },
        { text: 'Depends on flexion', why: 'Rotation side defines it.' },
      ],
      answer: 1,
      explanation: 'The TP on the **side of rotation** is **posterior**.',
      omm: true,
    },
    {
      id: 'f5',
      stem: 'According to Fryette\'s first principle, in neutral, sidebending and rotation of a group of thoracic or lumbar vertebrae:',
      choices: [
        { text: 'Occur to the same side, rotation toward the concavity', why: 'Type II.' },
        { text: 'Occur to opposite sides, rotation toward the convexity', why: 'Correct.' },
        { text: 'Do not couple', why: 'They couple.' },
        { text: 'Occur only in the cervical spine', why: 'Fryette I/II apply to T and L only.' },
        { text: 'Always involve a single segment', why: 'Type I is usually a group.' },
      ],
      answer: 1,
      explanation: 'Type I: neutral, group, **opposite sides**, rotation **toward the convexity**.',
      omm: true,
    },
    {
      id: 'f6',
      stem: 'Which feature describes type II somatic dysfunction?',
      choices: [
        { text: 'Group curve of 3 or more segments', why: 'Type I.' },
        { text: 'Long restrictor muscles', why: 'Type I.' },
        { text: 'Single segment, flexed or extended, sidebending and rotation to the same side', why: 'Correct.' },
        { text: 'Chronic discomfort without pain', why: 'Type I.' },
        { text: 'Rotation toward the convexity', why: 'Type I.' },
      ],
      answer: 2,
      explanation: 'Type II: **single**, **F or E**, **same side**, **short restrictors**, **acute pain**.',
      omm: true,
    },
    {
      id: 'f7',
      stem: 'Who described Fryette\'s third principle, and what does it state?',
      choices: [
        { text: 'A.T. Still; structure governs function', why: 'A tenet, not Principle III.' },
        { text: 'C.R. Nelson; initiating motion in one plane modifies (usually reduces) motion in the others', why: 'Correct.' },
        { text: 'Harrison Fryette; sidebending and rotation opposite in neutral', why: 'Principle I.' },
        { text: 'C.R. Nelson; there is a type III dysfunction', why: 'There is no type III dysfunction.' },
        { text: 'Lawrence Jones; tender points', why: 'Counterstrain.' },
      ],
      answer: 1,
      explanation: '**Nelson\'s rule**; no corresponding type III somatic dysfunction.',
      omm: true,
    },
    {
      id: 'f8',
      stem: 'Which notation is the same dysfunction as "T4 NSLRR"?',
      choices: [
        { text: 'T4 NRLSR', why: 'Opposite rotation and sidebending.' },
        { text: 'T4 RRSL', why: 'Correct.' },
        { text: 'T4 FRRSR', why: 'Type II.' },
        { text: 'T4 ERLSL', why: 'Type II, opposite side.' },
        { text: 'T4 NSRRR', why: 'Same-side coupling is impossible in neutral.' },
      ],
      answer: 1,
      explanation: 'T4 NSLRR = NRRSL = SLRR = **RRSL**.',
      omm: true,
    },
    {
      id: 'f9',
      stem: 'By the rule of 3s, the tip of the T8 spinous process lies level with the transverse processes of which vertebra?',
      choices: [
        { text: 'T7', why: 'No.' },
        { text: 'T8', why: 'That is T1–T3 (and T12).' },
        { text: 'Halfway between T8 and T9', why: 'That is T4–T6 (and T11).' },
        { text: 'T9', why: 'Correct.' },
        { text: 'T10', why: 'Too far.' },
      ],
      answer: 3,
      explanation: '**T7–T9** (and T10): spinous tip at the TPs of the **vertebra below**.',
      omm: true,
    },
    {
      id: 'f10',
      stem: 'Which statement uses motion-restriction language correctly?',
      choices: [
        { text: 'L2 extended, rotated left, sidebent left', why: 'Positional language.' },
        { text: 'L2 restricted in flexion, right rotation and right sidebending', why: 'Correct.' },
        { text: 'L2 ERLSL', why: 'Positional abbreviation.' },
        { text: 'L2 extension, rotated left', why: 'Mixes the two.' },
        { text: 'L2 neutral', why: 'Positional and incomplete.' },
      ],
      answer: 1,
      explanation: 'Restriction language uses **-ing/-ion** words and "restricted." This is the same segment as L2 ERLSL.',
      omm: true,
    },
    {
      id: 'f11',
      stem: 'During flexion, the spinous and transverse processes of the moving vertebra do what relative to the vertebra below?',
      choices: [
        { text: 'Approximate', why: 'Extension.' },
        { text: 'Separate', why: 'Correct.' },
        { text: 'Rotate posteriorly', why: 'Rotation.' },
        { text: 'Approximate on one side only', why: 'Sidebending.' },
        { text: 'Don\'t move', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Flexion = **separation**; extension = **approximation**.',
      omm: true,
    },
    {
      id: 'f12',
      stem: 'What is the reference point for describing the motion of a vertebra?',
      choices: [
        { text: 'Tip of the spinous process', why: 'No.' },
        { text: 'Superior anterior aspect of the vertebral body', why: 'Correct.' },
        { text: 'Inferior facet', why: 'No.' },
        { text: 'Transverse process on the side of rotation', why: 'No.' },
        { text: 'The vertebra above', why: 'Motion is relative to the vertebra below.' },
      ],
      answer: 1,
      explanation: 'Reference point: **superior anterior** body; motion is of the superior vertebra **relative to the one below**.',
      omm: true,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 44-year-old office worker has chronic mid-back discomfort. With the patient seated in neutral, there is resistance to P→A pressure over the right transverse processes of T5–T9, and the findings do not change with flexion or extension. What is the most likely diagnosis?',
      choices: [
        { text: 'T5–9 N RL SL', why: 'Same-side coupling in neutral is impossible, and rotation is the wrong side.' },
        { text: 'T5–9 N RR SR', why: 'Same-side coupling in neutral is impossible.' },
        { text: 'T5–9 N RL SR', why: 'Rotation is the wrong side.' },
        { text: 'T5–9 N RR SL', why: 'Correct.' },
        { text: 'T7 F RR SR', why: 'A group in neutral, not one flexed segment.' },
      ],
      answer: 3,
      explanation: 'Lecture practice question. Pressure on the **right** TP tries to rotate the group **left**; resistance → **restricted left rotation** → **rotated right**. Neutral group → **sidebent left**: **T5–9 NRRSL**.',
      omm: true,
    },
    {
      id: 'c2',
      stem:
        'A 29-year-old woman has acute, sharp low back pain after lifting a box while bent forward. At L3 the right transverse process is posterior. The asymmetry worsens in flexion and resolves in extension. Vitals are normal; neuro exam is normal. What is the diagnosis?',
      choices: [
        { text: 'L3 F RR SR', why: 'The segment prefers extension, not flexion.' },
        { text: 'L3 E RR SR', why: 'Correct.' },
        { text: 'L3 N RR SL', why: 'Asymmetry changes with flexion/extension, so it isn\'t neutral.' },
        { text: 'L3 E RL SL', why: 'Rotation is to the right (right TP posterior).' },
        { text: 'L1–L5 N RR SL', why: 'Single segment, acute.' },
      ],
      answer: 1,
      explanation: 'Asymmetry **resolves in extension** = position of ease is **extension**. Type II → sidebending same side: **L3 ERRSR**, the lecture\'s own type II example.',
      omm: true,
    },
    {
      id: 'c3',
      stem:
        'A 35-year-old woman has a long-standing left convex lumbar curve: L1–L4 are sidebent right and rotated left, with no change in flexion or extension. At L5 there is a single segment that becomes more symmetric with flexion. Which is most likely the primary (key) lesion?',
      choices: [
        { text: 'The L1–L4 group', why: 'Type I groups are usually compensatory.' },
        { text: 'The single L5 type II dysfunction at the end of the group', why: 'Correct.' },
        { text: 'Neither; they are unrelated', why: 'The lecture links them.' },
        { text: 'The sacrum only', why: 'Not described.' },
        { text: 'A type III dysfunction', why: 'There is no type III dysfunction.' },
      ],
      answer: 1,
      explanation: 'Lecture: groups of **type I** usually **compensate for a single type II** at the **apex or either end**. Treat the type II first.',
      omm: true,
    },
    {
      id: 'c4',
      stem:
        'A student palpates the tip of the T5 spinous process. Where should she move her fingers to find the T5 transverse processes?',
      choices: [
        { text: 'Straight lateral at the same level', why: 'T1–3 (and T12).' },
        { text: 'About half a segment superior, then lateral', why: 'Correct.' },
        { text: 'One full segment superior, then lateral', why: 'T7–9 (and T10).' },
        { text: 'One segment inferior', why: 'Wrong direction.' },
        { text: 'Two segments superior', why: 'Too far.' },
      ],
      answer: 1,
      explanation: '**T4–T6 (and T11)**: spinous tip lies **halfway** between its own TPs and those below, so go **half a level up** to find its TPs.',
      omm: true,
    },
    {
      id: 'c5',
      stem:
        'A 50-year-old man has right-sided thoracic pain after a twisting injury. At T8 the left TP is posterior. With the patient flexed, the TPs become symmetric; with extension, the asymmetry gets worse. BP 130/84 mm Hg. Which notation is correct?',
      choices: [
        { text: 'T8 E RL SL', why: 'Asymmetry worsens in extension, so it is flexed.' },
        { text: 'T8 F RL SL', why: 'Correct.' },
        { text: 'T8 F RL SR', why: 'Type II couples to the same side.' },
        { text: 'T8 N RL SR', why: 'It changes with F/E.' },
        { text: 'T8 F RR SR', why: 'Rotation is left (left TP posterior).' },
      ],
      answer: 1,
      explanation: 'Posterior left TP → **rotated left**. Symmetric in **flexion** → position of ease = **flexed**. Type II → sidebent **left**: **T8 FRLSL**.',
      omm: true,
    },
    {
      id: 'c6',
      stem:
        'The same T8 FRLSL patient is to be treated with a direct technique (muscle energy). Into which position should the physician take T8 to engage the barrier?',
      choices: [
        { text: 'Flexion, left rotation, left sidebending', why: 'That is the position of ease (indirect).' },
        { text: 'Extension, right rotation, right sidebending', why: 'Correct.' },
        { text: 'Extension, left rotation, right sidebending', why: 'Mixed.' },
        { text: 'Neutral with right rotation only', why: 'Incomplete.' },
        { text: 'Flexion, right rotation, right sidebending', why: 'Flexion is the ease.' },
      ],
      answer: 1,
      explanation: 'Direct = into the **restriction**, the mirror image of the diagnosis: **extend, rotate right, sidebend right**.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'An attending dictates "T3 restricted in extension, left rotation and left sidebending." The student must chart it in positional notation. Which is correct?',
      choices: [
        { text: 'T3 ERLSL', why: 'That is the restriction direction, not the position.' },
        { text: 'T3 FRRSR', why: 'Correct.' },
        { text: 'T3 NRRSL', why: 'Not neutral.' },
        { text: 'T3 FRLSL', why: 'Rotation and sidebending are reversed.' },
        { text: 'T3 ERRSR', why: 'Flexion/extension is reversed.' },
      ],
      answer: 1,
      explanation: 'Restriction is the opposite of position: restricted in E, RL, SL → **flexed, rotated right, sidebent right** (T3 FRSR), the lecture\'s own example.',
      omm: true,
    },
    {
      id: 'c8',
      stem:
        'A 62-year-old man can rotate his lumbar spine only about 10° each way but flexes forward easily. His physician says this is normal anatomy. Which feature explains it?',
      choices: [
        { text: 'Lumbar facets oriented near the sagittal plane', why: 'Correct.' },
        { text: 'Lumbar facets in the coronal plane', why: 'That is thoracic.' },
        { text: 'Ribs attached to the lumbar vertebrae', why: 'No ribs there.' },
        { text: 'Lumbar discs are thinner than thoracic', why: 'They are thicker.' },
        { text: 'Lumbar spinous processes are pointy', why: 'They are spade-like and don\'t limit rotation this way.' },
      ],
      answer: 0,
      explanation: 'Sagittal lumbar facets (BUM/BM) allow **flexion/extension** (70–90° flexion) but limit **rotation to 5–15°** each side.',
      omm: true,
    },
    {
      id: 'c9',
      stem:
        'A student testing T10 notices that after she places the segment into flexion, the amount of rotation she can produce decreases. Which principle explains this?',
      choices: [
        { text: 'Fryette Principle I', why: 'Coupling in neutral.' },
        { text: 'Fryette Principle II', why: 'Coupling in flexion/extension.' },
        { text: 'Fryette Principle III (Nelson\'s rule)', why: 'Correct.' },
        { text: 'Rule of 3s', why: 'Palpation landmark rule.' },
        { text: 'Wolff\'s law', why: 'Bone remodeling.' },
      ],
      answer: 2,
      explanation: '**Principle III**: motion introduced in one plane **modifies (usually reduces)** motion in the other planes.',
      omm: true,
    },
    {
      id: 'c10',
      stem:
        'A 27-year-old has acute neck pain. A classmate wants to apply Fryette\'s type I/II rules to diagnose C4. Which response is most accurate?',
      choices: [
        { text: 'Fryette I and II apply to every spinal region', why: 'The lecture limits them to T and L.' },
        { text: 'Fryette I and II apply to the thoracic and lumbar spine only; typical cervical segments couple sidebending and rotation to the same side', why: 'Correct.' },
        { text: 'Cervical segments always rotate opposite to sidebending', why: 'That is the OA joint only.' },
        { text: 'Use Principle III to name the dysfunction', why: 'There is no type III dysfunction.' },
        { text: 'Cervical vertebrae don\'t rotate', why: 'They do.' },
      ],
      answer: 1,
      explanation: 'Lecture: Principles I and II apply to **thoracic and lumbar only**. Typical cervicals (C2–C7) couple **same side** (beyond lecture).',
      omm: true,
    },
  ],
}
