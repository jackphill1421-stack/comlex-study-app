// Source: OPP/Ribs Diagnosis & Muscle Energy Technique — Kristie Petree, DO (55 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const ribMotionSvg = `
<svg viewBox="0 0 680 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pump handle, bucket handle and caliper rib motion compared">
<style>
.rb-t{fill:var(--ink);font-size:14px;font-weight:700}
.rb-s{fill:var(--muted);font-size:11px}
.rb-b{fill:var(--ink);font-size:11px;font-weight:700}
.rb-bone{fill:var(--fill1);stroke:var(--ink);stroke-width:1.5}
.rb-rib{fill:none;stroke:var(--ink);stroke-width:3;stroke-linecap:round}
.rb-ins{fill:none;stroke-width:3;stroke-linecap:round}
.rb-ax{stroke:var(--c5);stroke-width:1.5;stroke-dasharray:5 4}
</style>
<defs>
<marker id="rb-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--c2)"/></marker>
</defs>

<g>
<rect x="8" y="8" width="214" height="324" rx="12" fill="var(--paper)" stroke="var(--c1)" stroke-width="2"/>
<text class="rb-t" x="115" y="32" text-anchor="middle" fill="var(--c1)">PUMP HANDLE</text>
<text class="rb-s" x="115" y="48" text-anchor="middle">side view · ribs 1–3 mostly</text>
<rect class="rb-bone" x="28" y="80" width="26" height="80" rx="4"/>
<text class="rb-s" x="41" y="176" text-anchor="middle">spine</text>
<rect class="rb-bone" x="182" y="92" width="14" height="104" rx="4"/>
<text class="rb-s" x="189" y="212" text-anchor="middle">sternum</text>
<path class="rb-rib" d="M54,118 Q120,150 182,152"/>
<path class="rb-ins" stroke="var(--c2)" d="M54,118 Q120,124 182,118"/>
<line x1="196" y1="156" x2="196" y2="122" stroke="var(--c2)" stroke-width="2" marker-end="url(#rb-ar)"/>
<circle cx="54" cy="118" r="5" fill="var(--c5)"/>
<text class="rb-b" x="115" y="236" text-anchor="middle">Plane: SAGITTAL</text>
<text class="rb-s" x="115" y="254" text-anchor="middle">Axis: costovertebral–</text>
<text class="rb-s" x="115" y="268" text-anchor="middle">costotransverse line</text>
<text class="rb-s" x="115" y="290" text-anchor="middle">Inhale: anterior rib ↑ and forward</text>
<text class="rb-s" x="115" y="304" text-anchor="middle">↑ AP diameter</text>
<text class="rb-b" x="115" y="324" text-anchor="middle">Palpate: midclavicular line</text>
</g>

<g>
<rect x="233" y="8" width="214" height="324" rx="12" fill="var(--paper)" stroke="var(--c3)" stroke-width="2"/>
<text class="rb-t" x="340" y="32" text-anchor="middle" fill="var(--c3)">BUCKET HANDLE</text>
<text class="rb-s" x="340" y="48" text-anchor="middle">front view · ribs 7–10 mostly</text>
<rect class="rb-bone" x="332" y="70" width="16" height="130" rx="4"/>
<text class="rb-s" x="340" y="214" text-anchor="middle">sternum / spine axis</text>
<line class="rb-ax" x1="340" y1="62" x2="340" y2="204"/>
<path class="rb-rib" d="M332,100 Q270,170 260,180"/>
<path class="rb-rib" d="M348,100 Q410,170 420,180"/>
<path class="rb-ins" stroke="var(--c2)" d="M332,100 Q262,140 248,148"/>
<path class="rb-ins" stroke="var(--c2)" d="M348,100 Q418,140 432,148"/>
<line x1="262" y1="182" x2="250" y2="154" stroke="var(--c2)" stroke-width="2" marker-end="url(#rb-ar)"/>
<line x1="418" y1="182" x2="430" y2="154" stroke="var(--c2)" stroke-width="2" marker-end="url(#rb-ar)"/>
<text class="rb-b" x="340" y="236" text-anchor="middle">Plane: CORONAL</text>
<text class="rb-s" x="340" y="254" text-anchor="middle">Axis: costovertebral–</text>
<text class="rb-s" x="340" y="268" text-anchor="middle">costosternal line (AP)</text>
<text class="rb-s" x="340" y="290" text-anchor="middle">Inhale: lateral shaft ↑ and out</text>
<text class="rb-s" x="340" y="304" text-anchor="middle">↑ transverse diameter</text>
<text class="rb-b" x="340" y="324" text-anchor="middle">Palpate: midaxillary line</text>
</g>

<g>
<rect x="458" y="8" width="214" height="324" rx="12" fill="var(--paper)" stroke="var(--c6)" stroke-width="2"/>
<text class="rb-t" x="565" y="32" text-anchor="middle" fill="var(--c6)">CALIPER</text>
<text class="rb-s" x="565" y="48" text-anchor="middle">top view · ribs 11–12</text>
<rect class="rb-bone" x="552" y="90" width="26" height="26" rx="4"/>
<text class="rb-s" x="565" y="84" text-anchor="middle">vertebra</text>
<path class="rb-rib" d="M552,108 Q505,140 500,176"/>
<path class="rb-rib" d="M578,108 Q625,140 630,176"/>
<path class="rb-ins" stroke="var(--c2)" d="M552,108 Q495,128 482,160"/>
<path class="rb-ins" stroke="var(--c2)" d="M578,108 Q635,128 648,160"/>
<line x1="500" y1="182" x2="484" y2="168" stroke="var(--c2)" stroke-width="2" marker-end="url(#rb-ar)"/>
<line x1="630" y1="182" x2="646" y2="168" stroke="var(--c2)" stroke-width="2" marker-end="url(#rb-ar)"/>
<circle cx="565" cy="103" r="5" fill="var(--c5)"/>
<text class="rb-b" x="565" y="236" text-anchor="middle">Plane: TRANSVERSE</text>
<text class="rb-s" x="565" y="254" text-anchor="middle">Axis: vertical</text>
<text class="rb-s" x="565" y="268" text-anchor="middle">(cephalad–pedad)</text>
<text class="rb-s" x="565" y="290" text-anchor="middle">Opens and closes like</text>
<text class="rb-s" x="565" y="304" text-anchor="middle">a pair of calipers</text>
<text class="rb-b" x="565" y="324" text-anchor="middle">Palpate: 3–5 cm lateral to TPs</text>
</g>
</svg>`

const biteSvg = `
<svg viewBox="0 0 680 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="BITE: key rib at the bottom of an inhalation group and the top of an exhalation group">
<style>
.bt-t{fill:var(--ink);font-size:14px;font-weight:700}
.bt-s{fill:var(--muted);font-size:11px}
.bt-n{fill:var(--ink);font-size:12px}
.bt-k{fill:var(--ink);font-size:12px;font-weight:700}
</style>
<g>
<rect x="10" y="10" width="320" height="230" rx="12" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<text class="bt-t" x="170" y="34" text-anchor="middle" fill="var(--c1)">INHALATION group (ribs 3–5)</text>
<text class="bt-s" x="170" y="52" text-anchor="middle">"stuck up" · won’t go down on exhalation</text>
<rect x="60" y="70" width="220" height="30" rx="6" fill="var(--paper)" stroke="var(--line)"/>
<text class="bt-n" x="170" y="90" text-anchor="middle">Rib 3 (held up)</text>
<rect x="60" y="108" width="220" height="30" rx="6" fill="var(--paper)" stroke="var(--line)"/>
<text class="bt-n" x="170" y="128" text-anchor="middle">Rib 4 (held up)</text>
<rect x="60" y="146" width="220" height="30" rx="6" fill="var(--paper)" stroke="var(--c1)" stroke-width="3"/>
<text class="bt-k" x="170" y="166" text-anchor="middle">Rib 5 = KEY (BOTTOM)</text>
<text class="bt-s" x="170" y="200" text-anchor="middle">Treat rib 5: it holds the ribs above it up.</text>
<text class="bt-s" x="170" y="216" text-anchor="middle">Lowest rib showing the pattern.</text>
</g>
<g>
<rect x="350" y="10" width="320" height="230" rx="12" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2"/>
<text class="bt-t" x="510" y="34" text-anchor="middle" fill="var(--c3)">EXHALATION group (ribs 3–5)</text>
<text class="bt-s" x="510" y="52" text-anchor="middle">"stuck down" · won’t go up on inhalation</text>
<rect x="400" y="70" width="220" height="30" rx="6" fill="var(--paper)" stroke="var(--c3)" stroke-width="3"/>
<text class="bt-k" x="510" y="90" text-anchor="middle">Rib 3 = KEY (TOP)</text>
<rect x="400" y="108" width="220" height="30" rx="6" fill="var(--paper)" stroke="var(--line)"/>
<text class="bt-n" x="510" y="128" text-anchor="middle">Rib 4 (held down)</text>
<rect x="400" y="146" width="220" height="30" rx="6" fill="var(--paper)" stroke="var(--line)"/>
<text class="bt-n" x="510" y="166" text-anchor="middle">Rib 5 (held down)</text>
<text class="bt-s" x="510" y="200" text-anchor="middle">Treat rib 3: it holds the ribs below it down.</text>
<text class="bt-s" x="510" y="216" text-anchor="middle">Uppermost rib showing the pattern.</text>
</g>
</svg>`

export default {
  summary: [
    '**Rib motion:** ribs 1–10 have both, but **upper ribs (1–3) = pump handle** (sagittal plane, ↑ **AP** diameter, palpate at the **midclavicular line**/anteriorly), **ribs 4–6 = balanced**, **lower ribs (7–10) = bucket handle** (coronal plane, ↑ **transverse** diameter, palpate at the **midaxillary line**). **Ribs 11–12 = caliper** (transverse plane, vertical axis, palpate **3–5 cm lateral to the TPs**). "You **pump** into the **bucket**."',
    '**Naming:** a rib that moves well into inhalation but not exhalation is an **inhaled rib** = held in inhalation = **inhalation SD** = **restricted in exhalation** ("stuck up"). The reverse is an **exhalation SD** ("stuck down", restricted in inhalation). **BITE: Bottom = Inhalation, Top = Exhalation** for the **key rib** of a group; treat the key rib.',
    '**Diagnosis:** **active** testing during breathing finds the group and key rib (hypothenar eminences parasternally on **ribs 2–6**; palms at the midaxillary line on **ribs 7–10**). **Passive springing** tells you the side: **dysfunctional ribs don\'t spring** (anterior → posterior for 2–6; lateral → medial for 7–10). Landmarks: **R2 = angle of Louis**; **R7** = first notch inferolateral to the xiphoid; **R9 = midclavicular**; **R11** tip at the midaxillary line.',
    '**Exhalation SD MET (mainly post-isometric relaxation, "muscle moves bone"):** use a muscle that attaches to the rib to **pull it up**. **Rib 1 = anterior + middle scalenes**, **rib 2 = posterior scalene**, **ribs 3–5 = pectoralis minor**, **ribs 6–10 = serratus anterior/latissimus**, **ribs 11–12 = quadratus lumborum**. Physician grasps the **superior angle of the key rib** with **caudad-lateral traction**; patient **inhales and holds** while contracting 3–5 s.',
    '**Inhalation SD MET (respiratory assist):** no muscle can pull an inhaled rib down, so **"push it down" with exhalation**: hold the rib down on exhalation, **resist elevation** on inhalation, and take up the new exhalation barrier (by **flexion** for pump-handle ribs, **sidebending** for bucket-handle ribs). **Rib 1:** seated, MCP on the rib lateral to the costotransverse joint, head **FSTRA** (flex, sidebend toward, rotate away) to relax the scalenes.',
  ],

  sections: [
    {
      id: 'anatomy',
      title: 'Rib anatomy and related structures',
      nodes: [
        {
          type: 'table',
          title: 'Rib classification',
          head: ['Type', 'Ribs', 'Attachment'],
          rows: [
            ['**True (vertebrosternal)**', '**1–7**', 'Attach **directly to the sternum** via their own costal cartilage (synovial sternocostal joint)'],
            ['**False (vertebrochondral)**', '**8–12**', 'No direct sternal attachment; ribs 8–10 join the **costal cartilage of rib 7** above'],
            ['**Floating (vertebral)**', '**11–12**', '**No sternal attachment** and **no costotransverse articulation**'],
          ],
          caption: 'Floating ribs lack a costotransverse joint, so they have no pump or bucket axis: they move as **calipers**.',
        },
        {
          type: 'list',
          title: 'Related structures',
          items: [
            '**Diaphragm** (primary muscle of respiration) attaches to the **xiphoid**, **costal cartilages of ribs 7–10**, **ribs 11–12** directly, and **L1–L3** and their discs (crura).',
            'The **thoracic sympathetic chain** lies in the **T1–L2** range; its ganglia sit **just anterior to the rib heads**.',
            'Front to back: **rib head (and chain) → costovertebral joint → costotransverse joint**. Rib dysfunction at the rib head can therefore irritate the chain ganglia (**facilitation/sympathetic tone**).',
            'Specific sympathetic levels correspond to specific organs (the lecture\'s table notes some variability between sources).',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Why rib OMT shows up in visceral cases',
          items: [
            'Because the **chain ganglia lie on the rib heads**, rib raising and rib MET are used to **modulate sympathetic tone** in pneumonia, postoperative ileus and other visceral problems.',
            'The lecture lists four effects of thoracic-cage OMT: **improved breathing mechanics** (intrathoracic pressure gradients for respiratory and lymphatic return), **modulation of the sympathetic nervous system**, **decreased pain**, and **improved posture**.',
          ],
        },
        { type: 'slide', n: 11, caption: 'Types of rib motion. This figure uses a simplified split (pump 1–5, bucket 6–10, caliper 11–12); the lecture\'s own rule is **1–3 pump, 4–6 balanced, 7–10 bucket**.', identify: ['Pump-handle motion of the upper ribs', 'Bucket-handle motion of the lower ribs', 'Caliper motion of ribs 11–12'] },
      ],
    },

    {
      id: 'motion',
      title: 'Physiologic rib motion',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the upper and lower ribs move differently',
          items: [
            'A rib rotates about the line through its **two posterior joints** (costovertebral and costotransverse). The direction of that line decides the motion.',
            '**Upper ribs:** the axis runs nearly **side to side** (close to the coronal plane), so rotating about it lifts the **anterior end** up and forward, like a **pump handle**. That increases the **AP diameter**.',
            '**Lower ribs:** the effective axis runs **front to back** (costovertebral to costosternal), so rotation lifts the **lateral shaft** up and out, like a **bucket handle**. That increases the **transverse diameter**.',
            '**Ribs 11–12** have no costotransverse joint and no anterior attachment, so they swing in the **transverse plane** around a **vertical axis**, like **calipers**.',
          ],
        },
        { type: 'svg', title: 'Pump handle vs bucket handle vs caliper', svg: ribMotionSvg, caption: 'Blue = inhalation position. Dashed line/dot = axis.' },
        {
          type: 'table',
          title: 'The three rib motions',
          head: ['', 'Pump handle', 'Bucket handle', 'Caliper'],
          rows: [
            ['**Ribs**', 'Predominant in **1–3** (balanced in 4–6)', 'Predominant in **7–10** (balanced in 4–6)', '**11–12**'],
            ['**Plane**', 'Sagittal', 'Coronal', 'Transverse'],
            ['**Axis**', 'Costovertebral–**costotransverse** line', 'Costovertebral–**costosternal** line', 'Vertical (cephalad–pedad)'],
            ['**Inhalation**', 'Anterior rib moves **anterior and superior**; posterior angle moves **posterior and inferior**', 'Lateral margin moves **superior and lateral**; ↑ transverse diameter', 'Anterior portion moves **posterior and inferior**; tip moves superiorly'],
            ['**Exhalation**', 'Anterior rib moves **posterior and inferior**; posterior angle moves **anterior and superior**', 'Lateral margin moves **inferior and medial**; ↓ transverse diameter', 'Anterior portion moves **anterior and superior**; tip moves inferiorly'],
            ['**Palpate**', '**Midclavicular line** (anteriorly)', '**Midaxillary line** (laterally)', '**3–5 cm lateral to the TPs**'],
          ],
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Petree Pearl',
          text: 'You **"pump"** into the **"bucket"**: pump handle on top (1–3), bucket handle below (7–10), a balance in between (4–6).',
        },
      ],
    },

    {
      id: 'naming',
      title: 'Naming rib somatic dysfunction',
      nodes: [
        {
          type: 'table',
          head: ['', 'Inhalation SD', 'Exhalation SD'],
          rows: [
            ['**Moves well in**', 'Inhalation', 'Exhalation'],
            ['**Restricted in**', '**Exhalation**', '**Inhalation**'],
            ['**Other names**', 'Inhaled rib; rib held in inhalation; "stuck up"', 'Exhaled rib; rib held in exhalation; "stuck down"'],
            ['**Pump-handle finding**', 'Anterior rib **stays superior** on exhalation; posterior angle moves easier posterior-inferior; **↑ AP diameter**', 'Anterior rib **stays inferior** on inhalation; posterior angle moves easier anterior-superior; **↓ AP diameter**'],
            ['**Bucket-handle finding**', 'Lateral rib **stays superior and lateral** on exhalation; **↑ transverse diameter**', 'Lateral rib **stays inferior and medial** on inhalation; **↓ transverse diameter**'],
            ['**Key rib (BITE)**', '**Bottom** of the group', '**Top** of the group'],
            ['**MET type**', '**Respiratory assist** ("push it down")', '**Post-isometric relaxation / muscle moves bone** ("pull it up")'],
          ],
        },
        { type: 'svg', title: 'BITE: finding the key rib', svg: biteSvg },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the key rib is at the bottom or top',
          items: [
            'Ribs move as a group because the intercostal muscles and fascia link them.',
            'In an **inhalation group**, the **lowest** held-up rib is the one that stops the ribs above it from coming down, so it is the "key". Free it and the group follows.',
            'In an **exhalation group**, the **uppermost** held-down rib stops the ribs below it from rising.',
          ],
        },
        { type: 'slide', n: 31, caption: 'BITE: key rib at the Bottom for Inhalation, at the Top for Exhalation.', identify: ['Inhalation group with the key rib lowest', 'Exhalation group with the key rib highest'] },
      ],
    },

    {
      id: 'diagnosis',
      title: 'Diagnosing rib somatic dysfunction',
      nodes: [
        {
          type: 'list',
          title: 'Evaluation',
          items: [
            'History, ROS and physical: **DTRs, pulses, strength, sensation, special tests** (orthopedic and neuro).',
            'Structural exam: **observation** (static symmetry, spinal curvature), **ROM** (active = respiratory cycle; passive = springing), **palpation** (TART, rib diagnosis).',
          ],
        },
        {
          type: 'table',
          title: 'TART applied to the ribs',
          head: ['Criterion', 'Rib-specific findings'],
          rows: [
            ['**T**issue texture', 'Skin lesions, red reflex, sudomotor and trophic changes, temperature differences, bogginess/edema, ropiness, hypertonicity'],
            ['**A**symmetry', 'Bony (**pectus excavatum/carinatum**, developmental rib variations); compare right/left/anterior/posterior/lateral rib position; **intercostal spaces above and below**'],
            ['**R**estriction', '**Passive:** mild compression to check compliance (**spring**). **Active:** quality and quantity of motion as the patient breathes'],
            ['**T**enderness', 'Costovertebral and costotransverse regions, **rib angle**, mid and anterior axillary region, **costochondral junction**, sternal attachment'],
          ],
        },
        {
          type: 'table',
          title: 'Active motion testing (patient supine)',
          head: ['', 'Ribs 2–6 (pump handle)', 'Ribs 7–10 (bucket handle)'],
          rows: [
            ['**Physician**', 'At the head/side of the table', 'At the side; **dominant eye at the patient\'s midline**'],
            ['**Contact**', '**Hypothenar eminences** on ribs 2–6 at the **parasternal** region', '**Palms** over the lateral ribs 7–10 at the **midaxillary line**'],
            ['**Exhalation SD**', 'Rib doesn\'t move **superiorly** on inhalation (stays inferior). Key = **uppermost**', 'Rib doesn\'t move **laterally** on inhalation (stays medial). Key = **uppermost**'],
            ['**Inhalation SD**', 'Rib doesn\'t move **inferiorly** on exhalation (stays superior). Key = **lowest**', 'Rib doesn\'t move **medially** on exhalation (stays lateral). Key = **lowest**'],
          ],
          caption: 'Contact the **rib**, not the sternum or costal cartilage. Always be respectful: offer the patient the chance to cover their chest.',
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'Which side? Passive springing',
          items: [
            'Active testing shows **asymmetry**; it doesn\'t tell you which side is abnormal.',
            '**Ribs without somatic dysfunction spring; ribs with SD do not.**',
            'Spring **anterior → posterior** for ribs 2–6 and **lateral → medial** for ribs 7–10.',
          ],
        },
        {
          type: 'list',
          title: 'First rib',
          items: [
            'Find the **shaft of rib 1** with a thumb or finger just **above or below the clavicle**, close to the sternum (supine, seated-anterior or seated-posterior approach).',
            '**Static:** is one first rib more anterior?',
            '**Passive:** spring the anterior shafts posteriorly, one side then the other. Which resists?',
            '**Active:** monitor during inhalation and exhalation. Do they move symmetrically?',
          ],
        },
        {
          type: 'table',
          title: 'Anterior rib landmarks',
          head: ['Rib', 'How to find it'],
          rows: [
            ['**R1**', 'Attached to the **manubrium**'],
            ['**R2**', 'At the **sternal angle (of Louis)**; count down the intercostal spaces from here for ribs 3–6'],
            ['**R3–6**', 'All attach to the sternum'],
            ['**R7**', '**First notch** palpable **inferolateral to the xiphoid**'],
            ['**R8**', '**Medial third of the clavicle** line, about halfway between R7 and R9'],
            ['**R9**', '**Midclavicular line**'],
            ['**R10**', '**Lateral third of the clavicle** line'],
            ['**R11**', 'Free-floating tip palpable at the **midaxillary line**'],
            ['**R12**', 'The next free-floating tip'],
          ],
          caption: 'Ribs 7–10 are found by the **notches** where each cartilage joins the rib above; run your fingers down the costal margin from the xiphoid.',
        },
        { type: 'slide', n: 25, caption: 'First rib diagnosis: thumb/finger placement supine and seated.', identify: ['First rib landmarks', 'Contact on the head and anterior shaft of rib 1, above and below the clavicle', 'Seated-anterior and seated-posterior approaches'] },
        { type: 'slide', n: 28, caption: 'Palpating anterior ribs 7–11 along the costal margin.', identify: ['R7 notch inferolateral to the xiphoid', 'R9 at the midclavicular line', 'R11 tip at the midaxillary line'] },
        { type: 'slide', n: 29, caption: 'Ribs 2–6 active motion testing: hypothenar eminences parasternally.', identify: ['Hypothenar contact on ribs 2–6', 'Physician at the head of the table'] },
        { type: 'slide', n: 30, caption: 'Ribs 7–10 active motion testing: palms at the midaxillary line.', identify: ['Palms over the lateral ribs 7–10', 'Physician\'s dominant eye at the midline'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Lecture practice question',
          items: [
            '"When evaluating a patient\'s **3rd rib**, where should the physician\'s hands be placed?"',
            'Answer: **anteriorly, because of pump-handle motion**. Rib 3 is an upper (pump-handle) rib, and pump-handle motion is sagittal, so you feel it best from the front (midclavicular line).',
          ],
        },
        {
          type: 'list',
          title: 'Typical treatment course',
          items: [
            'Start with an **accurate diagnosis**.',
            'Prepare the region with **soft tissue and/or MFR**.',
            'If there is a **thoracic SD, treat the thoracic spine before the ribs**.',
            'Then treat **structural** rib problems (Still technique/HVLA, covered later), then **respiratory** ribs with **muscle energy**.',
            'An alternative approach is the **AGR** (Anatomic, Global, Regional) sequence, taught later.',
          ],
        },
      ],
    },

    {
      id: 'exhalation-met',
      title: 'MET for exhalation rib dysfunction ("pull it up")',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why muscles are used for exhaled ribs',
          items: [
            'An exhaled rib is **stuck down**. Muscles that attach to it and run **upward** (scalenes, pec minor, serratus, latissimus) can pull it **up** into inhalation.',
            'The technique combines **post-isometric relaxation**, **muscle moves bone** (joint mobilization using muscle force) and **respiratory assist**, but is **primarily PIR**.',
            'The physician **anchors the rib** by grasping the **superior angle of the key rib** with **caudad-lateral traction (~1–2 lb)**. The muscle then contracts against a fixed upper attachment (head, scapula or arm), so its pull acts on the rib.',
            '"Exhaled ribs are stuck down, so we use anterior muscles to pull them back up" (Petree Pearl).',
          ],
        },
        {
          type: 'table',
          title: 'Muscles used for exhalation SD',
          head: ['Ribs', 'Muscle', 'Origin → insertion', 'Relevant action'],
          rows: [
            ['**1**', '**Anterior + middle scalenes**', 'TPs **C3–5** (anterior), **C2–7** (middle) → **rib 1**', 'Elevate rib 1 (hypertonic scalenes pull rib 1 superior)'],
            ['**2**', '**Posterior scalene**', 'TPs **C3–6** → **rib 2**', 'Elevates rib 2'],
            ['**3–5**', '**Pectoralis minor**', '**Ribs 3–5** → **coracoid process**', 'Depresses/rotates the scapula inferiorly; **elevates ribs if the scapula is fixed**'],
            ['**6–8**', '**Serratus anterior**', '**Upper 8 ribs** → medial border of the scapula', 'Accessory respiration; protraction; **elevates ribs if the scapula is fixed**'],
            ['**9–10**', '**Latissimus dorsi**', 'T7–12 SPs, thoracolumbar fascia, iliac crest, **ribs 9–12**, inferior scapular angle → **floor of the intertubercular sulcus**', 'Extends, adducts, medially rotates the arm'],
            ['**11–12**', '**Quadratus lumborum**', 'Iliolumbar ligament, posterior iliac crest → **TPs L1–5** and **medial half of rib 12**', 'Lumbar extensor/stabilizer; **accessory inspiratory muscle**'],
          ],
          caption: 'Lecture muscle table. The ribs 6–10 technique uses serratus and latissimus together.',
        },
        {
          type: 'table',
          title: 'Exhalation SD techniques',
          head: ['Ribs', 'Physician side', 'Patient position', 'Patient effort (after a deep breath in, held)'],
          rows: [
            ['**1**', '**Opposite**', 'Supine, **facing forward**; dorsum of the wrist (same side) on the forehead', '**Lift the head** toward the ceiling, **5–10 lb**'],
            ['**2**', '**Opposite**', 'Supine, face **rotated 30° away**; wrist on the forehead', 'Lift the head toward the ceiling'],
            ['**3–5**', '**Opposite**', 'Supine; arm flexed overhead', 'Push the **elbow toward the opposite ASIS**'],
            ['**6–10**', '**Same**', 'Supine; arm **abducted 90°**; physician\'s **leg at the elbow**', 'Push the **arm toward the ipsilateral hip**'],
            ['**11–12**', '**Opposite**', '**Prone**; legs sidebent **15–20° toward the physician** (away from the SD); arm on the SD side overhead', 'Pull the **hip toward the table** and **reach the arm** toward the head'],
          ],
          caption: 'Ribs 1–10: grasp the **superior angle of the key rib**, caudad-lateral traction. Contract **3–5 s**; patient exhales and relaxes while the physician takes up caudad-lateral traction to the new barrier; **repeat 3–5 ×**, return to neutral, retest. Ribs 11–12: **thenar eminence inferior-medial to the rib angle** pushing **lateral**; the caudad hand **lifts the ASIS**, then pulls it superiorly to the new barrier.',
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Rib ranges differ between sources',
          items: [
            'This lecture assigns **serratus anterior to ribs 6–8** and **latissimus to ribs 9–10** in its muscle table, then treats **ribs 6–10** with one combined technique.',
            'Texts vary slightly in where they draw the lines between serratus, latissimus and QL. For the exam, use the lecture\'s groups: **1 = ant/mid scalenes, 2 = post scalene, 3–5 = pec minor, 6–10 = serratus/lat, 11–12 = QL**.',
          ],
        },
        { type: 'slide', n: 40, caption: 'Ribs 1 and 2 exhalation SD: the patient lifts the head against resistance.', identify: ['Physician on the opposite side', 'Wrist on the forehead', 'Head turned 30° away for rib 2'] },
        { type: 'slide', n: 42, caption: 'Ribs 3–5 exhalation SD (pectoralis minor).', identify: ['Grasp of the superior angle of the key rib', 'Elbow aimed at the opposite ASIS'] },
        { type: 'slide', n: 44, caption: 'Ribs 6–10 exhalation SD (serratus anterior and latissimus).', identify: ['Arm abducted 90°', 'Physician\'s leg contacting the elbow', 'Physician on the same side'] },
        { type: 'slide', n: 46, caption: 'Summary of exhalation SD arm positions for ribs 1–10.', identify: ['1: face forward, wrist on forehead', '2: face rotated away', '3: arm overhead (ribs 3–5)', '4: arm abducted 90° (ribs 6–10)'] },
        { type: 'slide', n: 48, caption: 'Ribs 11–12 exhalation SD (quadratus lumborum), prone.', identify: ['Legs sidebent toward the physician', 'Thenar at the rib angle', 'Caudad hand lifting the ASIS'] },
      ],
    },

    {
      id: 'inhalation-met',
      title: 'MET for inhalation rib dysfunction ("push it down")',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why respiratory assist',
          items: [
            'An inhaled rib is **stuck up**, and there is no muscle we can use to pull it back down. So the physician **pushes it down with respiration**.',
            'On **exhalation** the physician follows the rib down and **holds** it; on **inhalation** the physician **resists** its rise. Each cycle gains a little more exhalation.',
            'The patient is positioned to **slacken the tissues above the rib**: **flexion** for pump-handle ribs, **sidebending toward** the rib for bucket-handle ribs.',
          ],
        },
        {
          type: 'table',
          title: 'Inhalation SD techniques',
          head: ['Ribs', 'Setup', 'Breathing and force'],
          rows: [
            ['**1**', '**Seated**; physician behind, **foot (opposite the SD) on the table**, patient\'s arm draped over the physician\'s thigh. Ipsilateral **index MCP** on the upper surface of the rib, **just lateral to the costotransverse joint**. Head: **flexed, sidebent toward, rotated away (FSTRA)** to relax the scalenes', 'Inhale and exhale fully, **holding exhalation 3–5 s**. Resist rise on inhalation; push **caudad and forward** on exhalation'],
            ['**2–6**', '**Supine**; physician at the head. **Web of thumb and index finger** on the superior-anterior rib. Head, neck and upper body **flexed and sidebent toward** the SD (**more flexion for pump handle, more sidebending for bucket handle**)', 'Resist elevation on inhalation; patient exhales 3–5 s; increase flexion/SB to the new barrier'],
            ['**7–10**', '**Supine**; physician at the side near the head. Sidebend **toward** the SD (neck and shoulders as a lever). Web of the hand on the **lateral, superior** rib', 'Resist bucket-handle rise on inhalation; on exhalation exaggerate sidebending; patient **reaches for the foot**'],
            ['**11–12**', '**Prone**; physician **opposite**; legs sidebent **15–20° away from the physician** (toward the SD). Thenar at the rib angle pushing lateral; caudad hand lifts the ASIS', '**Exhale and hold**; pull the hip toward the table and reach the arm toward the feet 3–5 s; relax and inhale; pull the ASIS superiorly to the new barrier'],
          ],
          caption: 'All: repeat **3–5 ×**, return to neutral, retest. Ribs 11–12 can add **joint mobilization using force and reciprocal inhibition (QL)**.',
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Ribs 11–12: which way do the legs go?',
          items: [
            'Physician is on the **opposite** side for both.',
            '**Exhalation SD:** legs sidebent **toward the physician** = **away** from the dysfunction (stretches the QL, which then contracts).',
            '**Inhalation SD:** legs sidebent **away from the physician** = **toward** the dysfunction.',
          ],
        },
        { type: 'slide', n: 51, caption: 'Rib 1 inhalation SD: seated respiratory assist with an MCP contact.', identify: ['Physician\'s foot on the table', 'MCP on the superior surface of rib 1', 'Head flexed, sidebent toward, rotated away'] },
        { type: 'slide', n: 52, caption: 'Ribs 2–6 inhalation SD: supine respiratory assist.', identify: ['Web of the hand on the superior-anterior rib', 'Flexion and sidebending toward the dysfunction'] },
      ],
    },

    {
      id: 'clinical',
      title: 'How COMLEX tests this',
      nodes: [
        {
          type: 'list',
          items: [
            'Give the respiratory finding and ask for the **name** (stays up on exhalation = **inhalation SD**) or the **key rib** (BITE).',
            'Give a rib number and ask **where to palpate** (pump = anterior/MCL; bucket = midaxillary; caliper = posterior).',
            'Give the dysfunction and ask for the **muscle** used (rib 2 exhaled → **posterior scalene**; rib 4 exhaled → **pec minor**) or the **arm/head position**.',
            'Inhaled rib → **respiratory assist**, not a muscle. A choice pairing an inhaled rib with "pec minor contraction" is wrong.',
            'Rib 1 inhalation SD positioning: **FSTRA**.',
            { text: 'Elevated first rib on the side of upper-extremity paresthesias with positional pulse change → consider **thoracic outlet syndrome** (scalenes, first rib, costoclavicular space).', beyondLecture: true },
          ],
        },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'Which ribs are classified as "true" ribs?',
      choices: [
        { text: 'Ribs 1–5', why: 'Too few: ribs 6 and 7 also attach directly to the sternum.' },
        { text: 'Ribs 1–7', why: 'Correct: each attaches directly to the sternum via its own costal cartilage.' },
        { text: 'Ribs 1–10', why: 'Ribs 8–10 attach to the cartilage of rib 7, so they are false ribs.' },
        { text: 'Ribs 8–12', why: 'These are the false ribs.' },
        { text: 'Ribs 11–12', why: 'These are floating ribs.' },
      ],
      answer: 1,
      explanation: '**True ribs 1–7** attach directly to the sternum. **False ribs 8–12** don\'t; **floating ribs 11–12** have no sternal attachment and **no costotransverse articulation**.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Predominant pump-handle rib motion occurs in which plane and is best palpated where?',
      choices: [
        { text: 'Coronal plane; midaxillary line', why: 'That describes bucket-handle motion.' },
        { text: 'Sagittal plane; midclavicular line', why: 'Correct: the anterior rib moves up and forward, increasing AP diameter.' },
        { text: 'Transverse plane; 3–5 cm lateral to the TPs', why: 'That describes caliper motion of ribs 11–12.' },
        { text: 'Sagittal plane; midaxillary line', why: 'Right plane, wrong location: sagittal motion is felt anteriorly.' },
        { text: 'Coronal plane; parasternal line', why: 'Wrong plane.' },
      ],
      answer: 1,
      explanation: 'Pump handle: **sagittal plane**, axis along the **costovertebral–costotransverse** line, palpated at the **midclavicular line**.',
      omm: true,
    },
    {
      id: 'f3',
      stem: 'Which statement about rib motion is correct?',
      choices: [
        { text: 'Ribs 7–10 move mostly in pump-handle motion', why: 'They are mostly bucket handle.' },
        { text: 'Ribs 1–3 move mostly in bucket-handle motion', why: 'They are mostly pump handle.' },
        { text: 'Ribs 4–6 show a balance between pump-handle and bucket-handle motion', why: 'Correct.' },
        { text: 'Ribs 11–12 move in bucket-handle motion', why: 'They move as calipers.' },
        { text: 'Only ribs 1–3 have any pump-handle motion', why: 'Ribs 1–10 all have both, in different proportions.' },
      ],
      answer: 2,
      explanation: 'Ribs 1–10 all have both motions: **1–3 mostly pump**, **4–6 balanced**, **7–10 mostly bucket**. "You pump into the bucket."',
      omm: true,
    },
    {
      id: 'f4',
      stem: 'The axis of bucket-handle rib motion runs along which line?',
      choices: [
        { text: 'Costovertebral–costotransverse', why: 'That is the pump-handle axis.' },
        { text: 'Costovertebral–costosternal', why: 'Correct: a roughly anteroposterior axis, so the lateral shaft rises.' },
        { text: 'A vertical cephalad–pedad line', why: 'That is the caliper axis.' },
        { text: 'Through the sternum only', why: 'No.' },
        { text: 'Through the transverse process tips', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Bucket handle: **coronal plane**, axis **costovertebral–costosternal**, palpated at the **midaxillary line**; increases the **transverse diameter** on inhalation.',
      omm: true,
    },
    {
      id: 'f5',
      stem: 'A rib moves well into exhalation but will not move into inhalation. How is it named?',
      choices: [
        { text: 'Inhalation somatic dysfunction', why: 'An inhaled rib moves well into inhalation, not exhalation.' },
        { text: 'Exhalation somatic dysfunction (restricted in inhalation)', why: 'Correct: named for the motion it moves freely into.' },
        { text: 'Rib held in inhalation', why: 'Opposite.' },
        { text: 'Structural rib dysfunction', why: 'Structural ribs are a separate category; this describes respiratory motion.' },
        { text: 'Caliper dysfunction', why: 'Not a naming category.' },
      ],
      answer: 1,
      explanation: 'An **exhaled rib** = held in exhalation = **exhalation SD** = **restricted in inhalation** ("stuck down").',
      omm: true,
    },
    {
      id: 'f6',
      stem: 'Ribs 3, 4 and 5 on the left stay elevated during exhalation. Which rib is the key rib?',
      choices: [
        { text: 'Rib 3', why: 'The top rib is key for an exhalation group.' },
        { text: 'Rib 4', why: 'The middle rib is never the key rib in BITE.' },
        { text: 'Rib 5', why: 'Correct: inhalation group → bottom rib.' },
        { text: 'All three equally', why: 'Treating the key rib usually frees the group.' },
        { text: 'Rib 2', why: 'Not part of the group.' },
      ],
      answer: 2,
      explanation: 'Ribs that stay up on exhalation = **inhalation SD**. **BITE: Bottom = Inhalation**, so **rib 5** is key.',
      omm: true,
    },
    {
      id: 'f7',
      stem: 'Active motion testing shows the left ribs 2–6 lag on inhalation compared with the right. What determines which side is actually dysfunctional?',
      choices: [
        { text: 'The side the patient reports as painful', why: 'Tenderness supports a diagnosis but doesn\'t establish side alone.' },
        { text: 'Passive springing: the side that does not spring is dysfunctional', why: 'Correct.' },
        { text: 'The side with the larger intercostal space', why: 'Asymmetry finding, not the side test taught here.' },
        { text: 'Always the left', why: 'No.' },
        { text: 'A chest radiograph', why: 'Not needed for somatic dysfunction.' },
      ],
      answer: 1,
      explanation: 'Active testing shows asymmetry; **passive springing** identifies the side: **ribs with SD don\'t spring** (A→P for ribs 2–6, lateral→medial for 7–10).',
      omm: true,
    },
    {
      id: 'f8',
      stem: 'Which muscle is used in muscle energy treatment of a left rib 2 exhalation dysfunction?',
      choices: [
        { text: 'Anterior and middle scalenes', why: 'Used for rib 1.' },
        { text: 'Posterior scalene', why: 'Correct: inserts on rib 2.' },
        { text: 'Pectoralis minor', why: 'Ribs 3–5.' },
        { text: 'Serratus anterior', why: 'Lower ribs (6–10 technique).' },
        { text: 'Quadratus lumborum', why: 'Ribs 11–12.' },
      ],
      answer: 1,
      explanation: '**Rib 2 → posterior scalene** (C3–6 TPs → rib 2). Setup: face **rotated 30° away**, patient lifts the head.',
      omm: true,
    },
    {
      id: 'f9',
      stem: 'Pectoralis minor originates from which ribs, making it the muscle used for exhalation dysfunction of those ribs?',
      choices: [
        { text: 'Ribs 1–2', why: 'Scalenes.' },
        { text: 'Ribs 3–5', why: 'Correct; it inserts on the coracoid process.' },
        { text: 'Ribs 6–8', why: 'Serratus anterior range in the lecture table.' },
        { text: 'Ribs 9–10', why: 'Latissimus.' },
        { text: 'Ribs 11–12', why: 'Quadratus lumborum.' },
      ],
      answer: 1,
      explanation: 'Pec minor: **ribs 3–5 → coracoid**. With the scapula fixed, it **elevates ribs 3–5**.',
      omm: true,
    },
    {
      id: 'f10',
      stem: 'Which muscle energy principle is primarily used to treat an inhalation rib dysfunction?',
      choices: [
        { text: 'Post-isometric relaxation of the scalenes', why: 'Used for exhalation SD of rib 1.' },
        { text: 'Respiratory assist', why: 'Correct: the rib is pushed down with exhalation.' },
        { text: 'Crossed extensor reflex', why: 'Not used here.' },
        { text: 'Isolytic lengthening', why: 'Not used here.' },
        { text: 'Oculocephalogyric reflex', why: 'Used in cervical techniques.' },
      ],
      answer: 1,
      explanation: 'Inhaled ribs are "stuck up" and there\'s no muscle to pull them down, so the physician **pushes them down with respiration** (respiratory assist).',
      omm: true,
    },
    {
      id: 'f11',
      stem: 'Where is rib 7 palpated anteriorly?',
      choices: [
        { text: 'At the sternal angle', why: 'That is rib 2.' },
        { text: 'The first notch palpable inferolateral to the xiphoid', why: 'Correct.' },
        { text: 'At the midclavicular line', why: 'That is rib 9.' },
        { text: 'At the lateral third of the clavicle line', why: 'That is rib 10.' },
        { text: 'The free tip at the midaxillary line', why: 'That is rib 11.' },
      ],
      answer: 1,
      explanation: '**R7** = first notch inferolateral to the xiphoid; **R8** medial third; **R9** midclavicular; **R10** lateral third; **R11** tip at the midaxillary line.',
      omm: true,
    },
    {
      id: 'f12',
      stem: 'Where does the thoracic sympathetic chain lie relative to the ribs?',
      choices: [
        { text: 'Posterior to the costotransverse joints', why: 'The chain is anterior.' },
        { text: 'Just anterior to the rib heads', why: 'Correct.' },
        { text: 'Within the intercostal spaces at the midaxillary line', why: 'No.' },
        { text: 'Along the sternal border', why: 'That is the internal thoracic vessels.' },
        { text: 'Within the spinal canal', why: 'No.' },
      ],
      answer: 1,
      explanation: 'The chain (**T1–L2**) ganglia are **just anterior to the rib heads**; rib heads are anterior to the costovertebral joints, which are anterior to the costotransverse joints.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 22-year-old swimmer has right anterior chest wall tightness. Vitals: HR 64, RR 14, SpO2 99%. Supine, with your hypothenar eminences parasternally, right ribs 3–5 fail to rise with inhalation and stay inferior. The right side doesn\'t spring. What is the diagnosis and the key rib?',
      choices: [
        { text: 'Inhalation SD of right ribs 3–5; key rib 5', why: 'They fail to rise, so it is an exhalation SD.' },
        { text: 'Exhalation SD of right ribs 3–5; key rib 3', why: 'Correct: stuck down, key rib at the top.' },
        { text: 'Exhalation SD of right ribs 3–5; key rib 5', why: 'BITE: Top for Exhalation.' },
        { text: 'Inhalation SD of right ribs 3–5; key rib 3', why: 'Wrong name and key rib.' },
        { text: 'Structural rib dysfunction of rib 4', why: 'This is a respiratory group pattern.' },
      ],
      answer: 1,
      explanation: 'Fails to rise on inhalation = **exhalation SD** ("stuck down"). **BITE: Top = Exhalation**, so **rib 3** is key.',
      omm: true,
    },
    {
      id: 'c2',
      stem:
        'For the swimmer above (right ribs 3–5 exhalation SD, key rib 3), which muscle energy setup is correct?',
      choices: [
        { text: 'Physician on the right; patient pushes the arm toward the right hip with the arm abducted 90°', why: 'That is the ribs 6–10 technique.' },
        { text: 'Physician on the left; grasp the superior angle of right rib 3 with caudad-lateral traction; patient inhales, holds, and pushes the right elbow toward the left ASIS', why: 'Correct: pectoralis minor.' },
        { text: 'Physician at the head; resist elevation on inhalation and follow the rib down on exhalation', why: 'That is respiratory assist for an inhalation SD.' },
        { text: 'Patient lifts the head toward the ceiling, face rotated 30° away', why: 'That is rib 2.' },
        { text: 'Prone, legs sidebent toward the physician; pull the hip toward the table', why: 'Ribs 11–12.' },
      ],
      answer: 1,
      explanation: 'Ribs 3–5 exhalation SD → **pectoralis minor**, physician on the **opposite side**, elbow toward the **opposite ASIS**, 3–5 s, repeat 3–5 ×.',
      omm: true,
    },
    {
      id: 'c3',
      stem:
        'A 30-year-old woman has left upper chest discomfort after a long drive. Supine, her left first rib stays elevated on exhalation and does not spring compared with the right. Which technique is appropriate?',
      choices: [
        { text: 'Supine; patient lifts the head with the left wrist on the forehead', why: 'That pulls rib 1 up (exhalation SD).' },
        { text: 'Seated; physician behind with a foot on the table, left index MCP on rib 1 lateral to the costotransverse joint; head flexed, sidebent left, rotated right; resist rise on inhalation and push caudad on exhalation', why: 'Correct: respiratory assist with FSTRA.' },
        { text: 'Seated; head extended, sidebent right, rotated left', why: 'That tightens the scalenes.' },
        { text: 'Prone QL technique', why: 'Ribs 11–12.' },
        { text: 'Pectoralis minor contraction', why: 'Ribs 3–5 and exhalation SD.' },
      ],
      answer: 1,
      explanation: 'Stays up on exhalation = **inhalation SD of rib 1**. Treat with **respiratory assist**; head **F**lexed, **S**idebent **T**oward, **R**otated **A**way (**FSTRA**) to slacken the scalenes.',
      omm: true,
    },
    {
      id: 'c4',
      stem:
        'A 45-year-old man has right lower lateral chest pain after a fall onto his side 2 weeks ago. Radiographs show no fracture. With your palms at the midaxillary line, right ribs 7–9 stay lateral on exhalation. Which is the key rib, and what is the primary treatment principle?',
      choices: [
        { text: 'Rib 7; post-isometric relaxation of serratus anterior', why: 'Stays lateral on exhalation = inhalation SD; key is the bottom.' },
        { text: 'Rib 9; respiratory assist with sidebending toward the right', why: 'Correct.' },
        { text: 'Rib 9; latissimus contraction', why: 'Muscle techniques are for exhalation SD.' },
        { text: 'Rib 8; HVLA', why: 'The key rib is at the end of the group, and MET is the lecture technique.' },
        { text: 'Rib 7; quadratus lumborum', why: 'Wrong.' },
      ],
      answer: 1,
      explanation: 'Bucket-handle ribs that stay lateral on exhalation = **inhalation SD**; **BITE → bottom = rib 9**. Ribs 7–10 inhalation technique: **sidebend toward**, resist rise on inhalation, exaggerate SB on exhalation, patient **reaches for the foot**.',
      omm: true,
    },
    {
      id: 'c5',
      stem:
        'A 19-year-old has a left rib 2 exhalation dysfunction. Which setup is correct?',
      choices: [
        { text: 'Physician on the left; face forward', why: 'Physician opposite; face forward is rib 1.' },
        { text: 'Physician on the right; face rotated 30° to the right; left wrist on the forehead; patient inhales, holds, and lifts the head 5–10 lb against resistance', why: 'Correct: posterior scalene.' },
        { text: 'Physician on the right; face rotated 30° to the left', why: 'Rotate away from the dysfunction.' },
        { text: 'Seated FSTRA respiratory assist', why: 'Inhalation SD of rib 1.' },
        { text: 'Arm abducted 90°, push toward the hip', why: 'Ribs 6–10.' },
      ],
      answer: 1,
      explanation: 'Rib 2 exhalation → **posterior scalene**. Physician **opposite**; face rotated **30° away** from the dysfunction (to the right for a left rib); lift the head.',
      omm: true,
    },
    {
      id: 'c6',
      stem:
        'A 52-year-old with chronic low back pain has a left rib 12 exhalation dysfunction. Which setup is correct?',
      choices: [
        { text: 'Physician on the left; patient prone with legs sidebent toward the left', why: 'Physician is opposite; legs go toward the physician.' },
        { text: 'Physician on the right; prone; legs sidebent 15–20° toward the physician; left arm overhead; thenar at the left rib 12 angle pushing lateral; patient inhales, holds, pulls the left hip toward the table and reaches the arm toward the head', why: 'Correct: QL.' },
        { text: 'Supine; arm abducted 90°', why: 'Ribs 6–10.' },
        { text: 'Physician on the right; legs sidebent away from the physician; exhale and hold', why: 'That is the inhalation SD setup.' },
        { text: 'Seated; respiratory assist with flexion', why: 'Not for ribs 11–12.' },
      ],
      answer: 1,
      explanation: 'Ribs 11–12 exhalation → **QL**, physician **opposite**, legs sidebent **toward the physician** (away from the SD), **inhale and hold**, pull the hip down, then lift the ASIS to the new barrier.',
      omm: true,
    },
    {
      id: 'c7',
      stem:
        'During treatment of a right rib 4 exhalation dysfunction, a student places a hand on the patient\'s sternum and pushes posteriorly while the patient contracts. Why is this setup flawed?',
      choices: [
        { text: 'The sternum should be pulled anteriorly instead', why: 'The sternum is not the contact.' },
        { text: 'The physician should grasp the superior angle of the key rib with caudad-lateral traction to anchor the rib, so the muscle\'s pull moves the rib', why: 'Correct.' },
        { text: 'Rib 4 is treated with respiratory assist only', why: 'That is for inhalation SD.' },
        { text: 'Contact should be on the costal cartilage', why: 'The lecture says contact the rib, not the sternum or cartilage.' },
        { text: 'Rib 4 is not a pec minor rib', why: 'It is (3–5).' },
      ],
      answer: 1,
      explanation: 'Exhalation MET: grasp the **superior angle of the key rib**, **caudad-lateral traction ~1–2 lb**. Contact the **rib**, not the sternum or cartilage.',
      omm: true,
    },
    {
      id: 'c8',
      stem:
        'A 60-year-old man is 2 days after cholecystectomy with mild atelectasis. Vitals: T 37.8 °C, RR 20, SpO2 94%. The team asks why treating his rib dysfunction might help beyond pain. Which explanation fits the lecture best?',
      choices: [
        { text: 'Ribs have no relationship to the autonomic nervous system', why: 'The chain lies on the rib heads.' },
        { text: 'Thoracic-cage OMT improves breathing mechanics (and lymphatic return) and modulates sympathetic tone via the chain ganglia anterior to the rib heads', why: 'Correct.' },
        { text: 'Rib OMT directly treats the gallbladder bed', why: 'No.' },
        { text: 'It increases parasympathetic outflow from the sacrum', why: 'Not the mechanism given.' },
        { text: 'It reduces bacterial load in the lungs', why: 'No direct effect.' },
      ],
      answer: 1,
      explanation: 'Lecture effects of thoracic OMT: **improved breathing mechanics** (pressure gradients for respiration and lymph), **sympathetic modulation** (chain ganglia anterior to the rib heads), **less pain**, **better posture**.',
      omm: true,
    },
    {
      id: 'c9',
      stem:
        'A 27-year-old with left ribs 2–4 inhalation dysfunction that is mostly pump-handle is set up supine. How should the physician localize to the key rib?',
      choices: [
        { text: 'Mostly sidebending toward the dysfunction', why: 'Sidebending is emphasized for bucket-handle ribs.' },
        { text: 'Mostly flexion of the head, neck and upper body, with some sidebending toward, to rib 4', why: 'Correct.' },
        { text: 'Extension of the neck', why: 'Extension would raise the ribs.' },
        { text: 'Mostly flexion to rib 2', why: 'Key rib for inhalation is the bottom (rib 4).' },
        { text: 'Rotate the head toward the dysfunction', why: 'Not the localization taught.' },
      ],
      answer: 1,
      explanation: 'Ribs 2–6 inhalation SD: flex and sidebend **toward** the SD; **pump-handle → more flexion**, **bucket-handle → more sidebending**. BITE: key = **bottom (rib 4)**.',
      omm: true,
    },
    {
      id: 'c10',
      stem:
        'A 34-year-old has right-sided neck pain and paresthesias in the ulnar hand when carrying groceries; the radial pulse diminishes with the arm abducted and the head turned. The right first rib is elevated and tender. Which structure set is most likely involved?',
      choices: [
        { text: 'Pectoralis major and the sternoclavicular joint', why: 'Not the classic interscalene compression.' },
        { text: 'Anterior and middle scalenes and the first rib (thoracic outlet)', why: 'Correct.' },
        { text: 'Quadratus lumborum and rib 12', why: 'Wrong region.' },
        { text: 'Serratus anterior and the long thoracic nerve', why: 'Causes scapular winging, not this picture.' },
        { text: 'Latissimus and rib 10', why: 'No.' },
      ],
      answer: 1,
      explanation: 'The lecture notes hypertonic **anterior and middle scalenes pull rib 1 superior**. The brachial plexus (lower trunk → ulnar symptoms) and subclavian artery pass between these scalenes over **rib 1**: thoracic outlet syndrome.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
