// Source: FMM3/Biochemistry_export (1).zip › Heme metabolism F26 CANVAS.pptx — FMM3 Biochemistry (26 slides)
// Content marked beyondLecture is board-standard material not on the slides. The erythrodontia photo slide (17) is not reproduced.

const hsSvg = `<svg viewBox="0 0 680 462" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Heme synthesis with compartments, enzymes and the disorder at each step. Mitochondria: glycine plus succinyl-CoA to ALA by ALA synthase (B6, rate-limiting; ALAS2 or B6 deficiency causes sideroblastic anemia). Cytosol: ALA to porphobilinogen by ALA dehydratase (inhibited by lead; ALA dehydratase porphyria); PBG to hydroxymethylbilane by PBG deaminase (acute intermittent porphyria, neurovisceral); to uroporphyrinogen III by uroporphyrinogen III synthase (congenital erythropoietic porphyria, photosensitive); to coproporphyrinogen III by uroporphyrinogen decarboxylase (porphyria cutanea tarda, photosensitive). Mitochondria: to protoporphyrinogen IX by coproporphyrinogen oxidase (hereditary coproporphyria, both); to protoporphyrin IX by protoporphyrinogen oxidase (variegate porphyria, both); plus ferrous iron to heme by ferrochelatase (inhibited by lead; erythropoietic protoporphyria, photosensitive). Heme and glucose repress ALAS1. Precursors up to coproporphyrinogen are water soluble and appear in urine; protoporphyrin(ogen) is excreted in bile and stool.">
<style>.hs-t{fill:var(--ink);font-size:13px;font-weight:700}.hs-h{fill:var(--muted);font-size:10.5px;font-weight:700}.hs-r{fill:var(--ink);font-size:11.5px}.hs-e{fill:var(--ink);font-size:11.5px;font-weight:700}.hs-d{fill:var(--ink);font-size:11.5px;font-weight:700}.hs-s{fill:var(--muted);font-size:10.5px}.hs-x{fill:var(--c1);font-size:11px;font-weight:700}</style>
<text class="hs-t" x="340" y="18" text-anchor="middle">Heme synthesis: where each porphyria blocks</text>
<text class="hs-h" x="16" y="42" text-anchor="start">REACTION</text>
<text class="hs-h" x="236" y="42" text-anchor="start">ENZYME</text>
<text class="hs-h" x="440" y="42" text-anchor="start">DEFECT → DISORDER</text>
<rect x="10" y="52" width="660" height="38" rx="5" fill="var(--fill2)"/>
<text class="hs-r" x="16" y="75" text-anchor="start">Glycine + succinyl-CoA → ALA</text>
<text class="hs-e" x="236" y="69" text-anchor="start">ALA synthase (B6)</text>
<text class="hs-s" x="236" y="84" text-anchor="start">rate-limiting</text>
<text class="hs-d" x="440" y="69" text-anchor="start">Sideroblastic anemia</text>
<text class="hs-s" x="440" y="84" text-anchor="start">ALAS2 (X-linked) or B6 deficiency</text>
<rect x="10" y="92" width="660" height="38" rx="5" fill="var(--fill5)"/>
<text class="hs-r" x="16" y="115" text-anchor="start">ALA → porphobilinogen (PBG)</text>
<text class="hs-e" x="236" y="109" text-anchor="start">ALA dehydratase</text>
<text class="hs-x" x="236" y="124" text-anchor="start">✕ inhibited by lead</text>
<text class="hs-d" x="440" y="109" text-anchor="start" style="fill:var(--c1)">ALA-dehydratase porphyria</text>
<text class="hs-s" x="440" y="124" text-anchor="start">neurovisceral (rare)</text>
<rect x="10" y="132" width="660" height="38" rx="5" fill="var(--fill5)"/>
<text class="hs-r" x="16" y="155" text-anchor="start">4 PBG → hydroxymethylbilane</text>
<text class="hs-e" x="236" y="149" text-anchor="start">PBG deaminase (HMBS)</text>
<text class="hs-d" x="440" y="149" text-anchor="start" style="fill:var(--c1)">Acute intermittent porphyria</text>
<text class="hs-s" x="440" y="164" text-anchor="start">neurovisceral; most common acute</text>
<rect x="10" y="172" width="660" height="38" rx="5" fill="var(--fill5)"/>
<text class="hs-r" x="16" y="195" text-anchor="start">→ uroporphyrinogen III</text>
<text class="hs-e" x="236" y="189" text-anchor="start">Uroporphyrinogen III synthase</text>
<text class="hs-d" x="440" y="189" text-anchor="start" style="fill:var(--c5)">Congenital erythropoietic (CEP)</text>
<text class="hs-s" x="440" y="204" text-anchor="start">photosensitive; hemolysis</text>
<rect x="10" y="212" width="660" height="38" rx="5" fill="var(--fill5)"/>
<text class="hs-r" x="16" y="235" text-anchor="start">→ coproporphyrinogen III</text>
<text class="hs-e" x="236" y="229" text-anchor="start">Uroporphyrinogen decarboxylase</text>
<text class="hs-d" x="440" y="229" text-anchor="start" style="fill:var(--c5)">Porphyria cutanea tarda</text>
<text class="hs-s" x="440" y="244" text-anchor="start">photosensitive; most common overall</text>
<rect x="10" y="252" width="660" height="38" rx="5" fill="var(--fill2)"/>
<text class="hs-r" x="16" y="275" text-anchor="start">→ protoporphyrinogen IX</text>
<text class="hs-e" x="236" y="269" text-anchor="start">Coproporphyrinogen oxidase</text>
<text class="hs-d" x="440" y="269" text-anchor="start" style="fill:var(--c4)">Hereditary coproporphyria</text>
<text class="hs-s" x="440" y="284" text-anchor="start">neurovisceral + photosensitive</text>
<rect x="10" y="292" width="660" height="38" rx="5" fill="var(--fill2)"/>
<text class="hs-r" x="16" y="315" text-anchor="start">→ protoporphyrin IX</text>
<text class="hs-e" x="236" y="309" text-anchor="start">Protoporphyrinogen oxidase</text>
<text class="hs-d" x="440" y="309" text-anchor="start" style="fill:var(--c4)">Variegate porphyria</text>
<text class="hs-s" x="440" y="324" text-anchor="start">neurovisceral + photosensitive</text>
<rect x="10" y="332" width="660" height="38" rx="5" fill="var(--fill2)"/>
<text class="hs-r" x="16" y="355" text-anchor="start">+ Fe²⁺ → heme</text>
<text class="hs-e" x="236" y="349" text-anchor="start">Ferrochelatase</text>
<text class="hs-x" x="236" y="364" text-anchor="start">✕ inhibited by lead</text>
<text class="hs-d" x="440" y="349" text-anchor="start" style="fill:var(--c5)">Erythropoietic protoporphyria</text>
<text class="hs-s" x="440" y="364" text-anchor="start">photosensitive (painful)</text>
<text class="hs-s" x="16" y="390" text-anchor="start">Blue rows = mitochondria · plain rows = cytosol</text>
<text class="hs-s" x="16" y="406" text-anchor="start">ALAS1 (liver) is repressed by heme and glucose: treat AIP attacks with glucose (mild) or hemin;</text>
<text class="hs-s" x="16" y="420" text-anchor="start">givosiran (siRNA against ALAS1) prevents attacks.</text>
<text class="hs-s" x="16" y="436" text-anchor="start">Urine: water-soluble ALA, PBG, uro-/coproporphyrin(ogen). Stool (bile): protoporphyrin(ogen).</text>
<text class="hs-s" x="16" y="450" text-anchor="start">Lead → ↑ ALA and ↑ zinc protoporphyrin (Zn inserted when Fe can’t be).</text>
</svg>`;

export default {
  summary: [
    '**Heme synthesis** starts and ends in the **mitochondria** (middle steps in the cytosol): **glycine + succinyl-CoA → ALA** by **ALA synthase** (**B6**, **rate-limiting**) → **PBG** (ALA dehydratase) → hydroxymethylbilane (PBG deaminase) → uroporphyrinogen III → coproporphyrinogen III → protoporphyrinogen IX → protoporphyrin IX → **+ Fe²⁺ → heme** (**ferrochelatase**). Bone marrow makes **80–85%** of heme; liver ~15% (cytochromes).',
    '**ALAS1** (liver, housekeeping) is repressed by **heme and glucose**; **ALAS2** (erythroid, **X-linked**) is regulated by **iron**. ALAS2 mutation or **B6 deficiency** → **sideroblastic anemia** (iron-laden mitochondria ringing the nucleus; Prussian blue). **Lead** inhibits **ALA dehydratase and ferrochelatase** → ↑ALA, ↑**zinc protoporphyrin**, microcytic anemia, **basophilic stippling**.',
    '**Porphyrias**: a block makes precursors back up. **ALA and PBG** (early) are **neurotoxic** → **neurovisceral attacks** (abdominal pain, vomiting, constipation, weakness, psychiatric symptoms, HTN/tachycardia, seizures). **Porphyrins** (later) absorb light → **photosensitivity** (blistering, hypertrichosis). **AIP** (PBG deaminase) = most common **acute**; **PCT** (uroporphyrinogen decarboxylase) = most common **overall**.',
    '**Triggers and treatment**: drugs/alcohol that induce cytochrome P450s (↑heme demand → ↑ALAS1) and **fasting/hypoglycemia** precipitate AIP; treat with **glucose** (mild) or **hemin** (severe) to repress ALAS1; **givosiran** (siRNA vs ALAS1) prevents attacks. **PCT**: lower iron (phlebotomy), treat triggers (alcohol, hepatitis C, estrogens), sun protection. Early water-soluble precursors appear in **urine**; protoporphyrin(ogen) is excreted in **stool**.',
    '**Heme degradation**: heme → biliverdin (**heme oxygenase**, releases **CO** + Fe) → **unconjugated bilirubin** (albumin-bound, lipid-soluble, **indirect**) → liver **UDP-glucuronyltransferase** → **conjugated** (water-soluble, **direct**) → bile → urobilinogen/stercobilin. Jaundice appears at **> 2–3 mg/dL**. **Crigler-Najjar** (severe UGT deficiency, kernicterus), **Gilbert** (mild, illness/fasting), **Dubin-Johnson** (MRP2 transport defect, conjugated, **black liver**).',
  ],
  sections: [
    {
      id: 'synthesis',
      title: 'Heme synthesis and its regulation',
      nodes: [
        { type: 'slide', n: 3, caption: 'Structure of heme: protoporphyrin IX ring with methyl, propionate and vinyl side chains around a central iron.', identify: ['Porphyrin ring', 'Fe²⁺', 'Propionate side chains', 'Vinyl groups'] },
        { type: 'svg', title: 'The pathway, compartments and the disorder at each step', svg: hsSvg },
        { type: 'slide', n: 5, caption: 'Heme biosynthesis from glycine and succinyl-CoA to heme; if iron is deficient, zinc is inserted instead, producing zinc protoporphyrin.', identify: ['Glycine + succinyl-CoA', 'ALA', 'Porphobilinogen', 'Protoporphyrin IX', 'Heme', 'Zinc protoporphyrin'] },
        {
          type: 'table',
          head: ['Isoform', 'Where', 'Regulation', 'Deficiency'],
          rows: [
            ['**ALAS1**', 'All tissues, especially **liver mitochondria**; rate-limiting', 'Highly variable; **repressed by heme and glucose**; induced by drugs that need P450 heme', '—'],
            ['**ALAS2**', '**Erythroid** cells; **X-linked**', 'Regulated by **iron** (iron-responsive element)', '**Sideroblastic anemia** (not porphyria)'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why glucose and hemin abort AIP attacks',
          items: [
            'In AIP, PBG deaminase runs at ~50% (autosomal dominant). Normally fine. When **ALAS1 is induced** (P450-inducing drugs, alcohol, fasting, progesterone), ALA and PBG pour into the half-working step and **back up**.',
            '**Hemin** supplies heme, which **represses ALAS1** directly. **Glucose** suppresses ALAS1 via insulin signaling (PGC-1α down). **Givosiran** silences ALAS1 mRNA.',
            'All three cut the flux **into** the blocked pathway, rather than fixing the block.',
          ],
        },
        {
          type: 'list',
          items: [
            'Where heme is needed: **bone marrow** (erythropoiesis) makes **80–85%**; **liver** (cytochromes) ~**15%**.',
            'Porphyrias are usually **not** severe enough to cause anemia (erythroid ALAS2 and hepatic ALAS1 are separate), but the **liver** is the main source of toxic intermediates in acute porphyrias.',
          ],
        },
      ],
    },
    {
      id: 'sideroblastic',
      title: 'Sideroblastic anemia and lead poisoning',
      nodes: [
        { type: 'slide', n: 7, caption: 'Sideroblastic anemia smear: hypochromic RBCs with siderotic granules (ferric iron) at the periphery; in the marrow, iron-laden mitochondria ring the nucleus (ringed sideroblasts), confirmed with Prussian blue.', identify: ['Hypochromic RBCs', 'Siderotic granules'] },
        {
          type: 'list',
          items: [
            '**Sideroblastic anemia**: **ALAS2 mutation** (X-linked) or **vitamin B6 deficiency** (e.g., **isoniazid**, beyond) → too little protoporphyrin → **iron accumulates in mitochondria** forming a ring around the nucleus (**ringed sideroblasts**).',
            'Labs (beyond lecture): **microcytic**, **↑ferritin, ↑serum iron, ↓TIBC** (iron overload pattern). Treat with **B6** when responsive.',
          ],
        },
        { type: 'slide', n: 9, caption: 'Lead-induced anemia: lead inhibits ALA dehydratase (cytosol) and ferrochelatase (mitochondria).', identify: ['ALA dehydratase (inhibited by lead)', 'Ferrochelatase (inhibited by lead)'] },
        { type: 'slide', n: 10, caption: 'Basophilic stippling in lead poisoning: precipitated ribosomes and RNA because lead blocks RNA degradation (pyrimidine 5′-nucleotidase).', identify: ['Basophilic stippling'] },
        {
          type: 'table',
          head: ['Lead poisoning', 'Mechanism / finding'],
          rows: [
            ['**Enzymes inhibited**', '**ALA dehydratase** and **ferrochelatase**'],
            ['**Labs**', '↑ **ALA** (urine), ↑ **zinc protoporphyrin** / free erythrocyte protoporphyrin, microcytic anemia, **ringed sideroblasts**'],
            ['**Smear**', '**Basophilic stippling** (RNA can’t be degraded)'],
            ['**Mimics porphyria**', '↑ALA → **abdominal pain (lead colic)**, neuropathy (**wrist/foot drop**, beyond); encephalopathy in children'],
            ['**Treatment (beyond)**', 'Remove source; **succimer** (DMSA); **EDTA ± dimercaprol** for severe/encephalopathy'],
          ],
        },
      ],
    },
    {
      id: 'porphyrias',
      title: 'Porphyrias',
      nodes: [
        { type: 'slide', n: 11, caption: 'Each porphyria is a deficiency of one heme-synthesis enzyme; precursors back up from that point. AIP is the most common acute (liver) porphyria; PCT is the most common overall.', identify: ['PBG deaminase (AIP)', 'Uroporphyrinogen decarboxylase (PCT)'] },
        {
          type: 'list',
          items: [
            'Porphyrias can be **inherited or acquired**. The **acute hepatic porphyrias (AIP, HCP, VP)** are **autosomal dominant with low penetrance**: most carriers have ~50% enzyme activity and never have an attack.',
            'Attacks: intermediates accumulate, many of them toxic. **Inducers** of heme-requiring enzymes (**alcohol, drugs**) and **hypoglycemia** precipitate attacks, especially of **AIP**.',
          ],
        },
        {
          type: 'table',
          head: ['Toxicity', 'Due to', 'Features'],
          rows: [
            ['**Neurovisceral**', '**ALA and PBG** (ALA the main neurotoxin)', '**Abdominal pain**, vomiting, constipation, muscle weakness, psychiatric symptoms, limb/head/neck/chest pain, **hypertension/tachycardia**, convulsions, sensory loss'],
            ['**Photosensitivity**', '**Porphyrins** in skin absorb light → fluorescence and **singlet O₂**', '**Blistering** on sun-exposed skin, rash, **hypertrichosis**; worst on sun-exposed areas'],
            ['**Hemolytic anemia**', 'Porphyrins in RBCs', 'Rare; only **erythropoietic** porphyrias'],
          ],
        },
        { type: 'slide', n: 16, caption: 'Heme synthesis summary with treatments: AIP (glucose for mild attacks, hemin for severe, givosiran to prevent); PCT (hepatic iron and oxidative stress create a UROD inhibitor; treat by lowering iron, removing triggers, sun protection).', identify: ['ALA synthase', 'PBG deaminase (AIP)', 'UROD (PCT)', 'Hemin', 'Givosiran'] },
        {
          type: 'table',
          head: ['Feature', 'Acute intermittent porphyria (AIP)', 'Porphyria cutanea tarda (PCT)'],
          rows: [
            ['**Enzyme**', '**PBG deaminase** (HMBS)', '**Uroporphyrinogen decarboxylase** (UROD)'],
            ['**Frequency**', 'Most common **acute** porphyria', 'Most common porphyria **overall**'],
            ['**Inheritance**', 'Autosomal dominant, low penetrance', 'Mostly **acquired** (sporadic); familial form AD (beyond)'],
            ['**Accumulates**', '**ALA, PBG** (urine; darkens on standing/light)', '**Uroporphyrin** (urine: red-brown, pink fluorescence)'],
            ['**Symptoms**', '**Neurovisceral only**: the 5 Ps (pain abdomen, port-wine urine, polyneuropathy, psych, precipitated by drugs)', '**Photosensitivity only**: blistering, fragile skin on hands, hypertrichosis'],
            ['**Triggers**', 'P450 inducers, alcohol, **fasting/low carbs**, progesterone', '**Alcohol**, **iron overload**/hemochromatosis, **hepatitis C**, HIV, **estrogens**, smoking'],
            ['**Treatment**', '**Glucose** (mild), **hemin** (severe), **givosiran** (prevention); stop triggers', '**Phlebotomy** (lower iron), **low-dose hydroxychloroquine** (beyond), avoid triggers, **sun protection**'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Inheritance wording on slide 12',
          items: [
            'Slide 12 groups PCT with "autosomal recessive, X-linked, or acquired" patterns. **Most PCT (~80%) is acquired**; the **familial** form (UROD mutation) is **autosomal dominant**. **CEP** is autosomal recessive; **X-linked protoporphyria** (ALAS2 gain of function) is the X-linked example.',
          ],
          beyondLecture: true,
        },
        { type: 'slide', n: 19, caption: 'Porphyrias by step and symptom: early blocks (ALAD, PBG deaminase) neurovisceral; middle (uroporphyrinogen synthase, decarboxylase) photosensitive; late (HCP, VP) both; EPP photosensitive.', identify: ['Neurovisceral', 'Photosensitivity', 'Both'] },
        {
          type: 'list',
          items: [
            '**Excretion pattern localizes the block**: intermediates **before coproporphyrinogen** are **water soluble → urine**; **protoporphyrinogen and protoporphyrin** are insoluble → **bile → stool**.',
            'Some porphyrias produce **red/brown urine** (urinary porphyrins or oxidized precursors). **Erythrodontia** (red-brown teeth that fluoresce under UV) is characteristic of severe **congenital erythropoietic porphyria**.',
            '**Lead poisoning** can mimic porphyria because precursors accumulate.',
          ],
        },
      ],
    },
    {
      id: 'degradation',
      title: 'Heme degradation and bilirubin',
      nodes: [
        { type: 'slide', n: 21, caption: 'Sequence of events in hemolysis: macrophages degrade Hb; globin → amino acids, Fe recycled, heme → biliverdin → bilirubin, carried on albumin to the liver, conjugated and excreted in bile to the intestine.', identify: ['Macrophage', 'Unconjugated bilirubin + albumin', 'Liver', 'Bilirubin glucuronide', 'Intestine'] },
        { type: 'slide', n: 22, caption: 'Bilirubin metabolism (Marks 44.7): RBC heme (120-day lifespan) and other heme proteins → bilirubin on albumin → UDP-glucuronate conjugation in liver → bile → bacterial conversion to urobilinogen (urine) and stercobilin (feces).', identify: ['Heme', 'CO', 'Bilirubin–albumin', 'UDP-glucuronate', 'Bilirubin diglucuronide', 'Urobilinogen', 'Stercobilin'] },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Heme oxygenase** (macrophages, spleen) opens the ring → **biliverdin** (green) + **CO** + **Fe²⁺** (recycled via transferrin/ferritin).',
            '**Biliverdin reductase** → **bilirubin** (yellow): **unconjugated**, lipid-soluble, carried on **albumin**.',
            'Liver uptake → **UDP-glucuronyltransferase (UGT1A1)** adds glucuronate → **conjugated** (water-soluble).',
            '**MRP2** secretes it into bile → gut bacteria make **urobilinogen** (some reabsorbed, excreted in urine) and **stercobilin** (brown stool).',
          ],
        },
        {
          type: 'table',
          head: ['Condition', 'Defect', 'Bilirubin', 'Clinical'],
          rows: [
            ['**Crigler-Najjar**', '**Severely defective** UDP-glucuronyltransferase', '**Unconjugated** ↑↑↑', 'Profound jaundice; **kernicterus** in infants (type I fatal without transplant; type II responds to phenobarbital, beyond)'],
            ['**Gilbert**', '**Mildly reduced** UGT activity', 'Unconjugated ↑', 'Very mild jaundice during **illness, fasting, stress**; **5–10%** of the population; benign'],
            ['**Dubin-Johnson**', '**MRP2/ABCC2** defect: can’t secrete conjugated bilirubin into bile', '**Conjugated** ↑', 'Moderate jaundice, usually asymptomatic; **black liver**'],
            ['**Rotor (beyond)**', 'Hepatic storage/reuptake defect (OATP1B)', 'Conjugated ↑', 'Like Dubin-Johnson but **no black liver**; milder'],
          ],
        },
        { type: 'slide', n: 24, caption: 'Genetic disorders of bilirubin metabolism: Crigler-Najjar, Gilbert, Dubin-Johnson. Unconjugated bilirubin is lipid soluble and can enter the brain (kernicterus).', identify: ['Crigler-Najjar', 'Gilbert', 'Dubin-Johnson', 'Kernicterus'] },
        { type: 'slide', n: 25, caption: 'Common nongenetic jaundice: normal, hemolysis (↑unconjugated, ↑urine urobilinogen), biliary obstruction (↑conjugated, bilirubinuria, pale stool), liver disease (mixed), newborn jaundice (little UGT; HbF RBCs have a shorter life).', identify: ['Normal', 'Hemolysis', 'Biliary obstruction', 'Liver disease', 'Newborn jaundice'] },
        {
          type: 'table',
          head: ['Type', 'Unconjugated', 'Conjugated', 'Urine bilirubin', 'Urine urobilinogen', 'Stool'],
          rows: [
            ['**Hemolysis** (prehepatic)', '**↑↑**', 'Normal', '**Absent**', '**↑**', 'Dark/normal'],
            ['**Hepatocellular**', '↑', '↑', 'Present', 'Normal/↑', 'Normal'],
            ['**Obstructive** (cholestatic)', 'Normal/↑', '**↑↑**', '**Present** (dark urine)', '**↓/absent**', '**Pale**'],
            ['**Neonatal (physiologic)**', '↑', 'Normal', 'Absent', '—', 'Normal'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why bilirubin in urine means conjugated',
          items: [
            '**Unconjugated** bilirubin is albumin-bound and lipid-soluble: it **is not filtered** into urine (but it **can cross the blood–brain barrier** → kernicterus).',
            '**Conjugated** bilirubin is water-soluble, so it appears in urine only when it **leaks back into blood** (obstruction or hepatocellular injury). Hemolytic jaundice is therefore **acholuric**.',
            '**Newborns** have low UGT activity and RBCs with **HbF** that live shorter → physiologic unconjugated hyperbilirubinemia; phototherapy converts bilirubin to water-soluble isomers.',
          ],
        },
        {
          type: 'list',
          items: [
            'Lab measurement: **conjugated** bilirubin reacts directly with reagent → "**direct**" bilirubin.',
            'Unconjugated is albumin-bound; adding **alcohol** releases it, so that assay measures **total** bilirubin.',
            '**Indirect (unconjugated) = total − direct.** Jaundice becomes clinically apparent at total bilirubin **> 2–3 mg/dL** (scleral icterus first).',
          ],
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'What is the rate-limiting step of heme synthesis, and its cofactor?',
      choices: [
        { text: 'Ferrochelatase; iron', why: 'Last step.' },
        { text: 'ALA synthase; pyridoxal phosphate (B6)', why: 'Correct.' },
        { text: 'ALA dehydratase; zinc', why: 'Not rate-limiting.' },
        { text: 'PBG deaminase; none', why: 'Not rate-limiting.' },
        { text: 'Heme oxygenase; NADPH', why: 'Degradation.' },
      ],
      answer: 1,
      explanation: 'Glycine + succinyl-CoA → ALA in mitochondria.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which statement about ALAS2 is correct?',
      choices: [
        { text: 'Hepatic; repressed by glucose', why: 'ALAS1.' },
        { text: 'Erythroid; X-linked; regulated by iron; deficiency causes sideroblastic anemia', why: 'Correct.' },
        { text: 'Deficiency causes AIP', why: 'AIP is PBG deaminase.' },
        { text: 'Cytosolic enzyme', why: 'Mitochondrial.' },
        { text: 'Does not need B6', why: 'It does.' },
      ],
      answer: 1,
      explanation: 'ALAS1 is the housekeeping hepatic form.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which two heme-synthesis enzymes does lead inhibit?',
      choices: [
        { text: 'ALA synthase and PBG deaminase', why: 'No.' },
        { text: 'ALA dehydratase and ferrochelatase', why: 'Correct.' },
        { text: 'UROD and CPOX', why: 'No.' },
        { text: 'Heme oxygenase and UGT', why: 'Degradation.' },
        { text: 'Only ferrochelatase', why: 'Two enzymes.' },
      ],
      answer: 1,
      explanation: '↑ALA, ↑zinc protoporphyrin.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Basophilic stippling in lead poisoning represents:',
      choices: [
        { text: 'Iron-laden mitochondria', why: 'Ringed sideroblasts.' },
        { text: 'Precipitated ribosomes/RNA from impaired RNA degradation', why: 'Correct.' },
        { text: 'Denatured Hb', why: 'Heinz bodies.' },
        { text: 'Nuclear remnants', why: 'Howell-Jolly bodies.' },
        { text: 'Hb crystals', why: 'HbC.' },
      ],
      answer: 1,
      explanation: 'Lead inhibits pyrimidine 5′-nucleotidase.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which intermediates cause the neurovisceral symptoms of acute porphyria?',
      choices: [
        { text: 'Protoporphyrins', why: 'Photosensitivity.' },
        { text: 'ALA and PBG (ALA the principal neurotoxin)', why: 'Correct.' },
        { text: 'Bilirubin', why: 'No.' },
        { text: 'Uroporphyrin', why: 'Photosensitivity.' },
        { text: 'Heme', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Early-step blocks → neurovisceral.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Why do porphyrins cause photosensitivity?',
      choices: [
        { text: 'They block melanin synthesis', why: 'No.' },
        { text: 'They absorb light and release energy as fluorescence or singlet oxygen in the skin', why: 'Correct.' },
        { text: 'They inhibit DNA repair', why: 'XP.' },
        { text: 'They cause vasculitis', why: 'No.' },
        { text: 'They are neurotoxic', why: 'ALA/PBG.' },
      ],
      answer: 1,
      explanation: 'Worst on sun-exposed skin.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Porphyria cutanea tarda is due to deficient:',
      choices: [
        { text: 'PBG deaminase', why: 'AIP.' },
        { text: 'Uroporphyrinogen decarboxylase', why: 'Correct.' },
        { text: 'Ferrochelatase', why: 'EPP.' },
        { text: 'Protoporphyrinogen oxidase', why: 'VP.' },
        { text: 'ALA dehydratase', why: 'ALAD porphyria.' },
      ],
      answer: 1,
      explanation: 'Iron and oxidative stress form a UROD inhibitor.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which heme intermediates are excreted mainly in the stool?',
      choices: [
        { text: 'ALA and PBG', why: 'Urine.' },
        { text: 'Uroporphyrin', why: 'Urine.' },
        { text: 'Protoporphyrinogen and protoporphyrin', why: 'Correct. Insoluble → bile.' },
        { text: 'Coproporphyrinogen only', why: 'Mostly urine/stool mix.' },
        { text: 'Hydroxymethylbilane', why: 'No.' },
      ],
      answer: 2,
      explanation: 'Excretion pattern helps localize the block.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which enzyme converts heme to biliverdin?',
      choices: [
        { text: 'Biliverdin reductase', why: 'Biliverdin → bilirubin.' },
        { text: 'Heme oxygenase', why: 'Correct. Releases CO and Fe.' },
        { text: 'UDP-glucuronyltransferase', why: 'Conjugation.' },
        { text: 'Ferrochelatase', why: 'Synthesis.' },
        { text: 'MRP2', why: 'Transporter.' },
      ],
      answer: 1,
      explanation: 'The only endogenous source of CO.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Total bilirubin is 4.0 mg/dL and direct bilirubin is 0.4 mg/dL. Indirect bilirubin?',
      choices: [
        { text: '4.4 mg/dL', why: 'Adds.' },
        { text: '3.6 mg/dL', why: 'Correct. Total − direct.' },
        { text: '0.4 mg/dL', why: 'That is direct.' },
        { text: '10 mg/dL', why: 'No.' },
        { text: 'Cannot be calculated', why: 'It can.' },
      ],
      answer: 1,
      explanation: 'Predominantly unconjugated: hemolysis or UGT problem.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which disorder causes conjugated hyperbilirubinemia with a black liver?',
      choices: [
        { text: 'Gilbert', why: 'Unconjugated.' },
        { text: 'Crigler-Najjar', why: 'Unconjugated.' },
        { text: 'Dubin-Johnson', why: 'Correct.' },
        { text: 'Rotor', why: 'No black liver.' },
        { text: 'Hemolysis', why: 'Unconjugated.' },
      ],
      answer: 2,
      explanation: 'MRP2 (ABCC2) defect.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Bilirubin in the urine indicates:',
      choices: [
        { text: 'Unconjugated hyperbilirubinemia', why: 'Albumin-bound; not filtered.' },
        { text: 'Conjugated bilirubin leaking back into the blood', why: 'Correct.' },
        { text: 'Hemolysis', why: 'Hemolysis is acholuric.' },
        { text: 'Gilbert syndrome', why: 'Unconjugated.' },
        { text: 'Normal physiology', why: 'Normally absent.' },
      ],
      answer: 1,
      explanation: 'Obstruction or hepatocellular disease.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 26-year-old woman develops severe abdominal pain, vomiting, constipation, tachycardia, hypertension and anxiety 3 days after starting a crash diet and phenytoin. Exam shows a soft abdomen; urine turns dark on standing; urine PBG is markedly elevated. Most appropriate acute treatment?',
      choices: [
        { text: 'IV hemin (and glucose); stop phenytoin', why: 'Correct. Represses ALAS1.' },
        { text: 'Exploratory laparotomy', why: 'Soft abdomen; neurovisceral pain.' },
        { text: 'Phlebotomy', why: 'PCT.' },
        { text: 'Sun protection', why: 'AIP has no photosensitivity.' },
        { text: 'Barbiturates for anxiety', why: 'Inducers worsen attacks.' },
      ],
      answer: 0,
      explanation: 'Fasting + P450 inducer → ↑ALAS1 → ALA/PBG back up at PBG deaminase.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 52-year-old man with heavy alcohol use and hepatitis C has fragile skin and blisters on the backs of his hands, with increased facial hair. Urine fluoresces pink under UV. Which enzyme is affected, and what is first-line therapy?',
      choices: [
        { text: 'Uroporphyrinogen decarboxylase; phlebotomy and stopping alcohol', why: 'Correct. PCT.' },
        { text: 'PBG deaminase; hemin', why: 'AIP.' },
        { text: 'Ferrochelatase; β-carotene', why: 'EPP: painful burning, no blisters.' },
        { text: 'ALA synthase; B6', why: 'Sideroblastic anemia.' },
        { text: 'ALA dehydratase; succimer', why: 'Lead.' },
      ],
      answer: 0,
      explanation: 'Hepatic iron + oxidative stress form a UROD inhibitor.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 3-year-old in a pre-1978 house has abdominal pain, irritability and microcytic anemia. Smear shows basophilic stippling; zinc protoporphyrin is elevated. Which enzymes are inhibited?',
      choices: [
        { text: 'ALA dehydratase and ferrochelatase', why: 'Correct. Lead poisoning.' },
        { text: 'ALA synthase only', why: 'B6/ALAS2.' },
        { text: 'PBG deaminase', why: 'AIP.' },
        { text: 'UROD', why: 'PCT.' },
        { text: 'G6PD', why: 'Not heme synthesis.' },
      ],
      answer: 0,
      explanation: 'Zn is inserted when ferrochelatase can’t insert Fe.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 40-year-old man on isoniazid for latent TB develops a microcytic anemia with high ferritin and serum iron; marrow shows ringed sideroblasts. Best treatment?',
      choices: [
        { text: 'Pyridoxine (B6)', why: 'Correct. Isoniazid depletes B6, the ALA synthase cofactor.' },
        { text: 'Oral iron', why: 'Iron is already high.' },
        { text: 'Folate', why: 'Not this mechanism.' },
        { text: 'Hemin', why: 'Porphyria treatment.' },
        { text: 'Phlebotomy alone', why: 'Doesn’t fix the cause.' },
      ],
      answer: 0,
      explanation: 'Lecture: B6 deficiency causes sideroblastic anemia.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A healthy 22-year-old college student becomes mildly jaundiced during finals week and a stomach flu. Total bilirubin 3.2 mg/dL, direct 0.3; Hb, LDH, haptoglobin, reticulocytes and liver enzymes are normal. Diagnosis?',
      choices: [
        { text: 'Gilbert syndrome', why: 'Correct. Mild UGT deficiency unmasked by stress/fasting.' },
        { text: 'Crigler-Najjar type I', why: 'Severe from birth.' },
        { text: 'Dubin-Johnson', why: 'Conjugated.' },
        { text: 'Hemolytic anemia', why: 'Hemolysis labs are normal.' },
        { text: 'Biliary obstruction', why: 'Conjugated, abnormal LFTs.' },
      ],
      answer: 0,
      explanation: 'Benign; reassure.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 60-year-old man has painless jaundice, dark urine, pale stools and weight loss. Which urine/stool pattern fits?',
      choices: [
        { text: 'Urine bilirubin present, urine urobilinogen low, pale stool', why: 'Correct. Obstruction (e.g., pancreatic head mass).' },
        { text: 'Urine bilirubin absent, urobilinogen high', why: 'Hemolysis.' },
        { text: 'Unconjugated bilirubin only', why: 'Conjugated rises.' },
        { text: 'Normal urine', why: 'Dark urine.' },
        { text: 'Dark stools', why: 'Pale: no stercobilin.' },
      ],
      answer: 0,
      explanation: 'No bilirubin reaches the gut, so no urobilinogen or stercobilin.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A newborn has severe unconjugated hyperbilirubinemia (25 mg/dL) from day 2, unresponsive to phenobarbital, with lethargy and hypertonia. Which defect, and which complication is feared?',
      choices: [
        { text: 'Absent UDP-glucuronyltransferase (Crigler-Najjar type I); kernicterus', why: 'Correct.' },
        { text: 'MRP2 defect; black liver', why: 'Dubin-Johnson, conjugated.' },
        { text: 'Mild UGT deficiency; none', why: 'Gilbert is mild.' },
        { text: 'Biliary atresia; cirrhosis', why: 'Conjugated.' },
        { text: 'PBG deaminase; neuropathy', why: 'AIP.' },
      ],
      answer: 0,
      explanation: 'Unconjugated bilirubin crosses the BBB.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A woman with known AIP asks why her attacks come during dieting. What is the mechanism?',
      choices: [
        { text: 'Low glucose removes repression of hepatic ALAS1, raising flux into the partly blocked pathway so ALA and PBG accumulate', why: 'Correct.' },
        { text: 'Fasting inhibits PBG deaminase directly', why: 'It raises flux upstream.' },
        { text: 'Fasting increases heme, which is toxic', why: 'Heme represses ALAS1.' },
        { text: 'Fasting causes photosensitivity', why: 'AIP has none.' },
        { text: 'Ketones are neurotoxic in AIP', why: 'Not the mechanism.' },
      ],
      answer: 0,
      explanation: 'Treat/prevent with carbohydrate (glucose).',
      omm: false,
    },
  ],
};
