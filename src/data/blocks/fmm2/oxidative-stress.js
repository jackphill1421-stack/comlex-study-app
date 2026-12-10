// Source: FMM2/Biochemistry.zip › Oxidative Stress- (Wednesday 8-26 8am).pptx — Robert Bateman (34 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const rosSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Stepwise one-electron reduction of oxygen and the enzymes that stop it. Oxygen gains one electron to become superoxide; superoxide dismutase converts superoxide to hydrogen peroxide. Hydrogen peroxide is removed by catalase in peroxisomes or by glutathione peroxidase (a selenoenzyme) using two reduced glutathione, giving oxidized glutathione. Glutathione reductase regenerates reduced glutathione using NADPH from the pentose phosphate pathway (G6PD). If hydrogen peroxide meets free ferrous iron or cuprous copper (Fenton reaction), it forms the hydroxyl radical, the most reactive species, which attacks lipids, proteins and DNA">
<style>
.ro-t{fill:var(--ink);font-size:13px;font-weight:700}
.ro-n{fill:var(--ink);font-size:13px;font-weight:700}
.ro-s{fill:var(--muted);font-size:11px}
.ro-g{fill:var(--c3);font-size:11px;font-weight:700}
.ro-r{fill:var(--c1);font-size:11px;font-weight:700}
</style>
<defs><marker id="ro-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker></defs>
<text class="ro-t" x="340" y="18" text-anchor="middle">Making and removing reactive oxygen species</text>
<rect x="20" y="40" width="90" height="36" rx="6" fill="var(--fill5)" stroke="var(--line)"/><text class="ro-n" x="65" y="63" text-anchor="middle">O₂</text>
<rect x="170" y="40" width="110" height="36" rx="6" fill="var(--fill4)" stroke="var(--line)"/><text class="ro-n" x="225" y="63" text-anchor="middle">O₂•⁻ superoxide</text>
<rect x="350" y="40" width="130" height="36" rx="6" fill="var(--fill2)" stroke="var(--line)"/><text class="ro-n" x="415" y="63" text-anchor="middle">H₂O₂</text>
<rect x="550" y="40" width="110" height="36" rx="6" fill="var(--fill1)" stroke="var(--line)"/><text class="ro-n" x="605" y="63" text-anchor="middle">•OH hydroxyl</text>
<line x1="110" y1="58" x2="168" y2="58" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#ro-ar)"/><text class="ro-s" x="139" y="50" text-anchor="middle">+e⁻</text>
<line x1="280" y1="58" x2="348" y2="58" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#ro-ar)"/><text class="ro-g" x="314" y="50" text-anchor="middle">SOD</text>
<line x1="480" y1="58" x2="548" y2="58" stroke="var(--c1)" stroke-width="1.5" marker-end="url(#ro-ar)"/><text class="ro-r" x="514" y="50" text-anchor="middle">Fe²⁺/Cu⁺</text>
<text class="ro-s" x="514" y="92" text-anchor="middle">Fenton</text>
<text class="ro-s" x="139" y="96" text-anchor="middle">ETC leak (CoQ),</text>
<text class="ro-s" x="139" y="110" text-anchor="middle">NADPH oxidase,</text>
<text class="ro-s" x="139" y="124" text-anchor="middle">xanthine oxidase</text>
<text class="ro-s" x="605" y="96" text-anchor="middle">most reactive,</text>
<text class="ro-s" x="605" y="110" text-anchor="middle">ns half-life: attacks</text>
<text class="ro-s" x="605" y="124" text-anchor="middle">lipids, proteins, DNA</text>
<line x1="390" y1="76" x2="300" y2="150" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#ro-ar)"/>
<line x1="440" y1="76" x2="520" y2="150" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#ro-ar)"/>
<rect x="210" y="152" width="170" height="44" rx="6" fill="var(--fill3)" stroke="var(--line)"/>
<text class="ro-g" x="295" y="170" text-anchor="middle">Catalase (peroxisome)</text>
<text class="ro-s" x="295" y="186" text-anchor="middle">2 H₂O₂ → 2 H₂O + O₂</text>
<rect x="420" y="152" width="240" height="44" rx="6" fill="var(--fill3)" stroke="var(--line)"/>
<text class="ro-g" x="540" y="170" text-anchor="middle">Glutathione peroxidase (Se)</text>
<text class="ro-s" x="540" y="186" text-anchor="middle">H₂O₂ + 2 GSH → 2 H₂O + GSSG</text>
<path d="M600,196 Q640,240 600,270" stroke="var(--muted)" stroke-width="1.5" fill="none" marker-end="url(#ro-ar)"/>
<path d="M480,270 Q440,240 480,198" stroke="var(--muted)" stroke-width="1.5" fill="none" marker-end="url(#ro-ar)"/>
<rect x="470" y="262" width="140" height="34" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="ro-g" x="540" y="283" text-anchor="middle">Glutathione reductase</text>
<text class="ro-s" x="652" y="236" text-anchor="middle">GSSG</text><text class="ro-s" x="430" y="236" text-anchor="middle">2 GSH</text>
<line x1="380" y1="300" x2="468" y2="285" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#ro-ar)"/>
<text class="ro-n" x="300" y="296" text-anchor="middle">NADPH</text>
<text class="ro-s" x="300" y="312" text-anchor="middle">pentose phosphate pathway (G6PD)</text>
<text class="ro-s" x="110" y="176" text-anchor="middle">Also: vitamin E (membranes),</text>
<text class="ro-s" x="110" y="190" text-anchor="middle">vitamin C, β-carotene; iron</text>
<text class="ro-s" x="110" y="204" text-anchor="middle">sequestered in ferritin,</text>
<text class="ro-s" x="110" y="218" text-anchor="middle">hemosiderin</text>
</svg>`

const irSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ischemia-reperfusion injury. During ischemia, no oxygen means the electron transport chain backs up with electrons, ATP falls, anaerobic glycolysis makes lactate and acidosis, sodium-potassium and calcium pumps fail so sodium and calcium accumulate, ATP breaks down to hypoxanthine, and xanthine dehydrogenase is converted to xanthine oxidase. On reperfusion oxygen returns: the overloaded chain leaks a burst of superoxide, xanthine oxidase turns hypoxanthine plus oxygen into superoxide and hydrogen peroxide, neutrophils arrive and add respiratory-burst ROS, and calcium overload causes myofibril hypercontraction and mitochondrial permeability transition, leading to cell death and leaky vessels">
<style>
.ir-t{fill:var(--ink);font-size:13px;font-weight:700}
.ir-n{fill:var(--ink);font-size:12px;font-weight:700}
.ir-s{fill:var(--ink);font-size:11px}
.ir-m{fill:var(--muted);font-size:11px}
</style>
<defs><marker id="ir-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker></defs>
<text class="ir-t" x="340" y="18" text-anchor="middle">Why restoring blood flow can add injury</text>
<rect x="20" y="34" width="300" height="250" rx="8" fill="var(--fill2)" stroke="var(--line)"/>
<text class="ir-n" x="170" y="54" text-anchor="middle">1. ISCHEMIA (no O₂) — sets the trap</text>
<text class="ir-s" x="32" y="80">• ETC saturated with electrons (reduced)</text>
<text class="ir-s" x="32" y="100">• ATP depleted → ADP → AMP → adenosine</text>
<text class="ir-s" x="44" y="116">→ inosine → <tspan font-weight="700">hypoxanthine</tspan> piles up</text>
<text class="ir-s" x="32" y="136">• Anaerobic glycolysis → lactate, ↓ pH</text>
<text class="ir-s" x="32" y="156">• Na⁺/K⁺-ATPase and Ca²⁺-ATPase fail</text>
<text class="ir-s" x="44" y="172">→ intracellular <tspan font-weight="700">Na⁺ and Ca²⁺ overload</tspan></text>
<text class="ir-s" x="32" y="192">• Xanthine dehydrogenase → <tspan font-weight="700">xanthine</tspan></text>
<text class="ir-s" x="44" y="208"><tspan font-weight="700">oxidase</tspan> (Ca²⁺-activated proteolysis)</text>
<text class="ir-m" x="32" y="236">(beyond lecture: the purine and XO steps</text>
<text class="ir-m" x="32" y="252">are the classic board mechanism)</text>
<line x1="320" y1="160" x2="356" y2="160" stroke="var(--muted)" stroke-width="2" marker-end="url(#ir-ar)"/>
<rect x="360" y="34" width="300" height="250" rx="8" fill="var(--fill1)" stroke="var(--line)"/>
<text class="ir-n" x="510" y="54" text-anchor="middle">2. REPERFUSION (O₂ rushes in) — springs it</text>
<text class="ir-s" x="372" y="80">• Electron-packed ETC leaks a <tspan font-weight="700">burst of</tspan></text>
<text class="ir-s" x="384" y="96"><tspan font-weight="700">superoxide</tspan> → damages mitochondria</text>
<text class="ir-s" x="372" y="116">• Xanthine oxidase: hypoxanthine + O₂</text>
<text class="ir-s" x="384" y="132">→ xanthine → urate + <tspan font-weight="700">O₂•⁻, H₂O₂</tspan></text>
<text class="ir-s" x="372" y="152">• Neutrophils arrive → respiratory burst</text>
<text class="ir-s" x="372" y="172">• Ca²⁺ influx → <tspan font-weight="700">myofibril hypercontraction</tspan>,</text>
<text class="ir-s" x="384" y="188">mitochondrial permeability transition</text>
<text class="ir-s" x="372" y="208">• Leakage from ischemia-damaged vessels</text>
<text class="ir-n" x="510" y="240" text-anchor="middle">→ inflammation and cell death</text>
<text class="ir-m" x="510" y="260" text-anchor="middle">(MI, stroke, transplant, surgery, trauma)</text>
</svg>`

export default {
  summary: [
    '**Oxidative stress** = ROS production **exceeds** the cell\'s capacity to remove them → oxidative damage to **unsaturated lipids** (peroxidation; **malondialdehyde** and 4-hydroxynonenal), **proteins** (Cys, Met, Tyr, His, Trp) and **DNA** (8-oxoguanine, strand breaks, mutations). Low ROS are physiologic signals (**eustress**); high ROS are **distress**.',
    '**Sources:** **ETC leak** at CoQ (main endogenous source), **NADPH oxidase** (neutrophil **respiratory burst**: superoxide → H₂O₂ → **HOCl** via **myeloperoxidase**), **xanthine oxidase**, **cytochrome P450**, peroxisomal **oxidases**, **NOS** (NO + O₂•⁻ → **peroxynitrite**), ionizing radiation, smoking. Free **Fe²⁺/Cu⁺** turn H₂O₂ into the **hydroxyl radical** (**Fenton**): hemochromatosis, Wilson disease.',
    '**Defenses:** **SOD** (O₂•⁻ → H₂O₂), **catalase** (peroxisomal, H₂O₂ → H₂O + O₂), **glutathione peroxidase** (**selenocysteine** enzyme; H₂O₂ and lipid peroxides → water/alcohols using **GSH**), **glutathione reductase** regenerates GSH with **NADPH from the pentose phosphate pathway** ("VERY IMPORTANT"; G6PD deficiency → hemolysis). Nonenzymatic: **vitamin E** (membranes), **vitamin C**, β-carotene, NAC; iron sequestration (ferritin).',
    '**Smoking:** inhaled oxidants + activated phagocytes → epithelial injury, inflammation, **inactivation of α1-antitrypsin** (protease–antiprotease imbalance → **emphysema**), ciliary dysfunction (chronic bronchitis). **Atherosclerosis:** LDL trapped in the intima is **oxidized**; macrophage scavenger receptors take up **oxLDL** → **foam cells**; **small, dense LDL** oxidizes most easily; HDL **paraoxonase (PON1)** degrades oxidized lipids.',
    '**Ischemia–reperfusion injury:** ischemia saturates the ETC, depletes ATP and overloads cells with Na⁺/Ca²⁺; reperfusion delivers O₂ → **ROS burst** (ETC, **xanthine oxidase**, neutrophils) and Ca²⁺-driven **hypercontraction** → part of the final infarct comes from reperfusion itself.',
  ],
  sections: [
    {
      id: 'chemistry',
      title: 'Redox basics and reactive species',
      nodes: [
        { type: 'slide', n: 1, caption: 'The balance: pro-oxidants (ROS, RNS, AGEs, transition metals) vs enzymatic and nonenzymatic antioxidants.', identify: ['ROS: O₂•⁻, H₂O₂, •OH', 'RNS: NO, ONOO⁻', 'Enzymatic: SOD, catalase, GPx, GR, PON', 'Nonenzymatic: glutathione, vitamins A, C, E, flavonoids, selenium, zinc'] },
        {
          type: 'table',
          title: 'Redox vocabulary (supplemental)',
          head: ['Term', 'Meaning'],
          rows: [
            ['**Oxidation**', 'Loss of electrons (or of H, or gain of O)'],
            ['**Reduction**', 'Gain of electrons (or of H, or loss of O)'],
            ['**Oxidant**', 'Takes electrons from something else (is itself reduced)'],
            ['**Reductant**', 'Gives electrons (is itself oxidized)'],
            ['**Free radical**', 'Any species able to exist independently with **one or more unpaired electrons** (C-, N-, O- or S-centered)'],
            ['**Non-radical pro-oxidants**', 'Strong oxidants without an unpaired electron: **H₂O₂, HOCl, O₃, singlet O₂, ONOO⁻**, and **transition metals** that make oxidants'],
          ],
        },
        { type: 'callout', variant: 'mnemonic', title: 'LEO says GER', text: '**L**ose **E**lectrons = **O**xidation; **G**ain **E**lectrons = **R**eduction.' },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why oxygen makes radicals at all',
          text: 'Ground-state O₂ is a **biradical** (two unpaired electrons with parallel spins), so it accepts electrons **one at a time**. Full reduction to water takes four electrons; cytochrome oxidase holds the intermediates tightly, but any **single-electron leak** produces **superoxide** (1 e⁻), then **H₂O₂** (2 e⁻), then the **hydroxyl radical** (3 e⁻), then water.',
        },
        {
          type: 'table',
          title: 'Reactivity is inversely related to lifetime',
          head: ['Species', 'Approximate half-life', 'Consequence'],
          rows: [
            ['H₂O₂, organic hydroperoxides, hypohalous acids', '~minutes', 'Diffuse far (cross membranes): H₂O₂ is also a signaling molecule'],
            ['Peroxyl radicals, nitric oxide', '~seconds', ''],
            ['**Peroxynitrite**', '~milliseconds', ''],
            ['Superoxide, singlet O₂, alkoxyl radicals', '~microseconds', ''],
            ['**Hydroxyl radical**', '**~nanoseconds** (most reactive)', 'Reacts with whatever is right next to it; no enzyme can remove it, so defense must stop it from forming'],
          ],
        },
        { type: 'slide', n: 6, caption: 'Stepwise reduction of O₂; the Haber-Weiss and Fenton reactions make the hydroxyl radical. Free Fe²⁺ (or Cu⁺) drives Fenton chemistry: hemochromatosis and Wilson disease.', identify: ['O₂ → O₂•⁻ → H₂O₂ → •OH → H₂O', 'Haber-Weiss: O₂•⁻ + H₂O₂', 'Fenton: H₂O₂ + Fe²⁺ → •OH + OH⁻ + Fe³⁺'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Metals and oxidative tissue damage',
          text: 'Iron overload (**hemochromatosis**) and copper overload (**Wilson disease**) injure the **liver** (cirrhosis, hepatocellular carcinoma), pancreas and heart (iron) or liver, basal ganglia and cornea (copper) largely through **Fenton chemistry**. That is why the body keeps iron bound to **transferrin, ferritin and hemosiderin** and copper bound to **ceruloplasmin** (beyond).',
        },
      ],
    },
    {
      id: 'sources',
      title: 'Where ROS come from',
      nodes: [
        { type: 'slide', n: 7, caption: 'Sources of ROS: electron leak at coenzyme Q (the semiquinone CoQH•) makes superoxide; ionizing radiation splits water into •OH; oxidases make H₂O₂.', identify: ['CoQH• → O₂•⁻ (red arrow)', 'Ionizing radiation → •OH + H•', 'Cytochrome aa₃ (normally reduces O₂ fully)'] },
        {
          type: 'table',
          title: 'ROS-producing enzymes (summary slide)',
          head: ['Source', 'Product', 'Context'],
          rows: [
            ['**Mitochondrial ETC** (complexes I and III via CoQ)', 'Superoxide', 'Main endogenous source; ↑ in ischemia–reperfusion'],
            ['**NADPH oxidase**', 'Superoxide from O₂ + NADPH', 'Phagocyte **respiratory burst**; missing in **chronic granulomatous disease**'],
            ['**Xanthine oxidase**', 'Superoxide + H₂O₂ from O₂ + hypoxanthine/xanthine', 'Purine catabolism; **reperfusion injury** (allopurinol inhibits; beyond)'],
            ['**Cytochrome P450**', 'Transfers electrons to O₂ species', 'Drug metabolism (e.g., acetaminophen → NAPQI; beyond), alcohol (CYP2E1)'],
            ['**Nitric oxide synthase** (iNOS)', 'NO → + O₂•⁻ → **peroxynitrite**', 'Inflammation, macrophages'],
            ['Peroxisomal oxidases', 'H₂O₂', 'VLCFA β-oxidation; catalase is co-located'],
            ['Exogenous', '•OH and others', 'Ionizing radiation, **smoking**, pollution, drugs'],
          ],
        },
        { type: 'slide', n: 13, caption: 'Respiratory burst in a neutrophil phagosome: NADPH oxidase → superoxide → H₂O₂ (SOD) → HOCl (myeloperoxidase), •OH (Fenton), and NO (iNOS) → peroxynitrite.', identify: ['1 NADPH oxidase', '2 SOD → H₂O₂', '3 Myeloperoxidase → HOCl', '4 Fenton → •OH', '5–6 iNOS → NO → ONOO⁻'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Chronic granulomatous disease (beyond lecture)',
          text: 'Loss of **NADPH oxidase** (usually X-linked, gp91phox) → no respiratory burst → recurrent infections with **catalase-positive** organisms (*S. aureus*, *Aspergillus*, *Serratia*, *Nocardia*, *Burkholderia*). Catalase-negative bacteria make their own H₂O₂, which the neutrophil can still use with myeloperoxidase. Diagnosis: **abnormal dihydrorhodamine** (flow cytometry) or negative nitroblue tetrazolium test.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'damage',
      title: 'What ROS damage',
      nodes: [
        { type: 'slide', n: 8, caption: 'ROS react with biomolecules: lipid peroxidation (initiation, propagation, termination; malondialdehyde) and DNA oxidation (8-hydroxyguanine).', identify: ['Lipid peroxidation chain reaction', 'Malondialdehyde = marker of oxidative stress', '8-hydroxyguanine'] },
        {
          type: 'table',
          head: ['Target', 'Damage', 'Consequences'],
          rows: [
            ['**Lipids** (polyunsaturated fatty acids in membranes)', '**Chain reaction**: a radical pulls H from a PUFA → lipid radical + O₂ → lipid peroxyl radical → steals H from the next PUFA', 'Altered **fluidity**, channels and membrane signaling proteins; ↑ **ion permeability**; toxic aldehydes (**4-hydroxynonenal**, **malondialdehyde**) form adducts and **crosslinks with proteins and DNA**'],
            ['**DNA**', 'Base oxidation (**8-oxoguanine**), abasic (AP) sites, adducts, **strand breaks**', '**Mutations → cancer initiation**; repair can **deplete energy** (NAD⁺/ATP; beyond: PARP), induces repair enzymes and **error-prone polymerases**'],
            ['**Proteins**', 'Oxidation of **Cys** (thiols → disulfides, sulfenic acids), **Met** (sulfoxide), **Tyr** (dityrosine, nitrotyrosine), **His**, **Trp**; carbonyls', 'Loss of enzyme function, aggregation, degradation'],
          ],
        },
        { type: 'slide', n: 12, caption: 'Summary of ROS-mediated cell injury: membrane peroxidation lets Ca²⁺ in, which damages mitochondria further; proteins and DNA are oxidized.', identify: ['Lipid peroxidation of membranes', 'Ca²⁺ influx → mitochondrial damage', 'Protein damage', 'DNA damage', 'Cell swelling'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why vitamin E stops the chain',
          text: '**α-Tocopherol** sits in the membrane and donates an H atom to a lipid peroxyl radical faster than the next PUFA can. The tocopheryl radical is stable (it does not propagate) and **vitamin C** regenerates vitamin E at the membrane surface. Vitamin E deficiency (fat malabsorption) → **hemolytic anemia**, spinocerebellar degeneration, posterior column signs (beyond).',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'defense',
      title: 'Antioxidant defenses',
      nodes: [
        { type: 'svg', title: 'The ROS cascade and its enzymes', svg: rosSvg },
        { type: 'slide', n: 14, caption: 'ROS defenses: compartmentation, SOD, catalase in peroxisomes, glutathione peroxidase with GSH, vitamin E and β-carotene in membranes, iron sequestration.', identify: ['SOD: 2 O₂•⁻ → H₂O₂ + O₂', 'Catalase (peroxisomes): 2 H₂O₂ → 2 H₂O + O₂', 'Glutathione peroxidase: H₂O₂ + 2 GSH → 2 H₂O + GSSG', 'Fe sequestration: ferritin, hemosiderin'] },
        { type: 'slide', n: 15, caption: '"VERY IMPORTANT": glutathione (Glu–Cys–Gly; the Cys thiol is the business end), glutathione peroxidase, and glutathione reductase driven by NADPH from the pentose phosphate pathway.', identify: ['GSH = γ-glutamyl-cysteinyl-glycine', 'Glutathione peroxidase (selenocysteine)', 'Glutathione reductase + NADPH', 'Pentose phosphate pathway'] },
        {
          type: 'table',
          title: 'Antioxidant enzymes (summary slide)',
          head: ['Enzyme', 'Reaction', 'Notes'],
          rows: [
            ['**Superoxide dismutase**', '2 O₂•⁻ + 2 H⁺ → H₂O₂ + O₂', 'Cu/Zn-SOD (cytosol; **SOD1 mutations → familial ALS**, beyond), Mn-SOD (mitochondria)'],
            ['**Catalase**', '2 H₂O₂ → 2 H₂O + O₂', 'Heme enzyme in **peroxisomes**'],
            ['**Glutathione peroxidase**', 'H₂O₂ → H₂O; lipid hydroperoxides → alcohols (uses 2 GSH)', '**Selenocysteine** at the active site (one of ~25 human selenoproteins)'],
            ['**Glutathione reductase**', 'GSSG + NADPH → 2 GSH', 'FAD (riboflavin) enzyme; needs **NADPH** from **G6PD**'],
            ['**Paraoxonase (PON1)**', 'Hydrolyzes **oxidized lipids**', 'Carried on **HDL**: part of HDL\'s anti-atherogenic action'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'G6PD deficiency: the "VERY IMPORTANT" link',
          text: 'Red cells have no mitochondria, so the **pentose phosphate pathway** is their only NADPH source. Without **G6PD**, oxidant stress (fava beans, **sulfa drugs, primaquine, dapsone, nitrofurantoin**, infection) depletes GSH → H₂O₂ oxidizes hemoglobin → **Heinz bodies** (denatured Hb) → splenic macrophages remove them → **bite cells**; **episodic hemolysis** (X-linked).',
          beyondLecture: true,
        },
        {
          type: 'list',
          title: 'Dietary/nonenzymatic antioxidants',
          items: [
            '**β-carotene**, **lycopene**, **vitamins A, C, E**.',
            '**N-acetylcysteine (NAC)** supplies cysteine to **regenerate glutathione** (acetaminophen overdose antidote; beyond).',
            '**Melatonin**, plant polyphenols (anthocyanins, flavonoids).',
            { text: 'Large trials of antioxidant supplements have generally **not** reduced cardiovascular disease or cancer; β-carotene supplements **increased** lung cancer in smokers.', beyondLecture: true },
          ],
        },
      ],
    },
    {
      id: 'disease',
      title: 'ROS in disease: smoking, atherosclerosis, ischemia–reperfusion',
      nodes: [
        {
          type: 'table',
          title: 'Smoking and the lungs',
          head: ['Mechanism', 'Result'],
          rows: [
            ['Smoke delivers **thousands of reactive chemicals** (including ROS) and **activates neutrophils and macrophages**', 'More ROS from the immune response'],
            ['**Direct damage** to lipids, proteins, DNA', 'Epithelial injury; mutations'],
            ['**Inflammatory amplification**: ↑ cytokines → more neutrophils', 'Chronic inflammation'],
            ['**Protease–antiprotease imbalance**: ROS **oxidize the reactive-site methionine of α1-antitrypsin** (beyond detail) → elastase unopposed', 'Elastin/collagen destruction → **emphysema** (centriacinar in smokers)'],
            ['**Ciliary dysfunction**', 'Poor mucus clearance → **chronic bronchitis**, infections'],
          ],
        },
        { type: 'slide', n: 22, caption: 'Atherosclerosis: LDL enters damaged endothelium, is oxidized, recruits monocytes; macrophages take up oxLDL and become foam cells; plaque grows, and rupture causes thrombosis.', identify: ['Damaged endothelium, adhesion molecules', 'LDL → oxLDL', 'Monocyte → macrophage → foam cell', 'Smooth muscle migration, fibrous cap', 'Thrombus'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why oxidized LDL makes foam cells',
          text: 'Native LDL is taken up by the **LDL receptor**, which is **down-regulated** when the cell has enough cholesterol, so cells don\'t overfill. **Oxidized LDL** is instead recognized by macrophage **scavenger receptors** (SR-A, CD36), which are **not** feedback-regulated. Macrophages keep eating oxLDL until they are stuffed with cholesteryl ester droplets = **foam cells** (fatty streak). They secrete cytokines and eventually die, releasing lipid into a growing necrotic core. **Small, dense LDL** stays longer in the intima and oxidizes most easily.',
        },
        { type: 'slide', n: 23, caption: 'Normal LDL vs oxidized LDL; small, dense LDL particles are most susceptible to oxidation and are taken up by scavenger receptors.', identify: ['Native LDL → LDL receptor', 'oxLDL → scavenger receptors (e.g., CD36)', 'Foam cell'] },
        { type: 'svg', title: 'Ischemia–reperfusion', svg: irSvg },
        { type: 'slide', n: 27, caption: 'Reopening an artery (e.g., primary PCI) salvages myocardium, but reperfusion injury adds to final infarct size; preventing it would shrink the infarct further.', identify: ['Ischemic time vs reperfusion time', 'Infarction due to ischemic injury', 'Infarction due to reperfusion injury', 'Area at risk'] },
        {
          type: 'list',
          title: 'Complications of reperfusion',
          items: [
            '**ROS generation** → cell damage, inflammation, death.',
            '**Ca²⁺ influx** → **hypercontraction** of myofibrils (contraction-band necrosis on histology; beyond).',
            '**Leakage** from vessels already damaged by ischemia (hemorrhagic transformation in stroke; beyond).',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: '"Leading cause of death"?',
          text: 'Slide 25 says myocardial ischemia–reperfusion injury is "the leading cause of death in patients with cardiovascular disease." The point it supports is real: reperfusion injury is estimated to account for a substantial share (up to about half in some estimates) of **final infarct size** after a successfully opened artery. But **ischemic heart disease itself** (atherosclerotic MI) is the leading cause of death; reperfusion injury is a contributor to how much heart is lost, not a separate leading cause.',
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which reactive species is the most reactive and has the shortest half-life?',
      choices: [
        { text: 'Hydrogen peroxide', why: 'Minutes; diffusible.' },
        { text: 'Superoxide', why: 'Microseconds.' },
        { text: 'Hydroxyl radical', why: 'Correct. Nanoseconds.' },
        { text: 'Nitric oxide', why: 'Seconds.' },
        { text: 'Peroxynitrite', why: 'Milliseconds.' },
      ],
      answer: 2,
      explanation: 'Reactivity is inversely related to longevity.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'The Fenton reaction produces the hydroxyl radical from:',
      choices: [
        { text: 'Superoxide and NO', why: 'Peroxynitrite.' },
        { text: 'H₂O₂ and Fe²⁺ (or Cu⁺)', why: 'Correct.' },
        { text: 'H₂O₂ and Cl⁻', why: 'Myeloperoxidase → HOCl.' },
        { text: 'O₂ and NADPH', why: 'NADPH oxidase → superoxide.' },
        { text: 'Two superoxides', why: 'SOD → H₂O₂.' },
      ],
      answer: 1,
      explanation: 'Free iron/copper overload (hemochromatosis, Wilson) drives it.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'The main endogenous source of superoxide in most cells is:',
      choices: [
        { text: 'Peroxisomal catalase', why: 'Removes H₂O₂.' },
        { text: 'Electron leak from the mitochondrial electron transport chain (CoQ)', why: 'Correct.' },
        { text: 'Glutathione reductase', why: 'An antioxidant enzyme.' },
        { text: 'Lysosomal hydrolases', why: 'No.' },
        { text: 'Ribosomes', why: 'No.' },
      ],
      answer: 1,
      explanation: 'The CoQ semiquinone hands a single electron to O₂.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which enzyme converts superoxide to hydrogen peroxide?',
      choices: [
        { text: 'Catalase', why: 'H₂O₂ → H₂O + O₂.' },
        { text: 'Superoxide dismutase', why: 'Correct.' },
        { text: 'Glutathione peroxidase', why: 'Removes H₂O₂.' },
        { text: 'Myeloperoxidase', why: 'Makes HOCl.' },
        { text: 'Xanthine oxidase', why: 'Makes superoxide.' },
      ],
      answer: 1,
      explanation: 'Dismutation: 2 O₂•⁻ + 2 H⁺ → H₂O₂ + O₂.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Glutathione peroxidase requires which trace element at its active site?',
      choices: [
        { text: 'Zinc', why: 'Cu/Zn-SOD.' },
        { text: 'Manganese', why: 'Mitochondrial SOD.' },
        { text: 'Selenium (selenocysteine)', why: 'Correct.' },
        { text: 'Iron (heme)', why: 'Catalase.' },
        { text: 'Molybdenum', why: 'Xanthine oxidase.' },
      ],
      answer: 2,
      explanation: 'One of ~25 human selenoproteins.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Reduced glutathione is regenerated from GSSG by glutathione reductase using electrons from:',
      choices: [
        { text: 'NADH from glycolysis', why: 'Wrong cofactor.' },
        { text: 'NADPH from the pentose phosphate pathway', why: 'Correct.' },
        { text: 'FADH₂ from the TCA cycle', why: 'No.' },
        { text: 'Ascorbate', why: 'No.' },
        { text: 'Ubiquinol', why: 'No.' },
      ],
      answer: 1,
      explanation: 'G6PD is the rate-limiting NADPH source.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which amino acid supplies glutathione\'s reactive thiol?',
      choices: [
        { text: 'Glutamate', why: 'γ-linked to Cys.' },
        { text: 'Glycine', why: 'C-terminal.' },
        { text: 'Cysteine', why: 'Correct.' },
        { text: 'Methionine', why: 'Not in GSH.' },
        { text: 'Serine', why: 'No thiol.' },
      ],
      answer: 2,
      explanation: 'GSH = γ-Glu-Cys-Gly.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Malondialdehyde levels in plasma are used as a marker of:',
      choices: [
        { text: 'DNA oxidation', why: '8-oxoguanine.' },
        { text: 'Lipid peroxidation', why: 'Correct.' },
        { text: 'Protein carbonylation', why: 'Separate marker.' },
        { text: 'Glycation', why: 'AGEs.' },
        { text: 'Antioxidant capacity', why: 'No.' },
      ],
      answer: 1,
      explanation: 'MDA is an end product of PUFA peroxidation.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'In the neutrophil phagosome, myeloperoxidase produces:',
      choices: [
        { text: 'Superoxide from O₂', why: 'NADPH oxidase.' },
        { text: 'Hypochlorous acid from H₂O₂ and Cl⁻', why: 'Correct.' },
        { text: 'Nitric oxide', why: 'iNOS.' },
        { text: 'H₂O₂ from superoxide', why: 'SOD.' },
        { text: 'Water from H₂O₂', why: 'Catalase.' },
      ],
      answer: 1,
      explanation: 'Bleach; MPO gives pus its green color (beyond).',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Peroxynitrite forms when:',
      choices: [
        { text: 'NO reacts with superoxide', why: 'Correct.' },
        { text: 'H₂O₂ reacts with Fe²⁺', why: 'Fenton → •OH.' },
        { text: 'Ozone reacts with water', why: 'No.' },
        { text: 'Chloride reacts with H₂O₂', why: 'HOCl.' },
        { text: 'Two NO molecules combine', why: 'No.' },
      ],
      answer: 0,
      explanation: 'NO• + O₂•⁻ → ONOO⁻ (RNS).',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Smoking contributes to emphysema through oxidative inactivation of:',
      choices: [
        { text: 'Neutrophil elastase', why: 'That is the attacker.' },
        { text: 'α1-Antitrypsin', why: 'Correct.' },
        { text: 'Surfactant protein B', why: 'No.' },
        { text: 'CFTR', why: 'No.' },
        { text: 'Collagen', why: 'Substrate.' },
      ],
      answer: 1,
      explanation: 'Protease–antiprotease imbalance.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which HDL-associated enzyme degrades oxidized lipids and contributes to HDL\'s anti-atherogenic effect?',
      choices: [
        { text: 'Lipoprotein lipase', why: 'Capillary TG hydrolysis.' },
        { text: 'Paraoxonase (PON1)', why: 'Correct.' },
        { text: 'CETP', why: 'Lipid exchange.' },
        { text: 'HMG-CoA reductase', why: 'Cholesterol synthesis.' },
        { text: 'Catalase', why: 'Peroxisomal.' },
      ],
      answer: 1,
      explanation: 'From the antioxidant-enzyme summary slide.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 3-year-old boy has had recurrent liver abscesses and pneumonias with Staphylococcus aureus and Aspergillus. His neutrophils fail to oxidize dihydrorhodamine on flow cytometry. Which enzyme is deficient?',
      choices: [
        { text: 'Myeloperoxidase', why: 'Usually mild; DHR normal.' },
        { text: 'NADPH oxidase', why: 'Correct. CGD.' },
        { text: 'Superoxide dismutase', why: 'No.' },
        { text: 'Glutathione peroxidase', why: 'No.' },
        { text: 'G6PD', why: 'Severe G6PD can mimic, but hemolysis dominates.' },
      ],
      answer: 1,
      explanation: 'No respiratory burst; catalase-positive organisms.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A 24-year-old man of Mediterranean descent develops dark urine and jaundice 2 days after starting TMP-SMX. Smear shows bite cells; supravital stain shows Heinz bodies. Which step failed?',
      choices: [
        { text: 'Production of NADPH to keep glutathione reduced', why: 'Correct. G6PD deficiency.' },
        { text: 'Superoxide production by NADPH oxidase', why: 'No.' },
        { text: 'Heme synthesis', why: 'No.' },
        { text: 'Glycolytic ATP production', why: 'PK deficiency.' },
        { text: 'Spectrin assembly', why: 'Spherocytosis.' },
      ],
      answer: 0,
      explanation: 'Oxidant drug → GSH depletion → Hb oxidation.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 52-year-old man with bronze skin, diabetes and cirrhosis has transferrin saturation 85% and ferritin 3,200 ng/mL. By what mechanism does the excess iron injure his hepatocytes?',
      choices: [
        { text: 'Iron inhibits catalase directly', why: 'No.' },
        { text: 'Free Fe²⁺ catalyzes the Fenton reaction, turning H₂O₂ into hydroxyl radicals that peroxidize membranes', why: 'Correct.' },
        { text: 'Iron blocks the urea cycle', why: 'No.' },
        { text: 'Iron activates LPL', why: 'No.' },
        { text: 'Iron chelates glutathione', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Hereditary hemochromatosis (HFE C282Y).',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 60-year-old man with an anterior STEMI has his LAD opened by PCI 3 hours after symptom onset. Despite restored flow, troponin peaks higher than expected and MRI shows extra necrosis with contraction bands. What is the most important mechanism?',
      choices: [
        { text: 'Embolized platelets only', why: 'Partial at most.' },
        { text: 'A burst of ROS (ETC, xanthine oxidase, neutrophils) plus Ca²⁺ overload when O₂ returns to ischemic myocytes', why: 'Correct. Reperfusion injury.' },
        { text: 'Hypoglycemia', why: 'No.' },
        { text: 'Vitamin K deficiency', why: 'No.' },
        { text: 'Hyperkalemia from PCI contrast', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Contraction-band necrosis = reperfusion hallmark.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'During ischemia, which change sets up xanthine oxidase to produce superoxide when blood flow returns?',
      choices: [
        { text: 'ATP is degraded to hypoxanthine and xanthine dehydrogenase is converted to xanthine oxidase', why: 'Correct.' },
        { text: 'Glycogen accumulates', why: 'It is consumed.' },
        { text: 'Catalase is overexpressed', why: 'No.' },
        { text: 'NADPH oxidase is lost', why: 'No.' },
        { text: 'pH rises', why: 'Falls.' },
      ],
      answer: 0,
      explanation: 'On reperfusion O₂ is the XO electron acceptor → O₂•⁻.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 45-year-old with long-standing fat malabsorption from chronic pancreatitis has ataxia, loss of vibration and position sense, and mild hemolytic anemia. Which antioxidant is deficient, and what does it normally protect?',
      choices: [
        { text: 'Vitamin C; collagen', why: 'Scurvy.' },
        { text: 'Vitamin E; polyunsaturated lipids in membranes from peroxidation', why: 'Correct.' },
        { text: 'Selenium; thyroid hormone', why: 'Partial; not this picture.' },
        { text: 'Vitamin A; rhodopsin', why: 'Night blindness.' },
        { text: 'Vitamin K; clotting factors', why: 'Bleeding.' },
      ],
      answer: 1,
      explanation: 'Fat-soluble E breaks lipid peroxidation chains.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 38-year-old smoker has dyspnea and basal-predominant panacinar emphysema. Which test is most important, and why does smoking worsen his disease?',
      choices: [
        { text: 'Sweat chloride; smoke blocks CFTR', why: 'CF, not emphysema.' },
        { text: 'Serum α1-antitrypsin level; oxidants inactivate his already-low AAT, unleashing elastase', why: 'Correct.' },
        { text: 'Ceruloplasmin; copper accumulates', why: 'Wilson.' },
        { text: 'Ferritin; iron overload', why: 'No.' },
        { text: 'Lipid panel; LDL oxidation', why: 'No.' },
      ],
      answer: 1,
      explanation: 'AAT deficiency: panacinar, lower lobes, early onset.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A macrophage in a coronary intima keeps accumulating cholesteryl ester droplets even though it is already full of cholesterol. Why does feedback inhibition fail?',
      choices: [
        { text: 'Its LDL receptors cannot be down-regulated', why: 'They can.' },
        { text: 'It takes up oxidized LDL via scavenger receptors, which are not regulated by cellular cholesterol', why: 'Correct.' },
        { text: 'It lacks HMG-CoA reductase', why: 'Irrelevant.' },
        { text: 'It secretes LPL', why: 'No.' },
        { text: 'It lacks lysosomes', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Unregulated oxLDL uptake → foam cell.',
      omm: false,
    },
  ],
}
