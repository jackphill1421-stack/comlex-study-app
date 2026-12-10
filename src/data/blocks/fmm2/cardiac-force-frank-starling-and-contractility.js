// Source: FMM2/Physiology_export (1).zip › Cardiac force Frank-Starling and contractility.pptx — Robert A. Johnson, PhD (50 slides)
// Content marked beyondLecture is board-standard material not on the slides.
// Portrait photographs of Frank and Starling are not reproduced.

const lengthSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Length-tension relationship and sarcomere overlap. Skeletal muscle (dashed) has a full curve: rising limb, a plateau at about 2.0 to 2.2 micrometers, and a descending limb as overstretched sarcomeres lose overlap. Cardiac muscle (solid) normally works on the steep ascending limb, resting near 1.9 micrometers; increasing preload stretches it toward about 2.2 micrometers and raises tension. Cardiac sarcomeres are kept off the descending limb by titin and the stiff extracellular matrix. Sarcomere schematics: at short length the thin filaments overlap each other and interfere; at optimal length every myosin head can reach actin; when overstretched, overlap is lost, which can happen in skeletal muscle but not in cardiac myocytes.">
<style>
.ls-t{fill:var(--ink);font-size:13px;font-weight:700}
.ls-n{fill:var(--ink);font-size:12px;font-weight:700}
.ls-s{fill:var(--muted);font-size:10.5px}
</style>
<defs><marker id="ls-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--c1)"/></marker></defs>
<text class="ls-t" x="210" y="20" text-anchor="middle">Length–tension: where the heart works</text>
<line x1="60" y1="40" x2="60" y2="240" stroke="var(--line)"/>
<line x1="60" y1="240" x2="360" y2="240" stroke="var(--line)"/>
<text class="ls-s" x="46" y="140" text-anchor="middle" transform="rotate(-90 46 140)">Tension (% max)</text>
<text class="ls-s" x="210" y="270" text-anchor="middle">Sarcomere length (µm)</text>
<g class="ls-s" text-anchor="middle"><text x="85" y="254">1.6</text><text x="135" y="254">2.0</text><text x="160" y="254">2.2</text><text x="235" y="254">2.8</text><text x="335" y="254">3.6</text></g>
<path d="M72,240 C95,150 120,60 150,50 L172,50 L335,238" fill="none" stroke="var(--muted)" stroke-width="2" stroke-dasharray="6 4"/>
<text class="ls-s" x="262" y="150">skeletal</text>
<path d="M86,240 C110,170 135,80 160,54 L172,52" fill="none" stroke="var(--c1)" stroke-width="3.5"/>
<text class="ls-n" x="100" y="120" text-anchor="end">cardiac</text>
<circle cx="122" cy="122" r="5" fill="var(--c4)"/>
<text class="ls-s" x="130" y="150">rest (~1.9)</text>
<path d="M126,114 C135,90 145,72 154,62" fill="none" stroke="var(--c1)" stroke-width="2" marker-end="url(#ls-ar)"/>
<text class="ls-s" x="182" y="100">↑ preload → ↑ force</text>
<line x1="176" y1="44" x2="176" y2="240" stroke="var(--c1)" stroke-dasharray="2 3"/>
<text class="ls-s" x="182" y="226">cardiac limit: titin + stiff ECM</text>
<text class="ls-t" x="530" y="20" text-anchor="middle">Filament overlap</text>
<g>
<text class="ls-n" x="400" y="52">1 · Short</text>
<line x1="470" y1="62" x2="470" y2="94" stroke="var(--ink)" stroke-width="3"/><line x1="590" y1="62" x2="590" y2="94" stroke="var(--ink)" stroke-width="3"/>
<rect x="490" y="75" width="80" height="6" fill="var(--c2)"/>
<g stroke="var(--c1)" stroke-width="2.5"><line x1="470" y1="68" x2="542" y2="68"/><line x1="590" y1="70" x2="518" y2="70"/><line x1="470" y1="88" x2="542" y2="88"/><line x1="590" y1="86" x2="518" y2="86"/></g>
<text class="ls-s" x="400" y="110">thin filaments overlap each other → interference</text>
</g>
<g>
<text class="ls-n" x="400" y="140">2 · Optimal (~2.2 µm)</text>
<line x1="455" y1="150" x2="455" y2="182" stroke="var(--ink)" stroke-width="3"/><line x1="605" y1="150" x2="605" y2="182" stroke="var(--ink)" stroke-width="3"/>
<rect x="490" y="163" width="80" height="6" fill="var(--c2)"/>
<g stroke="var(--c1)" stroke-width="2.5"><line x1="455" y1="157" x2="525" y2="157"/><line x1="605" y1="157" x2="535" y2="157"/><line x1="455" y1="175" x2="525" y2="175"/><line x1="605" y1="175" x2="535" y2="175"/></g>
<text class="ls-s" x="400" y="198">every myosin head can reach actin → max force</text>
</g>
<g>
<text class="ls-n" x="400" y="228">3 · Overstretched</text>
<line x1="420" y1="238" x2="420" y2="270" stroke="var(--ink)" stroke-width="3"/><line x1="640" y1="238" x2="640" y2="270" stroke="var(--ink)" stroke-width="3"/>
<rect x="490" y="251" width="80" height="6" fill="var(--c2)"/>
<g stroke="var(--c1)" stroke-width="2.5"><line x1="420" y1="245" x2="494" y2="245"/><line x1="640" y1="245" x2="566" y2="245"/><line x1="420" y1="263" x2="494" y2="263"/><line x1="640" y1="263" x2="566" y2="263"/></g>
<text class="ls-s" x="400" y="286">little overlap → force falls</text>
<text class="ls-s" x="400" y="300">skeletal muscle can; cardiac myocytes do not</text>
</g>
<text class="ls-s" x="340" y="324" text-anchor="middle">Thin (actin) filaments red · thick (myosin) filament blue · Z-lines black</text>
</svg>`;

export default {
  summary: [
    'At rest **systole ≈ ⅓** and **diastole ≈ ⅔** of the cycle. **Preload** = the **end-diastolic volume** that stretches the ventricle to its greatest dimension and **sets sarcomere length**. **Afterload** = the load the ventricle contracts against to eject (≈ **aortic/arterial pressure**). **Contractility** = the strength of contraction **independent of fiber length**, indexed by **dP/dt** (the slope of ventricular pressure rise).',
    '**Preload ↑** with volume expansion, ↑ central venous pressure and a **longer diastole**; **↓** with blood loss, ↓ venous pressure and a **shorter diastole** (tachycardia). **Afterload ↑** with ↑ arterial pressure; **↓** with vasodilators or anything that lowers BP.',
    '**Frank-Starling law**: increased cardiac filling (stretch) → increased force of contraction to eject the extra volume. Consequence: **volume into the heart = volume out**, which keeps **RV and LV outputs matched** over successive beats.',
    'Five cellular bases: (1) **myofilament overlap** (the heart rests **below optimal length**, on the ascending limb; it is protected from overstretch); (2) **↑ myofilament Ca²⁺ sensitivity** with stretch (**most important**); (3) **narrower lattice spacing** (actin and myosin drawn closer); (4) **titin and passive tension** (stretched titin reorients "inactive" myosin heads); (5) **titin rotation** (twisting exposes new binding domains).',
    '**Cardiac function curves**: SV or CO rises with filling pressure (CVP/RAP/LVEDP). **Preload moves along a curve**; **↑ contractility (β₁ agonists) or ↓ afterload shifts the curve up**; ↓ contractility (failure) or ↑ afterload shifts it down. On PV loops, ↑ preload widens the loop to the right at an unchanged ESV (↑ SV).',
  ],
  sections: [
    {
      id: 'definitions',
      title: 'Systole, diastole, preload, afterload and contractility',
      nodes: [
        { type: 'slide', n: 4, caption: 'Two phases of the cardiac cycle: at rest systole (contraction, ejection) is ~⅓ and diastole (relaxation, filling) ~⅔.', identify: ['Systole ≈ 1/3', 'Diastole ≈ 2/3', 'Contraction and ejection', 'Relaxation and filling'] },
        {
          type: 'table',
          head: ['Term', 'Definition', 'Increased by', 'Decreased by'],
          rows: [
            ['**Preload**', 'End-diastolic volume that stretches the ventricle (or atrium) to its greatest dimension; **sets sarcomere length**', '**Volume expansion**, **↑ central venous pressure**, **longer diastole** (slower HR), venoconstriction', '**Blood loss**, **↓ venous pressure**, **shorter diastole** (tachycardia), venodilators (beyond)'],
            ['**Afterload**', 'The load the heart contracts against to eject blood (≈ **aortic/arterial pressure**)', '**↑ Arterial pressure** (hypertension, vasoconstrictors), aortic stenosis', '**Vasodilators**, any BP-lowering event'],
            ['**Contractility (inotropy)**', 'Intrinsic strength of contraction **at a given fiber length**; tracks peak cytosolic Ca²⁺', 'β₁ agonists, sympathetic drive, digoxin, ↑ HR (treppe)', 'Heart failure, ischemia, acidosis, β-blockers, non-DHP CCBs'],
          ],
        },
        { type: 'slide', n: 7, caption: 'Preload (venous return) feeds the pumping heart; afterload opposes ejection; vascular function and cardiac function meet at the heart.', identify: ['Preload', 'Pumping heart', 'Afterload', 'Vascular function', 'Cardiac function'] },
        {
          type: 'list',
          items: [
            '**What is contractility?** The ability of the myocardium to generate pressure quickly. It is measured as **dP/dt**: the change in ventricular pressure per unit time (the **slope of the pressure upstroke** during isovolumetric contraction).',
            '**↑ Contractility** → steeper dP/dt and higher peak pressure. **↓ Contractility (failure)** → flatter dP/dt and lower peak pressure.',
            'Circuit effectiveness depends on cardiac contractility: the heart must eject whatever the veins return.',
          ],
        },
        { type: 'slide', n: 13, caption: 'dP/dt = rate of ventricular pressure rise: normal, increased contractility (steep, higher peak) and decreased contractility (failure: shallow, lower peak).', identify: ['Normal', 'Increased contractility', 'Decreased contractility (failure)', 'dP/dt slope'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Better indices of contractility (beyond lecture)',
          items: [
            '**Ejection fraction** (SV/EDV): the clinical index (normal 55–70%); load-dependent.',
            '**End-systolic pressure–volume relationship (ESPVR)** slope (**Ees**): the most load-independent index; steeper = ↑ contractility (see the PV-loop lecture).',
            '**dP/dtmax** depends somewhat on preload, so it is best compared at the same EDV.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'frank-starling',
      title: 'The Frank-Starling law',
      nodes: [
        {
          type: 'list',
          items: [
            'Described by **Otto Frank** (isolated frog heart, 1890s) and **Ernest Starling** (heart–lung preparation, 1914): **stroke volume rises with ventricular stretch (filling)**.',
            '**Simple implication**: increased cardiac filling volume causes an **increased contractile response to clear** that volume.',
            'This means **volume into the heart = volume out**: "always."',
          ],
        },
        { type: 'slide', n: 16, caption: 'Frank-Starling mechanism: stroke volume rises with ventricular stretch.', identify: ['Stroke volume', 'Stretch (preload)'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why "volume in = volume out" matters: matching the two ventricles',
          text: 'The RV and LV are in series. If the RV pumps even **1% more** than the LV for a few minutes, liters would shift into the lungs (pulmonary edema). Frank-Starling prevents this automatically: extra RV output → more LV filling → more LV stretch → more LV output, within a few beats. It also explains why venous return determines CO in a healthy heart: the heart pumps out what comes in.',
        },
        {
          type: 'callout',
          variant: 'note',
          title: '"Always" means over a few beats',
          text: 'Beat-to-beat, the two ventricles’ outputs differ transiently: with **inspiration**, RV filling and SV rise while LV filling and SV fall slightly (blood pools in the expanding pulmonary vessels), then reverse on expiration. Frank-Starling equalizes them over several beats, so "in = out" is true on average, not for every single beat (beyond).',
        },
      ],
    },
    {
      id: 'basis',
      title: 'The cellular basis of the Frank-Starling effect',
      nodes: [
        { type: 'svg', title: 'Length–tension and filament overlap', svg: lengthSvg },
        {
          type: 'table',
          head: ['Mechanism', 'What stretch does', 'Notes'],
          rows: [
            ['**1. Myofilament overlap**', 'Moves sarcomeres from short (~1.9 µm; thin filaments overlap and interfere) toward **optimal (~2.2 µm)**, where all heads can bind', 'Cardiac muscle normally works on the **ascending limb**; titin and the stiff ECM prevent overstretch (no descending limb in vivo)'],
            ['**2. Myofilament Ca²⁺ sensitivity**', '**Left-shifts the force–pCa curve**: less Ca²⁺ needed for the same force', '**Length-dependent activation**; quantitatively the **most important** mechanism (beyond)'],
            ['**3. Lattice spacing**', 'Stretched myocytes become thinner (constant volume), drawing **actin and myosin closer**', 'Enhances the rate of cross-bridge formation'],
            ['**4. Titin and passive tension**', 'Stretched titin strains the thick filament and **reorients "inactive" myosin heads** (lying parallel to the backbone) perpendicular, ready to bind', 'Titin also provides most of the passive (diastolic) stiffness'],
            ['**5. Titin rotation**', 'Titin wound around the filaments **twists** with stretch, tilting actin and **exposing fresh binding domains**', 'Emerging evidence'],
          ],
        },
        { type: 'slide', n: 20, caption: 'Sarcomere structure: thin filaments anchored at Z-lines, thick filaments at the M-line, titin spanning from Z-line to M-line (extensible spring region).', identify: ['Z-line', 'M-line', 'Thin filament', 'Thick filament', 'Titin (extensible spring)'] },
        { type: 'slide', n: 21, caption: 'Length–tension curves: cardiac muscle works on the ascending limb (short lengths); skeletal muscle operates across the plateau and descending limb.', identify: ['Skeletal', 'Cardiac', 'Optimal sarcomere length', 'Sarcomere length (related to preload)'] },
        { type: 'slide', n: 26, caption: 'At short length some myosin and actin can interact.', identify: ['Z-line', 'Actin', 'Myosin', 'Titin'] },
        { type: 'slide', n: 28, caption: 'Moderately stretched: a little less interaction between actin and myosin (past optimal).', identify: ['Reduced overlap'] },
        { type: 'slide', n: 29, caption: 'Overstretched: minimal overlap; can happen in skeletal muscle but does not in cardiac myocytes.', identify: ['No overlap'] },
        { type: 'slide', n: 32, caption: 'Force vs pCa in skinned myocytes at short vs long sarcomere length: stretch left-shifts the curve (greater Ca²⁺ sensitivity).', identify: ['Short sarcomere length', 'Long sarcomere length', 'Leftward shift = ↑ Ca²⁺ sensitivity'] },
        { type: 'slide', n: 34, caption: 'Stretch reduces lattice spacing, bringing actin and myosin closer and enhancing cross-bridging.', identify: ['Actin', 'Myosin', 'Reduced lattice spacing'] },
        { type: 'slide', n: 36, caption: 'Titin and passive tension: stretching titin reorients inactive myosin heads perpendicular to the thick filament.', identify: ['Myosin heads (parallel at rest)', 'Myosin heads (perpendicular when activated)', 'Titin strain'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Titin in disease (beyond lecture)',
          items: [
            '**Titin (TTN) truncating mutations** are the most common genetic cause of **dilated cardiomyopathy**.',
            'A shift toward stiffer titin isoforms and reduced titin phosphorylation contribute to the **high diastolic stiffness of HFpEF**.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'loops',
      title: 'Preload, afterload and stroke volume',
      nodes: [
        {
          type: 'list',
          items: [
            '**↑ Preload** (EDV): the loop extends to the right; the ventricle ejects down to about the **same ESV**, so **SV increases** (Frank-Starling).',
            '**↑ Afterload** (aortic pressure): the aortic valve opens later and the ventricle stops ejecting at a **larger ESV** → **SV decreases** while peak pressure rises.',
            '**↑ Contractility**: the ventricle ejects to a **smaller ESV** at the same EDV → **SV and EF increase**.',
          ],
        },
        { type: 'slide', n: 43, caption: 'Changes in preload on the PV loop: loops 1 → 3 have increasing EDV and the same ESV.', identify: ['ESV', 'Loop 1 (low preload)', 'Loop 3 (high preload)'] },
        { type: 'slide', n: 44, caption: 'Shaded loop 1: low preload, smaller stroke volume (width).', identify: ['ESV', 'Stroke volume (width)'] },
        {
          type: 'table',
          head: ['Change', 'EDV', 'ESV', 'SV', 'EF'],
          rows: [
            ['**↑ Preload**', '↑', '≈', '**↑**', '≈ / ↑'],
            ['**↑ Afterload**', '≈ (↑ over time)', '**↑**', '**↓**', '↓'],
            ['**↑ Contractility**', '≈', '**↓**', '**↑**', '**↑**'],
            ['**↓ Contractility (HFrEF)**', '↑ (compensatory)', '**↑↑**', '↓', '**↓↓**'],
          ],
        },
      ],
    },
    {
      id: 'function-curves',
      title: 'Cardiac function curves',
      nodes: [
        {
          type: 'list',
          items: [
            'The **cardiac function (Frank-Starling) curve** plots **cardiac output (or SV)** against a filling pressure (**central venous / right atrial pressure**, or LVEDP).',
            '**Increased venous pressure increases cardiac filling and ventricular stretch, and thus force of contraction**: an effective Frank-Starling response, volume in = volume out.',
            'The curve **plateaus** at high filling pressures (the ventricle cannot be stretched further; pericardium and titin limit filling).',
            'A **β₁ agonist** (↑ contractility) shifts the curve **up**: more CO at every CVP. **Decreased contractility** shifts it **down**.',
          ],
        },
        { type: 'slide', n: 48, caption: 'Cardiac function curve: cardiac output rises with central venous pressure and then plateaus.', identify: ['Cardiac output (L/min)', 'Central venous pressure (mmHg)', 'Plateau'] },
        { type: 'slide', n: 49, caption: 'β₁ agonist effect: increased contractility shifts the cardiac function curve up; decreased contractility shifts it down.', identify: ['Increased contractility', 'Normal', 'Decreased contractility'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Frank-Starling is not a change in "contractility"',
          text: 'The slide caption says increased venous pressure increases "ventricular stretch **and contractility**." By the lecture’s own definition, contractility is **length-independent**. Stretching the muscle raises **force** by the Frank-Starling mechanism (movement **along** the curve); a true **contractility** change (β₁, digoxin, failure) **shifts** the curve. On exams: ↑ preload → ↑ SV with **unchanged contractility**; ↑ contractility → ↑ SV at the **same** preload.',
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Reading a heart failure patient on the curve (beyond lecture)',
          text: 'A failing heart sits on a **flattened, lower curve**. To maintain CO it moves far to the right (high EDV/LVEDP), at the cost of **congestion** (pulmonary edema at high LVEDP). **Diuretics** move the patient left along the flat curve (less congestion, little CO loss); **inotropes** raise the curve; **afterload reducers** also raise it. Excess diuresis on the steep part of the curve lowers CO and causes hypotension and pre-renal azotemia.',
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Preload is best defined as:',
      choices: [
        { text: 'The aortic pressure the ventricle must overcome', why: 'That is afterload.' },
        { text: 'The end-diastolic volume that stretches the ventricle and sets sarcomere length', why: 'Correct.' },
        { text: 'The rate of rise of ventricular pressure', why: 'That is dP/dt (contractility).' },
        { text: 'Heart rate × stroke volume', why: 'That is cardiac output.' },
        { text: 'The volume remaining at end-systole', why: 'That is ESV.' },
      ],
      answer: 1,
      explanation: 'Preload ≈ EDV (or end-diastolic pressure as a surrogate).',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which change DECREASES preload?',
      choices: [
        { text: 'Volume expansion with IV saline', why: 'Increases preload.' },
        { text: 'Increased central venous pressure', why: 'Increases preload.' },
        { text: 'A longer diastole', why: 'More filling time increases preload.' },
        { text: 'Tachycardia that shortens diastole', why: 'Correct. Less filling time → lower EDV.' },
        { text: 'Venoconstriction', why: 'Increases venous return and preload.' },
      ],
      answer: 3,
      explanation: 'Preload falls with blood loss, low venous pressure or a shorter diastole.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Contractility is most directly indexed in the lecture by:',
      choices: [
        { text: 'End-diastolic volume', why: 'That is preload.' },
        { text: 'dP/dt, the slope of ventricular pressure rise', why: 'Correct.' },
        { text: 'Mean arterial pressure', why: 'Indexes afterload.' },
        { text: 'Heart rate', why: 'Chronotropy, not inotropy.' },
        { text: 'Central venous pressure', why: 'Preload index.' },
      ],
      answer: 1,
      explanation: 'Increased contractility → steeper upstroke and higher peak pressure.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'The Frank-Starling law states that:',
      choices: [
        { text: 'Heart rate increases with atrial stretch', why: 'That is the Bainbridge reflex.' },
        { text: 'Increased ventricular filling increases the force of contraction and stroke volume', why: 'Correct.' },
        { text: 'Contractility increases with heart rate', why: 'That is the treppe (Bowditch) effect.' },
        { text: 'Afterload increases stroke volume', why: 'Afterload decreases SV.' },
        { text: 'Cardiac output is independent of venous return', why: 'CO matches venous return.' },
      ],
      answer: 1,
      explanation: 'Volume into the heart = volume out.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which is the most important physiological function of the Frank-Starling mechanism?',
      choices: [
        { text: 'Increasing heart rate during exercise', why: 'HR is set by the SA node and ANS.' },
        { text: 'Matching right and left ventricular outputs beat-to-beat', why: 'Correct. It prevents blood accumulating in either circuit.' },
        { text: 'Raising afterload', why: 'Unrelated.' },
        { text: 'Producing tetanus', why: 'The heart cannot tetanize.' },
        { text: 'Regulating TPR', why: 'Vascular, not cardiac.' },
      ],
      answer: 1,
      explanation: 'Series circuits require equal outputs over time.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'At normal end-diastolic volumes, cardiac sarcomeres operate:',
      choices: [
        { text: 'On the descending limb of the length–tension curve', why: 'Prevented by titin and the stiff ECM.' },
        { text: 'Exactly at optimal length, like resting skeletal muscle', why: 'That describes skeletal muscle.' },
        { text: 'On the ascending limb, below optimal length', why: 'Correct. Stretch therefore increases force.' },
        { text: 'Beyond 3.5 µm', why: 'Far too long.' },
        { text: 'Independently of length', why: 'Force is length-dependent.' },
      ],
      answer: 2,
      explanation: 'Resting ~1.9 µm; optimal ~2.2 µm.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which cellular mechanism is considered the most important contributor to the Frank-Starling effect?',
      choices: [
        { text: 'Increased heart rate', why: 'Not a length effect.' },
        { text: 'Increased myofilament Ca²⁺ sensitivity with stretch (length-dependent activation)', why: 'Correct.' },
        { text: 'Increased L-type Ca²⁺ channel density', why: 'Not acute.' },
        { text: 'Decreased titin stiffness', why: 'Titin stiffness contributes by strain, not reduction.' },
        { text: 'Increased sympathetic tone', why: 'That changes contractility.' },
      ],
      answer: 1,
      explanation: 'Stretch left-shifts the force–pCa curve.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Stretching a cardiac myocyte reduces myofilament lattice spacing, which:',
      choices: [
        { text: 'Moves actin and myosin farther apart', why: 'Closer, not farther.' },
        { text: 'Draws actin and myosin closer, enhancing cross-bridge formation', why: 'Correct.' },
        { text: 'Inactivates troponin C', why: 'No.' },
        { text: 'Lowers Ca²⁺ sensitivity', why: 'Raises it.' },
        { text: 'Lengthens the A band', why: 'The A band is constant.' },
      ],
      answer: 1,
      explanation: 'Myocytes keep constant volume, so they thin as they lengthen.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'On a cardiac function curve (CO vs CVP), a β₁ agonist:',
      choices: [
        { text: 'Moves the operating point to the right along the same curve', why: 'That is ↑ preload.' },
        { text: 'Shifts the curve upward', why: 'Correct. Positive inotropy.' },
        { text: 'Shifts the curve downward', why: 'Decreased contractility.' },
        { text: 'Has no effect', why: 'It increases contractility and HR.' },
        { text: 'Moves the operating point to the left along the same curve', why: 'That is ↓ preload.' },
      ],
      answer: 1,
      explanation: 'Preload moves along the curve; contractility shifts it.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'An acute increase in afterload with unchanged preload and contractility causes:',
      choices: [
        { text: 'Increased SV and decreased ESV', why: 'Reversed.' },
        { text: 'Decreased SV and increased ESV', why: 'Correct. The ventricle stops ejecting earlier, at a higher pressure.' },
        { text: 'Increased EF', why: 'EF falls.' },
        { text: 'Decreased peak ventricular pressure', why: 'Peak pressure rises.' },
        { text: 'No change in SV', why: 'SV falls.' },
      ],
      answer: 1,
      explanation: 'Afterload is a negative influence on SV.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'On a PV loop, increasing preload alone (same contractility and afterload) causes:',
      choices: [
        { text: 'A narrower loop at a lower EDV', why: 'That is decreased preload.' },
        { text: 'A wider loop extending to a larger EDV with roughly the same ESV', why: 'Correct. SV rises.' },
        { text: 'A taller loop with larger ESV', why: 'That is increased afterload.' },
        { text: 'A loop shifted left to a smaller ESV', why: 'That is increased contractility.' },
        { text: 'No change in loop width', why: 'Width = SV, which rises.' },
      ],
      answer: 1,
      explanation: 'Frank-Starling: ↑ EDV → ↑ SV.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Why does cardiac muscle not operate on the descending limb of the length–tension curve?',
      choices: [
        { text: 'It lacks titin', why: 'Cardiac titin is abundant and stiff.' },
        { text: 'High passive stiffness from titin and the extracellular matrix (and pericardium) limits stretch', why: 'Correct.' },
        { text: 'It has no thick filaments', why: 'It does.' },
        { text: 'It tetanizes when overstretched', why: 'The heart cannot tetanize.' },
        { text: 'Its sarcomeres are shorter than skeletal sarcomeres at all times', why: 'Not the reason.' },
      ],
      answer: 1,
      explanation: 'Overstretch can happen in skeletal muscle but not in cardiac myocytes.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 34-year-old man loses 1 L of blood from a femoral laceration. His CVP falls from 6 to 1 mmHg and his stroke volume falls from 75 to 50 mL. Contractility and TPR are unchanged by assumption. Which explains the fall in SV?',
      choices: [
        { text: 'Decreased contractility', why: 'Stipulated unchanged.' },
        { text: 'Reduced preload: less filling moves the ventricle down the Frank-Starling curve', why: 'Correct.' },
        { text: 'Increased afterload', why: 'TPR unchanged; BP likely lower.' },
        { text: 'Increased heart rate lengthening diastole', why: 'Tachycardia shortens diastole.' },
        { text: 'Overstretch of sarcomeres', why: 'Sarcomeres are shorter, not longer.' },
      ],
      answer: 1,
      explanation: 'Treat with volume: restoring preload restores SV along the same curve.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 62-year-old woman with HFrEF (EF 25%) has orthopnea and crackles; LVEDP is 28 mmHg. After IV furosemide, LVEDP falls to 18 mmHg and her dyspnea improves, while her cardiac output barely changes. Why did CO stay nearly the same?',
      choices: [
        { text: 'She was on the flat part of a depressed Frank-Starling curve, so reducing preload relieved congestion with little loss of SV', why: 'Correct.' },
        { text: 'Furosemide increased contractility', why: 'It is not an inotrope.' },
        { text: 'Furosemide increased afterload', why: 'Not the mechanism.' },
        { text: 'Her heart operates on the descending limb', why: 'The heart does not operate there.' },
        { text: 'Preload has no effect on SV', why: 'It does, but less so on the flat part.' },
      ],
      answer: 0,
      explanation: 'Overdiuresis onto the steep part would lower CO.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 70-year-old man in cardiogenic shock starts dobutamine. At the same LVEDP, his stroke volume rises from 35 to 55 mL and his ventricular dP/dt increases. How is this represented?',
      choices: [
        { text: 'Movement to the right along the same cardiac function curve', why: 'LVEDP is unchanged; that would require more preload.' },
        { text: 'An upward shift of the cardiac function curve (positive inotropy)', why: 'Correct. β₁ → cAMP → PKA → more Ca²⁺.' },
        { text: 'A downward shift', why: 'SV increased.' },
        { text: 'Increased afterload', why: 'Would lower SV.' },
        { text: 'The Frank-Starling mechanism', why: 'Preload did not change.' },
      ],
      answer: 1,
      explanation: 'Contractility is the length-independent component.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 25-year-old athlete’s heart rate rises from 60 to 180 bpm during maximal exercise. Which effect on preload does the higher rate have by itself?',
      choices: [
        { text: 'Preload increases because diastole lengthens', why: 'Diastole shortens.' },
        { text: 'Preload tends to fall because diastole (filling time) shortens', why: 'Correct. Exercise maintains EDV through venoconstriction and the muscle pump.' },
        { text: 'Preload is unaffected by heart rate', why: 'Filling time matters.' },
        { text: 'Preload doubles', why: 'Not by itself.' },
        { text: 'Preload falls because afterload rises', why: 'Not the mechanism.' },
      ],
      answer: 1,
      explanation: 'Shorter diastole decreases preload; venous return mechanisms compensate.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 58-year-old man with severe untreated hypertension (BP 210/120) has an echocardiogram showing a slightly reduced stroke volume and a higher end-systolic volume than at his previous visit, with unchanged EDV. Which best explains this?',
      choices: [
        { text: 'Increased afterload: the ventricle stops ejecting earlier, leaving a larger ESV', why: 'Correct.' },
        { text: 'Increased preload', why: 'EDV is unchanged.' },
        { text: 'Increased contractility', why: 'Would lower ESV.' },
        { text: 'Lower aortic pressure', why: 'Pressure is high.' },
        { text: 'Volume overload', why: 'EDV unchanged.' },
      ],
      answer: 0,
      explanation: 'Afterload reduction would raise SV.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 31-year-old man with familial dilated cardiomyopathy carries a truncating mutation in a giant sarcomeric protein that spans from the Z-disc to the M-line and acts as a molecular spring. Which protein, and which Frank-Starling mechanism depends on it?',
      choices: [
        { text: 'Titin; passive tension and stretch-induced recruitment of myosin heads', why: 'Correct. TTN truncations are the most common genetic cause of DCM.' },
        { text: 'Troponin C; Ca²⁺ binding', why: 'Not a giant spring protein.' },
        { text: 'Dystrophin; membrane anchoring', why: 'Links cytoskeleton to the membrane (DMD cardiomyopathy).' },
        { text: 'Myosin binding protein C; HCM', why: 'Associated with hypertrophic cardiomyopathy.' },
        { text: 'Phospholamban; SERCA regulation', why: 'Not a sarcomeric spring.' },
      ],
      answer: 0,
      explanation: 'Titin provides passive tension and contributes to length-dependent activation.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'During a stress test, a 50-year-old woman’s stroke volume rises from 70 to 95 mL at a similar EDV, and her peak dP/dt doubles. Which most likely produced this change?',
      choices: [
        { text: 'Frank-Starling mechanism', why: 'EDV is similar.' },
        { text: 'Sympathetic β₁ stimulation increasing contractility', why: 'Correct. Smaller ESV at the same EDV.' },
        { text: 'Decreased venous return', why: 'Would lower SV.' },
        { text: 'Increased afterload', why: 'Would lower SV.' },
        { text: 'Vagal stimulation', why: 'Negligible ventricular inotropic effect.' },
      ],
      answer: 1,
      explanation: 'Contractility changes SV at a fixed preload.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 45-year-old man with massive pulmonary embolism has an acutely dilated right ventricle (high RV preload) but a small, underfilled left ventricle and hypotension. Why doesn’t the RV’s Frank-Starling response maintain left-sided output?',
      choices: [
        { text: 'The RV faces an enormous afterload (obstructed pulmonary circulation), so its SV falls despite stretch; less blood reaches the LV, whose preload falls', why: 'Correct.' },
        { text: 'The LV has increased contractility', why: 'Irrelevant to its filling.' },
        { text: 'Frank-Starling does not exist in the RV', why: 'It does.' },
        { text: 'The RV is on the descending limb of its length–tension curve', why: 'The key issue is afterload.' },
        { text: 'Pulmonary embolism increases LV preload', why: 'It decreases LV preload.' },
      ],
      answer: 0,
      explanation: 'Afterload is a negative influence, especially on a thin-walled RV; ventricular interdependence (septal shift) worsens LV filling.',
      omm: false,
      beyondLecture: true,
    },
  ],
};
