// Source: FMM2/Histology.zip › Cardiovascular_Histology_(Thursday 9-10 11am) [PDF] — Edward Friedlander (PDF author field: Eduardo Garcia) (79 pages)
// Content marked beyondLecture is board-standard material not on the slides.

const vesselSvg = `
<svg viewBox="0 0 680 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vessel walls from aorta to vein drawn as rings. Elastic artery (aorta): thick media full of elastic lamellae, vasa vasorum in adventitia. Muscular artery: prominent internal elastic lamina, thick smooth-muscle media more than 5 layers, media thicker than adventitia. Arteriole: 5 or fewer smooth muscle layers; main site of resistance. Capillary: one endothelial cell around a lumen that fits one red cell, with pericytes. Venule: endothelium and pericytes (postcapillary) or 1 to 2 muscle layers. Large vein: thin media, thick adventitia with longitudinal smooth muscle, irregular lumen, valves in limbs">
<style>
.vs-t{fill:var(--ink);font-size:13px;font-weight:700}
.vs-n{fill:var(--ink);font-size:12px;font-weight:700}
.vs-s{fill:var(--muted);font-size:10.5px}
</style>
<text class="vs-t" x="340" y="18" text-anchor="middle">Vessel walls: intima (endothelium + IEL) · media (smooth muscle) · adventitia (CT)</text>
<g>
<circle cx="60" cy="96" r="52" fill="var(--fill4)"/><circle cx="60" cy="96" r="44" fill="var(--fill1)"/>
<g fill="none" stroke="var(--c5)" stroke-width="1.5"><circle cx="60" cy="96" r="40"/><circle cx="60" cy="96" r="36"/><circle cx="60" cy="96" r="32"/><circle cx="60" cy="96" r="28"/></g>
<circle cx="60" cy="96" r="24" fill="var(--paper)" stroke="var(--c3)" stroke-width="2"/>
<circle cx="104" cy="66" r="3" fill="var(--c1)"/>
<text class="vs-n" x="60" y="170" text-anchor="middle">Elastic artery</text>
<text class="vs-s" x="60" y="184" text-anchor="middle">aorta, carotid</text>
<text class="vs-s" x="60" y="198" text-anchor="middle">elastic lamellae</text>
<text class="vs-s" x="60" y="212" text-anchor="middle">in media; vasa</text>
<text class="vs-s" x="60" y="226" text-anchor="middle">vasorum</text>
</g>
<g>
<circle cx="170" cy="96" r="40" fill="var(--fill4)"/><circle cx="170" cy="96" r="32" fill="var(--fill1)"/>
<circle cx="170" cy="96" r="17" fill="none" stroke="var(--c5)" stroke-width="2.5"/>
<circle cx="170" cy="96" r="15" fill="var(--paper)" stroke="var(--c3)" stroke-width="2"/>
<text class="vs-n" x="170" y="170" text-anchor="middle">Muscular artery</text>
<text class="vs-s" x="170" y="184" text-anchor="middle">wavy internal</text>
<text class="vs-s" x="170" y="198" text-anchor="middle">elastic lamina;</text>
<text class="vs-s" x="170" y="212" text-anchor="middle">&gt;5 SMC layers;</text>
<text class="vs-s" x="170" y="226" text-anchor="middle">media &gt; advent.</text>
</g>
<g>
<circle cx="270" cy="96" r="20" fill="var(--fill4)"/><circle cx="270" cy="96" r="16" fill="var(--fill1)"/>
<circle cx="270" cy="96" r="7" fill="var(--paper)" stroke="var(--c3)" stroke-width="2"/>
<text class="vs-n" x="270" y="170" text-anchor="middle">Arteriole</text>
<text class="vs-s" x="270" y="184" text-anchor="middle">≤5 SMC layers;</text>
<text class="vs-s" x="270" y="198" text-anchor="middle">RESISTANCE,</text>
<text class="vs-s" x="270" y="212" text-anchor="middle">flow control,</text>
<text class="vs-s" x="270" y="226" text-anchor="middle">sphincters</text>
</g>
<g>
<circle cx="370" cy="96" r="9" fill="var(--paper)" stroke="var(--c3)" stroke-width="3"/>
<ellipse cx="370" cy="96" rx="5" ry="3" fill="#d96b6b"/>
<ellipse cx="383" cy="90" rx="5" ry="3" fill="var(--c2)"/>
<text class="vs-n" x="370" y="170" text-anchor="middle">Capillary</text>
<text class="vs-s" x="370" y="184" text-anchor="middle">endothelium,</text>
<text class="vs-s" x="370" y="198" text-anchor="middle">basal lamina,</text>
<text class="vs-s" x="370" y="212" text-anchor="middle">pericytes;</text>
<text class="vs-s" x="370" y="226" text-anchor="middle">EXCHANGE</text>
</g>
<g>
<ellipse cx="470" cy="96" rx="20" ry="15" fill="var(--fill1)" opacity="0.5"/>
<ellipse cx="470" cy="96" rx="17" ry="12" fill="var(--paper)" stroke="var(--c3)" stroke-width="2"/>
<text class="vs-n" x="470" y="170" text-anchor="middle">Venule</text>
<text class="vs-s" x="470" y="184" text-anchor="middle">postcapillary: like a</text>
<text class="vs-s" x="470" y="198" text-anchor="middle">wide capillary (WBC</text>
<text class="vs-s" x="470" y="212" text-anchor="middle">exit); muscular:</text>
<text class="vs-s" x="470" y="226" text-anchor="middle">1–2 SMC layers</text>
</g>
<g>
<path d="M570,52 C620,44 650,70 646,100 C642,136 606,150 574,142 C540,134 522,110 530,82 C534,64 548,56 570,52 Z" fill="var(--fill4)"/>
<path d="M572,62 C612,58 634,78 632,100 C630,128 604,136 578,130 C552,124 540,106 546,86 C550,72 558,64 572,62 Z" fill="var(--fill1)" opacity="0.5"/>
<path d="M574,68 C606,66 624,82 622,100 C620,122 600,128 580,124 C560,120 552,106 556,90 C560,78 564,70 574,68 Z" fill="var(--paper)" stroke="var(--c3)" stroke-width="2"/>
<text class="vs-n" x="590" y="170" text-anchor="middle">Large vein</text>
<text class="vs-s" x="590" y="184" text-anchor="middle">thin media,</text>
<text class="vs-s" x="590" y="198" text-anchor="middle">THICK adventitia</text>
<text class="vs-s" x="590" y="212" text-anchor="middle">(longitudinal SMC);</text>
<text class="vs-s" x="590" y="226" text-anchor="middle">CAPACITANCE; valves</text>
</g>
<rect x="160" y="250" width="12" height="10" fill="var(--fill1)"/><text class="vs-s" x="176" y="259">media (smooth muscle)</text>
<rect x="300" y="250" width="12" height="10" fill="var(--fill4)"/><text class="vs-s" x="316" y="259">adventitia (connective tissue)</text>
<line x1="470" y1="255" x2="486" y2="255" stroke="var(--c5)" stroke-width="2"/><text class="vs-s" x="490" y="259">elastic lamina/lamellae</text>
<text class="vs-s" x="340" y="282" text-anchor="middle">Arteries: thick wall, round lumen. Veins: thinner wall, larger collapsed/irregular lumen.</text>
</svg>`

export default {
  summary: [
    '**Heart wall:** **endocardium** (endothelium on dense irregular CT; **subendocardial Purkinje fibers**), **myocardium** (cardiac muscle; nuclei often polyploid), **epicardium** = visceral serous pericardium (mesothelium + loose CT and **fat** carrying the **coronary vessels**). The **fibrous skeleton** (dense CT rings) anchors valves and **electrically insulates** atria from ventricles.',
    '**Valves** are **avascular** endothelium-covered folds: **fibrosa** (dense core, continuous with skeleton/chordae), **spongiosa** (loose, ground substance), **atrialis/ventricularis** (elastic). **Conduction system** = modified cardiac muscle: **SA node** (around the SA nodal artery), **AV node**, bundle of His, **Purkinje fibers** (huge, pale, **glycogen-rich**). Atrial myocytes store **natriuretic peptide granules**.',
    '**All vessels but capillaries** have **intima** (endothelium, subendothelial CT, **internal elastic lamina**), **media** (smooth muscle ± external elastic lamina) and **adventitia** (CT, **vasa vasorum**, nerves). **Elastic arteries** (aorta) have elastic lamellae; **muscular arteries** a thick SMC media; **arterioles** (≤5 SMC layers) set **resistance**; **precapillary sphincters/metarterioles** control capillary beds. **Veins** = capacitance: thin media, thick adventitia, **valves**.',
    '**Capillaries:** **continuous** (most tissues; muscle, lung, CNS), **fenestrated** (holes in endothelium, intact basal lamina: kidney glomerulus, endocrine glands, gut), **discontinuous/sinusoids** (gaps in both: **liver, spleen, marrow**). **Pericytes** share the basal lamina, can contract and act as stem cells. Endothelium identified on EM by **Weibel-Palade bodies (vWF)**.',
    '**Lymphatics:** lymphatic **capillaries** are blind-ended, very permeable (anchoring filaments, no continuous basal lamina; beyond), best seen as the **lacteal** in an intestinal villus; lymphatic **vessels** have thin walls and **valves**; everything drains to the **thoracic duct** → left venous angle.',
  ],
  sections: [
    {
      id: 'heart',
      title: 'Heart wall, skeleton and microvasculature',
      nodes: [
        { type: 'slide', n: 4, caption: 'The fibrous skeleton of the heart: dense irregular connective tissue rings around the valves, for strength and electrical insulation.', identify: ['Fibrous rings around mitral, tricuspid, aortic and pulmonary valves', 'Left and right ventricle myocardium'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the skeleton is an insulator',
          text: 'The fibrous rings separate atrial from ventricular muscle completely, so the only electrical path from atria to ventricles is the **AV node → bundle of His**, which pierces the skeleton (membranous septum). This forces the **AV delay** that lets the atria empty first. An abnormal muscular bypass across the rings (**accessory pathway**, e.g., bundle of Kent in **Wolff-Parkinson-White**) lets impulses skip the delay → short PR, delta wave, re-entrant tachycardia (beyond).',
          beyondLecture: true,
        },
        {
          type: 'table',
          head: ['Layer', 'Histology', 'Contents'],
          rows: [
            ['**Endocardium**', 'Endothelium on a thin layer of dense irregular CT', '**Purkinje fibers** in the **subendocardium**'],
            ['**Myocardium**', 'Cardiac muscle (branching fibers, central nuclei, intercalated discs); thicker fibers in ventricles; myocyte nuclei often tetraploid or more', 'Rich capillary network'],
            ['**Epicardium** (= visceral layer of serous pericardium)', '**Mesothelium** (simple squamous) on loose CT and **fat**', '**Coronary arteries and veins** and their first branches'],
            ['Parietal pericardium', 'Dense irregular CT lined by mesothelium', 'Pericardial cavity between the two serous layers'],
          ],
        },
        { type: 'slide', n: 11, caption: 'Section of atrium showing the three layers: epicardium, myocardium and endocardium.', identify: ['Epicardium', 'Myocardium', 'Endocardium'] },
        { type: 'slide', n: 10, caption: 'Epicardium: surface mesothelium (M) over loose connective tissue with fat (F) and an artery (A).', identify: ['Mesothelium', 'Adipose tissue', 'Coronary artery branch'] },
        { type: 'slide', n: 7, caption: 'Myocardial microvasculature: besides ordinary capillaries, small arteries and veins connect directly with the chamber lumen and myocardial sinusoids; Thebesian veins (1) drain into the chambers.', identify: ['Thebesian vein (1)', 'Venule entering sinusoid', 'Arteriosinusoidal vessels', 'Chamber lumen'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Direction of Thebesian venous flow',
          text: 'Slide 8 describes the Thebesian veins (venae cordis minimae) as running "from the lumen of the four chambers to the coronary venous system." Normally they carry blood the other way: they **drain myocardium directly into the chambers**, mostly the right atrium and ventricle. Their connections with the chamber lumen are what may allow a little retrograde perfusion of ischemic muscle, which is the point the lecture is making. Drainage into the **left** heart adds a small amount of deoxygenated blood to systemic arterial blood (part of the normal physiologic shunt).',
          beyondLecture: true,
        },
        {
          type: 'list',
          title: 'Why big coronary vessels run on the surface',
          items: [
            'Ventricular contraction **squeezes intramyocardial vessels**, so flow through them (especially in the left ventricle) occurs mainly in **diastole**; large arteries on the epicardial surface are not compressed (beyond reasoning).',
            'The **subendocardium** is the last stop of the coronary tree and is under the most wall stress → most vulnerable to ischemia (subendocardial infarction; beyond).',
          ],
        },
      ],
    },
    {
      id: 'valves-conduction',
      title: 'Valves and the conduction system',
      nodes: [
        { type: 'slide', n: 14, caption: 'Valve layers: fibrosa (dense), spongiosa (loose, ground substance) and the elastic atrialis/ventricularis; endothelium covers both surfaces. Interstitial cells (fibroblasts, myofibroblasts, smooth muscle) populate the core.', identify: ['Fibrosa', 'Spongiosa', 'Ventricularis/atrialis', 'Endothelial cells', 'Interstitial cells'] },
        { type: 'slide', n: 16, caption: 'Valve leaflet: fibrosa, spongiosa and ventricularis with endothelial cells and interstitial cells.', identify: ['Fibrosa', 'Spongiosa', 'Ventricularis', 'Endothelium'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why valves have no blood vessels, and why it matters',
          text: 'Leaflets must be **thin and flexible** to open and close ~100,000 times a day; they are nourished by **diffusion** from the blood bathing both sides. Being **avascular**, they are poorly defended: circulating bacteria that stick to damaged endothelium form **vegetations** that antibiotics and leukocytes reach poorly (**infective endocarditis**), and healing is by **fibrosis and neovascularization**, which is why vessels in a valve signal prior inflammation such as **rheumatic** disease (beyond).',
        },
        {
          type: 'table',
          title: 'Conduction system',
          head: ['Component', 'Location', 'Histology'],
          rows: [
            ['**SA node** (pacemaker)', 'Junction of SVC and right atrium (beyond)', 'Small, pale nodal myocytes in dense CT **around the SA nodal artery**'],
            ['**AV node**', 'Atrial septum beside the **membranous interventricular septum**', 'Hard to see; small interwoven nodal cells'],
            ['**Bundle of His and branches**', 'Through the fibrous skeleton into the septum', 'Specialized muscle bundles'],
            ['**Purkinje fibers**', '**Subendocardium** of ventricles', '**Huge**, pale cells with few myofibrils, peripheral myofibrils, **glycogen-rich** cytoplasm'],
          ],
        },
        { type: 'slide', n: 17, caption: 'SA node: curious nodal cardiac muscle cells in collagen surrounding the SA nodal artery (trichrome).', identify: ['SA nodal artery', 'Nodal myocytes', 'Collagen (blue)'] },
        { type: 'slide', n: 19, caption: 'Purkinje fibers between the endocardium and the main myocardium: huge, pale, glycogen-filled cells.', identify: ['Endocardium', 'Purkinje fibers', 'Myocardium'] },
        { type: 'slide', n: 22, caption: 'Atrial myocyte on EM with dense secretory granules of atrial natriuretic peptide (ANP) near the nucleus.', identify: ['Natriuretic peptide granules', 'Myofibrils', 'Nucleus'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Natriuretic peptides (beyond detail)',
          text: '**ANP** is stored in **atrial** myocyte granules and released with **atrial stretch**; **BNP** ("brain" because first found in pig brain, hence "inappropriately named") comes mainly from **ventricular** myocytes under wall stress. Both cause natriuresis, vasodilation, and ↓ renin/aldosterone. **BNP/NT-proBNP** is the lab test for **heart failure**; a low value helps rule it out. Neprilysin inhibitors (sacubitril) prolong their action.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'vessels',
      title: 'Arteries, arterioles, capillaries and veins',
      nodes: [
        { type: 'svg', title: 'Vessel wall spectrum', svg: vesselSvg },
        {
          type: 'table',
          title: 'Vessel classes (Friedlander\'s working rules)',
          head: ['Vessel', 'Defining features', 'Function'],
          rows: [
            ['**Large (elastic) artery**', 'Aorta, large named arteries: **elastic lamellae** throughout the media; inner media fed from lumen, outer half by **vasa vasorum**', 'Store energy in systole, recoil in diastole (Windkessel; beyond)'],
            ['**Medium (muscular) artery**', 'Less elastic in media; big enough to see and named (or branch of a named artery); distinct **internal (and external) elastic lamina**', 'Distribution'],
            ['**Small artery**', '**More than 5** layers of smooth muscle in media', ''],
            ['**Arteriole**', '**5 or fewer** SMC layers; may become intermittent in the smallest', '**Main site of resistance and flow control**'],
            ['**Terminal arteriole / metarteriole**', '**Precapillary sphincters**; metarterioles can shunt blood to venules (**AV shunts**) in tissues that do not need flow during fight-or-flight', 'Regulate capillary bed perfusion'],
            ['**Capillary**', 'Endothelial tube + basement membrane + pericytes; RBCs single file', 'Exchange'],
            ['**Postcapillary venule**', 'Endothelium and pericytes only, but wide enough that RBCs need not go single file', 'Main site of **leukocyte emigration** (beyond)'],
            ['**Muscular venule**', '1–2 SMC layers; up to 0.1 mm', ''],
            ['**Medium / large vein**', 'Distinguished by size (< or > 1 cm); muscle and elastic, less than corresponding artery; **valves** (intimal folds)', '**Capacitance** (blood reservoir)'],
          ],
        },
        { type: 'slide', n: 30, caption: 'Elastic stain of a muscular artery: endothelium, wavy internal elastic lamina, smooth-muscle media, external elastic lamina.', identify: ['Endothelium', 'Internal elastic lamina', 'Smooth muscle (media)', 'External elastic lamina'] },
        { type: 'slide', n: 31, caption: 'Carotid artery: tunica intima, a thick tunica media, and adventitia.', identify: ['Tunica intima', 'Tunica media', 'Tunica adventitia'] },
        { type: 'slide', n: 34, caption: 'Elastic stain of aorta: many elastic lamellae in the media; vasa vasorum and nerves in the adventitia nourish the outer media.', identify: ['Tunica media with elastic lamellae', 'Adventitia', 'Vasa vasorum', 'Nerves'] },
        { type: 'slide', n: 36, caption: 'Vena cava (trichrome): most smooth muscle is longitudinal and lies in the thick adventitia.', identify: ['Tunica media (thin)', 'Tunica adventitia with longitudinal smooth muscle'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Vasa vasorum in pathology',
          text: 'Because the outer aortic media depends on the **vasa vasorum**, diseases of these small vessels damage the aortic wall: **tertiary syphilis** causes obliterative endarteritis of the vasa vasorum → medial necrosis → **thoracic (ascending) aortic aneurysm** with "tree-bark" intima; **hypertension** contributes to medial degeneration and **dissection** (beyond detail).',
          beyondLecture: true,
        },
        { type: 'slide', n: 39, caption: 'Small artery: intima, internal elastic lamina, several layers of smooth muscle, adventitia.', identify: ['Lumen', 'Internal elastic lamina', 'Media', 'Adventitia'] },
        { type: 'slide', n: 40, caption: 'Arteriole: endothelium and a few smooth muscle layers, with a nerve nearby.', identify: ['Endothelium', 'Smooth muscle', 'Nerve', 'Collagen'] },
        { type: 'slide', n: 43, caption: 'Arterioles vs venule: veins and venules have thinner walls, larger lumens, and are less round.', identify: ['Arterioles', 'Venule'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why arteries are round and veins are floppy',
          text: 'Arteries carry **high pressure**, so they need a thick muscular media that keeps the lumen round even after death and fixation. Veins carry **low pressure** and serve as a **reservoir**; their thin walls let them **collapse or distend** to hold more or less blood, so in sections they look flattened and irregular. In the **largest veins**, much of the muscle is **longitudinal** and in the **adventitia**, presumably to resist lengthwise stretch as these vessels change length with breathing and posture.',
        },
        { type: 'slide', n: 48, caption: 'Capillary bed: precapillary sphincters on terminal arterioles regulate flow into true capillaries; metarterioles and thoroughfare channels can shunt blood straight to the postcapillary venule.', identify: ['Terminal arteriole', 'Precapillary sphincters', 'Metarteriole / thoroughfare channel', 'True capillaries', 'Postcapillary venule'] },
      ],
    },
    {
      id: 'capillaries',
      title: 'Capillaries, pericytes and endothelium',
      nodes: [
        { type: 'slide', n: 54, caption: 'Three capillary types: continuous (no holes), fenestrated (holes in the cytoplasm only) and discontinuous/sinusoidal (holes in the basement membrane too).', identify: ['Continuous capillary', 'Fenestrated capillary', 'Discontinuous capillary (sinusoid)'] },
        {
          type: 'table',
          head: ['Type', 'Structure', 'Where', 'Why'],
          rows: [
            ['**Continuous**', 'Unbroken endothelium and basal lamina; tight junctions; pinocytotic vesicles', '**Muscle, lung, skin, CT; CNS** (tightest: blood-brain barrier)', 'Controlled exchange'],
            ['**Fenestrated**', '**Pores in endothelial cytoplasm** (often with diaphragms) but an intact basal lamina', '**Kidney glomerulus**, endocrine glands, **intestinal villi**, choroid plexus', 'Rapid exchange of water and small molecules'],
            ['**Discontinuous (sinusoids)**', 'Large gaps between cells and in the **basal lamina**; wide, irregular lumen', '**Liver, spleen, bone marrow**', 'Pass proteins and whole cells'],
          ],
        },
        {
          type: 'list',
          items: [
            'All capillaries have **intercellular clefts** between endothelial cells that let anything smaller than **albumin** diffuse (invisible on LM; barely seen on EM).',
            '**Pericytes** wrap capillaries and small postcapillary venules **within the endothelial basement membrane**; they can **contract**, act as **stem cells** and are progenitors of **adipocytes**; their roles in the brain are under intense study.',
            'On EM, endothelial cells (except lymphatic) are recognized by **Weibel-Palade bodies**, rod-shaped granules made largely of **von Willebrand factor** (also P-selectin; beyond).',
          ],
        },
        { type: 'slide', n: 58, caption: 'Pericytes cling to the outside of capillaries within the basement membrane.', identify: ['Pericyte', 'Basement membrane', 'Endothelial cell'] },
        { type: 'slide', n: 59, caption: 'EM: capillary endothelial cell (E) around the lumen (L) with an RBC, and a pericyte (P) outside it.', identify: ['Endothelial cell (E)', 'Lumen with RBC (L)', 'Pericyte (P)'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Starling forces at the capillary (beyond lecture)',
          text: 'Net filtration = Kf[(P_c − P_i) − σ(π_c − π_i)]. Hydrostatic pressure pushes fluid out at the arteriolar end; plasma **oncotic pressure** (albumin) pulls it back. **Edema** results from ↑ capillary pressure (heart failure, venous obstruction), ↓ oncotic pressure (nephrotic syndrome, cirrhosis), ↑ permeability (inflammation, burns, sepsis), or ↓ lymphatic drainage (lymphedema).',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'veins-lymph',
      title: 'Special veins and the lymphatic system',
      nodes: [
        { type: 'slide', n: 63, caption: 'Vein valves are folds of intima, visible to the naked eye in veins carrying blood against gravity. M = media, A = adventitia, V = valve.', identify: ['Valve (V)', 'Media (M)', 'Adventitia (A)'] },
        {
          type: 'list',
          title: 'Special veins',
          items: [
            '**Superficial leg veins** (e.g., **saphenous**, a common source of **coronary bypass grafts**) carry blood against gravity and have **lots of smooth muscle**.',
            'The **adrenal (central adrenomedullary) vein** is the most heavily muscled vein, a "jolt of adrenaline" squeezer.',
            '**Dural venous sinuses**: dense collagen lined by endothelium, **no smooth muscle or elastic**.',
            'Venae cavae and pulmonary veins carry a **myocardial sleeve** of cardiac muscle near the heart (pulmonary vein sleeves trigger **atrial fibrillation**, the target of ablation; beyond).',
          ],
        },
        { type: 'slide', n: 65, caption: 'Adrenal gland: the central adrenomedullary vein has a very thick muscular wall.', identify: ['Cortex', 'Medulla', 'Central (adrenal) vein'] },
        {
          type: 'list',
          title: 'Lymphatics',
          items: [
            '**Lymphatic capillaries** are tiny, blind-ended and **permeable to almost everything** (overlapping endothelial flaps, anchoring filaments, little or no basal lamina; beyond detail).',
            'They join to form **lymphatic vessels**, which are less permeable, have **valves**, and often run with nearby arteries; **body movement** drives one-way flow.',
            'Best place to see a lymphatic capillary: the **lacteal** in the center of a small-intestinal villus (absorbs chylomicrons).',
            'Lymph contains **lymphocytes**; nearly all lymph drains through the **thoracic duct** (smooth-muscle tube around endothelium) into the **left subclavian/internal jugular junction**.',
          ],
        },
        { type: 'slide', n: 71, caption: 'Jejunal villus with a central lacteal (lymphatic capillary) next to blood capillaries.', identify: ['Lacteal lumen', 'Capillary', 'Villus epithelium'] },
        { type: 'slide', n: 76, caption: 'Lymphatic vessel with a valve (V): thin endothelium-lined wall, pale lymph.', identify: ['Valve leaflets (V)', 'Thin wall', 'Lymph'] },
        {
          type: 'table',
          title: 'Blood vessel vs lymphatic vessel on H&E (beyond detail)',
          head: ['', 'Small vein', 'Lymphatic vessel'],
          rows: [
            ['Wall', 'Thin, some SMC', '**Very thin**, endothelium ± a little SMC'],
            ['Contents', '**RBCs**', 'Pale pink **lymph**, a few lymphocytes, no RBCs'],
            ['Valves', 'Present in limbs', '**Frequent**'],
            ['Markers', 'CD31, CD34', '**D2-40 (podoplanin)**, LYVE-1, PROX1'],
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'The fibrous skeleton of the heart serves to:',
      choices: [
        { text: 'Generate the heartbeat', why: 'SA node.' },
        { text: 'Anchor valves and electrically insulate atria from ventricles', why: 'Correct.' },
        { text: 'Store natriuretic peptide', why: 'Atrial myocytes.' },
        { text: 'Produce pericardial fluid', why: 'Mesothelium.' },
        { text: 'Supply coronary blood', why: 'Vessels.' },
      ],
      answer: 1,
      explanation: 'Only the His bundle crosses it.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'The coronary arteries and their initial branches run in the:',
      choices: [
        { text: 'Endocardium', why: 'Purkinje fibers.' },
        { text: 'Epicardium', why: 'Correct.' },
        { text: 'Fibrous pericardium', why: 'No.' },
        { text: 'Valves', why: 'Avascular.' },
        { text: 'Spongiosa', why: 'Valve layer.' },
      ],
      answer: 1,
      explanation: 'Loose CT and fat under mesothelium.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Large, pale, glycogen-rich cells beneath the ventricular endocardium are:',
      choices: [
        { text: 'Purkinje fibers', why: 'Correct.' },
        { text: 'Nodal cells of the SA node', why: 'Around SA nodal artery.' },
        { text: 'Adipocytes', why: 'No nuclei detail like this.' },
        { text: 'Mesothelial cells', why: 'Epicardium.' },
        { text: 'Interstitial valve cells', why: 'Valves.' },
      ],
      answer: 0,
      explanation: 'Fast conduction to ventricles.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Heart valve leaflets receive nutrients by:',
      choices: [
        { text: 'Coronary capillaries within the leaflet', why: 'Avascular.' },
        { text: 'Diffusion from the blood bathing their surfaces', why: 'Correct.' },
        { text: 'Lymphatics', why: 'No.' },
        { text: 'Thebesian veins', why: 'No.' },
        { text: 'Vasa vasorum', why: 'Large vessels.' },
      ],
      answer: 1,
      explanation: 'Vessels in a valve suggest past inflammation.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which tunic contains the internal elastic lamina?',
      choices: [
        { text: 'Intima', why: 'Correct.' },
        { text: 'Media', why: 'External elastic lamina borders it.' },
        { text: 'Adventitia', why: 'No.' },
        { text: 'Endocardium', why: 'Heart.' },
        { text: 'Epicardium', why: 'Heart.' },
      ],
      answer: 0,
      explanation: 'Intima = endothelium, subendothelial CT, IEL.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which vessels are the main site of vascular resistance and flow regulation?',
      choices: [
        { text: 'Elastic arteries', why: 'Conduct and recoil.' },
        { text: 'Arterioles', why: 'Correct.' },
        { text: 'Capillaries', why: 'Exchange.' },
        { text: 'Venules', why: 'Leukocyte exit.' },
        { text: 'Large veins', why: 'Capacitance.' },
      ],
      answer: 1,
      explanation: '≤5 SMC layers by Friedlander\'s rule.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'In a large vein such as the vena cava, most smooth muscle is:',
      choices: [
        { text: 'Circular, in the media', why: 'Media is thin.' },
        { text: 'Longitudinal, in the adventitia', why: 'Correct.' },
        { text: 'Absent', why: 'Present.' },
        { text: 'In the intima', why: 'No.' },
        { text: 'Cardiac muscle throughout', why: 'Only a sleeve near the heart.' },
      ],
      answer: 1,
      explanation: 'Veins: adventitia > media.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Fenestrated capillaries are characteristic of:',
      choices: [
        { text: 'Brain', why: 'Continuous, tight.' },
        { text: 'Skeletal muscle', why: 'Continuous.' },
        { text: 'Kidney glomeruli and endocrine glands', why: 'Correct.' },
        { text: 'Liver sinusoids', why: 'Discontinuous.' },
        { text: 'Lung alveoli', why: 'Continuous.' },
      ],
      answer: 2,
      explanation: 'Holes in endothelium, basal lamina intact.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Discontinuous (sinusoidal) capillaries occur in:',
      choices: [
        { text: 'Liver, spleen and bone marrow', why: 'Correct.' },
        { text: 'Brain, retina and testis', why: 'Barrier tissues.' },
        { text: 'Skin and muscle', why: 'Continuous.' },
        { text: 'Kidney and intestine', why: 'Fenestrated.' },
        { text: 'Heart valves', why: 'Avascular.' },
      ],
      answer: 0,
      explanation: 'Gaps in endothelium and basal lamina.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Pericytes:',
      choices: [
        { text: 'Line the capillary lumen', why: 'Endothelium.' },
        { text: 'Lie within the capillary basement membrane and can contract and act as stem cells', why: 'Correct.' },
        { text: 'Form Weibel-Palade bodies', why: 'Endothelium.' },
        { text: 'Are found only in arteries', why: 'Capillaries and venules.' },
        { text: 'Make myelin', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Progenitors of adipocytes.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Weibel-Palade bodies identify endothelial cells and contain mainly:',
      choices: [
        { text: 'von Willebrand factor', why: 'Correct.' },
        { text: 'Natriuretic peptide', why: 'Atrial myocytes.' },
        { text: 'Glycogen', why: 'Purkinje fibers.' },
        { text: 'Melanin', why: 'No.' },
        { text: 'Histamine', why: 'Mast cells.' },
      ],
      answer: 0,
      explanation: 'Released by desmopressin.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'The best place to see a lymphatic capillary on routine histology is the:',
      choices: [
        { text: 'Lacteal of an intestinal villus', why: 'Correct.' },
        { text: 'Brain cortex', why: 'No lymphatic capillaries in parenchyma.' },
        { text: 'Bone marrow', why: 'No.' },
        { text: 'Heart valve', why: 'Avascular.' },
        { text: 'Cornea', why: 'Avascular.' },
      ],
      answer: 0,
      explanation: 'Absorbs chylomicrons.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 19-year-old has palpitations; ECG shows a short PR interval and a slurred upstroke of the QRS. Which structural feature explains this?',
      choices: [
        { text: 'An accessory muscular pathway bridging the fibrous skeleton', why: 'Correct. WPW.' },
        { text: 'Absent Purkinje fibers', why: 'No.' },
        { text: 'Calcified aortic valve', why: 'No.' },
        { text: 'Fenestrated coronary capillaries', why: 'No.' },
        { text: 'Thick epicardial fat', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Bypasses the AV node delay.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A 60-year-old with a history of rheumatic fever has mitral stenosis. The excised valve is thickened and fibrotic and contains small blood vessels. Why is the vascularization significant?',
      choices: [
        { text: 'Normal valves are avascular; vessels indicate prior inflammation and repair', why: 'Correct.' },
        { text: 'Normal valves have abundant capillaries', why: 'They do not.' },
        { text: 'It proves infective endocarditis', why: 'Not necessarily.' },
        { text: 'It indicates a congenital defect', why: 'No.' },
        { text: 'It is an artifact', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Neovascularization accompanies chronic rheumatic valvulitis.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 55-year-old has an ascending aortic aneurysm with "tree-bark" intimal wrinkling. Histology shows obliterative endarteritis of small adventitial vessels and loss of elastic fibers in the outer media. Which structure was primarily injured?',
      choices: [
        { text: 'Vasa vasorum', why: 'Correct. Tertiary syphilis.' },
        { text: 'Internal elastic lamina', why: 'Secondary.' },
        { text: 'Aortic valve', why: 'No.' },
        { text: 'Coronary ostia only', why: 'No.' },
        { text: 'Thoracic duct', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Outer media depends on vasa vasorum.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A 70-year-old with dyspnea has an elevated plasma level of a peptide released from ventricular myocytes in response to wall stress. What is the peptide, and what does a normal level suggest?',
      choices: [
        { text: 'BNP; heart failure is unlikely', why: 'Correct.' },
        { text: 'ANP; pulmonary embolism is likely', why: 'No.' },
        { text: 'vWF; bleeding disorder', why: 'No.' },
        { text: 'Troponin; infarction', why: 'Released by necrosis, not stretch.' },
        { text: 'Renin; hypertension', why: 'Kidney.' },
      ],
      answer: 0,
      explanation: 'High negative predictive value.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A 45-year-old woman has chronic leg swelling worse at the end of the day, with tortuous superficial veins. Histology of a removed vein shows incompetent intimal folds. What has failed?',
      choices: [
        { text: 'Venous valves', why: 'Correct. Varicose veins.' },
        { text: 'Precapillary sphincters', why: 'No.' },
        { text: 'Lymphatic lacteals', why: 'No.' },
        { text: 'Internal elastic lamina of arteries', why: 'No.' },
        { text: 'Pericytes', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Valves are intimal folds; failure → venous hypertension.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A patient with cirrhosis has protein and even cells moving freely between blood and the space of Disse. Which capillary feature makes this possible in the liver?',
      choices: [
        { text: 'Discontinuous (sinusoidal) endothelium with gaps in the basal lamina', why: 'Correct.' },
        { text: 'Tight junctions', why: 'Barrier.' },
        { text: 'Fenestrae with intact basal lamina only', why: 'Kidney-type.' },
        { text: 'Thick muscular media', why: 'No.' },
        { text: 'Absence of endothelium', why: 'Endothelium present.' },
      ],
      answer: 0,
      explanation: 'Liver, spleen, marrow.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'After breast cancer surgery with axillary node dissection, a woman develops persistent swelling of the arm with protein-rich interstitial fluid. Which vessels were disrupted?',
      choices: [
        { text: 'Lymphatic vessels', why: 'Correct. Lymphedema.' },
        { text: 'Arterioles', why: 'No.' },
        { text: 'Vasa vasorum', why: 'No.' },
        { text: 'Precapillary sphincters', why: 'No.' },
        { text: 'Coronary veins', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Lymphatics return filtered protein and fluid.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A child with nephrotic syndrome has generalized edema. Which Starling force change best explains it?',
      choices: [
        { text: 'Decreased plasma oncotic pressure from albumin loss', why: 'Correct.' },
        { text: 'Increased capillary hydrostatic pressure from heart failure', why: 'Different cause.' },
        { text: 'Lymphatic obstruction', why: 'No.' },
        { text: 'Increased permeability from burns', why: 'No.' },
        { text: 'Decreased interstitial pressure', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Less albumin → less fluid pulled back into capillaries.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
