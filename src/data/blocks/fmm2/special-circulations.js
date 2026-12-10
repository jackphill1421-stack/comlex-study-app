// Source: FMM2/Physiology_export (1).zip › Special circulations.pptx — Robert A. Johnson, PhD FAHA (47 slides)
// Content marked beyondLecture is board-standard material not on the slides.
// The painting of Pheidippides is not reproduced.

const coronarySvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Phasic coronary blood flow over one cardiac cycle. Aortic pressure rises during systole and falls during diastole. Left coronary artery flow drops sharply at the start of systole, even briefly reversing, because the contracting left ventricle compresses intramyocardial vessels; it peaks in early diastole, so most left coronary flow occurs in diastole. Right coronary flow is more even and follows aortic pressure because right ventricular pressure is low. Consequences: tachycardia shortens diastole and reduces left coronary perfusion; beta-blockers lengthen diastole; coronary perfusion pressure is roughly aortic diastolic pressure minus left ventricular end-diastolic pressure; the subendocardium is most vulnerable.">
<style>
.cz-t{fill:var(--ink);font-size:13px;font-weight:700}
.cz-n{fill:var(--ink);font-size:12px;font-weight:700}
.cz-s{fill:var(--muted);font-size:10.5px}
</style>
<text class="cz-t" x="340" y="18" text-anchor="middle">Phasic coronary flow: the left heart is perfused in diastole</text>
<rect x="120" y="30" width="82" height="248" fill="var(--fill1)" opacity="0.7"/>
<text class="cz-s" x="161" y="292" text-anchor="middle">systole</text>
<text class="cz-s" x="285" y="292" text-anchor="middle">diastole</text>
<text class="cz-n" x="54" y="70" text-anchor="end">Aortic</text>
<text class="cz-s" x="54" y="84" text-anchor="end">pressure</text>
<path d="M60,90 C90,95 110,97 120,98 C140,70 160,50 185,52 C195,55 198,62 200,64 L203,60 C230,66 300,82 360,92" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
<text class="cz-n" x="54" y="150" text-anchor="end">Left</text>
<text class="cz-s" x="54" y="164" text-anchor="end">coronary</text><text class="cz-s" x="54" y="177" text-anchor="end">flow</text>
<line x1="60" y1="190" x2="360" y2="190" stroke="var(--line)" stroke-dasharray="3 3"/>
<path d="M60,150 L118,152 L126,192 C140,166 170,160 195,168 L200,175 L208,120 C240,128 300,145 360,150" fill="none" stroke="var(--c1)" stroke-width="3"/>
<text class="cz-s" x="214" y="118">early-diastolic peak</text>
<text class="cz-n" x="54" y="240" text-anchor="end">Right</text>
<text class="cz-s" x="54" y="254" text-anchor="end">coronary</text><text class="cz-s" x="54" y="267" text-anchor="end">flow</text>
<path d="M60,250 C100,252 115,253 120,254 L126,262 C145,236 170,230 195,240 L200,246 L208,236 C260,242 300,248 360,252" fill="none" stroke="var(--c2)" stroke-width="3"/>
<g>
<text class="cz-n" x="390" y="56">Why the pattern differs</text>
<text class="cz-s" x="390" y="74">• LV systolic pressure (~120) squeezes the</text>
<text class="cz-s" x="390" y="88">  intramyocardial vessels → left flow ↓ in systole</text>
<text class="cz-s" x="390" y="102">• RV pressure is low (~25) → right flow continues</text>
<text class="cz-s" x="390" y="116">  in systole and tracks aortic pressure</text>
<text class="cz-n" x="390" y="146">Consequences</text>
<text class="cz-s" x="390" y="164">• Tachycardia shortens diastole → ↓ LV perfusion</text>
<text class="cz-s" x="390" y="178">• β₁-blockers slow HR, lengthen diastole → ↑ perfusion</text>
<text class="cz-s" x="390" y="192">• Coronary perfusion pressure ≈ aortic DBP − LVEDP</text>
<text class="cz-s" x="390" y="206">  (beyond): ↓ DBP (AR) or ↑ LVEDP (HF) cut flow</text>
<text class="cz-s" x="390" y="220">• Subendocardium is compressed most → first to</text>
<text class="cz-s" x="390" y="234">  become ischemic (beyond)</text>
<text class="cz-s" x="390" y="256">• Main local regulator: adenosine; α₁ present</text>
<text class="cz-s" x="390" y="270">  but overridden</text>
</g>
</svg>`;

export default {
  summary: [
    'Each special bed is regulated for its organ’s job. **Skin**: **thermoregulation**, under hypothalamic control of **sympathetic α₁ tone** (cold → constriction; heat → withdrawal plus active vasodilation linked to sweating); **arteriovenous anastomoses** in fingertips, toes, ears, nose and lips are **sympathetically controlled**.',
    '**Skeletal muscle**: low resting flow (high sympathetic tone, few open capillaries) that can rise **~20-fold** in heavy exercise; local metabolites (**adenosine**, lactate/H⁺, hypoxia, K⁺) override sympathetic α₁ constriction; the **muscle pump** drives venous return. Exercise-related collapse often occurs **right after** stopping: metabolites keep vessels dilated while the pump stops → blood pools → **preload falls** ("warm down" by walking).',
    '**Coronary**: driven by **aortic pressure** from the aortic root; **systolic compression** of intramyocardial vessels means **left coronary flow occurs mainly in diastole** (RCA flow is more even). Regulated directly by **adenosine** (metabolic), indirectly by sympathetic drive, enhanced by higher aortic pressure; **α₁ receptors are present but not involved**. **β₁-blockers** slow HR, **lengthen diastole** and improve perfusion. Fixed **stenosis** responds poorly to vasodilators (angioplasty/bypass); **vasospasm** responds to **nitrates**.',
    '**Cerebral**: **circle of Willis** (bidirectional collateral flow), **blood–brain barrier**, very efficient local regulation, strongly **CO₂/pH-sensitive**, **autoregulation ~60–160 mmHg**, shifted **rightward by chronic hypertension** (rapid BP lowering → ischemic stroke). Active regions get more flow (**functional hyperemia**).',
    '**Kidney**: very high flow per gram; **afferent and efferent arterioles** together set glomerular pressure; flow **autoregulates**. **Penis**: **parasympathetic** activation → **NO** → **cGMP** → arterial (afferent) dilation that raises cavernosal pressure (erection); **PDE5** degrades cGMP; **PDE5 inhibitors** (sildenafil) prolong it.',
  ],
  sections: [
    {
      id: 'overview',
      title: 'Blood flow to organs at rest',
      nodes: [
        {
          type: 'table',
          head: ['Organ', '% of CO', 'mL/min', 'mL/min/100 g'],
          rows: [
            ['Brain', '14', '700', '50'],
            ['Heart', '4', '200', '70'],
            ['Kidneys', '22', '1100', '**360** (highest per gram)'],
            ['Liver (portal + arterial)', '27', '1350', '95'],
            ['Skeletal muscle', '15', '750', '**4** (lowest; huge reserve)'],
            ['Skin', '6', '300', '3'],
            ['Bone, thyroid, adrenals, other', '~12', '~600', 'variable'],
          ],
        },
        { type: 'slide', n: 3, caption: 'Blood flow to organs under basal conditions (adapted from Guyton): percent of cardiac output, mL/min and mL/min/100 g.', identify: ['Brain', 'Heart', 'Kidneys', 'Liver', 'Muscle', 'Skin'] },
        {
          type: 'table',
          beyondLecture: true,
          head: ['Bed', 'Dominant control', 'Signature fact'],
          rows: [
            ['**Skin**', 'Sympathetic (α₁), hypothalamic temperature center', 'Thermoregulation; AV anastomoses'],
            ['**Skeletal muscle**', 'Rest: sympathetic α₁. Exercise: **local metabolites**', '20× flow reserve'],
            ['**Heart**', '**Local metabolic (adenosine, NO, ↓ O₂)**', 'Flow mostly in diastole (LV); extraction ~70% at rest'],
            ['**Brain**', '**Local: PaCO₂/pH**, autoregulation', 'Constant total flow; regional shifts'],
            ['**Kidney**', '**Myogenic + tubuloglomerular feedback**', 'Afferent/efferent control of GFR'],
            ['**Lung**', '**Hypoxic vasoconstriction**', 'Opposite of systemic beds'],
            ['**Penis**', 'Parasympathetic NO', 'Veno-occlusive erection'],
          ],
        },
      ],
    },
    {
      id: 'skin',
      title: 'Dermal (skin) blood flow',
      nodes: [
        {
          type: 'list',
          items: [
            'Skin flow serves **thermoregulation** far more than skin metabolism (3 mL/min/100 g at rest; can rise many-fold in heat).',
            '**Cold**: the hypothalamus **increases sympathetic tone** → α₁ **constriction** of skin arterioles and AV anastomoses → less warm blood near the surface → **heat retention**.',
            '**Heat**: the anterior hypothalamus **withdraws sympathetic vasoconstrictor tone** (passive dilation) and activates the nerves to the **sweat glands**; sweat-gland activity releases **bradykinin**, which adds **active vasodilation** → **heat loss**.',
            '**Arteriovenous anastomoses** (glomus bodies) in the **tips of the nose, ears, lips, fingertips and toes** let blood bypass capillaries; they are **under sympathetic control**. Their periodic opening increases circulation to these exposed sites and helps **prevent freezing**.',
          ],
        },
        { type: 'slide', n: 6, caption: 'In cold, the hypothalamus increases sympathetic discharge to skin arterioles: constriction for heat retention.', identify: ['Sympathetic nerves', 'Arterioles', 'Capillaries', 'Venules'] },
        { type: 'slide', n: 9, caption: 'In heat, sympathetic tone is withdrawn and nerves to sweat glands activated; sweat-gland bradykinin adds vasodilation.', identify: ['Sweat gland', 'Nerve fiber to sweat gland', 'Bradykinin'] },
        { type: 'slide', n: 11, caption: 'AV anastomoses: open at rest, closed by sympathetic discharge (ischemia of the tissue), then reopened (restoration).', identify: ['Arteriole', 'Anastomosis', 'Capillaries', 'Venule'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Correction: sweat glands are sympathetic, not parasympathetic',
          text: 'Slide 9 says the hypothalamus activates "**parasympathetic** fibers to stimulate sweat glands." Eccrine sweat glands are innervated by **sympathetic postganglionic fibers that release acetylcholine** (sympathetic cholinergic) onto **M₃ receptors**. That is why **anticholinergics** (atropine, TCAs, antihistamines) cause dry, hot skin and heat intolerance ("hot as a hare, dry as a bone"), and why **botulinum toxin** treats hyperhidrosis. Skin has essentially no parasympathetic innervation.',
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'What AV anastomoses are mainly for',
          text: 'Their main job is **heat dissipation**: when sympathetic tone falls in heat, AV anastomoses open widely and route large volumes of warm blood through the venous plexus of the hands, feet and ears. In cold they close, but during prolonged cold they open intermittently (**cold-induced vasodilation**, the "hunting reaction"), which is the freeze-protection role the slide mentions (beyond).',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Skin circulation in disease (beyond lecture)',
          items: [
            '**Raynaud phenomenon**: exaggerated α-adrenergic vasospasm of digital arteries with cold or stress: white (ischemia) → blue (cyanosis) → red (reactive hyperemia). Secondary in **scleroderma (CREST)**, SLE. Treat with **dihydropyridine CCBs**.',
            '**Heat stroke**: core >40 °C with CNS dysfunction; anticholinergic drugs and exertion in heat impair sweating and skin vasodilation.',
            '**Shock**: sympathetic constriction makes skin **cold and clammy** (except distributive/neurogenic: warm).',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'muscle',
      title: 'Blood flow in skeletal muscle',
      nodes: [
        {
          type: 'list',
          items: [
            'At rest, muscle has **high sympathetic (α₁) tone**, low flow per gram (~4 mL/min/100 g) and only a fraction of capillaries open, but it is **15% of CO** because of its mass.',
            'Arterial tone in striated muscle depends on **circulating and local regulators**; the **most powerful local regulator is thought to be adenosine**.',
            'Staged response (slide): **(1) before exercise**, flow = 1; **(2) mild sympathetic** activity, flow ≈ 2, mediated by **β₂** (epinephrine); **(3) initiation of exercise** with moderate sympathetic discharge, flow ≈ 1.5, mediated by **α₁**; **(4) heavy exercise**, flow ≈ **20**, driven entirely by **local** factors (hypoxia, **adenosine**, lactic acid, pH).',
            'Flow depends on **arterial tone, arterial pressure and venous pressure**. In **static** contraction, the muscle compresses its own vessels; **rhythmic** contraction pumps blood forward (venous valves) and lowers venous pressure, increasing the arteriovenous gradient.',
          ],
        },
        { type: 'slide', n: 14, caption: 'Arterial tone in skeletal muscle: flow 1 before exercise, 2 with mild sympathetic (β₂) activity, 1.5 with moderate sympathetic (α₁) activity, 20 in heavy exercise (adenosine, lactic acid, pH).', identify: ['Before exercise', 'β₂-mediated dilation', 'α₁-mediated constriction', 'Heavy exercise: local metabolites'] },
        { type: 'slide', n: 15, caption: 'Static vs cyclic muscle contraction: sustained contraction compresses vessels; rhythmic contraction pumps venous blood toward the heart.', identify: ['Static muscle', 'Cyclic motion of muscle', 'Arteriole', 'Venule'] },
        {
          type: 'list',
          items: [
            'Legend: in 490 BC Pheidippides ran from Marathon to Athens (~25 miles) in full battle gear, announced "Rejoice! We conquer!" and **died**.',
            'Even today, most exercise-related **sudden deaths** occur **immediately after** intense exercise, not during it.',
            '**Why**: local metabolic vasodilators keep being generated until recovery. Once exercise stops, they are **no longer cleared by venous (muscle) pumping**, so **blood pools in the dilated muscle beds**. Venous return, and therefore **preload**, can fall toward zero → **cardiac output fails**.',
            'This is the basis of **"warming down"**: walking after intense exercise keeps the muscle pump working while metabolites are cleared.',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Two caveats on the Pheidippides story',
          text: 'The run-and-die story comes from writers centuries after the battle; Herodotus describes Pheidippides running to **Sparta** for help. Also, post-exercise collapse has a second contributor besides pooling: the **catecholamine surge** persists while vagal tone rebounds and K⁺ shifts, which favors **arrhythmias** in people with underlying heart disease (beyond). The pooling mechanism and the warm-down advice are still correct.',
        },
      ],
    },
    {
      id: 'coronary',
      title: 'Coronary blood flow',
      nodes: [
        {
          type: 'list',
          items: [
            'The coronary arteries originate at the **aortic root**, so the **driving pressure** for coronary flow comes from **aortic blood pressure**.',
            'During **systole**, contracting myocardium **compresses the intramyocardial coronary vessels** → coronary resistance ↑ → **coronary flow ↓**.',
            '**Left coronary** flow therefore falls sharply in systole and peaks in **early diastole**; **right coronary** flow, compressed by the low-pressure RV, follows aortic pressure more closely.',
          ],
        },
        { type: 'svg', title: 'Phasic left vs right coronary flow', svg: coronarySvg },
        { type: 'slide', n: 24, caption: 'Systolic contraction compresses coronary vessels within the myocardium, raising coronary resistance and reducing flow; flow resumes in diastole.', identify: ['Systole: compressed vessels', 'Diastole: open vessels'] },
        { type: 'slide', n: 25, caption: 'Aortic pressure, left coronary flow (falls in systole, peaks in early diastole) and right coronary flow over one cycle.', identify: ['Aortic pressure', 'Left coronary artery flow', 'Right coronary artery flow', 'LAD', 'Right coronary artery'] },
        { type: 'slide', n: 26, caption: 'Higher heart rates shorten diastole much more than systole.', identify: ['Systole duration', 'Diastole duration', 'Heart rate'] },
        {
          type: 'table',
          head: ['Factor', 'Effect on coronary perfusion'],
          rows: [
            ['**Adenosine** (from ATP breakdown when O₂ supply < demand)', '**Direct metabolic vasodilation**: the main regulator'],
            ['**Sympathetic discharge**', '**Indirect**: ↑ HR, contractility → ↑ metabolism → ↑ adenosine → dilation'],
            ['**↑ Peripheral resistance (↑ aortic pressure)**', '**Enhances** perfusion (higher driving pressure)'],
            ['**α₁ adrenergic receptors**', '**Present but not involved** in regulation (overridden by metabolites)'],
            ['**↑ Heart rate**', 'Shortens diastole → **less** LV perfusion time'],
          ],
        },
        {
          type: 'list',
          items: [
            '**β₁-receptor antagonists** slow the heart rate, **increase the duration of diastole** and thus **increase cardiac perfusion**; they also increase **preload filling time**. "**Slower is better.**"',
            '**Stenosis**: little relief from vasodilators (downstream arterioles are already maximally dilated) → **angioplasty or bypass**.',
            '**Coronary vasospasm**: produces weakness and **angina**; thought to contribute to **sudden cardiac death**. Treated with **nitro vasodilators (nitroglycerin)**.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Coronary high-yield (beyond lecture)',
          items: [
            '**Prinzmetal (variant) angina**: vasospasm at rest, often early morning, **transient ST elevation**; triggers cocaine, triptans, smoking. Treat with **CCBs and nitrates**; avoid non-selective β-blockers (unopposed α).',
            '**Coronary steal**: potent arteriolar dilators (dipyridamole, adenosine) dilate normal beds and divert flow away from ischemic beds whose vessels are already maximally dilated. This is the basis of pharmacologic **stress testing**.',
            '**Coronary dominance**: the artery supplying the **posterior descending artery** (RCA in ~85%) is "dominant"; the **SA node** is supplied by the RCA in ~60%, the **AV node** by the RCA in ~85%.',
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'OMM: the heart’s viscerosomatic levels (beyond lecture)',
          text: 'Cardiac sympathetic afferents enter at **T1–T5** (mostly **left** side), so myocardial ischemia can produce **upper thoracic paraspinal tissue changes** and referred pain to the left arm/jaw. **Chapman point** for the heart (myocardium): **2nd intercostal space near the sternum** anteriorly; posteriorly between T2–T3 transverse processes. Rib raising at T1–T5 is used to reduce excessive sympathetic tone; avoid vigorous techniques in acute MI.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'cerebral',
      title: 'Cerebral blood flow',
      nodes: [
        {
          type: 'list',
          items: [
            '**Circle of Willis** connects the carotid and vertebral (basilar) systems and **allows bidirectional flow if needed** (collateral route when one artery is occluded).',
            '**Blood–brain barrier** limits fluid and solute flux into and out of the cranium (continuous capillaries with tight junctions).',
            '**Regulation**: very **efficient local regulation**; highly **CO₂ (pH)-sensitive**; **autoregulation from ~60 to 160 mmHg**; the autoregulatory range is **shifted by chronic hypertension**.',
            'In chronic hypertension the "set range" moves up; a **sudden rapid reduction to "normal" BP** may fall below the new autoregulatory range → **↓ cerebral blood flow → stroke**.',
            '**Local** increases in cerebral flow track **specific tasks** (moving a hand, talking, reading): functional hyperemia (neurovascular coupling), the basis of **functional MRI and PET** (beyond).',
          ],
        },
        { type: 'slide', n: 34, caption: 'Cerebral circulation: the circle of Willis connects carotid and vertebral arteries (MR angiogram); the blood–brain barrier limits flux.', identify: ['Circle of Willis', 'Internal carotid arteries', 'Basilar artery'] },
        { type: 'slide', n: 36, caption: 'Prolonged hypertension shifts the "set point" of cerebral autoregulation to higher pressures.', identify: ['Normal autoregulation curve', 'Hypertension: right-shifted curve'] },
        { type: 'slide', n: 38, caption: 'Regional cerebral blood flow increases in different areas with different tasks (hand movement, talking, reading, reasoning).', identify: ['Task-specific regional flow increases'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'CO₂ is the dominant chemical regulator, not O₂',
          text: 'The slide lists "high sensitivity to O₂" before CO₂. Cerebral blood flow is **most sensitive to PaCO₂**: flow changes ~**2–4% per mmHg** PaCO₂ between ~20 and 80 mmHg (CO₂ crosses the BBB and lowers perivascular pH). **O₂** has little effect until **PaO₂ falls below ~50–60 mmHg**, after which flow rises steeply. Clinical use: **hyperventilation** (↓ PaCO₂ → cerebral vasoconstriction) temporarily **lowers intracranial pressure**; hypercapnia raises ICP (beyond).',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Cerebral perfusion pressure and the Cushing reflex (beyond lecture)',
          text: '**CPP = MAP − ICP**. As ICP rises (mass, bleed, edema), CPP falls → brainstem ischemia triggers a massive sympathetic discharge (**hypertension**), the baroreflex then slows the heart (**bradycardia**), and brainstem compression disturbs breathing (**irregular respirations**): the **Cushing triad** signals impending herniation.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'renal',
      title: 'Renal blood flow (introduction)',
      nodes: [
        {
          type: 'list',
          items: [
            'Kidneys receive **~22% of CO** with the **highest flow per gram** of any major organ (360 mL/min/100 g): perfusion serves **filtration**, not kidney metabolism.',
            '**Afferent and efferent arterioles adjust their resistances in a concerted manner** to maintain glomerular hydrostatic pressure and glomerular perfusion (protecting the "delicate little glomerulus").',
            'Renal blood flow **autoregulates** (myogenic response + tubuloglomerular feedback). More in the renal block.',
          ],
        },
        { type: 'slide', n: 41, caption: 'Afferent and efferent arterioles regulate glomerular hydrostatic pressure; renal flow autoregulates.', identify: ['Afferent arteriole', 'Efferent arteriole', 'Glomerulus', 'Renal tubule'] },
        {
          type: 'table',
          beyondLecture: true,
          head: ['Change', 'RPF', 'GFR', 'Example'],
          rows: [
            ['**Afferent constriction**', '↓', '↓', 'NSAIDs (block PG-mediated dilation), sympathetic, high-dose α₁'],
            ['**Afferent dilation**', '↑', '↑', 'PGE₂/PGI₂, ANP'],
            ['**Efferent constriction**', '↓', '↑ (modest)', '**Angiotensin II**'],
            ['**Efferent dilation**', '↑', '↓', '**ACE inhibitors / ARBs**'],
          ],
        },
      ],
    },
    {
      id: 'penis',
      title: 'Blood flow in the penis',
      nodes: [
        {
          type: 'list',
          items: [
            'Cavernosal pressure is set by the balance of **inflow (afferent arterioles)** and **outflow (efferent/venous)** resistance; normally the two are matched and the organ is flaccid.',
            'With **parasympathetic** activation, the **afferent arterioles are preferentially dilated**, so vascular pressure rises in the **corpus cavernosum** → **erection**.',
            'This preferential dilation is mediated by **nitric oxide**, which promotes **cGMP** formation; the state resolves when cGMP is degraded by **cGMP phosphodiesterase type 5 (PDE5)**.',
            '**PDE5 inhibitors** (sildenafil/Viagra®) slow cGMP degradation and **prolong cGMP**, treating **erectile dysfunction**.',
          ],
        },
        { type: 'slide', n: 44, caption: 'NO from the endothelium (and nerves) activates soluble guanylyl cyclase → cGMP → ↓ Ca²⁺ → smooth muscle relaxation.', identify: ['Endothelium: NO synthase', 'Soluble guanylyl cyclase', 'cGMP', 'Vascular smooth muscle relaxation'] },
        { type: 'slide', n: 45, caption: 'Flaccid: inflow matched by outflow. Erection: NO-mediated arterial dilation raises inflow and fills the cavernosa.', identify: ['Afferent arterioles', 'Cavernosum', 'Efferent (venous) outflow'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Veno-occlusion completes the erection (beyond lecture)',
          text: 'Parasympathetic **pelvic splanchnic nerves (S2–S4)** release NO (nitrergic nerves, nNOS) and ACh (→ endothelial eNOS). Relaxation of the **helicine arteries** raises inflow, and relaxation of the **trabecular smooth muscle** lets the cavernous sinusoids expand against the tunica albuginea, **compressing the subtunical venules**: outflow falls as inflow rises. **Emission** is sympathetic (T11–L2) and **ejaculation** somatic (pudendal): "**Point** (parasympathetic) and **Shoot** (sympathetic), Score (somatic)." Endothelial dysfunction (diabetes, atherosclerosis) commonly causes ED, which is an early marker of vascular disease.',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'PDE5 inhibitor safety (beyond lecture)',
          items: [
            '**Never with nitrates** (or riociguat): additive cGMP → severe hypotension.',
            'Caution with **α-blockers** (orthostatic hypotension).',
            'Adverse effects: headache, flushing, dyspepsia, **blue-tinged vision** (PDE6 cross-reactivity with sildenafil), **priapism**; tadalafil also treats BPH and pulmonary hypertension.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which organ has the highest blood flow per 100 g of tissue at rest?',
      choices: [
        { text: 'Brain', why: '~50 mL/min/100 g.' },
        { text: 'Heart', why: '~70 mL/min/100 g.' },
        { text: 'Kidney', why: 'Correct. ~360 mL/min/100 g, serving filtration.' },
        { text: 'Liver', why: '~95 mL/min/100 g.' },
        { text: 'Skeletal muscle', why: '~4 mL/min/100 g at rest.' },
      ],
      answer: 2,
      explanation: 'The kidneys receive ~22% of CO despite being <0.5% of body weight.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'In a cold environment, skin blood flow decreases mainly because:',
      choices: [
        { text: 'Local metabolites constrict skin arterioles', why: 'Cold skin produces few metabolites; the response is neural.' },
        { text: 'The hypothalamus increases sympathetic α₁ vasoconstrictor tone', why: 'Correct. Heat is retained in the core.' },
        { text: 'Parasympathetic fibers constrict skin vessels', why: 'Skin vessels have no meaningful parasympathetic innervation.' },
        { text: 'Bradykinin release falls', why: 'Bradykinin relates to sweating in heat.' },
        { text: 'Adenosine accumulates', why: 'A vasodilator.' },
      ],
      answer: 1,
      explanation: 'Heat: sympathetic tone is withdrawn and sweat-associated active vasodilation is added.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Eccrine sweat glands are stimulated by:',
      choices: [
        { text: 'Parasympathetic fibers releasing acetylcholine', why: 'The slide says this, but sweat glands are sympathetic.' },
        { text: 'Sympathetic fibers releasing norepinephrine on α₁ receptors', why: 'Eccrine glands are cholinergic.' },
        { text: 'Sympathetic postganglionic fibers releasing acetylcholine on muscarinic receptors', why: 'Correct. Sympathetic cholinergic innervation.' },
        { text: 'Circulating epinephrine on β₂ receptors only', why: 'Not the primary mechanism.' },
        { text: 'Somatic motor neurons', why: 'No.' },
      ],
      answer: 2,
      explanation: 'Anticholinergics cause dry, hot skin; botulinum toxin treats hyperhidrosis.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'f4',
      stem: 'In heavy exercise, skeletal muscle blood flow can increase about 20-fold. This is driven mainly by:',
      choices: [
        { text: 'β₂-adrenergic vasodilation', why: 'Contributes at mild sympathetic levels only.' },
        { text: 'Local metabolites such as adenosine, lactic acid and H⁺', why: 'Correct. Local control overrides sympathetic α₁ constriction.' },
        { text: 'Parasympathetic vasodilation', why: 'Not present in muscle beds.' },
        { text: 'Myogenic constriction', why: 'Would reduce flow.' },
        { text: 'Increased blood viscosity', why: 'Would reduce flow.' },
      ],
      answer: 1,
      explanation: 'Adenosine is thought to be the most powerful local regulator.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Collapse immediately after intense exercise is explained in the lecture by:',
      choices: [
        { text: 'Excess afterload when exercise stops', why: 'Not the mechanism.' },
        { text: 'Continued metabolic vasodilation with loss of the muscle pump, causing pooling and very low preload', why: 'Correct. Hence warming down by walking.' },
        { text: 'Sudden hypertension', why: 'Pressure falls.' },
        { text: 'Increased venous return', why: 'Venous return falls.' },
        { text: 'Vasopressin release', why: 'Not described.' },
      ],
      answer: 1,
      explanation: 'Metabolites are not cleared without venous pumping; blood pools in dilated muscle.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Left coronary artery blood flow is greatest during:',
      choices: [
        { text: 'Isovolumetric contraction', why: 'Flow falls sharply (compression).' },
        { text: 'Rapid ejection', why: 'Myocardial compression limits flow.' },
        { text: 'Early diastole', why: 'Correct. Compression ends while aortic pressure is still high.' },
        { text: 'Atrial systole only', why: 'Not the peak.' },
        { text: 'It is constant throughout the cycle', why: 'It is phasic.' },
      ],
      answer: 2,
      explanation: 'Most left coronary flow occurs in diastole.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'The principal local regulator of coronary blood flow is:',
      choices: [
        { text: 'α₁ adrenergic receptors', why: 'Present but not involved in regulation.' },
        { text: 'Adenosine', why: 'Correct. Direct metabolic regulation.' },
        { text: 'Angiotensin II', why: 'A systemic constrictor.' },
        { text: 'Vasopressin', why: 'Systemic.' },
        { text: 'Endothelin', why: 'Not the main physiological regulator.' },
      ],
      answer: 1,
      explanation: 'Sympathetic discharge acts indirectly (more work → more adenosine).',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'β₁-blockers improve myocardial perfusion mainly by:',
      choices: [
        { text: 'Directly dilating coronary arteries', why: 'Not their mechanism.' },
        { text: 'Slowing heart rate, which lengthens diastole', why: 'Correct. "Slower is better."' },
        { text: 'Raising heart rate', why: 'They lower it.' },
        { text: 'Increasing contractility', why: 'They decrease it (which also lowers O₂ demand).' },
        { text: 'Increasing afterload', why: 'Not the mechanism.' },
      ],
      answer: 1,
      explanation: 'Diastole shortens much more than systole as heart rate rises.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Cerebral blood flow is most sensitive to changes in:',
      choices: [
        { text: 'Arterial PO₂ within the normal range', why: 'O₂ matters only when PaO₂ falls below ~50–60 mmHg.' },
        { text: 'Arterial PCO₂', why: 'Correct. Hypercapnia dilates and hypocapnia constricts cerebral arterioles.' },
        { text: 'Sympathetic tone', why: 'Minor effect on cerebral flow.' },
        { text: 'Plasma Na⁺', why: 'Not a direct flow regulator.' },
        { text: 'Hematocrit', why: 'Minor.' },
      ],
      answer: 1,
      explanation: 'Hyperventilation temporarily lowers ICP by constricting cerebral vessels.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Cerebral blood flow is autoregulated over roughly which range of MAP (per the lecture)?',
      choices: [
        { text: '20–60 mmHg', why: 'Too low.' },
        { text: '60–160 mmHg', why: 'Correct. Shifted upward in chronic hypertension.' },
        { text: '100–250 mmHg', why: 'Too high for normal.' },
        { text: '0–100 mmHg', why: 'No.' },
        { text: 'No autoregulation exists', why: 'It is efficient.' },
      ],
      answer: 1,
      explanation: 'Outside this range, flow follows pressure.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'The circle of Willis is functionally important because it:',
      choices: [
        { text: 'Forms the blood–brain barrier', why: 'The BBB is formed by capillary endothelium.' },
        { text: 'Connects carotid and vertebral systems, allowing bidirectional collateral flow', why: 'Correct.' },
        { text: 'Drains cerebral venous blood', why: 'It is arterial.' },
        { text: 'Produces CSF', why: 'Choroid plexus.' },
        { text: 'Is the site of autoregulation', why: 'Autoregulation occurs in arterioles.' },
      ],
      answer: 1,
      explanation: 'Collateral capacity varies; many people have an incomplete circle.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Penile erection results from:',
      choices: [
        { text: 'Sympathetic α₁ constriction of the afferent arterioles', why: 'Sympathetic tone maintains flaccidity.' },
        { text: 'Parasympathetic NO release → cGMP → preferential afferent (arterial) dilation that raises cavernosal pressure', why: 'Correct.' },
        { text: 'PDE5 activation', why: 'PDE5 degrades cGMP and ends erection.' },
        { text: 'Reduced NO', why: 'NO is required.' },
        { text: 'Increased venous outflow', why: 'Outflow is reduced (veno-occlusion).' },
      ],
      answer: 1,
      explanation: 'PDE5 inhibitors prolong cGMP.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 58-year-old man with stable angina has a resting HR of 96. After starting metoprolol his HR is 62 and his angina episodes decrease. Which coronary mechanism contributes most to the benefit, beyond reduced O₂ demand?',
      choices: [
        { text: 'Direct coronary vasodilation by metoprolol', why: 'Metoprolol has no direct coronary dilating effect.' },
        { text: 'Longer diastole, increasing the time available for left coronary perfusion', why: 'Correct. LV perfusion occurs mainly in diastole.' },
        { text: 'Increased systolic compression of coronary vessels', why: 'Would reduce flow.' },
        { text: 'Increased α₁ coronary tone', why: 'α₁ receptors are not involved in regulation.' },
        { text: 'Higher heart rate increasing coronary flow', why: 'HR fell.' },
      ],
      answer: 1,
      explanation: 'β-blockers improve supply (diastolic time) and lower demand (HR, contractility).',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 38-year-old woman who smokes has recurrent chest pain at rest around 5 AM, with transient ST elevation that resolves with sublingual nitroglycerin. Coronary angiography shows no fixed stenosis. What is the mechanism and best long-term therapy?',
      choices: [
        { text: 'Fixed atherosclerotic stenosis; angioplasty', why: 'No stenosis on angiography.' },
        { text: 'Coronary vasospasm (Prinzmetal angina); calcium channel blockers and nitrates', why: 'Correct.' },
        { text: 'Aortic stenosis; valve replacement', why: 'Not described.' },
        { text: 'Coronary steal; avoid adenosine', why: 'Not the presentation.' },
        { text: 'Pericarditis; NSAIDs', why: 'Pain relieved by nitrates with transient ST elevation suggests spasm.' },
      ],
      answer: 1,
      explanation: 'Vasospasm responds to vasodilators, unlike fixed stenosis.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 24-year-old marathoner crosses the finish line, stops abruptly and stands still, then collapses with BP 70/40 and HR 140. He recovers when laid flat with his legs raised. Which mechanism caused the collapse?',
      choices: [
        { text: 'Pulmonary embolism', why: 'Rapid recovery with leg elevation fits a volume-distribution problem.' },
        { text: 'Persistent metabolic vasodilation in leg muscles with loss of the muscle pump, so blood pooled and preload collapsed', why: 'Correct. Walking to warm down prevents it.' },
        { text: 'Hypertensive crisis', why: 'He is hypotensive.' },
        { text: 'Excess vasopressin', why: 'Would raise BP.' },
        { text: 'Sympathetic overactivity constricting leg arterioles', why: 'Would raise TPR.' },
      ],
      answer: 1,
      explanation: 'Exercise-associated postural hypotension; leg elevation restores venous return.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 67-year-old man with untreated hypertension presents with BP 220/124 and no neurologic deficits. In the ED his pressure is lowered to 118/70 within 20 minutes; he then develops aphasia and right-sided weakness. Which concept explains this?',
      choices: [
        { text: 'Cerebral autoregulation had shifted to higher pressures; rapid lowering dropped flow below the new range', why: 'Correct. Lower BP by no more than ~25% in the first hour.' },
        { text: 'Hyperperfusion injury from persistent hypertension', why: 'His pressure was already lowered when symptoms began.' },
        { text: 'Loss of the circle of Willis', why: 'Not the mechanism.' },
        { text: 'Hypercapnia-induced vasodilation', why: 'Not given.' },
        { text: 'Coronary steal', why: 'Wrong organ.' },
      ],
      answer: 0,
      explanation: 'The autoregulatory range may be shifted by chronic hypertension.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 35-year-old man with a traumatic brain injury has ICP 32 mmHg. While preparing for surgery, the team briefly hyperventilates him to a PaCO₂ of 30 mmHg, and his ICP falls. What is the mechanism?',
      choices: [
        { text: 'Hypocapnia raises perivascular pH, constricting cerebral arterioles and reducing cerebral blood volume', why: 'Correct. Cerebral vessels are highly CO₂-sensitive.' },
        { text: 'Increased PaO₂ constricts vessels', why: 'O₂ has little effect in the normal range.' },
        { text: 'Increased CSF production', why: 'Would raise ICP.' },
        { text: 'Sympathetic cerebral vasoconstriction', why: 'Minor role in cerebral flow.' },
        { text: 'Hypocapnia causes cerebral vasodilation', why: 'It constricts.' },
      ],
      answer: 0,
      explanation: 'A temporary measure: prolonged hyperventilation risks cerebral ischemia.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 74-year-old man takes amitriptyline and diphenhydramine. On a hot day he is found confused with temperature 40.6 °C and hot, dry, flushed skin. Why can’t he dissipate heat?',
      choices: [
        { text: 'Anticholinergic blockade of the sympathetic cholinergic (muscarinic) innervation of sweat glands', why: 'Correct. Sweating fails, and sweat-linked active vasodilation is reduced.' },
        { text: 'Excess parasympathetic activity', why: 'Anticholinergics block, not enhance.' },
        { text: 'α₁ blockade causing skin vasoconstriction', why: 'α₁ blockade would dilate.' },
        { text: 'Increased sympathetic vasoconstriction from heat', why: 'Heat withdraws sympathetic tone.' },
        { text: 'Hypothyroidism', why: 'Not suggested.' },
      ],
      answer: 0,
      explanation: 'Sweat glands are sympathetic cholinergic, which is why anticholinergics cause anhidrosis.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 60-year-old man with chronic stable angina takes isosorbide mononitrate and asks his PCP for tadalafil for erectile dysfunction. Why is this combination dangerous?',
      choices: [
        { text: 'Both raise cGMP (nitrates via NO, tadalafil by blocking PDE5), causing profound vasodilation and hypotension', why: 'Correct.' },
        { text: 'Tadalafil blocks NO synthase', why: 'It inhibits PDE5.' },
        { text: 'Nitrates activate PDE5', why: 'No.' },
        { text: 'Tadalafil causes coronary vasospasm', why: 'Not its effect.' },
        { text: 'There is no interaction', why: 'Contraindicated combination.' },
      ],
      answer: 0,
      explanation: 'NO → cGMP is degraded by PDE5; blocking breakdown plus adding NO is additive.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A 56-year-old man with exertional chest pressure is evaluated with osteopathic structural exam. Which finding would be most consistent with a cardiac viscerosomatic reflex?',
      choices: [
        { text: 'Tissue texture changes in the left upper thoracic paraspinals (T1–T5)', why: 'Correct. Cardiac sympathetic afferents enter T1–T5, mostly on the left.' },
        { text: 'Tissue texture changes at L1–L2 on the right', why: 'Lower GI/renal/reproductive levels.' },
        { text: 'Occipitoatlantal (OA) dysfunction only', why: 'The vagus reflex can involve OA/C2, but the classic cardiac sympathetic level is T1–T5.' },
        { text: 'Sacral dysfunction at S2–S4', why: 'Pelvic parasympathetic.' },
        { text: 'Changes at T10–L1', why: 'Kidney and ureter.' },
      ],
      answer: 0,
      explanation: 'Know viscerosomatic levels: heart T1–T5 (left), lungs T2–T7, upper GI T5–T9, kidneys T10–L1.',
      omm: true,
      beyondLecture: true,
    },
  ],
};
