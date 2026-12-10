// Source: FMM2/Biochemistry.zip › Coagulation and Fibrinolysis1 FA26 CANVAS.pptx (31 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const plugSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Primary hemostasis. Vessel injury exposes subendothelial collagen. von Willebrand factor binds collagen and platelet GP Ib (adhesion; missing in Bernard-Soulier). Adhered platelets activate and release ADP and thromboxane A2, which recruit more platelets and expose GP IIb/IIIa. Fibrinogen bridges GP IIb/IIIa on neighboring platelets (aggregation; missing in Glanzmann). Secondary hemostasis then lays down fibrin">
<style>
.pl-t{fill:var(--ink);font-size:13px;font-weight:700}
.pl-s{fill:var(--muted);font-size:11px}
.pl-b{fill:var(--ink);font-size:12px;font-weight:700}
.pl-c{fill:var(--ink);font-size:11px}
</style>
<defs><marker id="pl-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker></defs>
<text class="pl-t" x="340" y="18" text-anchor="middle">Primary hemostasis: adhesion → activation → aggregation</text>
<rect x="20" y="220" width="640" height="26" fill="var(--fill4)" stroke="var(--line)"/>
<text class="pl-c" x="340" y="237" text-anchor="middle">Exposed subendothelial collagen (endothelium damaged)</text>
<rect x="20" y="246" width="640" height="14" fill="var(--fill3)"/>
<text class="pl-b" x="120" y="46" text-anchor="middle">1. Adhesion</text>
<ellipse cx="120" cy="150" rx="50" ry="22" fill="var(--fill5)" stroke="var(--ink)"/>
<text class="pl-c" x="120" y="154" text-anchor="middle">platelet</text>
<rect x="104" y="172" width="12" height="14" fill="var(--c2)"/><text class="pl-s" x="80" y="184" text-anchor="end">GP Ib</text>
<path d="M110,186 Q105,200 112,220" stroke="var(--c1)" stroke-width="3" fill="none"/>
<text class="pl-s" x="132" y="206">vWF bridge</text>
<text class="pl-s" x="120" y="66" text-anchor="middle">GP Ib–vWF–collagen</text>
<text class="pl-s" x="120" y="82" text-anchor="middle">(also GP Ia/VI binds collagen)</text>
<text class="pl-s" x="120" y="282" text-anchor="middle">Lacking GP Ib: Bernard-Soulier</text>
<text class="pl-b" x="340" y="46" text-anchor="middle">2. Activation (shape change)</text>
<path d="M300,150 l-14,-18 l24,6 l10,-22 l10,22 l24,-6 l-14,18 l14,18 l-24,-6 l-10,22 l-10,-22 l-24,6 z" fill="var(--fill5)" stroke="var(--ink)"/>
<text class="pl-c" x="320" y="154" text-anchor="middle">active</text>
<line x1="350" y1="140" x2="400" y2="120" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#pl-ar)"/>
<text class="pl-c" x="404" y="106">ADP (P2Y12)</text>
<text class="pl-c" x="404" y="122">TXA₂ (COX-1)</text>
<text class="pl-c" x="404" y="138">5-HT</text>
<text class="pl-s" x="340" y="66" text-anchor="middle">Granule release recruits platelets,</text>
<text class="pl-s" x="340" y="82" text-anchor="middle">vasoconstricts, unmasks GP IIb/IIIa</text>
<text class="pl-s" x="340" y="282" text-anchor="middle">Aspirin blocks TXA₂; clopidogrel blocks P2Y12</text>
<text class="pl-b" x="570" y="46" text-anchor="middle">3. Aggregation</text>
<ellipse cx="530" cy="168" rx="34" ry="18" fill="var(--fill5)" stroke="var(--ink)"/>
<ellipse cx="610" cy="168" rx="34" ry="18" fill="var(--fill5)" stroke="var(--ink)"/>
<line x1="562" y1="168" x2="578" y2="168" stroke="var(--c3)" stroke-width="4"/>
<text class="pl-s" x="570" y="150" text-anchor="middle">fibrinogen</text>
<text class="pl-s" x="570" y="200" text-anchor="middle">GP IIb/IIIa — GP IIb/IIIa</text>
<text class="pl-s" x="570" y="66" text-anchor="middle">Fibrinogen crosslinks platelets</text>
<text class="pl-s" x="570" y="82" text-anchor="middle">→ platelet plug (then fibrin)</text>
<text class="pl-s" x="570" y="282" text-anchor="middle">Lacking GP IIb/IIIa: Glanzmann</text>
</svg>`

const drugSvg = `
<svg viewBox="0 0 680 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Where anticoagulants and the body's own brakes act. Warfarin blocks vitamin K epoxide reductase so the liver makes non-carboxylated factors II, VII, IX, X and proteins C and S. Antithrombin, boosted by heparin, inhibits factor Xa and thrombin; short heparins (LMWH, fondaparinux) favor Xa because only long chains can bridge antithrombin to thrombin. DOACs: rivaroxaban, apixaban and edoxaban block Xa; dabigatran blocks thrombin. TFPI shuts down tissue factor-VIIa after some Xa forms. Thrombin on thrombomodulin activates protein C, which with protein S destroys Va and VIIIa. Plasmin, made by tPA, degrades crosslinked fibrin into D-dimers">
<style>
.dg-t{fill:var(--ink);font-size:13px;font-weight:700}
.dg-n{fill:var(--ink);font-size:12px;font-weight:700}
.dg-s{fill:var(--muted);font-size:11px}
.dg-r{fill:var(--c1);font-size:11px;font-weight:700}
.dg-g{fill:var(--c3);font-size:11px;font-weight:700}
</style>
<defs><marker id="dg-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker></defs>
<text class="dg-t" x="340" y="18" text-anchor="middle">Brakes (natural and drug) on the coagulation cascade</text>
<rect x="30" y="40" width="130" height="34" rx="6" fill="var(--fill2)" stroke="var(--line)"/><text class="dg-n" x="95" y="62" text-anchor="middle">TF : VIIa</text>
<rect x="30" y="110" width="130" height="34" rx="6" fill="var(--fill2)" stroke="var(--line)"/><text class="dg-n" x="95" y="132" text-anchor="middle">IXa : VIIIa</text>
<rect x="250" y="76" width="110" height="34" rx="6" fill="var(--fill3)" stroke="var(--line)"/><text class="dg-n" x="305" y="98" text-anchor="middle">Xa : Va</text>
<rect x="250" y="160" width="110" height="34" rx="6" fill="var(--fill3)" stroke="var(--line)"/><text class="dg-n" x="305" y="182" text-anchor="middle">Thrombin (IIa)</text>
<rect x="250" y="240" width="110" height="34" rx="6" fill="var(--fill1)" stroke="var(--line)"/><text class="dg-n" x="305" y="262" text-anchor="middle">Fibrin (XIIIa)</text>
<rect x="480" y="240" width="160" height="34" rx="6" fill="var(--fill5)" stroke="var(--line)"/><text class="dg-n" x="560" y="262" text-anchor="middle">FDPs + D-dimer</text>
<line x1="160" y1="60" x2="248" y2="88" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#dg-ar)"/>
<line x1="160" y1="126" x2="248" y2="98" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#dg-ar)"/>
<line x1="95" y1="74" x2="95" y2="108" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#dg-ar)"/>
<line x1="305" y1="110" x2="305" y2="158" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#dg-ar)"/>
<line x1="305" y1="194" x2="305" y2="238" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#dg-ar)"/>
<line x1="360" y1="257" x2="478" y2="257" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#dg-ar)"/>
<text class="dg-g" x="420" y="250" text-anchor="middle">plasmin (tPA)</text>
<text class="dg-s" x="420" y="290" text-anchor="middle">PAI-1, α₂-antiplasmin oppose</text>
<text class="dg-r" x="20" y="96">TFPI</text><text class="dg-s" x="20" y="108">(needs Xa)</text>
<text class="dg-r" x="400" y="86">Antithrombin + heparin</text>
<text class="dg-s" x="400" y="100">short chains (LMWH, fondaparinux) → Xa</text>
<text class="dg-s" x="400" y="114">long chains (UFH) → Xa and thrombin</text>
<text class="dg-r" x="400" y="140">DOACs: -xabans → Xa; dabigatran → IIa</text>
<text class="dg-g" x="400" y="176">Thrombin + thrombomodulin</text>
<text class="dg-s" x="400" y="190">→ protein C (+ protein S) destroys Va, VIIIa</text>
<text class="dg-s" x="400" y="204">(Factor V Leiden resists this)</text>
<text class="dg-r" x="30" y="200">Warfarin: no γ-carboxylation of</text>
<text class="dg-r" x="30" y="214">II, VII, IX, X, C, S (VKOR blocked)</text>
<text class="dg-s" x="30" y="232">indirect: factors already made</text>
<text class="dg-s" x="30" y="246">must be cleared (onset in days)</text>
</svg>`

export default {
  summary: [
    '**Hemostasis runs in 4 phases:** **vascular** spasm → **platelet** plug (adhesion via **GP Ib–vWF–collagen**, activation with **ADP/TXA₂/5-HT** release, aggregation via **GP IIb/IIIa–fibrinogen**) → **coagulation** (fibrin) → **fibrinolysis** (plasmin) once the vessel heals.',
    '**The cascade** is a **serine-protease amplifier** on phospholipid surfaces with Ca²⁺. **TF:VIIa** (extrinsic) starts it but is shut off by **TFPI**, so **IXa:VIIIa (tenase)** and **Xa:Va (prothrombinase)** carry the load; **thrombin** feeds back (activates V, VIII, XI, XIII) and converts **fibrinogen → fibrin**; **XIIIa** (a Ca²⁺-dependent **transglutaminase**) crosslinks Gln–Lys → hard clot.',
    '**Vitamin K-dependent γ-carboxylation** (Gla residues bind Ca²⁺ → phospholipid) is required for **II, VII, IX, X, protein C and S**. **Warfarin** blocks **vitamin K epoxide reductase** → slow, indirect anticoagulation monitored by **PT/INR**.',
    '**Brakes:** **antithrombin** (amplified ~1000× by **heparin**; UFH hits thrombin and Xa, **LMWH/fondaparinux mainly Xa**), **TFPI**, and **thrombin–thrombomodulin → protein C/S** destroying **Va and VIIIa** (thrombin\'s dual role).',
    '**Fibrinolysis:** **tPA** converts plasminogen → **plasmin** on fibrin; plasmin cleaves crosslinked fibrin → **D-dimer**. **DOACs:** rivaroxaban/apixaban/edoxaban (**Xa**), dabigatran (**thrombin**): no routine monitoring, fewer food/drug interactions, less intracranial hemorrhage.',
  ],
  sections: [
    {
      id: 'primary',
      title: 'Vascular and platelet phases (primary hemostasis)',
      nodes: [
        {
          type: 'list',
          title: 'Three rapid responses to vessel injury (then clot removal)',
          ordered: true,
          items: [
            '**Vasoconstriction** (vascular spasm of wall smooth muscle; TXA₂, 5-HT, endothelin) reduces flow.',
            '**Platelet plug**: platelets clump at the injury as a physical seal.',
            '**Fibrin clot**: insoluble fibrin covers the rupture and stabilizes the plug.',
            '**Fibrinolysis**: once repaired, the clot is dissolved.',
          ],
        },
        { type: 'svg', title: 'Building the platelet plug', svg: plugSvg },
        {
          type: 'table',
          title: 'Platelet granule contents and their jobs',
          head: ['Mediator', 'Action'],
          rows: [
            ['**ADP**', 'Potent platelet **recruiter and activator**; unmasks **GP IIb/IIIa** sites that bind fibrinogen. Intact endothelium makes **ADPase** (CD39; beyond) to stop this'],
            ['**TXA₂** (thromboxane A₂)', '**Vasoconstriction and platelet aggregation**; made by **COX-1** (aspirin target)'],
            ['**5-HT** (serotonin)', 'Vasoconstriction'],
            ['**Ca²⁺**', 'Bridges **Gla-containing** factors to **anionic phospholipids** (phosphatidylserine)'],
            ['vWF, fibrinogen, factor V (α-granules; beyond)', 'Adhesion, aggregation, prothrombinase cofactor'],
          ],
        },
        {
          type: 'p',
          text: 'Platelets have **no nucleus** (cannot divide or make new proteins); they form the mechanical plug and secrete regulators. Damaged endothelium exposes **von Willebrand factor**, making the surface "sticky"; in small vessels this alone may close the leak. Platelets adhere, change shape (spiky, pseudopods) and release ADP and TXA₂.',
        },
        { type: 'slide', n: 10, caption: 'Platelet attachment: initial binding of GP Ib to vWF on collagen, then additional binding (GP Ia, GP IIb/IIIa).', identify: ['GP Ib → vWF → collagen', 'GP IIb/IIIa', 'Exposed subendothelial collagen'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Platelet receptor disorders',
          items: [
            '**Bernard-Soulier**: **GP Ib** deficiency → defective **adhesion**; **large platelets**, mild thrombocytopenia, prolonged bleeding time; **no aggregation with ristocetin** (not corrected by adding normal plasma).',
            '**Glanzmann thrombasthenia** (beyond): **GP IIb/IIIa** deficiency → defective **aggregation**; normal platelet count and size; ristocetin aggregation normal but no aggregation to ADP/collagen.',
            'Drug parallels: **abciximab/eptifibatide** block GP IIb/IIIa; **clopidogrel** blocks ADP (P2Y12); **aspirin** irreversibly acetylates COX-1 (beyond).',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Where phosphatidylserine comes from',
          text: 'Slide 5 says phosphatidylserine is exposed "when endothelial membranes are damaged." The main **procoagulant surface** in vivo is the **activated platelet**: activation flips **phosphatidylserine** from the inner to the outer leaflet (scramblase), giving Gla-domain factors (with Ca²⁺) a place to assemble tenase and prothrombinase. Damaged cells and microparticles contribute too.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'cascade',
      title: 'The coagulation cascade',
      nodes: [
        {
          type: 'p',
          text: 'Coagulation is a **zymogen cascade**: each **serine protease** is made as an inactive precursor and activated by **limited proteolysis** (cleavage activation). Each enzyme activates many molecules of the next, so a small trigger becomes a burst of **thrombin**. Enzymes assemble with **cofactors** (V, VIII, tissue factor) on **phospholipid (PL) + Ca²⁺** surfaces, which concentrates them where the injury is.',
        },
        { type: 'slide', n: 16, caption: 'The cascade: extrinsic (TF:VIIa) and intrinsic (XI → IX, with VIII) converge on Xa; Xa with Va makes thrombin, which feeds back and converts fibrinogen to fibrin; XIIIa crosslinks it.', identify: ['A: VIII (hemophilia A; vWF stabilizes VIII)', 'B: IX (hemophilia B)', 'C: XI (hemophilia C)', 'FVL: factor V Leiden', 'Thrombin feedback', 'XIIIa → hard clot'] },
        { type: 'slide', n: 15, caption: 'Clotting factors and regulatory proteins: name and active form.', identify: ['Serine proteases: II, VII, IX, X, XI (XII)', 'Cofactors: III (TF), V, VIII', 'XIII: transglutaminase', 'Thrombomodulin, protein C, protein S'] },
        {
          type: 'table',
          title: 'Factor classes to memorize',
          head: ['Class', 'Factors', 'Why it matters'],
          rows: [
            ['**Serine proteases**', '**II (thrombin), VII, IX, X, XI**, XII', 'Zymogens activated by cleavage; inhibited by **antithrombin** (a serpin)'],
            ['**Cofactors** (non-enzymatic)', '**III (tissue factor), V, VIII**', 'Hugely accelerate their enzyme; **protein C destroys Va and VIIIa**'],
            ['**Transglutaminase**', '**XIII** (fibrin-stabilizing factor)', 'Ca²⁺-dependent crosslinking; not measured by PT or aPTT'],
            ['**Vitamin K-dependent (Gla)**', '**II, VII, IX, X, protein C, protein S**', 'Need γ-carboxylation to bind Ca²⁺ and PL; blocked by warfarin'],
            ['**Carrier**', '**vWF** carries and **stabilizes VIII**', 'Low vWF → low VIII (vWD can prolong aPTT)'],
            ['Names (beyond)', 'V proaccelerin (labile), VII proconvertin, VIII antihemophilic factor A, IX Christmas factor, X Stuart-Prower, XI plasma thromboplastin antecedent', ''],
          ],
        },
        { type: 'slide', n: 17, caption: 'Extrinsic pathway: TF:VIIa activates X (and IX), but TFPI, once bound to Xa, shuts down TF:VIIa, so extrinsic activation of X is short-lived.', identify: ['TF (FIII) + VIIa + Ca²⁺ + PL', 'TFPI inhibition', 'Xa'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the "intrinsic" arm matters in vivo (cell-based model)',
          text: 'Tissue factor exposed at the wound starts clotting: **TF:VIIa** makes a little **Xa** (and a little thrombin) and also activates **IX**. **TFPI** (tissue factor pathway inhibitor; also called LACI/EPI, short half-life) first binds **Xa**, and then the TFPI–Xa complex shuts down **TF:VIIa**. Sustained Xa production therefore depends on **IXa:VIIIa (tenase)**, boosted by thrombin-activated VIII and XI. That is why loss of **VIII or IX** (hemophilia) causes serious bleeding even though the extrinsic pathway is intact, while **factor XII deficiency causes no bleeding** (XII matters in the test tube, where negative surfaces activate it).',
        },
        { type: 'slide', n: 18, caption: 'Intrinsic pathway: thrombin is the most important physiological activator of XI; remember TF:VIIa also activates IX. XII is activated by negative surfaces in the assay.', identify: ['XIa → IXa', 'IXa + VIIIa + Ca²⁺ + PL (tenase)', 'Cleavage activation of IX'] },
        {
          type: 'list',
          title: 'From fibrinogen to a hard clot',
          items: [
            '**Fibrinogen** (factor I) is a dimer of three chains (Aα, Bβ, γ) joined by disulfides, with **coiled-coil** domains (like keratin).',
            '**Thrombin** cleaves off **fibrinopeptides A and B**, exposing sites that let **fibrin monomers** polymerize into a **soft clot**.',
            '**XIIIa** (activated by thrombin, **requires Ca²⁺**) is a **transglutaminase** forming covalent **Gln–Lys isopeptide** crosslinks → **hard clot**. (Microbial transglutaminase is the "meat glue" used in food.)',
          ],
        },
      ],
    },
    {
      id: 'vitk',
      title: 'Vitamin K and warfarin',
      nodes: [
        { type: 'slide', n: 21, caption: 'γ-carboxyglutamate (Gla) residues chelate Ca²⁺, which bridges factors II, VII, IX, X, C and S to phospholipid.', identify: ['Glu → Gla', 'Ca²⁺ bridge', 'Membrane phospholipid'] },
        { type: 'slide', n: 22, caption: 'The vitamin K cycle: carboxylase uses reduced vitamin K (KH₂) and becomes the epoxide; warfarin blocks vitamin K epoxide reductase.', identify: ['K₁ phylloquinone (plants)', 'K₂ menaquinone (gut bacteria)', 'Vitamin K-dependent carboxylase', 'Vitamin K epoxide reductase (warfarin target)'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why warfarin is "indirect" and slow',
          items: [
            'Warfarin (coumadin) inhibits **vitamin K epoxide reductase (VKORC1)**, so vitamin K cannot be recycled, and the liver secretes **uncarboxylated** factors that cannot bind Ca²⁺/PL.',
            'It does nothing to factors already circulating, so the effect follows their **half-lives**: **VII** falls first (~6 h) → **PT/INR** rises first; full anticoagulation needs II to fall (~3 days).',
            '**Proteins C and S** also have short half-lives → transient **hypercoagulability** early on → **warfarin skin necrosis**; hence "bridge" with heparin (beyond).',
            'Reversal: **vitamin K** (slow, needs new synthesis); for bleeding, **4-factor PCC** (preferred) or FFP (beyond). Teratogenic; many food and drug interactions (CYP2C9; beyond).',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'regulation',
      title: 'Natural anticoagulants and heparin',
      nodes: [
        { type: 'svg', title: 'Brakes on the cascade', svg: drugSvg },
        {
          type: 'p',
          text: '**Antithrombin (ATIII)** is a serpin that inhibits **thrombin and Xa** (and IXa, XIa). On its own it is slow. **Heparin** (and endothelial heparan sulfate) binds antithrombin through a specific **pentasaccharide** and changes its shape, increasing activity about **1000-fold**. The antithrombin–thrombin complex is then cleared (by the liver).',
        },
        { type: 'slide', n: 24, caption: 'Long (unfractionated) heparin bridges antithrombin to thrombin; short chains (LMWH, the pentasaccharide fondaparinux) only change antithrombin\'s shape, which is enough for Xa but not thrombin.', identify: ['Pentasaccharide sequence', 'Antithrombin + Xa', 'Antithrombin + thrombin (needs long chain)'] },
        {
          type: 'table',
          title: 'Heparins compared',
          head: ['', '**Unfractionated heparin (UFH)**', '**LMWH** (enoxaparin)', '**Fondaparinux**'],
          rows: [
            ['Target via antithrombin', 'Thrombin **and** Xa', 'Mainly **Xa**', '**Xa only**'],
            ['Why', 'Long chain (≥18 saccharides) bridges AT to thrombin', 'Too short to bridge', 'Pentasaccharide only'],
            ['Monitoring', '**aPTT**', 'Usually none (anti-Xa if needed)', 'None'],
            ['Reversal (beyond)', '**Protamine sulfate** (full)', 'Protamine (partial)', 'None specific'],
            ['Notes (beyond)', 'IV, rapid; safe in renal failure; **HIT** risk highest', 'SC; renally cleared', 'SC; renally cleared'],
          ],
        },
        { type: 'slide', n: 25, caption: 'Thrombin\'s dual role: it accelerates the cascade, but bound to endothelial thrombomodulin it activates protein C, which with protein S destroys Va and VIIIa.', identify: ['Thrombomodulin on endothelium', 'Activated protein C (APC)', 'Protein S cofactor', 'Va and VIIIa destroyed'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Protein C pathway defects = thrombosis',
          items: [
            '**Factor V Leiden** (Arg506Gln): Va resists APC cleavage → most common inherited thrombophilia.',
            '**Protein C or S deficiency** → venous thrombosis; **warfarin-induced skin necrosis** (beyond).',
            '**Antithrombin deficiency** → thrombosis and **heparin resistance** (heparin needs antithrombin; beyond).',
          ],
        },
      ],
    },
    {
      id: 'fibrinolysis',
      title: 'Fibrinolysis',
      nodes: [
        { type: 'slide', n: 27, caption: 'Fibrinolysis: tPA and urokinase convert plasminogen to plasmin; PAI-1 inhibits tPA, α₂-antiplasmin inhibits plasmin; streptokinase forms an active complex with plasminogen.', identify: ['tPA, u-PA', 'PAI-1', 'Plasmin', 'α₂-antiplasmin', 'Streptokinase–plasminogen complex'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why clot-busting stays local',
          text: '**tPA and plasminogen both bind fibrin**, so plasmin is made right on the clot. The **fibrin–plasmin–tPA complex is protected** from PAI-1 and α₂-antiplasmin, while any plasmin that escapes into the blood is quickly neutralized by **α₂-antiplasmin**. Fibrinolytic drugs (alteplase/tPA, streptokinase) exploit this to dissolve thrombi in stroke, MI and massive PE; aminocaproic acid and **tranexamic acid** do the opposite (antifibrinolytics; beyond).',
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Protein C and fibrinolysis',
          text: 'Slide 27 says activated protein C "stimulates release of tPA." The better-established profibrinolytic action of APC is **inactivating PAI-1**, which frees tPA to work; either way, APC both stops clotting and favors clot breakdown.',
          beyondLecture: true,
        },
        { type: 'slide', n: 28, caption: 'Plasmin cleaves the crosslinked (hard) clot; D-dimer is released because two D domains stay joined by the XIIIa crosslink.', identify: ['Fibrin E and D domains', 'XIIIa crosslink between D domains', 'D-dimer fragment'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'D-dimer proves crosslinked fibrin was made and then lysed',
          text: 'D-dimers come only from **crosslinked fibrin**, so they mean **coagulation happened and was followed by fibrinolysis** (DVT, PE, DIC). Plasmin acting on **fibrinogen** alone (primary fibrinolysis) raises fibrin(ogen) degradation products but **not** D-dimer (beyond).',
        },
      ],
    },
    {
      id: 'doacs',
      title: 'Anticoagulant drugs compared',
      nodes: [
        { type: 'slide', n: 30, caption: 'DOACs: dabigatran directly and reversibly inhibits thrombin; rivaroxaban, apixaban and edoxaban inhibit factor Xa.', identify: ['Warfarin: reduced synthesis of II, VII, IX, X', 'Dabigatran: thrombin', '-xabans: Xa'] },
        {
          type: 'list',
          title: 'DOACs (also called NOACs: non-vitamin K antagonist oral anticoagulants)',
          items: [
            'Uses: stroke prevention in **atrial fibrillation**, **VTE** treatment, prophylaxis after hip/knee replacement.',
            'Advantages over warfarin: **no routine monitoring**, **no dietary restrictions**, **less intracranial hemorrhage**, fixed dosing; can be reversed.',
            { text: 'Reversal: **idarucizumab** (dabigatran), **andexanet alfa** (Xa inhibitors).', beyondLecture: true },
            { text: 'Avoid in mechanical heart valves and severe renal failure; warfarin remains the choice there.', beyondLecture: true },
          ],
        },
        { type: 'slide', n: 31, caption: 'Summary comparison of heparin, coumadin (warfarin) and Xarelto (rivaroxaban).', identify: ['Mechanism', 'Route, onset, monitoring', 'Reversal agents', 'Precautions'] },
        {
          type: 'table',
          title: 'Rapid review',
          head: ['', '**Heparin (UFH)**', '**Warfarin**', '**DOACs**'],
          rows: [
            ['Mechanism', 'Activates **antithrombin** → ↓ thrombin and Xa', 'Blocks **VKOR** → ↓ functional II, VII, IX, X, C, S', 'Direct Xa (-xabans) or thrombin (dabigatran)'],
            ['Route / onset', 'IV/SC, **immediate**', 'Oral, **days**', 'Oral, hours'],
            ['Monitoring', '**aPTT**', '**PT/INR**', 'None routine'],
            ['Reversal', '**Protamine**', '**Vitamin K**, PCC/FFP', 'Idarucizumab; andexanet alfa'],
            ['Pregnancy', '**Safe** (does not cross placenta)', '**Teratogenic**', 'Avoid'],
            ['Key toxicity', 'Bleeding, **HIT**, osteoporosis (beyond)', 'Bleeding, skin necrosis, drug interactions', 'Bleeding'],
          ],
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Which test for which drug',
          text: '"**PeT**" for **warfarin** (**P**T, ex**t**rinsic; VII has the shortest half-life) and "**PiTT**" for **heparin** (**PTT**, in**t**rinsic). Heparin is an "**H**" in hospital (IV, fast); **w**arfarin is the slo**w** outpatient pill.',
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Platelet adhesion to exposed subendothelial collagen is mediated mainly by:',
      choices: [
        { text: 'GP IIb/IIIa binding fibrinogen', why: 'That is aggregation, after activation.' },
        { text: 'GP Ib binding von Willebrand factor', why: 'Correct.' },
        { text: 'P2Y12 binding ADP', why: 'Activation signal, not adhesion.' },
        { text: 'Tissue factor binding factor VII', why: 'Starts coagulation.' },
        { text: 'Thrombomodulin binding thrombin', why: 'Anticoagulant pathway.' },
      ],
      answer: 1,
      explanation: 'vWF bridges collagen and platelet GP Ib.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'A child has lifelong mucosal bleeding, large platelets on smear and no platelet agglutination with ristocetin, which does not correct with normal plasma. Which protein is deficient?',
      choices: [
        { text: 'GP IIb/IIIa', why: 'Glanzmann: normal-size platelets, normal ristocetin.' },
        { text: 'GP Ib', why: 'Correct. Bernard-Soulier.' },
        { text: 'von Willebrand factor', why: 'Ristocetin defect corrects with normal plasma.' },
        { text: 'Factor VIII', why: 'Hemophilia A; deep bleeding.' },
        { text: 'COX-1', why: 'Aspirin effect.' },
      ],
      answer: 1,
      explanation: 'Bernard-Soulier: defective adhesion, giant platelets.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which platelet product unmasks GP IIb/IIIa binding sites and recruits more platelets, and is degraded by an ecto-enzyme on intact endothelium?',
      choices: [
        { text: 'Serotonin', why: 'Vasoconstriction.' },
        { text: 'Thromboxane A₂', why: 'Aggregation and vasoconstriction; not degraded by ADPase.' },
        { text: 'ADP', why: 'Correct.' },
        { text: 'Calcium', why: 'Bridges Gla proteins.' },
        { text: 'Prostacyclin', why: 'Made by endothelium; inhibits platelets.' },
      ],
      answer: 2,
      explanation: 'Endothelial ADPase limits plug growth to the injury.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which group of factors requires vitamin K-dependent γ-carboxylation?',
      choices: [
        { text: 'II, VII, IX, X, protein C, protein S', why: 'Correct.' },
        { text: 'V, VIII, XI, XII', why: 'Not Gla proteins.' },
        { text: 'I, II, V, VIII', why: 'Mixed.' },
        { text: 'VIII and vWF', why: 'No.' },
        { text: 'XIII and fibrinogen', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Gla residues chelate Ca²⁺ to bind phospholipid.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Warfarin exerts its anticoagulant effect by inhibiting:',
      choices: [
        { text: 'γ-Glutamyl carboxylase directly', why: 'Carboxylase still works if reduced vitamin K is supplied.' },
        { text: 'Vitamin K epoxide reductase', why: 'Correct.' },
        { text: 'Antithrombin', why: 'Heparin activates it.' },
        { text: 'Factor Xa directly', why: 'DOACs.' },
        { text: 'Thromboxane synthesis', why: 'Aspirin.' },
      ],
      answer: 1,
      explanation: 'No recycled KH₂ → uncarboxylated factors.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Low-molecular-weight heparin inhibits factor Xa much more than thrombin because:',
      choices: [
        { text: 'It binds Xa directly without antithrombin', why: 'It still needs antithrombin.' },
        { text: 'Its chains are too short to bridge antithrombin to thrombin, though they still activate antithrombin against Xa', why: 'Correct.' },
        { text: 'Thrombin lacks a serine in its active site', why: 'It is a serine protease.' },
        { text: 'It blocks vitamin K recycling', why: 'Warfarin.' },
        { text: 'It activates protein C', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Thrombin inhibition requires a long template (≥18 saccharides).',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Activated protein C, with protein S, inactivates:',
      choices: [
        { text: 'Factors Va and VIIIa', why: 'Correct.' },
        { text: 'Factors IXa and Xa', why: 'Antithrombin targets.' },
        { text: 'Thrombin', why: 'Antithrombin.' },
        { text: 'Plasmin', why: 'α₂-antiplasmin.' },
        { text: 'Tissue factor–VIIa', why: 'TFPI.' },
      ],
      answer: 0,
      explanation: 'It destroys the two cofactors.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Protein C is activated by:',
      choices: [
        { text: 'Factor Xa on platelets', why: 'No.' },
        { text: 'Thrombin bound to endothelial thrombomodulin', why: 'Correct.' },
        { text: 'Plasmin', why: 'No.' },
        { text: 'tPA', why: 'No.' },
        { text: 'Heparin', why: 'Activates antithrombin.' },
      ],
      answer: 1,
      explanation: 'Thrombin\'s dual role: procoagulant and anticoagulant.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Factor XIIIa stabilizes the clot by:',
      choices: [
        { text: 'Cleaving fibrinopeptides from fibrinogen', why: 'Thrombin.' },
        { text: 'Forming Ca²⁺-dependent Gln–Lys covalent crosslinks between fibrin monomers', why: 'Correct.' },
        { text: 'Binding platelets via GP IIb/IIIa', why: 'Fibrinogen.' },
        { text: 'Inhibiting plasmin', why: 'α₂-antiplasmin (XIIIa does crosslink it to fibrin).' },
        { text: 'Activating factor X', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Transglutaminase.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Why does the extrinsic pathway (TF:VIIa) play only a small, early role in generating factor Xa?',
      choices: [
        { text: 'Factor VII is not vitamin K-dependent', why: 'It is.' },
        { text: 'TFPI, after binding Xa, shuts down TF:VIIa', why: 'Correct.' },
        { text: 'Antithrombin inactivates tissue factor', why: 'No.' },
        { text: 'Protein C destroys factor VII', why: 'No.' },
        { text: 'Tissue factor is only in plasma', why: 'It is on subendothelial cells.' },
      ],
      answer: 1,
      explanation: 'Sustained Xa depends on IXa:VIIIa.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which enzyme converts plasminogen to plasmin on the fibrin surface, and which protein inhibits it?',
      choices: [
        { text: 'tPA; PAI-1', why: 'Correct.' },
        { text: 'Plasmin; α₂-antiplasmin', why: 'α₂-antiplasmin inhibits plasmin itself.' },
        { text: 'Thrombin; antithrombin', why: 'Coagulation.' },
        { text: 'Factor XIIIa; protein C', why: 'No.' },
        { text: 'Streptokinase; TFPI', why: 'No.' },
      ],
      answer: 0,
      explanation: 'PAI-1 blocks tPA; α₂-antiplasmin blocks free plasmin.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Rivaroxaban and apixaban differ from dabigatran in that they:',
      choices: [
        { text: 'Directly inhibit factor Xa rather than thrombin', why: 'Correct.' },
        { text: 'Require antithrombin', why: 'Direct inhibitors.' },
        { text: 'Block vitamin K recycling', why: 'Warfarin.' },
        { text: 'Must be monitored with aPTT', why: 'No routine monitoring.' },
        { text: 'Are given IV only', why: 'Oral.' },
      ],
      answer: 0,
      explanation: '"-xaban" = Xa; dabigatran = thrombin.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 64-year-old man is started on warfarin for a DVT. On day 3 he develops painful, dark, necrotic plaques on his thighs and abdomen. He was not given heparin. What explains this complication?',
      choices: [
        { text: 'Antibodies against heparin–PF4', why: 'HIT; no heparin given.' },
        { text: 'Protein C falls faster than factors II, IX and X, causing a transient procoagulant state', why: 'Correct.' },
        { text: 'Warfarin directly activates platelets', why: 'No.' },
        { text: 'Vitamin K overdose', why: 'No.' },
        { text: 'Factor VII accumulation', why: 'VII falls.' },
      ],
      answer: 1,
      explanation: 'Warfarin skin necrosis; risk higher with protein C deficiency; avoid by bridging with heparin.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A 30-year-old woman with a DVT is given a standard heparin infusion, but her aPTT barely changes despite escalating doses. Her mother had recurrent clots. Which deficiency best explains this?',
      choices: [
        { text: 'Protein C', why: 'Thrombosis, but heparin works normally.' },
        { text: 'Antithrombin', why: 'Correct. Heparin needs antithrombin.' },
        { text: 'Factor VIII', why: 'Bleeding disorder.' },
        { text: 'Plasminogen activator inhibitor-1', why: 'Bleeding.' },
        { text: 'Vitamin K', why: 'Prolongs PT.' },
      ],
      answer: 1,
      explanation: 'Heparin is an antithrombin cofactor; no antithrombin → heparin resistance.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 72-year-old woman with atrial fibrillation takes apixaban. After a fall she has a large intracranial hemorrhage. Which agent most specifically reverses her anticoagulant?',
      choices: [
        { text: 'Protamine sulfate', why: 'Heparin.' },
        { text: 'Vitamin K', why: 'Warfarin.' },
        { text: 'Idarucizumab', why: 'Dabigatran.' },
        { text: 'Andexanet alfa', why: 'Correct. A decoy Xa.' },
        { text: 'Tranexamic acid', why: 'Antifibrinolytic, not specific.' },
      ],
      answer: 3,
      explanation: 'Andexanet alfa binds Xa inhibitors.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A patient on unfractionated heparin develops a platelet count drop from 280,000 to 110,000/µL on day 6 and a new arterial clot in the leg. What is the mechanism, and what should be done?',
      choices: [
        { text: 'Heparin binds antithrombin too strongly; switch to LMWH', why: 'LMWH cross-reacts; wrong mechanism.' },
        { text: 'IgG against heparin–platelet factor 4 activates platelets; stop all heparin and start a direct thrombin inhibitor', why: 'Correct. HIT.' },
        { text: 'Dilutional thrombocytopenia; transfuse platelets', why: 'Platelets worsen HIT.' },
        { text: 'Vitamin K deficiency; give vitamin K', why: 'No.' },
        { text: 'DIC; give cryoprecipitate', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Heparin-induced thrombocytopenia (type 2): paradoxical thrombosis; argatroban/bivalirudin/fondaparinux.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A 28-year-old at 12 weeks\' gestation is diagnosed with a DVT and needs anticoagulation for the rest of her pregnancy. Which drug is preferred, and why?',
      choices: [
        { text: 'Warfarin, because it is oral', why: 'Teratogenic (nasal hypoplasia, stippled epiphyses).' },
        { text: 'LMWH, because it does not cross the placenta', why: 'Correct.' },
        { text: 'Rivaroxaban, because it needs no monitoring', why: 'Not recommended in pregnancy (crosses the placenta).' },
        { text: 'Dabigatran', why: 'Same problem.' },
        { text: 'Alteplase', why: 'A thrombolytic, not maintenance anticoagulation.' },
      ],
      answer: 1,
      explanation: 'Heparins are large, charged molecules that stay in maternal blood.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A patient with an ischemic stroke that began 2 hours ago is treated with alteplase. Why does alteplase dissolve the clot while causing relatively less systemic fibrinogen breakdown than streptokinase?',
      choices: [
        { text: 'It inhibits α₂-antiplasmin', why: 'No.' },
        { text: 'It preferentially activates plasminogen bound to fibrin', why: 'Correct.' },
        { text: 'It cleaves fibrin directly', why: 'Plasmin does.' },
        { text: 'It blocks factor XIIIa', why: 'No.' },
        { text: 'It activates protein C', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Fibrin–plasmin–tPA complex is protected; free plasmin is neutralized.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 45-year-old on warfarin (INR target 2–3) starts trimethoprim-sulfamethoxazole and presents with gum bleeding; INR is 7.8. Which pattern of laboratory changes is expected, and why is PT most affected?',
      choices: [
        { text: 'Prolonged aPTT only, because heparin-like effect', why: 'No.' },
        { text: 'Prolonged PT/INR most, because factor VII has the shortest half-life', why: 'Correct. TMP-SMX inhibits warfarin metabolism (CYP2C9).' },
        { text: 'Low platelets only', why: 'Not the main effect.' },
        { text: 'Prolonged thrombin time only', why: 'Fibrinogen normal.' },
        { text: 'Normal PT, high D-dimer', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Treat with holding warfarin ± vitamin K; PCC if serious bleeding.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A man takes aspirin daily after an MI. Why does a single daily low dose inhibit his platelets for their entire lifespan, while endothelial prostacyclin production recovers?',
      choices: [
        { text: 'Aspirin inhibits GP IIb/IIIa permanently', why: 'Wrong target.' },
        { text: 'Aspirin irreversibly acetylates COX-1, and anucleate platelets cannot make new enzyme; endothelial cells can', why: 'Correct.' },
        { text: 'Aspirin blocks P2Y12', why: 'Clopidogrel.' },
        { text: 'Aspirin depletes vitamin K', why: 'No.' },
        { text: 'Aspirin activates antithrombin', why: 'No.' },
      ],
      answer: 1,
      explanation: 'No nucleus → no new protein for ~7–10 days.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
