// Source: FMM2/Physiology_export (1).zip › Microcirculation & Lymphatics 2026.pptx — Robert A. Johnson, PhD FAHA (50 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const starlingSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Starling forces along a capillary using the lecture's values. Fluid movement equals k times the quantity capillary hydrostatic pressure plus interstitial oncotic pressure minus plasma oncotic pressure plus interstitial hydrostatic pressure. Capillary pressure falls from 37 mmHg at the arteriolar end to 17 mmHg at the venular end, while plasma oncotic pressure stays about 25 mmHg, interstitial hydrostatic pressure 1 and interstitial oncotic pressure 0. Net pressure is plus 11 (filtration) at the arteriolar end and minus 9 (reabsorption) at the venular end; the lines cross where capillary pressure equals 26. Filtration slightly exceeds reabsorption, and the excess fluid enters blind-ended lymphatic capillaries.">
<style>
.sl-t{fill:var(--ink);font-size:13px;font-weight:700}
.sl-n{fill:var(--ink);font-size:12px;font-weight:700}
.sl-s{fill:var(--muted);font-size:10.5px}
.sl-ax{stroke:var(--line);stroke-width:1}
</style>
<defs>
<marker id="sl-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--c1)"/></marker>
<marker id="sl-ab" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--c2)"/></marker>
<marker id="sl-ag" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--c3)"/></marker>
</defs>
<text class="sl-t" x="340" y="18" text-anchor="middle">Net flux = k [(Pc + πIF) − (πP + PIF)]</text>
<path d="M330,42 L430,42 L430,86 Q380,98 330,86 Z" fill="var(--fill3)" stroke="var(--c3)"/>
<text class="sl-n" x="380" y="60" text-anchor="middle">lymphatic</text>
<text class="sl-s" x="380" y="74" text-anchor="middle">capillary (blind end)</text>
<line x1="430" y1="64" x2="470" y2="64" stroke="var(--c3)" stroke-width="3" marker-end="url(#sl-ag)"/>
<text class="sl-s" x="476" y="60">to thoracic duct</text>
<text class="sl-s" x="476" y="72">→ venous system</text>
<rect x="120" y="116" width="440" height="40" rx="18" fill="var(--fill1)" stroke="var(--c1)"/>
<text class="sl-n" x="62" y="124" text-anchor="middle">arteriole</text>
<text class="sl-n" x="620" y="124" text-anchor="middle">venule</text>
<line x1="80" y1="136" x2="116" y2="136" stroke="var(--c1)" stroke-width="3" marker-end="url(#sl-ar)"/>
<line x1="564" y1="136" x2="600" y2="136" stroke="var(--c2)" stroke-width="3" marker-end="url(#sl-ab)"/>
<g stroke="var(--c1)" stroke-width="2.5"><line x1="160" y1="116" x2="160" y2="94" marker-end="url(#sl-ar)"/><line x1="200" y1="116" x2="200" y2="94" marker-end="url(#sl-ar)"/><line x1="240" y1="116" x2="240" y2="98" marker-end="url(#sl-ar)"/></g>
<g stroke="var(--c2)" stroke-width="2.5"><line x1="460" y1="94" x2="460" y2="112" marker-end="url(#sl-ab)"/><line x1="500" y1="94" x2="500" y2="112" marker-end="url(#sl-ab)"/></g>
<text class="sl-s" x="200" y="148" text-anchor="middle">Pc 37 · πP 25 → net +11 out</text>
<text class="sl-s" x="480" y="148" text-anchor="middle">Pc 17 · πP 25 → net −9 in</text>
<text class="sl-s" x="340" y="176" text-anchor="middle">Interstitium: PIF ≈ 1 mmHg, πIF ≈ 0 mmHg (lecture values)</text>
<line class="sl-ax" x1="120" y1="196" x2="120" y2="290"/>
<line class="sl-ax" x1="120" y1="290" x2="560" y2="290"/>
<text class="sl-s" x="114" y="211" text-anchor="end">37</text>
<text class="sl-s" x="114" y="241" text-anchor="end">26</text>
<text class="sl-s" x="114" y="264" text-anchor="end">17</text>
<path d="M120,208 L560,261 L560,237 L362,237 Z" fill="var(--fill1)" opacity="0.7"/>
<path d="M362,237 L560,261 L560,237 Z" fill="var(--fill2)"/>
<path d="M120,208 L362,237 L120,237 Z" fill="var(--fill1)"/>
<line x1="120" y1="208" x2="560" y2="261" stroke="var(--c1)" stroke-width="3"/>
<line x1="120" y1="237" x2="560" y2="237" stroke="var(--c2)" stroke-width="3" stroke-dasharray="6 4"/>
<text class="sl-s" x="200" y="230" text-anchor="middle">filtration</text>
<text class="sl-s" x="515" y="249" text-anchor="middle">reabsorption</text>
<text class="sl-s" x="340" y="306" text-anchor="middle">solid: Pc falls 37 → 17 along the capillary · dashed: opposing πP + PIF ≈ 26</text>
<text class="sl-s" x="340" y="322" text-anchor="middle">Filtration area &gt; reabsorption area: the small daily excess (~2–4 L, beyond) returns via lymph</text>
</svg>`;

export default {
  summary: [
    'The **microcirculation** runs from **arterioles to venules**. **Arterioles** (high wall-to-lumen ratio, concentric smooth muscle, ~**70% of TPR**, the largest pressure drop) have two jobs: **systemic** (set TPR and therefore MAP = CO × TPR) and **local** (set flow and **capillary pressure** in their own bed). A resistance always lowers the pressure **downstream** of it.',
    'Vascular smooth muscle is **tonic** (always partly contracted = **vascular tone**). Force depends on **MLCK vs MLCP** activity: MLCK (Ca²⁺–calmodulin) phosphorylates myosin → contraction; MLCP dephosphorylates → relaxation. Tone changes by **electromechanical coupling** (graded membrane potential, no action potentials) or **pharmacomechanical coupling** (ligand/IP₃-gated Ca²⁺ or MLCP changes without a voltage change).',
    'Control of arteriolar tone: **neural** (sympathetic **NE → α₁** constriction; little parasympathetic), **hormonal** (epinephrine **α₁ constricts / β₂ dilates**, angiotensin II and vasopressin constrict, ANP dilates) and **local** (myogenic response and endothelin constrict; **↓O₂, ↑CO₂, H⁺, K⁺, adenosine, osmolarity, NO, prostaglandins, bradykinin** dilate). **Precapillary sphincters** respond mainly to local metabolites and decide which capillaries are perfused.',
    '**Capillaries**: one endothelial layer + basement membrane, **no smooth muscle**, greatest total area and slowest velocity. RBCs (7–8 µm) pass single file and deform. Three types: **continuous** (most tissues; tight junctions, BBB tightest), **fenestrated** (endocrine glands, intestine, kidney), **sinusoidal/discontinuous** (liver, spleen, bone marrow).',
    '**Starling**: flux = **k[(Pc + πIF) − (πP + PIF)]**; normally **Pc vs πP** dominates. Pc falls along the capillary (filtration at the arterial end, reabsorption at the venous end). Filtration slightly exceeds reabsorption; **lymphatics** return the excess via the **thoracic duct**. **Edema** = ↑ Pc (venous thrombosis, heart failure), ↓ πP (nephrotic syndrome, liver failure), ↑ permeability k (inflammation, burns) or **lymphatic obstruction** (surgery, tumor, filariasis).',
  ],
  sections: [
    {
      id: 'arterioles',
      title: 'Arterioles: the resistance vessels',
      nodes: [
        {
          type: 'list',
          items: [
            'As arteries get smaller, **lumen diameter falls relative to wall thickness**, **elastic fibers decrease** and **smooth muscle increases**. Arterioles and precapillary sphincters have a **large wall-to-lumen ratio**, ideal for changing resistance by changing diameter.',
            'Arterioles are the **primary site (~70%) of TPR** and therefore major determinants of blood pressure; **the greatest pressure drop** in the systemic circulation occurs across them. MAP is directly related to TPR (MAP = CO × TPR).',
            'By Poiseuille (**R ∝ 1/r⁴**), changing arteriolar diameter is the **most efficient and quickest** way to adjust resistance: radius × 2 → R ÷ 16.',
            '**Dilation** = smooth muscle relaxation → diameter ↑ → resistance ↓. **Constriction** = contraction → diameter ↓ → resistance ↑.',
          ],
        },
        { type: 'slide', n: 4, caption: 'Wall structure along the arterial tree: smaller vessels have thicker walls relative to the lumen, less elastic tissue and relatively more smooth muscle.', identify: ['Large elastic artery', 'Muscular artery', 'Arteriole', 'Wall-to-lumen ratio'] },
        {
          type: 'table',
          head: ['Arteriolar function', 'Scale', 'Effect of ↑ resistance'],
          rows: [
            ['**Systemic**: regulate **MAP** via TPR', 'Widespread change in many beds', 'TPR ↑ → **MAP ↑**'],
            ['**Local**: regulate **flow and capillary pressure** in the downstream bed', 'One organ or region', 'Flow to that bed ↓, **capillary pressure ↓**; MAP barely changes'],
          ],
        },
        { type: 'slide', n: 9, caption: 'Two arteriolar functions: systemic (MAP via TPR) and local (flow and capillary pressure in the microcirculation).', identify: ['Systemic: MAP = CO × TPR', 'Local: flow and capillary pressure'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'A resistance always controls the pressure downstream',
          text: 'Pressure falls across any resistance (ΔP = flow × R). **Constricting** an arteriole makes the drop across it bigger, so **downstream (capillary) pressure falls**, and if many arterioles constrict, **upstream (arterial) pressure rises** because TPR rose. If only one bed constricts, TPR barely changes, MAP stays the same, but that bed’s **capillary pressure still falls**. Dilation does the opposite: it raises capillary pressure and flow in that bed.',
        },
        { type: 'slide', n: 17, caption: 'Arteriolar vasoconstriction lowers, and vasodilation raises, capillary pressure in the bed downstream, even when MAP does not change.', identify: ['Vasodilation: ↑ capillary pressure', 'Vasoconstriction: ↓ capillary pressure', 'Initial state'] },
      ],
    },
    {
      id: 'smooth-muscle',
      title: 'Vascular smooth muscle and its control',
      nodes: [
        {
          type: 'list',
          items: [
            'Arterioles contain **tonic smooth muscle** arranged in **concentric circles**, **partially contracted at all times (vascular tone)**. Tone can be increased (vasoconstriction) or decreased (vasodilation) from that baseline.',
            'Other smooth muscle types (beyond vessels): **gates** (sphincters, normally contracted), **mixers/propulsors** (GI peristalsis), **fill-then-empty** (bladder).',
          ],
        },
        {
          type: 'table',
          head: ['Coupling', 'Membrane potential', 'How force changes'],
          rows: [
            ['**Electromechanical** (tonic smooth muscle)', '**Graded** changes, no action potentials; force changes **in parallel** with potential', 'Depolarization opens voltage-gated **L-type Ca²⁺** channels → more Ca²⁺ → more force. Inputs: neural, hormonal, paracrine, metabolites, **stretch**'],
            ['**Pharmacomechanical**', '**Does NOT change**', 'Ligand-gated Ca²⁺ channels, **IP₃-gated SR Ca²⁺ release** (Gq), or changes in **MLCP** activity'],
          ],
        },
        { type: 'slide', n: 13, caption: 'Pharmacomechanical coupling: contractile force changes without any change in membrane potential.', identify: ['Membrane potential (unchanged)', 'Contractile force (changes)'] },
        {
          type: 'table',
          head: ['Enzyme', 'Action', 'Activation →', 'Inhibition →'],
          rows: [
            ['**MLCK** (myosin light chain kinase; activated by Ca²⁺–calmodulin)', '**Phosphorylates** myosin light chains', '**Contraction**', 'Relaxation'],
            ['**MLCP** (myosin light chain phosphatase)', '**Dephosphorylates** myosin light chains', '**Relaxation**', 'Contraction'],
          ],
        },
        { type: 'slide', n: 14, caption: 'Smooth muscle force is set by the balance of MLCK (contraction) and MLCP (relaxation); NO acts through cGMP to promote relaxation.', identify: ['MLCK', 'MLCP', 'Ca²⁺–calmodulin', 'NO → cGMP'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'How the main vasoactive drugs hit MLCK and MLCP (beyond lecture)',
          items: [
            '**α₁ agonists, Ang II, vasopressin (V₁), endothelin** → Gq → IP₃ ↑ Ca²⁺ (→ MLCK) **and** RhoA/Rho-kinase **inhibits MLCP** (Ca²⁺ sensitization) → contraction.',
            '**NO** (nitrates, nitroprusside, endothelium) → soluble guanylyl cyclase → **cGMP → PKG** → **activates MLCP**, lowers Ca²⁺ → relaxation. **Sildenafil** blocks PDE5 to keep cGMP high.',
            '**β₂ agonists, prostacyclin, adenosine (A₂)** → Gs → cAMP → PKA → **inhibits MLCK** → relaxation (in smooth muscle cAMP relaxes, unlike in the heart).',
            '**Dihydropyridine CCBs** (amlodipine, nifedipine) block L-type channels → less Ca²⁺ → less MLCK → arteriolar dilation.',
          ],
          beyondLecture: true,
        },
        {
          type: 'table',
          head: ['Control', 'Vasoconstrictors', 'Vasodilators'],
          rows: [
            ['**Neural**', 'Sympathetic nerves releasing **norepinephrine → α₁**', 'Nitrergic neurons releasing **NO** (e.g., erectile tissue); the sympathetic system is the main innervation, with little parasympathetic'],
            ['**Hormonal**', '**Epinephrine (α₁)**, **angiotensin II**, **vasopressin**', '**Epinephrine (β₂)** from the adrenal medulla, **atrial natriuretic peptide**'],
            ['**Local**', '**Myogenic response** (stretch from ↑ internal pressure), **endothelin-1**', '**↓ O₂, ↑ K⁺, ↑ CO₂, ↑ H⁺, ↑ osmolarity, adenosine, eicosanoids (PGI₂), bradykinin, injury substances (histamine), NO**'],
          ],
        },
        { type: 'slide', n: 15, caption: 'Neural, hormonal and local controls converge on arteriolar smooth muscle to set radius and resistance.', identify: ['Neural controls', 'Hormonal controls', 'Local controls'] },
        { type: 'slide', n: 16, caption: 'Vascular smooth muscle is mostly sympathetically innervated: α₁ (norepinephrine) constricts; β₂ (circulating epinephrine) dilates.', identify: ['α₁ receptor: constriction', 'β₂ receptor: dilation', 'Norepinephrine', 'Epinephrine'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Epinephrine is dose-dependent',
          text: 'β₂ receptors are more sensitive, so **low-dose epinephrine** dilates skeletal muscle and liver arterioles (↓ TPR, ↓ DBP, ↑ SBP and HR). At **high dose** α₁ effects dominate → widespread vasoconstriction (↑ TPR), which is why epinephrine reverses anaphylactic shock. **Norepinephrine** has little β₂ effect, so it raises TPR and causes **reflex bradycardia** (beyond).',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'network',
      title: 'The microcirculatory network',
      nodes: [
        {
          type: 'list',
          items: [
            'The microcirculation starts with **arterioles** and ends with **venules**: arterioles → (metarterioles) → **precapillary sphincters** → **capillaries** → postcapillary venules → venules.',
            'As arterioles branch, walls thin: very thin connective tissue, only **1–2 layers of smooth muscle**. **Capillaries have no smooth muscle**: one layer of endothelium + basement membrane.',
            '**Arterioles** respond to **local and systemic** factors; **precapillary sphincters** usually respond **only to local metabolic regulators**.',
            '**Not all capillaries are perfused at all times**: selective perfusion directs blood where it is needed. Active tissue releases metabolites → sphincters and arterioles relax → **more capillaries open (recruitment)** → more surface area, **shorter diffusion distance**, and a bigger concentration gradient for exchange.',
            '**Metarterioles** are thoroughfare channels with a **patchy smooth muscle layer** connecting arterioles to venules; capillaries branch off them.',
          ],
        },
        { type: 'slide', n: 22, caption: 'Microcirculatory network: arterioles, metarterioles, precapillary sphincters, capillaries and venules.', identify: ['Arteriole', 'Metarteriole', 'Precapillary sphincters', 'Capillaries', 'Venule'] },
        { type: 'slide', n: 24, caption: 'Rising metabolic activity → local metabolites → relaxation of arterioles and precapillary sphincters → more open capillaries, shorter diffusion distance, more exchange.', identify: ['↑ Tissue metabolic activity', 'Relaxation of precapillary sphincters', 'Arteriolar vasodilation', '↑ Number of open capillaries'] },
      ],
    },
    {
      id: 'capillaries',
      title: 'Capillary structure and types',
      nodes: [
        {
          type: 'list',
          items: [
            'Capillaries are the **site of exchange** of nutrients, gases, water and solutes, with the **highest total cross-sectional area and slowest velocity**. In pulmonary capillaries: gas exchange with alveolar air.',
            'Diameter **3–10 µm** vs RBC **7–8 µm**: RBCs pass **single file** with boluses of plasma between them and often must **deform**. **Old RBCs (>120 days)** lose deformability, get hung up in **splenic sinusoids** and are removed.',
            'Endothelial cells fit together like a jigsaw puzzle with **water-filled intercellular clefts (pores)**; they also have endocytic/exocytic vesicles (sometimes forming transendothelial channels) and **caveolae** (caveolin-coated pits for receptor-mediated endocytosis). Cells are joined by **tight junctions**.',
            '**Gases (O₂, CO₂)** and other **lipid-soluble** molecules diffuse **straight through the endothelial cells**; water and small water-soluble solutes use the **clefts**; large molecules need **fenestrations, vesicles or gaps**.',
          ],
        },
        { type: 'slide', n: 27, caption: 'RBCs (7–8 µm) traverse 3–10 µm capillaries single file, deforming to squeeze through.', identify: ['Single-file RBCs', 'Plasma bolus between cells', 'RBC deformation'] },
        {
          type: 'table',
          head: ['Type', 'Where', 'Structure', 'What crosses'],
          rows: [
            ['**Continuous**', '**Most common**: muscle, skin, lung, CNS', 'Continuous endothelium and basement membrane; **tight junctions** narrow the clefts (sealed completely in the **blood–brain barrier**)', 'Lipid-soluble substances through cells; water and small solutes through clefts (except BBB); proteins only by vesicles'],
            ['**Fenestrated**', '**Endocrine organs, intestines**, kidney glomeruli, choroid plexus', 'Endothelial **fenestrations** (pores, often with diaphragms)', '**Greater exchange** of water and small solutes; where exchange matters most'],
            ['**Sinusoid (discontinuous)**', '**Liver, spleen, bone marrow**', '**Large fenestrations/gaps**, **discontinuous basement membrane**, wide irregular lumen', '**Macromolecules and even cells** (plasma proteins out of the liver, RBCs into marrow sinusoids)'],
          ],
        },
        { type: 'slide', n: 31, caption: 'Continuous, fenestrated and sinusoidal (discontinuous) capillaries.', identify: ['Continuous capillary', 'Fenestrated capillary', 'Sinusoid'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Correction: continuous capillaries still have open clefts',
          text: 'The comparison slide says that in continuous capillaries "tight junctions seal spaces between endothelial cells" and "all exchange [is] through the endothelial cells." That is true only in the **brain (blood–brain barrier)**, where junctions are truly sealed. In ordinary continuous capillaries (muscle, skin), the tight junctions are **leaky**: the **water-filled intercellular clefts** the lecture shows two slides earlier are the main route for **water, glucose, ions and other small water-soluble solutes**. Only lipid-soluble substances (O₂, CO₂) go straight through the cells.',
        },
        { type: 'slide', n: 33, caption: 'O₂ and CO₂ diffuse directly through endothelial cells; the number of open capillaries depends on the tissue’s metabolic activity.', identify: ['Some capillaries closed (rest)', 'All capillaries open (active)', 'Diffusion through the endothelium'] },
      ],
    },
    {
      id: 'starling',
      title: 'Starling forces and fluid exchange',
      nodes: [
        {
          type: 'list',
          items: [
            'Trans-capillary fluid movement is set by **hydrostatic pressures** ("pushing") and **osmotic (oncotic) pressures** ("sucking": they draw fluid toward themselves), **both inside and outside** the capillary.',
            '**Plasma proteins** normally cannot cross the capillary wall, so they create **oncotic pressure that keeps fluid in the vascular space**.',
            'The 4 pressures: **Pc** = capillary hydrostatic (out); **πIF** = interstitial oncotic (out); **πP** = plasma oncotic (in); **PIF** = interstitial hydrostatic (in).',
            '**Net fluid movement = k [(Pc + πIF) − (πP + PIF)]**, where **k = capillary filtration coefficient** (permeability × area). Positive = **filtration**, negative = **reabsorption**.',
            'In most capillaries the dominant terms are **Pc vs πP**: Pc > πP → filtration; Pc < πP → reabsorption.',
            '**Subtle details**: (1) Pc is not constant; it **falls from the arteriolar to the venous end**. (2) As fluid leaves, **plasma oncotic pressure rises slightly** along the capillary.',
          ],
        },
        { type: 'svg', title: 'Starling forces along a capillary', svg: starlingSvg },
        { type: 'slide', n: 39, caption: 'Capillary hydrostatic pressure falls from ~35 to ~15 mmHg along its length, crossing the plasma oncotic pressure (~25 mmHg): filtration first, reabsorption later.', identify: ['Arteriolar end (filtration)', 'Venular end (reabsorption)', 'Plasma colloid osmotic pressure'] },
        {
          type: 'table',
          head: ['Factor', 'Change', 'Effect'],
          rows: [
            ['**k** (filtration coefficient)', '↑ pore size, ↑ pore density, ↑ **surface area** (more open capillaries)', 'Same forces move more fluid'],
            ['**Pc**', '↑ with arteriolar dilation or venous congestion; ↓ with **hemorrhage** (venous pressure falls)', '↑ → filtration; ↓ → reabsorption (autotransfusion)'],
            ['**πP**', '↑ with colloid infusion (albumin), dehydration; ↓ with low albumin', '↑ → reabsorption; ↓ → edema'],
            ['**πIF**', '↑ when proteins leak (inflammation) or lymph cannot clear them', '↑ → filtration'],
            ['**PIF**', '↑ as interstitial fluid accumulates (safety factor)', 'Opposes further filtration'],
          ],
        },
        { type: 'slide', n: 42, caption: 'Decreased circulating volume lowers venous and capillary pressure, shifting the balance toward reabsorption of interstitial fluid.', identify: ['Physiologic (normal)', 'Decreased venous pressure: more reabsorption'] },
        { type: 'slide', n: 43, caption: 'Raising plasma oncotic pressure (from 25 to 35 mmHg) with colloid shifts the whole capillary toward reabsorption.', identify: ['Arteriolar end Pc 37 mmHg', 'Venular end Pc 17 mmHg', 'πP increased to 35 mmHg'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Values differ between textbooks',
          text: 'The lecture uses Pc 37 → 17, πP 25, PIF +1, πIF 0 (Costanzo-style). **Guyton** uses a **negative** interstitial pressure (≈ −3 mmHg) and πIF ≈ 8 mmHg, giving a mean net filtration of ~0.3 mmHg. Either way, the conclusions are the same: Pc and πP dominate, filtration slightly exceeds reabsorption, and lymph carries away the difference. Use the numbers given in the question stem. The revised Starling model (the glycocalyx sets the effective oncotic gradient, so steady-state reabsorption is minimal in most beds) is beyond this lecture.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Starling arithmetic',
          items: [
            'Arteriolar end: (37 + 0) − (25 + 1) = **+11 mmHg → filtration**.',
            'Venular end: (17 + 0) − (25 + 1) = **−9 mmHg → reabsorption**.',
            'With πP raised to 35 (colloid): arteriolar end (37) − (36) = +1; venular end (17) − (36) = −19 → **net reabsorption**.',
            'Hemorrhage: arteriolar constriction plus low venous pressure → Pc ↓ → **interstitial fluid shifts into plasma** → hematocrit falls over hours (dilution).',
          ],
        },
      ],
    },
    {
      id: 'lymph-edema',
      title: 'Lymphatics and edema',
      nodes: [
        {
          type: 'list',
          items: [
            'Even under normal conditions **filtration exceeds reabsorption**, so interstitial fluid accumulates; the excess (with any leaked protein) is **returned to the circulation by lymph vessels**.',
            '**Initial lymphatics** are **blind-ended** tubes whose **overlapping endothelial cell edges** act as one-way valve-like openings: fluid enters when interstitial pressure rises but cannot leave.',
            'Lymph is **filtered through lymph nodes** (immune surveillance). Lymphatics converge and return lymph to the venous system mainly via the **thoracic duct** (and the right lymphatic duct, beyond), at the junction of the **subclavian and internal jugular veins**.',
            'Lymph flow is driven by **intrinsic contraction of lymphatic smooth muscle**, **skeletal muscle and respiratory pumps** and one-way valves (beyond); it is disrupted by **immobility** and **lymphadenopathy** (infection, **tumor metastasis**, **filariasis**).',
            '**Lymphatic obstruction causes edema even if capillary filtration and reabsorption are normal.**',
          ],
        },
        { type: 'slide', n: 45, caption: 'Initial lymphatics: blind-ended vessels with overlapping endothelial edges collect excess filtered fluid and return it to the veins in the chest.', identify: ['Blood capillary', 'Initial lymphatic', 'Overlapping endothelial flaps', 'Interstitial fluid'] },
        { type: 'slide', n: 48, caption: 'Global view of the lymphatic system: lymph vessels and nodes converge on the thoracic duct.', identify: ['Thoracic duct', 'Lymph nodes', 'Lymphatic vessels'] },
        {
          type: 'table',
          head: ['Mechanism of edema', 'Starling term', 'Examples'],
          rows: [
            ['**↑ Capillary hydrostatic pressure**', 'Pc ↑', '**Venous thrombosis**, **heart failure**, venous insufficiency, volume overload, arteriolar dilators (amlodipine, beyond)'],
            ['**↓ Plasma oncotic pressure**', 'πP ↓', '**Nephrotic syndrome** (protein loss), protein-losing **enteropathy**, **liver failure** (↓ albumin synthesis), malnutrition (kwashiorkor, beyond)'],
            ['**↑ Vascular permeability**', 'k ↑ (and πIF ↑)', '**Inflammation**, **trauma**, **burns**, sepsis, anaphylaxis'],
            ['**Lymphatic obstruction**', 'Removal ↓', '**Parasites** (filariasis), **surgery** (axillary node dissection), **tumors**, radiation'],
          ],
        },
        { type: 'slide', n: 49, caption: 'Four causes of edema: increased hydrostatic pressure, decreased oncotic pressure, increased permeability and lymphatic obstruction.', identify: ['↑ Hydrostatic pressure', '↓ Oncotic pressure', '↑ Vascular permeability', 'Lymph obstruction'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Telling edemas apart (beyond lecture)',
          items: [
            '**Pitting, dependent, bilateral** → ↑ Pc or ↓ πP (heart failure, nephrotic, cirrhosis).',
            '**Non-pitting, "peau d’orange," Stemmer sign** (cannot pinch skin at the base of the 2nd toe) → **lymphedema**.',
            '**Exudate** (protein-rich, high specific gravity) → ↑ permeability. **Transudate** (protein-poor) → ↑ Pc or ↓ πP.',
            '**Wuchereria bancrofti** (mosquito-borne filariasis) → elephantiasis; treat with diethylcarbamazine.',
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'Osteopathic lymphatic approach (beyond lecture)',
          items: [
            '**Open the terminal drainage first**: **thoracic inlet (Sibson fascia) myofascial release**, since the thoracic duct empties at the left venous angle.',
            'Then **redome the diaphragm** (abdominal–thoracic pressure gradient drives lymph), then **pumps** (thoracic/Miller, pedal/Dalrymple) and effleurage toward the drainage site.',
            'Relative contraindications: **DVT**, active **malignancy** in the drainage area, untreated **abscess/necrotizing infection**, and unstable fractures; avoid the thoracic pump with rib fractures or severe osteoporosis.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Why are arterioles, rather than large arteries, the main site of adjustable vascular resistance?',
      choices: [
        { text: 'They have the most elastic tissue', why: 'Elastic tissue decreases as arteries get smaller.' },
        { text: 'They have a large wall-to-lumen ratio with concentric smooth muscle, and R ∝ 1/r⁴', why: 'Correct. Small changes in their narrow radius produce large changes in resistance.' },
        { text: 'They have no smooth muscle', why: 'That is capillaries.' },
        { text: 'They hold most of the blood volume', why: 'That is the veins.' },
        { text: 'They are arranged in series with the aorta only', why: 'Arrangement is not the reason.' },
      ],
      answer: 1,
      explanation: 'Arterioles provide ~70% of TPR and the largest pressure drop.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Constriction of the arterioles supplying only one small muscle group would most likely:',
      choices: [
        { text: 'Raise MAP substantially', why: 'A single small bed barely changes TPR.' },
        { text: 'Lower capillary pressure and flow in that bed with little change in MAP', why: 'Correct. Resistance controls downstream pressure; local constriction lowers Pc locally.' },
        { text: 'Raise capillary pressure in that bed', why: 'Constriction increases the drop before the capillaries, lowering Pc.' },
        { text: 'Increase lymph formation', why: 'Lower Pc reduces filtration.' },
        { text: 'Increase venous pressure upstream', why: 'Veins are downstream.' },
      ],
      answer: 1,
      explanation: 'Local function: regulate flow and capillary pressure. Systemic function requires widespread change.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which enzyme’s activation causes vascular smooth muscle RELAXATION?',
      choices: [
        { text: 'Myosin light chain kinase', why: 'MLCK phosphorylates myosin → contraction.' },
        { text: 'Myosin light chain phosphatase', why: 'Correct. MLCP dephosphorylates myosin light chains → relaxation.' },
        { text: 'Phospholipase C', why: 'Generates IP₃ → Ca²⁺ release → contraction.' },
        { text: 'Rho-kinase', why: 'Inhibits MLCP → contraction (beyond).' },
        { text: 'Calmodulin-dependent kinase activation of MLCK', why: 'Contraction.' },
      ],
      answer: 1,
      explanation: 'Force is set by the balance of MLCK vs MLCP activity.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Pharmacomechanical coupling in vascular smooth muscle is characterized by:',
      choices: [
        { text: 'Action potentials that trigger twitches', why: 'Vascular smooth muscle is tonic, without action potentials.' },
        { text: 'Graded depolarization opening voltage-gated Ca²⁺ channels', why: 'That is electromechanical coupling.' },
        { text: 'A change in force without a change in membrane potential', why: 'Correct. Ligand-gated or IP₃-gated Ca²⁺ release, or MLCP changes, alter force at constant voltage.' },
        { text: 'Ca²⁺-induced Ca²⁺ release via ryanodine receptors as in the heart', why: 'Cardiac EC coupling.' },
        { text: 'DHPR–RyR mechanical coupling', why: 'Skeletal muscle.' },
      ],
      answer: 2,
      explanation: 'Electromechanical coupling = force changes in parallel with membrane potential; pharmacomechanical = no voltage change.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Sympathetic vasoconstriction of arterioles is mediated mainly by:',
      choices: [
        { text: 'Acetylcholine on M₃ receptors', why: 'Parasympathetic innervation of most vessels is minimal.' },
        { text: 'Norepinephrine on α₁ receptors', why: 'Correct.' },
        { text: 'Epinephrine on β₂ receptors', why: 'Causes vasodilation.' },
        { text: 'Norepinephrine on β₁ receptors', why: 'β₁ acts on the heart.' },
        { text: 'Adenosine on A₂ receptors', why: 'A local vasodilator.' },
      ],
      answer: 1,
      explanation: 'α₁ constricts (NE from nerve endings); β₂ dilates (circulating epinephrine).',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which local factor causes arteriolar vasoCONSTRICTION?',
      choices: [
        { text: 'Adenosine', why: 'Vasodilator.' },
        { text: 'Increased K⁺', why: 'Vasodilator in local metabolic control.' },
        { text: 'Myogenic response to increased intravascular pressure', why: 'Correct. Stretch depolarizes smooth muscle → contraction.' },
        { text: 'Nitric oxide', why: 'Vasodilator.' },
        { text: 'Bradykinin', why: 'Vasodilator.' },
      ],
      answer: 2,
      explanation: 'Local vasoconstrictors: the myogenic response and endothelin-1.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Precapillary sphincters are regulated primarily by:',
      choices: [
        { text: 'Sympathetic nerves', why: 'Arterioles are; precapillary sphincters respond mainly to local factors.' },
        { text: 'Local metabolites matching perfusion to metabolic demand', why: 'Correct.' },
        { text: 'Vasopressin', why: 'Systemic hormone acting on arterioles.' },
        { text: 'Parasympathetic nerves', why: 'Not the main control.' },
        { text: 'Baroreceptor reflexes', why: 'Act via sympathetic tone on arterioles.' },
      ],
      answer: 1,
      explanation: 'Active tissue opens more capillaries (recruitment).',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Sinusoidal (discontinuous) capillaries with gaps and an incomplete basement membrane are characteristic of:',
      choices: [
        { text: 'Brain', why: 'Continuous with tight junctions (BBB).' },
        { text: 'Skeletal muscle', why: 'Continuous.' },
        { text: 'Kidney glomerulus', why: 'Fenestrated.' },
        { text: 'Liver, spleen and bone marrow', why: 'Correct. Sinusoids allow exchange of macromolecules and cells.' },
        { text: 'Small intestine villi', why: 'Fenestrated.' },
      ],
      answer: 3,
      explanation: 'Continuous: most tissues. Fenestrated: endocrine, intestine. Sinusoids: liver, spleen, marrow.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Using the lecture values Pc = 37 mmHg, πP = 25 mmHg, PIF = 1 mmHg and πIF = 0 mmHg, the net pressure at the arteriolar end of a capillary is:',
      choices: [
        { text: '+11 mmHg (filtration)', why: 'Correct. (37 + 0) − (25 + 1) = +11.' },
        { text: '+13 mmHg (filtration)', why: 'Ignores PIF.' },
        { text: '−11 mmHg (reabsorption)', why: 'Sign reversed.' },
        { text: '+63 mmHg', why: 'Adds all forces instead of opposing them.' },
        { text: '0 mmHg', why: 'Not balanced at the arteriolar end.' },
      ],
      answer: 0,
      explanation: 'Net = k[(Pc + πIF) − (πP + PIF)].',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Under normal conditions, which pair of forces dominates fluid movement in most capillaries?',
      choices: [
        { text: 'Interstitial hydrostatic and interstitial oncotic pressure', why: 'Normally small.' },
        { text: 'Capillary hydrostatic pressure and plasma oncotic pressure', why: 'Correct.' },
        { text: 'Arterial and venous pressure', why: 'These set Pc indirectly but are not Starling forces.' },
        { text: 'Lymph pressure and interstitial pressure', why: 'Not Starling forces.' },
        { text: 'Osmolarity of plasma and of interstitium (crystalloid)', why: 'Small solutes cross freely and exert little effective osmotic force across capillaries.' },
      ],
      answer: 1,
      explanation: 'Pc > πP → filtration; Pc < πP → reabsorption.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'The capillary filtration coefficient (k) increases with all of the following EXCEPT:',
      choices: [
        { text: 'Larger pore size', why: 'Increases k.' },
        { text: 'Greater pore density', why: 'Increases k.' },
        { text: 'More open capillaries (greater surface area)', why: 'Increases k.' },
        { text: 'Increased plasma albumin', why: 'Correct choice. Albumin changes πP, a driving force, not the coefficient k.' },
        { text: 'Inflammation-induced endothelial gaps', why: 'Increases permeability.' },
      ],
      answer: 3,
      explanation: 'k reflects permeability and area; Starling pressures are separate.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Interstitial fluid that is not reabsorbed by capillaries is returned to the blood mainly via:',
      choices: [
        { text: 'Pulmonary veins', why: 'Not the route.' },
        { text: 'Lymphatic vessels draining into the thoracic duct and then the venous system', why: 'Correct.' },
        { text: 'Arteriovenous anastomoses', why: 'Shunt blood, not interstitial fluid.' },
        { text: 'Renal tubules', why: 'Kidneys handle plasma, not interstitial fluid directly.' },
        { text: 'Precapillary sphincters', why: 'Regulate perfusion only.' },
      ],
      answer: 1,
      explanation: 'Lymph is filtered through nodes on the way.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 7-year-old boy has periorbital and leg edema after a viral illness. Urine protein is 4+ (>3.5 g/day equivalent); serum albumin is 1.6 g/dL. Blood pressure is normal. What is the primary Starling mechanism of his edema?',
      choices: [
        { text: 'Increased capillary hydrostatic pressure', why: 'Not the primary problem; BP and venous pressures are normal.' },
        { text: 'Decreased plasma oncotic pressure', why: 'Correct. Albumin lost in the urine lowers πP, so filtration exceeds reabsorption.' },
        { text: 'Increased capillary permeability', why: 'The leak is in the glomerulus, not systemic capillaries.' },
        { text: 'Lymphatic obstruction', why: 'No obstruction.' },
        { text: 'Increased interstitial hydrostatic pressure', why: 'This rises as a consequence and opposes edema.' },
      ],
      answer: 1,
      explanation: 'Nephrotic syndrome (minimal change disease in children).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A 58-year-old woman develops ankle edema 3 weeks after starting amlodipine for hypertension. She has no heart, liver or kidney disease. What mechanism explains the edema?',
      choices: [
        { text: 'Venous thrombosis', why: 'Bilateral and drug-related.' },
        { text: 'Selective arteriolar (precapillary) dilation raising capillary hydrostatic pressure', why: 'Correct. Dihydropyridines dilate arterioles but not venules, so ↓ Rpre raises Pc and filtration.' },
        { text: 'Decreased plasma oncotic pressure', why: 'Albumin is unaffected.' },
        { text: 'Lymphatic obstruction', why: 'Not caused by CCBs.' },
        { text: 'Sodium retention from heart failure', why: 'No heart failure.' },
      ],
      answer: 1,
      explanation: 'Adding an ACE inhibitor/ARB (which dilates venules too) reduces CCB edema.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 45-year-old woman develops a swollen, firm, non-pitting right arm 1 year after right mastectomy with axillary lymph node dissection and radiation. The skin over the forearm has a "peau d’orange" texture. Capillary Starling forces in the arm are normal. What is the mechanism?',
      choices: [
        { text: 'Increased Pc from venous obstruction', why: 'Venous edema is pitting; no thrombus described.' },
        { text: 'Lymphatic obstruction preventing removal of normally filtered fluid and protein', why: 'Correct. Edema can occur even with normal filtration if lymph cannot drain.' },
        { text: 'Hypoalbuminemia', why: 'Would be generalized.' },
        { text: 'Increased capillary permeability from inflammation', why: 'Not acute inflammation.' },
        { text: 'Arteriolar constriction', why: 'Would reduce filtration.' },
      ],
      answer: 1,
      explanation: 'Retained protein raises πIF, drawing in more fluid and causing fibrosis (non-pitting).',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 25-year-old man is stung by a wasp and within minutes has diffuse hives, lip and tongue swelling and hypotension. Which Starling change explains the rapid edema?',
      choices: [
        { text: 'Increased capillary permeability (k) and protein leak from histamine and other mediators', why: 'Correct. Endothelial gaps open, protein leaks (↑ πIF), and arteriolar dilation also raises Pc.' },
        { text: 'Decreased plasma albumin synthesis', why: 'Takes days to weeks.' },
        { text: 'Lymphatic obstruction', why: 'Not the mechanism.' },
        { text: 'Increased plasma oncotic pressure', why: 'Would oppose edema.' },
        { text: 'Increased precapillary resistance', why: 'Histamine dilates arterioles.' },
      ],
      answer: 0,
      explanation: 'Inflammation, trauma, burns and anaphylaxis cause edema by increasing permeability.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 34-year-old man loses about 1.2 L of blood in a motorcycle crash. His hematocrit is 44% on arrival and 36% eight hours later, before any IV fluids or transfusion. What explains the fall in hematocrit?',
      choices: [
        { text: 'Ongoing hemolysis', why: 'No evidence; the fall reflects dilution.' },
        { text: 'Lower capillary hydrostatic pressure (arteriolar constriction, low venous pressure) shifting interstitial fluid into the plasma', why: 'Correct. Starling forces favor reabsorption, refilling plasma volume and diluting the remaining RBCs.' },
        { text: 'Increased capillary permeability', why: 'Would move fluid out of the plasma.' },
        { text: 'Increased lymph obstruction', why: 'Not the mechanism.' },
        { text: 'Splenic sequestration of RBCs', why: 'Not the major mechanism.' },
      ],
      answer: 1,
      explanation: 'Transcapillary refill ("autotransfusion") is why the hematocrit is normal immediately after acute bleeding and falls later.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 22-year-old cyclist begins a sprint. Within seconds, blood flow to her quadriceps rises tenfold while her MAP rises only slightly. Which local mechanism is primarily responsible for the increase in muscle flow?',
      choices: [
        { text: 'Sympathetic α₁ stimulation of muscle arterioles', why: 'Causes constriction.' },
        { text: 'Metabolites (adenosine, K⁺, CO₂, H⁺, ↓ O₂) relaxing arterioles and precapillary sphincters and recruiting capillaries', why: 'Correct. Local metabolic control matches perfusion to demand.' },
        { text: 'Increased blood viscosity', why: 'Would lower flow.' },
        { text: 'Myogenic constriction', why: 'Constriction.' },
        { text: 'Endothelin release', why: 'A vasoconstrictor.' },
      ],
      answer: 1,
      explanation: 'Recruitment increases surface area and shortens diffusion distance; local dilation also lowers TPR, so MAP rises little.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 61-year-old man with alcoholic cirrhosis has ascites and bilateral leg edema. Serum albumin is 2.1 g/dL; he has portal hypertension. Which two Starling changes contribute?',
      choices: [
        { text: 'Decreased plasma oncotic pressure and increased splanchnic capillary hydrostatic pressure', why: 'Correct. The liver makes less albumin (↓ πP) and portal hypertension raises Pc in the splanchnic bed.' },
        { text: 'Increased plasma oncotic pressure and decreased Pc', why: 'Both would oppose edema.' },
        { text: 'Lymphatic obstruction and increased permeability', why: 'Not the primary mechanisms.' },
        { text: 'Increased arteriolar resistance', why: 'Cirrhosis causes splanchnic vasodilation.' },
        { text: 'Decreased capillary filtration coefficient', why: 'Would reduce edema.' },
      ],
      answer: 0,
      explanation: 'Liver failure lowers πP; portal hypertension (↑ postcapillary resistance) raises splanchnic Pc.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A 66-year-old woman with congestive heart failure and bilateral pitting leg edema is evaluated for osteopathic lymphatic treatment. Duplex ultrasound shows no DVT. In what order should the lymphatic techniques be applied, and why?',
      choices: [
        { text: 'Pedal pump first, then thoracic inlet release', why: 'Pumping fluid toward a restricted outlet is ineffective.' },
        { text: 'Thoracic inlet release first, then diaphragm redoming, then pumps and effleurage', why: 'Correct. Open the terminal drainage (thoracic duct at the venous angle) first, restore the respiratory pump, then mobilize peripheral fluid.' },
        { text: 'Diaphragm techniques are contraindicated in heart failure', why: 'Not an absolute contraindication; respiratory pump improvement helps.' },
        { text: 'Lymphatic techniques are contraindicated in all edema', why: 'They are used for edema without contraindications such as DVT.' },
        { text: 'Only the myogenic response matters, so OMT cannot help', why: 'Lymph flow depends on pressure gradients the respiratory pump creates.' },
      ],
      answer: 1,
      explanation: 'Address the cause (diuresis) too; OMT is adjunctive.',
      omm: true,
      beyondLecture: true,
    },
  ],
};
