// Source: FMM3/Biochemistry_export (1).zip › Iron and copper metabolism F26 CANVAS.pptx — FMM3 Biochemistry (26 slides)
// Content marked beyondLecture is board-standard material not on the slides. Patient-photo slides (10, 20) are not reproduced.

const feSvg = `<svg viewBox="0 0 680 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Iron absorption in a duodenal enterocyte. In the lumen, dietary ferric iron is reduced to ferrous iron by duodenal cytochrome b (vitamin C helps) and enters through DMT1; heme enters by a heme carrier and heme oxygenase frees its iron. Inside the cell, iron is either stored as ferritin (lost when the cell sheds) or exported across the basolateral membrane by ferroportin, oxidized to ferric iron by copper-containing hephaestin, and loaded onto transferrin (2 Fe per transferrin, about one third saturated). Hepcidin from the liver binds ferroportin and causes its degradation, trapping iron in cells. Hepcidin rises with iron excess and inflammation (IL-6) and falls with hypoxia, erythropoietin and iron deficiency. HFE, HJV and TfR2 mutations lower hepcidin, causing hemochromatosis.">
<defs><marker id="fe-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
<style>.fe-t{fill:var(--ink);font-size:13px;font-weight:700}.fe-h{fill:var(--muted);font-size:10.5px;font-weight:700}.fe-n{fill:var(--ink);font-size:11.5px;font-weight:700}.fe-v{fill:var(--ink);font-size:11px}.fe-s{fill:var(--muted);font-size:10.5px}</style>
<text class="fe-t" x="340" y="18" text-anchor="middle">Iron in: the enterocyte and its gatekeeper, hepcidin</text>
<text class="fe-h" x="70" y="44" text-anchor="middle">GUT LUMEN</text>
<text class="fe-h" x="300" y="44" text-anchor="middle">ENTEROCYTE (duodenum)</text>
<text class="fe-h" x="560" y="44" text-anchor="middle">BLOOD</text>
<rect x="150" y="54" width="300" height="230" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<line x1="150" y1="54" x2="150" y2="284" stroke="var(--c3)" stroke-width="4"/>
<line x1="450" y1="54" x2="450" y2="284" stroke="var(--c2)" stroke-width="4"/>
<text class="fe-n" x="24" y="92" text-anchor="start">Fe³⁺ (diet)</text>
<text class="fe-s" x="24" y="108" text-anchor="start">Dcytb reduces;</text>
<text class="fe-s" x="24" y="121" text-anchor="start">vitamin C helps</text>
<line x1="96" y1="132" x2="140" y2="150" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#fe-ar)"/>
<text class="fe-n" x="24" y="196" text-anchor="start">Heme (meat)</text>
<line x1="96" y1="192" x2="140" y2="200" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#fe-ar)"/>
<rect x="140" y="140" width="54" height="22" rx="5" fill="var(--fill3)" stroke="var(--line)"/>
<text class="fe-n" x="167" y="155" text-anchor="middle">DMT1</text>
<rect x="140" y="190" width="54" height="22" rx="5" fill="var(--fill3)" stroke="var(--line)"/>
<text class="fe-n" x="167" y="205" text-anchor="middle">HCP1</text>
<text class="fe-n" x="230" y="155" text-anchor="start">Fe²⁺</text>
<line x1="196" y1="151" x2="226" y2="151" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#fe-ar)"/>
<line x1="196" y1="201" x2="232" y2="166" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#fe-ar)"/>
<text class="fe-s" x="210" y="226" text-anchor="start">heme oxygenase</text>
<rect x="196" y="74" width="130" height="34" rx="6" fill="var(--fill4)" stroke="var(--line)"/>
<text class="fe-v" x="261" y="89" text-anchor="middle">Ferritin (Fe³⁺ store)</text>
<text class="fe-s" x="261" y="102" text-anchor="middle">lost when cell sheds</text>
<line x1="246" y1="140" x2="252" y2="110" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#fe-ar)"/>
<line x1="262" y1="151" x2="420" y2="151" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#fe-ar)"/>
<rect x="420" y="138" width="60" height="26" rx="5" fill="var(--fill2)" stroke="var(--line)"/>
<text class="fe-n" x="450" y="155" text-anchor="middle">FPN</text>
<text class="fe-s" x="440" y="182" text-anchor="end">ferroportin</text>
<text class="fe-s" x="552" y="156" text-anchor="start">hephaestin (Cu)</text>
<text class="fe-v" x="552" y="170" text-anchor="start">Fe²⁺ → Fe³⁺</text>
<line x1="482" y1="158" x2="540" y2="200" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#fe-ar)"/>
<rect x="520" y="200" width="150" height="40" rx="6" fill="var(--fill2)" stroke="var(--line)"/>
<text class="fe-n" x="595" y="216" text-anchor="middle">Transferrin–2Fe³⁺</text>
<text class="fe-s" x="595" y="231" text-anchor="middle">~1/3 saturated</text>
<rect x="520" y="64" width="150" height="50" rx="6" fill="var(--fill1)" stroke="var(--line)"/>
<text class="fe-n" x="595" y="82" text-anchor="middle">Hepcidin (liver)</text>
<text class="fe-v" x="595" y="98" text-anchor="middle">binds FPN → degraded</text>
<line x1="560" y1="114" x2="476" y2="140" stroke="var(--c1)" stroke-width="2.4"/>
<line x1="470" y1="132" x2="482" y2="146" stroke="var(--c1)" stroke-width="3"/>
<text class="fe-v" x="595" y="260" text-anchor="middle">Fe³⁺ → marrow (heme),</text>
<text class="fe-v" x="595" y="274" text-anchor="middle">liver/macrophage stores</text>
<rect x="10" y="296" width="660" height="56" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<text class="fe-v" x="22" y="314" text-anchor="start" style="fill:var(--c1)">↑ Hepcidin (less iron in): iron excess, inflammation (IL-6) → anemia of chronic disease</text>
<text class="fe-v" x="22" y="330" text-anchor="start" style="fill:var(--c3)">↓ Hepcidin (more iron in): iron deficiency, hypoxia, erythropoietin (↑ erythropoiesis)</text>
<text class="fe-s" x="22" y="346" text-anchor="start">HFE / HJV / TfR2 loss → too little hepcidin → hemochromatosis. No regulated excretion: control is at absorption.</text>
</svg>`;

export default {
  summary: [
    '**Body iron ~4 g**, mostly in Hb; most daily iron for erythropoiesis is **recycled** by macrophages from old RBCs. **There is no regulated excretion**, so **iron balance is set at absorption**. Duodenal uptake: **Dcytb** (vitamin C-dependent) reduces **Fe³⁺ → Fe²⁺** → **DMT1** (other divalent metals compete); heme iron enters separately. Inside: store as **ferritin** or export via **ferroportin** → **hephaestin** (Cu) oxidizes to Fe³⁺ → **transferrin** (2 Fe³⁺, ~1/3 saturated). Other tissues use **ceruloplasmin** instead of hephaestin.',
    '**Hepcidin** (liver) is the master regulator: it **binds ferroportin and causes its degradation** ("plug"), trapping iron in enterocytes and macrophages. **↑ by iron excess and inflammation (IL-6)**; **↓ by hypoxia, EPO and iron deficiency**. **HFE, HJV, TfR2** loss → too little hepcidin → **hereditary hemochromatosis** (usually **HFE C282Y homozygous**, autosomal recessive).',
    '**Iron deficiency anemia**: blood loss, poor intake/absorption, urinary loss → **microcytic, hypochromic**; symptoms also reflect iron-containing enzymes (aconitase, succinate DH, ETC). Treat the cause; **oral ferrous iron + vitamin C**, absorbed best on an empty stomach and on **alternate days**. **Labs**: ↓ferritin, ↓serum iron, **↑TIBC**, ↓TS% (< 20%).',
    '**Iron overload**: **hemochromatosis** (liver first → fibrosis, cirrhosis, **HCC**; skin bronzing, diabetes, arthritis, infertility; **↑ferritin, ↑TS% (> 45%)**, ↓TIBC) → **phlebotomy**; chelation if phlebotomy is contraindicated or overload is transfusional. Avoid iron/vitamin C supplements, alcohol and **raw shellfish (Vibrio vulnificus)**. Acute iron poisoning: GI bleeding; **charcoal doesn’t work**; whole-bowel irrigation ± chelation. **Ferritin is an acute-phase reactant.**',
    '**Copper**: **Wilson disease** (**ATP7B**, AR, liver P-type ATPase) can’t load Cu onto **ceruloplasmin** or excrete it in **bile** → Cu in liver, brain (basal ganglia), cornea (**Kayser-Fleischer rings**); **↓ceruloplasmin, ↓total serum Cu, ↑free Cu, ↑24-h urine Cu**; treat **penicillamine/trientine** or **zinc**; transplant for acute liver failure. **Menkes** (**ATP7A**, **X-linked**) can’t export Cu from enterocytes → **copper deficiency**: kinky hair, hypotonia, seizures, failure to thrive at 6–10 weeks (↓ lysyl oxidase, dopamine β-hydroxylase, cytochrome c oxidase); early **copper histidinate**.',
  ],
  sections: [
    {
      id: 'iron-cycle',
      title: 'Iron: absorption, transport and regulation',
      nodes: [
        { type: 'slide', n: 4, caption: 'RBC lifecycle: macrophages in spleen, liver and marrow recycle iron from senescent RBCs back to transferrin; heme becomes bilirubin.', identify: ['Macrophage', 'Transferrin', 'Bone marrow', 'Bilirubin'] },
        { type: 'slide', n: 5, caption: 'Iron distribution (~4 g total): most in hemoglobin, stores in ferritin (soluble) and hemosiderin (insoluble), small amounts in transferrin and myoglobin; small daily losses (shed cells, bleeding).', identify: ['Hemoglobin', 'Ferritin', 'Hemosiderin', 'Transferrin', 'Dietary iron'] },
        { type: 'svg', title: 'Enterocyte iron handling and hepcidin', svg: feSvg },
        { type: 'slide', n: 6, caption: 'Absorption mechanism of dietary iron: heme carrier and DMT1 at the apical membrane; ferritin storage; ferroportin export with Cu-containing hephaestin; transferrin ~1/3 saturated; hepcidin is the main regulator.', identify: ['DMT1', 'Ferroportin', 'Hephaestin (Cu)', 'Ferritin', 'Transferrin', 'Hepcidin'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why vitamin C helps and why other metals interfere',
          items: [
            'Non-heme dietary iron is mostly **Fe³⁺**, which is insoluble and can’t use DMT1. **Dcytb**, a ferrireductase that uses **ascorbate (vitamin C)**, reduces it to **Fe²⁺**.',
            'DMT1 carries **divalent** metals, so **Mn²⁺, Co²⁺, Zn²⁺, Cu, Pb²⁺** compete with iron for uptake (one reason lead is absorbed more in iron deficiency).',
            'Iron must be **re-oxidized** to Fe³⁺ to bind transferrin, which is why a **copper** enzyme (hephaestin/ceruloplasmin) is needed: **copper deficiency can cause iron-deficiency-like anemia** (beyond).',
          ],
        },
        {
          type: 'list',
          items: [
            '**Hepcidin** is an **inhibitor of iron export** ("gatekeeper"): it **binds ferroportin**, blocking Fe release and causing ferroportin’s **degradation**, so iron stays in the cell (and is lost when enterocytes shed).',
            '**Low hepcidin → more absorption and release**; **high hepcidin → less absorption and release** (iron trapped in macrophages).',
            '**Hepcidin falls** with **erythropoietin and hypoxia** (and iron deficiency). **Hepcidin rises** with iron excess and **infection/inflammation (IL-6)**.',
            'Bottom line: **body iron content is determined by control of absorption, not excretion.**',
          ],
        },
        { type: 'slide', n: 9, caption: 'Hepcidin regulation: iron excess (via HJV, HFE, TfR2) and inflammation (IL-6) raise it; hypoxia and erythropoiesis lower it. Loss of HJV, HFE or TfR2 → too little hepcidin → hemochromatosis. HFE = "High Fe".', identify: ['HJV', 'HFE', 'TfR2', 'IL-6', 'Hypoxia, erythropoiesis', 'Hepcidin'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Anemia of chronic disease (beyond lecture)',
          items: [
            'Chronic inflammation → **IL-6 → ↑hepcidin** → iron trapped in macrophages and poorly absorbed → **normocytic (later microcytic)** anemia with **↑ferritin, ↓TIBC, ↓serum iron, ↓TS**.',
            'Contrast iron deficiency: **↓ferritin, ↑TIBC**.',
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'note',
          title: '"25–30 mg" of iron',
          items: [
            'Slide 7 lists dietary iron as "25–30 mg." That figure is roughly the **daily iron used for erythropoiesis**, almost all of it **recycled** from old RBCs. Typical **dietary intake** is ~10–20 mg/day, of which only **~1–2 mg** is absorbed to replace daily losses.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'deficiency',
      title: 'Iron deficiency anemia and iron labs',
      nodes: [
        {
          type: 'list',
          items: [
            '**Causes**: inadequate intake, impaired absorption, **bleeding** (GI, menstrual), urinary iron loss (e.g., hemoglobinuria).',
            '**Findings**: severe IDA → **microcytic (↓MCV), hypochromic (↓MCHC)** RBCs; pale skin, fatigue, headache, dizziness, from effects on Hb **and** iron enzymes (aconitase, succinate dehydrogenase, ETC heme and Fe–S proteins). Spoon-shaped nails (koilonychia) and pica (beyond).',
            '**Treatment**: fix the underlying cause; improve diet; **oral ferrous iron with vitamin C**, absorbed best on an **empty stomach** and on **alternate days** (daily dosing raises hepcidin and lowers absorption, beyond).',
            '**Transfusion** only for significant acute bleeding or risk of hypoxia/coronary insufficiency.',
          ],
        },
        {
          type: 'table',
          head: ['Test', 'Measures', 'IDA', 'Hemochromatosis', 'Anemia of chronic disease (beyond)'],
          rows: [
            ['**Serum iron**', 'Fe bound to transferrin', '↓', '↑', '↓'],
            ['**Ferritin**', 'Stored iron (also **acute-phase reactant**)', '**↓ (most specific)**', '**↑↑**', '↑ / normal'],
            ['**TIBC**', 'Transferrin capacity', '**↑**', '↓', '**↓**'],
            ['**Transferrin saturation**', 'Serum Fe ÷ TIBC; normal **20–40%**', '**↓ (< 20%)**', '**↑ (> 45%)**', '↓ / normal'],
          ],
        },
        { type: 'slide', n: 16, caption: 'Iron panel comparison, normal vs hereditary hemochromatosis: serum iron, ferritin and transferrin saturation rise; TIBC falls.', identify: ['Serum iron', 'Serum ferritin', 'TIBC', 'Transferrin saturation'] },
        { type: 'slide', n: 17, caption: 'Serum transferrin (TIBC) and ferritin across conditions: iron deficiency, pregnancy, infection/inflammation, malignancy, hemochromatosis; ferritin is confounded by inflammation.', identify: ['Iron deficiency', 'Inflammation', 'Hemochromatosis', 'Ferritin (acute-phase reactant)'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why TIBC goes the opposite way from ferritin',
          items: [
            'The liver makes more **transferrin** when iron is scarce (more trucks to collect iron) → **↑TIBC in iron deficiency**.',
            'When iron is plentiful (or in inflammation, where transferrin is a negative acute-phase protein), transferrin synthesis falls → **↓TIBC**.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'overload',
      title: 'Iron overload and hemochromatosis',
      nodes: [
        {
          type: 'table',
          head: ['Term', 'Meaning'],
          rows: [
            ['**Hemosiderosis**', 'Increased iron **deposition** in tissues (without necessarily causing damage)'],
            ['**Hemochromatosis**', '**Tissue damage** from iron excess; hereditary form is **autosomal recessive**'],
            ['**Secondary iron overload**', 'Excess ingestion, hemolytic crises, **repeated transfusions** (e.g., β-thalassemia major)'],
          ],
        },
        {
          type: 'list',
          items: [
            '**Hereditary hemochromatosis**: usually **HFE C282Y homozygotes** (autosomal recessive); penetrance is debated, but known homozygotes need further testing.',
            'Any mutation in the uptake machinery, especially proteins interacting with **hepcidin**, can cause unregulated absorption.',
            '**Liver** accumulates iron first → **fibrosis, cirrhosis, hepatocellular carcinoma**.',
            'Often **asymptomatic until advanced**: hepatomegaly, **skin bronzing**, **diabetes mellitus** ("bronze diabetes"), severe fatigue, **arthritis** (2nd/3rd MCP, beyond), **infertility/hypogonadism**, cardiomyopathy (beyond).',
            '**Ferritin**: 24-subunit hollow sphere holding up to **4,500** Fe atoms; normally some leaks into blood. ↑ in overload but also in **inflammation, liver damage, renal disease**; ↓ in iron deficiency.',
          ],
        },
        { type: 'slide', n: 13, caption: 'Ferritin: a hollow 24-subunit protein shell storing up to 4,500 iron atoms; serum ferritin reflects stores but rises with inflammation.', identify: ['Ferritin shell', 'Iron core'] },
        {
          type: 'table',
          head: ['Situation', 'Management'],
          rows: [
            ['**Hereditary hemochromatosis (moderate)**', '**Phlebotomy** (blood removal), the most common method'],
            ['**Phlebotomy contraindicated**, **transfusional overload**, **acute overdose**', '**Chelation** (deferoxamine, deferasirox, deferiprone, beyond)'],
            ['**Lifestyle**', 'Avoid iron and **vitamin C** supplements; limit red meat; limit/avoid **alcohol**; avoid raw shellfish (**Vibrio vulnificus** loves iron)'],
            ['**Acute iron poisoning**', 'Vomiting, gastroenteritis, **melena, hematemesis**; supportive care ± **whole-bowel irrigation** ± chelation; **activated charcoal is ineffective**'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Infections that love iron (beyond lecture)',
          items: [
            'Iron overload and **deferoxamine** therapy predispose to **Vibrio vulnificus**, **Yersinia**, **Listeria** and **mucormycosis** (deferoxamine acts as a siderophore for Rhizopus).',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'copper',
      title: 'Copper: Wilson and Menkes',
      nodes: [
        {
          type: 'list',
          items: [
            'Dietary Cu is reduced, enters enterocytes via **CTR1**, and leaves via **ATP7A**; it travels on albumin to the liver.',
            'In hepatocytes, **ATP7B** loads Cu into the **trans-Golgi** for incorporation into **ceruloplasmin** (carries most plasma Cu; ferroxidase) and pumps excess into **bile**: the only route of Cu excretion.',
          ],
        },
        {
          type: 'table',
          head: ['Feature', 'Wilson disease', 'Menkes disease'],
          rows: [
            ['**Gene / protein**', '**ATP7B** (Cu P-type ATPase, liver)', '**ATP7A** (Cu P-type ATPase, enterocytes and most tissues)'],
            ['**Inheritance**', '**Autosomal recessive**; ~1/30,000; often diagnosed in teens', '**X-linked** (males)'],
            ['**Defect**', 'Can’t load Cu into ceruloplasmin or excrete into **bile** → **copper excess**', 'Can’t export Cu from enterocytes → **copper deficiency**'],
            ['**Labs**', '**↓ceruloplasmin**, **↓total serum Cu**, **↑free (non-ceruloplasmin) Cu**, **↑24-h urine Cu**', '**↓serum Cu**, **↓ceruloplasmin**; abnormal plasma catechols (↓ dopamine β-hydroxylase)'],
            ['**Clinical**', '**Liver** disease (hepatitis, cirrhosis, acute failure), **neuro** (tremor, dysarthria, parkinsonism) and **psychiatric** symptoms, **Kayser-Fleischer rings**, hemolysis (beyond)', 'Hypotonia, **seizures**, **failure to thrive** at **6–10 weeks**; **kinky, brittle hair**; skin changes, temperature instability, hypoglycemia; death by ~3 years untreated'],
            ['**Treatment**', '**Chelation**: penicillamine (trientine, beyond); **zinc** (induces enterocyte metallothionein to block absorption); **liver transplant** for acute liver failure', '**Early parenteral copper histidinate** (best before neurologic injury)'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why Wilson patients have LOW serum copper',
          items: [
            'About 90% of plasma Cu rides on **ceruloplasmin**. Without ATP7B, Cu isn’t loaded, and **apo-ceruloplasmin is degraded quickly** → **↓ceruloplasmin → ↓total serum Cu**.',
            'Meanwhile the overloaded liver **leaks unbound Cu** → **↑free Cu** → deposits in brain (**basal ganglia**: lenticular degeneration), cornea (**Descemet membrane: KF rings**), kidney (urine Cu ↑).',
            '**KF rings** are common with **neurologic** Wilson disease and less frequent with liver-only presentations.',
          ],
        },
        { type: 'slide', n: 22, caption: 'Serum copper fractions: normal total Cu is mostly ceruloplasmin-bound; Wilson disease has low total but high free (non-ceruloplasmin) copper; Menkes has low total and low free copper.', identify: ['Total serum copper', 'Free (non-ceruloplasmin) copper', 'Wilson', 'Menkes'] },
        { type: 'slide', n: 24, caption: 'Menkes vs Wilson disease: ATP7A (X-linked; Cu stuck in intestinal cells → deficiency) vs ATP7B (autosomal recessive; Cu can’t enter bile or ceruloplasmin → excess).', identify: ['Menkes (ATP7A)', 'Wilson (ATP7B)'] },
        { type: 'slide', n: 25, caption: 'Copper-containing enzymes and the result of their deficiency: ceruloplasmin (anemia), cytochrome c oxidase (energy failure), tyrosinase (pigment), dopamine β-hydroxylase (catecholamines), lysyl oxidase (connective tissue), superoxide dismutase.', identify: ['Lysyl oxidase', 'Dopamine β-hydroxylase', 'Cytochrome c oxidase', 'Tyrosinase', 'Ceruloplasmin'] },
        {
          type: 'table',
          head: ['Cu enzyme', 'Function', 'Deficiency sign (Menkes)'],
          rows: [
            ['**Lysyl oxidase**', 'Collagen/elastin cross-linking', '**Kinky hair**, lax skin, arterial tortuosity, bladder diverticula'],
            ['**Dopamine β-hydroxylase**', 'Dopamine → norepinephrine', 'Abnormal catechols, autonomic dysfunction'],
            ['**Cytochrome c oxidase** (complex IV)', 'Electron transport', 'Hypotonia, seizures, neurodegeneration'],
            ['**Tyrosinase**', 'Melanin synthesis', 'Hypopigmentation'],
            ['**Ceruloplasmin / hephaestin**', 'Ferroxidase (Fe²⁺ → Fe³⁺)', 'Iron-deficiency-like anemia'],
            ['**Cu/Zn superoxide dismutase**', 'Antioxidant', 'Oxidative damage'],
          ],
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'How is total body iron mainly regulated?',
      choices: [
        { text: 'Renal excretion', why: 'No regulated excretion.' },
        { text: 'Control of intestinal absorption (hepcidin–ferroportin)', why: 'Correct.' },
        { text: 'Biliary excretion', why: 'That is copper.' },
        { text: 'Sweat', why: 'Minor, unregulated.' },
        { text: 'Ferritin secretion', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Iron balance is set at intake.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which protein reduces dietary Fe³⁺ to Fe²⁺ at the brush border, and which vitamin supports it?',
      choices: [
        { text: 'Hephaestin; vitamin B12', why: 'Hephaestin oxidizes.' },
        { text: 'Duodenal cytochrome b (Dcytb); vitamin C', why: 'Correct.' },
        { text: 'Ceruloplasmin; copper', why: 'Oxidizes.' },
        { text: 'Transferrin; vitamin D', why: 'No.' },
        { text: 'Ferroportin; zinc', why: 'Exporter.' },
      ],
      answer: 1,
      explanation: 'Fe²⁺ then enters via DMT1.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'What is the mechanism of hepcidin?',
      choices: [
        { text: 'Increases DMT1 expression', why: 'No.' },
        { text: 'Binds ferroportin and causes its internalization and degradation', why: 'Correct.' },
        { text: 'Oxidizes Fe²⁺', why: 'Hephaestin.' },
        { text: 'Carries Fe in plasma', why: 'Transferrin.' },
        { text: 'Stores Fe', why: 'Ferritin.' },
      ],
      answer: 1,
      explanation: 'A "plug" for ferroportin.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which condition LOWERS hepcidin?',
      choices: [
        { text: 'Chronic inflammation', why: 'Raises (IL-6).' },
        { text: 'Iron overload', why: 'Raises.' },
        { text: 'Hypoxia and erythropoietin', why: 'Correct.' },
        { text: 'Infection', why: 'Raises.' },
        { text: 'Transfusion', why: 'Raises.' },
      ],
      answer: 2,
      explanation: 'More iron for erythropoiesis.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Hereditary hemochromatosis most often results from:',
      choices: [
        { text: 'Autosomal dominant ferroportin gain of function', why: 'Rare form.' },
        { text: 'Autosomal recessive HFE C282Y homozygosity → too little hepcidin', why: 'Correct.' },
        { text: 'X-linked ATP7A mutation', why: 'Menkes.' },
        { text: 'Excess dietary iron', why: 'Secondary.' },
        { text: 'Repeated transfusions', why: 'Secondary.' },
      ],
      answer: 1,
      explanation: 'HFE is a positive regulator of hepcidin.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which iron panel fits iron deficiency anemia?',
      choices: [
        { text: '↓ferritin, ↑TIBC, ↓TS%', why: 'Correct.' },
        { text: '↑ferritin, ↓TIBC, ↑TS%', why: 'Hemochromatosis.' },
        { text: '↑ferritin, ↓TIBC, ↓TS%', why: 'Anemia of chronic disease.' },
        { text: 'Normal ferritin, normal TIBC', why: 'Thal trait.' },
        { text: '↓ferritin, ↓TIBC', why: 'TIBC rises.' },
      ],
      answer: 0,
      explanation: 'Low ferritin is the most specific test.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Why can a normal serum ferritin fail to rule out iron deficiency in a patient with rheumatoid arthritis?',
      choices: [
        { text: 'Ferritin is an acute-phase reactant that rises with inflammation', why: 'Correct.' },
        { text: 'Ferritin falls in inflammation', why: 'It rises.' },
        { text: 'RA destroys ferritin', why: 'No.' },
        { text: 'Ferritin measures serum iron', why: 'Stores.' },
        { text: 'RA raises TIBC', why: 'Lowers.' },
      ],
      answer: 0,
      explanation: 'Use TS% and clinical context.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'First-line treatment for hereditary hemochromatosis?',
      choices: [
        { text: 'Deferoxamine', why: 'Chelation for special situations.' },
        { text: 'Phlebotomy', why: 'Correct.' },
        { text: 'Oral iron', why: 'Worsens it.' },
        { text: 'Vitamin C', why: 'Increases absorption.' },
        { text: 'Activated charcoal', why: 'Ineffective.' },
      ],
      answer: 1,
      explanation: 'Each unit removes ~200–250 mg iron (beyond).',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Why is activated charcoal not used for iron overdose?',
      choices: [
        { text: 'It worsens absorption', why: 'No.' },
        { text: 'Iron is poorly adsorbed by charcoal', why: 'Correct.' },
        { text: 'It causes hemolysis', why: 'No.' },
        { text: 'It chelates iron too strongly', why: 'No.' },
        { text: 'It is contraindicated in children', why: 'Not the reason.' },
      ],
      answer: 1,
      explanation: 'Whole-bowel irrigation ± deferoxamine.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Wilson disease is caused by a defect in:',
      choices: [
        { text: 'ATP7A', why: 'Menkes.' },
        { text: 'ATP7B', why: 'Correct.' },
        { text: 'HFE', why: 'Hemochromatosis.' },
        { text: 'Ceruloplasmin gene', why: 'Aceruloplasminemia.' },
        { text: 'DMT1', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Hepatic Cu P-type ATPase.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which lab pattern fits Wilson disease?',
      choices: [
        { text: '↑ceruloplasmin, ↑total serum Cu', why: 'Reversed.' },
        { text: '↓ceruloplasmin, ↓total serum Cu, ↑free Cu, ↑urine Cu', why: 'Correct.' },
        { text: '↓free Cu, ↓urine Cu', why: 'Menkes-like.' },
        { text: '↑ferritin, ↑TS%', why: 'Hemochromatosis.' },
        { text: 'Normal ceruloplasmin and copper', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Apo-ceruloplasmin is unstable.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Kinky hair in Menkes disease reflects deficient activity of which copper enzyme?',
      choices: [
        { text: 'Tyrosinase', why: 'Pigment.' },
        { text: 'Lysyl oxidase', why: 'Correct. Cross-linking of keratin/collagen.' },
        { text: 'Dopamine β-hydroxylase', why: 'Catecholamines.' },
        { text: 'Cytochrome c oxidase', why: 'Energy.' },
        { text: 'Superoxide dismutase', why: 'Antioxidant.' },
      ],
      answer: 1,
      explanation: 'Also arterial tortuosity and lax skin.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 52-year-old man has fatigue, joint pain in his 2nd/3rd MCPs, new diabetes, darkened skin and hepatomegaly. Ferritin 2,100 ng/mL, transferrin saturation 78%. Genetic testing is most likely to show:',
      choices: [
        { text: 'HFE C282Y homozygosity', why: 'Correct.' },
        { text: 'ATP7B mutation', why: 'Wilson.' },
        { text: 'ATP7A mutation', why: 'Menkes.' },
        { text: 'β-globin mutation', why: 'Thalassemia.' },
        { text: 'DMT1 loss', why: 'Would cause deficiency.' },
      ],
      answer: 0,
      explanation: 'Treat with phlebotomy; screen first-degree relatives.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'The same patient asks about diet. Which advice is correct?',
      choices: [
        { text: 'Avoid iron and vitamin C supplements, limit alcohol and red meat, and avoid raw oysters', why: 'Correct.' },
        { text: 'Take vitamin C daily for antioxidant protection', why: 'Increases iron absorption.' },
        { text: 'Eat raw shellfish for zinc', why: 'Vibrio vulnificus risk.' },
        { text: 'Take daily iron to prevent anemia from phlebotomy', why: 'No.' },
        { text: 'No dietary changes are needed', why: 'Several apply.' },
      ],
      answer: 0,
      explanation: 'Lecture slide 14.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 34-year-old woman with heavy menses has fatigue, pica (ice craving) and spoon-shaped nails. Hb 9.1 g/dL, MCV 71 fL, ferritin 6 ng/mL. How should she take oral iron for best absorption?',
      choices: [
        { text: 'Ferrous iron with vitamin C on an empty stomach, on alternate days', why: 'Correct.' },
        { text: 'With antacids to prevent GI upset', why: 'Reduces absorption.' },
        { text: 'Three times daily with meals and tea', why: 'Food and tannins reduce absorption; frequent dosing raises hepcidin.' },
        { text: 'Ferric iron with calcium', why: 'Calcium blocks absorption.' },
        { text: 'Only IV iron works', why: 'Oral is first-line.' },
      ],
      answer: 0,
      explanation: 'Also evaluate and treat the bleeding source.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 68-year-old woman with active rheumatoid arthritis has Hb 10.5, MCV 82, ferritin 280 ng/mL, TIBC low, serum iron low. Which molecule best explains her anemia?',
      choices: [
        { text: 'IL-6-induced hepcidin trapping iron in macrophages', why: 'Correct. Anemia of chronic disease.' },
        { text: 'Low hepcidin', why: 'High.' },
        { text: 'Blood loss', why: 'Ferritin would be low.' },
        { text: 'HFE mutation', why: 'Overload.' },
        { text: 'Copper excess', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Treat the inflammation.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A 16-year-old boy has a tremor, slurred speech, declining grades, mild jaundice and elevated transaminases. Slit-lamp exam shows a brown ring at the corneal margin. Which findings and treatment fit?',
      choices: [
        { text: 'Low ceruloplasmin, high 24-h urine Cu; treat with penicillamine (or trientine) and zinc', why: 'Correct. Wilson disease.' },
        { text: 'High ceruloplasmin; copper supplements', why: 'Opposite.' },
        { text: 'High ferritin; phlebotomy', why: 'Hemochromatosis.' },
        { text: 'Low serum B12; injections', why: 'No.' },
        { text: 'X-linked ATP7A; copper histidinate', why: 'Menkes.' },
      ],
      answer: 0,
      explanation: 'Kayser-Fleischer rings: copper in Descemet membrane.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'An 8-week-old boy has hypotonia, seizures, failure to thrive, low temperature and sparse, brittle, twisted hair. Serum copper and ceruloplasmin are low. Which statement is correct?',
      choices: [
        { text: 'Menkes disease (ATP7A, X-linked); early parenteral copper histidinate may help', why: 'Correct.' },
        { text: 'Wilson disease; chelate copper', why: 'Excess, not deficiency; older age.' },
        { text: 'Autosomal recessive; oral copper works well', why: 'Cu can’t leave enterocytes; parenteral needed.' },
        { text: 'Hemochromatosis', why: 'No.' },
        { text: 'Biotinidase deficiency', why: 'Not this pattern.' },
      ],
      answer: 0,
      explanation: 'Best results before neurologic injury.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 2-year-old swallows a bottle of prenatal iron tablets. Two hours later he has vomiting, bloody diarrhea and hematemesis. Which management statement is correct?',
      choices: [
        { text: 'Supportive care ± whole-bowel irrigation and deferoxamine; activated charcoal is ineffective', why: 'Correct.' },
        { text: 'Activated charcoal is the key step', why: 'Iron isn’t adsorbed.' },
        { text: 'Give vitamin C to speed clearance', why: 'No.' },
        { text: 'Phlebotomy', why: 'Not for acute poisoning.' },
        { text: 'Observe only; iron is nontoxic', why: 'Can be fatal.' },
      ],
      answer: 0,
      explanation: 'Lecture slide 11.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 55-year-old man years after gastric bypass, taking high-dose zinc supplements, has microcytic anemia unresponsive to iron, neutropenia and a gait disorder. Which deficiency is most likely, and why does it cause anemia?',
      choices: [
        { text: 'Copper deficiency: ferroxidases (ceruloplasmin/hephaestin) can’t oxidize iron for transferrin', why: 'Correct. Zinc induces metallothionein, trapping Cu.' },
        { text: 'Iron deficiency only', why: 'Unresponsive to iron.' },
        { text: 'Vitamin B12 deficiency only', why: 'Usually macrocytic.' },
        { text: 'Wilson disease', why: 'Excess, not deficiency.' },
        { text: 'Hemochromatosis', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Copper and iron metabolism intersect at hephaestin/ceruloplasmin.',
      omm: false,
      beyondLecture: true,
    },
  ],
};
