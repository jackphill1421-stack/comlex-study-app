// Source: FMM2/Physiology_export (1).zip › Venous System 2026.pptx — Robert A. Johnson, PhD FAHA (38 slides)
// Content marked beyondLecture is board-standard material not on the slides.
// Photos of people (fainting soldiers, guardsman, exercisers) intentionally not reproduced.

const pumpSvg = `
<svg viewBox="0 0 680 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The skeletal muscle pump and venous valves. Relaxed while standing still: both valves open and the vein holds a continuous column of blood, so ankle venous pressure is about 90 mmHg. Muscles contracting: the squeezed segment pushes blood toward the heart through the open proximal valve while the distal valve closes to block backflow. Muscles relaxing: the emptied segment has low pressure, the proximal valve closes so blood above cannot fall back, and the distal valve opens to let blood refill from below.">
<style>
.vp-t{fill:var(--ink);font-size:13px;font-weight:700}
.vp-n{fill:var(--ink);font-size:12px;font-weight:700}
.vp-s{fill:var(--muted);font-size:10.5px}
.vp-w{stroke:var(--c2);stroke-width:3;fill:none}
.vp-v{stroke:var(--ink);stroke-width:2.5;fill:none}
</style>
<defs><marker id="vp-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--c2)"/></marker></defs>
<text class="vp-t" x="340" y="18" text-anchor="middle">Skeletal muscle pump + one-way valves (heart is up)</text>
<text class="vp-n" x="120" y="44" text-anchor="middle">Relaxed (standing still)</text>
<text class="vp-n" x="340" y="44" text-anchor="middle">Muscles contracting</text>
<text class="vp-n" x="560" y="44" text-anchor="middle">Muscles relaxing</text>
<rect x="102" y="56" width="36" height="200" fill="var(--fill2)"/>
<line class="vp-w" x1="102" y1="56" x2="102" y2="256"/><line class="vp-w" x1="138" y1="56" x2="138" y2="256"/>
<path class="vp-v" d="M102,100 L108,86 M138,100 L132,86"/>
<path class="vp-v" d="M102,214 L108,200 M138,214 L132,200"/>
<text class="vp-s" x="96" y="96" text-anchor="end">proximal</text>
<text class="vp-s" x="96" y="108" text-anchor="end">valve open</text>
<text class="vp-s" x="96" y="210" text-anchor="end">distal</text>
<text class="vp-s" x="96" y="222" text-anchor="end">valve open</text>
<line x1="120" y1="190" x2="120" y2="140" stroke="var(--c2)" stroke-width="2" marker-end="url(#vp-ar)"/>
<text class="vp-s" x="120" y="276" text-anchor="middle">one continuous column</text>
<text class="vp-s" x="120" y="290" text-anchor="middle">ankle vein ≈ 90 mmHg</text>
<ellipse cx="288" cy="155" rx="26" ry="52" fill="var(--fill1)" stroke="var(--c1)"/>
<ellipse cx="392" cy="155" rx="26" ry="52" fill="var(--fill1)" stroke="var(--c1)"/>
<path d="M322,56 L322,112 Q336,155 322,198 L322,256 L358,256 L358,198 Q344,155 358,112 L358,56 Z" fill="var(--fill2)"/>
<path class="vp-w" d="M322,56 L322,112 Q336,155 322,198 L322,256"/>
<path class="vp-w" d="M358,56 L358,112 Q344,155 358,198 L358,256"/>
<path class="vp-v" d="M322,100 L328,86 M358,100 L352,86"/>
<path class="vp-v" d="M322,214 L340,202 L358,214"/>
<line x1="340" y1="170" x2="340" y2="70" stroke="var(--c2)" stroke-width="3" marker-end="url(#vp-ar)"/>
<text class="vp-s" x="340" y="276" text-anchor="middle">squeezed blood goes up only:</text>
<text class="vp-s" x="340" y="290" text-anchor="middle">proximal open · distal shut</text>
<ellipse cx="514" cy="155" rx="18" ry="46" fill="var(--paper)" stroke="var(--c1)" stroke-dasharray="4 3"/>
<ellipse cx="606" cy="155" rx="18" ry="46" fill="var(--paper)" stroke="var(--c1)" stroke-dasharray="4 3"/>
<rect x="542" y="56" width="36" height="200" fill="var(--fill2)"/>
<rect x="545" y="108" width="30" height="94" fill="var(--paper)" opacity="0.55"/>
<line class="vp-w" x1="542" y1="56" x2="542" y2="256"/><line class="vp-w" x1="578" y1="56" x2="578" y2="256"/>
<path class="vp-v" d="M542,100 L560,88 L578,100"/>
<path class="vp-v" d="M542,214 L548,200 M578,214 L572,200"/>
<line x1="560" y1="250" x2="560" y2="175" stroke="var(--c2)" stroke-width="3" marker-end="url(#vp-ar)"/>
<text class="vp-s" x="560" y="155" text-anchor="middle">low P</text>
<text class="vp-s" x="560" y="276" text-anchor="middle">emptied segment refills</text>
<text class="vp-s" x="560" y="290" text-anchor="middle">from below · proximal shut</text>
<text class="vp-s" x="340" y="316" text-anchor="middle">Valves split the column into ~10 mmHg segments; rhythmic walking drops ankle venous pressure to ~20–30 mmHg (beyond).</text>
<text class="vp-s" x="340" y="330" text-anchor="middle">Incompetent valves (varicose veins, post-thrombotic syndrome) leave the full column in place → venous hypertension.</text>
</svg>`;

export default {
  summary: [
    'Vessel walls share four building blocks (**endothelium, elastic fibers, collagen, smooth muscle**) in three layers (**intima, media, adventitia**); capillaries are only endothelium + basal lamina. **Veins** have thin walls, little muscle and little elastin.',
    '**Venous compliance is far higher than arterial** at physiologic pressures, partly from **shape**: at low pressure veins are collapsed or **elliptical** and can take in a large volume just by becoming round, before the wall even stretches. So veins are the **volume reservoir** (~64% of blood volume).',
    '**Capillary hydrostatic pressure (Pc)**, the main force pushing fluid out, is set by the balance of **precapillary (arteriolar) resistance** and **postcapillary (venular) resistance**. **Pc ↑** with arteriolar dilation or **venular constriction / venous stasis / venous thrombosis** → **edema**. **Pc ↓** with arteriolar constriction or venular dilation → fluid kept in the circulation.',
    'Standing adds a hydrostatic column (~90 mmHg at the ankle). **Venous return** is helped by **one-way valves in series** (break the column into short segments), the **skeletal muscle pump** (contraction squeezes blood toward the heart) and the **thoraco-abdominal (respiratory) pump** (inspiration: ↓ thoracic, ↑ abdominal pressure → blood drawn toward the right atrium).',
    'When valves fail: **varicose veins** (valve insufficiency, abnormal flow), **DVT** (impaired flow; embolus → **pulmonary embolism**) and **post-thrombotic syndrome** (thrombus damages valves → chronic venous insufficiency and venous hypertension). Immobility (standing at attention, long flights) removes the muscle pump.',
  ],
  sections: [
    {
      id: 'structure',
      title: 'Vessel walls and venous compliance',
      nodes: [
        {
          type: 'list',
          items: [
            'Blood vessel walls have **3 layers**: **tunica intima, tunica media, tunica adventitia**. **Capillaries** are the exception: one layer of **endothelial cells** on a **basal lamina**.',
            'Walls are built from **4 components** in very different ratios: **endothelial cells, elastic fibers, collagen fibers, smooth muscle cells**. Arteries: much elastin and muscle (pressure reservoir). Veins: thin wall, little elastin or muscle, relatively more collagen (volume reservoir).',
            '**Systemic venules and veins**: conduits back to the heart and **low-pressure volume reservoirs** holding **~64% of total blood volume**.',
          ],
        },
        { type: 'slide', n: 9, caption: 'Volume–pressure curves of the aorta vs the vena cava: veins accept large volumes at very low transmural pressure because they change shape (collapsed → elliptical → round) before stretching.', identify: ['Aorta: steep pressure rise per volume', 'Vena cava: large volume at low pressure', 'Change of shape before stretch'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why veins are so compliant at low pressure',
          text: 'Compliance = ΔV/ΔP. At low pressure a vein is **flattened or elliptical**. Adding blood first just makes it **round**, which needs almost no pressure (no wall stretch). Only after it is round does the wall begin to stretch and pressure rise steeply. Arteries are already round and taut, so every added mL must stretch the wall. Result: at physiologic pressures veins are **~20–30× more compliant** than arteries (beyond), ideal as **volume reservoirs** that sympathetic **venoconstriction** can mobilize.',
        },
        { type: 'slide', n: 17, caption: 'Along the circuit, blood volume peaks in the venules, veins and venae cavae (red circle) while transmural pressure there is low: the venous system as a volume reservoir.', identify: ['Transmural pressure', 'Blood velocity', 'Blood volume', 'Cross-sectional area'] },
      ],
    },
    {
      id: 'capillary-pressure',
      title: 'Venules and capillary blood pressure',
      nodes: [
        {
          type: 'list',
          items: [
            '**Capillary blood (hydrostatic) pressure** is a major determinant of capillary fluid exchange.',
            '**Plasma colloid osmotic (oncotic) pressure** is the primary force that **keeps fluid in the circulation**; it is set mainly by **albumin**, because proteins normally do not cross the capillary wall.',
            'Oncotic pressure is balanced by **capillary hydrostatic pressure**, which is regulated by **arteriolar (precapillary) resistance, Rpre** and **venous (postcapillary) resistance, Rpost**.',
          ],
        },
        {
          type: 'table',
          head: ['Change', 'Example', 'Capillary pressure', 'Fluid'],
          rows: [
            ['**↑ Rpre** (arteriolar constriction)', 'Sympathetic constriction in hemorrhage', '**↓**', 'Stays in / is reabsorbed (generally good)'],
            ['**↓ Rpost** (venular dilation)', 'Venodilators', '**↓**', 'Stays in'],
            ['**↓ Rpre** (arteriolar dilation)', 'Exercise, heat, **dihydropyridine CCBs** (beyond)', '**↑**', 'Filters out → edema'],
            ['**↑ Rpost** (venular constriction, **venous stasis, venous thrombosis**)', 'DVT, heart failure, standing still', '**↑**', 'Filters out → **edema**'],
          ],
        },
        { type: 'slide', n: 15, caption: 'Capillary pressure rises with arteriolar dilation or with increased postcapillary resistance (venous constriction, stasis, thrombosis), favoring filtration and edema.', identify: ['Arteriolar dilation', 'Venous clot (↑ postcapillary resistance)', 'Increased filtration'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Capillary pressure tracks venous pressure (beyond lecture)',
          text: 'Because Rpre is normally ~4× Rpost, capillary pressure sits much closer to venous than to arterial pressure: **Pc ≈ (Pa·Rpost/Rpre + Pv) / (1 + Rpost/Rpre)**. A **10 mmHg rise in venous pressure raises Pc ~8 mmHg**, while a 10 mmHg rise in arterial pressure raises Pc only ~2 mmHg (arterioles absorb it). That is why **venous hypertension** (right heart failure, DVT, standing) causes edema so readily, while systemic hypertension usually does not. Exception: **amlodipine** dilates only arterioles (↓ Rpre) → ankle edema.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'venous-return',
      title: 'Gravity and the aids to venous return',
      nodes: [
        {
          type: 'list',
          items: [
            'Standing adds **hydrostatic pressure** to every vessel below the heart. At the foot, a column of ~1.2–1.5 m adds about **90 mmHg**: **arteries ~185 mmHg, veins ~90–95 mmHg** (the arteriovenous gradient is unchanged).',
            'Capillary pressure in the foot therefore rises (~117 mmHg on the slide) → **filtration** into the tissue, and compliant leg veins **distend and pool blood**.',
            'Three features fight this: **one-way valves**, the **skeletal muscle pump** and the **thoraco-abdominal pump**. William Harvey (1628 *De Motu Cordis*; slide cites a 1653 English edition) demonstrated that venous valves allow flow **only toward the heart**.',
          ],
        },
        { type: 'slide', n: 18, caption: 'Effect of gravity: a 1.5 m column adds ~90 mmHg; in a standing person, foot arteries ~185 mmHg, veins ~95 mmHg and capillaries ~117 mmHg, favoring filtration.', identify: ['Heart level (0 mmHg reference)', 'Foot veins ~95 mmHg', 'Foot arteries ~185 mmHg', 'Filtration'] },
        { type: 'svg', title: 'Muscle pump and venous valves', svg: pumpSvg },
        {
          type: 'list',
          items: [
            '**Valves in series**: without valves, an 80 mmHg column sits on the lowest vein. Closed valves divide it into short segments of ~**10 mmHg** each, so each segment only bears its own small column.',
            '**Musculoskeletal pump**: contracting calf (and thigh) muscles compress deep veins; valves ensure the squeezed blood goes **only toward the heart**. On relaxation, the emptied segment refills from below.',
            '**Thoraco-abdominal pump**: during **inspiration** the diaphragm descends → **intrathoracic pressure ↓** (thoracic veins and right atrium expand) and **intra-abdominal pressure ↑** (abdominal veins are squeezed) → blood moves from the abdomen into the chest. During **expiration** the gradient reverses and venous valves in the legs prevent backflow.',
          ],
        },
        { type: 'slide', n: 22, caption: 'One-way valves in series: an 80 mmHg column without valves vs eight ~10 mmHg segments with closed valves.', identify: ['Continuous column (80 mmHg)', 'Valve-divided segments (~10 mmHg each)'] },
        { type: 'slide', n: 21, caption: 'Valves and muscular activity: relaxed (both valves open), contracting (proximal open, distal closed), relaxing (proximal closed, distal open).', identify: ['Muscles relaxed', 'Muscles contracting', 'Muscles relaxing'] },
        { type: 'slide', n: 27, caption: 'Thoraco-abdominal pump: inspiration lowers thoracic and raises abdominal pressure, pulling blood toward the heart; expiration reverses this.', identify: ['Inspiration: ↓ thoracic, ↑ abdominal pressure', 'Expiration: ↑ thoracic, ↓ abdominal pressure'] },
        {
          type: 'callout',
          variant: 'omm',
          title: 'OMM: why diaphragm and lymphatic techniques help venous return (beyond lecture)',
          items: [
            'The **thoraco-abdominal pump** is the physiologic basis for **diaphragm redoming** and **thoracic inlet (Sibson fascia) release**: a freely excursing diaphragm creates larger pressure swings that draw both **venous blood and lymph** toward the heart.',
            'Typical sequence: **open the thoracic inlet first** (terminal drainage), then the diaphragm, then pedal or thoracic pumps, so fluid has somewhere to go.',
            '**Lymphatic pumps (pedal, thoracic) are contraindicated with a suspected or known DVT** (risk of embolization), and used cautiously with active infection/abscess or malignancy.',
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Respiration and venous return (beyond lecture)',
          items: [
            '**Kussmaul sign**: JVP **rises** on inspiration (normally falls) in **constrictive pericarditis**, restrictive cardiomyopathy or RV infarction: the stiff right heart cannot accept the extra return.',
            '**Positive-pressure ventilation / PEEP** raises intrathoracic pressure → ↓ venous return → hypotension, especially in hypovolemic patients.',
            '**Valsalva** (forced expiration against a closed glottis) ↓ venous return → ↓ preload; used to accentuate HOCM murmur and to terminate SVT.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'disorders',
      title: 'Disorders of venous return',
      nodes: [
        {
          type: 'list',
          items: [
            'Legs have **superficial veins** (great and small saphenous), **deep veins** (within the muscle compartments, where the muscle pump acts) and **perforating veins** linking them. Normal flow: **superficial → deep** through perforators, then up the deep veins.',
          ],
        },
        { type: 'slide', n: 30, caption: 'Venous valves of the leg: deep and superficial veins joined by perforating veins, all with valves directing flow toward the heart.', identify: ['Deep vein', 'Superficial vein', 'Perforating vein', 'Valve'] },
        { type: 'slide', n: 31, caption: 'One-way valves and the muscle pump: squeezing a tube pushes fluid both ways; valves allow only flow toward the heart.', identify: ['Valve open (flow toward heart)', 'Valve closed (prevents backflow)', 'Muscle contraction'] },
        {
          type: 'table',
          head: ['Disorder', 'Mechanism', 'Consequence'],
          rows: [
            ['**Varicose veins**', '**Venous valve insufficiency** (dilated superficial veins whose cusps no longer meet)', '**Abnormal (retrograde) blood flow**, pooling, venous hypertension, heaviness, edema'],
            ['**Deep vein thrombosis (DVT)**', 'Thrombus in a deep leg vein **impairs venous outflow** (↑ Rpost)', 'Unilateral swelling, pain; **fragment can break off → pulmonary embolism**'],
            ['**Post-thrombotic syndrome (PTS)**', 'Acute thrombus → inflammation and recanalization **damage valves** → venous valve insufficiency', '**Chronic venous hypertension**: edema, pain, hyperpigmentation, ulcers'],
            ['**Prolonged immobility** (standing at attention, long flights)', 'No muscle pump → pooling → ↓ venous return', 'Syncope; stasis promotes DVT'],
          ],
        },
        { type: 'slide', n: 32, caption: 'Varicose veins: deformed valves that cannot close allow backward flow; the vein bulges and the skin over it thins.', identify: ['Normal valve', 'Incompetent (deformed) valve', 'Abnormal backward flow'] },
        { type: 'slide', n: 33, caption: 'Deep vein thrombosis: a thrombus in a deep leg vein obstructs flow and can embolize.', identify: ['Normal blood flow', 'Deep vein thrombus', 'Embolus'] },
        { type: 'slide', n: 34, caption: 'Post-thrombotic syndrome: acute thrombus → inflammation → valve damage → venous valve insufficiency → venous hypertension.', identify: ['Acute thrombus', 'Inflammation', 'Valve insufficiency', 'Venous hypertension'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why an incompetent valve causes ulcers at the ankle',
          text: 'With working valves, walking drops ankle venous pressure from ~90 to ~25 mmHg. With incompetent valves the **full hydrostatic column stays in place even while walking** (ambulatory venous hypertension). That high venous pressure is transmitted to capillaries (**↑ Pc → edema**), red cells leak and break down (**hemosiderin** staining), fibrin cuffs and leukocyte trapping injure skin, and **venous stasis ulcers** form, classically over the **medial malleolus** (beyond).',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'DVT high-yield (beyond lecture)',
          items: [
            '**Virchow triad**: **stasis** (immobility, long flights, surgery), **endothelial injury**, **hypercoagulability** (cancer, OCPs/pregnancy, factor V Leiden).',
            'Diagnosis: **compression duplex ultrasound** (non-compressible vein); **D-dimer** is sensitive but not specific, used to rule out when pretest probability is low (Wells score).',
            'Treat with anticoagulation (DOAC or LMWH → warfarin). Prevention: early ambulation, **calf exercises** ("keep yer legs pumping"), compression, prophylactic LMWH.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Veins are far more compliant than arteries at physiologic pressures partly because:',
      choices: [
        { text: 'Their walls contain more elastic fibers', why: 'Veins have fewer elastic fibers than arteries.' },
        { text: 'At low pressure they are collapsed or elliptical and fill by becoming round before the wall stretches', why: 'Correct. A change of shape accommodates a large volume at almost no pressure rise.' },
        { text: 'Their smooth muscle is permanently relaxed', why: 'Veins have sympathetic tone; venoconstriction mobilizes blood.' },
        { text: 'They have no endothelium', why: 'All vessels are lined by endothelium.' },
        { text: 'They contain valves', why: 'Valves direct flow; they do not create compliance.' },
      ],
      answer: 1,
      explanation: 'Shape change plus a thin wall make veins ideal volume reservoirs.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which of the following is the one vessel type whose wall lacks the three tunics (intima, media, adventitia)?',
      choices: [
        { text: 'Aorta', why: 'Has all three layers.' },
        { text: 'Muscular artery', why: 'Has all three layers.' },
        { text: 'Arteriole', why: 'Thin but still layered (1–2 layers of smooth muscle).' },
        { text: 'Capillary', why: 'Correct. A single layer of endothelial cells on a basal lamina.' },
        { text: 'Large vein', why: 'Has all three layers (adventitia thickest).' },
      ],
      answer: 3,
      explanation: 'Capillaries are the exception: endothelium + basal lamina only.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which change raises capillary hydrostatic pressure in a vascular bed?',
      choices: [
        { text: 'Arteriolar constriction', why: 'Raises precapillary resistance, lowering capillary pressure.' },
        { text: 'Venular dilation', why: 'Lowers postcapillary resistance, lowering capillary pressure.' },
        { text: 'Venous thrombosis downstream of the bed', why: 'Correct. Increased postcapillary resistance backs pressure up into the capillaries.' },
        { text: 'Hemorrhage with sympathetic activation', why: 'Arteriolar constriction and low venous pressure lower capillary pressure.' },
        { text: 'Increased plasma albumin', why: 'Raises oncotic pressure, not hydrostatic pressure.' },
      ],
      answer: 2,
      explanation: 'Pc rises with ↓ Rpre (arteriolar dilation) or ↑ Rpost (venular constriction, stasis, thrombosis).',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Decreasing capillary hydrostatic pressure by arteriolar constriction tends to:',
      choices: [
        { text: 'Promote edema', why: 'Lower Pc reduces filtration.' },
        { text: 'Keep fluid in the circulation (favor reabsorption)', why: 'Correct. With Pc lower relative to oncotic pressure, less fluid filters out.' },
        { text: 'Increase lymph flow', why: 'Less filtration means less lymph formed.' },
        { text: 'Lower plasma oncotic pressure', why: 'Oncotic pressure depends on protein concentration.' },
        { text: 'Increase capillary permeability', why: 'Unrelated.' },
      ],
      answer: 1,
      explanation: 'This is part of how hemorrhage triggers autotransfusion of interstitial fluid.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'The primary force keeping fluid inside the capillaries is:',
      choices: [
        { text: 'Capillary hydrostatic pressure', why: 'This pushes fluid out.' },
        { text: 'Interstitial oncotic pressure', why: 'This pulls fluid out (normally small).' },
        { text: 'Plasma colloid osmotic (oncotic) pressure from albumin', why: 'Correct. Plasma proteins cannot cross, so they draw water in.' },
        { text: 'Venous valve closure', why: 'Valves affect bulk venous flow, not capillary exchange.' },
        { text: 'Lymphatic pressure', why: 'Lymphatics remove excess interstitial fluid.' },
      ],
      answer: 2,
      explanation: 'Oncotic pressure is balanced by capillary hydrostatic pressure.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'How do venous valves reduce pressure in the lowest leg veins during walking?',
      choices: [
        { text: 'They constrict actively to push blood upward', why: 'Valves are passive flaps without muscle.' },
        { text: 'They divide the hydrostatic column into short segments of about 10 mmHg each', why: 'Correct. Closed valves keep each segment from bearing the weight of the whole column.' },
        { text: 'They raise arterial pressure', why: 'No effect on arterial pressure.' },
        { text: 'They allow flow in both directions to equalize pressure', why: 'They allow flow only toward the heart.' },
        { text: 'They decrease blood viscosity', why: 'Unrelated.' },
      ],
      answer: 1,
      explanation: 'Valves work with the muscle pump; when the pump is idle they can stay open and the full column builds.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'During contraction of the calf muscles, the venous valves in the compressed segment behave how?',
      choices: [
        { text: 'Both proximal and distal valves open', why: 'Blood would then be pushed both ways.' },
        { text: 'Proximal (heart-side) valve opens; distal valve closes', why: 'Correct. Blood is forced toward the heart and prevented from flowing back down.' },
        { text: 'Proximal valve closes; distal valve opens', why: 'That is the pattern during relaxation (refilling).' },
        { text: 'Both close', why: 'Blood could not leave the segment.' },
        { text: 'Valves are irrelevant during contraction', why: 'They are what make the pump one-directional.' },
      ],
      answer: 1,
      explanation: 'During relaxation the proximal valve closes and the distal opens so the segment refills from below.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'During inspiration, the thoraco-abdominal pump increases venous return because:',
      choices: [
        { text: 'Intrathoracic pressure rises and abdominal pressure falls', why: 'Reversed; that is expiration.' },
        { text: 'Intrathoracic pressure falls and abdominal pressure rises', why: 'Correct. The descending diaphragm squeezes abdominal veins and expands thoracic veins, moving blood toward the right atrium.' },
        { text: 'Both pressures fall equally', why: 'The gradient between abdomen and thorax is what drives flow.' },
        { text: 'The heart rate falls', why: 'Not the mechanism.' },
        { text: 'Venous valves in the thorax close', why: 'Central veins have few valves.' },
      ],
      answer: 1,
      explanation: 'This is why right-sided venous return and RV stroke volume increase on inspiration.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'In an adult standing motionless, venous pressure in the foot is approximately:',
      choices: [
        { text: '0 mmHg', why: 'That is the reference at heart level.' },
        { text: '10 mmHg', why: 'Typical of one valve segment, not the full column.' },
        { text: '30 mmHg', why: 'Closer to the value during walking with competent valves.' },
        { text: '90 mmHg', why: 'Correct. A ~1.2–1.5 m blood column adds about 90 mmHg.' },
        { text: '185 mmHg', why: 'That is the foot arterial pressure on the slide.' },
      ],
      answer: 3,
      explanation: 'Gravity adds equally to arteries and veins, so the arteriovenous gradient is unchanged.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Varicose veins result primarily from:',
      choices: [
        { text: 'Arterial insufficiency', why: 'They are a venous disorder.' },
        { text: 'Venous valve insufficiency with abnormal backward flow', why: 'Correct. Incompetent valves let blood pool and dilate the superficial veins.' },
        { text: 'Excess elastic fibers in the vein wall', why: 'The wall is weakened, not overly elastic.' },
        { text: 'Lymphatic obstruction', why: 'Causes lymphedema, not varicosities.' },
        { text: 'Low capillary pressure', why: 'Venous hypertension raises capillary pressure.' },
      ],
      answer: 1,
      explanation: 'Varicose veins cause abnormal blood flow and venous valve insufficiency.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'The most dangerous acute complication of a deep vein thrombosis in the leg is:',
      choices: [
        { text: 'Stroke', why: 'Only with a right-to-left shunt (paradoxical embolism).' },
        { text: 'Pulmonary embolism', why: 'Correct. A fragment travels through the right heart and lodges in the pulmonary arteries.' },
        { text: 'Myocardial infarction', why: 'Coronary thrombosis is arterial.' },
        { text: 'Mesenteric ischemia', why: 'Arterial emboli from the left heart cause this.' },
        { text: 'Varicose veins', why: 'A chronic, not acute, consequence.' },
      ],
      answer: 1,
      explanation: 'Emboli lodge in the first capillary bed downstream of their origin.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Post-thrombotic syndrome develops after DVT because:',
      choices: [
        { text: 'The thrombus permanently occludes the artery', why: 'DVT is venous.' },
        { text: 'Thrombus-related inflammation damages venous valves, causing chronic valve insufficiency and venous hypertension', why: 'Correct. Damaged valves no longer break the hydrostatic column.' },
        { text: 'Anticoagulants weaken the vein wall', why: 'Not the mechanism.' },
        { text: 'Lymph nodes are destroyed', why: 'Not the mechanism.' },
        { text: 'Arterial pressure rises', why: 'The problem is venous pressure.' },
      ],
      answer: 1,
      explanation: 'PTS: acute thrombus → inflammation → valve damage → insufficiency → venous hypertension.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 19-year-old military cadet faints after standing at attention for 40 minutes on a hot parade ground. He recovers quickly after falling flat. Which mechanism best explains the faint?',
      choices: [
        { text: 'Arrhythmia from heat exposure', why: 'Rapid recovery on lying flat points to a postural, volume-distribution problem.' },
        { text: 'Without the calf muscle pump, blood pooled in compliant leg veins and filtered into tissues, lowering venous return, preload and cardiac output', why: 'Correct. Motionless standing removes the muscle pump; heat dilates skin vessels too, so cerebral perfusion falls.' },
        { text: 'Increased arterial pressure in the feet reduced the driving gradient', why: 'The arteriovenous gradient is unchanged by gravity.' },
        { text: 'Pulmonary embolism', why: 'He recovered spontaneously and quickly.' },
        { text: 'Hypoglycemia', why: 'Would not resolve simply by lying down.' },
      ],
      answer: 1,
      explanation: 'Falling flat removes the hydrostatic column and restores venous return. Prevention: contract the calves and wiggle the toes.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 52-year-old woman develops a swollen, tender left calf 3 days after a 14-hour flight. Duplex ultrasound shows a non-compressible popliteal vein. Why is the leg swollen?',
      choices: [
        { text: 'Increased arteriolar resistance in the leg', why: 'Would lower capillary pressure.' },
        { text: 'Increased postcapillary resistance raising capillary hydrostatic pressure and filtration', why: 'Correct. The thrombus obstructs venous outflow, backing pressure into the capillaries.' },
        { text: 'Decreased plasma oncotic pressure', why: 'Would cause generalized, bilateral edema.' },
        { text: 'Lymphatic obstruction from lymph node metastasis', why: 'No evidence; ultrasound shows a venous thrombus.' },
        { text: 'Increased arterial compliance', why: 'Unrelated.' },
      ],
      answer: 1,
      explanation: 'Stasis during the flight (no muscle pump) is the Virchow-triad trigger.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 63-year-old woman with a DVT 5 years ago now has chronic left leg aching worse at the end of the day, pitting edema, brownish hyperpigmentation and a shallow ulcer above the medial malleolus. What is the underlying mechanism?',
      choices: [
        { text: 'Arterial insufficiency with tissue ischemia', why: 'Arterial ulcers are painful, on the toes/lateral foot, with absent pulses.' },
        { text: 'Valves damaged by the old thrombus no longer interrupt the hydrostatic column, causing ambulatory venous hypertension', why: 'Correct. Post-thrombotic syndrome: venous hypertension → ↑ capillary pressure, hemosiderin, ulceration.' },
        { text: 'Low plasma albumin', why: 'Would be bilateral and without hyperpigmentation.' },
        { text: 'Excess muscle pump activity', why: 'The pump is ineffective without valves.' },
        { text: 'Increased arteriolar tone', why: 'Would lower capillary pressure.' },
      ],
      answer: 1,
      explanation: 'Treatment centers on compression and leg elevation, which restore what the valves no longer do.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A 68-year-old man with right heart failure has a central venous pressure of 18 mmHg (normal ~3) and bilateral ankle edema. His MAP is normal. Why does the venous pressure rise produce edema when equivalent changes in arterial pressure usually do not?',
      choices: [
        { text: 'Venous pressure rises are transmitted mostly to the capillaries, whereas arterioles buffer arterial pressure changes', why: 'Correct. Precapillary resistance is higher than postcapillary resistance, so capillary pressure follows venous pressure much more closely.' },
        { text: 'Venous blood has more protein', why: 'Not the mechanism.' },
        { text: 'Arteries have valves that protect capillaries', why: 'Arteries have no valves.' },
        { text: 'High venous pressure lowers lymph flow to zero', why: 'Lymph flow rises with filtration until overwhelmed.' },
        { text: 'Arterial hypertension raises oncotic pressure', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Rpre is ~4× Rpost, so a 10 mmHg venous rise raises capillary pressure ~8 mmHg.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A 71-year-old man hospitalized after hip surgery has bilateral leg edema. Duplex ultrasound shows an acute thrombus in the right femoral vein. A student proposes osteopathic lymphatic techniques. Which statement is correct?',
      choices: [
        { text: 'A pedal lymphatic pump is indicated to clear the right leg edema', why: 'Rhythmic pumping could dislodge the thrombus.' },
        { text: 'Lymphatic pump techniques are contraindicated while an acute DVT is present', why: 'Correct. Mobilizing an unstable thrombus risks pulmonary embolism; anticoagulate first.' },
        { text: 'Thoracic inlet release should be done last in a lymphatic sequence', why: 'It is usually done first, to open terminal drainage.' },
        { text: 'Diaphragm redoming decreases venous return', why: 'It enhances the thoraco-abdominal pump and increases return.' },
        { text: 'OMT has no effect on venous or lymphatic return', why: 'The respiratory pump is the physiologic basis for these techniques.' },
      ],
      answer: 1,
      explanation: 'The thoraco-abdominal pump explains why diaphragm and thoracic techniques aid venous and lymphatic return; acute DVT is a contraindication to pumps.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 60-year-old man who is hypovolemic from vomiting is intubated and placed on positive-pressure ventilation with high PEEP. His BP falls from 104/66 to 78/50. Which mechanism explains the drop?',
      choices: [
        { text: 'Increased intrathoracic pressure decreases venous return to the right atrium', why: 'Correct. Positive pressure reverses the normal inspiratory fall in thoracic pressure, impeding venous return and preload.' },
        { text: 'Increased TPR', why: 'Would raise pressure.' },
        { text: 'Increased abdominal–thoracic pressure gradient', why: 'Positive thoracic pressure decreases the gradient that drives return.' },
        { text: 'Increased contractility', why: 'Would raise pressure.' },
        { text: 'Pulmonary embolism', why: 'The timing links the drop to the start of ventilation.' },
      ],
      answer: 0,
      explanation: 'The thoraco-abdominal pump depends on negative thoracic pressure; PEEP opposes it.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 30-year-old woman at 34 weeks of gestation becomes lightheaded and nauseated whenever she lies flat on her back. BP 84/50 supine; it normalizes when she rolls onto her left side. She also has new varicose veins on both legs. What explains both findings?',
      choices: [
        { text: 'The gravid uterus compresses the inferior vena cava, reducing venous return when supine and raising leg venous pressure', why: 'Correct. Aortocaval compression lowers preload and CO; chronically raised venous pressure distends leg veins and stresses valves.' },
        { text: 'Placental steal of cardiac output', why: 'Would not depend on position.' },
        { text: 'Increased intrathoracic pressure', why: 'Not the main issue.' },
        { text: 'Increased arterial compliance', why: 'Unrelated to position.' },
        { text: 'Pulmonary embolism', why: 'Would not resolve by turning onto the left side.' },
      ],
      answer: 0,
      explanation: 'Supine hypotensive syndrome of pregnancy; progesterone-related venodilation also contributes to varicosities.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A 48-year-old hairdresser has bulging superficial leg veins. Duplex ultrasound shows outward (deep-to-superficial) flow through several calf perforating veins during calf contraction. Why does perforator incompetence worsen her varicosities?',
      choices: [
        { text: 'The muscle pump now drives high-pressure deep venous blood outward into the thin-walled superficial veins', why: 'Correct. Normally perforator valves allow only superficial-to-deep flow; when they fail, each contraction pressurizes the superficial system.' },
        { text: 'The deep veins become more compliant', why: 'Not the mechanism.' },
        { text: 'Arterial blood enters the superficial veins', why: 'That would be an AV fistula.' },
        { text: 'Lymph enters the veins', why: 'Unrelated.' },
        { text: 'Thoracic pressure rises during contraction', why: 'Calf contraction does not change thoracic pressure.' },
      ],
      answer: 0,
      explanation: 'Valves direct flow superficial → deep → heart; incompetence at any level causes venous hypertension.',
      omm: false,
      beyondLecture: true,
    },
  ],
};
