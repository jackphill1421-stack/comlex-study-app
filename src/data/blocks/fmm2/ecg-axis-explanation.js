// Source: FMM2/Physiology_export (1).zip › ECG axis explanation.pptx — Fruzsina K. Johnson, MD (6 slides; a worked supplement to PHY#20)
// Content marked beyondLecture is board-standard material not on the slides.

const projSvg = `<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Projection of a mean QRS vector at plus 60 degrees onto the six limb leads. Lead II, at plus 60, is parallel and records the tallest upright QRS. aVF at plus 90 and lead I at 0 are 30 and 60 degrees away and record smaller upright complexes, as does lead III at plus 120. aVL at minus 30 is perpendicular and records an isoelectric (equiphasic) QRS. aVR at minus 150 points away and records a negative QRS.">
<defs><marker id="qp-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
<style>.qp-t{fill:var(--ink);font-size:13px;font-weight:700}.qp-n{fill:var(--ink);font-size:12px;font-weight:700}.qp-s{fill:var(--muted);font-size:10.5px}.qp-r{font-size:11px;font-weight:700}</style>
<text class="qp-t" x="340" y="18" text-anchor="middle">A mean QRS vector of +60° seen by each limb lead</text>
<circle cx="140" cy="160" r="100" fill="none" stroke="var(--line)"/>
<line x1="40.0" y1="160.0" x2="240.0" y2="160.0" stroke="var(--muted)" stroke-width="1" opacity="0.6"/>
<text class="qp-s" x="252.0" y="164.0" text-anchor="start">I</text>
<line x1="53.4" y1="210.0" x2="226.6" y2="110.0" stroke="var(--muted)" stroke-width="1" opacity="0.6"/>
<text class="qp-s" x="237.0" y="108.0" text-anchor="start">aVL</text>
<line x1="90.0" y1="73.4" x2="190.0" y2="246.6" stroke="var(--muted)" stroke-width="1" opacity="0.6"/>
<text class="qp-s" x="196.0" y="261.0" text-anchor="start">II</text>
<line x1="140.0" y1="60.0" x2="140.0" y2="260.0" stroke="var(--muted)" stroke-width="1" opacity="0.6"/>
<text class="qp-s" x="140.0" y="284.0" text-anchor="middle">aVF</text>
<line x1="190.0" y1="73.4" x2="90.0" y2="246.6" stroke="var(--muted)" stroke-width="1" opacity="0.6"/>
<text class="qp-s" x="84.0" y="261.0" text-anchor="end">III</text>
<line x1="226.6" y1="210.0" x2="53.4" y2="110.0" stroke="var(--muted)" stroke-width="1" opacity="0.6"/>
<text class="qp-s" x="43.0" y="108.0" text-anchor="end">aVR</text>
<line x1="140" y1="160" x2="183.0" y2="234.5" stroke="var(--c1)" stroke-width="4" marker-end="url(#qp-ar)"/>
<text class="qp-r" x="132" y="200" text-anchor="end" style="fill:var(--c1)">QRS +60°</text>
<rect x="272" y="26" width="116" height="130" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<text class="qp-n" x="330" y="44" text-anchor="middle">II <tspan class="qp-s">(+60°)</tspan></text>
<line x1="282" y1="100" x2="378" y2="100" stroke="var(--line)"/>
<path d="M286 100 L322 100 L326 52.0 L334 100.0 L338 100 L374 100" fill="none" stroke="var(--c3)" stroke-width="2.4" stroke-linejoin="round"/>
<text class="qp-s" x="330" y="150" text-anchor="middle">0° away → tallest +</text>
<rect x="397" y="26" width="116" height="130" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<text class="qp-n" x="455" y="44" text-anchor="middle">aVF <tspan class="qp-s">(+90°)</tspan></text>
<line x1="407" y1="100" x2="503" y2="100" stroke="var(--line)"/>
<path d="M411 100 L447 100 L451 55.2 L459 103.2 L463 100 L499 100" fill="none" stroke="var(--c3)" stroke-width="2.4" stroke-linejoin="round"/>
<text class="qp-s" x="455" y="150" text-anchor="middle">30° away → upright</text>
<rect x="522" y="26" width="116" height="130" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<text class="qp-n" x="580" y="44" text-anchor="middle">I <tspan class="qp-s">(0°)</tspan></text>
<line x1="532" y1="100" x2="628" y2="100" stroke="var(--line)"/>
<path d="M536 100 L572 100 L576 64.0 L584 112.0 L588 100 L624 100" fill="none" stroke="var(--c3)" stroke-width="2.4" stroke-linejoin="round"/>
<text class="qp-s" x="580" y="150" text-anchor="middle">60° away → upright</text>
<rect x="272" y="162" width="116" height="130" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<text class="qp-n" x="330" y="180" text-anchor="middle">III <tspan class="qp-s">(+120°)</tspan></text>
<line x1="282" y1="236" x2="378" y2="236" stroke="var(--line)"/>
<path d="M286 236 L322 236 L326 200.0 L334 248.0 L338 236 L374 236" fill="none" stroke="var(--c3)" stroke-width="2.4" stroke-linejoin="round"/>
<text class="qp-s" x="330" y="286" text-anchor="middle">60° away → upright</text>
<rect x="397" y="162" width="116" height="130" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<text class="qp-n" x="455" y="180" text-anchor="middle">aVL <tspan class="qp-s">(-30°)</tspan></text>
<line x1="407" y1="236" x2="503" y2="236" stroke="var(--line)"/>
<path d="M411 236 L447 236 L451 212.0 L459 260.0 L463 236 L499 236" fill="none" stroke="var(--c2)" stroke-width="2.4" stroke-linejoin="round"/>
<text class="qp-s" x="455" y="286" text-anchor="middle">90° away → isoelectric</text>
<rect x="522" y="162" width="116" height="130" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<text class="qp-n" x="580" y="180" text-anchor="middle">aVR <tspan class="qp-s">(-150°)</tspan></text>
<line x1="532" y1="236" x2="628" y2="236" stroke="var(--line)"/>
<path d="M536 236 L572 236 L576 232.8 L584 280.8 L588 236 L624 236" fill="none" stroke="var(--c1)" stroke-width="2.4" stroke-linejoin="round"/>
<text class="qp-s" x="580" y="286" text-anchor="middle">150° away → negative</text>
</svg>`;

export default {
  summary: [
    'The **mean QRS axis is a vector** (direction and magnitude). How big and which way the QRS deflects in a lead depends only on **how closely the vector lines up with that lead and whether it points toward the lead’s positive end** (where the arrowhead and the lead’s name are).',
    'The **sign of the degree label means nothing** for deflection: −30° (aVL) can be upright and +120° (III) can be negative. Read the **arrowhead**, not the number.',
    '**Three steps**: (1) QRS mostly upright in **I and II** → axis normal (−30° to +90°). (2) Find the **isoelectric** limb lead (equal up and down): the axis lies **perpendicular** to it, giving **two opposite options**. (3) Pick the option whose nearest lead shows a **mostly positive QRS**.',
    '**Worked case**: I and II upright → normal. **aVL is isoelectric** → axis is **+60° or −120°**. aVR (near −120°) is **negative** → not −120°. **Lead II (+60°) is upright → axis = +60°**.',
    'Perpendicular pairs to memorize: **I ⟂ aVF, II ⟂ aVL, III ⟂ aVR**.',
  ],
  sections: [
    {
      id: 'facts',
      title: 'Facts to get you started',
      nodes: [
        {
          type: 'list',
          items: [
            'The **mean QRS axis is a vector**: it has direction and magnitude.',
            'The **negative or positive number** on the axes makes **no difference** to whether the QRS is a positive or negative deflection in that lead.',
            'Look for the **arrowheads** and where the **lead name** is written: that is the lead’s **positive end**.',
            'To appear as a **positive** deflection, the mean QRS vector must **closely align** with the lead and **point toward its positive end**.',
          ],
        },
        { type: 'slide', n: 2, caption: 'Hexaxial reference: each lead’s positive end is where its arrowhead and name sit (aVR −150°, aVL −30°, I 0°, II +60°, aVF +90°, III +120°).', identify: ['Lead arrowheads (+ ends)', 'aVR', 'aVL', 'aVF', 'II', 'III'] },
        { type: 'svg', title: 'Projection: why each lead sees the same vector differently', svg: projSvg },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'The math behind "aligned = tall"',
          items: [
            'A lead records the **projection** of the vector onto its axis: amplitude ∝ |vector| × **cos(angle between them)**.',
            '0° apart → cos = 1 (tallest upright); 60° → 0.5 (half as tall); **90° → 0 (isoelectric/equiphasic)**; > 90° → negative; 180° → most negative.',
            'This is why the isoelectric lead pinpoints the axis: the vector must be at **90°** to it.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'case',
      title: 'Case 1, step by step',
      nodes: [
        { type: 'slide', n: 3, caption: 'Step 1: QRS primarily positive in both leads I and II → the axis is in the normal range.', identify: ['Lead I upright', 'Lead II upright', 'Normal sector'] },
        { type: 'slide', n: 4, caption: 'Step 2: aVL has as much positive as negative deflection (isoelectric), so the axis lies on the line perpendicular to aVL.', identify: ['Isoelectric aVL', 'Perpendicular line (+60° / −120°)'] },
        { type: 'slide', n: 5, caption: 'Step 3, option 1: −120° lies nearest aVR. The QRS in aVR is negative, so this is NOT the axis.', identify: ['Option −120°', 'aVR negative'] },
        { type: 'slide', n: 6, caption: 'Step 3, option 2: +60° lies on lead II. The QRS in II is largely positive, so the mean QRS axis is +60°.', identify: ['Option +60°', 'Lead II upright', 'Mean QRS axis'] },
        {
          type: 'table',
          head: ['Isoelectric lead', 'Axis options (perpendicular)', 'Check this lead to decide'],
          rows: [
            ['**I** (0°)', '**+90° or −90°**', 'aVF (+90°): upright → +90°; negative → −90°'],
            ['**aVF** (+90°)', '**0° or 180°**', 'Lead I: upright → 0°; negative → 180°'],
            ['**II** (+60°)', '**−30° or +150°**', 'aVL (−30°): upright → −30°; negative → +150°'],
            ['**aVL** (−30°)', '**+60° or −120°**', 'Lead II: upright → +60°; negative → −120°'],
            ['**III** (+120°)', '**+30° or −150°**', 'Upright I/II (or negative aVR) → +30°'],
            ['**aVR** (−150°)', '**−60° or +120°**', 'III/aVF upright → +120°; aVL upright, III negative → −60°'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Boards shortcuts',
          items: [
            '**I and II both up = normal**; I up, II down = **LAD**; I down, II up = **RAD**; both down = **extreme axis**.',
            'Some sources use **I and aVF** instead (normal 0° to +90°); with that method, I up/aVF down needs lead II to separate a normal −1° to −30° axis from true LAD.',
            'An axis exactly on a boundary (−30°, +90°) is usually called normal.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which part of a lead’s label on the hexaxial diagram tells you its positive end?',
      choices: [
        { text: 'The sign of the degree number', why: 'The sign is irrelevant to deflection.' },
        { text: 'The arrowhead and where the lead name is written', why: 'Correct.' },
        { text: 'The dashed half of the line', why: 'That is the negative half.' },
        { text: 'The lead with the largest number', why: 'No.' },
        { text: 'Always the bottom of the diagram', why: 'aVL and I are not at the bottom.' },
      ],
      answer: 1,
      explanation: 'aVL at −30° is a perfectly good positive pole up and to the left.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'A QRS vector points exactly along the positive end of a lead. The QRS in that lead is:',
      choices: [
        { text: 'Isoelectric', why: 'That is perpendicular.' },
        { text: 'Maximally positive', why: 'Correct.' },
        { text: 'Maximally negative', why: 'That is pointing away.' },
        { text: 'Absent', why: 'No.' },
        { text: 'Biphasic with a long PR', why: 'Unrelated.' },
      ],
      answer: 1,
      explanation: 'Projection is largest when parallel.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'The mean QRS vector is +60°. Which limb lead shows a negative QRS?',
      choices: [
        { text: 'I', why: '60° away: upright.' },
        { text: 'II', why: 'Parallel: tallest.' },
        { text: 'III', why: '60° away: upright.' },
        { text: 'aVF', why: '30° away: upright.' },
        { text: 'aVR', why: 'Correct. 150° away.' },
      ],
      answer: 4,
      explanation: 'aVL (90° away) would be isoelectric.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'The mean QRS vector is +60°. Which lead is isoelectric?',
      choices: [
        { text: 'I', why: 'Perpendicular to aVF.' },
        { text: 'aVL', why: 'Correct. −30° is 90° from +60°.' },
        { text: 'aVF', why: 'Perpendicular to lead I.' },
        { text: 'III', why: 'Perpendicular to +30°.' },
        { text: 'aVR', why: 'Perpendicular to +120°/−60°.' },
      ],
      answer: 1,
      explanation: 'II ⟂ aVL.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'QRS complexes are mostly upright in leads I and II. What is the next step in axis determination?',
      choices: [
        { text: 'Find the isoelectric lead', why: 'Only needed to fine-tune; the axis is already known to be normal.' },
        { text: 'Stop: the axis is normal (−30° to +90°)', why: 'Correct for a screening read.' },
        { text: 'Calculate QTc', why: 'Different step.' },
        { text: 'Conclude LAD', why: 'II is upright.' },
        { text: 'Check V1', why: 'Precordial leads do not set the frontal axis.' },
      ],
      answer: 1,
      explanation: 'The lecture’s Step 1.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which pairs of limb leads are perpendicular?',
      choices: [
        { text: 'I ⟂ II, III ⟂ aVF, aVL ⟂ aVR', why: 'These are 60° or 120° apart.' },
        { text: 'I ⟂ aVF, II ⟂ aVL, III ⟂ aVR', why: 'Correct.' },
        { text: 'I ⟂ aVL, II ⟂ aVF, III ⟂ aVR', why: 'Only III/aVR is right.' },
        { text: 'I ⟂ III, II ⟂ aVR, aVL ⟂ aVF', why: 'No.' },
        { text: 'None are exactly perpendicular', why: 'Three exact pairs exist.' },
      ],
      answer: 1,
      explanation: 'Each bipolar lead is perpendicular to one augmented lead.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'aVL is isoelectric. Which two axes are possible?',
      choices: [
        { text: '0° or 180°', why: 'aVF isoelectric.' },
        { text: '+60° or −120°', why: 'Correct.' },
        { text: '+90° or −90°', why: 'Lead I isoelectric.' },
        { text: '−30° or +150°', why: 'Along aVL itself.' },
        { text: '+120° or −60°', why: 'aVR isoelectric.' },
      ],
      answer: 1,
      explanation: 'Add and subtract 90° from −30°.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'aVL is isoelectric and lead II is upright. Axis?',
      choices: [
        { text: '+60°', why: 'Correct.' },
        { text: '−120°', why: 'II would be negative.' },
        { text: '−30°', why: 'aVL would be tallest.' },
        { text: '+150°', why: 'Wrong perpendicular.' },
        { text: '0°', why: 'aVF would be isoelectric.' },
      ],
      answer: 0,
      explanation: 'The lecture’s Case 1.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Lead I is isoelectric and aVF is negative. Axis?',
      choices: [
        { text: '+90°', why: 'aVF would be upright.' },
        { text: '−90°', why: 'Correct.' },
        { text: '0°', why: 'Lead I would be tallest.' },
        { text: '180°', why: 'aVF would be isoelectric.' },
        { text: '+30°', why: 'III would be isoelectric.' },
      ],
      answer: 1,
      explanation: '−90° sits at the LAD/extreme-axis border.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'aVF is isoelectric and lead I is negative. Axis?',
      choices: [
        { text: '0°', why: 'Lead I would be upright.' },
        { text: '180° (extreme/right)', why: 'Correct.' },
        { text: '+90°', why: 'aVF would be tallest.' },
        { text: '−90°', why: 'Lead I would be isoelectric.' },
        { text: '+60°', why: 'aVL would be isoelectric.' },
      ],
      answer: 1,
      explanation: 'I ⟂ aVF.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Lead III is isoelectric and aVR is negative. Axis?',
      choices: [
        { text: '−150°', why: 'aVR would be upright.' },
        { text: '+30°', why: 'Correct.' },
        { text: '+120°', why: 'III would be tallest.' },
        { text: '−60°', why: 'aVR would be isoelectric.' },
        { text: '+90°', why: 'I would be isoelectric.' },
      ],
      answer: 1,
      explanation: 'III ⟂ aVR; perpendicular options +30° or −150°.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'A QRS vector is at −30°. Which statement is correct?',
      choices: [
        { text: 'aVL is negative because its label is −30°', why: 'The sign does not determine deflection.' },
        { text: 'aVL shows the tallest upright QRS and lead II is isoelectric', why: 'Correct.' },
        { text: 'Lead II is tallest', why: 'II is perpendicular.' },
        { text: 'aVF is tallest', why: 'aVF is 120° away: negative.' },
        { text: 'All leads are isoelectric', why: 'No.' },
      ],
      answer: 1,
      explanation: 'This axis is at the border of normal/LAD.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 52-year-old man’s ECG: QRS upright in I and aVL, negative in II, III and aVF, and nearly isoelectric in aVR. What is the axis and its most common pathologic cause?',
      choices: [
        { text: '−60°: left anterior fascicular block (or inferior MI)', why: 'Correct.' },
        { text: '+120°: right ventricular hypertrophy', why: 'Lead I would be negative.' },
        { text: '+60°: normal', why: 'II would be upright.' },
        { text: '180°: lead reversal', why: 'Lead I is upright.' },
        { text: '−150°: hyperkalemia', why: 'aVR would be tallest.' },
      ],
      answer: 0,
      explanation: 'aVR isoelectric → −60° or +120°; upright aVL picks −60°.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A 30-year-old man with pulmonary hypertension has QRS negative in I, upright in II, III and aVF, and isoelectric in aVR. Axis and likely mechanism?',
      choices: [
        { text: '+120°: right axis deviation from RV hypertrophy', why: 'Correct. A larger RV mass pulls the mean vector rightward.' },
        { text: '−60°: LAFB', why: 'Lead I would be upright.' },
        { text: '0°: normal', why: 'Lead I is negative.' },
        { text: '+30°: normal', why: 'III would be isoelectric.' },
        { text: '−90°: extreme', why: 'aVF is upright.' },
      ],
      answer: 0,
      explanation: 'The mean vector points toward the larger muscle mass.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A tall 20-year-old man has a vertical heart; lead I is isoelectric and aVF is tall and upright. Interpretation?',
      choices: [
        { text: 'Axis +90°: at the upper limit of normal, common in thin young adults', why: 'Correct.' },
        { text: 'Axis −90°: extreme', why: 'aVF would be negative.' },
        { text: 'Axis 0°: normal', why: 'aVF would be isoelectric.' },
        { text: 'Axis 180°: dextrocardia', why: 'aVF is upright.' },
        { text: 'Cannot be determined', why: 'It can.' },
      ],
      answer: 0,
      explanation: 'Body habitus shifts the axis: vertical (thin) → rightward; horizontal (obese, pregnant) → leftward.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A student sees aVL labeled −30° and concludes that aVL "must be negative" in a patient whose QRS axis is −10°. What is the correct reasoning?',
      choices: [
        { text: 'The degree sign is irrelevant; the vector is only 20° from aVL’s positive end, so aVL is upright', why: 'Correct.' },
        { text: 'aVL is negative because the axis is left', why: 'No.' },
        { text: 'aVL is isoelectric', why: 'It would need to be 90° away.' },
        { text: 'aVL cannot be assessed', why: 'It can.' },
        { text: 'aVL is negative because −10° is less than 0°', why: 'Signs do not determine deflection.' },
      ],
      answer: 0,
      explanation: 'The lecture’s first "fact."',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'An ECG shows QRS negative in both I and aVF, with lead II also negative. Which axis category is this, and what should you check first?',
      choices: [
        { text: 'Extreme axis (−90° to ±180°); check for limb lead reversal before calling ventricular tachycardia or severe disease', why: 'Correct.' },
        { text: 'Normal axis', why: 'Both leads are negative.' },
        { text: 'Mild LAD', why: 'Lead I would be upright.' },
        { text: 'RAD from RVH', why: 'aVF would be upright.' },
        { text: 'Isoelectric axis', why: 'Not a category.' },
      ],
      answer: 0,
      explanation: 'Extreme axis: VT, hyperkalemia, severe RVH; arm-lead reversal mimics it (inverted P in I).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A patient’s QRS is equiphasic in lead II; aVL is tall and upright. What is the axis?',
      choices: [
        { text: '−30°', why: 'Correct. II ⟂ aVL; upright aVL picks −30°.' },
        { text: '+150°', why: 'aVL would be negative.' },
        { text: '+60°', why: 'II would be tallest.' },
        { text: '0°', why: 'aVF would be isoelectric.' },
        { text: '−120°', why: 'aVL would be smaller and II negative.' },
      ],
      answer: 0,
      explanation: '−30° is the lower boundary of normal.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'An obese 62-year-old woman has QRS upright in I, slightly negative in II, and aVR isoelectric with III negative. Axis?',
      choices: [
        { text: '−60° (left axis deviation)', why: 'Correct.' },
        { text: '+120° (right axis deviation)', why: 'III would be upright.' },
        { text: '+30° (normal)', why: 'II would be upright.' },
        { text: '−150°', why: 'aVR would be upright.' },
        { text: '0°', why: 'aVF would be isoelectric.' },
      ],
      answer: 0,
      explanation: 'Matches the lecture’s slide-42 example.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A QRS vector at +60° shrinks to half its size (e.g., after a large MI) while keeping the same direction. What happens in lead aVL?',
      choices: [
        { text: 'Remains isoelectric', why: 'Correct. Direction, not magnitude, sets the projection’s sign; cos 90° = 0.' },
        { text: 'Becomes upright', why: 'Still perpendicular.' },
        { text: 'Becomes negative', why: 'Still perpendicular.' },
        { text: 'Doubles in size', why: 'No.' },
        { text: 'Shows a delta wave', why: 'Unrelated.' },
      ],
      answer: 0,
      explanation: 'Magnitude scales every projection equally; direction decides which leads are up or down.',
      omm: false,
      beyondLecture: true,
    },
  ],
};
