// Source: FMM2/Histology.zip › Blood_Formation_Histology_(Thursday 9-10 10am) [PDF] — Edward Friedlander (PDF author field: Eduardo Garcia) (53 pages)
// Content marked beyondLecture is board-standard material not on the slides.

const seriesSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Erythroid and granulocytic maturation series. Erythroid: pronormoblast (large, blue cytoplasm, nucleoli) to basophilic normoblast to polychromatophilic normoblast (lavender) to orthochromatic normoblast (pink, pyknotic nucleus) which extrudes its nucleus to become a reticulocyte and then an erythrocyte. Cells get smaller, cytoplasm turns from blue (ribosomes) to pink (hemoglobin), and chromatin condenses. Granulocytic: myeloblast to promyelocyte (primary azurophilic granules appear) to myelocyte (specific granules appear; last stage that divides) to metamyelocyte (nucleus indented less than half its width) to band (indentation deeper than half) to segmented neutrophil (2 to 5 lobes)">
<style>
.sr-t{fill:var(--ink);font-size:13px;font-weight:700}
.sr-n{fill:var(--ink);font-size:11px;font-weight:700}
.sr-s{fill:var(--muted);font-size:10px}
</style>
<defs><marker id="sr-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker></defs>
<text class="sr-t" x="20" y="20">Erythroid series (cells shrink; cytoplasm blue → pink; chromatin condenses)</text>
<g>
<circle cx="50" cy="80" r="34" fill="#5a6fc0"/><circle cx="50" cy="80" r="25" fill="#4a2f80"/><circle cx="44" cy="74" r="4" fill="#8f7fc8"/>
<circle cx="155" cy="80" r="28" fill="#5a6fc0"/><circle cx="155" cy="80" r="19" fill="#3c2468"/>
<circle cx="265" cy="80" r="23" fill="#a690c4"/><circle cx="265" cy="80" r="13" fill="#2c1a52"/>
<circle cx="375" cy="80" r="19" fill="#e2a7ad"/><circle cx="375" cy="80" r="8" fill="#1a0d33"/>
<circle cx="485" cy="80" r="19" fill="#d9a3c6" stroke="var(--ink)"/>
<circle cx="595" cy="80" r="17" fill="#e48a8a" stroke="var(--ink)"/><circle cx="595" cy="80" r="6" fill="#f2c0c0"/>
<g stroke="var(--muted)" stroke-width="1.5" marker-end="url(#sr-ar)"><line x1="86" y1="80" x2="123" y2="80"/><line x1="185" y1="80" x2="238" y2="80"/><line x1="290" y1="80" x2="352" y2="80"/><line x1="396" y1="80" x2="462" y2="80"/><line x1="506" y1="80" x2="574" y2="80"/></g>
<text class="sr-n" x="50" y="132" text-anchor="middle">Pronormoblast</text><text class="sr-s" x="50" y="145" text-anchor="middle">(proerythroblast,</text><text class="sr-s" x="50" y="157" text-anchor="middle">rubriblast)</text>
<text class="sr-n" x="155" y="132" text-anchor="middle">Basophilic</text><text class="sr-s" x="155" y="145" text-anchor="middle">normoblast</text><text class="sr-s" x="155" y="157" text-anchor="middle">(prorubricyte)</text>
<text class="sr-n" x="265" y="132" text-anchor="middle">Polychromatophilic</text><text class="sr-s" x="265" y="145" text-anchor="middle">normoblast</text><text class="sr-s" x="265" y="157" text-anchor="middle">(rubricyte)</text>
<text class="sr-n" x="375" y="132" text-anchor="middle">Orthochromatic</text><text class="sr-s" x="375" y="145" text-anchor="middle">normoblast</text><text class="sr-s" x="375" y="157" text-anchor="middle">(metarubricyte)</text>
<text class="sr-n" x="485" y="132" text-anchor="middle">Reticulocyte</text><text class="sr-s" x="485" y="145" text-anchor="middle">nucleus extruded;</text><text class="sr-s" x="485" y="157" text-anchor="middle">RNA lost in ~24 h</text>
<text class="sr-n" x="595" y="132" text-anchor="middle">Erythrocyte</text>

</g>
<text class="sr-t" x="20" y="194">Granulocytic (myeloid) series</text>
<g>
<circle cx="50" cy="250" r="32" fill="#7f85c8"/><circle cx="50" cy="250" r="25" fill="#b27fc8"/><circle cx="44" cy="244" r="4" fill="#d8c0ec"/>
<circle cx="150" cy="250" r="33" fill="#8f8fc8"/><circle cx="158" cy="256" r="21" fill="#9a62b8"/><g fill="#a01a6a"><circle cx="128" cy="236" r="3"/><circle cx="138" cy="226" r="3"/><circle cx="126" cy="256" r="3"/><circle cx="140" cy="276" r="3"/><circle cx="170" cy="228" r="3"/></g>
<circle cx="245" cy="250" r="27" fill="#d6c0d8"/><circle cx="252" cy="252" r="17" fill="#7a3f9a"/><g fill="#e0a6c2"><circle cx="230" cy="236" r="2"/><circle cx="226" cy="254" r="2"/><circle cx="234" cy="268" r="2"/></g>
<circle cx="335" cy="250" r="24" fill="#e6d2e0"/><path d="M322,240 Q336,230 350,242 Q344,250 350,258 Q336,270 322,260 Z" fill="#7a3f9a"/>
<circle cx="425" cy="250" r="23" fill="#e6d2e0"/><path d="M412,236 Q428,226 440,240 Q432,244 430,250 Q432,256 440,262 Q428,276 412,264 Q418,258 418,250 Q418,242 412,236 Z" fill="#6a2f8a"/>
<circle cx="515" cy="250" r="23" fill="#ecd8e4"/><g fill="#5a1f7a"><ellipse cx="502" cy="242" rx="7" ry="6"/><ellipse cx="518" cy="236" rx="6" ry="6"/><ellipse cx="528" cy="252" rx="6" ry="6"/><ellipse cx="510" cy="262" rx="7" ry="6"/></g>
<g stroke="var(--muted)" stroke-width="1.5" marker-end="url(#sr-ar)"><line x1="84" y1="250" x2="114" y2="250"/><line x1="185" y1="250" x2="214" y2="250"/><line x1="274" y1="250" x2="308" y2="250"/><line x1="361" y1="250" x2="398" y2="250"/><line x1="450" y1="250" x2="488" y2="250"/></g>
<text class="sr-n" x="50" y="298" text-anchor="middle">Myeloblast</text><text class="sr-s" x="50" y="311" text-anchor="middle">nucleoli, no granules</text>
<text class="sr-n" x="150" y="298" text-anchor="middle">Promyelocyte</text><text class="sr-s" x="150" y="311" text-anchor="middle">PRIMARY granules</text>
<text class="sr-n" x="245" y="298" text-anchor="middle">Myelocyte</text><text class="sr-s" x="245" y="311" text-anchor="middle">SPECIFIC granules;</text><text class="sr-s" x="245" y="323" text-anchor="middle">last to divide</text>
<text class="sr-n" x="335" y="298" text-anchor="middle">Metamyelocyte</text><text class="sr-s" x="335" y="311" text-anchor="middle">indent &lt; ½ width</text>
<text class="sr-n" x="425" y="298" text-anchor="middle">Band</text><text class="sr-s" x="425" y="311" text-anchor="middle">indent &gt; ½ width</text>
<text class="sr-n" x="515" y="298" text-anchor="middle">Segmented</text><text class="sr-s" x="515" y="311" text-anchor="middle">2–5 lobes</text>
</g>
<text class="sr-s" x="290" y="210" text-anchor="middle">← mitotic | post-mitotic →</text>
<line x1="290" y1="214" x2="290" y2="330" stroke="var(--line)" stroke-dasharray="3 3"/>
</svg>`

export default {
  summary: [
    '**Hematopoiesis** happens in **red marrow** after birth (yolk sac → liver [and spleen] before birth); **yellow marrow** is fat. Marrow is sampled by **aspiration (smear: cell detail)** and **core biopsy (section: architecture, cellularity)**, usually from the posterior iliac crest. **Cellularity** = % of marrow space that is hematopoietic cells vs fat (falls with age).',
    '**Hierarchy:** self-renewing **hematopoietic stem cell** → **common myeloid** and **common lymphoid progenitors** → **colony-forming units** (CFU-GEMM: granulocyte, erythrocyte, monocyte/macrophage, **megakaryocyte**; CFU-GM) → morphologically recognizable precursors. Early progenitors look alike (euchromatin, scant cytoplasm, nucleoli) and need special stains or flow cytometry.',
    '**Erythroid series:** pronormoblast → basophilic → polychromatophilic → orthochromatic normoblast → nucleus extruded → **reticulocyte** → RBC. Cells **shrink**, cytoplasm goes **blue (ribosomes) → lavender → pink (hemoglobin)**, chromatin **condenses**. Precursors cluster in **erythroid islands** around a **central macrophage** that supplies iron.',
    '**Granulocytic series:** myeloblast → **promyelocyte (primary granules)** → **myelocyte (specific granules; last dividing stage)** → metamyelocyte (indent < half width) → **band** (indent > half) → segmented. **Left shift** = more bands/younger cells (infection); **right shift** = **hypersegmented** neutrophils (B12/folate deficiency); **toxic granulation** in severe infection.',
    '**Megakaryocytes** are huge cells with a single giant **polyploid, multilobed** nucleus (not "multiple nuclei") whose cytoplasm fragments into ~1000 **platelets**. **Plasma cells**: eccentric "**soccer-ball**" (clock-face) nucleus, deep-blue cytoplasm (RER), pale **Golgi** zone. Mature cells enter blood through **sinusoid** walls by **transcellular diapedesis**.',
  ],
  sections: [
    {
      id: 'marrow',
      title: 'Bone marrow: where, how sampled, cellularity',
      nodes: [
        {
          type: 'list',
          items: [
            'RBCs, WBCs and platelets are continually replaced. Apart from **lymphocytes** (which mature in many places), hematopoiesis occurs in **bone marrow** after birth.',
            'Before birth: **yolk sac**, then **liver** (and spleen), then marrow. Mnemonic (beyond): "**Y**oung **L**iver **S**ynthesizes **B**lood" (yolk sac 3–8 wk, liver 6 wk–birth, spleen 10–28 wk, bone marrow 18 wk on).',
            '**Red marrow** = hematopoietic cells + variable fat; **yellow marrow** = fat. In adults red marrow persists mainly in the **axial skeleton** (vertebrae, ribs, sternum, pelvis, skull) and proximal femur/humerus.',
            'Marrow is sampled by **aspiration** (smear: cytology) and **core biopsy** (section: architecture, cellularity), typically from the **posterior iliac crest**. Treatment decisions (e.g., chemotherapy) often depend on these reports.',
          ],
        },
        { type: 'slide', n: 5, caption: 'Distribution of red (hematopoietic) and yellow (fatty) marrow changes from childhood (red throughout) to adulthood (axial skeleton and proximal long bones).', identify: ['Red marrow', 'Yellow marrow', 'Child vs adult distribution'] },
        { type: 'slide', n: 8, caption: 'Cellularity: the percentage of marrow occupied by hematopoietic cells rather than fat: hypocellular, normal, hypercellular.', identify: ['Not very cellular (mostly fat)', 'Normal-range cellularity', 'Too cellular (packed)'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Estimating normal cellularity (beyond lecture)',
          text: 'Rule of thumb: normal cellularity ≈ **100 − age** (%), so ~70% at 30 and ~30% at 70. **Hypocellular** marrow for age suggests **aplastic anemia** or chemotherapy effect; **hypercellular** marrow suggests **leukemia**, myeloproliferative neoplasm, or reactive hyperplasia (hemolysis, bleeding). A "dry tap" (nothing aspirates) suggests **fibrosis** (myelofibrosis) or a packed marrow.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'stem',
      title: 'Stem cells and progenitors',
      nodes: [
        { type: 'slide', n: 9, caption: 'Hematopoietic hierarchy: stem cell → common myeloid and common lymphoid progenitors → CFU-GEMM, CFU-GM → mature cells.', identify: ['Hematopoietic stem cell', 'Common myeloid progenitor', 'CFU-GEMM', 'CFU-GM', 'Common lymphoid progenitor → B, T, NK'] },
        {
          type: 'table',
          head: ['Stage', 'Gives rise to', 'Recognition'],
          rows: [
            ['**Hematopoietic (pluripotent) stem cell**', 'All blood cells; **self-renewing** (CD34+; beyond)', 'Special stains/flow cytometry only'],
            ['**Common myeloid progenitor**', 'RBCs, granulocytes, monocytes, megakaryocytes', 'Same'],
            ['**Common lymphoid progenitor**', 'B, T, NK cells', 'Same'],
            ['**CFU-GEMM**', '**G**ranulocytes, **E**rythrocytes, **M**onocytes/macrophages, **M**egakaryocytes', 'Lots of euchromatin, scant cytoplasm, nucleoli'],
            ['**CFU-GM**', 'Granulocytes and monocytes', 'Same'],
            ['**BFU-E → CFU-E**', 'Erythroid line (EPO-responsive; beyond detail)', 'Flow cytometry'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Two corrections on the progenitor slides',
          items: [
            'Slide 10 expands CFU-GEMM as "granulocytes, erythrocytes, macrophages and **myelocytes**." The last **M** is **megakaryocytes** (the slide\'s own diagram shows CFU-GEMM giving rise to megakaryocytes and platelets). Myelocytes are a later granulocyte stage.',
            'Slide 11 describes the **BFU-E** (burst-forming unit-erythroid, not "blood forming unit") as a **later** stage than the CFU-E. It is the reverse: **BFU-E is the earlier** erythroid progenitor (forms large "burst" colonies, responds to IL-3/SCF), and it matures into the **CFU-E**, which is highly **erythropoietin**-dependent and forms small colonies.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Growth factors as drugs ("high-tech medications" on slide 10)',
          text: 'Each lineage has a dominant growth factor: **erythropoietin** (kidney; CFU-E) → RBCs; **G-CSF** (filgrastim) → neutrophils; **GM-CSF** → granulocytes and monocytes; **thrombopoietin** (liver; TPO-mimetics romiplostim, eltrombopag) → megakaryocytes; **IL-5** → eosinophils. Recombinant versions treat anemia of CKD, chemotherapy neutropenia, ITP, and mobilize stem cells for transplant (beyond detail).',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'erythroid',
      title: 'Erythropoiesis',
      nodes: [
        { type: 'svg', title: 'Maturation series', svg: seriesSvg },
        { type: 'slide', n: 12, caption: 'Erythroid island: developing red cells clustered around a central macrophage that feeds them iron (smear).', identify: ['Central macrophage', 'Surrounding normoblasts'] },
        {
          type: 'table',
          title: 'Erythroid precursors (three naming systems)',
          head: ['Normoblast name', 'Also called', 'Look'],
          rows: [
            ['**Pronormoblast**', 'Proerythroblast, rubriblast', 'Earliest recognizable; large, **deep blue cytoplasm** (ribosomes for Hb synthesis), **visible nucleoli**'],
            ['**Basophilic normoblast**', 'Basophilic erythroblast, prorubricyte', 'Smaller, less prominent nucleoli; cytoplasm still blue'],
            ['**Polychromatophilic normoblast**', 'Polychromatophilic erythroblast, rubricyte', '**Lavender** cytoplasm (blue RNA + red Hb); clumpy "checkerboard" chromatin'],
            ['**Orthochromatophilic normoblast**', 'Orthochromatic erythroblast, metarubricyte', 'RBC-sized; cytoplasm almost pink; nucleus nearly all **heterochromatin** (pyknotic), then **extruded**'],
            ['**Reticulocyte** (polychromatophilic RBC)', '', 'Anucleate; residual RNA lost over ~24 h in blood; normally ~1%'],
          ],
        },
        { type: 'slide', n: 15, caption: 'Pronormoblast: large cell with basophilic cytoplasm and visible nucleoli.', identify: ['Pronormoblast', 'Myelocyte (for comparison)'] },
        { type: 'slide', n: 16, caption: 'Erythroid series in a marrow smear: rubriblast, prorubricyte, rubricytes, metarubricyte and a diffusely basophilic (polychromatophilic) erythrocyte.', identify: ['Rubriblast', 'Prorubricyte', 'Rubricyte', 'Metarubricyte', 'Diffusely basophilic erythrocyte', 'Erythrocyte'] },
        { type: 'slide', n: 21, caption: 'A normoblast losing its nucleus; earlier precursors are larger than their progeny.', identify: ['Nucleus being extruded', 'Normoblasts at different stages'] },
        { type: 'slide', n: 22, caption: 'Excess polychromatophilic erythrocytes (reticulocytes) in the blood after increased production.', identify: ['Polychromatophilic (bluish) RBCs'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the color changes from blue to pink',
          text: 'Early precursors are packed with **ribosomes** (RNA = basophilic = **blue**) to build hemoglobin. As **hemoglobin** (acidophilic = **pink**) accumulates and ribosomes are spent, the cytoplasm passes through **lavender** (polychromatophilic: both at once) to **pink**. Meanwhile, the nucleus is no longer needed: chromatin **condenses** and the nucleus is **extruded** (and eaten by the island macrophage). Leftover RNA in the new cell is what makes a **reticulocyte** stain blue or reticulated.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Reticulocytes as a marrow report card (beyond lecture)',
          text: 'Anemia with **high** reticulocytes (corrected/RPI > 2) → marrow is responding: **hemolysis or blood loss**. Anemia with **low** reticulocytes → **underproduction**: iron, B12/folate deficiency, anemia of chronic disease, marrow failure, CKD (low EPO). **Nucleated RBCs** in peripheral blood suggest severe stress, marrow infiltration (leukoerythroblastic picture) or asplenia.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'mega',
      title: 'Megakaryocytes and platelets',
      nodes: [
        { type: 'slide', n: 23, caption: 'Megakaryocyte development: megakaryoblast, promegakaryocyte, and younger (blue) and older (pink, granular) megakaryocytes.', identify: ['Megakaryoblast', 'Promegakaryocyte', 'Young megakaryocyte (blue)', 'Mature megakaryocyte (pink)'] },
        { type: 'slide', n: 24, caption: 'Megakaryocytes: huge cells whose cytoplasm fragments into platelets; the nucleus is always huge.', identify: ['Giant multilobed nucleus', 'Granular cytoplasm'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'One huge nucleus, not many',
          text: 'The lecture is right that "multiple nuclei" is a perpetuated error. Megakaryocytes undergo **endomitosis**: they replicate DNA repeatedly (up to **64N**) **without dividing**, producing **one giant, multilobed, polyploid nucleus**. More DNA copies drive massive protein and membrane synthesis, and the cytoplasm becomes demarcated into platelet territories. Each megakaryocyte extends **proplatelet** processes into **sinusoids** and sheds about **1000 platelets**.',
        },
        {
          type: 'p',
          text: 'In **megakaryoblastic leukemia** (AML M7, associated with **Down syndrome** in young children; beyond), malignant nucleated cells in the blood can bud off little platelets. Do not confuse this with healthy megakaryoblasts.',
        },
      ],
    },
    {
      id: 'myeloid',
      title: 'Granulopoiesis',
      nodes: [
        {
          type: 'p',
          text: '"**Myelo-**" can mean marrow **or** spinal cord, an accident of history. The cells producing granulocytes are the **most abundant cells in the marrow** (myeloid:erythroid ratio ~3:1), so they were named the **myeloid series**.',
        },
        { type: 'slide', n: 28, caption: 'Neutrophil series: myeloblast, promyelocyte, myelocyte (mitotic), then metamyelocyte, band and segmented neutrophil (post-mitotic).', identify: ['Myeloblast', 'Promyelocyte', 'Myelocyte', 'Metamyelocyte', 'Band', 'Segmented neutrophil'] },
        {
          type: 'table',
          head: ['Stage', 'Nucleus', 'Granules', 'Divides?'],
          rows: [
            ['**Myeloblast**', 'Round, euchromatic, **nucleoli**', 'None (cytoplasm less blue than erythroblast)', 'Yes'],
            ['**Promyelocyte**', 'Similar to myeloblast', '**Primary (azurophilic)** granules appear', 'Yes'],
            ['**Myelocyte**', 'Still **round**', '**Specific granules** appear (pink "dawn of neutrophilia"); lineage now identifiable', '**Last mitotic stage**'],
            ['**Metamyelocyte**', '**Indented**, but less than half the nuclear width', 'Specific', 'No'],
            ['**Band (stab)**', 'Indentation **deeper than half** the width (horseshoe)', 'Specific', 'No'],
            ['**Segmented**', '≥2 lobes joined by thin strands (neutrophil 2–5; eosinophil 2; basophil poorly segmented)', 'Specific', 'No'],
          ],
        },
        { type: 'slide', n: 30, caption: 'Promyelocytes: myeloblast-like nucleus with more cytoplasm containing primary (azurophilic) granules.', identify: ['Promyelocyte', 'Azurophilic granules'] },
        { type: 'slide', n: 33, caption: 'Myelocytes of each lineage: the granulocyte type is recognizable and the nucleus is still round.', identify: ['Eosinophilic myelocyte', 'Basophilic myelocyte', 'Neutrophilic myelocyte'] },
        { type: 'slide', n: 34, caption: 'Metamyelocytes: nucleus indented, but not as deep as the nucleus is wide.', identify: ['Eosinophilic metamyelocyte', 'Basophilic metamyelocyte', 'Neutrophilic metamyelocyte'] },
        { type: 'slide', n: 35, caption: 'Bands (stabs): the indentation is deeper than the nucleus is wide.', identify: ['Eosinophilic band', 'Basophilic band', 'Neutrophilic band'] },
        { type: 'slide', n: 36, caption: 'Mature granulocytes: neutrophils with 2–5 lobes; eosinophil with two round lobes ("raspberry wearing sunglasses"); basophil.', identify: ['Mature neutrophils', 'Mature eosinophil', 'Mature basophil'] },
        { type: 'slide', n: 37, caption: 'Left shift: many bands and even metamyelocytes in the blood.', identify: ['Bands', 'Metamyelocytes'] },
        { type: 'slide', n: 38, caption: 'Right shift: hypersegmented neutrophils (≥6 lobes; or >5% with 5 lobes) from delayed nuclear maturation, e.g., B12 or folate deficiency.', identify: ['Hypersegmented neutrophil'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Shifts and granules on a smear',
          items: [
            '**Left shift** (↑ bands, metamyelocytes or earlier) → **acute bacterial infection**, inflammation, G-CSF; extreme with nucleated RBCs = leukemoid/leukoerythroblastic (beyond).',
            '**Right shift** (hypersegmented neutrophils) → **B12 or folate deficiency** (impaired DNA synthesis delays nuclear maturation); megaloblastic anemia.',
            '**Toxic granulation** (bigger, darker granules) in **severe bacterial infection**, often with Döhle bodies and vacuoles (beyond).',
          ],
        },
      ],
    },
    {
      id: 'lymph-mono',
      title: 'Lymphocytes, plasma cells, monocytes and release into blood',
      nodes: [
        {
          type: 'list',
          items: [
            'B cells, T cells and NK cells all **look alike**; they are distinguished by **surface antigens** (CD markers) on flow cytometry. Know that these lineage studies exist; no need to memorize them here.',
            'Lymphocyte and plasma cell maturation mostly occurs in **lymphoid tissue**, and their varied morphologies are mimicked by **lymphomas**.',
          ],
        },
        { type: 'slide', n: 42, caption: 'Mature plasma cells: deep-staining cytoplasm (RER), round eccentric nucleus with clumpy heterochromatin, pale Golgi spot beside the nucleus.', identify: ['Eccentric nucleus', 'Clumped chromatin', 'Basophilic cytoplasm', 'Perinuclear Golgi (hof)'] },
        { type: 'slide', n: 44, caption: 'Plasma cell on EM: nucleus (Nu) with heterochromatin (H) and euchromatin (E), extensive rough ER, Golgi (G), mitochondria (M).', identify: ['Rough ER', 'Golgi', 'Heterochromatin', 'Mitochondria'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Plasma cell morphology follows function',
          text: 'A plasma cell is an **antibody factory**: masses of **RER** make the cytoplasm deeply **basophilic**, and the large **Golgi** (which glycosylates and packages immunoglobulin) appears as a pale **perinuclear "hof"** pushing the nucleus to one side (**eccentric**). The heterochromatin clumps around the nuclear rim like a **soccer ball** ("clock-face"/"cart-wheel" in older texts), easier to see in sections.',
        },
        {
          type: 'list',
          title: 'Monocytes and dendritic cells',
          items: [
            'Monocyte precursors can\'t be recognized without special stains, but monocytes can be found in marrow awaiting release.',
            'Monocytes become **wandering or fixed phagocytes (macrophages)** in tissues, or **dendritic (antigen-presenting) cells**, key to immune responses.',
            'Dendritic cells are very numerous but were overlooked until special stains showed their branched ("dendritic") shapes (e.g., Langerhans cells in epidermis).',
          ],
        },
        { type: 'slide', n: 51, caption: 'Red marrow (H&E): hematopoietic cells, adipocytes and blood sinusoids, which mature cells enter when ready.', identify: ['Blood sinusoids', 'Adipocytes', 'Hematopoietic cells', 'Megakaryocytes'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Getting out of the marrow',
          text: 'Marrow has **sinusoids** (thin-walled vessels with big gaps) instead of ordinary capillaries. Mature cells migrate through the **endothelial cells themselves** (**transcellular diapedesis**, through transient pores) rather than between them; how exactly is still under study. Deformability matters: rigid immature cells are held back, which is why **left-shifted** or **nucleated** cells in blood signal stress or marrow damage.',
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Before birth, the order of main hematopoietic sites is:',
      choices: [
        { text: 'Marrow → liver → yolk sac', why: 'Reversed.' },
        { text: 'Yolk sac → liver (and spleen) → bone marrow', why: 'Correct.' },
        { text: 'Liver → yolk sac → marrow', why: 'No.' },
        { text: 'Thymus → spleen → marrow', why: 'No.' },
        { text: 'Marrow only', why: 'No.' },
      ],
      answer: 1,
      explanation: '"Young Liver Synthesizes Blood."',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Marrow "cellularity" refers to:',
      choices: [
        { text: 'The number of RBCs per µL', why: 'Blood count.' },
        { text: 'The percentage of marrow space occupied by hematopoietic cells rather than fat', why: 'Correct.' },
        { text: 'The ratio of neutrophils to lymphocytes', why: 'No.' },
        { text: 'The number of megakaryocytes', why: 'No.' },
        { text: 'The bone density', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Assessed on core biopsy sections.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'CFU-GEMM gives rise to granulocytes, erythrocytes, monocytes and:',
      choices: [
        { text: 'Myelocytes', why: 'A slide error; myelocytes are a granulocyte stage.' },
        { text: 'Megakaryocytes', why: 'Correct.' },
        { text: 'Lymphocytes', why: 'Common lymphoid progenitor.' },
        { text: 'Mast cells only', why: 'No.' },
        { text: 'Osteoclasts only', why: 'No.' },
      ],
      answer: 1,
      explanation: 'The last M = megakaryocyte.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which is the earliest erythroid precursor recognizable on routine stains?',
      choices: [
        { text: 'Orthochromatic normoblast', why: 'Late.' },
        { text: 'Pronormoblast (proerythroblast)', why: 'Correct.' },
        { text: 'Reticulocyte', why: 'Anucleate.' },
        { text: 'Polychromatophilic normoblast', why: 'Middle.' },
        { text: 'BFU-E', why: 'Needs special methods.' },
      ],
      answer: 1,
      explanation: 'Blue cytoplasm, nucleoli.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Lavender cytoplasm with checkerboard chromatin identifies which stage?',
      choices: [
        { text: 'Pronormoblast', why: 'Deep blue.' },
        { text: 'Basophilic normoblast', why: 'Blue.' },
        { text: 'Polychromatophilic normoblast', why: 'Correct.' },
        { text: 'Orthochromatic normoblast', why: 'Pink, pyknotic.' },
        { text: 'Erythrocyte', why: 'No nucleus.' },
      ],
      answer: 2,
      explanation: 'RNA (blue) + hemoglobin (red).',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Erythroid islands form around which cell?',
      choices: [
        { text: 'Megakaryocyte', why: 'No.' },
        { text: 'Central macrophage that supplies iron', why: 'Correct.' },
        { text: 'Adipocyte', why: 'No.' },
        { text: 'Osteoblast', why: 'No.' },
        { text: 'Plasma cell', why: 'No.' },
      ],
      answer: 1,
      explanation: 'It also engulfs extruded nuclei.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Specific (secondary) granules first appear in the:',
      choices: [
        { text: 'Myeloblast', why: 'No granules.' },
        { text: 'Promyelocyte', why: 'Primary granules.' },
        { text: 'Myelocyte', why: 'Correct.' },
        { text: 'Band', why: 'Already present.' },
        { text: 'Metamyelocyte', why: 'Already present.' },
      ],
      answer: 2,
      explanation: 'Lineage becomes identifiable.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'What is the last stage of granulocyte development capable of mitosis?',
      choices: [
        { text: 'Myeloblast', why: 'Divides, but not the last.' },
        { text: 'Promyelocyte', why: 'Not the last.' },
        { text: 'Myelocyte', why: 'Correct.' },
        { text: 'Metamyelocyte', why: 'Post-mitotic.' },
        { text: 'Band', why: 'Post-mitotic.' },
      ],
      answer: 2,
      explanation: 'Mitotic vs post-mitotic pools.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'A granulocyte precursor whose nuclear indentation is deeper than half the nuclear width is a:',
      choices: [
        { text: 'Myelocyte', why: 'Round nucleus.' },
        { text: 'Metamyelocyte', why: 'Indent < half.' },
        { text: 'Band', why: 'Correct.' },
        { text: 'Promyelocyte', why: 'Round.' },
        { text: 'Segmented neutrophil', why: 'Lobes connected by strands.' },
      ],
      answer: 2,
      explanation: 'Also called a stab.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Megakaryocyte nuclei are best described as:',
      choices: [
        { text: 'Multiple separate nuclei', why: 'A perpetuated error.' },
        { text: 'A single giant, multilobed, polyploid nucleus from endomitosis', why: 'Correct.' },
        { text: 'Absent', why: 'Platelets lack nuclei.' },
        { text: 'Small and pyknotic', why: 'No.' },
        { text: 'Kidney-shaped', why: 'Monocyte.' },
      ],
      answer: 1,
      explanation: 'DNA replicated without division.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which description fits a plasma cell?',
      choices: [
        { text: 'Central nucleus with fine chromatin and pale cytoplasm', why: 'No.' },
        { text: 'Eccentric nucleus with clumped "soccer-ball" chromatin, basophilic cytoplasm and a perinuclear pale Golgi', why: 'Correct.' },
        { text: 'Kidney-shaped nucleus with foamy cytoplasm', why: 'Monocyte.' },
        { text: 'Bilobed nucleus with orange granules', why: 'Eosinophil.' },
        { text: 'No nucleus', why: 'No.' },
      ],
      answer: 1,
      explanation: 'RER for antibody synthesis.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Mature blood cells leave the marrow by:',
      choices: [
        { text: 'Lymphatic vessels', why: 'No.' },
        { text: 'Passing through endothelial cells of sinusoids (transcellular diapedesis)', why: 'Correct.' },
        { text: 'Crossing bone directly', why: 'No.' },
        { text: 'Being carried by macrophages', why: 'No.' },
        { text: 'Rupturing arterioles', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Marrow sinusoids have large gaps.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 35-year-old woman with a strict vegan diet for 10 years has fatigue, glossitis and paresthesias. Smear shows macro-ovalocytes and neutrophils with 6–7 lobes. What is happening in her marrow?',
      choices: [
        { text: 'Delayed nuclear maturation from impaired DNA synthesis (B12 deficiency)', why: 'Correct. Right shift.' },
        { text: 'Acute bacterial infection', why: 'Left shift.' },
        { text: 'Iron deficiency', why: 'Microcytic; no hypersegmentation.' },
        { text: 'Marrow fibrosis', why: 'Teardrop cells.' },
        { text: 'Normal maturation', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Neurologic signs point to B12 rather than folate.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 60-year-old with pneumonia has WBC 22,000/µL with 18% bands, some metamyelocytes, and neutrophils containing coarse dark granules. How should this smear be described?',
      choices: [
        { text: 'Right shift with hypersegmentation', why: 'No.' },
        { text: 'Left shift with toxic granulation', why: 'Correct.' },
        { text: 'Leukemia with blasts', why: 'Bands are not blasts.' },
        { text: 'Eosinophilia', why: 'No.' },
        { text: 'Normal smear', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Severe bacterial infection.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 28-year-old has pancytopenia. Marrow biopsy shows about 10% cellularity, mostly fat, with no abnormal cells. What is the most likely diagnosis?',
      choices: [
        { text: 'Aplastic anemia', why: 'Correct. Hypocellular marrow.' },
        { text: 'Acute leukemia', why: 'Hypercellular with blasts.' },
        { text: 'Hemolytic anemia', why: 'Erythroid hyperplasia.' },
        { text: 'Polycythemia vera', why: 'Hypercellular.' },
        { text: 'Normal marrow for age', why: 'Expect ~70%.' },
      ],
      answer: 0,
      explanation: 'Normal ≈ 100 − age.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'After a large GI bleed, a 45-year-old\'s smear shows many larger, bluish-gray RBCs, and the reticulocyte count is 6%. What do these cells represent?',
      choices: [
        { text: 'Young RBCs (reticulocytes) still containing ribosomal RNA, reflecting increased marrow output', why: 'Correct.' },
        { text: 'Spherocytes', why: 'Small, dense.' },
        { text: 'Target cells', why: 'Liver disease, thalassemia.' },
        { text: 'Leukemic blasts', why: 'No.' },
        { text: 'Sickle cells', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Polychromasia = appropriate marrow response.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 67-year-old has bone pain, anemia, hypercalcemia and an M-spike on serum electrophoresis. Marrow shows sheets of cells with eccentric nuclei, clumped chromatin and a perinuclear clear zone. Which cell has proliferated?',
      choices: [
        { text: 'Plasma cell', why: 'Correct. Multiple myeloma.' },
        { text: 'Megakaryocyte', why: 'Huge, multilobed.' },
        { text: 'Monocyte', why: 'Kidney nucleus.' },
        { text: 'Pronormoblast', why: 'Erythroid.' },
        { text: 'Myeloblast', why: 'No hof.' },
      ],
      answer: 0,
      explanation: 'Monoclonal immunoglobulin from RER-rich cells.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A patient with chronic kidney disease has normocytic anemia with a low reticulocyte count. Which progenitor is starved of its key growth signal?',
      choices: [
        { text: 'CFU-E (erythropoietin-dependent)', why: 'Correct.' },
        { text: 'CFU-GM', why: 'G-/GM-CSF.' },
        { text: 'Megakaryocyte', why: 'TPO.' },
        { text: 'Common lymphoid progenitor', why: 'No.' },
        { text: 'Myelocyte', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Treat with an erythropoiesis-stimulating agent.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 3-year-old with Down syndrome has thrombocytopenia and circulating abnormal blasts with cytoplasmic blebs that bud off platelet-like fragments. Which leukemia is most likely?',
      choices: [
        { text: 'Acute megakaryoblastic leukemia', why: 'Correct.' },
        { text: 'Acute promyelocytic leukemia', why: 'Auer rods, DIC.' },
        { text: 'Chronic lymphocytic leukemia', why: 'Elderly.' },
        { text: 'Hairy cell leukemia', why: 'Adults.' },
        { text: 'Normal megakaryoblasts', why: 'Not in blood.' },
      ],
      answer: 0,
      explanation: 'AML M7; the lecture contrasts it with healthy megakaryoblasts.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A marrow aspirate is a "dry tap"; the core biopsy is packed with reticulin fibrosis and clusters of atypical megakaryocytes, and the blood shows teardrop cells and nucleated RBCs. Why are immature cells appearing in the blood?',
      choices: [
        { text: 'Fibrosis disrupts marrow architecture and sinusoids, and extramedullary hematopoiesis releases immature cells', why: 'Correct. Myelofibrosis.' },
        { text: 'Normal release through sinusoids', why: 'No.' },
        { text: 'B12 deficiency', why: 'Hypersegmentation, not teardrops.' },
        { text: 'Iron deficiency', why: 'No.' },
        { text: 'Aplastic anemia', why: 'Hypocellular, no fibrosis.' },
      ],
      answer: 0,
      explanation: 'Leukoerythroblastic picture.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
