// Source: FMM2/Physiology_export (1).zip › Cardiac cycle.pptx — Robert A. Johnson, PhD FAHA (32 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const wiggersSvg = `
<svg viewBox="0 0 680 410" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Wiggers diagram of one left-sided cardiac cycle. Seven phases: atrial systole, isovolumetric contraction, rapid ejection, reduced ejection, isovolumetric relaxation, rapid filling and reduced filling (diastasis). Pressure panel: left ventricular pressure rises steeply after the mitral valve closes (S1), exceeds aortic pressure near 80 mmHg so the aortic valve opens, peaks near 120 mmHg, then falls; the aortic valve closes (S2, dicrotic notch) and LV pressure falls to near zero until it drops below left atrial pressure and the mitral valve opens. Left atrial pressure shows a, c and v waves. Volume panel: LV volume is about 120 mL at end diastole, falls to about 50 mL at end systole, then refills rapidly and then slowly, with a final atrial kick. ECG: P wave before atrial systole, QRS just before isovolumetric contraction, T wave during late ejection.">
<style>
.wg-t{fill:var(--ink);font-size:13px;font-weight:700}
.wg-n{fill:var(--ink);font-size:11px;font-weight:700}
.wg-s{fill:var(--muted);font-size:10px}
.wg-p{fill:var(--c4);font-size:11px;font-weight:700}
</style>
<text class="wg-t" x="360" y="16" text-anchor="middle">The cardiac cycle (left heart)</text>
<g opacity="0.55">
<rect x="80" y="24" width="50" height="330" fill="var(--fill5)"/>
<rect x="130" y="24" width="30" height="330" fill="var(--fill4)"/>
<rect x="160" y="24" width="80" height="330" fill="var(--fill1)"/>
<rect x="240" y="24" width="60" height="330" fill="var(--fill1)" opacity="0.5"/>
<rect x="300" y="24" width="40" height="330" fill="var(--fill4)"/>
<rect x="340" y="24" width="80" height="330" fill="var(--fill2)"/>
<rect x="420" y="24" width="180" height="330" fill="var(--fill2)" opacity="0.5"/>
<rect x="600" y="24" width="40" height="330" fill="var(--fill5)"/>
</g>
<g class="wg-p" text-anchor="middle">
<text x="105" y="36">1</text><text x="145" y="36">2</text><text x="200" y="36">3</text><text x="270" y="36">4</text><text x="320" y="36">5</text><text x="380" y="36">6</text><text x="510" y="36">7</text><text x="620" y="36">1</text>
</g>
<text class="wg-s" x="74" y="56" text-anchor="end">120</text>
<text class="wg-s" x="74" y="104" text-anchor="end">80</text>
<text class="wg-s" x="74" y="200" text-anchor="end">0</text>
<text class="wg-n" x="40" y="130" text-anchor="middle" transform="rotate(-90 40 130)">Pressure (mmHg)</text>
<path d="M80,101 L160,104 C185,70 205,56 225,56 C255,58 280,70 300,80 L304,88 L309,79 C400,90 520,98 640,102" fill="none" stroke="var(--c1)" stroke-width="2.5"/>
<text class="wg-s" x="420" y="88">aortic</text>
<path d="M80,194 C100,192 115,186 130,188 L160,104 C185,64 205,52 225,54 C255,58 280,70 300,82 L340,192 C380,198 450,196 600,193 C615,190 630,186 640,188" fill="none" stroke="var(--c2)" stroke-width="2.5"/>
<text class="wg-s" x="232" y="48">LV</text>
<path d="M80,192 C95,185 110,183 125,190 L135,186 L145,191 C190,197 260,191 330,180 C340,184 350,192 380,195 C460,193 560,193 600,191 C615,185 630,183 640,188" fill="none" stroke="var(--c3)" stroke-width="2" stroke-dasharray="5 3"/>
<text class="wg-s" x="96" y="178">a</text><text class="wg-s" x="136" y="180">c</text><text class="wg-s" x="328" y="174">v</text>
<text class="wg-s" x="452" y="186">left atrial</text>
<g class="wg-s">
<text x="132" y="212">MV closes</text>
<text x="162" y="120">AoV opens</text>
<text x="306" y="74">AoV closes</text>
<text x="312" y="62">(notch)</text>
<text x="344" y="212">MV opens</text>
</g>
<text class="wg-s" x="74" y="226" text-anchor="end">120</text>
<text class="wg-s" x="74" y="294" text-anchor="end">50</text>
<text class="wg-n" x="40" y="258" text-anchor="middle" transform="rotate(-90 40 258)">LV volume (mL)</text>
<path d="M80,232 C100,230 120,224 130,222 L160,222 C190,240 230,280 260,286 C280,289 295,290 300,290 L340,290 C360,260 400,240 420,236 C500,234 580,233 600,233 C615,228 630,224 640,222" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
<text class="wg-s" x="192" y="216">EDV</text>
<text class="wg-s" x="302" y="302">ESV</text>
<text class="wg-s" x="616" y="216">atrial kick</text>
<text class="wg-n" x="40" y="333" text-anchor="middle">ECG</text>
<path d="M80,335 Q92,325 104,335 L135,335 L139,338 L145,312 L150,344 L154,335 L240,335 Q265,321 290,335 L640,335" fill="none" stroke="var(--ink)" stroke-width="1.8"/>
<text class="wg-s" x="92" y="320" text-anchor="middle">P</text><text class="wg-s" x="146" y="308" text-anchor="middle">QRS</text><text class="wg-s" x="265" y="318" text-anchor="middle">T</text>
<text class="wg-n" x="153" y="352" text-anchor="middle">S1</text>
<text class="wg-n" x="302" y="352" text-anchor="middle">S2</text>
<text class="wg-s" x="380" y="352" text-anchor="middle">(S3)</text>
<text class="wg-s" x="612" y="352" text-anchor="middle">(S4)</text>
<text class="wg-s" x="360" y="374" text-anchor="middle">1 atrial systole · 2 isovolumetric contraction · 3 rapid ejection · 4 reduced ejection</text>
<text class="wg-s" x="360" y="388" text-anchor="middle">5 isovolumetric relaxation · 6 rapid filling · 7 reduced filling (diastasis)</text>
<text class="wg-s" x="360" y="402" text-anchor="middle">Systole = phases 2–4 (~⅓ of the cycle at rest) · diastole = 5–7 + 1 (~⅔)</text>
</svg>`;

export default {
  summary: [
    'One **cardiac cycle** = one ventricular **systole + diastole**. At rest **systole ≈ ⅓** and **diastole ≈ ⅔** of the cycle. **HR** = cycles per minute; **SV** = volume ejected per beat; **CO = HR × SV** = **whole-body blood flow** (typically **5–6 L/min**: 70 bpm × ~70–80 mL); **BP = SV × HR × TPR**.',
    '**Afterload** = the force the ventricle ejects against (≈ **arterial pressure**). **Preload** = the filling of the ventricle at the end of diastole (end-diastolic stretch/volume; the lecture equates it with **central venous pressure**, which is really an index of **right** ventricular preload).',
    'Valves keep flow one-way: **tricuspid** (RA→RV), **pulmonary** (RV→PA), **mitral** (LA→LV), **aortic** (LV→aorta). The **SA node** starts each beat; the **AV node** delays it so the **atria load the ventricles before ventricular systole** (atrial and ventricular systoles are independent but coordinated).',
    'Phases: **atrial systole** → **isovolumetric contraction** (all valves closed; mitral closure = **S1**) → **rapid and reduced ejection** (aortic valve open when LV > aortic pressure) → **isovolumetric relaxation** (aortic closure = **S2**, dicrotic notch) → **rapid and reduced filling** (mitral opens when LV < LA pressure). Volume falls from **EDV (~120 mL)** to **ESV (~50 mL)**.',
    '**Ejection fraction = SV/EDV = (EDV − ESV)/EDV** (≈ 70/120 = **58%**); **low EF indicates heart failure**. The **pressure–volume loop** plots LV pressure against volume (no time axis); its width is the SV. Innervation: **right vagus → SA node** (↓ rate), **left vagus → AV node** (↓ conduction); **sympathetic NE → β₁** (↑ rate and contractility).',
  ],
  sections: [
    {
      id: 'definitions',
      title: 'Cardiovascular definitions',
      nodes: [
        {
          type: 'table',
          head: ['Term', 'Definition', 'Typical value'],
          rows: [
            ['**Cardiac cycle**', 'One cycle of ventricular systole and diastole', '~0.8 s at 75 bpm'],
            ['**Heart rate (HR)**', 'How often a cycle occurs', '60–80 bpm'],
            ['**Stroke volume (SV)**', 'Volume ejected in one cycle', '~70–80 mL'],
            ['**Cardiac output (CO)**', 'Blood ejected per unit time = **whole-body blood flow**', '5–6 L/min'],
            ['**Systole**', 'Active (contraction) part of the cycle', '~⅓ of the cycle'],
            ['**Diastole**', 'Resting (relaxation and filling) part', '~⅔ of the cycle'],
            ['**Blood pressure**', 'Pressure on the arterial side (SBP/DBP or MAP)', '120/80, MAP ~93'],
            ['**Afterload**', 'Force the heart ejects against', '≈ arterial (aortic) pressure'],
            ['**Preload**', 'Ventricular filling (end-diastolic stretch) during diastole', 'Lecture: ≈ CVP'],
          ],
        },
        { type: 'slide', n: 4, caption: 'The cardiac cycle: one sequence of ventricular systole and diastole, with pressures, volumes, ECG and heart sounds.', identify: ['Systole', 'Diastole'] },
        {
          type: 'list',
          items: [
            '**Cardiac output × vascular resistance = blood pressure**; **stroke volume × heart rate = cardiac output**; so **BP = SV × HR × TPR**.',
            'Typical CO 5.5 L/min at HR 70 → SV = 5.5 L ÷ 70 ≈ **80 mL** per beat; the classic estimate is **70 mL for a 70 kg man**.',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Preload is not simply CVP',
          text: 'Preload is the **sarcomere length (wall stretch) at end-diastole**, best reflected by **end-diastolic volume**. **CVP** approximates **right** ventricular filling pressure; **left** ventricular preload is estimated by **LVEDP or pulmonary capillary wedge pressure (PCWP)** and LVEDV. Pressure and volume diverge when compliance changes: a stiff, hypertrophied ventricle can have a **high filling pressure with a normal or small EDV** (diastolic dysfunction). On exams, "preload" questions usually want **EDV/LVEDP**; use CVP for the right side.',
        },
      ],
    },
    {
      id: 'anatomy',
      title: 'Functional anatomy of the heart',
      nodes: [
        {
          type: 'table',
          head: ['Structure', 'Role'],
          rows: [
            ['**Venae cavae**', 'Return blood to the heart (preload)'],
            ['**Right atrium**', 'Receives systemic venous blood'],
            ['**Tricuspid valve**', 'One-way valve, RA → RV'],
            ['**Right ventricle**', 'Drives blood into the pulmonary circulation'],
            ['**Pulmonary valve**', 'Limits backflow into the RV'],
            ['**Left atrium**', 'Receives pulmonary venous blood; drives blood into the LV'],
            ['**Mitral valve**', 'One-way valve, LA → LV'],
            ['**Left ventricle**', 'Drives blood into the aorta'],
            ['**Aortic valve**', 'Limits backflow into the LV'],
            ['**Aorta**', 'Receives blood from the heart; origin of the arterial circulation and of the **coronary arteries**'],
          ],
        },
        { type: 'slide', n: 12, caption: 'Chambers, valves and great vessels of the heart.', identify: ['Superior vena cava', 'Right atrium', 'Tricuspid valve', 'Right ventricle', 'Mitral valve', 'Left ventricle', 'Aortic valve'] },
        { type: 'slide', n: 14, caption: 'Conduction: the impulse starts at the sinoatrial node and passes through the atrioventricular node to the His–Purkinje system.', identify: ['Sinoatrial node', 'Atrioventricular node', 'Bundle branches', 'Purkinje fibers'] },
      ],
    },
    {
      id: 'events',
      title: 'Events of the cardiac cycle',
      nodes: [
        {
          type: 'list',
          items: [
            '**Atria and ventricles have independent but coordinated systolic phases**: the atria contract first and **load the ventricle before ventricular systole**.',
            'Cardiac valves promote **unidirectional flow** and protect against retrograde pressures: the **tricuspid** leads into the right ventricle and the **mitral** into the left.',
            'Valves are passive: they open and close **only because of pressure differences** across them.',
          ],
        },
        { type: 'slide', n: 17, caption: 'Atrial systole (blood enters ventricles), ventricular systole (blood enters arteries), diastole (atria and ventricles relax; blood enters atria and ventricles).', identify: ['Atrial systole', 'Ventricular systole', 'Diastole'] },
        { type: 'slide', n: 19, caption: 'The cycle: ventricular diastole → atrial systole → isovolumic ventricular contraction → ventricular systole → isovolumic relaxation.', identify: ['Atrial systole', 'Isovolumic contraction', 'Ventricular systole', 'Isovolumic relaxation', 'Ventricular diastole'] },
        { type: 'svg', title: 'Wiggers diagram of the left heart', svg: wiggersSvg },
        {
          type: 'table',
          head: ['Phase', 'Valves', 'What happens', 'Markers'],
          rows: [
            ['**1. Atrial systole**', 'Mitral open, aortic closed', 'Atrial contraction tops off ventricular filling ("**atrial kick**", ~10–20% of EDV, beyond)', 'After the **P wave**; **a wave** (JVP/LA); **S4** if the ventricle is stiff'],
            ['**2. Isovolumetric contraction**', '**All closed**', 'LV pressure rises steeply with **no volume change**', 'Starts after the **QRS**; **mitral closure = S1**; c wave'],
            ['**3. Rapid ejection**', 'Aortic **opens** (LV > aortic ~80 mmHg)', 'Most of the SV leaves; aortic and LV pressures peak', 'Aortic flow peaks'],
            ['**4. Reduced ejection**', 'Aortic open', 'Ejection slows; LV pressure falls below aortic (momentum carries blood on)', '**T wave** (ventricular repolarization)'],
            ['**5. Isovolumetric relaxation**', '**All closed**', 'LV pressure falls steeply with **no volume change**', '**Aortic closure = S2**; **dicrotic notch**; v wave peaks'],
            ['**6. Rapid filling**', 'Mitral **opens** (LV < LA)', 'Stored atrial blood rushes in', '**y descent**; **S3** if flow hits a dilated/overfilled ventricle'],
            ['**7. Reduced filling (diastasis)**', 'Mitral open', 'Slow filling; shortens first as HR rises', '—'],
          ],
        },
        { type: 'slide', n: 27, caption: 'Pressures (aortic, LV, LA), aortic flow and ventricular volume across the phases; valve openings and closings mark phase boundaries.', identify: ['Mitral valve closes', 'Aortic valve opens', 'Aortic valve closes', 'Mitral valve opens', 'Ventricular volume'] },
        { type: 'slide', n: 28, caption: 'Full Wiggers diagram: ECG, phonocardiogram, pressures, ventricular volume and valve states.', identify: ['Electrocardiogram', 'Phonocardiogram', 'Aortic pressure', 'LV pressure', 'LA pressure', 'Ventricular volume'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why "isovolumetric" phases exist',
          text: 'Between mitral closure and aortic opening, the LV is a **closed chamber**: it must build pressure from ~10 to ~80 mmHg before it can push the aortic valve open, so pressure rises with **no volume change**. Likewise, after aortic closure the LV must relax from ~100 to below LA pressure (~10) before the mitral valve opens. These phases explain why higher **afterload** lengthens isovolumetric contraction and why impaired **relaxation** (ischemia, hypertrophy) lengthens isovolumetric relaxation (beyond).',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Heart sounds and JVP waves (beyond lecture)',
          items: [
            '**S1** = mitral + tricuspid closure (start of systole; loudest at the apex). **S2** = aortic + pulmonic closure; **physiologic splitting on inspiration** (↑ venous return delays P2).',
            '**S3** = early diastolic rapid-filling sound: normal in children/pregnancy; in adults → **volume overload, dilated HF**. **S4** = late diastolic sound from atrial contraction into a **stiff ventricle** (LVH, HTN, ischemia); **never heard in atrial fibrillation** (no atrial kick).',
            'JVP: **a** = atrial contraction (absent in AF; **cannon a waves** in complete heart block/AV dissociation); **c** = tricuspid bulging in isovolumetric contraction; **x** descent = atrial relaxation/descent of the AV ring; **v** = venous filling against a closed tricuspid; **y** descent = tricuspid opening (steep in constrictive pericarditis, blunted in tamponade).',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'sv-ef',
      title: 'Stroke volume, ejection fraction and cardiac output',
      nodes: [
        {
          type: 'list',
          items: [
            '**Cardiac output = heart rate × stroke volume**: **total body blood flow**.',
            'Typical HR **60–80 bpm**; typical CO **5–6 L/min**; SV ≈ **70–80 mL**.',
            'Fact: **the ventricle does not empty completely**. The end-systolic remainder is the **end-systolic volume (ESV)**.',
            '**Ejection fraction = stroke volume ÷ maximum ventricular volume = (EDV − ESV)/EDV**.',
            'Typical 70 kg man: **70 mL / 120 mL = 0.58 = 58%**.',
            '**Low ejection fractions indicate heart failure.**',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Terminology: "residual volume"',
          text: 'The slide calls the end-systolic remainder the "residual volume." In cardiology it is the **end-systolic volume (ESV)**; "residual volume" is a **lung** term (air left after maximal expiration). Use ESV on exams to avoid confusion.',
        },
        {
          type: 'table',
          beyondLecture: true,
          head: ['Category', 'LVEF', 'Typical causes'],
          rows: [
            ['Normal', '**55–70%**', '—'],
            ['**HFrEF** (systolic failure)', '**≤ 40%**', 'Ischemic cardiomyopathy, dilated cardiomyopathy'],
            ['HFmrEF (mildly reduced)', '41–49%', 'Mixed'],
            ['**HFpEF** (diastolic failure)', '**≥ 50%**', 'Hypertension with LVH, aging, obesity, diabetes, restrictive disease'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Fick principle (beyond lecture)',
          text: '**CO = O₂ consumption ÷ (arterial O₂ content − mixed venous O₂ content)**. Example: VO₂ 250 mL/min, CaO₂ 200 mL/L, CvO₂ 150 mL/L → CO = 250/50 = **5 L/min**. A falling mixed venous O₂ at constant VO₂ means CO is falling.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'pv-loop',
      title: 'The pressure–volume loop (introduction)',
      nodes: [
        {
          type: 'list',
          items: [
            'The cardiac cycle is often drawn as a **pressure–volume loop**: it typically depicts **left ventricular** events, plots **pressure against chamber volume**, and has **no time component**.',
            '**A → B → C**: **filling** (mitral open, MV opens at A; volume rises to **EDV** at C with little pressure rise).',
            '**C → D**: **isovolumetric contraction** (mitral closes at C; vertical line).',
            '**D → E → F**: **ejection** (aortic valve opens at D; volume falls to **ESV** at F).',
            '**F → A**: **isovolumetric relaxation** (aortic valve closes at F; vertical line down).',
            '**Width of the loop = stroke volume** (EDV − ESV). Area ≈ stroke work. Details in the PV-loop lecture.',
          ],
        },
        { type: 'slide', n: 26, caption: 'LV pressure–volume loop: A mitral opening, C mitral closing, D aortic opening, F aortic closing; width = SV, right edge = EDV, left edge = ESV.', identify: ['Mitral valve opening (A)', 'Mitral valve closing (C)', 'Aortic valve opening (D)', 'Aortic valve closing (F)', 'Stroke volume', 'EDV', 'ESV'] },
      ],
    },
    {
      id: 'innervation',
      title: 'Autonomic innervation of the heart',
      nodes: [
        {
          type: 'table',
          head: ['', 'Parasympathetic (vagus)', 'Sympathetic'],
          rows: [
            ['Fibers', '**Right and left vagus** branches', '**Diffuse net** of fibers around the heart (from T1–T4/5, beyond)'],
            ['Transmitter / receptor', '**ACh → muscarinic (M₂)**', '**Norepinephrine → β₁**'],
            ['Main targets', '**Right vagus → SA node** (↓ HR: **negative chronotropy**); **left vagus → AV node** (slows AV conduction: **negative dromotropy**)', 'SA node (**↑ HR, positive chronotropy**), AV node, **ventricular muscle (↑ contractility, positive inotropy)**'],
          ],
        },
        { type: 'slide', n: 30, caption: 'Right vagus → SA node (slows pacemaker rate); left vagus → AV node (delays AV conduction).', identify: ['Right vagus', 'Left vagus', 'SA node', 'AV node'] },
        { type: 'slide', n: 31, caption: 'Cardiac sympathetic fibers form a diffuse net, release norepinephrine on β₁ receptors: ↑ rate and ↑ contractility.', identify: ['Sympathetic chain', 'Cardiac nerves', 'β₁ receptors'] },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Chrono, dromo, ino, lusi',
          text: '**Chronotropy** = rate (SA node). **Dromotropy** = conduction velocity (AV node). **Inotropy** = contractility. **Lusitropy** = relaxation. Sympathetic β₁ is **positive** for all four; vagal ACh is **negative chronotropic and dromotropic** with little ventricular inotropic effect (beyond).',
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'OMM: cardiac autonomic levels (beyond lecture)',
          text: 'Sympathetic: **T1–T5** (cardiac viscerosomatic level; left-sided findings with ischemia). Parasympathetic: **vagus**, which exits the jugular foramen near the **OA/C1–C2** region; **suboccipital release** and OA techniques are used to influence vagal tone; **rib raising** (T1–T5) to normalize sympathetic outflow.',
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'A patient has HR 72 bpm and SV 75 mL. What is the cardiac output?',
      choices: [
        { text: '0.96 L/min', why: 'Divides instead of multiplying.' },
        { text: '3.6 L/min', why: 'Arithmetic error.' },
        { text: '5.4 L/min', why: 'Correct. 72 × 75 mL = 5400 mL/min.' },
        { text: '7.5 L/min', why: 'Uses HR 100.' },
        { text: '54 L/min', why: 'Decimal error.' },
      ],
      answer: 2,
      explanation: 'CO = HR × SV.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'A ventricle has EDV 140 mL and ESV 70 mL. What is the ejection fraction?',
      choices: [
        { text: '33%', why: 'Uses SV/(EDV + ESV).' },
        { text: '50%', why: 'Correct. SV = 70 mL; EF = 70/140.' },
        { text: '67%', why: 'Would require an ESV of about 46 mL.' },
        { text: '100%', why: 'Uses SV/ESV.' },
        { text: '200%', why: 'Uses EDV/ESV.' },
      ],
      answer: 1,
      explanation: 'EF = (EDV − ESV)/EDV.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'At a resting heart rate, what fraction of the cardiac cycle is diastole?',
      choices: [
        { text: 'About one-tenth', why: 'Too short.' },
        { text: 'About one-third', why: 'That is systole.' },
        { text: 'About one-half', why: 'Only at high heart rates.' },
        { text: 'About two-thirds', why: 'Correct.' },
        { text: 'All of it', why: 'No.' },
      ],
      answer: 3,
      explanation: 'Diastole shortens disproportionately as HR rises.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'During isovolumetric contraction of the left ventricle:',
      choices: [
        { text: 'The mitral valve is open and the aortic valve is closed', why: 'Both are closed.' },
        { text: 'Both the mitral and aortic valves are closed, and LV pressure rises without volume change', why: 'Correct.' },
        { text: 'The aortic valve is open and blood is ejected', why: 'That is ejection.' },
        { text: 'The ventricle is filling rapidly', why: 'That is rapid filling.' },
        { text: 'LV pressure falls', why: 'It rises.' },
      ],
      answer: 1,
      explanation: 'It ends when LV pressure exceeds aortic pressure and the aortic valve opens.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'The first heart sound (S1) corresponds to:',
      choices: [
        { text: 'Aortic and pulmonic valve closure', why: 'That is S2.' },
        { text: 'Mitral and tricuspid valve closure at the start of isovolumetric contraction', why: 'Correct.' },
        { text: 'Rapid ventricular filling', why: 'That is S3.' },
        { text: 'Atrial contraction against a stiff ventricle', why: 'That is S4.' },
        { text: 'Aortic valve opening', why: 'Normally silent.' },
      ],
      answer: 1,
      explanation: 'S1 starts systole; S2 starts diastole.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The dicrotic (incisura) notch on the aortic pressure trace marks:',
      choices: [
        { text: 'Mitral valve opening', why: 'Mitral opening occurs later, at the end of isovolumetric relaxation.' },
        { text: 'Aortic valve closure at the start of isovolumetric relaxation', why: 'Correct. A brief backflow is stopped by valve closure.' },
        { text: 'Atrial contraction', why: 'Not on the aortic trace.' },
        { text: 'Peak ejection', why: 'Earlier.' },
        { text: 'The T wave', why: 'The T wave precedes it slightly but does not create it.' },
      ],
      answer: 1,
      explanation: 'Coincides with S2.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'The mitral valve opens when:',
      choices: [
        { text: 'LV pressure exceeds aortic pressure', why: 'That opens the aortic valve.' },
        { text: 'LV pressure falls below left atrial pressure', why: 'Correct. Valves open by pressure gradients.' },
        { text: 'The SA node fires', why: 'Electrical events do not open valves directly.' },
        { text: 'The papillary muscles contract', why: 'They prevent prolapse in systole.' },
        { text: 'Aortic pressure falls below 80 mmHg', why: 'Irrelevant to the mitral valve.' },
      ],
      answer: 1,
      explanation: 'This ends isovolumetric relaxation and begins rapid filling.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Ventricular repolarization (T wave) occurs during which phase?',
      choices: [
        { text: 'Atrial systole', why: 'After the P wave.' },
        { text: 'Isovolumetric contraction', why: 'After the QRS.' },
        { text: 'Reduced (late) ejection', why: 'Correct.' },
        { text: 'Rapid filling', why: 'Later.' },
        { text: 'Diastasis', why: 'Later.' },
      ],
      answer: 2,
      explanation: 'Electrical events precede mechanical ones.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'On a left ventricular pressure–volume loop, the width of the loop represents:',
      choices: [
        { text: 'Ejection fraction', why: 'EF is width ÷ EDV.' },
        { text: 'Stroke volume', why: 'Correct. EDV − ESV.' },
        { text: 'Cardiac output', why: 'Requires HR (the loop has no time axis).' },
        { text: 'Afterload', why: 'Reflected by end-systolic pressure.' },
        { text: 'Heart rate', why: 'The loop has no time component.' },
      ],
      answer: 1,
      explanation: 'Area ≈ stroke work.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Which vagal branch primarily slows conduction through the AV node?',
      choices: [
        { text: 'Right vagus', why: 'Mainly SA node (rate).' },
        { text: 'Left vagus', why: 'Correct.' },
        { text: 'Cardiac sympathetic nerves', why: 'Speed conduction.' },
        { text: 'Phrenic nerve', why: 'Diaphragm.' },
        { text: 'Recurrent laryngeal nerve', why: 'Larynx.' },
      ],
      answer: 1,
      explanation: 'Right vagus → SA node (chronotropy); left vagus → AV node (dromotropy).',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Cardiac sympathetic fibers increase stroke volume and heart rate via:',
      choices: [
        { text: 'Acetylcholine on M₂ receptors', why: 'Parasympathetic.' },
        { text: 'Norepinephrine on β₁ receptors', why: 'Correct. Positive chronotropy and inotropy.' },
        { text: 'Norepinephrine on α₂ receptors', why: 'Not the cardiac mechanism.' },
        { text: 'Epinephrine on β₂ receptors only', why: 'β₁ dominates in the heart.' },
        { text: 'Dopamine on D₂ receptors', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Sympathetic fibers form a diffuse net around the heart.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which best defines afterload in a patient with normal valves?',
      choices: [
        { text: 'Central venous pressure', why: 'A preload index.' },
        { text: 'End-diastolic volume', why: 'Preload.' },
        { text: 'The force the ventricle must eject against, approximated by arterial pressure', why: 'Correct.' },
        { text: 'Heart rate', why: 'Not afterload.' },
        { text: 'Ejection fraction', why: 'An outcome measure.' },
      ],
      answer: 2,
      explanation: 'Afterload ≈ aortic pressure (except severe aortic stenosis).',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 68-year-old man with prior anterior MI has dyspnea. Echo: LVEDV 200 mL, LVESV 150 mL, HR 90. What are his stroke volume, ejection fraction and cardiac output?',
      choices: [
        { text: 'SV 50 mL, EF 25%, CO 4.5 L/min', why: 'Correct. SV = 200 − 150; EF = 50/200; CO = 50 × 90.' },
        { text: 'SV 150 mL, EF 75%, CO 13.5 L/min', why: 'Uses ESV as SV.' },
        { text: 'SV 50 mL, EF 33%, CO 4.5 L/min', why: 'EF uses ESV as the denominator.' },
        { text: 'SV 200 mL, EF 100%, CO 18 L/min', why: 'Uses EDV as SV.' },
        { text: 'SV 50 mL, EF 25%, CO 2.2 L/min', why: 'Arithmetic error in CO.' },
      ],
      answer: 0,
      explanation: 'A dilated ventricle with low EF (HFrEF) can maintain SV partly through tachycardia and dilation.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 74-year-old woman with long-standing hypertension and LVH has an extra sound just before S1, best heard at the apex with the bell in the left lateral position. Echo shows EF 62% with impaired relaxation. What is the sound, and when does it occur?',
      choices: [
        { text: 'S3; rapid filling phase', why: 'S3 follows S2 (early diastole) and indicates volume overload.' },
        { text: 'S4; atrial systole pushing blood into a stiff ventricle', why: 'Correct.' },
        { text: 'Opening snap; mitral valve opening', why: 'Associated with mitral stenosis, early diastole.' },
        { text: 'Ejection click; aortic valve opening', why: 'Occurs just after S1.' },
        { text: 'Split S2; isovolumetric relaxation', why: 'Occurs after systole.' },
      ],
      answer: 1,
      explanation: 'S4 requires atrial contraction, so it disappears in atrial fibrillation.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 70-year-old man with HFpEF and a stiff LV develops new atrial fibrillation at a ventricular rate of 140. His BP falls from 130/80 to 96/60 and he becomes dyspneic. Which two cycle changes most reduce his stroke volume?',
      choices: [
        { text: 'Loss of the atrial kick and shortened diastolic filling time', why: 'Correct. Stiff ventricles depend on atrial contraction, and tachycardia cuts diastole.' },
        { text: 'Longer isovolumetric contraction and higher EF', why: 'Not the main problem.' },
        { text: 'Increased afterload from vasodilation', why: 'Vasodilation lowers afterload.' },
        { text: 'Increased ESV from valve regurgitation', why: 'Not described.' },
        { text: 'Increased preload', why: 'Effective preload falls.' },
      ],
      answer: 0,
      explanation: 'Rate control (and rhythm restoration) improves filling.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A 55-year-old man with complete heart block has intermittent large pulsations in his neck veins. What causes these "cannon a waves"?',
      choices: [
        { text: 'The atria occasionally contract against a closed tricuspid valve because atria and ventricles beat independently', why: 'Correct. AV dissociation.' },
        { text: 'Tricuspid regurgitation producing large v waves', why: 'Produces giant v waves, not intermittent a waves.' },
        { text: 'Constrictive pericarditis', why: 'Kussmaul sign and steep y descent.' },
        { text: 'Rapid ventricular filling', why: 'Not a waves.' },
        { text: 'Aortic stenosis', why: 'Unrelated to JVP waves.' },
      ],
      answer: 0,
      explanation: 'Atria and ventricles normally have coordinated systoles; in complete heart block that coordination is lost.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A 24-year-old athlete has a resting HR of 48 bpm and normal cardiac output. Echo shows LVEDV 180 mL and SV 110 mL. Why can his CO be normal with such a low HR?',
      choices: [
        { text: 'Larger EDV and stroke volume from training compensate for the slow rate (CO = 48 × 110 ≈ 5.3 L/min)', why: 'Correct. High vagal tone slows HR; eccentric remodeling raises SV.' },
        { text: 'His TPR is high', why: 'TPR affects pressure, not the CO identity.' },
        { text: 'His EF is 100%', why: 'EF = 110/180 = 61%.' },
        { text: 'Low HR means systole is longer than diastole', why: 'Reversed; diastole lengthens.' },
        { text: 'Sympathetic tone is very high', why: 'Vagal tone dominates in athletes.' },
      ],
      answer: 0,
      explanation: 'CO = HR × SV.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 61-year-old woman has a pulmonary artery catheter placed in the ICU. Her CVP is 4 mmHg, but her PCWP is 24 mmHg and she has pulmonary edema. What does this discrepancy indicate about "preload"?',
      choices: [
        { text: 'CVP reflects right-sided filling; her left ventricular preload (estimated by PCWP) is high, as in left heart failure', why: 'Correct. Preload is chamber-specific.' },
        { text: 'Her preload is low because CVP is low', why: 'CVP does not measure LV filling.' },
        { text: 'PCWP measures afterload', why: 'PCWP estimates LA/LV end-diastolic pressure.' },
        { text: 'The catheter must be misplaced, because CVP always equals PCWP', why: 'They often differ, especially with left-sided disease.' },
        { text: 'She has right heart failure', why: 'Right heart failure raises CVP.' },
      ],
      answer: 0,
      explanation: 'The lecture equates preload with CVP; for the left heart, use LVEDP/PCWP/EDV.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 45-year-old man’s HR rises from 70 to 150 bpm during a sprint. Which part of the cycle shortens the most?',
      choices: [
        { text: 'Isovolumetric contraction', why: 'Shortens slightly.' },
        { text: 'Ejection', why: 'Shortens modestly.' },
        { text: 'Diastole, especially diastasis (reduced filling)', why: 'Correct. Systolic duration changes little; diastolic time shrinks the most.' },
        { text: 'Atrial systole', why: 'Brief at any rate.' },
        { text: 'No phase changes', why: 'The cycle shortens from ~0.86 to 0.4 s.' },
      ],
      answer: 2,
      explanation: 'Very high HR impairs filling and coronary (diastolic) perfusion.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 30-year-old woman with recurrent SVT is taught to perform carotid sinus massage, which ends her episode. Which effect on the cardiac cycle is responsible?',
      choices: [
        { text: 'Increased vagal (left vagus) output slows AV nodal conduction, interrupting the re-entrant circuit', why: 'Correct. Negative dromotropy at the AV node.' },
        { text: 'Increased sympathetic β₁ output', why: 'Would speed conduction.' },
        { text: 'Direct block of ventricular fast Na⁺ channels', why: 'Vagal effects do not reach ventricular myocytes.' },
        { text: 'Increased venous return', why: 'Not the mechanism.' },
        { text: 'Mitral valve closure', why: 'Unrelated.' },
      ],
      answer: 0,
      explanation: 'Vagal maneuvers (carotid massage, Valsalva) and adenosine target the AV node.',
      omm: false,
      beyondLecture: true,
    },
  ],
};
