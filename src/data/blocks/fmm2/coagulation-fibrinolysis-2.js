// Source: FMM2/Biochemistry.zip › Coagulation and Fibrinolysis2 FA26 CANVAS.pptx (19 slides)
// Content marked beyondLecture is board-standard material not on the slides.
// Patient photos (slides 5, 6, 10: hemarthrosis/bruising, swollen leg) intentionally not reproduced.

const labSvg = `
<svg viewBox="0 0 680 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Reading a coagulation panel. Start with the platelet count. Low platelets with normal PT and aPTT: thrombocytopenia. Low platelets with long PT and aPTT, low fibrinogen and high D-dimer: DIC. Normal platelets: isolated long PT means factor VII deficiency, early vitamin K deficiency or warfarin. Isolated long aPTT means factor VIII, IX, XI or XII deficiency, heparin, or an inhibitor; vWD can mildly prolong it. Both long means common pathway (X, V, II, fibrinogen), vitamin K deficiency, liver disease or a large warfarin effect. Everything normal with mucosal bleeding suggests vWD or a platelet function defect; with thrombosis suggests factor V Leiden or another thrombophilia">
<style>
.lb-t{fill:var(--ink);font-size:13px;font-weight:700}
.lb-n{fill:var(--ink);font-size:12px;font-weight:700}
.lb-s{fill:var(--muted);font-size:11px}
.lb-c{fill:var(--ink);font-size:11px}
</style>
<defs><marker id="lb-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker></defs>
<text class="lb-t" x="340" y="18" text-anchor="middle">Reading a coagulation panel</text>
<rect x="270" y="32" width="140" height="30" rx="6" fill="var(--fill5)" stroke="var(--line)"/><text class="lb-n" x="340" y="52" text-anchor="middle">Platelet count?</text>
<line x1="300" y1="62" x2="150" y2="92" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#lb-ar)"/>
<line x1="380" y1="62" x2="500" y2="92" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#lb-ar)"/>
<text class="lb-s" x="200" y="74" text-anchor="middle">LOW</text><text class="lb-s" x="460" y="74" text-anchor="middle">NORMAL → PT / aPTT?</text>
<rect x="20" y="96" width="250" height="62" rx="6" fill="var(--fill4)" stroke="var(--line)"/>
<text class="lb-n" x="30" y="114">PT, aPTT normal</text>
<text class="lb-c" x="30" y="130">Thrombocytopenia (ITP, drugs,</text>
<text class="lb-c" x="30" y="145">marrow damage): petechiae</text>
<rect x="20" y="168" width="250" height="78" rx="6" fill="var(--fill1)" stroke="var(--line)"/>
<text class="lb-n" x="30" y="186">PT and aPTT long, ↓ fibrinogen,</text>
<text class="lb-n" x="30" y="201">↑↑ D-dimer, schistocytes</text>
<text class="lb-c" x="30" y="218">DIC (consumption of platelets</text>
<text class="lb-c" x="30" y="233">and factors; sepsis, trauma)</text>
<rect x="300" y="96" width="170" height="70" rx="6" fill="var(--fill2)" stroke="var(--line)"/>
<text class="lb-n" x="310" y="114">PT long only</text>
<text class="lb-c" x="310" y="130">VII deficiency, early</text>
<text class="lb-c" x="310" y="145">vitamin K deficiency,</text>
<text class="lb-c" x="310" y="160">warfarin</text>
<rect x="490" y="96" width="170" height="70" rx="6" fill="var(--fill2)" stroke="var(--line)"/>
<text class="lb-n" x="500" y="114">aPTT long only</text>
<text class="lb-c" x="500" y="130">VIII, IX, XI (XII) def.,</text>
<text class="lb-c" x="500" y="145">heparin, inhibitor;</text>
<text class="lb-c" x="500" y="160">vWD (mild)</text>
<rect x="300" y="176" width="170" height="70" rx="6" fill="var(--fill3)" stroke="var(--line)"/>
<text class="lb-n" x="310" y="194">Both long</text>
<text class="lb-c" x="310" y="210">Common path (X, V, II, I),</text>
<text class="lb-c" x="310" y="225">vitamin K def., liver</text>
<text class="lb-c" x="310" y="240">disease, high-dose warfarin</text>
<rect x="490" y="176" width="170" height="70" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="lb-n" x="500" y="194">Both normal</text>
<text class="lb-c" x="500" y="210">Bleeding: vWD, platelet</text>
<text class="lb-c" x="500" y="225">function, XIII deficiency</text>
<text class="lb-c" x="500" y="240">Clotting: FVL, G20210A</text>
<rect x="20" y="262" width="640" height="64" rx="6" fill="none" stroke="var(--line)" stroke-dasharray="4 3"/>
<text class="lb-n" x="30" y="282">Prolonged aPTT or PT? Do a 50:50 mixing study with normal plasma</text>
<text class="lb-c" x="30" y="300">Corrects → factor DEFICIENCY (normal plasma supplies ≥50% of each factor)</text>
<text class="lb-c" x="30" y="316">Does not correct → INHIBITOR (anti-factor VIII antibody, lupus anticoagulant, heparin)</text>
</svg>`

export default {
  summary: [
    '**Primary vs secondary hemostasis defects:** platelet/vWF problems bleed **immediately** into **skin and mucosa** (petechiae, epistaxis, menorrhagia); factor deficiencies bleed **late** into **deep tissues** (hemarthrosis, muscle hematomas, CNS, retroperitoneum).',
    '**Hemophilia A** (factor **VIII**) and **B** (factor **IX**, Christmas disease) are **X-linked recessive**, clinically identical, with **↑ aPTT, normal PT and platelets**; B is ~4× rarer and about one-third of cases arise from **new mutations**. Treat with recombinant factor; **emicizumab** bridges IXa and X; newer: **fitusiran** (siRNA lowering antithrombin) and AAV **gene therapy**.',
    '**von Willebrand disease** is the **most common inherited bleeding disorder** (~1%, usually **autosomal dominant**): mucosal bleeding, ↓ **ristocetin cofactor** activity, ± ↑ aPTT (vWF stabilizes VIII); treat with **desmopressin** (releases stored vWF) or vWF ± VIII.',
    '**Thrombophilia:** **factor V Leiden** (Va resistant to **activated protein C**; most common inherited, AD with incomplete penetrance), **prothrombin G20210A** (↑ prothrombin expression), antithrombin/protein C/protein S deficiency. **DIC** is always **secondary** (sepsis, shock): clotting and bleeding at once from consumption.',
    '**Tests:** **PT/INR** = extrinsic + common (VII; **warfarin**, vitamin K deficiency); **aPTT** = intrinsic + common (**heparin**, hemophilia); **thrombin time** = fibrinogen function (or heparin contamination); none measure **XIII**. **Mixing study**: corrects → deficiency, no correction → inhibitor. **D-dimer**: negative rules out VTE/PE (with low pretest probability); positive needs imaging.',
  ],
  sections: [
    {
      id: 'patterns',
      title: 'Bleeding vs clotting disorders',
      nodes: [
        { type: 'slide', n: 3, caption: 'Hereditary and acquired bleeding and thrombotic disorders.', identify: ['Hereditary bleeding: vWD, hemophilia A, B, C, factor deficiencies', 'Hereditary thrombophilia: AT, protein C, protein S, factor V Leiden, prothrombin 20210A', 'Acquired: DIC, vitamin K deficiency, liver disease'] },
        { type: 'slide', n: 4, caption: 'Patterns of clinical bleeding: primary (platelet/vascular) vs secondary (coagulation factor) hemostasis.', identify: ['Onset: immediate vs delayed', 'Sites: skin/mucosa vs deep tissue', 'Form: petechiae vs hematomas'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the bleeding patterns differ',
          text: 'Capillaries are sealed by **platelets alone**, so platelet or vWF defects leak right away at the smallest vessels: **petechiae**, gum and nose bleeding, heavy periods. A platelet plug still forms when **factors** are missing, so the first seal holds, but it is never reinforced with **fibrin**. It fails hours later under the pressure of larger vessels → **delayed** bleeding into **joints and muscles**.',
        },
        {
          type: 'table',
          head: ['Disorder', 'Category', 'Key lab'],
          rows: [
            ['Thrombocytopenia, Bernard-Soulier, Glanzmann, **vWD**, scurvy', 'Primary hemostasis', 'Platelets ↓ or function abnormal; PT normal'],
            ['Hemophilia A, B, C; factor deficiencies; liver disease; vitamin K deficiency', 'Secondary hemostasis', 'PT and/or aPTT ↑'],
            ['**DIC**', 'Both (consumptive)', 'Everything abnormal + ↑ D-dimer'],
            ['Factor V Leiden, prothrombin G20210A, AT/protein C/S deficiency', 'Thrombophilia', 'Routine PT/aPTT normal'],
          ],
        },
      ],
    },
    {
      id: 'hemophilia',
      title: 'Hemophilias',
      nodes: [
        {
          type: 'table',
          head: ['', '**Hemophilia A** (classic)', '**Hemophilia B** (Christmas disease)', 'Hemophilia C (beyond)'],
          rows: [
            ['Factor', '**VIII** (cofactor)', '**IX** (serine protease)', 'XI'],
            ['Inheritance', '**X-linked recessive**', '**X-linked recessive**; ~⅓ new mutations', 'Autosomal recessive (Ashkenazi Jewish)'],
            ['Frequency', 'Most common hemophilia', '~**4× less common** than A', 'Rare; mild'],
            ['Presentation', '**Hemarthrosis**, muscle hematomas, easy bruising, prolonged bleeding after wounds/surgery; severity tracks factor level', 'Same', 'Bleeding after surgery/trauma'],
            ['Labs', '↑ **aPTT**, normal PT, platelets, bleeding time', 'Same', '↑ aPTT'],
            ['Standard therapy', 'Recombinant **VIII**; **emicizumab**', 'Recombinant **IX**', 'FFP or XI concentrate'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'How emicizumab replaces factor VIII',
          text: 'Factor VIIIa\'s job is to hold **IXa** next to its substrate **X** on the platelet membrane (the tenase complex). **Emicizumab** is a **bispecific antibody** with one arm binding IXa and the other binding X, doing the same bridging. Because it is not factor VIII, **anti-VIII inhibitor antibodies** do not neutralize it, and it is given subcutaneously weekly or less often. It does nothing for hemophilia B (no IX to bridge).',
        },
        {
          type: 'list',
          title: 'Recently FDA-approved hemophilia treatments',
          items: [
            '**Fitusiran**: an **siRNA** that lowers **antithrombin** production, rebalancing hemostasis toward clotting in hemophilia A or B (works with or without inhibitors).',
            '**Gene therapy** (one-time AAV vector to the liver): **Hemgenix** (hemophilia B, factor IX), **Roctavian** (hemophilia A, factor VIII).',
            'Gene therapy limits: pre-existing **neutralizing antibodies to AAV** exclude patients, treatment induces **lifelong anti-AAV antibodies** (no redosing), adults only, ~**$3.5 million**, and questionable **durability** for Roctavian.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Board traps',
          items: [
            '**Desmopressin** helps **mild hemophilia A** (releases stored VIII/vWF) but **not** hemophilia B.',
            'A hemophilia patient whose bleeding stops responding to factor VIII and whose aPTT **does not correct** on mixing has developed an **inhibitor** (anti-VIII IgG); options: bypassing agents (rFVIIa) or emicizumab.',
            'Avoid **IM injections and NSAIDs** in hemophilia.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'vwd',
      title: 'von Willebrand disease and acquired bleeding',
      nodes: [
        {
          type: 'p',
          text: '**vWF** has two jobs: it lets **platelets bind** to injured vessel (GP Ib → vWF → collagen) and it **carries and stabilizes factor VIII** in plasma. So vWD is mainly a **primary hemostasis** problem (mucosal bleeding), and low vWF can also lower VIII enough to **prolong the aPTT**.',
        },
        {
          type: 'table',
          head: ['Feature', 'von Willebrand disease'],
          rows: [
            ['Frequency', '**Most common inherited bleeding disorder** (~1% of people)'],
            ['Inheritance', 'Most commonly **autosomal dominant** (type 1, quantitative); type 3 is AR and severe (beyond)'],
            ['Symptoms', 'Often mild or asymptomatic: **epistaxis, gum bleeding, easy bruising, menorrhagia**, bleeding after dental work'],
            ['Labs', 'Normal platelet count and PT; aPTT normal or ↑; ↓ vWF antigen; ↓ **ristocetin cofactor activity** (ristocetin makes platelets aggregate only when vWF is present)'],
            ['Acquired vWD', 'Autoimmune disease, cancer, certain medications (and aortic stenosis; beyond)'],
            ['Treatment', '**Desmopressin (DDAVP)**: releases stored vWF (and VIII) from endothelial **Weibel-Palade bodies**; vWF ± VIII concentrate for severe disease or surgery'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'How much more common is vWD?',
          text: 'Slide 8 says vWD is "2x more" common than hemophilia A while also estimating 1% of the population. On prevalence alone the gap is far larger (hemophilia A is about 1 in 5,000 male births); the smaller ratio reflects how many people with vWD are actually symptomatic and diagnosed. For boards: **vWD = most common inherited bleeding disorder.**',
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Acquired bleeding disorders',
          head: ['Cause', 'Mechanism', 'Pattern'],
          rows: [
            ['**Vitamin K deficiency**', 'No γ-carboxylation of II, VII, IX, X. **Newborns** (sterile gut, little in breast milk, poor placental transfer: **hemorrhagic disease of the newborn**), **biliary obstruction** (fat malabsorption), **long-term antibiotics** (kill gut flora)', '↑ PT first (VII), then ↑ aPTT'],
            ['**Thrombocytopenia**', '**Autoimmune destruction** (ITP), **marrow damage** (radiation, chemicals, **sulfa** antibiotics)', 'Petechiae; normal PT/aPTT'],
            ['**Liver disease**', 'The liver makes most clotting factors (all except vWF and part of VIII; beyond)', '↑ PT (and aPTT); not corrected by vitamin K'],
            ['**DIC**', 'Consumption (see below)', 'All abnormal'],
          ],
        },
      ],
    },
    {
      id: 'thrombosis',
      title: 'Thrombosis and thrombophilia',
      nodes: [
        {
          type: 'table',
          head: ['', '**Venous thromboembolism (VTE)**', '**Arterial thromboembolism**'],
          rows: [
            ['What goes wrong', 'Blocked **venous return** + inflammation → **swelling, pain**', 'Blocked **inflow** → **ischemia/infarction**'],
            ['Examples', '**DVT** (usually legs) → dislodges → right heart → **pulmonary embolism**', '**MI, ischemic stroke, limb gangrene**'],
            ['Clot type (beyond)', '"Red" clot: fibrin + RBCs (stasis)', '"White" clot: platelet-rich (high shear)'],
            ['Prevention/treatment (beyond)', 'Anticoagulants (heparin, warfarin, DOACs)', 'Antiplatelets (aspirin, P2Y12 inhibitors)'],
          ],
        },
        {
          type: 'list',
          title: 'Factor V Leiden thrombophilia',
          items: [
            '**Point mutation** in factor V (**Arg506Gln**, beyond) at the site where **activated protein C** cleaves → Va **resists inactivation** and keeps making thrombin.',
            '**Most common inherited thrombophilia**, mainly people of **European descent**; **autosomal dominant with incomplete penetrance**.',
            '**Dramatically increased DVT risk** (heterozygotes ~5–7×, homozygotes far higher; beyond); slightly ↑ **pregnancy loss**.',
            'Lab: **APC resistance assay** (beyond) and genetic test; routine PT/aPTT normal.',
          ],
        },
        {
          type: 'p',
          text: '**Prothrombin G20210A** is a mutation in the prothrombin gene\'s **3′ untranslated region** (beyond) that **increases prothrombin expression**: more substrate, more thrombin, more clotting. Other inherited thrombophilias: **antithrombin, protein C and protein S deficiency**. Acquired risks include elevated VIII, IX, XI or fibrinogen and fibrinolysis defects.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Virchow\'s triad (beyond lecture)',
          text: '**Stasis** (immobility, long flights, surgery), **endothelial injury** (surgery, trauma), **hypercoagulability** (factor V Leiden, cancer, OCPs, pregnancy, antiphospholipid syndrome). A young patient with an unprovoked DVT or recurrent pregnancy loss → think **inherited thrombophilia**.',
          beyondLecture: true,
        },
        {
          type: 'list',
          title: 'Disseminated intravascular coagulation (DIC)',
          items: [
            '**Systemic activation** of coagulation → **microclots** (with fibrinolysis) throughout the circulation.',
            'Clots cause organ ischemia, and the clotting **consumes** platelets and factors → **bleeding** (**consumptive coagulopathy**).',
            '**Most important concept:** DIC is **secondary** to an underlying disorder, most often **sepsis or shock** (also trauma, obstetric complications, malignancy; beyond). Treat the cause.',
            'Labs (beyond): ↓ platelets, ↑ PT and aPTT, ↓ fibrinogen, ↑↑ **D-dimer**, **schistocytes**.',
          ],
        },
      ],
    },
    {
      id: 'tests',
      title: 'Laboratory tests of clotting',
      nodes: [
        { type: 'slide', n: 15, caption: 'Tests map onto the pathways: aPTT (surface activation → intrinsic + common), PT (tissue thromboplastin → extrinsic + common), thrombin time (fibrinogen → fibrin).', identify: ['aPTT: XII, PK, HK, XI, IX, VIII + common', 'PT: VII + common', 'Common: X, V, II, fibrinogen', 'Thrombin time'] },
        {
          type: 'p',
          text: 'Blood is drawn into a **citrate** tube (citrate chelates Ca²⁺ so the sample cannot clot) and **plasma** is separated by centrifugation. Each test adds back **Ca²⁺** plus a specific trigger. **Thromboplastin** = tissue factor (FIII) + phospholipid + Ca²⁺ → starts the **PT**. **Partial thromboplastin** = phospholipid + Ca²⁺ only (no TF) → used for the **aPTT**, with a surface activator. **None of these tests measures fibrin crosslinking (factor XIII).**',
        },
        {
          type: 'table',
          head: ['Test', 'Trigger', 'Measures', 'Normal', 'Used for'],
          rows: [
            ['**aPTT**', 'Surface activator (silica, kaolin) + PL + Ca²⁺ in platelet-poor plasma', '**Intrinsic + common** (XII, XI, IX, VIII, X, V, II, I)', '**30–40 s**', 'Monitor **unfractionated heparin**; hemophilia screen'],
            ['**PT / INR**', 'Tissue factor + PL + Ca²⁺', '**Extrinsic + common** (VII, X, V, II, I)', '**~10–13 s**; **INR 1**', 'Monitor **warfarin**; sensitive to **vitamin K deficiency** and liver disease'],
            ['**Thrombin time**', 'Add exogenous thrombin', '**Fibrinogen** amount/function', 'Lab-specific', 'Fibrinogen deficiency/dysfibrinogenemia; **heparin contamination**'],
            ['**D-dimer**', 'Immunoassay', 'Terminal product of **crosslinked fibrin** degradation', 'Below cutoff', 'DIC, DVT, PE'],
            ['Mixing study', 'Patient plasma 50:50 with normal plasma', 'Deficiency vs inhibitor', '', 'After an unexplained ↑ aPTT or PT'],
          ],
        },
        { type: 'slide', n: 16, caption: 'aPTT: silica activates the intrinsic pathway; after a prolonged aPTT, mix patient plasma 50:50 with control plasma.', identify: ['Surface activator + PL + Ca²⁺', 'Normalizes → factor deficiency', 'No change → factor inhibitor'] },
        { type: 'slide', n: 17, caption: 'PT: tissue factor + PL + Ca²⁺ tests extrinsic and common pathways; INR standardizes PT across labs using a certified plasma.', identify: ['Tissue factor/VIIa', 'Normal INR = 1', 'Follows coumadin; sensitive to vitamin K deficiency'] },
        { type: 'slide', n: 18, caption: 'Thrombin time: adding thrombin directly isolates fibrinogen → fibrin conversion.', identify: ['Exogenous thrombin', 'Fibrinogen → soluble fibrin monomers → polymerized clot'] },
        { type: 'svg', title: 'Interpreting the panel', svg: labSvg },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why INR exists and why mixing works',
          items: [
            '**INR** = (patient PT ÷ normal PT)^ISI. Thromboplastin reagents differ in potency; the **ISI** (international sensitivity index, from calibration against a certified standard) corrects for that, so an INR of 2.5 means the same in any lab. Normal ≈ 1; warfarin target usually 2–3 (beyond).',
            'A plasma with **50% of normal** factor levels clots almost normally, so a **deficient** sample **corrects** when mixed with normal plasma. An **inhibitor** (antibody) in the patient plasma also attacks the normal plasma\'s factor → **no correction**.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'D-dimer: sensitive, not specific',
          text: 'A D-dimer **below the cutoff rules out** VTE/PE in a patient with **low pretest probability**; a **positive** result is nonspecific (surgery, pregnancy, cancer, infection, age) and needs **imaging** (compression ultrasound for DVT, CT pulmonary angiography for PE).',
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which bleeding pattern suggests a secondary hemostasis (coagulation factor) defect?',
      choices: [
        { text: 'Petechiae on the legs', why: 'Primary.' },
        { text: 'Epistaxis and gum bleeding', why: 'Mucosal: primary.' },
        { text: 'Delayed bleeding into a knee joint after minor trauma', why: 'Correct.' },
        { text: 'Immediate oozing from a small cut', why: 'Primary.' },
        { text: 'Menorrhagia since menarche', why: 'Classic vWD.' },
      ],
      answer: 2,
      explanation: 'Deep, delayed bleeding = factor deficiency.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Hemophilia B results from deficiency of:',
      choices: [
        { text: 'Factor VIII', why: 'Hemophilia A.' },
        { text: 'Factor IX', why: 'Correct.' },
        { text: 'Factor XI', why: 'Hemophilia C.' },
        { text: 'von Willebrand factor', why: 'vWD.' },
        { text: 'Factor XIII', why: 'Crosslinking defect.' },
      ],
      answer: 1,
      explanation: 'Christmas disease; X-linked recessive.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Emicizumab treats hemophilia A by:',
      choices: [
        { text: 'Replacing factor VIII protein', why: 'It is an antibody.' },
        { text: 'Bridging factor IXa and factor X, mimicking factor VIIIa', why: 'Correct.' },
        { text: 'Lowering antithrombin', why: 'Fitusiran.' },
        { text: 'Releasing stored vWF', why: 'Desmopressin.' },
        { text: 'Delivering a factor VIII gene', why: 'Roctavian.' },
      ],
      answer: 1,
      explanation: 'Bispecific monoclonal antibody.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Fitusiran treats hemophilia by:',
      choices: [
        { text: 'Silencing antithrombin mRNA', why: 'Correct. siRNA.' },
        { text: 'Inhibiting factor Xa', why: 'Opposite.' },
        { text: 'Stimulating vWF release', why: 'Desmopressin.' },
        { text: 'Correcting the factor IX gene', why: 'Gene therapy.' },
        { text: 'Blocking plasmin', why: 'Antifibrinolytics.' },
      ],
      answer: 0,
      explanation: 'Less antithrombin → more thrombin generation.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'The most common inherited bleeding disorder is:',
      choices: [
        { text: 'Hemophilia A', why: 'Most common hemophilia, not most common bleeding disorder.' },
        { text: 'Hemophilia B', why: 'Rarer.' },
        { text: 'von Willebrand disease', why: 'Correct.' },
        { text: 'Factor V Leiden', why: 'A thrombophilia.' },
        { text: 'Bernard-Soulier', why: 'Rare.' },
      ],
      answer: 2,
      explanation: '~1% of the population; usually AD.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Why can von Willebrand disease prolong the aPTT?',
      choices: [
        { text: 'vWF is a serine protease of the intrinsic pathway', why: 'It is not an enzyme.' },
        { text: 'vWF stabilizes factor VIII, so low vWF lowers VIII', why: 'Correct.' },
        { text: 'vWF activates factor XII', why: 'No.' },
        { text: 'vWF is vitamin K-dependent', why: 'No.' },
        { text: 'Platelets are needed for the aPTT', why: 'Platelet-poor plasma is used.' },
      ],
      answer: 1,
      explanation: 'VIII has a short half-life without vWF.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Desmopressin helps patients with type 1 vWD because it:',
      choices: [
        { text: 'Increases hepatic vWF synthesis', why: 'Made by endothelium and megakaryocytes.' },
        { text: 'Releases stored vWF from endothelial Weibel-Palade bodies', why: 'Correct.' },
        { text: 'Inhibits plasmin', why: 'Tranexamic acid.' },
        { text: 'Activates platelets via TXA₂', why: 'No.' },
        { text: 'Supplies factor VIII', why: 'It raises VIII indirectly.' },
      ],
      answer: 1,
      explanation: 'V2-receptor-mediated release.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Factor V Leiden causes thrombosis because mutant factor Va:',
      choices: [
        { text: 'Is overproduced', why: 'That is prothrombin G20210A logic.' },
        { text: 'Cannot be cleaved by activated protein C', why: 'Correct.' },
        { text: 'Binds antithrombin poorly', why: 'Va is not an antithrombin target.' },
        { text: 'Activates platelets directly', why: 'No.' },
        { text: 'Blocks plasminogen', why: 'No.' },
      ],
      answer: 1,
      explanation: 'APC resistance.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'The prothrombin G20210A mutation increases thrombosis risk by:',
      choices: [
        { text: 'Making thrombin resistant to antithrombin', why: 'No.' },
        { text: 'Increasing prothrombin expression', why: 'Correct.' },
        { text: 'Blocking protein C activation', why: 'No.' },
        { text: 'Removing a Gla domain', why: 'No.' },
        { text: 'Inhibiting tPA', why: 'No.' },
      ],
      answer: 1,
      explanation: '3′ UTR variant → more mRNA/protein.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The PT assesses which factors?',
      choices: [
        { text: 'XII, XI, IX, VIII', why: 'Intrinsic: aPTT.' },
        { text: 'VII, X, V, II, fibrinogen', why: 'Correct.' },
        { text: 'XIII only', why: 'No routine test.' },
        { text: 'vWF and platelets', why: 'Not PT.' },
        { text: 'Fibrinogen only', why: 'Thrombin time.' },
      ],
      answer: 1,
      explanation: 'Extrinsic + common.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'A prolonged aPTT corrects completely after a 50:50 mix with normal plasma. This indicates:',
      choices: [
        { text: 'A factor inhibitor', why: 'Would not correct.' },
        { text: 'A factor deficiency', why: 'Correct.' },
        { text: 'Heparin contamination', why: 'Would not correct.' },
        { text: 'Thrombocytopenia', why: 'Plasma test.' },
        { text: 'Factor XIII deficiency', why: 'Not detected.' },
      ],
      answer: 1,
      explanation: 'Normal plasma supplies the missing factor.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which statement about D-dimer is correct?',
      choices: [
        { text: 'A positive result confirms pulmonary embolism', why: 'Nonspecific.' },
        { text: 'A level below cutoff helps rule out VTE in low-probability patients', why: 'Correct.' },
        { text: 'It measures fibrinogen function', why: 'Thrombin time.' },
        { text: 'It is a product of uncrosslinked fibrinogen', why: 'Requires crosslinked fibrin.' },
        { text: 'It is decreased in DIC', why: 'Increased.' },
      ],
      answer: 1,
      explanation: 'High sensitivity, low specificity.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 6-year-old boy has a swollen, warm right knee after a minor fall. His maternal uncle had "bleeding problems." Platelets 260,000/µL, PT 12 s, aPTT 72 s; a 50:50 mix corrects the aPTT. Factor VIII is 2%. Which therapy targets the defect without needing factor VIII protein?',
      choices: [
        { text: 'Recombinant factor IX', why: 'Wrong factor.' },
        { text: 'Emicizumab', why: 'Correct.' },
        { text: 'Vitamin K', why: 'Not vitamin K-dependent.' },
        { text: 'Platelet transfusion', why: 'Platelets normal.' },
        { text: 'Heparin', why: 'Worsens bleeding.' },
      ],
      answer: 1,
      explanation: 'Severe hemophilia A; recombinant VIII also standard.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 19-year-old woman has heavy periods since menarche, frequent nosebleeds and prolonged bleeding after wisdom-tooth extraction. Her father has similar symptoms. Platelets 240,000/µL, PT normal, aPTT 43 s (mildly long). Which test result is expected?',
      choices: [
        { text: 'Factor IX 5%', why: 'X-linked; male pattern.' },
        { text: 'Decreased ristocetin cofactor activity', why: 'Correct. vWD.' },
        { text: 'Positive factor V Leiden', why: 'Thrombophilia.' },
        { text: 'Low fibrinogen and high D-dimer', why: 'DIC.' },
        { text: 'Giant platelets on smear', why: 'Bernard-Soulier.' },
      ],
      answer: 1,
      explanation: 'AD, mucosal bleeding, mild aPTT prolongation from low VIII.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 3-day-old breastfed infant born at home has oozing from the umbilical stump and blood in the stool. Platelets are normal; PT 36 s, aPTT 55 s, thrombin time normal. His parents declined newborn injections. What is the mechanism?',
      choices: [
        { text: 'Absent factor VIII', why: 'PT would be normal.' },
        { text: 'Failure to γ-carboxylate factors II, VII, IX and X', why: 'Correct.' },
        { text: 'Consumption of fibrinogen', why: 'TT normal; not DIC.' },
        { text: 'Antibodies against platelets', why: 'Platelets normal.' },
        { text: 'Liver agenesis', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Hemorrhagic disease of the newborn; prevented by IM vitamin K at birth.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 34-year-old woman of European descent has her second DVT. She has had two first-trimester losses; her mother had a clot at 40. PT and aPTT are normal. Which mechanism is most likely?',
      choices: [
        { text: 'Factor Va resistant to activated protein C', why: 'Correct. Factor V Leiden.' },
        { text: 'Low factor VIII', why: 'Bleeding.' },
        { text: 'Antibodies against heparin–PF4', why: 'No heparin.' },
        { text: 'Defective GP Ib', why: 'Bleeding.' },
        { text: 'Vitamin K deficiency', why: 'Bleeding.' },
      ],
      answer: 0,
      explanation: 'Most common inherited thrombophilia; AD, incomplete penetrance.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 58-year-old man in septic shock oozes blood from IV sites and has cool, mottled fingers. Platelets 40,000/µL, PT and aPTT prolonged, fibrinogen 90 mg/dL, D-dimer markedly elevated, schistocytes on smear. What is the most important step?',
      choices: [
        { text: 'Start warfarin', why: 'No.' },
        { text: 'Treat the underlying sepsis', why: 'Correct. DIC is secondary.' },
        { text: 'Give recombinant factor VIII', why: 'Not the defect.' },
        { text: 'Give tranexamic acid alone', why: 'Can worsen thrombosis.' },
        { text: 'Splenectomy', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Support with platelets, FFP, cryoprecipitate only for active bleeding.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 70-year-old man with no bleeding history develops large spontaneous bruises and a thigh hematoma. aPTT 68 s, PT normal; the aPTT does not correct after a 50:50 mix (incubated). Factor VIII is 3%. What is the diagnosis?',
      choices: [
        { text: 'Mild hemophilia A', why: 'Lifelong and corrects on mixing.' },
        { text: 'Acquired hemophilia (autoantibody inhibitor to factor VIII)', why: 'Correct.' },
        { text: 'Vitamin K deficiency', why: 'PT would be long.' },
        { text: 'Factor V Leiden', why: 'Thrombosis.' },
        { text: 'Thrombocytopenia', why: 'Platelet problem.' },
      ],
      answer: 1,
      explanation: 'Elderly, postpartum, autoimmune or malignancy associations; lupus anticoagulant also fails to correct but causes clots.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 45-year-old man with alcohol-related cirrhosis has PT 22 s and aPTT 48 s. Ten mg of IV vitamin K is given; 24 hours later the PT is unchanged. Why?',
      choices: [
        { text: 'He has a factor VIII inhibitor', why: 'Would not prolong PT.' },
        { text: 'The liver cannot synthesize enough clotting factor protein, even with vitamin K available', why: 'Correct.' },
        { text: 'Vitamin K takes 2 weeks to work', why: 'Hours to a day.' },
        { text: 'Vitamin K is destroyed by alcohol', why: 'No.' },
        { text: 'He has hemophilia B', why: 'PT normal in hemophilia.' },
      ],
      answer: 1,
      explanation: 'Synthetic failure vs vitamin K deficiency: vitamin K corrects only the latter.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A 52-year-old woman 2 weeks after hip surgery has sudden dyspnea, HR 110, SpO₂ 90% and a swollen left calf. Her D-dimer is elevated. What is the correct interpretation?',
      choices: [
        { text: 'The D-dimer confirms PE; no imaging is needed', why: 'Nonspecific, especially after surgery.' },
        { text: 'The D-dimer is consistent but nonspecific; confirm with CT pulmonary angiography (and leg ultrasound)', why: 'Correct.' },
        { text: 'A high D-dimer means DIC', why: 'No other DIC findings.' },
        { text: 'The D-dimer reflects fibrinogen deficiency', why: 'No.' },
        { text: 'A high D-dimer rules out PE', why: 'Backwards.' },
      ],
      answer: 1,
      explanation: 'With high pretest probability, go straight to imaging.',
      omm: false,
    },
  ],
}
