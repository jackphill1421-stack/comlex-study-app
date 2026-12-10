// Source: FMM2/Physiology_export (1).zip › Pressure volume loops.pptx — Robert A. Johnson, PhD FAHA (42 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const loopSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A normal left ventricular pressure-volume loop. Point A: mitral valve opens at end-systolic volume (about 50 mL) and filling begins; B: ventricle fully relaxed as the atrium contracts; C: mitral valve closes at end-diastolic volume (about 120 mL). C to D is isovolumetric contraction (vertical line); D: aortic valve opens at about 80 mmHg, which corresponds to diastolic blood pressure. D to E to F is ejection; E is peak pressure, about systolic blood pressure. F: aortic valve closes; F to A is isovolumetric relaxation. Loop width is stroke volume, area is stroke work. The end-systolic pressure-volume relationship (ESPVR) line passes through F; its slope indexes contractility. The end-diastolic pressure-volume relationship (EDPVR) curve along the bottom reflects ventricular compliance.">
<style>
.pq-t{fill:var(--ink);font-size:13px;font-weight:700}
.pq-n{fill:var(--ink);font-size:12px;font-weight:700}
.pq-s{fill:var(--muted);font-size:10.5px}
.pq-p{fill:var(--c1);font-size:13px;font-weight:700}
</style>
<defs><marker id="pq-ar" viewBox="0 0 8 8" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--ink)"/></marker></defs>
<text class="pq-t" x="225" y="20" text-anchor="middle">Left ventricular pressure–volume loop</text>
<line x1="70" y1="36" x2="70" y2="270" stroke="var(--line)"/>
<line x1="70" y1="270" x2="390" y2="270" stroke="var(--line)"/>
<g class="pq-s" text-anchor="end"><text x="64" y="274">0</text><text x="64" y="146">80</text><text x="64" y="82">120</text></g>
<g class="pq-s" text-anchor="middle"><text x="147" y="284">50</text><text x="256" y="284">120</text><text x="380" y="284">200</text></g>
<text class="pq-s" x="225" y="300" text-anchor="middle">LV volume (mL)</text>
<text class="pq-s" x="46" y="150" text-anchor="middle" transform="rotate(-90 46 150)">LV pressure (mmHg)</text>
<path d="M147,257 C165,262 200,262 256,251 L256,142 C240,95 225,78 209,75 C185,74 160,90 147,110 Z" fill="var(--fill2)" stroke="var(--c2)" stroke-width="3"/>
<text class="pq-s" x="200" y="190" text-anchor="middle">area = stroke work</text>
<line x1="85" y1="270" x2="168" y2="58" stroke="var(--c1)" stroke-width="2" stroke-dasharray="6 4"/>
<text class="pq-s" x="76" y="46">ESPVR (slope = contractility)</text>
<path d="M70,268 C150,262 230,254 280,240 C320,226 350,200 372,158" fill="none" stroke="var(--c3)" stroke-width="2" stroke-dasharray="6 4"/>
<text class="pq-s" x="300" y="176">EDPVR</text>
<text class="pq-s" x="300" y="189">(compliance)</text>
<g class="pq-p"><text x="134" y="262">A</text><text x="186" y="254">B</text><text x="262" y="262">C</text><text x="262" y="142">D</text><text x="205" y="68">E</text><text x="132" y="108">F</text></g>
<line x1="147" y1="312" x2="254" y2="312" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#pq-ar)"/>
<line x1="256" y1="312" x2="149" y2="312" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#pq-ar)"/>
<text class="pq-n" x="201" y="326" text-anchor="middle">stroke volume (width)</text>
<rect x="410" y="34" width="250" height="276" rx="8" fill="var(--paper)" stroke="var(--line)"/>
<text class="pq-n" x="424" y="54">Events</text>
<text class="pq-s" x="424" y="70">A  MV opens (end of isovol. relaxation)</text>
<text class="pq-s" x="424" y="84">A→C filling; B = atrial contraction</text>
<text class="pq-s" x="424" y="98">C  MV closes at EDV (S1)</text>
<text class="pq-s" x="424" y="112">C→D isovolumetric contraction</text>
<text class="pq-s" x="424" y="126">D  AoV opens ≈ diastolic BP</text>
<text class="pq-s" x="424" y="140">E  peak pressure ≈ systolic BP</text>
<text class="pq-s" x="424" y="154">F  AoV closes at ESV (S2)</text>
<text class="pq-s" x="424" y="168">F→A isovolumetric relaxation</text>
<text class="pq-n" x="424" y="194">Read off the loop</text>
<text class="pq-s" x="424" y="210">SV = EDV − ESV (width)</text>
<text class="pq-s" x="424" y="224">EF = SV ÷ EDV</text>
<text class="pq-s" x="424" y="238">Stroke work ≈ area inside</text>
<text class="pq-s" x="424" y="252">Height of F ↑ → afterload hint</text>
<text class="pq-s" x="424" y="266">ESPVR slope ↑ → contractility ↑</text>
<text class="pq-s" x="424" y="280">Steeper EDPVR → stiff ventricle</text>
<text class="pq-s" x="424" y="294">No time axis (HR not shown)</text>
</svg>`;

const shiftSvg = `
<svg viewBox="0 0 680 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three PV-loop shifts compared with a baseline loop (dashed). Increased preload: the loop extends to a larger end-diastolic volume but ends at the same end-systolic volume, so stroke volume and stroke work increase. Increased afterload: the aortic valve opens at a higher pressure, the loop is taller, ejection stops at a larger end-systolic volume on the same ESPVR line, and stroke volume falls. Increased contractility: the ESPVR line becomes steeper, the ventricle ejects to a smaller end-systolic volume, and stroke volume and ejection fraction rise.">
<style>
.pm-t{fill:var(--ink);font-size:12px;font-weight:700}
.pm-s{fill:var(--muted);font-size:10.5px}
</style>
<g stroke="var(--line)"><line x1="40" y1="60" x2="40" y2="220"/><line x1="40" y1="220" x2="210" y2="220"/><line x1="260" y1="60" x2="260" y2="220"/><line x1="260" y1="220" x2="430" y2="220"/><line x1="480" y1="60" x2="480" y2="220"/><line x1="480" y1="220" x2="650" y2="220"/></g>
<text class="pm-t" x="125" y="30" text-anchor="middle">↑ Preload</text>
<text class="pm-t" x="345" y="30" text-anchor="middle">↑ Afterload</text>
<text class="pm-t" x="565" y="30" text-anchor="middle">↑ Contractility</text>
<g fill="none" stroke="var(--muted)" stroke-width="2" stroke-dasharray="5 4">
<path d="M85,210 C98,214 121,214 148,206 L148,124 C141,88 134,76 121,76 C98,76 88,86 85,100 Z"/>
<path d="M305,210 C318,214 341,214 368,206 L368,124 C361,88 354,76 341,76 C318,76 308,86 305,100 Z"/>
<path d="M525,210 C538,214 561,214 588,206 L588,124 C581,88 574,76 561,76 C538,76 528,86 525,100 Z"/>
</g>
<g stroke="var(--c1)" stroke-width="1.5" stroke-dasharray="3 3"><line x1="49" y1="220" x2="96" y2="64"/><line x1="269" y1="220" x2="318" y2="56"/><line x1="489" y1="220" x2="536" y2="64"/></g>
<line x1="489" y1="220" x2="516" y2="46" stroke="var(--c1)" stroke-width="2"/>
<path d="M85,210 C98,214 148,214 175,201 L175,124 C168,83 148,71 134,71 C98,71 88,86 85,100 Z" fill="none" stroke="var(--c2)" stroke-width="3"/>
<path d="M323,210 C336,214 341,214 368,206 L368,88 C361,58 364,46 350,46 C336,46 326,44 323,58 Z" fill="none" stroke="var(--c2)" stroke-width="3"/>
<path d="M507,210 C520,214 561,214 588,206 L588,124 C581,78 566,66 552,66 C520,66 510,86 507,100 Z" fill="none" stroke="var(--c2)" stroke-width="3"/>
<text class="pm-s" x="125" y="244" text-anchor="middle">EDV ↑ · ESV same</text>
<text class="pm-s" x="125" y="258" text-anchor="middle">SV ↑ · stroke work ↑↑</text>
<text class="pm-s" x="125" y="272" text-anchor="middle">(Frank-Starling)</text>
<text class="pm-s" x="345" y="244" text-anchor="middle">AoV opens higher · ESV ↑</text>
<text class="pm-s" x="345" y="258" text-anchor="middle">SV ↓ · SBP ↑ · same ESPVR</text>
<text class="pm-s" x="345" y="272" text-anchor="middle">area ~ same, O₂ demand ↑ (beyond)</text>
<text class="pm-s" x="565" y="244" text-anchor="middle">ESPVR steeper · ESV ↓</text>
<text class="pm-s" x="565" y="258" text-anchor="middle">SV ↑ · EF ↑</text>
<text class="pm-s" x="565" y="272" text-anchor="middle">(β₁ agonists, digoxin)</text>
<text class="pm-s" x="340" y="288" text-anchor="middle">Dashed gray = baseline loop · red dashed/solid = ESPVR · blue = new loop</text>
</svg>`;

export default {
  summary: [
    'A **pressure–volume (PV) loop** plots **LV pressure against LV volume** through one cycle; it has **no time axis**. **A** = mitral valve opens → **A→C filling** (**B** = full relaxation as the atrium contracts) → **C** = mitral closes at **EDV** → **C→D isovolumetric contraction** → **D** = aortic valve opens (pressure ≈ **diastolic BP**) → **D→E→F ejection** (**E** ≈ **systolic BP**) → **F** = aortic valve closes at **ESV** → **F→A isovolumetric relaxation**.',
    'Read a loop for: **systolic and diastolic pressures** (E and D), **stroke volume** (width = EDV − ESV), **residual volume** (ESV), **ejection fraction** (SV/EDV), **afterload hints** (a higher pressure at aortic closing, F) and the **general shape**.',
    '**Cardiac work** (stroke work) = the **area inside the loop**: the energy converted into volume ejection and pressure generation; work is directly related to **energy (ATP/O₂) demand**. **Cardiac power** = work per unit time. **Cardiac efficiency** = work output ÷ energy expended. **Cardiac index** = CO normalized to body size.',
    '**↑ Preload** widens the loop to the right with the same ESV: **↑ SV** and **dramatically ↑ work**. **↑ Afterload** makes the loop taller with a larger ESV along the same **ESPVR**: **↓ SV** and ↑ systolic pressure; the lecture teaches that loop area (work) changes little, the body’s "cheap" quick fix that actually **lowers cardiac output**. **↑ Contractility** steepens the ESPVR: smaller ESV, ↑ SV and EF.',
    'Pathologic loops: **HFrEF (systolic failure)**: loop shifted right, narrow, low pressure, low EF (failing contractility). **HFpEF (diastolic failure)**: small loop with a **steep EDPVR** (stiff ventricle, high filling pressure, preserved EF). **Aortic regurgitation**: huge EDV, wide loop, **no isovolumetric phases**. **Aortic stenosis**: very **tall** loop (high LV systolic pressure), often small SV.',
  ],
  sections: [
    {
      id: 'events',
      title: 'Locating the events of the cardiac cycle on a PV loop',
      nodes: [
        { type: 'svg', title: 'Normal LV pressure–volume loop', svg: loopSvg },
        {
          type: 'table',
          head: ['Point / segment', 'Event', 'Valves'],
          rows: [
            ['**A**', 'Atrial pressure exceeds ventricular pressure → **mitral valve opens**; initial filling of the still-relaxing ventricle', 'MV opens'],
            ['**A → B**', 'Rapid filling as the ventricle finishes relaxing', 'MV open, AoV closed'],
            ['**B**', 'Ventricle **fully relaxed**; continues to fill as the **atrium contracts**', 'MV open'],
            ['**C**', '**Onset of ventricular contraction**: LV pressure exceeds atrial pressure → **mitral valve closes** (EDV)', 'MV closes'],
            ['**C → D**', '**Isovolumetric contraction**: pressure builds rapidly, volume unchanged (has not yet exceeded aortic pressure)', 'All closed'],
            ['**D**', 'LV pressure high enough to **open the aortic valve**; pressure here ≈ **diastolic blood pressure**', 'AoV opens'],
            ['**D → E → F**', '**Ejection**; **E** = peak ventricular/aortic pressure ≈ **systolic blood pressure**; after E the pressure falls with the start of relaxation', 'AoV open'],
            ['**F**', '**Aortic valve closes** (ESV)', 'AoV closes'],
            ['**F → A**', '**Isovolumetric relaxation**: both valves closed until LV pressure drops below LA pressure', 'All closed'],
          ],
        },
        { type: 'slide', n: 5, caption: 'PV loop terms: MV (mitral valve), AV (aortic valve), ESV, EDV, SV; red = ventricular systole.', identify: ['ESV', 'EDV', 'SV', 'MV opening/closing', 'AV opening/closing'] },
        { type: 'slide', n: 6, caption: 'Point A: atrial pressure exceeds ventricular pressure, the mitral valve opens and filling begins.', identify: ['Point A', 'MV opening'] },
        { type: 'slide', n: 10, caption: 'Point D: LV pressure opens the aortic valve; the pressure at D corresponds to diastolic blood pressure.', identify: ['Point D', 'AV opening', 'Diastolic blood pressure'] },
        { type: 'slide', n: 13, caption: 'F → A: isovolumetric relaxation until LV pressure falls below LA pressure and the mitral valve reopens (A).', identify: ['Point F', 'Isovolumetric relaxation', 'Point A'] },
      ],
    },
    {
      id: 'analysis',
      title: 'Analyzing a PV loop',
      nodes: [
        {
          type: 'list',
          items: [
            '**Systolic and diastolic pressures**: E ≈ systolic; D ≈ diastolic (aortic valve opening pressure).',
            '**Stroke volume**: the **width** of the loop (EDV − ESV).',
            '**Residual volume**: the **ESV** at the left edge of the loop (the volume not ejected).',
            '**Ejection fraction**: SV ÷ EDV.',
            '**Afterload hints**: the **pressure at aortic valve closing (F)**; an increase suggests an afterload effect.',
            '**General shape**: "funny-looking" loops point to valve disease or failure (see pathology).',
          ],
        },
        { type: 'slide', n: 16, caption: 'Look for systolic (E) and diastolic (D, aortic opening) pressures.', identify: ['E: systolic pressure', 'D: aortic valve opening (diastolic pressure)'] },
        { type: 'slide', n: 19, caption: 'Look for the ejection fraction: SV (width) relative to EDV.', identify: ['ESV', 'EDV', 'SV'] },
        { type: 'slide', n: 20, caption: 'Look for the pressure at aortic valve closing: an increase suggests an afterload effect.', identify: ['F: aortic valve closing pressure'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Worked example',
          items: [
            'EDV 150 mL, ESV 50 mL → **SV = 100 mL**, **EF = 100/150 = 67%**.',
            'Aortic valve opens at 78 mmHg (DBP), peak 124 mmHg (SBP) → BP ≈ 124/78.',
            'If HR is 70, CO = 100 × 70 = 7 L/min (the loop itself cannot give HR).',
          ],
        },
      ],
    },
    {
      id: 'work',
      title: 'Cardiac work, power and efficiency',
      nodes: [
        {
          type: 'table',
          head: ['Term', 'Definition (lecture)', 'Notes'],
          rows: [
            ['**Cardiac (stroke) work**', 'The energy the heart converts to **volume ejection and pressure generation**', '≈ **area of the PV loop**; directly related to **energy (ATP) demand**'],
            ['**Cardiac power**', 'Rate of cardiac work (**work per unit time**)', 'Stroke work × HR'],
            ['**Cardiac efficiency**', 'Ratio of **work output to energy expended**', 'Lecture: ~5–10% (see note)'],
            ['**Cardiac index**', 'Cardiac output normalized to body size', 'Lecture: CO/weight (see note)'],
          ],
        },
        { type: 'slide', n: 23, caption: 'Cardiac work is the area of the PV loop; work is directly related to energy (ATP) demand. Cardiac power, efficiency and index defined.', identify: ['Work (loop area)', 'Cardiac power', 'Cardiac efficiency', 'Cardiac index'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Two definitions to correct',
          items: [
            '**Cardiac index = CO ÷ body surface area (m²)**, not body weight. Normal **~2.5–4.0 L/min/m²**; a CI < 2.2 with high wedge pressure defines cardiogenic shock (beyond).',
            '**Cardiac efficiency** in a healthy heart is usually quoted at **~20–25%**; values of **5–10%** occur in **failing** hearts (Guyton). The rest of the O₂ consumed becomes heat, much of it spent on generating wall tension (beyond).',
          ],
        },
      ],
    },
    {
      id: 'load',
      title: 'Preload vs afterload vs contractility',
      nodes: [
        { type: 'svg', title: 'How preload, afterload and contractility reshape the loop', svg: shiftSvg },
        {
          type: 'list',
          items: [
            '**Changes in preload**: loops 1 → 3 extend to larger EDVs and eject to the same ESV, so **SV increases**. "**Preload dramatically increases work!**"',
            'Increases in **preload** increase stroke volume **but increase the work**, generally with **greater ATP/O₂ demand**.',
            '**Changes in afterload**: loops 1 → 3 open the aortic valve at higher pressures and stop ejecting at larger ESVs along the **ESPVR**; "**afterload decreases stroke volume, no effect on work**" (the loop gets taller and narrower, so the area changes little).',
            'Lecture: increases in **afterload** raise **systolic pressure** but, alone, **minimize changes in ATP/O₂ demand**: the body’s "**cheap**" quick fix to raise BP that **actually decreases cardiac output** ("same energy/O₂ demand, but lowers cardiac ejection").',
          ],
        },
        { type: 'slide', n: 24, caption: 'Changes in preload (A: loops 1–3, larger EDV, same ESV) and in afterload (B: loops 1–3 reach the ESPVR at higher pressure and larger ESV).', identify: ['ESV', 'ESPVR', 'EDV', 'Loops 1–3'] },
        { type: 'slide', n: 27, caption: 'Preload dramatically increases work: the shaded area grows as the loop widens.', identify: ['Loop area (work) increases'] },
        { type: 'slide', n: 31, caption: 'Afterload decreases stroke volume; the shaded area (work) changes little.', identify: ['Taller, narrower loop', 'Similar area'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Afterload is NOT "free" for myocardial O₂ demand',
          text: 'External stroke work (loop area) may change little with afterload, but **myocardial O₂ consumption (MVO₂) rises substantially**, because MVO₂ tracks **wall tension** (Laplace: T ∝ P × r) and the **pressure–volume area** (stroke work **plus** the potential energy stored at end-systole), not loop area alone. **Pressure work is energetically expensive; volume work is comparatively cheap.** That is why **hypertension and aortic stenosis cause angina and LV hypertrophy**, and why **afterload reduction** (and β-blockade) lowers O₂ demand. For COMLEX/USMLE: ↑ afterload → ↑ MVO₂. The main determinants of MVO₂ are **wall tension (afterload > preload), heart rate and contractility** (beyond).',
        },
        {
          type: 'table',
          head: ['Change', 'EDV', 'ESV', 'SV', 'SBP', 'Loop area', 'MVO₂'],
          rows: [
            ['**↑ Preload**', '**↑**', '≈', '**↑**', '↑ slightly', '**↑↑**', '↑ (modest per unit work)'],
            ['**↑ Afterload**', '≈', '**↑**', '**↓**', '**↑**', '≈', '**↑↑** (beyond)'],
            ['**↑ Contractility**', '≈', '**↓**', '**↑**', '↑', '↑', '↑'],
            ['**↓ Contractility (HFrEF)**', '↑', '**↑↑**', '↓', '↓', '↓', 'Per beat ↓; wall tension ↑ (dilated)'],
          ],
        },
      ],
    },
    {
      id: 'pathology',
      title: 'Recognizing pathological PV loops',
      nodes: [
        { type: 'slide', n: 36, caption: 'Types of heart failure: normal, systolic failure (dilated, weakened pump) and diastolic failure (thickened or stiff walls, abnormal relaxation).', identify: ['Normal', 'Systolic heart failure (dilated)', 'Diastolic heart failure (thickened)'] },
        { type: 'slide', n: 37, caption: 'Systolic heart failure (HFrEF): failing contractility; the loop shifts right with a lower ESPVR and a narrower width.', identify: ['Normal loop', 'Systolic failure loop', 'Reduced ESPVR slope'] },
        { type: 'slide', n: 38, caption: 'Diastolic heart failure (HFpEF): failure of filling; a steeper EDPVR raises filling pressure for a smaller EDV.', identify: ['Normal loop', 'Diastolic failure loop', 'Steeper EDPVR'] },
        { type: 'slide', n: 39, caption: 'Aortic regurgitation: the leaky valve lets blood back into the LV in diastole; very large EDV, wide loop, no true isovolumetric phases.', identify: ['Leaking aortic valve', 'Large EDV', 'Absent isovolumetric relaxation'] },
        { type: 'slide', n: 40, caption: 'Aortic stenosis: a very tall loop (LV must generate high pressure to eject).', identify: ['Stenotic aortic valve', 'Very high LV systolic pressure'] },
        { type: 'slide', n: 41, caption: 'Comparison of LV PV loops: A normal, B mitral stenosis, C aortic stenosis, D chronic mitral regurgitation, E chronic aortic regurgitation.', identify: ['Normal', 'Mitral stenosis', 'Aortic stenosis', 'Mitral regurgitation', 'Aortic regurgitation'] },
        {
          type: 'table',
          head: ['Condition', 'Loop shape', 'Why'],
          rows: [
            ['**HFrEF (systolic)**', 'Shifted **right** (↑ EDV, ↑↑ ESV), narrow, lower peak pressure; **↓ ESPVR slope**', '**Failing contractility**; dilation compensates'],
            ['**HFpEF (diastolic)**', 'Small or normal loop, **steep EDPVR** (high filling pressure at normal EDV), normal EF', '**Stiff ventricle** (LVH, aging, ischemia)'],
            ['**Aortic stenosis**', '**Very tall** (LV systolic pressure ≫ aortic), normal/small width', 'Valve is the afterload'],
            ['**Aortic regurgitation (chronic)**', '**Very wide**, shifted right (huge EDV), **no isovolumetric relaxation** (filling begins as soon as pressure falls), high SBP, low DBP', 'Volume returns through the leaky valve during diastole'],
            ['**Mitral regurgitation (chronic)**', 'Wide, shifted right, **no isovolumetric contraction** (blood leaks back into LA as soon as contraction starts); lower peak pressure', 'Low-impedance leak into the LA'],
            ['**Mitral stenosis**', '**Small** loop shifted **left** (↓ EDV), low pressures', 'LV underfilled; the problem is upstream (LA pressure ↑)'],
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Which isovolumetric phase disappears?',
          text: '**Regurgitant valves remove the isovolumetric phase that needs that valve closed.** **Mitral regurgitation** → no isovolumetric **contraction** (the mitral valve should be closed then). **Aortic regurgitation** → no isovolumetric **relaxation** (the aortic valve should be closed then). Stenoses change the **height** (AS) or the **filling** (MS), not the closed-valve phases (beyond).',
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'On a left ventricular PV loop, the vertical line on the right side (from C to D) represents:',
      choices: [
        { text: 'Ventricular filling', why: 'Filling is the bottom segment (A → C).' },
        { text: 'Isovolumetric contraction', why: 'Correct. Both valves are closed; pressure rises at constant volume.' },
        { text: 'Ejection', why: 'The top segment (D → F).' },
        { text: 'Isovolumetric relaxation', why: 'The left vertical line (F → A).' },
        { text: 'Atrial contraction', why: 'Point B, late in filling.' },
      ],
      answer: 1,
      explanation: 'C = mitral closure; D = aortic opening.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'The pressure at which the aortic valve opens (point D) corresponds to:',
      choices: [
        { text: 'Systolic blood pressure', why: 'That is the peak (E).' },
        { text: 'Diastolic blood pressure', why: 'Correct. LV must exceed aortic diastolic pressure.' },
        { text: 'Left atrial pressure', why: 'That determines mitral opening.' },
        { text: 'Mean arterial pressure', why: 'Not a point on the loop.' },
        { text: 'End-diastolic pressure', why: 'That is point C.' },
      ],
      answer: 1,
      explanation: 'E ≈ systolic BP.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'The width of a PV loop equals:',
      choices: [
        { text: 'Ejection fraction', why: 'EF = width ÷ EDV.' },
        { text: 'Stroke volume', why: 'Correct. EDV − ESV.' },
        { text: 'Cardiac output', why: 'Needs heart rate.' },
        { text: 'End-systolic volume', why: 'The left edge.' },
        { text: 'Stroke work', why: 'That is the area.' },
      ],
      answer: 1,
      explanation: 'The loop has no time axis.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'A PV loop has EDV 160 mL and ESV 80 mL. What is the ejection fraction?',
      choices: [
        { text: '33%', why: 'Arithmetic error.' },
        { text: '50%', why: 'Correct. SV 80 ÷ EDV 160.' },
        { text: '67%', why: 'Would need ESV ≈ 53.' },
        { text: '100%', why: 'Uses SV ÷ ESV.' },
        { text: '200%', why: 'Uses EDV ÷ ESV.' },
      ],
      answer: 1,
      explanation: 'EF = (EDV − ESV)/EDV.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'The area inside the PV loop represents:',
      choices: [
        { text: 'Cardiac output', why: 'Not without heart rate.' },
        { text: 'Stroke work', why: 'Correct.' },
        { text: 'Cardiac index', why: 'CO per BSA.' },
        { text: 'Ventricular compliance', why: 'The EDPVR reflects compliance.' },
        { text: 'Ejection fraction', why: 'A ratio of volumes.' },
      ],
      answer: 1,
      explanation: 'Work is directly related to energy demand.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Cardiac index is defined as:',
      choices: [
        { text: 'Cardiac output divided by body weight', why: 'The slide says this, but CI uses body surface area.' },
        { text: 'Cardiac output divided by body surface area', why: 'Correct. Normal ~2.5–4.0 L/min/m².' },
        { text: 'Stroke volume divided by EDV', why: 'Ejection fraction.' },
        { text: 'Work per unit time', why: 'Cardiac power.' },
        { text: 'Work output divided by energy used', why: 'Efficiency.' },
      ],
      answer: 1,
      explanation: 'Indexing to BSA allows comparison between patients of different sizes.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'An increase in preload (contractility and afterload constant) changes the PV loop by:',
      choices: [
        { text: 'Increasing EDV with the same ESV, raising SV and stroke work', why: 'Correct.' },
        { text: 'Increasing ESV and decreasing SV', why: 'That is ↑ afterload.' },
        { text: 'Decreasing ESV with the same EDV', why: 'That is ↑ contractility.' },
        { text: 'Making the loop taller only', why: 'Afterload makes it taller.' },
        { text: 'Removing isovolumetric contraction', why: 'That is mitral regurgitation.' },
      ],
      answer: 0,
      explanation: 'Preload dramatically increases work.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'An acute increase in afterload changes the PV loop by:',
      choices: [
        { text: 'Widening it with the same ESV', why: 'Preload effect.' },
        { text: 'Making it taller and narrower, with a larger ESV and smaller SV', why: 'Correct.' },
        { text: 'Shifting the ESPVR to a steeper slope', why: 'Contractility effect.' },
        { text: 'Lowering systolic pressure', why: 'SBP rises.' },
        { text: 'Increasing EF', why: 'EF falls.' },
      ],
      answer: 1,
      explanation: 'End-systole lands on the same ESPVR line at a higher pressure.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'The slope of the end-systolic pressure–volume relationship (ESPVR) is an index of:',
      choices: [
        { text: 'Preload', why: 'Preload is EDV.' },
        { text: 'Ventricular compliance', why: 'EDPVR.' },
        { text: 'Contractility', why: 'Correct. A steeper ESPVR = ↑ inotropy.' },
        { text: 'Heart rate', why: 'Not shown on a PV loop.' },
        { text: 'Aortic compliance', why: 'Not directly.' },
      ],
      answer: 2,
      explanation: 'The ESPVR is relatively load-independent.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Which loop is characteristic of aortic stenosis?',
      choices: [
        { text: 'Very tall loop with high LV systolic pressure', why: 'Correct. The LV must overcome the valve gradient.' },
        { text: 'Very wide loop with no isovolumetric relaxation', why: 'Aortic regurgitation.' },
        { text: 'Small loop shifted left with low pressures', why: 'Mitral stenosis.' },
        { text: 'Wide loop with no isovolumetric contraction', why: 'Mitral regurgitation.' },
        { text: 'Loop shifted right with low ESPVR', why: 'HFrEF.' },
      ],
      answer: 0,
      explanation: 'LV systolic pressure far exceeds aortic pressure.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Diastolic heart failure (HFpEF) appears on a PV loop as:',
      choices: [
        { text: 'A reduced ESPVR slope with dilated ventricle', why: 'HFrEF.' },
        { text: 'A steep EDPVR: high filling pressures at a normal or reduced EDV, with preserved EF', why: 'Correct.' },
        { text: 'Absent isovolumetric relaxation', why: 'Aortic regurgitation.' },
        { text: 'A very tall loop', why: 'Aortic stenosis.' },
        { text: 'An enormous EDV', why: 'Volume overload states.' },
      ],
      answer: 1,
      explanation: 'A failure of cardiac filling.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Chronic aortic regurgitation produces a PV loop that:',
      choices: [
        { text: 'Lacks a true isovolumetric relaxation phase and is very wide with a large EDV', why: 'Correct. Blood flows back into the LV as soon as LV pressure falls below aortic pressure.' },
        { text: 'Lacks isovolumetric contraction', why: 'That is mitral regurgitation.' },
        { text: 'Is small and shifted left', why: 'Mitral stenosis.' },
        { text: 'Is very tall', why: 'Aortic stenosis.' },
        { text: 'Is normal', why: 'It is markedly abnormal.' },
      ],
      answer: 0,
      explanation: 'Regurgitant valves remove the isovolumetric phase that needs that valve closed.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 70-year-old woman with hypertension has an LV PV loop measured during catheterization: EDV 130 mL, ESV 100 mL, aortic valve opens at 92 mmHg, peak pressure 168 mmHg. Compared with a normal loop, which interpretation fits?',
      choices: [
        { text: 'High afterload: tall loop, large ESV and reduced SV (EF 23%)', why: 'Correct. SV = 30 mL; EF = 30/130.' },
        { text: 'High preload with normal EF', why: 'EDV is near normal; EF is low.' },
        { text: 'Increased contractility', why: 'ESV is high, not low.' },
        { text: 'Mitral stenosis', why: 'Would show a small loop shifted left with low pressures.' },
        { text: 'Normal loop', why: 'SV and EF are markedly reduced.' },
      ],
      answer: 0,
      explanation: 'BP ≈ 168/92 by the loop; afterload reduction would raise SV.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 65-year-old man with severe aortic stenosis develops exertional chest pain despite normal coronary angiography. A student argues that afterload does not change cardiac work, so his O₂ demand should be normal. Why is this reasoning wrong?',
      choices: [
        { text: 'Pressure work raises wall tension and myocardial O₂ consumption even if loop area changes little; AS also causes LVH with reduced capillary density per myocyte', why: 'Correct. Afterload is a major determinant of MVO₂.' },
        { text: 'AS lowers wall tension', why: 'It raises it.' },
        { text: 'AS increases diastolic aortic pressure', why: 'Not the mechanism.' },
        { text: 'Angina in AS is caused by low heart rate', why: 'No.' },
        { text: 'The student is correct', why: 'MVO₂ rises with afterload.' },
      ],
      answer: 0,
      explanation: 'MVO₂ determinants: wall tension (afterload), heart rate, contractility.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 58-year-old man with ischemic cardiomyopathy has an LV PV loop with EDV 240 mL, ESV 190 mL and peak pressure 95 mmHg; the ESPVR slope is reduced. Which diagnosis and EF?',
      choices: [
        { text: 'HFrEF with EF ≈ 21%', why: 'Correct. SV 50 ÷ EDV 240.' },
        { text: 'HFpEF with EF ≈ 60%', why: 'EF is low.' },
        { text: 'Aortic stenosis', why: 'Peak pressure is low.' },
        { text: 'Mitral stenosis', why: 'EDV would be small.' },
        { text: 'Normal heart', why: 'Dilated, low EF.' },
      ],
      answer: 0,
      explanation: 'Systolic failure: failing contractility; the loop shifts right.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'An 80-year-old woman with long-standing hypertension and LVH has exertional dyspnea. EF is 62%. Catheterization shows LVEDP 26 mmHg at an EDV of 100 mL. Which PV-loop feature explains her symptoms?',
      choices: [
        { text: 'A steep EDPVR (stiff ventricle): high filling pressure at a normal volume backs up into the lungs', why: 'Correct. HFpEF.' },
        { text: 'A reduced ESPVR slope', why: 'EF is preserved.' },
        { text: 'Absent isovolumetric contraction', why: 'Mitral regurgitation.' },
        { text: 'Very large EDV', why: 'EDV is normal.' },
        { text: 'Low systolic pressure', why: 'Not described.' },
      ],
      answer: 0,
      explanation: 'A failure of filling, not of contraction.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 45-year-old man with chronic severe aortic regurgitation has BP 168/44, bounding pulses and an echocardiographic LVEDV of 260 mL. Which PV-loop pattern is expected?',
      choices: [
        { text: 'Very wide loop shifted right, no true isovolumetric relaxation, high peak pressure, low aortic-opening pressure', why: 'Correct.' },
        { text: 'Tall, narrow loop', why: 'Aortic stenosis.' },
        { text: 'Small loop shifted left', why: 'Mitral stenosis.' },
        { text: 'Normal loop', why: 'Grossly abnormal.' },
        { text: 'Loop without isovolumetric contraction', why: 'Mitral regurgitation.' },
      ],
      answer: 0,
      explanation: 'Low DBP lowers the pressure at which the aortic valve opens (D).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 62-year-old man has acute severe mitral regurgitation after papillary muscle rupture. Which PV-loop change appears first?',
      choices: [
        { text: 'Loss of the isovolumetric contraction phase, because blood leaks into the LA as soon as the LV contracts', why: 'Correct.' },
        { text: 'Loss of isovolumetric relaxation', why: 'Aortic regurgitation.' },
        { text: 'Very tall loop', why: 'Aortic stenosis.' },
        { text: 'Narrow loop shifted left', why: 'Mitral stenosis.' },
        { text: 'Steeper ESPVR', why: 'Contractility is not increased.' },
      ],
      answer: 0,
      explanation: 'Afterload is effectively reduced (low-impedance leak), so peak pressure falls.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 55-year-old woman in cardiogenic shock has CO 3.2 L/min, weight 80 kg, height 165 cm (BSA ≈ 1.9 m²) and PCWP 24 mmHg. What is her cardiac index, and what does it indicate?',
      choices: [
        { text: '1.7 L/min/m²; consistent with cardiogenic shock (CI < 2.2 with high wedge pressure)', why: 'Correct. 3.2 ÷ 1.9.' },
        { text: '0.04 L/min/kg; normal', why: 'Indexes by weight; CI uses BSA.' },
        { text: '3.2 L/min/m²; normal', why: 'Forgets to divide by BSA.' },
        { text: '6.1 L/min/m²; high-output state', why: 'Multiplies instead of dividing.' },
        { text: 'Cannot be determined without EF', why: 'CI needs only CO and BSA.' },
      ],
      answer: 0,
      explanation: 'Cardiac index = CO ÷ BSA.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A 35-year-old woman receives a 1 L saline bolus during surgery. Her LV EDV rises from 110 to 140 mL with an unchanged ESV of 45 mL. What happens to SV, EF and stroke work?',
      choices: [
        { text: 'SV 65 → 95 mL; EF 59% → 68%; stroke work increases substantially', why: 'Correct. Preload widens the loop to the right.' },
        { text: 'SV unchanged; EF falls', why: 'SV rises.' },
        { text: 'SV falls; ESV rises', why: 'Afterload pattern.' },
        { text: 'SV rises; stroke work falls', why: 'Work rises with preload.' },
        { text: 'No change, because preload does not affect SV', why: 'Frank-Starling.' },
      ],
      answer: 0,
      explanation: 'Preload dramatically increases work.',
      omm: false,
    },
  ],
};
