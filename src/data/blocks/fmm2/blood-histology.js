// Source: FMM2/Histology.zip › Blood_Histology_Fall_2026_August_27_11am.pdf — Edward Friedlander (PDF author field: Eduardo Garcia) (77 pages)
// Content marked beyondLecture is board-standard material not on the slides.
// Photos of injuries, people and cartoons intentionally not reproduced.

const wbcSvg = `
<svg viewBox="0 0 680 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The five white cells on a blood smear, drawn schematically next to a red cell for scale, in order of abundance. Neutrophil: 3 to 5 lobed nucleus, pale pink fine granules, 40 to 70 percent. Lymphocyte: round dark nucleus filling the cell with a thin blue rim, 20 to 40 percent. Monocyte: largest, kidney-shaped nucleus with lacy chromatin and gray-blue foamy cytoplasm, 2 to 10 percent. Eosinophil: bilobed nucleus and large orange-red granules, 1 to 4 percent. Basophil: dark purple granules hiding the nucleus, under 1 percent">
<style>
.wb-t{fill:var(--ink);font-size:13px;font-weight:700}
.wb-n{fill:var(--ink);font-size:12px;font-weight:700}
.wb-s{fill:var(--muted);font-size:11px}
</style>
<text class="wb-t" x="340" y="18" text-anchor="middle">Leukocytes on a smear (most → least common: "Never Let Monkeys Eat Bananas")</text>
<g>
<circle cx="70" cy="90" r="36" fill="#f6d7e3" stroke="var(--ink)"/>
<g fill="#5b2a86"><ellipse cx="54" cy="80" rx="10" ry="8"/><ellipse cx="74" cy="72" rx="9" ry="8"/><ellipse cx="86" cy="92" rx="9" ry="8"/><ellipse cx="66" cy="104" rx="10" ry="8"/></g>
<path d="M60,84 L70,76 M80,80 L84,86 M80,100 L72,102" stroke="#5b2a86" stroke-width="2"/>
<text class="wb-n" x="70" y="148" text-anchor="middle">Neutrophil</text>
<text class="wb-s" x="70" y="162" text-anchor="middle">40–70%</text>
<text class="wb-s" x="70" y="178" text-anchor="middle">3–5 lobes; fine</text>
<text class="wb-s" x="70" y="192" text-anchor="middle">pale pink granules</text>
</g>
<g>
<circle cx="200" cy="90" r="26" fill="#bcd3f2" stroke="var(--ink)"/>
<circle cx="200" cy="90" r="22" fill="#3b2a7a"/>
<text class="wb-n" x="200" y="148" text-anchor="middle">Lymphocyte</text>
<text class="wb-s" x="200" y="162" text-anchor="middle">20–40%</text>
<text class="wb-s" x="200" y="178" text-anchor="middle">round dark nucleus,</text>
<text class="wb-s" x="200" y="192" text-anchor="middle">thin blue rim</text>
<text class="wb-s" x="200" y="206" text-anchor="middle">(large granular = NK)</text>
</g>
<g>
<circle cx="340" cy="90" r="44" fill="#c9cfdc" stroke="var(--ink)"/>
<path d="M310,78 Q312,56 340,58 Q366,60 368,82 Q360,96 344,90 Q330,96 334,112 Q312,110 310,78 Z" fill="#6a4fa0"/>
<circle cx="356" cy="112" r="3" fill="var(--paper)"/><circle cx="364" cy="102" r="2.5" fill="var(--paper)"/><circle cx="322" cy="122" r="2.5" fill="var(--paper)"/>
<text class="wb-n" x="340" y="148" text-anchor="middle">Monocyte</text>
<text class="wb-s" x="340" y="162" text-anchor="middle">2–10% · largest</text>
<text class="wb-s" x="340" y="178" text-anchor="middle">kidney-shaped nucleus,</text>
<text class="wb-s" x="340" y="192" text-anchor="middle">"fishnet" chromatin,</text>
<text class="wb-s" x="340" y="206" text-anchor="middle">foamy gray-blue cytoplasm</text>
</g>
<g>
<circle cx="480" cy="90" r="36" fill="#f6c9b8" stroke="var(--ink)"/>
<g fill="#e2582f"><circle cx="470" cy="66" r="4"/><circle cx="486" cy="64" r="4"/><circle cx="498" cy="74" r="4"/><circle cx="504" cy="90" r="4"/><circle cx="496" cy="108" r="4"/><circle cx="480" cy="116" r="4"/><circle cx="462" cy="112" r="4"/><circle cx="478" cy="98" r="4"/><circle cx="490" cy="84" r="4"/></g>
<ellipse cx="462" cy="82" rx="12" ry="10" fill="#4a2a7a"/><ellipse cx="482" cy="80" rx="0" ry="0"/><ellipse cx="460" cy="100" rx="11" ry="9" fill="#4a2a7a"/>
<text class="wb-n" x="480" y="148" text-anchor="middle">Eosinophil</text>
<text class="wb-s" x="480" y="162" text-anchor="middle">1–4%</text>
<text class="wb-s" x="480" y="178" text-anchor="middle">bilobed nucleus,</text>
<text class="wb-s" x="480" y="192" text-anchor="middle">big orange-red granules</text>
<text class="wb-s" x="480" y="206" text-anchor="middle">(MBP; worms, allergy)</text>
</g>
<g>
<circle cx="610" cy="90" r="32" fill="#d9c9ee" stroke="var(--ink)"/>
<ellipse cx="610" cy="90" rx="16" ry="14" fill="#6a4fa0" opacity="0.6"/>
<g fill="#2b1650"><circle cx="596" cy="74" r="5"/><circle cx="614" cy="70" r="5"/><circle cx="628" cy="82" r="5"/><circle cx="624" cy="102" r="5"/><circle cx="606" cy="108" r="5"/><circle cx="592" cy="96" r="5"/><circle cx="610" cy="90" r="5"/></g>
<text class="wb-n" x="610" y="148" text-anchor="middle">Basophil</text>
<text class="wb-s" x="610" y="162" text-anchor="middle">&lt;1%</text>
<text class="wb-s" x="610" y="178" text-anchor="middle">dark purple granules</text>
<text class="wb-s" x="610" y="192" text-anchor="middle">obscure the nucleus</text>
<text class="wb-s" x="610" y="206" text-anchor="middle">(heparin, histamine)</text>
</g>
<circle cx="80" cy="244" r="13" fill="#e9a0a0" stroke="var(--ink)"/><circle cx="80" cy="244" r="5" fill="#f4caca"/>
<text class="wb-s" x="100" y="240">RBC ≈ 7.5–8 µm with central pallor (biconcave): use it as a ruler.</text>
<text class="wb-s" x="100" y="256">Small lymphocyte ≈ RBC size; monocyte 2–3× RBC; platelets are 1–4 µm fragments.</text>
</svg>`

export default {
  summary: [
    '**RBCs** are **~8 µm, anucleate biconcave disks** packed with **hemoglobin**: small enough to put Hb near the surface and fold through capillaries, big enough to be worth making. A **spectrin–ankyrin** cytoskeleton keeps the shape; they live **~120 days**. **Reticulocytes** (new RBCs with residual RNA; larger, bluish) are ~1%; **>1.5%** means increased production (bleeding, hemolysis). **Hematocrit**: men 40–50%, women 35–45%.',
    '**Plasma** = liquid of **unclotted** blood; **serum** = liquid after **clotting** (no fibrinogen/clotting factors). Spun blood: plasma on top, thin **buffy coat** (WBCs + platelets), RBCs below.',
    '**All leukocytes** share **primary (azurophilic) granules** (modified **lysosomes**). **Granulocytes** add **specific granules**: **neutrophil** (lactoferrin, lysozyme, collagenase, alkaline phosphatase; kill with "acid and lye grenades"; **NETs**; apoptosis ~72 h; most are marginated), **eosinophil** (**major basic protein**; worms, allergy; **Charcot-Leyden crystals**), **basophil** (**heparin, histamine**; IgE receptors; like mast cells but circulating).',
    '**Agranulocytes:** **lymphocytes** (small = mostly T, some B, ~90%; **large granular** = mostly **NK**, ~10%) and **monocytes** (largest; **kidney-shaped nucleus**, lacy chromatin, foamy cytoplasm; become tissue macrophages and dendritic cells). **Plasma cells are not normal blood cells.**',
    '**Platelets** are **1–4 µm anucleate fragments** (~10-day life): peripheral **hyalomere** with a **microtubule ring** (shape), central **granulomere** with **dense (δ) granules** (ADP, serotonin, Ca²⁺, ATP), **α-granules** (PDGF, vWF, fibrinogen, factor V…) and lysosomes; **open canalicular system** for rapid release; actin–myosin for **clot retraction**. Sequence: **adhesion** (collagen, vWF) → **activation** (TXA₂; stellate) → **aggregation** → **release** → retraction.',
  ],
  sections: [
    {
      id: 'rbc',
      title: 'Red blood cells: built for gas exchange',
      nodes: [
        { type: 'slide', n: 4, caption: 'A blood smear: red blood cells, a lymphocyte, neutrophil, eosinophil and platelets.', identify: ['Red blood cells', 'Lymphocyte', 'Neutrophil', 'Eosinophil', 'Platelets'] },
        {
          type: 'table',
          title: 'Design features and why they make sense',
          head: ['Feature', 'Reason'],
          rows: [
            ['Hemoglobin (heme = porphyrin + Fe, borrowed from cytochrome chemistry)', 'Carries **O₂ and CO₂**, loading and unloading at the right times'],
            ['Hb packaged **inside cells**', 'Easier to protect; free Hb would damage tissues (and be filtered by the kidney; beyond)'],
            ['**~8 µm** diameter (≈ a resting nucleus)', 'Small enough that all Hb is near the surface; big enough to justify making each from a nucleated precursor'],
            ['**Biconcave disk**', 'More surface for exchange; can **fold double** to squeeze through capillaries no wider than itself'],
            ['**No nucleus** (ejected before release)', 'Lighter, more room for Hb → greater aerobic capacity than animals with nucleated RBCs (birds, reptiles)'],
            ['**Spectrin–ankyrin** cytoskeleton; **glycophorin** outside', 'Keeps the shape; glycophorin\'s negative charge keeps RBCs from sticking together'],
          ],
        },
        { type: 'slide', n: 12, caption: 'False-color EM: RBCs folding to pass through capillaries barely wider than themselves.', identify: ['Capillary lumen', 'Endothelial cell', 'Deformed RBC'] },
        { type: 'slide', n: 30, caption: 'The spectrin–ankyrin skeleton viewed from inside the RBC membrane; glycophorin projects outward.', identify: ['Spectrin network', 'Ankyrin', 'Band 3 / glycophorin', 'Actin junctions'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Cytoskeleton defects (beyond lecture)',
          text: 'Mutations in **spectrin, ankyrin, band 3 or protein 4.2** cause **hereditary spherocytosis** (AD): RBCs lose membrane, become **spheres without central pallor**, are trapped by the **spleen** → hemolysis, splenomegaly, ↑ **MCHC**, positive osmotic fragility/EMA binding. Treatment: splenectomy in severe cases.',
          beyondLecture: true,
        },
        {
          type: 'list',
          title: 'Numbers to know',
          items: [
            '**Hematocrit**: men **40–50%**, women **35–45%**; newborns higher, young children lower. Viscosity becomes a problem above ~**55%**.',
            'RBC lifespan **~120 days** (old cells removed; spare capacity for a big bleed).',
            '**Reticulocytes**: in their first ~24 h out of the marrow, new RBCs are slightly **larger**, less biconcave and **bluish/purple** (residual **RNA**); normally ~1%; **>1.5% → ask why** (hemorrhage, hemolysis).',
          ],
        },
        { type: 'slide', n: 28, caption: 'Polychromatophilic (bluish, larger) young red cells on routine stain (left) and reticulocytes with precipitated RNA on supravital stain (right).', identify: ['Polychromatophilic RBC', 'Reticulocyte (supravital stain)'] },
        {
          type: 'list',
          title: 'Smears vs sections',
          items: [
            'A **smear** is a drop of blood spread on glass: **best cell detail** (blood and marrow cytology).',
            'A **section** is a few-µm slice of paraffin-embedded tissue: shows **relationships among cells** (architecture).',
          ],
        },
        { type: 'slide', n: 31, caption: 'Spun blood: plasma (or serum, if clotted) on top, buffy coat (white cells and platelets), red cells at the bottom.', identify: ['Plasma', 'Buffy coat (leukocytes + platelets)', 'Erythrocytes'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Plasma vs serum',
          text: '**Plasma** = the liquid portion of **anticoagulated** blood (contains fibrinogen and all clotting factors). **Serum** = the liquid left after blood **has clotted**: the same minus **fibrinogen** and consumed factors (and plus things platelets released, e.g., more K⁺; beyond). Coagulation tests (PT/aPTT) need **citrated plasma**; most chemistry uses **serum**. The opposite of both is the **formed elements**.',
        },
      ],
    },
    {
      id: 'wbc',
      title: 'Leukocytes',
      nodes: [
        { type: 'svg', title: 'The five leukocytes', svg: wbcSvg },
        {
          type: 'list',
          title: 'Terminology traps',
          items: [
            '"**Granulocytes**" and "**polymorphonuclear leukocytes**" both mean neutrophils, eosinophils and basophils, yet clinicians often say "PMN" to mean **neutrophils only**.',
            '"**Agranulocytes**" (lymphocytes, monocytes) is misleading: they also have primary granules.',
            '**Plasma cells are not white blood cells**: they are not in circulating blood in health.',
          ],
        },
        {
          type: 'p',
          text: 'All white cells share a lineage, so they share a weapon: **primary (azurophilic) granules**, which are **modified lysosomes** full of digestive enzymes. They stain **purplish-red** (rich in mucopolysaccharides) but are often hard to see in mature cells. **Granulocytes** additionally carry **specific (secondary) granules** that define their type.',
        },
        { type: 'slide', n: 35, caption: 'Neutrophil, eosinophil and basophil on smear; EM of an eosinophil shows specific (s) and azurophilic (a) granules.', identify: ['Neutrophil', 'Eosinophil', 'Basophil', 's = specific granule', 'a = azurophilic granule'] },
        {
          type: 'table',
          title: 'Neutrophil granules',
          head: ['Azurophilic (primary)', 'Specific (secondary)'],
          rows: [
            ['**Myeloperoxidase**, **elastase**, cathepsins, cationic antibacterial proteins (defensins; beyond), lysozyme, collagenase, acid hydrolases (acid phosphatase, β-glucuronidase, etc.)', '**Lactoferrin**, lysozyme, collagenase, **alkaline phosphatase**, very alkaline non-enzyme proteins'],
            ['"Acid grenades" (lysosomal, H₂O₂-rich)', '"Lye grenades" (alkaline)'],
          ],
        },
        { type: 'slide', n: 38, caption: 'Neutrophil on EM, stained to darken its H₂O₂-rich azurophilic granules.', identify: ['Multilobed nucleus', 'Dark azurophilic granules', 'Paler specific granules'] },
        {
          type: 'list',
          title: 'Neutrophil behavior',
          items: [
            'Respond to **chemotaxis** by **rolling** on the vessel wall, then **diapedesis** (transmigration) into tissue.',
            'Most mature neutrophils **cling to vessel walls (marginated pool)** rather than circulate; **stress hormones** (epinephrine, cortisol) release them → neutrophilia without infection (beyond detail).',
            'They **die by apoptosis ~72 h** after release, even unused.',
            'Marrow holds about **3 neutrophil precursors for every red cell precursor** (M:E ratio ~3:1).',
            '**Neutrophil extracellular traps (NETs)**: neutrophils can sacrifice themselves, casting out **chromatin** (DNA + histones + granule proteins) to entangle bacteria and fungi.',
          ],
        },
        { type: 'slide', n: 43, caption: 'Neutrophil extracellular traps: a neutrophil releases its chromatin as a web that traps microbes.', identify: ['Activated neutrophil', 'Extruded chromatin web', 'Trapped microbes'] },
        {
          type: 'table',
          title: 'Eosinophils, basophils and mast cells',
          head: ['', '**Eosinophil**', '**Basophil**', '**Mast cell** ("tissue basophil")'],
          rows: [
            ['Specific granules', '**Major basic protein** (arginine-rich), eosinophil cationic protein, peroxidase (beyond)', '**Heparin**, **histamine**, peroxidase', 'Histamine, heparin, **lots of tryptase**; also make **leukotriene C₄**'],
            ['Nucleus', '**Bilobed**', 'Lobed, hidden by granules', 'Round'],
            ['Location', 'Blood; abundant in **gut lining** and tissues', '**Circulating**, continuously replenished', '**Fixed** in connective tissue; long-lived'],
            ['Role', '**Kill worms** (mob schistosome eggs), allergy', 'Crowd **tick bites**; "nobody knows what basophils do"', 'Type I hypersensitivity'],
            ['Receptors', 'IgE (low), IL-5 driven (beyond)', '**IgE receptor** (FcεRI)', '**IgE receptor**'],
          ],
        },
        { type: 'slide', n: 44, caption: 'Eosinophil: bilobed nucleus and large orange-red specific granules containing major basic protein.', identify: ['Bilobed nucleus', 'Eosinophilic granules'] },
        { type: 'slide', n: 47, caption: 'Eosinophil granules on EM contain crystalline cores; Charcot-Leyden crystals are slender, bipyramidal crystals seen by light microscopy.', identify: ['Granule crystalloid core', 'Charcot-Leyden crystal'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Granule cores vs Charcot-Leyden crystals',
          text: 'The lecture links the crystalline cores of eosinophil granules to **Charcot-Leyden crystals**. They are different proteins: the granule core is **major basic protein**, while Charcot-Leyden crystals are made of **galectin-10**, a **cytoplasmic** eosinophil (and basophil) protein that crystallizes when the cells break down. Either way, Charcot-Leyden crystals in sputum, sinus mucus or stool point to **eosinophil-rich** processes: asthma, allergic fungal sinusitis, parasites.',
          beyondLecture: true,
        },
        { type: 'slide', n: 48, caption: 'Eosinophils in a nasal sinus of an allergic patient, with Charcot-Leyden crystals.', identify: ['Eosinophils', 'Charcot-Leyden crystals'] },
        { type: 'slide', n: 52, caption: 'Basophils vs mast cells: round circulating cells vs round-to-spindled fixed connective tissue cells.', identify: ['Basophil (blood)', 'Mast cells (tissue)'] },
        { type: 'slide', n: 53, caption: 'Lymphocytes: the small lymphocyte (mostly T, some B) and the large granular lymphocyte (mostly NK cells).', identify: ['Small lymphocyte: thin rim of cytoplasm', 'Large granular lymphocyte: visible granules'] },
        { type: 'slide', n: 56, caption: 'Monocytes: large cells with kidney-shaped nuclei, fishnet chromatin and foamy cytoplasm.', identify: ['Indented nucleus', 'Lacy chromatin', 'Foamy gray-blue cytoplasm'] },
        {
          type: 'table',
          title: 'Telling a monocyte from a large lymphocyte',
          head: ['', 'Monocyte', 'Large lymphocyte'],
          rows: [
            ['Nucleus', 'Big **dent** (kidney shape)', 'Round or slightly indented'],
            ['Chromatin', '**Fishnet / lacy**', 'Denser clumps'],
            ['Cytoplasm', '**Foamy / vacuolated**, gray-blue', 'Clear blue; granular if NK'],
          ],
        },
      ],
    },
    {
      id: 'platelets',
      title: 'Platelets',
      nodes: [
        { type: 'slide', n: 59, caption: 'Platelets in a smear of anticoagulated blood: small purple fragments between RBCs.', identify: ['Platelets', 'RBCs'] },
        { type: 'slide', n: 62, caption: 'Platelet EM: the peripheral clear hyalomere contains a ring of microtubules that keeps the disk shape; the central granulomere holds granules.', identify: ['Microtubule ring (red arrows)', 'Hyalomere', 'Granulomere'] },
        { type: 'slide', n: 66, caption: 'Platelet granules look alike on EM: dense (δ), α, and lysosomes (λ); open canalicular system and glycogen.', identify: ['Granules', 'Glycogen granules', 'Microtubules', 'Open canalicular system'] },
        {
          type: 'table',
          title: 'Platelet anatomy',
          head: ['Component', 'Contents/role'],
          rows: [
            ['**Hyalomere** (clear periphery)', '**Microtubule ring** maintains the disk and lets it change shape fast; actin/myosin'],
            ['**Granulomere** (center)', 'Granules, mitochondria, glycogen (fuel for ~**10-day** life), a little RER and Golgi'],
            ['**Dense (δ) granules**', '**ADP, serotonin, Ca²⁺, ATP**'],
            ['**α-granules**', '**PDGF, vWF, fibrinogen (factor I), factor V**, platelet factor 4 and many others'],
            ['Lysosomes (λ)', 'Hydrolases'],
            ['**Open canalicular system**', 'Surface-connected channels to **squirt granule contents** out quickly'],
            ['Surface coat', 'Sticky glycoproteins (GP Ib, GP IIb/IIIa) and glycosaminoglycans; **no nucleus**'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'α-granule contents',
          text: 'Slide 66 calls α-granules "azurophilic" and lists factors **VII and XII** among their contents. The well-established α-granule cargo is **fibrinogen, factor V, vWF, PDGF, platelet factor 4**, factor XI and XIII, thrombospondin and P-selectin; factors **VII and XII** are essentially **plasma** proteins made by the liver. Boards: **δ = ADP, Ca²⁺, serotonin**; **α = vWF, fibrinogen, factor V, PDGF**. (Gray platelet syndrome = absent α-granules.)',
          beyondLecture: true,
        },
        {
          type: 'list',
          title: 'Platelet response sequence',
          ordered: true,
          items: [
            '**Adhesion**: exposed subendothelial **collagen and vWF** grab a few platelets, covering the area that normally inhibits platelets (intact endothelium makes NO and prostacyclin; beyond).',
            '**Activation**: bound to collagen (or thrombin), platelets change surface, become sticky to **fibrinogen**, and shoot spikes (**stellate**). Largely mediated by **thromboxane A₂**, also a vasoconstrictor.',
            '**Aggregation** (agglutination): more platelets join the pile.',
            '**Release reaction**: granule contents are disgorged, promoting the clotting cascade → **fibrin** seals the plug.',
            '**Clot retraction**: after a few hours, granulomere **actin and myosin** contract, shrinking and strengthening the clot.',
          ],
        },
        { type: 'slide', n: 72, caption: 'Activated platelets become stellate, shooting spikes in every direction.', identify: ['Resting discoid platelets', 'Activated spiky platelets'] },
        { type: 'slide', n: 76, caption: 'Clot retraction: platelet actin and myosin contract the fibrin clot, reducing its size.', identify: ['Fibrin clot containing platelets', 'Retracted clot'] },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'The biconcave shape of the erythrocyte primarily serves to:',
      choices: [
        { text: 'Store a nucleus', why: 'Anucleate.' },
        { text: 'Maximize surface for gas exchange and allow folding through capillaries', why: 'Correct.' },
        { text: 'Make antibodies', why: 'Plasma cells.' },
        { text: 'Increase cell volume', why: 'No.' },
        { text: 'Bind fibrinogen', why: 'Platelets.' },
      ],
      answer: 1,
      explanation: 'Hb near the surface; deformable.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which protein network maintains RBC shape from the inside of the membrane?',
      choices: [
        { text: 'Keratin', why: 'Epithelia.' },
        { text: 'Spectrin–ankyrin', why: 'Correct.' },
        { text: 'Collagen', why: 'ECM.' },
        { text: 'Tubulin ring', why: 'Platelets.' },
        { text: 'Glycophorin', why: 'Outer surface glycoprotein.' },
      ],
      answer: 1,
      explanation: 'Defects → hereditary spherocytosis.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Serum differs from plasma in that serum lacks:',
      choices: [
        { text: 'Albumin', why: 'Present in both.' },
        { text: 'Fibrinogen and consumed clotting factors', why: 'Correct.' },
        { text: 'Glucose', why: 'Present.' },
        { text: 'Water', why: 'No.' },
        { text: 'Immunoglobulins', why: 'Present.' },
      ],
      answer: 1,
      explanation: 'Serum = after clotting.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'A reticulocyte count above about 1.5% suggests:',
      choices: [
        { text: 'Normal turnover', why: '~1%.' },
        { text: 'Increased RBC production, as after hemorrhage or hemolysis', why: 'Correct.' },
        { text: 'Marrow failure', why: 'Low retics.' },
        { text: 'Iron overload', why: 'No.' },
        { text: 'Leukemia only', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Retics carry residual RNA.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'All leukocytes share which granule type, a modified lysosome?',
      choices: [
        { text: 'Specific granules', why: 'Lineage-specific.' },
        { text: 'Primary (azurophilic) granules', why: 'Correct.' },
        { text: 'Dense granules', why: 'Platelets.' },
        { text: 'Weibel-Palade bodies', why: 'Endothelium.' },
        { text: 'Melanosomes', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Contain hydrolytic enzymes.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Lactoferrin and alkaline phosphatase are found in which neutrophil granule?',
      choices: [
        { text: 'Azurophilic', why: 'MPO, elastase.' },
        { text: 'Specific', why: 'Correct.' },
        { text: 'Dense', why: 'Platelet.' },
        { text: 'α-granule', why: 'Platelet.' },
        { text: 'Melanosome', why: 'No.' },
      ],
      answer: 1,
      explanation: '"Lye grenades."',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Major basic protein is characteristic of:',
      choices: [
        { text: 'Neutrophils', why: 'No.' },
        { text: 'Eosinophils', why: 'Correct.' },
        { text: 'Basophils', why: 'Heparin, histamine.' },
        { text: 'Monocytes', why: 'No.' },
        { text: 'Platelets', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Toxic to helminths.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which feature distinguishes mast cells from basophils?',
      choices: [
        { text: 'Mast cells circulate in blood', why: 'Fixed in CT.' },
        { text: 'Mast cells contain abundant tryptase and are fixed in connective tissue', why: 'Correct.' },
        { text: 'Basophils lack IgE receptors', why: 'Both have them.' },
        { text: 'Basophils lack histamine', why: 'Both have it.' },
        { text: 'Mast cells are short-lived', why: 'Longer-lived.' },
      ],
      answer: 1,
      explanation: 'Basophils have very little tryptase.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Large granular lymphocytes in blood are mostly:',
      choices: [
        { text: 'B cells', why: 'Small lymphocytes.' },
        { text: 'Helper T cells', why: 'Small lymphocytes.' },
        { text: 'Natural killer cells', why: 'Correct.' },
        { text: 'Plasma cells', why: 'Not in blood.' },
        { text: 'Monocytes', why: 'Different cell.' },
      ],
      answer: 2,
      explanation: '~10% of circulating lymphocytes.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Which features identify a monocyte on a smear?',
      choices: [
        { text: 'Bilobed nucleus, red granules', why: 'Eosinophil.' },
        { text: 'Kidney-shaped nucleus, lacy chromatin, foamy cytoplasm', why: 'Correct.' },
        { text: 'Round dense nucleus with a thin rim', why: 'Small lymphocyte.' },
        { text: 'Granules obscuring the nucleus', why: 'Basophil.' },
        { text: 'No nucleus', why: 'RBC/platelet.' },
      ],
      answer: 1,
      explanation: 'Largest leukocyte.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Platelet dense (δ) granules contain:',
      choices: [
        { text: 'vWF and fibrinogen', why: 'α-granules.' },
        { text: 'ADP, serotonin, Ca²⁺ and ATP', why: 'Correct.' },
        { text: 'Myeloperoxidase', why: 'Neutrophils.' },
        { text: 'Major basic protein', why: 'Eosinophils.' },
        { text: 'Hemoglobin', why: 'RBCs.' },
      ],
      answer: 1,
      explanation: 'Recruitment and activation signals.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'The ring of microtubules in the platelet hyalomere functions to:',
      choices: [
        { text: 'Store ADP', why: 'Dense granules.' },
        { text: 'Maintain the disk shape and allow rapid shape change', why: 'Correct.' },
        { text: 'Release granules', why: 'Open canalicular system.' },
        { text: 'Make protein', why: 'Minimal RER.' },
        { text: 'Bind collagen', why: 'Surface GPs.' },
      ],
      answer: 1,
      explanation: 'Actin/myosin provide retraction.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 10-year-old has recurrent jaundice and splenomegaly. Smear shows small round RBCs lacking central pallor; osmotic fragility is increased. Which protein is most likely defective?',
      choices: [
        { text: 'Spectrin or ankyrin', why: 'Correct. Hereditary spherocytosis.' },
        { text: 'Glycophorin', why: 'Not the classic cause.' },
        { text: 'Hemoglobin β chain', why: 'Sickle/thalassemia.' },
        { text: 'G6PD', why: 'Bite cells, Heinz bodies.' },
        { text: 'GP Ib', why: 'Platelets.' },
      ],
      answer: 0,
      explanation: 'Membrane loss → spheres trapped in the spleen.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A 22-year-old runner\'s WBC count rises from 7,000 to 12,000/µL within an hour of a race, with no left shift or infection. What explains this?',
      choices: [
        { text: 'Release of marginated neutrophils from vessel walls by stress hormones', why: 'Correct.' },
        { text: 'New marrow production', why: 'Too fast; no left shift.' },
        { text: 'Lymphoma', why: 'No.' },
        { text: 'Splenic rupture', why: 'No.' },
        { text: 'Lab error', why: 'Physiologic.' },
      ],
      answer: 0,
      explanation: 'Most neutrophils are not circulating at rest.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A traveler returning from Africa has abdominal pain, hematuria and a WBC count with 18% of cells showing bilobed nuclei and coarse orange granules. Which infection is most consistent?',
      choices: [
        { text: 'Schistosomiasis', why: 'Correct. Helminth → eosinophilia.' },
        { text: 'Streptococcal pharyngitis', why: 'Neutrophilia.' },
        { text: 'Influenza', why: 'Lymphocytes.' },
        { text: 'Tuberculosis', why: 'Monocytes.' },
        { text: 'Malaria', why: 'Not eosinophilic.' },
      ],
      answer: 0,
      explanation: 'Eosinophils mob schistosome eggs (major basic protein).',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'An asthmatic\'s sputum shows numerous slender, bipyramidal, hexagonal crystals among inflammatory cells. Which cell type is most abundant in the sputum?',
      choices: [
        { text: 'Neutrophils', why: 'Not the crystal source.' },
        { text: 'Eosinophils', why: 'Correct. Charcot-Leyden crystals.' },
        { text: 'Lymphocytes', why: 'No.' },
        { text: 'Monocytes', why: 'No.' },
        { text: 'Plasma cells', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Galectin-10 crystals from degranulating eosinophils.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A laboratory sends back a PT on a sample drawn into a red-top (no anticoagulant) tube. Why is the test invalid?',
      choices: [
        { text: 'The sample clotted, so the fluid is serum without fibrinogen or consumed factors', why: 'Correct.' },
        { text: 'Red-top tubes contain heparin', why: 'They contain no anticoagulant.' },
        { text: 'Platelets were lost', why: 'Not the issue.' },
        { text: 'Serum has too much fibrinogen', why: 'Backwards.' },
        { text: 'PT can be done on serum', why: 'It cannot.' },
      ],
      answer: 0,
      explanation: 'Coagulation tests need citrated plasma.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A child has lifelong mild bleeding; platelets are large and gray on smear, and EM shows platelets lacking α-granules. Which secreted product is missing?',
      choices: [
        { text: 'ADP and serotonin', why: 'Dense granules.' },
        { text: 'vWF, fibrinogen, PDGF and factor V', why: 'Correct. Gray platelet syndrome.' },
        { text: 'Myeloperoxidase', why: 'Neutrophil.' },
        { text: 'Histamine', why: 'Basophil.' },
        { text: 'Hemoglobin', why: 'RBC.' },
      ],
      answer: 1,
      explanation: 'α-granule deficiency.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A patient with severe sepsis has neutrophils that release decondensed chromatin decorated with histones and elastase, which also promote microvascular thrombosis. What are these structures?',
      choices: [
        { text: 'Neutrophil extracellular traps (NETs)', why: 'Correct.' },
        { text: 'Charcot-Leyden crystals', why: 'Eosinophils.' },
        { text: 'Döhle bodies', why: 'RER remnants.' },
        { text: 'Heinz bodies', why: 'Denatured Hb.' },
        { text: 'Howell-Jolly bodies', why: 'Nuclear remnants in RBCs.' },
      ],
      answer: 0,
      explanation: 'Trap microbes but can drive thrombosis.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A blood clot drawn into a glass tube shrinks over several hours, squeezing out serum. Which platelet component drives this?',
      choices: [
        { text: 'Actin and myosin of the granulomere', why: 'Correct. Clot retraction.' },
        { text: 'Dense granule ADP', why: 'Recruitment.' },
        { text: 'Microtubule ring', why: 'Shape.' },
        { text: 'Glycogen', why: 'Fuel only.' },
        { text: 'Lysosomes', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Defective in Glanzmann thrombasthenia (no IIb/IIIa linkage; beyond).',
      omm: false,
    },
  ],
}
