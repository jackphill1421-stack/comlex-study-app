// Source: FMM2/Physiology_export (1).zip › PHY#10- The arterial system 2026.pptx — Robert A. Johnson, PhD FAHA (50 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const windkesselSvg = `
<svg viewBox="0 0 680 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Windkessel (pressure reservoir) function of the aorta. In systole the left ventricle ejects and the compliant aorta stretches, storing part of the stroke volume and energy. In diastole the aortic valve is closed and the elastic wall recoils, pushing blood onward and keeping diastolic pressure up. Pressure traces: a compliant aorta gives about 120 over 80 with a pulse pressure of 40; a stiff aorta (aging, atherosclerosis) gives about 160 over 70 with a pulse pressure of 90, isolated systolic hypertension.">
<style>
.wk-t{fill:var(--ink);font-size:13px;font-weight:700}
.wk-n{fill:var(--ink);font-size:12px;font-weight:700}
.wk-s{fill:var(--muted);font-size:10.5px}
.wk-ax{stroke:var(--line);stroke-width:1}
</style>
<defs><marker id="wk-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--c1)"/></marker></defs>
<text class="wk-t" x="340" y="18" text-anchor="middle">Aorta as a pressure reservoir (Windkessel)</text>
<text class="wk-n" x="170" y="42" text-anchor="middle">Systole: stretch (compliance)</text>
<rect x="30" y="62" width="70" height="60" rx="16" fill="var(--fill1)" stroke="var(--c1)"/>
<text class="wk-s" x="65" y="96" text-anchor="middle">LV</text>
<path d="M100,78 Q150,48 200,64 Q250,48 300,74 L300,110 Q250,136 200,120 Q150,136 100,106 Z" fill="var(--fill1)" stroke="var(--c1)" stroke-width="2"/>
<line x1="110" y1="92" x2="280" y2="92" stroke="var(--c1)" stroke-width="3" marker-end="url(#wk-ar)"/>
<g stroke="var(--c5)" stroke-width="2" marker-end="url(#wk-ar)"><line x1="200" y1="82" x2="200" y2="62"/><line x1="200" y1="102" x2="200" y2="122"/></g>
<text class="wk-s" x="170" y="148" text-anchor="middle">valve open; wall bulges, storing volume</text>
<text class="wk-n" x="510" y="42" text-anchor="middle">Diastole: recoil (elasticity)</text>
<rect x="370" y="62" width="70" height="60" rx="16" fill="var(--fill1)" stroke="var(--c1)"/>
<text class="wk-s" x="405" y="96" text-anchor="middle">LV</text>
<line x1="442" y1="72" x2="442" y2="112" stroke="var(--ink)" stroke-width="4"/>
<path d="M444,80 Q490,72 540,78 Q590,72 640,80 L640,104 Q590,112 540,106 Q490,112 444,104 Z" fill="var(--fill1)" stroke="var(--c1)" stroke-width="2"/>
<line x1="460" y1="92" x2="625" y2="92" stroke="var(--c1)" stroke-width="3" marker-end="url(#wk-ar)"/>
<g stroke="var(--c5)" stroke-width="2" marker-end="url(#wk-ar)"><line x1="540" y1="60" x2="540" y2="74"/><line x1="540" y1="124" x2="540" y2="110"/></g>
<text class="wk-s" x="510" y="148" text-anchor="middle">valve closed; recoil keeps blood moving</text>
<line class="wk-ax" x1="60" y1="170" x2="60" y2="288"/>
<line class="wk-ax" x1="60" y1="288" x2="360" y2="288"/>
<text class="wk-s" x="56" y="184" text-anchor="end">160</text>
<text class="wk-s" x="56" y="224" text-anchor="end">120</text>
<text class="wk-s" x="56" y="264" text-anchor="end">80</text>
<g stroke="var(--line)" stroke-dasharray="3 4"><line x1="60" y1="180" x2="360" y2="180"/><line x1="60" y1="220" x2="360" y2="220"/><line x1="60" y1="260" x2="360" y2="260"/></g>
<path d="M80,260 C90,240 100,220 110,220 C120,220 130,232 140,236 L143,232 C155,238 180,252 200,260 C210,240 220,220 230,220 C240,220 250,232 260,236 L263,232 C275,238 300,252 320,260" fill="none" stroke="var(--c2)" stroke-width="3"/>
<path d="M80,270 C88,230 95,180 105,180 C115,180 125,205 140,215 L143,212 C160,235 185,262 200,270 C208,230 215,180 225,180 C235,180 245,205 260,215 L263,212 C280,235 305,262 320,270" fill="none" stroke="var(--c1)" stroke-width="3"/>
<text class="wk-s" x="210" y="304" text-anchor="middle">time (two beats) · mmHg</text>
<rect x="390" y="176" width="16" height="6" fill="var(--c2)"/>
<text class="wk-n" x="414" y="183">Compliant aorta (young)</text>
<text class="wk-s" x="414" y="199">~120/80 · pulse pressure 40</text>
<text class="wk-s" x="414" y="213">recoil holds diastolic pressure up</text>
<rect x="390" y="232" width="16" height="6" fill="var(--c1)"/>
<text class="wk-n" x="414" y="239">Stiff aorta (age, atherosclerosis)</text>
<text class="wk-s" x="414" y="255">~160/70 · pulse pressure 90</text>
<text class="wk-s" x="414" y="269">SBP ↑ (no buffering), DBP ↓ (no recoil)</text>
<text class="wk-s" x="414" y="283">= isolated systolic hypertension</text>
</svg>`;

const resistSvg = `
<svg viewBox="0 0 680 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Resistances in series and in parallel. In series, the same flow passes every segment and resistances add: 2 plus 3 plus 5 equals 10. In parallel, flow divides among branches and reciprocals add: 1 over 2 plus 1 over 3 plus 1 over 6 equals 1, so total resistance is 1, less than the smallest branch. Adding a parallel branch lowers total resistance; removing one raises it.">
<style>
.vr-t{fill:var(--ink);font-size:13px;font-weight:700}
.vr-n{fill:var(--ink);font-size:12px;font-weight:700}
.vr-s{fill:var(--muted);font-size:10.5px}
.vr-w{stroke:var(--ink);stroke-width:2;fill:none}
</style>
<text class="vr-t" x="340" y="18" text-anchor="middle">Adding resistances</text>
<text class="vr-n" x="170" y="44" text-anchor="middle">Series: R_T = R₁ + R₂ + R₃</text>
<path class="vr-w" d="M20,90 L50,90"/><rect x="50" y="76" width="60" height="28" rx="4" fill="var(--fill5)" stroke="var(--c5)"/>
<path class="vr-w" d="M110,90 L140,90"/><rect x="140" y="76" width="60" height="28" rx="4" fill="var(--fill5)" stroke="var(--c5)"/>
<path class="vr-w" d="M200,90 L230,90"/><rect x="230" y="76" width="60" height="28" rx="4" fill="var(--fill5)" stroke="var(--c5)"/>
<path class="vr-w" d="M290,90 L320,90"/>
<text class="vr-n" x="80" y="95" text-anchor="middle">2</text><text class="vr-n" x="170" y="95" text-anchor="middle">3</text><text class="vr-n" x="260" y="95" text-anchor="middle">5</text>
<text class="vr-n" x="170" y="130" text-anchor="middle">R_T = 10 (larger than any one)</text>
<text class="vr-s" x="170" y="148" text-anchor="middle">same flow through every segment</text>
<text class="vr-s" x="170" y="162" text-anchor="middle">e.g., artery → arteriole → capillary → venule</text>
<text class="vr-s" x="170" y="176" text-anchor="middle">pressure drops most across the biggest R</text>
<text class="vr-n" x="510" y="44" text-anchor="middle">Parallel: 1/R_T = 1/R₁ + 1/R₂ + 1/R₃</text>
<path class="vr-w" d="M360,110 L400,110 M400,66 L400,154 M400,66 L470,66 M400,110 L470,110 M400,154 L470,154"/>
<rect x="470" y="52" width="60" height="28" rx="4" fill="var(--fill3)" stroke="var(--c3)"/>
<rect x="470" y="96" width="60" height="28" rx="4" fill="var(--fill3)" stroke="var(--c3)"/>
<rect x="470" y="140" width="60" height="28" rx="4" fill="var(--fill3)" stroke="var(--c3)"/>
<path class="vr-w" d="M530,66 L600,66 M530,110 L600,110 M530,154 L600,154 M600,66 L600,154 M600,110 L650,110"/>
<text class="vr-n" x="500" y="71" text-anchor="middle">2</text><text class="vr-n" x="500" y="115" text-anchor="middle">3</text><text class="vr-n" x="500" y="159" text-anchor="middle">6</text>
<text class="vr-n" x="510" y="192" text-anchor="middle">1/2 + 1/3 + 1/6 = 1 → R_T = 1</text>
<text class="vr-s" x="510" y="210" text-anchor="middle">smaller than the smallest branch; flow divides</text>
<text class="vr-s" x="510" y="224" text-anchor="middle">add a branch → R_T ↓ (AV fistula, placenta)</text>
<text class="vr-s" x="510" y="238" text-anchor="middle">remove a branch → R_T ↑ (amputation, nephrectomy)</text>
</svg>`;

export default {
  summary: [
    '**Pressure** = force/area. Physiology uses **mmHg** for blood pressure and **cmH₂O** for venous pressures: **1 mmHg = 1.36 cmH₂O** (1 cmH₂O = 0.74 mmHg). Three pressure gradients act on a vessel: **driving pressure** along its length (causes flow), **transmural pressure** across its wall (sets diameter in compliant vessels) and **hydrostatic pressure** from gravity (ρgh; exists without flow).',
    '"Blood pressure" = the max and min in a large artery. **Pulse pressure = SBP − DBP**; **MAP ≈ DBP + ⅓ PP** at rest (measured exactly by an arterial line). Cuff readings: the **first Korotkoff sound = systolic**, **disappearance = diastolic**; the sounds come from turbulent flow through a partly compressed artery.',
    '**Aorta and large arteries** are **pressure reservoirs**: they **stretch in systole (compliance)** and **recoil in diastole (elasticity)** to keep pressure and flow up while the valve is closed (**Windkessel**). Loss of compliance with **age or atherosclerosis** raises **systolic and pulse pressure**.',
    '**SBP** rises with ↑ **stroke volume**, ↓ **aortic compliance** and ↑ DBP. **DBP** is set mainly by **TPR** (↑ TPR → ↑ DBP) and falls with more **runoff** (aortic regurgitation) or a **longer diastole** (bradycardia).',
    '**Hematocrit** (RBC % of whole blood; normally ~45%) sets **viscosity**: polycythemia ↑ η and R (↓ flow); anemia ↓ η and ↑ turbulence. Plasma volume = (1 − Hct) × blood volume. **Series** resistances add (R_T = R₁ + R₂ + …); **parallel** reciprocals add (1/R_T = 1/R₁ + …), so R_T is **less than the smallest branch**. Arterioles provide ~70% of TPR and control both MAP and tissue flow.',
  ],
  sections: [
    {
      id: 'pressure',
      title: 'Pressure and its units',
      nodes: [
        {
          type: 'list',
          items: [
            '**Pressure (P) = force (F) ÷ area (A)**. SI unit: **pascal** (Pa = 1 N/m²). **1 atm = 101,325 Pa = 101.3 kPa** (typical sea-level air pressure).',
            'A **manometer** balances the pressure against a column of liquid. **Hydrostatic pressure = ρ × g × h** (density × gravitational acceleration × column height), so a height scale can be read as pressure.',
            '**mmHg (torr)**: pressure of a 1 mm mercury column (sphygmomanometer); **1 mmHg = 133.3 Pa**.',
            '**cmH₂O**: pressure of a 1 cm water column; **1 cmH₂O = 0.74 mmHg = 98.1 Pa**. Mercury is 13.6× denser than water, so **1 mmHg = 1.36 cmH₂O**.',
            'In practice: **blood pressure in mmHg** (120/80 mmHg = 16/10.7 kPa); **jugular venous pressure in cmH₂O** (assumes plasma density ≈ water): 7 cmH₂O = 5.2 mmHg.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Conversions to do in your head',
          items: [
            'cmH₂O → mmHg: **divide by 1.36** (≈ multiply by ¾). JVP 13.6 cmH₂O = **10 mmHg**.',
            'mmHg → cmH₂O: **multiply by 1.36**. CVP 5 mmHg ≈ 7 cmH₂O.',
            'Hydrostatic gradient in blood: **~0.77 mmHg per cm** of height (beyond). The feet of a standing adult sit ~120 cm below the heart → **~+90 mmHg** added to both arterial and venous pressure there.',
          ],
        },
      ],
    },
    {
      id: 'gradients',
      title: 'Three pressure gradients in a blood vessel',
      nodes: [
        {
          type: 'table',
          head: ['Gradient', 'Between', 'What it does'],
          rows: [
            ['**Driving pressure**', 'Two points **along** the vessel (X₁ → X₂)', 'Created by the heart; **causes flow** (MAP for the whole circuit). The only pressure to consider in a horizontal, rigid tube'],
            ['**Transmural pressure**', 'Inside vs outside the wall (r₁ → r₂)', 'Major determinant of **vessel diameter**, because vessels are compliant'],
            ['**Hydrostatic pressure**', 'Two heights (h₁ → h₂)', 'From gravity (ρ × g × Δh); **exists even with no flow**'],
          ],
        },
        { type: 'slide', n: 9, caption: 'Driving (axial), transmural (radial) and hydrostatic (gravitational) pressure gradients in a blood vessel.', identify: ['Driving pressure', 'Transmural pressure', 'Hydrostatic pressure'] },
        {
          type: 'list',
          items: [
            'The **level of the heart** is the reference point for hydrostatic pressure.',
            '**Recumbent**: gravitational effects on vascular pressures are minimal.',
            '**Upright**: gravity **adds** hydrostatic pressure to every vessel **below** the heart (in proportion to the column height) and **subtracts** it from vessels **above** the heart.',
            'Because arteries and veins at the same height gain the same hydrostatic pressure, the **driving pressure gradient (ΔP) across a vascular bed stays the same**.',
          ],
        },
        { type: 'slide', n: 10, caption: 'Recumbent vs upright: standing adds hydrostatic pressure below the heart and subtracts it above, while the arteriovenous gradient is unchanged.', identify: ['Heart level (reference)', 'Feet: pressures increased', 'Head: pressures decreased'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'If ΔP is unchanged, why do we pool blood on standing?',
          text: 'Driving pressure is unchanged, but **transmural pressure** in the leg veins rises by ~90 mmHg. Because **veins are highly compliant**, that transmural rise **distends them**, and ~500 mL of blood shifts into the legs (beyond). **Venous return ↓ → preload ↓ → stroke volume ↓ → MAP ↓**, which the **baroreceptor reflex** and the **skeletal-muscle pump** must correct. When they fail (autonomic neuropathy, volume depletion, α-blockers) → **orthostatic hypotension**.',
        },
      ],
    },
    {
      id: 'measurement',
      title: 'Measuring arterial blood pressure',
      nodes: [
        {
          type: 'list',
          items: [
            'Pressure technically differs at every point in the circuit, but it barely falls between the aortic valve and the large arteries; **"blood pressure" is the max and min pressure in a large artery during a cardiac cycle**.',
            '**Systolic** = maximum, during ejection. **Diastolic** = minimum, when the aortic valve is closed. **Pulse pressure = systolic − diastolic**. **Mean arterial pressure (MAP)** = the average pressure driving flow.',
          ],
        },
        {
          type: 'table',
          head: ['', 'Direct (arterial line)', 'Indirect (sphygmomanometer)'],
          rows: [
            ['Method', 'Catheter in the **brachial** (or radial) artery connected to a transducer', 'Inflatable cuff + stethoscope (or oscillometric device)'],
            ['Accuracy', '**Very accurate**; beat-to-beat', 'A little less accurate'],
            ['MAP', '**Actual** MAP computed by software (area under the curve)', '**Estimated** from SBP and DBP'],
            ['Downsides', '**Invasive**, expensive', 'Non-invasive, cheap'],
            ['Use', 'Emergency department, **ICU** (shock, vasopressors)', 'Everyday use, **screening**'],
          ],
        },
        { type: 'slide', n: 14, caption: 'Direct measurement: an intra-arterial catheter and transducer record the pressure waveform.', identify: ['Catheter', 'Transducer', 'Recorder'] },
        { type: 'slide', n: 16, caption: 'Korotkoff sounds: no sound while the cuff occludes the artery; tapping sounds begin just below systolic; sounds muffle and then disappear once cuff pressure falls below diastolic.', identify: ['Cuff above systolic: no sound', 'First sound = systolic pressure', 'Sounds disappear = diastolic pressure'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Where Korotkoff sounds come from',
          text: 'With cuff pressure **above systolic**, the brachial artery is **fully occluded**: no flow, no sound. As cuff pressure falls **just below systolic**, the artery opens only at the peak of each beat; blood spurts through a **narrowed lumen at high velocity**, so **Re rises and flow becomes turbulent**: tapping sounds (**= systolic**). Once cuff pressure falls **below diastolic**, the artery stays open throughout the cycle, flow returns to **laminar**, and sound disappears (**= diastolic**, Korotkoff phase V).',
        },
        {
          type: 'list',
          items: [
            '**Estimating MAP: MAP ≈ diastolic + ⅓ pulse pressure.** Example: 115/85 → PP 30 → MAP = 85 + 10 = **95 mmHg**.',
            'The weighting is ⅓ because at rest the heart spends about **⅔ of each cycle in diastole**, so the average sits closer to diastolic pressure.',
          ],
        },
        { type: 'slide', n: 17, caption: 'Estimating MAP = DBP + ⅓ PP; MAP is closer to diastolic pressure because diastole lasts longer.', identify: ['Systolic pressure', 'Diastolic pressure', 'Mean arterial pressure'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Measurement pitfalls (beyond lecture)',
          items: [
            'At **high heart rates**, diastole shortens, so MAP moves toward **DBP + ½ PP**; the ⅓ rule underestimates MAP in tachycardia.',
            'A **cuff that is too small** (or an arm held below heart level) **overestimates** BP; a cuff that is too large underestimates it.',
            '**Auscultatory gap**: in some hypertensive patients, sounds vanish between systolic and diastolic; palpate the radial pulse while inflating to avoid underestimating SBP.',
            '**MAP ≥ 65 mmHg** is the usual target in septic shock.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'reservoir',
      title: 'Large arteries as pressure reservoirs',
      nodes: [
        {
          type: 'list',
          items: [
            'The **aorta and large arteries** are conduits that carry blood to the tissues at high pressure **and** pressure reservoirs that maintain diastolic pressure and flow.',
            'Their walls have **many layers of elastic fibers** (high **elasticity**) in a thick wall with lots of smooth muscle (relatively **low compliance compared with veins**). They stretch, then quickly return to their original size and shape.',
            'In the **left ventricle**, pressure swings between almost 0 and systolic every beat. In the **aorta**, the swing is much smaller because diastolic pressure is maintained between ejections. This depends critically on the **compliance and elastic properties** of the large arteries.',
          ],
        },
        { type: 'slide', n: 21, caption: 'Pressure profile: LV pressure falls almost to 0 in diastole, but aortic pressure stays near 80 mmHg thanks to elastic recoil.', identify: ['Left ventricular pressure', 'Aortic pressure', 'Diastolic pressure maintained'] },
        { type: 'svg', title: 'Windkessel function and the effect of a stiff aorta', svg: windkesselSvg },
        {
          type: 'list',
          items: [
            'If the heart were a **continuous pump**, pressure would be steady. With an **intermittent pump** and **rigid tubes**, pressure would swing wildly and flow would stop in diastole. **Compliant, elastic arteries damp the swings.**',
            '**Systole**: the stretched aorta **stores** part of the stroke volume and its energy. **Diastole**: **elastic recoil** (the **Windkessel function**) maintains pressure and drives blood flow while the heart is not ejecting.',
            '**Compliance** = the ability to stretch (ΔV/ΔP) during systole; **elasticity** = the ability to return to original size and shape, propelling blood during diastole.',
          ],
        },
        { type: 'slide', n: 26, caption: 'Pressure-reservoir function: energy stored in the stretched arterial wall during systole drives forward flow during diastole.', identify: ['Systole: arteries expand', 'Diastole: elastic recoil drives flow'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'How a stiff aorta raises systolic and lowers diastolic pressure',
          text: 'Pulse pressure ≈ **stroke volume ÷ arterial compliance**. A stiff aorta cannot stretch to accept the stroke volume, so the same SV produces a **bigger pressure rise (↑ SBP)**. With no stored energy to release, pressure **falls faster in diastole (↓ or unchanged DBP)**. The result is a **wide pulse pressure** and **isolated systolic hypertension**, typical of the elderly. Stiffer arteries also return the reflected pressure wave earlier, during systole rather than diastole, which raises SBP further and lowers coronary perfusion pressure (beyond).',
        },
        { type: 'slide', n: 27, caption: 'Aortic pressure–volume curves at autopsy by age: compliance (ΔV/ΔP, the slope) decreases with age.', identify: ['Young aorta: steep curve (high compliance)', 'Old aorta: flat curve (low compliance)'] },
        { type: 'slide', n: 31, caption: 'Normal vs rigid arteries: without elastic stretch and recoil, systolic pressure rises and diastolic capillary flow is compromised.', identify: ['Normal compliance: stretch then recoil', 'Rigid arteries: minimal stretch, no recoil'] },
        {
          type: 'table',
          head: ['Pressure', 'Determinant', 'Direction'],
          rows: [
            ['**Systolic BP**', '**Stroke volume**', 'SV ↑ → SBP ↑'],
            ['', '**Aortic compliance**', 'Compliance ↓ → SBP ↑'],
            ['', '**Diastolic BP** (the starting point)', 'DBP ↑ → SBP ↑'],
            ['**Diastolic BP**', '**TPR** (primary determinant)', 'TPR ↑ → DBP ↑'],
            ['', '**Runoff** from the aorta (e.g., aortic regurgitation)', 'Runoff ↑ → DBP ↓'],
            ['', '**Diastolic time interval**', 'Longer diastole (bradycardia) → DBP ↓'],
            ['**Pulse pressure**', 'SV, compliance, MAP', '↑ SV, ↓ compliance, ↑ MAP → **widen** PP'],
          ],
        },
        { type: 'slide', n: 30, caption: 'Factors increasing aortic pulse pressure: higher stroke volume (↑ preload, ↑ inotropy, ↓ afterload, ↓ heart rate) or lower aortic compliance (age, arteriosclerosis, hypertension).', identify: ['Stroke volume', 'Aortic compliance', 'Aortic pulse pressure'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Pulse pressure patterns (beyond lecture)',
          items: [
            '**Wide PP**: **aortic regurgitation** (↑ SV, ↓ DBP from backflow; bounding "water-hammer" pulses), **isolated systolic hypertension** of aging, **hyperthyroidism**, **anemia**, **AV fistula**, **PDA**, exercise, complete heart block (large SV, long diastole).',
            '**Narrow PP**: **aortic stenosis** (pulsus parvus et tardus), **cardiac tamponade**, **severe heart failure**, **hypovolemia/hemorrhage** (↓ SV with compensatory ↑ TPR).',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'blood',
      title: 'Blood composition, hematocrit and viscosity',
      nodes: [
        {
          type: 'list',
          items: [
            'Blood = **plasma** (water-based solution) + **formed elements**: erythrocytes (RBCs), white blood cells (WBCs) and platelets. In the circulation it flows as a **suspension**; outside, it clots unless a **Ca²⁺ chelator** (EDTA, citrate) is added.',
            'Centrifuged whole blood separates into **plasma** (~**54–55%**), a **buffy coat** of WBCs and platelets (**< 1%**) and **packed RBCs** (~**45%**).',
            '**Hematocrit (Hct)** = the percentage of whole blood occupied by RBCs (height of RBC column ÷ total height × 100). **The buffy coat is not included.**',
            '**Plasma volume = (1 − Hct) × blood volume** (Hct as a fraction). A 70 kg person has ~5.5 L of blood; at Hct 0.45, RBC volume ≈ 2.5 L and plasma ≈ 3.0 L.',
          ],
        },
        { type: 'slide', n: 36, caption: 'Centrifuged whole blood: plasma (~55%), buffy coat (WBCs and platelets, < 1%) and packed RBCs (~45%).', identify: ['Plasma', 'Buffy coat', 'Packed red blood cells'] },
        {
          type: 'table',
          head: ['Change', 'Mechanism', 'Hct', 'RBC mass'],
          rows: [
            ['**Anemia**', '↓ RBC production or ↑ loss/destruction (chronic bleeding, hemolysis)', '↓', '↓'],
            ['**Primary polycythemia** (polycythemia vera)', 'Marrow neoplasm (JAK2) making RBCs autonomously; rare', '↑', '↑ (EPO **low**, beyond)'],
            ['**Secondary polycythemia**', 'Compensation for chronic hypoxemia (lung disease, altitude), EPO-secreting tumors; common', '↑', '↑ (EPO **high**, beyond)'],
            ['**Dehydration** (volume loss)', 'Plasma volume ↓, so RBCs are relatively concentrated', '↑', 'Unchanged (**relative polycythemia**)'],
            ['**Volume expansion**', 'Plasma volume ↑ (IV fluids, pregnancy), diluting RBCs', '↓', 'Unchanged (dilutional)'],
          ],
        },
        { type: 'slide', n: 39, caption: 'Hematocrit changes with RBC number (anemia, polycythemia) or with plasma volume (dehydration, volume expansion) even when RBC mass is unchanged.', identify: ['Normal', 'Anemia', 'Polycythemia', 'Dehydration'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'A wording correction',
          text: 'The slide calls polycythemia vera "the RBC version of leukemia." More precisely it is a **myeloproliferative neoplasm** (usually **JAK2 V617F**) in which the marrow overproduces mature red cells (often with high WBCs and platelets) **independently of EPO**. It is a clonal marrow disease that can transform into myelofibrosis or AML, but it is not itself a leukemia.',
        },
        {
          type: 'list',
          items: [
            '**Viscosity of whole blood rises (non-linearly) as hematocrit rises**.',
            '**Polycythemia** ↑ viscosity → ↑ resistance (R = 8ηL/πr⁴) → **↓ flow at any given pressure**. Clinical relevance: **chronic lung disease** (secondary polycythemia) and **blood doping** (EPO or transfusion in athletes).',
            '**Anemia** ↓ viscosity → ↑ Reynolds number (more turbulence). Anemia not only lowers O₂ carrying capacity, it also **compromises the efficiency of flow**.',
            'During laminar flow, RBCs gather along the **central axis** where velocity is highest. Small arteries branching off a larger vessel draw from the cell-poor outer layer (**plasma skimming**), so their **hematocrit and viscosity are lower**.',
          ],
        },
        { type: 'slide', n: 40, caption: 'Viscosity of whole blood rises steeply with hematocrit, far above plasma and water.', identify: ['Whole blood', 'Plasma', 'Water'] },
        { type: 'slide', n: 43, caption: 'Axial accumulation of RBCs and plasma skimming: side branches receive blood with a lower hematocrit.', identify: ['RBC-rich central stream', 'Cell-poor plasma layer', 'Side branch (plasma skimming)'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Polycythemia work-up in one line (beyond lecture)',
          text: '**Low SaO₂ + high EPO** → secondary to hypoxemia (COPD, altitude, cyanotic heart disease, sleep apnea). **Normal SaO₂ + high EPO** → EPO-secreting tumor (**RCC**, hepatocellular carcinoma, hemangioblastoma, leiomyoma) or exogenous EPO. **Normal SaO₂ + low EPO** → **polycythemia vera**. **Normal RBC mass** → relative polycythemia (dehydration).',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'resistance',
      title: 'Resistance in series and parallel circuits',
      nodes: [
        {
          type: 'list',
          items: [
            'In one vascular segment, **Poiseuille’s law** sets resistance: **R = 8ηL / πr⁴** (viscosity, length, radius to the 4th power).',
            '**Units**: 1 mmHg ÷ 1 mL/s = **1 peripheral resistance unit (PRU)**. The physical (CGS) unit is **dyn·s/cm⁵**.',
            '**Series**: every segment receives the **same flow**, and **resistances simply add** (R_T = R₁ + R₂ + R₃). Total resistance is **greater** than any single one.',
            '**Parallel**: flow is **divided** among the branches, and **reciprocals add** (1/R_T = 1/R₁ + 1/R₂ + 1/R₃). Total resistance is **less than the smallest branch**.',
            'In the body, **segments of one organ are in series** (artery → arteriole → capillary → venule → vein), while **organs are in parallel**. The systemic arterioles provide about **70% of TPR** and are the main site of regulation of TPR, MAP and tissue blood flow.',
          ],
        },
        { type: 'svg', title: 'Series vs parallel resistance', svg: resistSvg },
        { type: 'slide', n: 48, caption: 'Resistances in series: the same flow passes each segment, and R_total = R₁ + R₂ + R₃.', identify: ['R₁', 'R₂', 'R₃', 'Same flow through each'] },
        { type: 'slide', n: 49, caption: 'Resistances in parallel: flow divides, and 1/R_total = 1/R₁ + 1/R₂ + 1/R₃.', identify: ['Parallel branches', 'Flow divides', 'Total resistance below the smallest branch'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Two slide errors to fix in your notes',
          items: [
            '**Units (slide 46)**: the slide says "1 dyne·sec/cm⁵ = 1333 mmHg/mL/sec." It is the other way around: **1 PRU (mmHg·s/mL) = 1333 dyn·s/cm⁵**, because 1 mmHg = 1333 dyn/cm² and 1 mL = 1 cm³.',
            '**Parallel circuits (slide 49)**: the slide says parallel arrangement gives a "**minimal increase** in resistance." Adding a branch in parallel **decreases** total resistance; the total is always **less than the smallest individual resistance**. The intended point is that each organ adds little to total resistance and raising one organ’s resistance changes TPR only slightly.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why parallel beds lower TPR and protect each organ',
          text: 'Because each organ is a separate branch, the **full arterial pressure** is applied across every organ, and each organ can change its own resistance to change its own flow without much effect on the others. **Opening a new parallel path lowers TPR** (exercise vasodilation, the placenta in pregnancy, an **AV fistula**); **closing one raises TPR** (amputation, nephrectomy; beyond). A very low-resistance branch (AV fistula) can steal so much flow that CO must rise: **high-output heart failure** (beyond).',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Series vs parallel arithmetic',
          items: [
            'Series 2 + 3 + 5 = **10**.',
            'Parallel 2, 3, 6: 1/2 + 1/3 + 1/6 = 1 → **R_T = 1**.',
            'Two equal parallel resistors R → **R/2**; n equal → **R/n**.',
            'Doubling the resistance of one of 10 equal parallel organs raises TPR by only ~5% (beyond).',
          ],
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'A jugular venous pressure is measured at 13.6 cmH₂O. What is this in mmHg?',
      choices: [
        { text: '5 mmHg', why: 'Divides by about 2.7.' },
        { text: '10 mmHg', why: 'Correct. 1 mmHg = 1.36 cmH₂O, so 13.6 ÷ 1.36 = 10 mmHg.' },
        { text: '13.6 mmHg', why: 'Treats the units as equal.' },
        { text: '18.5 mmHg', why: 'Multiplies by 1.36 instead of dividing.' },
        { text: '136 mmHg', why: 'Off by an order of magnitude.' },
      ],
      answer: 1,
      explanation: 'Mercury is 13.6 times denser than water; 1 cmH₂O = 0.74 mmHg.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which pressure gradient is the major determinant of the diameter of a compliant blood vessel?',
      choices: [
        { text: 'Driving pressure along the vessel', why: 'Causes flow, not distension.' },
        { text: 'Transmural pressure across the wall', why: 'Correct. Inside-minus-outside pressure distends a compliant wall.' },
        { text: 'Atmospheric pressure', why: 'Not a gradient within the vessel.' },
        { text: 'Oncotic pressure', why: 'Drives fluid movement across capillaries (beyond), not vessel diameter.' },
        { text: 'Hydrostatic pressure alone, independent of tissue pressure', why: 'Hydrostatic pressure contributes, but what distends the wall is the net inside-minus-outside (transmural) pressure.' },
      ],
      answer: 1,
      explanation: 'Driving pressure → flow; transmural pressure → diameter; hydrostatic pressure → gravity effects.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'When a person moves from lying to standing, what happens in the vessels of the foot?',
      choices: [
        { text: 'Arterial pressure rises but venous pressure falls, raising the driving gradient', why: 'Both rise by the same hydrostatic column.' },
        { text: 'Both arterial and venous pressures rise by about the same amount, so the driving gradient is unchanged', why: 'Correct. Gravity adds ρgh to all vessels below the heart; ΔP across the bed stays the same.' },
        { text: 'Both pressures fall', why: 'Below the heart they rise.' },
        { text: 'No pressure changes occur', why: 'Hydrostatic pressure increases substantially (~90 mmHg).' },
        { text: 'Only capillary pressure changes', why: 'All vessels at that height are affected.' },
      ],
      answer: 1,
      explanation: 'Driving pressure is unchanged, but higher transmural pressure distends compliant veins, causing pooling.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'A patient’s blood pressure is 130/70 mmHg at a resting heart rate. What is the estimated MAP?',
      choices: [
        { text: '60 mmHg', why: 'That is the pulse pressure.' },
        { text: '80 mmHg', why: 'Adds only one-sixth of PP.' },
        { text: '90 mmHg', why: 'Correct. MAP ≈ DBP + ⅓ PP = 70 + 20 = 90.' },
        { text: '100 mmHg', why: 'The arithmetic average of SBP and DBP; overweights systole.' },
        { text: '110 mmHg', why: 'Adds ⅔ of PP.' },
      ],
      answer: 2,
      explanation: 'Diastole occupies about two-thirds of the cycle at rest.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'While deflating a sphygmomanometer cuff, the first tapping sound is heard at 142 mmHg and the sounds disappear at 88 mmHg. Which statement is correct?',
      choices: [
        { text: 'SBP 142, DBP 88; sounds come from turbulent flow through the partly compressed artery', why: 'Correct. First sound = systolic; disappearance = diastolic; Korotkoff sounds are turbulence.' },
        { text: 'SBP 88, DBP 142', why: 'Reversed.' },
        { text: 'Sounds are produced by valve closure', why: 'Heart sounds come from valves; Korotkoff sounds come from turbulence at the cuff.' },
        { text: 'Sounds stop because the artery is fully occluded', why: 'They stop because the artery is fully open and flow is laminar again.' },
        { text: 'MAP equals 115 mmHg', why: 'Estimated MAP = 88 + 18 = 106.' },
      ],
      answer: 0,
      explanation: 'Above systolic: occluded and silent. Between SBP and DBP: intermittent turbulent jets. Below DBP: open, laminar, silent.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which property of the aorta maintains arterial pressure and flow during diastole?',
      choices: [
        { text: 'Its high resistance', why: 'The aorta is a low-resistance conduit.' },
        { text: 'Elastic recoil of its wall (Windkessel function)', why: 'Correct. Energy stored when the wall stretched in systole drives flow while the valve is closed.' },
        { text: 'Contraction of aortic smooth muscle in diastole', why: 'Passive elastic recoil, not active contraction.' },
        { text: 'Backflow through the aortic valve', why: 'That is regurgitation, which lowers DBP.' },
        { text: 'Venous return', why: 'Venous return supplies preload; it does not maintain aortic diastolic pressure.' },
      ],
      answer: 1,
      explanation: 'Compliance lets the aorta stretch in systole; elasticity lets it recoil in diastole.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'With aging, the aorta loses elastic fibers and becomes stiffer. The most typical effect on blood pressure is:',
      choices: [
        { text: '↓ SBP, ↑ DBP, narrow pulse pressure', why: 'The opposite pattern.' },
        { text: '↑ SBP and wider pulse pressure', why: 'Correct. Lower compliance means the same SV raises pressure more, and recoil in diastole is lost.' },
        { text: 'No change in pressure, only in flow', why: 'Pressure changes substantially.' },
        { text: '↑ DBP only', why: 'DBP is typically normal or low in arterial stiffening.' },
        { text: '↓ MAP from reduced resistance', why: 'Stiffness does not lower TPR.' },
      ],
      answer: 1,
      explanation: 'Isolated systolic hypertension of the elderly reflects reduced aortic compliance.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'The primary determinant of diastolic blood pressure is:',
      choices: [
        { text: 'Stroke volume', why: 'Mainly a determinant of SBP and pulse pressure.' },
        { text: 'Total peripheral resistance', why: 'Correct. Higher TPR slows runoff from the arteries during diastole, keeping pressure up.' },
        { text: 'Aortic compliance alone', why: 'Contributes, but the lecture names TPR as the primary determinant.' },
        { text: 'Venous compliance', why: 'Affects preload, not DBP directly.' },
        { text: 'Hematocrit', why: 'A minor contributor via viscosity.' },
      ],
      answer: 1,
      explanation: 'DBP also falls with increased runoff (aortic regurgitation) and a longer diastole.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which change lowers diastolic pressure by increasing runoff of blood from the aorta?',
      choices: [
        { text: 'Aortic stenosis', why: 'Narrows the outflow; tends to narrow pulse pressure.' },
        { text: 'Aortic valve regurgitation', why: 'Correct. Blood leaks back into the LV in diastole, so aortic pressure falls faster and DBP drops.' },
        { text: 'Systemic arteriolar constriction', why: 'Raises TPR and DBP.' },
        { text: 'Tachycardia', why: 'Shortens diastole, which raises DBP.' },
        { text: 'Polycythemia', why: 'Raises resistance slightly.' },
      ],
      answer: 1,
      explanation: 'Aortic regurgitation: high SBP (large SV), low DBP (runoff) → very wide pulse pressure.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'A person has a blood volume of 5.0 L and a hematocrit of 40%. What is the plasma volume?',
      choices: [
        { text: '2.0 L', why: 'That is the RBC volume (0.40 × 5).' },
        { text: '2.5 L', why: 'Assumes Hct 50%.' },
        { text: '3.0 L', why: 'Correct. Plasma volume = (1 − 0.40) × 5.0 = 3.0 L.' },
        { text: '3.5 L', why: 'Uses Hct 30%.' },
        { text: '4.6 L', why: 'Subtracts the percentage number from liters.' },
      ],
      answer: 2,
      explanation: 'Leukocyte and platelet volume is negligible.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'After 2 days of vomiting, a patient’s hematocrit rises from 42% to 50%. The most likely explanation is:',
      choices: [
        { text: 'Increased erythropoietin release', why: 'EPO takes days to weeks to raise RBC mass and is not triggered by vomiting.' },
        { text: 'Decreased plasma volume concentrating the existing RBCs', why: 'Correct. Relative polycythemia: RBC mass is unchanged.' },
        { text: 'Polycythemia vera', why: 'A chronic marrow neoplasm, not an acute change.' },
        { text: 'Hemolysis', why: 'Would lower hematocrit.' },
        { text: 'Volume expansion', why: 'Would lower hematocrit.' },
      ],
      answer: 1,
      explanation: 'Hct changes with plasma volume as well as with RBC number.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Three vascular beds with resistances of 2, 3 and 6 units are arranged in parallel. What is the total resistance?',
      choices: [
        { text: '11 units', why: 'That is the series sum.' },
        { text: '6 units', why: 'The largest single resistance.' },
        { text: '3.7 units', why: 'The average.' },
        { text: '2 units', why: 'The smallest branch; total must be less than this.' },
        { text: '1 unit', why: 'Correct. 1/R_T = 1/2 + 1/3 + 1/6 = 1, so R_T = 1.' },
      ],
      answer: 4,
      explanation: 'In parallel, total resistance is less than the smallest individual resistance.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 78-year-old woman has a blood pressure of 172/68 mmHg on repeated visits. HR 72. Echocardiogram shows a normal aortic valve and normal LV function. Which mechanism best explains her blood pressure pattern?',
      choices: [
        { text: 'Increased stroke volume from aortic regurgitation', why: 'Her aortic valve is normal.' },
        { text: 'Loss of aortic compliance and elastic recoil with age', why: 'Correct. A stiff aorta raises SBP for the same SV and fails to sustain pressure in diastole: isolated systolic hypertension with a wide pulse pressure.' },
        { text: 'Markedly increased TPR', why: 'High TPR would raise DBP, which is low here.' },
        { text: 'Bradycardia lengthening diastole', why: 'Her heart rate is normal.' },
        { text: 'Hypovolemia', why: 'Would narrow pulse pressure and lower SBP.' },
      ],
      answer: 1,
      explanation: 'Age-related loss of elastin (and atherosclerosis) decreases aortic compliance, widening pulse pressure.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 45-year-old man with a bicuspid aortic valve has a blowing early diastolic decrescendo murmur at the left sternal border, bounding "water-hammer" pulses and head bobbing. BP 168/42 mmHg. Why is his diastolic pressure so low?',
      choices: [
        { text: 'Reduced TPR from sepsis', why: 'No infection; the murmur identifies the problem.' },
        { text: 'Increased runoff from the aorta back into the left ventricle during diastole', why: 'Correct. Aortic regurgitation empties the aorta in two directions during diastole, so DBP falls; the large SV raises SBP.' },
        { text: 'Increased aortic compliance', why: 'Higher compliance would narrow, not widen, pulse pressure.' },
        { text: 'Shortened diastolic interval', why: 'A shorter diastole raises DBP.' },
        { text: 'Increased blood viscosity', why: 'Not relevant.' },
      ],
      answer: 1,
      explanation: 'Runoff ↑ → DBP ↓; SV ↑ → SBP ↑; result: very wide pulse pressure.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'An 81-year-old man with complete heart block has a ventricular rate of 36/min. BP 166/52 mmHg. Which combination explains his wide pulse pressure?',
      choices: [
        { text: 'Smaller stroke volume and shorter diastole', why: 'Both are reversed.' },
        { text: 'Larger stroke volume (longer filling) raises SBP; longer diastole allows more runoff, lowering DBP', why: 'Correct. Slow rate → more filling → ↑ SV (↑ SBP), and a long diastolic interval → more runoff (↓ DBP).' },
        { text: 'Increased TPR', why: 'Would raise DBP.' },
        { text: 'Increased aortic compliance', why: 'Would narrow pulse pressure.' },
        { text: 'Decreased venous return', why: 'Would lower SV and SBP.' },
      ],
      answer: 1,
      explanation: 'The lecture lists the diastolic time interval as a determinant: longer diastole → lower DBP.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 59-year-old man in septic shock is on norepinephrine. The team places a radial arterial line instead of relying on cuff readings. What is the main physiological advantage?',
      choices: [
        { text: 'It is cheaper and non-invasive', why: 'It is invasive and more expensive.' },
        { text: 'It measures actual MAP continuously, beat to beat, instead of estimating it', why: 'Correct. The direct method computes the true MAP from the waveform, essential when titrating vasopressors to a MAP target.' },
        { text: 'It measures cardiac output directly', why: 'An arterial line measures pressure, not flow.' },
        { text: 'It measures venous pressure', why: 'That requires a central venous catheter.' },
        { text: 'It eliminates the effect of TPR on pressure', why: 'Pressure still equals CO × TPR.' },
      ],
      answer: 1,
      explanation: 'Direct measurement: very accurate, actual MAP, invasive; reserved for the ED and ICU.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 66-year-old man with severe COPD has an SaO₂ of 86% on room air. His hematocrit is 59% and EPO is elevated. Compared with a normal hematocrit, which change in his circulation is expected?',
      choices: [
        { text: 'Lower blood viscosity and lower vascular resistance', why: 'Viscosity rises with hematocrit.' },
        { text: 'Higher blood viscosity and vascular resistance, reducing flow at a given pressure', why: 'Correct. Secondary polycythemia raises η, and R = 8ηL/πr⁴ rises with it.' },
        { text: 'Increased turbulence from lower viscosity', why: 'Higher viscosity lowers the Reynolds number.' },
        { text: 'Unchanged plasma volume fraction', why: 'With Hct 59%, the plasma fraction is lower.' },
        { text: 'Decreased O₂ carrying capacity', why: 'More RBCs increase O₂ content per liter; this is the compensation.' },
      ],
      answer: 1,
      explanation: 'Secondary polycythemia raises O₂ content but at the cost of higher viscosity and resistance.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 70-year-old woman becomes lightheaded each morning when she gets out of bed. Supine BP 132/80; after 3 minutes standing, 104/66 with no rise in heart rate. She has long-standing diabetes with peripheral neuropathy. What causes the fall in pressure on standing?',
      choices: [
        { text: 'Standing lowers the arteriovenous driving gradient in the legs', why: 'The driving gradient is unchanged; both pressures rise equally.' },
        { text: 'Increased transmural pressure distends compliant leg veins, pooling blood and reducing venous return, and her impaired baroreflex fails to compensate', why: 'Correct. Hydrostatic pressure raises venous transmural pressure; without sympathetic reflexes (autonomic neuropathy), preload and CO fall.' },
        { text: 'Increased arterial compliance in the legs', why: 'Veins, not arteries, pool the blood.' },
        { text: 'Increased TPR', why: 'That would raise, not lower, pressure.' },
        { text: 'Decreased hematocrit on standing', why: 'Hematocrit does not change acutely with posture.' },
      ],
      answer: 1,
      explanation: 'Neurogenic orthostatic hypotension: falling BP without a compensatory rise in heart rate.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 52-year-old man on hemodialysis has a large upper-arm arteriovenous fistula. He develops exertional dyspnea, tachycardia and a wide pulse pressure; echo shows a high cardiac output. Manual compression of the fistula slows his heart rate (Nicoladoni–Branham sign). What is the mechanism?',
      choices: [
        { text: 'The fistula adds a low-resistance parallel pathway, lowering TPR and forcing a higher cardiac output to maintain MAP', why: 'Correct. Adding a parallel branch lowers total resistance; CO rises to keep MAP = CO × TPR, eventually causing high-output heart failure.' },
        { text: 'The fistula adds resistance in series, raising afterload', why: 'A fistula is in parallel and lowers resistance.' },
        { text: 'The fistula increases blood viscosity', why: 'No effect on viscosity.' },
        { text: 'The fistula decreases venous return', why: 'It increases venous return by shunting arterial blood directly into veins.' },
        { text: 'Compression lowers TPR further', why: 'Compression removes the parallel branch, raising TPR, which triggers a baroreflex slowing of the heart.' },
      ],
      answer: 0,
      explanation: 'In parallel, adding a branch decreases total resistance; removing it increases total resistance.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A 31-year-old woman at 24 weeks of gestation has a BP of 102/58 mmHg (pre-pregnancy 118/76) with a heart rate of 88. Cardiac output is 40% above her pre-pregnancy value. Which best explains the lower diastolic pressure?',
      choices: [
        { text: 'Reduced cardiac output', why: 'CO is increased.' },
        { text: 'A fall in TPR from progesterone-mediated vasodilation and the low-resistance placental circulation added in parallel', why: 'Correct. DBP is set mainly by TPR; TPR falls more than CO rises in mid-pregnancy.' },
        { text: 'Increased blood viscosity', why: 'Dilutional anemia of pregnancy lowers viscosity.' },
        { text: 'Increased aortic stiffness', why: 'Would raise SBP and widen the pulse pressure.' },
        { text: 'Aortic regurgitation', why: 'No murmur or valve disease described.' },
      ],
      answer: 1,
      explanation: 'MAP = CO × TPR: a larger fall in TPR than rise in CO lowers MAP and DBP in the second trimester.',
      omm: false,
      beyondLecture: true,
    },
  ],
};
