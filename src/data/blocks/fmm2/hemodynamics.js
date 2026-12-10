// Source: FMM2/Physiology_export (1).zip › PHY#9 - Hemodynamics 2026.pptx — Robert A. Johnson, PhD FAHA (49 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const poiseuilleSvg = `
<svg viewBox="0 0 680 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Poiseuille's law: resistance equals 8 times viscosity times length divided by pi times radius to the fourth power. A tube of radius r carries 16 units of flow; halving the radius raises resistance 16-fold and drops flow to 1 unit at the same pressure difference. Viscosity (hematocrit) and length change resistance slowly; radius, set by arteriolar smooth muscle, changes it quickly and powerfully.">
<style>
.hd-t{fill:var(--ink);font-size:13px;font-weight:700}
.hd-n{fill:var(--ink);font-size:12px;font-weight:700}
.hd-s{fill:var(--muted);font-size:10.5px}
.hd-e{fill:var(--ink);font-size:17px;font-weight:700}
</style>
<defs><marker id="hd-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--c1)"/></marker></defs>
<text class="hd-t" x="340" y="18" text-anchor="middle">Poiseuille: radius dominates resistance</text>
<rect x="210" y="30" width="260" height="58" rx="8" fill="var(--fill5)" stroke="var(--c5)"/>
<text class="hd-e" x="340" y="56" text-anchor="middle">R = 8 · η · L / (π · r⁴)</text>
<text class="hd-s" x="340" y="78" text-anchor="middle">flow Q = ΔP / R   (ΔP held constant below)</text>
<rect x="30" y="112" width="300" height="56" rx="4" fill="var(--fill1)" stroke="var(--c1)"/>
<g stroke="var(--c1)" stroke-width="3">
<line x1="50" y1="126" x2="150" y2="126" marker-end="url(#hd-ar)"/><line x1="50" y1="140" x2="150" y2="140" marker-end="url(#hd-ar)"/><line x1="50" y1="154" x2="150" y2="154" marker-end="url(#hd-ar)"/>
<line x1="190" y1="126" x2="290" y2="126" marker-end="url(#hd-ar)"/><line x1="190" y1="140" x2="290" y2="140" marker-end="url(#hd-ar)"/><line x1="190" y1="154" x2="290" y2="154" marker-end="url(#hd-ar)"/>
</g>
<text class="hd-n" x="30" y="186">Radius r → R = 1, flow = 16 units</text>
<rect x="30" y="206" width="300" height="28" rx="4" fill="var(--fill1)" stroke="var(--c1)"/>
<line x1="150" y1="220" x2="210" y2="220" stroke="var(--c1)" stroke-width="3" marker-end="url(#hd-ar)"/>
<text class="hd-n" x="30" y="252">Radius r/2 → R × 16, flow = 1 unit</text>
<text class="hd-s" x="30" y="268">(2⁴ = 16: halve the radius, lose ~94% of flow)</text>
<rect x="360" y="108" width="290" height="168" rx="8" fill="var(--paper)" stroke="var(--line)"/>
<text class="hd-n" x="375" y="128">Determinant → effect on R</text>
<text class="hd-n" x="375" y="152">η viscosity ↑ → R ↑</text>
<text class="hd-s" x="375" y="166">set mainly by hematocrit (polycythemia ↑, anemia ↓)</text>
<text class="hd-n" x="375" y="190">L length ↑ → R ↑</text>
<text class="hd-s" x="375" y="204">fixed; a reason organs are not in series</text>
<text class="hd-n" x="375" y="228">r radius ↓ → R ↑↑↑ (to the 4th power)</text>
<text class="hd-s" x="375" y="242">arteriolar smooth muscle tone: fast, efficient</text>
<text class="hd-s" x="375" y="264">η and L: long-term · r: acute and powerful</text>
</svg>`;

const turbulenceSvg = `
<svg viewBox="0 0 680 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Laminar versus turbulent flow. In laminar flow blood moves in concentric layers with a parabolic velocity profile: the layer at the wall is stationary and velocity is greatest in the center. At a stenosis velocity increases; just past it, where the vessel widens abruptly while velocity is still high, flow becomes turbulent with random vectors that produce a bruit and a mosaic on color Doppler. Reynolds number equals density times diameter times velocity divided by viscosity; below about 2000 flow is laminar and above about 3000 it is turbulent. Turbulence is promoted by high velocity, low viscosity (anemia) and abrupt widening (aneurysm, post-stenotic dilation).">
<style>
.tb-t{fill:var(--ink);font-size:13px;font-weight:700}
.tb-n{fill:var(--ink);font-size:12px;font-weight:700}
.tb-s{fill:var(--muted);font-size:10.5px}
.tb-e{fill:var(--ink);font-size:15px;font-weight:700}
</style>
<defs>
<marker id="tb-ar" viewBox="0 0 8 8" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--c2)"/></marker>
<marker id="tb-ar2" viewBox="0 0 8 8" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--c1)"/></marker>
</defs>
<text class="tb-t" x="340" y="18" text-anchor="middle">Laminar vs turbulent flow</text>
<text class="tb-n" x="165" y="44" text-anchor="middle">Laminar: parabolic profile</text>
<line x1="30" y1="58" x2="300" y2="58" stroke="var(--ink)" stroke-width="3"/>
<line x1="30" y1="162" x2="300" y2="162" stroke="var(--ink)" stroke-width="3"/>
<g stroke="var(--c2)" stroke-width="2.5">
<line x1="60" y1="66" x2="86" y2="66" marker-end="url(#tb-ar)"/>
<line x1="60" y1="80" x2="140" y2="80" marker-end="url(#tb-ar)"/>
<line x1="60" y1="95" x2="182" y2="95" marker-end="url(#tb-ar)"/>
<line x1="60" y1="110" x2="200" y2="110" marker-end="url(#tb-ar)"/>
<line x1="60" y1="125" x2="182" y2="125" marker-end="url(#tb-ar)"/>
<line x1="60" y1="140" x2="140" y2="140" marker-end="url(#tb-ar)"/>
<line x1="60" y1="154" x2="86" y2="154" marker-end="url(#tb-ar)"/>
</g>
<text class="tb-s" x="214" y="114">fastest at center</text>
<text class="tb-s" x="165" y="180" text-anchor="middle">wall layer stationary · parallel vectors · silent</text>
<text class="tb-n" x="510" y="44" text-anchor="middle">Stenosis → turbulence</text>
<path d="M360,58 L440,58 Q470,58 480,84 Q490,58 520,58 L650,58" fill="none" stroke="var(--ink)" stroke-width="3"/>
<path d="M360,162 L440,162 Q470,162 480,136 Q490,162 520,162 L650,162" fill="none" stroke="var(--ink)" stroke-width="3"/>
<path d="M448,60 Q470,62 480,84 Q490,62 512,60 Z" fill="var(--c5)" opacity="0.6"/>
<path d="M448,160 Q470,158 480,136 Q490,158 512,160 Z" fill="var(--c5)" opacity="0.6"/>
<line x1="372" y1="110" x2="432" y2="110" stroke="var(--c2)" stroke-width="2.5" marker-end="url(#tb-ar)"/>
<line x1="456" y1="110" x2="512" y2="110" stroke="var(--c1)" stroke-width="4" marker-end="url(#tb-ar2)"/>
<text class="tb-s" x="482" y="102" text-anchor="middle">v ↑</text>
<g fill="none" stroke="var(--c1)" stroke-width="2">
<path d="M528,84 a12,12 0 1,1 0,24"/><path d="M560,124 a14,14 0 1,0 0,-26"/><path d="M590,78 a10,10 0 1,1 4,20"/>
<path d="M600,136 a12,12 0 1,1 -6,-20"/><path d="M540,140 a10,10 0 1,0 10,-14"/><path d="M620,104 a9,9 0 1,1 4,16"/>
</g>
<text class="tb-s" x="510" y="180" text-anchor="middle">random vectors · vibration → bruit / murmur</text>
<rect x="30" y="200" width="620" height="108" rx="8" fill="var(--fill2)" stroke="var(--c2)"/>
<text class="tb-e" x="340" y="224" text-anchor="middle">Re = ρ · d · v / η     (&lt; 2000 laminar · &gt; 3000 turbulent)</text>
<text class="tb-n" x="50" y="250">↑ velocity</text>
<text class="tb-s" x="50" y="266">stenosis, high cardiac</text>
<text class="tb-s" x="50" y="280">output, valve disease</text>
<text class="tb-n" x="250" y="250">↓ viscosity</text>
<text class="tb-s" x="250" y="266">anemia (flow murmur);</text>
<text class="tb-s" x="250" y="280">Re ∝ 1/η</text>
<text class="tb-n" x="450" y="250">Abrupt widening</text>
<text class="tb-s" x="450" y="266">aneurysm, post-stenotic segment</text>
<text class="tb-s" x="450" y="280">(fast jet enters a wide lumen)</text>
<text class="tb-s" x="340" y="300" text-anchor="middle">Halve diameter at constant flow: v × 4, d × ½ → Re × 2</text>
</svg>`;

export default {
  summary: [
    'The vasculature does three things besides carrying blood: it sets **TPR** (with CO, one of the two determinants of MAP), it **distributes** flow among organs by changing each bed’s resistance, and it shapes cardiac output by setting **preload** (venous tone → venous return) and **afterload** (aortic pressure).',
    '**Flow = velocity × cross-sectional area (Q = v × A)**. Within one vessel, narrowing raises velocity (the basis of **Doppler** detection of stenosis). Across the whole circuit, the summed area rises with branching, so velocity is **lowest in capillaries**.',
    '**Ohm’s law: Q = ΔP / R**. Flow depends on the **pressure difference**, not absolute pressure. For the systemic circuit: **MAP = CO × TPR = HR × SV × TPR**.',
    '**Poiseuille: R = 8ηL / πr⁴**. Viscosity (hematocrit) and length change slowly; **radius changes resistance acutely and powerfully** (halve r → **R × 16**). Arteriolar smooth-muscle tone is therefore the body’s main resistance control.',
    'Poiseuille assumes a **rigid, straight, unbranched tube, steady flow, Newtonian fluid and laminar flow**: none is fully true in vivo. Above a critical velocity flow becomes **turbulent** (less efficient, noisy). **Reynolds number = ρdv/η**: >3000 turbulent. Turbulence is promoted by **↑ velocity (stenosis)**, **↓ viscosity (anemia)** and abrupt widening (aneurysm), and is heard as **bruits, murmurs and Korotkoff sounds**.',
  ],
  sections: [
    {
      id: 'vascular-cardiac',
      title: 'How the vasculature and heart interact',
      nodes: [
        {
          type: 'list',
          items: [
            'Goal: **adequate tissue blood flow matched to current metabolic demand**.',
            '**Cardiac output (CO)** sets how much blood enters the circuit and is one of the **two fundamental determinants of arterial pressure**. The other, located in the vascular circuit, is **total peripheral resistance (TPR)**.',
            '**Tissue vascular resistance** contributes to TPR **and** is one of the two determinants of that tissue’s blood flow (the other is arterial pressure).',
            'The vessels also feed back on the heart: **preload** is largely set by **venous return**, which depends partly on **venous smooth muscle tone**; **afterload**, in a person with normal anatomy, is set mainly by **aortic blood pressure**.',
          ],
        },
        { type: 'slide', n: 4, caption: 'Concept map: CO and TPR determine arterial pressure; arterial pressure and tissue resistance determine tissue flow.', identify: ['Cardiac output', 'Total peripheral resistance', 'Tissue vascular resistance', 'Tissue blood flow'] },
        { type: 'slide', n: 5, caption: 'Coupling factors: the vasculature affects cardiac output through preload (venous return, venous tone) and afterload (aortic pressure).', identify: ['Heart rate', 'Myocardial contractility', 'Preload', 'Afterload'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Drugs that act on each coupling factor (beyond lecture)',
          items: [
            '**Venodilators** (nitroglycerin) ↓ venous tone → ↓ venous return → **↓ preload** (relieves pulmonary congestion and angina).',
            '**Arteriolar dilators** (hydralazine) ↓ TPR → **↓ afterload** → reflex tachycardia.',
            '**Mixed** (nitroprusside, ACE inhibitors) ↓ both.',
            '**α₁ agonists** (phenylephrine) ↑ TPR and venous tone → ↑ MAP with reflex bradycardia.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'flow-velocity',
      title: 'Flow, velocity and cross-sectional area',
      nodes: [
        {
          type: 'table',
          head: ['Quantity', 'Definition', 'Units'],
          rows: [
            ['**Velocity (v)**', 'Distance ÷ time: how fast a particle moves', 'cm/s'],
            ['**Flow (F or Q)**', 'Volume ÷ time: how much passes a point', 'mL/min, L/min'],
            ['**Link**', 'Volume = distance × area, so **Q = v × A** and **v = Q / A**', ''],
          ],
        },
        { type: 'slide', n: 8, caption: 'Within one segment, the same flow passing a narrower area must move faster (5 cm²/s through 5 cm² vs 1 cm²: velocity 1 vs 5 cm/s).', identify: ['Wide cross-section: slow velocity', 'Narrow cross-section: fast velocity', 'Flow is the same'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why Doppler looks at velocity, not flow',
          text: 'The **Doppler shift** depends on how fast red cells move (velocity), not on volume flow. Since v = Q/A, a **stenosis** (↓ A) with the same flow produces a **velocity jump** that Doppler detects easily; this is how **carotid** and **valvular** stenoses are graded. Color Doppler also maps **direction**: laminar flow shows uniform color, while turbulent flow shows a **mosaic of random vectors**.',
        },
        { type: 'slide', n: 9, caption: 'Doppler sonogram of internal carotid artery stenosis: peak velocity rises sharply across the narrowed segment.', identify: ['Normal ICA velocity waveform', 'Increased peak velocity at stenosis'] },
        {
          type: 'list',
          items: [
            '**Within one vessel**: as cross-sectional area falls, velocity rises.',
            '**Across the whole circuit**: branching multiplies the number of vessels, so **total** cross-sectional area **rises** and velocity **falls**, reaching a minimum at the **capillaries** (ideal for nutrient exchange).',
            'These two statements do not conflict: the first compares a narrow part of one tube with a wide part; the second compares the **sum** of all parallel vessels at each level.',
          ],
        },
        { type: 'slide', n: 10, caption: 'Total cross-sectional area (rising to a maximum at capillaries) and velocity (falling to a minimum there) are mirror images.', identify: ['Aorta', 'Capillaries', 'Venae cavae', 'Velocity', 'Total area'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Bernoulli at a stenosis (beyond lecture)',
          text: 'As blood speeds up through a narrowing, its **lateral (static) pressure falls** (kinetic energy rises at the expense of pressure). Echocardiography uses the simplified Bernoulli equation **ΔP ≈ 4v²** (v in m/s) to estimate a valve gradient: an aortic jet of **4 m/s ≈ 64 mmHg** = severe aortic stenosis.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'ohm',
      title: 'Ohm’s law: flow, pressure and resistance',
      nodes: [
        {
          type: 'list',
          items: [
            'Electrical circuit: **current = voltage difference ÷ resistance**. Circulation: **flow (F) = pressure difference (ΔP) ÷ resistance (R)**.',
            'Flow depends on the **pressure difference**, not the absolute pressures: a tube with 100 → 10 mmHg carries the same flow as one with 500 → 410 mmHg if R is the same.',
            '**Flow is directly related to ΔP** (double ΔP, double flow) **if the flow is laminar**.',
            '**Flow is inversely related to R** (double R, halve flow).',
            'Whole body: **MAP = CO × TPR = HR × SV × TPR**, where MAP is the pressure gradient (assuming CVP is minimal), CO is the total flow and TPR is the resistance.',
          ],
        },
        { type: 'slide', n: 13, caption: 'Flow depends on the pressure difference (P₁ − P₂), not on absolute pressure.', identify: ['P₁ (upstream pressure)', 'P₂ (downstream pressure)', 'ΔP drives flow'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why "pressure difference" matters clinically',
          text: 'Organ perfusion depends on the gradient across the organ, not just arterial pressure. **Cerebral perfusion pressure = MAP − ICP**; **coronary perfusion pressure ≈ aortic diastolic − LV end-diastolic pressure**; **abdominal perfusion = MAP − intra-abdominal pressure** (beyond). Raising the downstream pressure (intracranial hypertension, high LVEDP, compartment syndrome) cuts flow even with a normal blood pressure.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'poiseuille',
      title: 'Poiseuille’s law: what sets resistance',
      nodes: [
        { type: 'svg', title: 'Poiseuille’s law and the fourth-power effect', svg: poiseuilleSvg },
        {
          type: 'list',
          items: [
            'The **Poiseuille–Hagen formula**: **Flow = π · ΔP · r⁴ / (8 · η · L)**, so **R = 8ηL / πr⁴**. Since 8 and π are constants, resistance depends on three things:',
            '**η (viscosity)**: R is **directly** related. Blood viscosity rises with **hematocrit**, so polycythemia raises R.',
            '**L (length)**: R is **directly** related. A good reason **not** to have organs coupled in series (their lengths would add).',
            '**r (radius) to the 4th power**: R is **inversely** related to r⁴. **Doubling the radius cuts R 16-fold; halving it raises R 16-fold.** Radius has by far the greatest influence.',
            'Practical translation: **η and L influence R long-term** (hematocrit changes over weeks; vessel length is fixed); **r influences R acutely and greatly**.',
          ],
        },
        { type: 'slide', n: 21, caption: 'Relative viscosity of blood rises steeply (non-linearly) with hematocrit; plasma alone is only slightly more viscous than water.', identify: ['Whole blood', 'Plasma', 'Hematocrit (%)'] },
        { type: 'slide', n: 23, caption: 'Radius effect: halving the radius raises resistance 16-fold (2⁴).', identify: ['Radius r: R = 1', 'Radius r/2: R = 16'] },
        {
          type: 'list',
          items: [
            'Concentric layers of **smooth muscle** in arterioles allow quick, efficient adjustment of resistance.',
            'Vessels are **partially contracted at all times** (**vascular tone**), so they can both **constrict** and **dilate** from baseline.',
            'Contraction changes **incrementally** with **intracellular Ca²⁺**.',
            'Changing **arteriolar diameter** is the **fastest and most efficient** way to change vascular resistance.',
          ],
        },
        { type: 'slide', n: 25, caption: 'Vascular tone: arterioles sit partly constricted, so dilation (diameter 2× ↑, R 16× ↓) or constriction (diameter 2× ↓, R 16× ↑) is possible.', identify: ['Vasodilation', 'Normal vascular tone', 'Vasoconstriction'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Fourth-power arithmetic to know cold',
          items: [
            'Radius ↓ 50% → R × 16 → flow ÷ 16 (at constant ΔP).',
            'Radius ↓ 20% (to 0.8) → R × 1/0.8⁴ = × 2.4 → flow ↓ ~60%.',
            'Radius ↑ 19% → R roughly halves (1.19⁴ ≈ 2).',
            'Hematocrit 45 → 65% roughly **doubles** viscosity, and therefore R (beyond).',
          ],
        },
      ],
    },
    {
      id: 'assumptions',
      title: 'Where Poiseuille’s assumptions fail',
      nodes: [
        {
          type: 'table',
          head: ['Assumption', 'Reality in the circulation', 'Consequence'],
          rows: [
            ['Fluid is **incompressible**', 'Essentially true for blood', '—'],
            ['Tube is **rigid** (zero compliance)', 'Vessels have **finite compliance** (veins very compliant, arteries less)', 'Radius changes with transmural pressure, so R falls as pressure rises'],
            ['Tube is **straight, cylindrical, unbranched**, constant radius', 'Vessels **branch** and taper throughout', 'Branch points disturb flow (atherosclerosis favors branch points, beyond)'],
            ['Flow is **steady**', 'Flow is **pulsatile** in arteries, nearly steady in capillaries', 'Peak velocities and pressures exceed the means'],
            ['Viscosity is **constant** (Newtonian, ideal fluid)', 'Blood is a **suspension of cells in plasma**, not an ideal fluid', 'Viscosity varies with hematocrit, vessel size and shear rate'],
            ['Flow is **laminar**', 'Becomes **turbulent** above critical velocity', 'Flow no longer rises linearly with ΔP'],
          ],
        },
        {
          type: 'list',
          items: [
            '**Compliance** = **ΔV / ΔP**. A **rigid tube** has zero compliance (ΔV = 0, so adding volume sends pressure up steeply). A tube with **infinite compliance** takes volume without any pressure change (ΔP = 0). Real vessels lie between, with veins much more compliant than arteries.',
          ],
        },
        { type: 'slide', n: 32, caption: 'Pulsatility varies along the circuit: large in the aorta and arteries, damped to nearly steady flow by the capillaries.', identify: ['Pulsatile arterial pressure', 'Nearly steady capillary pressure'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Blood is non-Newtonian (beyond lecture)',
          items: [
            '**Shear thinning**: at low flow (low shear), red cells stack into **rouleaux** and apparent viscosity **rises**; at high shear they disperse and align, so viscosity falls. This is why viscosity becomes a problem in **low-flow states** (shock, venous stasis).',
            '**Fåhræus–Lindqvist effect**: in tubes under ~300 µm, red cells migrate to the center, leaving a cell-poor plasma layer along the wall, so **apparent viscosity falls** in small arterioles (until capillary size, where cells must deform single-file).',
            '**Plasma viscosity** depends on proteins: **Waldenström macroglobulinemia** (IgM pentamers) causes **hyperviscosity syndrome** (headache, blurred vision, retinal "sausage" veins) even with a normal hematocrit.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'turbulence',
      title: 'Laminar vs turbulent flow',
      nodes: [
        {
          type: 'list',
          items: [
            'Because of viscosity, blood flows in **concentric layers (laminae)**. The infinitely thin layer touching the wall (layer 0) **does not move**; each layer toward the center moves faster.',
            'The velocity profile is a **parabola**, with **maximum velocity in the central axis**. This highly organized pattern is **laminar flow**.',
            'By Ohm’s law, flow rises **linearly** with ΔP **as long as flow is laminar**. Once **critical velocity** is reached, flow becomes **turbulent**: disorganized, energy is wasted in eddies, and the pressure–flow curve **flattens** (more ΔP buys less extra flow).',
          ],
        },
        { type: 'slide', n: 38, caption: 'Laminar flow: concentric layers, stationary at the wall, fastest at the center (parabolic profile).', identify: ['Layer at the wall (velocity 0)', 'Central axis (maximum velocity)', 'Parabolic velocity profile'] },
        { type: 'slide', n: 40, caption: 'Pressure–flow relationship: linear while laminar; above critical velocity (Reynolds number > ~2000) flow becomes turbulent and the curve flattens.', identify: ['Laminar region', 'Critical velocity', 'Turbulent region'] },
        { type: 'svg', title: 'Laminar flow, stenosis and the Reynolds number', svg: turbulenceSvg },
        {
          type: 'table',
          head: ['', 'Laminar', 'Turbulent'],
          rows: [
            ['Structure', 'Lamellar sheets', 'No lamellae'],
            ['Velocity vectors', 'Parallel', 'Random'],
            ['Vibration', 'Low (silent)', '**High → sounds**'],
            ['Efficiency', '**High**', '**Low** (more pressure needed per unit flow)'],
          ],
        },
        {
          type: 'list',
          items: [
            '**Reynolds number (Re) = diameter (d) × velocity (v) × density (ρ) / viscosity (η)**. A dimensionless predictor: **Re < 2000 → laminar; Re > 3000 → turbulent**.',
            'Conditions that promote turbulence (lecture): **increased velocity (stenosis)**, **increased diameter (aneurysm)**, **decreased viscosity (anemia)**.',
            'At a **50% diameter reduction**: area falls to ¼, so **velocity rises 4-fold** (velocity is inversely related to radius squared); d halves; **net Re rises 2-fold**. Narrowing increases the chance of turbulence.',
            'Past a **stenotic plaque**, the diameter suddenly widens while velocity is still high → turbulence ↑. Turbulence and other hemodynamic factors promote abnormal ballooning: **post-stenotic dilation and aneurysm formation**.',
          ],
        },
        { type: 'slide', n: 43, caption: 'Reynolds number and the conditions that promote turbulence.', identify: ['Re < 2000: laminar', 'Re > 3000: turbulent', 'Stenosis, aneurysm, anemia'] },
        { type: 'slide', n: 44, caption: 'Stenosis raises velocity; the abrupt widening beyond it creates turbulence that favors aneurysm formation.', identify: ['Atherosclerotic plaque (stenosis)', 'Post-stenotic turbulence', 'Aortic aneurysm'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Clarification: wider alone does not mean more turbulent',
          text: 'The slide lists "**increased diameter (aneurysm)**" as a cause of turbulence because d is in the numerator of Re. But at a constant flow, widening a vessel **slows** the blood (v ∝ 1/d²), so **Re actually falls** (Re ∝ 1/d). Turbulence in an aneurysm or a post-stenotic segment comes from the **abrupt** expansion: a fast jet enters a wide lumen, separates from the wall and forms eddies. On exams, pick "**abrupt widening/aneurysm**" as a turbulence promoter, but explain it by flow separation, not by "bigger d".',
        },
        {
          type: 'table',
          head: ['Sound from turbulence/vibration', 'Normal or abnormal', 'Mechanism'],
          rows: [
            ['**Heart sounds** (S1, S2)', 'Normal', 'Vibrations when the valves snap shut and blood decelerates (more vibration than true turbulence, beyond)'],
            ['**Korotkoff sounds**', 'Practical: non-invasive BP measurement', 'Partly compressed brachial artery → high-velocity jet → turbulence'],
            ['**Bruit**', 'Abnormal', 'Turbulence through a **vascular stenosis** (carotid, renal artery, AV fistula)'],
            ['**Murmur**', 'Abnormal (or benign flow murmur)', 'Turbulence through a diseased **valve**, septal defect, or high-flow state (anemia, pregnancy, fever)'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'High-yield turbulence clues',
          items: [
            '**Anemia**: ↓ viscosity **and** ↑ velocity (high-output state) → ↑ Re → **systolic flow murmur** that disappears after transfusion. The lecture’s point: anemia cuts O₂ capacity **and** the efficiency of flow.',
            '**Carotid bruit**: turbulence at a stenosis; graded by Doppler peak systolic velocity (beyond).',
            '**Renal artery stenosis**: abdominal/flank bruit + resistant hypertension (beyond).',
            '**Post-stenotic dilation** of the ascending aorta in **aortic stenosis** (beyond).',
          ],
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Blood flows at 5 mL/s through a vessel segment with a cross-sectional area of 1 cm². What is its mean velocity?',
      choices: [
        { text: '0.2 cm/s', why: 'Divides area by flow (A/Q).' },
        { text: '1 cm/s', why: 'Would require an area of 5 cm².' },
        { text: '5 cm/s', why: 'Correct. v = Q/A = 5 cm³/s ÷ 1 cm² = 5 cm/s.' },
        { text: '25 cm/s', why: 'Multiplies instead of dividing.' },
        { text: 'Cannot be determined without pressure', why: 'v = Q/A needs only flow and area.' },
      ],
      answer: 2,
      explanation: 'Q = v × A, so v = Q/A (1 mL = 1 cm³).',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Doppler ultrasound is well suited to detecting arterial stenosis because it directly measures:',
      choices: [
        { text: 'Volume flow, which falls at a stenosis', why: 'Doppler measures velocity; flow through a moderate stenosis may be unchanged.' },
        { text: 'Blood velocity, which rises where cross-sectional area falls', why: 'Correct. The Doppler shift depends on velocity; v = Q/A rises sharply at a narrowing.' },
        { text: 'Lateral wall pressure', why: 'Doppler does not measure pressure (gradients are estimated from velocity).' },
        { text: 'Blood viscosity', why: 'Not measured by Doppler.' },
        { text: 'Vessel compliance', why: 'Not directly measured.' },
      ],
      answer: 1,
      explanation: 'Color Doppler also shows the direction of the velocity vectors, revealing turbulence as a mosaic.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Tube A has a pressure of 100 mmHg at its inlet and 10 mmHg at its outlet. Tube B, of identical resistance, has 500 mmHg in and 410 mmHg out. Compared with A, flow through B is:',
      choices: [
        { text: '5 times greater', why: 'Compares absolute inlet pressures, which do not drive flow.' },
        { text: 'Twice as great', why: 'No basis.' },
        { text: 'The same', why: 'Correct. Both have ΔP = 90 mmHg and the same R, so flow = ΔP/R is identical.' },
        { text: 'One-fifth as great', why: 'Inverts the absolute pressures; irrelevant.' },
        { text: 'Zero, because outlet pressure is too high', why: 'Flow continues whenever a gradient exists.' },
      ],
      answer: 2,
      explanation: 'Flow depends on the pressure difference, not on absolute pressure.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'If an arteriole’s radius is halved while the pressure gradient across it is unchanged, flow through it becomes:',
      choices: [
        { text: '1/2 of the original', why: 'This would be true if R varied with r, not r⁴.' },
        { text: '1/4 of the original', why: 'This would be true if R varied with r².' },
        { text: '1/8 of the original', why: 'Uses r³.' },
        { text: '1/16 of the original', why: 'Correct. R ∝ 1/r⁴, so halving r raises R 16-fold and cuts flow to 1/16.' },
        { text: 'Unchanged, because velocity increases to compensate', why: 'Velocity at a given flow rises, but resistance governs flow at a fixed ΔP.' },
      ],
      answer: 3,
      explanation: 'Radius is the dominant determinant of resistance (fourth power).',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'According to Poiseuille’s law, which change acutely and most powerfully alters vascular resistance?',
      choices: [
        { text: 'Blood viscosity', why: 'Changes with hematocrit over days to weeks, and only linearly.' },
        { text: 'Vessel length', why: 'Essentially fixed and linear.' },
        { text: 'Vessel radius', why: 'Correct. Radius is adjusted in seconds by arteriolar smooth muscle and acts to the fourth power.' },
        { text: 'Blood density', why: 'Density is not in Poiseuille’s equation (it is in the Reynolds number).' },
        { text: 'The constant 8/π', why: 'A constant does not change.' },
      ],
      answer: 2,
      explanation: 'η and L influence resistance long-term; r influences it acutely and greatly.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Increasing hematocrit increases vascular resistance by raising which Poiseuille variable?',
      choices: [
        { text: 'Radius', why: 'Hematocrit does not change vessel radius.' },
        { text: 'Length', why: 'Unchanged.' },
        { text: 'Viscosity (η)', why: 'Correct. Blood viscosity rises steeply with hematocrit, and R is directly proportional to η.' },
        { text: 'Pressure gradient', why: 'ΔP is not a determinant of R in Poiseuille’s law.' },
        { text: 'Density', why: 'Not part of the resistance equation.' },
      ],
      answer: 2,
      explanation: 'Polycythemia raises resistance and lowers flow at any given pressure.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which of the following is NOT a reason Poiseuille’s law only approximates blood flow in the body?',
      choices: [
        { text: 'Blood vessels are compliant, not rigid', why: 'A real violation: radius changes with pressure.' },
        { text: 'Arterial flow is pulsatile', why: 'A real violation: Poiseuille assumes steady flow.' },
        { text: 'Blood is a suspension of cells, not an ideal fluid', why: 'A real violation: viscosity is not constant.' },
        { text: 'Blood is essentially incompressible', why: 'Correct choice. Incompressibility is an assumption that blood DOES satisfy, so it is not a reason the law fails.' },
        { text: 'Vessels branch repeatedly', why: 'A real violation: Poiseuille assumes a straight, unbranched tube.' },
      ],
      answer: 3,
      explanation: 'Poiseuille assumes a rigid, straight, unbranched tube with steady, laminar flow of a Newtonian fluid.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'In laminar flow through a blood vessel, velocity is:',
      choices: [
        { text: 'Equal across the whole cross-section', why: 'That is plug flow, not the laminar profile.' },
        { text: 'Greatest at the wall and lowest in the center', why: 'Reversed.' },
        { text: 'Zero at the wall and greatest in the central axis, in a parabolic profile', why: 'Correct. The layer touching the wall is stationary; each inner layer moves faster.' },
        { text: 'Random in direction', why: 'That describes turbulent flow.' },
        { text: 'Highest midway between wall and center', why: 'The peak is in the center.' },
      ],
      answer: 2,
      explanation: 'Viscous drag holds the outer layer still; velocity increases toward the axis.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Flow becomes turbulent when the Reynolds number exceeds roughly:',
      choices: [
        { text: '20', why: 'Far too low.' },
        { text: '200', why: 'Too low.' },
        { text: '2000–3000', why: 'Correct. Below ~2000 flow is laminar; above ~3000 it is turbulent.' },
        { text: '20,000', why: 'Too high.' },
        { text: 'It has no threshold; any increase causes turbulence', why: 'There is a critical range.' },
      ],
      answer: 2,
      explanation: 'Re = ρdv/η is dimensionless.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Which change DECREASES the likelihood of turbulent flow?',
      choices: [
        { text: 'Anemia', why: 'Lowers viscosity, which raises Re.' },
        { text: 'Increased cardiac output', why: 'Raises velocity, which raises Re.' },
        { text: 'Increased blood viscosity (polycythemia)', why: 'Correct. η is in the denominator of Re, so higher viscosity lowers Re.' },
        { text: 'An arterial stenosis', why: 'Raises velocity at and beyond the narrowing.' },
        { text: 'Fever with high-output state', why: 'Raises velocity.' },
      ],
      answer: 2,
      explanation: 'Re = ρdv/η: polycythemia damps turbulence (but raises resistance).',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'A vessel’s diameter is reduced by 50% at a stenosis while flow is unchanged. By how much does the Reynolds number change at the stenosis?',
      choices: [
        { text: 'Halves', why: 'Considers only the smaller diameter and ignores the velocity rise.' },
        { text: 'Unchanged', why: 'Ignores the velocity rise.' },
        { text: 'Doubles', why: 'Correct. Velocity rises 4-fold (area falls to ¼) while d halves: 4 × ½ = 2.' },
        { text: 'Quadruples', why: 'Considers velocity but forgets the smaller diameter.' },
        { text: 'Increases 16-fold', why: 'Confuses Re with Poiseuille resistance.' },
      ],
      answer: 2,
      explanation: 'Narrowing increases the chance of turbulence.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Compared with laminar flow, turbulent flow:',
      choices: [
        { text: 'Requires less pressure to produce the same flow', why: 'Reversed; turbulence wastes energy.' },
        { text: 'Is silent', why: 'Turbulence produces vibration and sound.' },
        { text: 'Increases linearly with the driving pressure', why: 'The pressure–flow curve flattens once turbulence begins.' },
        { text: 'Is less efficient and produces audible vibration', why: 'Correct. Random vectors waste energy and generate bruits, murmurs and Korotkoff sounds.' },
        { text: 'Has a parabolic velocity profile', why: 'That is laminar flow.' },
      ],
      answer: 3,
      explanation: 'Turbulence can be heard (auscultation) and seen as random vectors on color Doppler.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 71-year-old man with hypertension and a 50-pack-year smoking history has a high-pitched systolic bruit over the left carotid bifurcation. Duplex ultrasound shows a peak systolic velocity of 260 cm/s in the internal carotid (normal < 125 cm/s). Which explains both the bruit and the velocity finding?',
      choices: [
        { text: 'Reduced flow through the artery lowers velocity and causes vibration', why: 'Velocity is increased, not reduced.' },
        { text: 'Reduced cross-sectional area raises velocity (v = Q/A), which raises the Reynolds number and creates turbulence', why: 'Correct. The stenosis accelerates blood; the high-velocity jet becomes turbulent beyond the plaque and vibrates the wall.' },
        { text: 'Increased blood viscosity from smoking', why: 'Higher viscosity would lower Re and dampen turbulence.' },
        { text: 'Aneurysmal dilation of the carotid bulb slowing flow', why: 'Would lower velocity.' },
        { text: 'Increased vessel compliance at the bifurcation', why: 'Atherosclerosis stiffens, not softens, the wall.' },
      ],
      answer: 1,
      explanation: 'Doppler velocity criteria grade carotid stenosis because velocity rises as area falls.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 28-year-old woman with heavy menses has fatigue and exertional dyspnea. Hb 6.8 g/dL, HR 112. A grade 2/6 midsystolic murmur is heard at the left sternal border; echocardiography shows structurally normal valves. After transfusion, the murmur disappears. What produced the murmur?',
      choices: [
        { text: 'Mitral regurgitation from papillary muscle ischemia', why: 'The valves are normal and the murmur resolved with transfusion.' },
        { text: 'Low viscosity and high velocity raising the Reynolds number across normal valves', why: 'Correct. Anemia lowers η, and the compensatory high-output state raises v; both increase Re, causing a benign flow murmur.' },
        { text: 'Increased blood viscosity causing turbulence', why: 'Anemia lowers viscosity.' },
        { text: 'Aortic stenosis', why: 'Excluded by the echo.' },
        { text: 'Reduced cardiac output', why: 'Output is increased in severe anemia.' },
      ],
      answer: 1,
      explanation: 'Anemia lowers O₂ carrying capacity and makes flow less efficient (more turbulent).',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 63-year-old man has headaches, blurred vision and itching after hot showers. Hct 64%, platelets 620,000/µL, JAK2 V617F positive. Which hemodynamic change contributes most to his symptoms?',
      choices: [
        { text: 'Decreased viscosity raising flow velocity', why: 'Viscosity is increased.' },
        { text: 'Increased viscosity raising vascular resistance and lowering flow at any given pressure', why: 'Correct. Polycythemia vera raises η; by Poiseuille, resistance rises and microvascular flow falls (sluggish cerebral and retinal flow).' },
        { text: 'Increased turbulence across the cerebral arteries', why: 'High viscosity lowers Re, making turbulence less likely.' },
        { text: 'Increased vessel radius', why: 'Hematocrit does not change radius.' },
        { text: 'Decreased vessel length', why: 'Length does not change.' },
      ],
      answer: 1,
      explanation: 'Therapeutic phlebotomy lowers hematocrit (target < 45%) to cut viscosity and thrombosis risk.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A 58-year-old with stable angina has a 50% diameter-reducing stenosis in a coronary artery. During exercise, coronary flow must rise. If flow through the stenosis doubles, what happens at the stenotic segment?',
      choices: [
        { text: 'Velocity doubles compared with rest, and Re doubles, making turbulence and energy loss more likely', why: 'Correct. At fixed area, v rises in proportion to flow; Re ∝ v rises too, so a stenosis that was laminar at rest can become turbulent with exercise.' },
        { text: 'Velocity halves because the vessel dilates', why: 'A fixed plaque cannot dilate.' },
        { text: 'Re falls because diameter is small', why: 'Diameter is unchanged between rest and exercise.' },
        { text: 'Resistance across the stenosis falls to zero', why: 'Resistance stays high; with turbulence, the effective resistance rises further.' },
        { text: 'Flow cannot increase through any stenosis', why: 'It can, at the cost of a larger pressure drop.' },
      ],
      answer: 0,
      explanation: 'Turbulence makes the pressure–flow curve flatten, so a stenosis limits flow most during high demand, which explains exertional angina.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 76-year-old with a harsh crescendo–decrescendo systolic murmur at the right upper sternal border has echocardiography showing a calcified aortic valve and a dilated ascending aorta just beyond it. What explains the aortic dilation?',
      choices: [
        { text: 'Volume overload from aortic regurgitation', why: 'The murmur and echo describe stenosis.' },
        { text: 'A high-velocity jet entering the wider aorta becomes turbulent and stresses the wall (post-stenotic dilation)', why: 'Correct. Past the narrowing, diameter widens abruptly while velocity is still high; turbulence and jet impact promote dilation.' },
        { text: 'Low velocity in the aorta due to reduced stroke volume', why: 'Velocity beyond the valve is high.' },
        { text: 'Hyperviscosity', why: 'Not described.' },
        { text: 'Increased elastic fiber content of the aorta', why: 'Aging decreases elastin.' },
      ],
      answer: 1,
      explanation: 'Stenosis → velocity ↑; abrupt widening while velocity is still high → turbulence ↑ → aneurysm-type dilation.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 49-year-old woman with long-standing untreated hypertension (BP 178/104) has normal coronary arteries and normal valves. Her echocardiogram shows concentric left ventricular hypertrophy. Which vascular factor is the primary determinant of the increased load on her ventricle?',
      choices: [
        { text: 'Increased venous return (preload)', why: 'Preload causes eccentric, not concentric, hypertrophy, and her issue is pressure.' },
        { text: 'Increased aortic pressure (afterload)', why: 'Correct. With normal anatomy, aortic pressure is the main determinant of afterload; chronic pressure overload causes concentric hypertrophy.' },
        { text: 'Increased blood viscosity', why: 'Not given and not the main determinant.' },
        { text: 'Decreased venous smooth muscle tone', why: 'Would lower preload.' },
        { text: 'Increased capillary cross-sectional area', why: 'Unrelated to afterload.' },
      ],
      answer: 1,
      explanation: 'Venous tone sets preload; aortic pressure sets afterload.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 66-year-old man with acute decompensated heart failure and pulmonary edema receives sublingual nitroglycerin. At low doses nitroglycerin dilates mainly veins. Through which mechanism does it relieve his pulmonary congestion?',
      choices: [
        { text: 'Increased contractility', why: 'Nitrates are not inotropes.' },
        { text: 'Reduced venous tone → less venous return → lower preload and left-sided filling pressures', why: 'Correct. Venodilation increases venous capacitance, pooling blood in the periphery and unloading the pulmonary circulation.' },
        { text: 'Increased TPR', why: 'Nitrates reduce, not raise, resistance.' },
        { text: 'Increased blood viscosity', why: 'Not an effect of nitrates.' },
        { text: 'Constriction of pulmonary veins', why: 'Nitrates dilate vessels.' },
      ],
      answer: 1,
      explanation: 'The vasculature affects cardiac output through preload (venous tone) and afterload (aortic pressure).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A 70-year-old man has fatigue, epistaxis, blurred vision and confusion. Hct is 36%. Serum protein electrophoresis shows a large IgM monoclonal spike; fundoscopy reveals dilated, tortuous "sausage-link" retinal veins. Which Poiseuille variable explains his microvascular symptoms despite a low hematocrit?',
      choices: [
        { text: 'Increased vessel radius', why: 'Dilated veins are a consequence of sluggish flow, not the cause of high resistance.' },
        { text: 'Increased plasma viscosity from IgM pentamers', why: 'Correct. Waldenström macroglobulinemia raises plasma (not cellular) viscosity, raising η and resistance: hyperviscosity syndrome.' },
        { text: 'Increased vessel length', why: 'Unchanged.' },
        { text: 'Increased Reynolds number', why: 'High viscosity lowers Re.' },
        { text: 'Decreased pressure gradient from heart failure', why: 'Not described.' },
      ],
      answer: 1,
      explanation: 'Whole-blood viscosity depends on hematocrit and on plasma proteins; treatment is plasmapheresis.',
      omm: false,
      beyondLecture: true,
    },
  ],
};
