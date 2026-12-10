// Source: FMM2/Histology.zip › Lymphoid_Immune_Histology_Fall_2026_September_24_9am.pdf — Edward Friedlander (PDF author field: Eduardo Garcia) (75 pages)
// Content marked beyondLecture is board-standard material not on the slides.
// Photos of people, an autopsy spleen and cartoons intentionally not reproduced.

const nodeSvg = `
<svg viewBox="0 0 680 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lymph node architecture and lymph flow. Afferent lymphatics pierce the convex capsule and empty into the subcapsular sinus, which continues along trabecular sinuses into the medullary sinuses and leaves by the efferent lymphatic at the hilum, where the artery enters and vein leaves. The outer cortex has B-cell follicles: primary follicles of uniform small lymphocytes and secondary follicles with pale germinal centers and a mantle. The paracortex, between and deep to follicles, holds T cells and high-endothelial venules where blood lymphocytes enter. The medulla has medullary cords with plasma cells and macrophages between medullary sinuses">
<style>
.ln-t{fill:var(--ink);font-size:13px;font-weight:700}
.ln-n{fill:var(--ink);font-size:11.5px;font-weight:700}
.ln-s{fill:var(--muted);font-size:10.5px}
</style>
<defs><marker id="ln-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--c3)"/></marker></defs>
<text class="ln-t" x="200" y="16" text-anchor="middle">Lymph node: lymph path (green arrows)</text>
<path d="M200,40 C320,40 360,110 360,170 C360,230 320,300 200,300 C80,300 40,230 40,170 C40,110 80,40 200,40 Z" fill="var(--fill4)" stroke="var(--ink)" stroke-width="3"/>
<path d="M200,52 C306,52 346,114 346,170 C346,226 306,288 200,288 C94,288 54,226 54,170 C54,114 94,52 200,52 Z" fill="var(--fill5)" stroke="var(--c3)" stroke-dasharray="4 3"/>
<g>
<circle cx="110" cy="96" r="24" fill="var(--fill2)"/><circle cx="110" cy="96" r="13" fill="var(--paper)"/>
<circle cx="200" cy="74" r="24" fill="var(--fill2)"/><circle cx="200" cy="74" r="13" fill="var(--paper)"/>
<circle cx="290" cy="96" r="22" fill="var(--fill2)"/>
<circle cx="78" cy="170" r="20" fill="var(--fill2)"/><circle cx="322" cy="170" r="20" fill="var(--fill2)"/>
</g>
<path d="M120,140 Q200,120 280,140 Q300,180 270,220 Q200,236 130,220 Q100,180 120,140 Z" fill="var(--fill3)" opacity="0.7"/>
<g fill="var(--fill1)"><rect x="165" y="230" width="16" height="50" rx="6"/><rect x="195" y="236" width="16" height="48" rx="6"/><rect x="225" y="230" width="16" height="50" rx="6"/></g>
<circle cx="160" cy="160" r="6" fill="none" stroke="var(--c1)" stroke-width="2.5"/><circle cx="240" cy="170" r="6" fill="none" stroke="var(--c1)" stroke-width="2.5"/>
<line x1="96" y1="26" x2="104" y2="48" stroke="var(--c3)" stroke-width="2" marker-end="url(#ln-ar)"/>
<line x1="318" y1="30" x2="302" y2="56" stroke="var(--c3)" stroke-width="2" marker-end="url(#ln-ar)"/>
<path d="M340,140 Q300,180 260,230" stroke="var(--c3)" stroke-width="1.5" fill="none" stroke-dasharray="3 3" marker-end="url(#ln-ar)"/>
<line x1="200" y1="288" x2="200" y2="316" stroke="var(--c3)" stroke-width="2" marker-end="url(#ln-ar)"/>
<text class="ln-n" x="380" y="44">Afferent lymphatics → subcapsular sinus</text>
<text class="ln-s" x="380" y="58">pierce the convex capsule; sinus is endothelium-lined</text>
<text class="ln-n" x="380" y="84" style="fill:var(--c2)">Cortex: B-cell follicles</text>
<text class="ln-s" x="380" y="98">primary = uniform small lymphocytes</text>
<text class="ln-s" x="380" y="112">secondary = pale germinal center + mantle</text>
<text class="ln-n" x="380" y="138" style="fill:var(--c3)">Paracortex: T cells</text>
<text class="ln-s" x="380" y="152">+ dendritic cells; high-endothelial</text>
<text class="ln-s" x="380" y="166">venules (red rings) admit blood lymphocytes</text>
<text class="ln-n" x="380" y="192" style="fill:var(--c1)">Medulla</text>
<text class="ln-s" x="380" y="206">medullary cords (B cells, plasma cells,</text>
<text class="ln-s" x="380" y="220">macrophages) between medullary sinuses</text>
<text class="ln-n" x="380" y="246">Hilum: efferent lymphatic out;</text>
<text class="ln-n" x="380" y="260">artery in, vein out</text>
<text class="ln-s" x="380" y="286">Trabeculae carry sinuses inward; reticular</text>
<text class="ln-s" x="380" y="300">fibers and reticular cells form the scaffold</text>
</svg>`

const spleenSvg = `
<svg viewBox="0 0 680 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Splenic blood flow. Trabecular artery enters white pulp as the central arteriole, sheathed by the periarteriolar lymphoid sheath of T cells, with B-cell follicles and a marginal zone around it. Beyond the white pulp it branches into penicillar arterioles and then sheathed capillaries surrounded by macrophages. In humans most capillaries open into the cords of the red pulp (open circulation). Red cells must squeeze through slits between the endothelial cells of the splenic sinusoids to re-enter the circulation; old or rigid cells are trapped and eaten by cord macrophages. Sinusoids drain to pulp veins and trabecular veins">
<style>
.sp-t{fill:var(--ink);font-size:13px;font-weight:700}
.sp-n{fill:var(--ink);font-size:11.5px;font-weight:700}
.sp-s{fill:var(--muted);font-size:10.5px}
</style>
<defs><marker id="sp-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker></defs>
<text class="sp-t" x="340" y="18" text-anchor="middle">Spleen: open circulation through the red pulp</text>
<line x1="20" y1="100" x2="210" y2="100" stroke="#c0392b" stroke-width="6"/>
<circle cx="120" cy="100" r="46" fill="var(--fill2)" opacity="0.6"/>
<circle cx="120" cy="100" r="26" fill="var(--fill3)" opacity="0.8"/>
<line x1="20" y1="100" x2="210" y2="100" stroke="#c0392b" stroke-width="6"/>
<text class="sp-n" x="100" y="164" text-anchor="middle">WHITE PULP</text>
<text class="sp-s" x="100" y="178" text-anchor="middle">PALS (T) around</text>
<text class="sp-s" x="100" y="192" text-anchor="middle">central arteriole;</text>
<text class="sp-s" x="100" y="206" text-anchor="middle">follicles (B); marginal zone</text>
<path d="M210,100 L250,70 M210,100 L250,100 M210,100 L250,130" stroke="#c0392b" stroke-width="3"/>
<g fill="var(--fill5)" stroke="var(--muted)"><ellipse cx="270" cy="70" rx="18" ry="8"/><ellipse cx="270" cy="100" rx="18" ry="8"/><ellipse cx="270" cy="130" rx="18" ry="8"/></g>
<text class="sp-s" x="262" y="50" text-anchor="middle">penicillar arterioles →</text>
<text class="sp-s" x="250" y="164" text-anchor="middle">sheathed</text>
<text class="sp-s" x="250" y="178" text-anchor="middle">capillaries</text>
<rect x="300" y="44" width="170" height="112" rx="10" fill="var(--fill1)" opacity="0.5"/>
<g fill="#c0392b"><circle cx="320" cy="70" r="4"/><circle cx="336" cy="96" r="4"/><circle cx="318" cy="120" r="4"/><circle cx="352" cy="78" r="4"/><circle cx="360" cy="128" r="4"/></g>
<g fill="var(--c5)" opacity="0.7"><circle cx="390" cy="70" r="9"/><circle cx="420" cy="118" r="9"/></g>
<text class="sp-n" x="385" y="172" text-anchor="middle">RED PULP CORDS</text>
<text class="sp-s" x="385" y="186" text-anchor="middle">open-ended capillaries</text>
<text class="sp-s" x="385" y="200" text-anchor="middle">dump blood among</text>
<text class="sp-s" x="385" y="214" text-anchor="middle">macrophages (Billroth)</text>
<rect x="478" y="40" width="40" height="120" rx="6" fill="var(--paper)" stroke="var(--ink)"/>
<g stroke="var(--ink)" stroke-width="5"><line x1="478" y1="60" x2="478" y2="72"/><line x1="478" y1="84" x2="478" y2="96"/><line x1="478" y1="108" x2="478" y2="120"/><line x1="478" y1="132" x2="478" y2="144"/></g>
<line x1="456" y1="100" x2="490" y2="100" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#sp-ar)"/>
<text class="sp-n" x="512" y="182" text-anchor="middle">SINUSOID</text>
<text class="sp-s" x="512" y="196" text-anchor="middle">RBCs squeeze</text>
<text class="sp-s" x="512" y="210" text-anchor="middle">through slits</text>
<line x1="518" y1="100" x2="600" y2="100" stroke="#2c5aa0" stroke-width="5" marker-end="url(#sp-ar)"/>
<text class="sp-s" x="560" y="84" text-anchor="middle">pulp → trabecular</text>
<text class="sp-s" x="560" y="120" text-anchor="middle">→ splenic vein</text>
<text class="sp-s" x="636" y="38" text-anchor="middle">Rigid, old,</text>
<text class="sp-s" x="636" y="50" text-anchor="middle">coated RBCs</text>
<text class="sp-s" x="636" y="62" text-anchor="middle">are trapped</text>
<text class="sp-s" x="620" y="150" text-anchor="middle">Only place blood</text>
<text class="sp-s" x="620" y="164" text-anchor="middle">normally leaves</text>
<text class="sp-s" x="620" y="178" text-anchor="middle">the endothelial</text>
<text class="sp-s" x="620" y="192" text-anchor="middle">lining</text>
</svg>`

export default {
  summary: [
    '**Primary lymphoid organs:** **bone marrow** (all lineages; B-cell maturation) and **thymus** (T-cell maturation). **Secondary:** lymph nodes, spleen, tonsils, **MALT/GALT** (Peyer patches, appendix) and any lymphoid aggregate. **Primary nodules** = uniform small lymphocytes; **secondary follicles** = pale **germinal center** (proliferating B cells: dark and light zones, **tingible-body macrophages**, **follicular dendritic cells**) ringed by a **mantle**.',
    '**Lymph node:** lymph enters via **afferent lymphatics** (convex surface) → **subcapsular sinus** → **trabecular sinuses** → **medullary sinuses** → **efferent lymphatic** at the **hilum**. **Cortex** = B-cell follicles; **paracortex** = T cells + dendritic cells + **high-endothelial venules** (cuboidal endothelium where blood lymphocytes enter); **medulla** = **medullary cords** (plasma cells, macrophages) between sinuses. Scaffold: **reticular fibers** and **reticular cells**.',
    '**Thymus:** lobules with a dark **cortex** (packed developing T cells) and pale **medulla** with **Hassall corpuscles**; supported by **epithelioreticular cells** (true epithelium) that form the **blood-thymus barrier** in the cortex; **no afferent lymphatics**; involutes after puberty into fat.',
    '**Spleen:** **white pulp** = **PALS** (T cells) around the **central arteriole**, B-cell follicles and **marginal zone**; **red pulp** = **cords** (macrophages, reticulin) and **sinusoids** (discontinuous endothelium). Central arteriole → **penicillar arterioles** → **sheathed capillaries** → cords (**open circulation**) → RBCs squeeze into sinusoids; old or rigid cells are culled. The only place blood normally leaves endothelium.',
    '**Tonsils:** **palatine** (stratified squamous epithelium with deep **crypts**; tonsilloliths), **pharyngeal/adenoid** (**ciliated pseudostratified** respiratory epithelium, no crypts), **lingual** (on the tongue base, over muscle).',
  ],
  sections: [
    {
      id: 'overview',
      title: 'Lymphoid organs and nodules',
      nodes: [
        {
          type: 'list',
          items: [
            'The **immune system** centers on **B and T lymphocytes**; the widely dispersed **lymphatic system** monitors body surfaces and fluids and lets lymphocytes proliferate where needed.',
            '**Primary lymphoid organs**: **thymus** (T-cell maturation) and **bone marrow** (where everything comes from).',
            '**Secondary lymphoid organs**: **lymph nodes, spleen, tonsils, gut lymphoid tissue** (Peyer patches, appendix) and any lymphoid aggregate.',
            'The gut **lamina propria** is full of immune cells; pathologists reserve **MALT/GALT** for the actual **lymphoid aggregates**.',
            '"Reticuloendothelial system" is an antique term for what is now called the anatomic immune system.',
          ],
        },
        {
          type: 'table',
          head: ['Structure', 'Appearance', 'Meaning'],
          rows: [
            ['**Primary nodule**', 'Round group of **uniform small lymphocytes**', 'Resting B cells'],
            ['**Secondary nodule (follicle)**', 'Pale **germinal center** surrounded by a darker **mantle** of small B cells', 'B-cell **activation and proliferation** after antigen'],
            ['**Germinal center dark zone**', 'Packed small proliferating cells (centroblasts; beyond)', 'Proliferation, somatic hypermutation'],
            ['**Germinal center light zone**', 'Cells with more cytoplasm (centrocytes), **follicular dendritic cells**', 'Selection and maturation'],
            ['**Tingible-body macrophage**', 'Macrophage full of **nuclear debris**', 'Eats B cells that die by apoptosis (failed selection)'],
          ],
        },
        { type: 'slide', n: 11, caption: 'Lymph node at low power: secondary follicles with pale germinal centers in the cortex (arrows), medulla (arrowhead) and hilum.', identify: ['Germinal centers', 'Cortex', 'Medulla', 'Hilum'] },
        { type: 'slide', n: 13, caption: 'Germinal center: follicular mantle, light zone and dark zone.', identify: ['Follicular mantle', 'Light zone', 'Dark zone'] },
        { type: 'slide', n: 15, caption: 'Germinal center close-up: mostly developing B cells; the arrow marks a tingible-body macrophage with dead-cell debris.', identify: ['Developing B cells', 'Tingible-body macrophage'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Follicles in pathology (beyond lecture)',
          text: '**Reactive** follicles vary in size, have **polarized** dark/light zones and **tingible-body macrophages**. **Follicular lymphoma** follicles are crowded, uniform, lack polarity and tingible-body macrophages, and are **BCL-2 positive** due to **t(14;18)**, which blocks apoptosis, so there is no debris to eat.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'node',
      title: 'Lymph node',
      nodes: [
        { type: 'svg', title: 'Lymph node architecture', svg: nodeSvg },
        { type: 'slide', n: 23, caption: 'Lymph node schematic: afferent lymphatic, subcapsular sinus, cortex (B cells, follicular dendritic cells), paracortex (T cells, dendritic cells, HEV), medullary cords, efferent lymphatic, artery and vein at the hilum.', identify: ['Afferent lymphatic', 'Subcapsular sinus', 'Cortex / follicles', 'Paracortex', 'HEV', 'Medullary cords', 'Efferent lymphatic'] },
        { type: 'slide', n: 25, caption: 'Capsule, subcapsular sinus and trabecula.', identify: ['Capsule', 'Subcapsular sinus', 'Trabecula'] },
        { type: 'slide', n: 27, caption: 'High-endothelial venules: post-capillary venules with cuboidal rather than squamous endothelium, through which lymphocytes enter the node from blood.', identify: ['High-endothelial venule', 'Cuboidal endothelium', 'Lymphocytes crossing the wall'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why high endothelium?',
          text: 'Most lymphocytes reach a node from **blood**, not lymph. HEV endothelial cells are **plump (cuboidal)** because they are metabolically busy making **addressins** (e.g., GlyCAM-1, MAdCAM-1; beyond) that naive lymphocytes recognize with **L-selectin**, plus chemokines (CCL19/21) that pull **T cells into the paracortex**. Lymphocytes roll, stop and squeeze through, then sample antigen; if they find none, they leave in efferent lymph and return to blood via the thoracic duct.',
        },
        { type: 'slide', n: 31, caption: 'Reticulin stain: a scaffold of reticular fibers supports the capsule, subcapsular sinus and cortex.', identify: ['Reticular fibers', 'Capsule', 'Subcapsular sinus', 'Cortex'] },
        {
          type: 'table',
          title: 'Cells that present or display antigen',
          head: ['Cell', 'Where', 'Role'],
          rows: [
            ['**Dendritic cells** (interdigitating)', '**Paracortex**', '**Champion antigen presenters** to T cells (MHC II)'],
            ['**Follicular dendritic cells**', '**Light zone** of germinal centers', 'Hold intact antigen (immune complexes) to **support B cells**; **not antigen-presenting (no MHC II)**; not bone-marrow derived (beyond)'],
            ['**Reticular cells**', 'Throughout node', 'Modified fibroblasts that wrap reticular fibers and help organize immune processing'],
            ['**Macrophages**', 'Sinuses, medulla, germinal centers', 'Phagocytosis'],
          ],
        },
        { type: 'slide', n: 34, caption: 'Follicular dendritic cells support and nurture B cells in the light zone; special stains are needed to see them.', identify: ['Follicular dendritic cell network', 'Light zone', 'Dark zone'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Birbeck granules belong to Langerhans cells',
          text: 'Slide 33 describes the tennis-racket **Birbeck granule** as the signature of lymph-node dendritic cells generally (and the skin lecture says "like other dendritic macrophages"). Birbeck granules are specific to **Langerhans cells** (they contain the lectin **langerin**, CD207); other dendritic cells lack them. Langerhans cells do migrate from the epidermis to draining nodes. Boards: **Birbeck granules + CD1a + S-100 = Langerhans cell histiocytosis**.',
          beyondLecture: true,
        },
        { type: 'slide', n: 35, caption: 'Paracortex (T-cell zone) between the cortex with follicles and the medulla. Friedlander also counts T-cell areas among the follicles as paracortex.', identify: ['Cortex / germinal centers', 'Paracortex', 'Medulla'] },
        { type: 'slide', n: 37, caption: 'Medulla: medullary sinuses (open channels) among medullary cords containing B cells, macrophages and plasma cells.', identify: ['Medullary sinuses', 'Medullary cords'] },
        { type: 'slide', n: 40, caption: 'A medullary cord full of plasma cells (arrows).', identify: ['Plasma cells'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Node zones in immunodeficiency and infection (beyond lecture)',
          items: [
            '**Paracortex** expands in **viral** infections (EBV, mononucleosis) and is **underdeveloped in DiGeorge syndrome** (no thymus → no T cells).',
            '**Follicles** are absent or poorly formed in **X-linked (Bruton) agammaglobulinemia** (no B cells).',
            '**Sinus histiocytosis** (macrophage-filled sinuses) is common in nodes draining tumors.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'thymus',
      title: 'Thymus',
      nodes: [
        {
          type: 'list',
          items: [
            'Large in infants (overlies much of the heart); **involutes** through childhood and adolescence into the fat of the anterior mediastinum; in older adults only scattered cell groups remain.',
            '**Capsule** and **trabeculae** divide it into **lobules**, each with a dark **cortex** and pale **medulla**. Blood vessels and **efferent** lymphatics follow the trabeculae; **no afferent lymphatics**.',
            '**Cortex**: packed developing T cells (thymocytes) from marrow lymphoid precursors.',
            '**Medulla**: lymphocytes with more cytoplasm and more epithelioreticular cells → stains lighter; contains **Hassall corpuscles**.',
          ],
        },
        { type: 'slide', n: 45, caption: 'Thymus lobules: capsule and trabeculae (arrows), dark cortex and pale medulla.', identify: ['Capsule', 'Trabeculae', 'Cortex', 'Medulla'] },
        { type: 'slide', n: 47, caption: 'Thymic medulla: lighter-staining, with a Hassall corpuscle.', identify: ['Medulla', 'Hassall corpuscle'] },
        { type: 'slide', n: 49, caption: 'Blood-thymus barrier: epithelioreticular cells with occluding junctions surround cortical capillaries; macrophages phagocytose antigen that escapes.', identify: ['Epithelioreticular cell layer', 'Occluding junctions', 'Capillary', 'Macrophage', 'Developing T cells'] },
        { type: 'slide', n: 50, caption: 'Hassall corpuscles: whorled clusters of epithelioreticular cells in the thymic medulla.', identify: ['Hassall corpuscle'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the thymus needs epithelium and a barrier',
          text: '**Epithelioreticular cells** are true epithelial cells (desmosomes, keratin) from the **third pharyngeal pouch** endoderm (beyond). In the **cortex**, they present self-MHC for **positive selection** (T cells that can bind MHC survive); in the **medulla**, with AIRE-expressing cells and dendritic cells, they show **self-antigens** for **negative selection** (strongly self-reactive T cells die). The **blood-thymus barrier** keeps outside antigens away from cortical thymocytes so they are not activated prematurely. Defective AIRE → **APECED** autoimmunity; failed development → **DiGeorge** (beyond).',
        },
      ],
    },
    {
      id: 'spleen',
      title: 'Spleen',
      nodes: [
        { type: 'svg', title: 'Splenic circulation', svg: spleenSvg },
        { type: 'slide', n: 59, caption: 'White pulp (WP) around a central arteriole: PALS of T cells surrounded by a marginal zone of B cells; red pulp (RP) around it.', identify: ['Central arteriole', 'PALS (T cells)', 'Marginal zone', 'Red pulp'] },
        { type: 'slide', n: 61, caption: 'Spleen schematic: trabecular artery → central artery with PALS and germinal center → penicillar arterioles → sheathed capillaries → open circulation into cords; sinusoids → pulp and trabecular veins.', identify: ['Central artery', 'PALS', 'Marginal zone', 'Penicillar arterioles', 'Sheathed capillary', 'Open circulation', 'Sinusoids'] },
        { type: 'slide', n: 65, caption: 'Sheathed capillary in the red pulp: a small vessel cuffed by macrophages.', identify: ['Capillary', 'Macrophage sheath'] },
        { type: 'slide', n: 66, caption: 'Red pulp reticulin stain: splenic cords and sinusoids with discontinuous endothelium and an intermittent basement membrane.', identify: ['Splenic cords', 'Splenic sinusoids', 'Reticular fibers'] },
        {
          type: 'table',
          head: ['Zone', 'Contents', 'Function'],
          rows: [
            ['**PALS**', '**T cells** around the **central arteriole**', 'T-cell zone'],
            ['**Follicles** ("splenic nodules")', '**B cells**; germinal centers common in the young', 'Antibody responses'],
            ['**Marginal zone**', 'B cells and macrophages at the white/red border', 'First contact with blood-borne antigen; **encapsulated bacteria** (beyond)'],
            ['**Red pulp cords** (Billroth)', 'Macrophages, reticular cells, blood cells', '**Culling** old/damaged RBCs; pitting inclusions'],
            ['**Sinusoids**', '**Discontinuous endothelium** (stave cells), intermittent basement membrane', 'RBCs must squeeze through slits to re-enter blood'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'The spleen as a red-cell filter (beyond lecture)',
          items: [
            'Rigid cells (**spherocytes**, **sickle cells**, antibody-coated RBCs) can\'t pass the sinusoid slits → trapped and eaten → **extravascular hemolysis** and splenomegaly.',
            'After **splenectomy** (or autosplenectomy in sickle cell disease): **Howell-Jolly bodies**, target cells, thrombocytosis; risk of sepsis from **encapsulated organisms** (S. pneumoniae, H. influenzae, N. meningitidis) because the marginal zone and IgM memory B cells are lost → vaccinate.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'tonsils',
      title: 'Tonsils and MALT',
      nodes: [
        {
          type: 'table',
          head: ['Tonsil', 'Location', 'Covering epithelium', 'Features'],
          rows: [
            ['**Palatine**', 'Sides of the oropharynx', '**Stratified squamous**, dipping into deep **crypts**', 'Keratin and bacterial biofilm in crypts → **tonsilloliths**'],
            ['**Pharyngeal (adenoid)**', 'Posterior nasopharynx', '**Ciliated pseudostratified (respiratory)**', 'Pleats rather than crypts; enlarged adenoids cause mouth breathing, otitis media (beyond)'],
            ['**Lingual**', 'Base of the tongue (two mounds)', 'Stratified squamous', 'Overlies **skeletal muscle** of the tongue'],
          ],
        },
        { type: 'slide', n: 70, caption: 'Palatine tonsil, low power: stratified squamous epithelium at the top dipping into crypts, with lymphoid follicles.', identify: ['Stratified squamous epithelium', 'Crypts', 'Lymphoid follicles'] },
        { type: 'slide', n: 73, caption: 'Pharyngeal tonsil: ciliated pseudostratified respiratory epithelium over lymphoid tissue.', identify: ['Ciliated pseudostratified epithelium', 'Lymphoid tissue'] },
        { type: 'slide', n: 74, caption: 'Lingual tonsil overlying tongue (skeletal) muscle.', identify: ['Lymphoid follicles', 'Stratified squamous epithelium', 'Skeletal muscle'] },
        {
          type: 'list',
          title: 'Other secondary nodules',
          items: [
            '**Peyer patches** (ileum): clustered follicles under **M cells** that sample gut antigens (beyond).',
            '**Appendix**: abundant follicles in the mucosa/submucosa.',
            'Secondary follicles also occur in the **spleen** (white pulp).',
          ],
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which are the primary lymphoid organs?',
      choices: [
        { text: 'Lymph nodes and spleen', why: 'Secondary.' },
        { text: 'Thymus and bone marrow', why: 'Correct.' },
        { text: 'Tonsils and appendix', why: 'Secondary.' },
        { text: 'Peyer patches and spleen', why: 'Secondary.' },
        { text: 'Liver and thymus', why: 'Liver is fetal only.' },
      ],
      answer: 1,
      explanation: 'Where lymphocytes develop.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'A pale germinal center within a lymphoid follicle indicates:',
      choices: [
        { text: 'Resting T cells', why: 'Paracortex.' },
        { text: 'Activated, proliferating B cells', why: 'Correct.' },
        { text: 'Necrosis', why: 'No.' },
        { text: 'Plasma cell tumor', why: 'No.' },
        { text: 'Fat infiltration', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Secondary follicle.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Lymph enters a lymph node first into the:',
      choices: [
        { text: 'Medullary sinuses', why: 'Later.' },
        { text: 'Subcapsular sinus', why: 'Correct.' },
        { text: 'Efferent lymphatic', why: 'Exit.' },
        { text: 'High-endothelial venule', why: 'Blood route.' },
        { text: 'Germinal center', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Afferent lymphatics pierce the convex capsule.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'High-endothelial venules are characterized by:',
      choices: [
        { text: 'Squamous endothelium and thick muscle', why: 'No.' },
        { text: 'Cuboidal endothelium allowing lymphocytes to enter the node from blood', why: 'Correct.' },
        { text: 'Fenestrations', why: 'No.' },
        { text: 'Location in the medulla only', why: 'Paracortex.' },
        { text: 'Absence in lymph nodes', why: 'Present.' },
      ],
      answer: 1,
      explanation: 'Post-capillary venules in the paracortex.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'The paracortex of a lymph node is populated mainly by:',
      choices: [
        { text: 'B cells', why: 'Follicles.' },
        { text: 'T cells and dendritic cells', why: 'Correct.' },
        { text: 'Plasma cells', why: 'Medullary cords.' },
        { text: 'Neutrophils', why: 'No.' },
        { text: 'Megakaryocytes', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Underdeveloped in DiGeorge.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Follicular dendritic cells differ from (interdigitating) dendritic cells in that they:',
      choices: [
        { text: 'Present antigen on MHC II to T cells', why: 'That is dendritic cells.' },
        { text: 'Lack MHC II and support B cells in germinal centers', why: 'Correct.' },
        { text: 'Make antibodies', why: 'Plasma cells.' },
        { text: 'Line sinuses', why: 'No.' },
        { text: 'Contain Birbeck granules', why: 'Langerhans cells.' },
      ],
      answer: 1,
      explanation: 'Display immune complexes.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Medullary cords of a lymph node contain abundant:',
      choices: [
        { text: 'Plasma cells and macrophages', why: 'Correct.' },
        { text: 'Hassall corpuscles', why: 'Thymus.' },
        { text: 'Thymocytes', why: 'Thymus.' },
        { text: 'Purkinje fibers', why: 'Heart.' },
        { text: 'Erythroid islands', why: 'Marrow.' },
      ],
      answer: 0,
      explanation: 'Between medullary sinuses.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which feature identifies the thymus?',
      choices: [
        { text: 'Hassall corpuscles in the medulla', why: 'Correct.' },
        { text: 'Germinal centers in the cortex', why: 'Lymph node.' },
        { text: 'Afferent lymphatics', why: 'Thymus has none.' },
        { text: 'Red pulp', why: 'Spleen.' },
        { text: 'Crypts lined by squamous epithelium', why: 'Palatine tonsil.' },
      ],
      answer: 0,
      explanation: 'Whorls of epithelioreticular cells.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'The blood-thymus barrier is formed mainly by:',
      choices: [
        { text: 'Astrocyte end-feet', why: 'Brain.' },
        { text: 'Epithelioreticular cells with occluding junctions around cortical capillaries', why: 'Correct.' },
        { text: 'Hassall corpuscles', why: 'Medulla.' },
        { text: 'Smooth muscle', why: 'No.' },
        { text: 'Reticular fibers alone', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Plus endothelium and macrophages.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The periarteriolar lymphoid sheath (PALS) of the spleen consists mainly of:',
      choices: [
        { text: 'B cells', why: 'Follicles, marginal zone.' },
        { text: 'T cells', why: 'Correct.' },
        { text: 'Red cells', why: 'Red pulp.' },
        { text: 'Plasma cells', why: 'No.' },
        { text: 'Neutrophils', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Around the central arteriole.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'In the human spleen\'s "open circulation," blood:',
      choices: [
        { text: 'Flows directly from arteries to veins without leaving vessels', why: 'Closed circulation.' },
        { text: 'Leaves open-ended capillaries into the red pulp cords and re-enters through sinusoid slits', why: 'Correct.' },
        { text: 'Enters lymphatics', why: 'No.' },
        { text: 'Passes through Hassall corpuscles', why: 'Thymus.' },
        { text: 'Bypasses the red pulp', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Allows culling of old RBCs.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which tonsil is covered by ciliated pseudostratified epithelium?',
      choices: [
        { text: 'Palatine', why: 'Stratified squamous with crypts.' },
        { text: 'Pharyngeal (adenoid)', why: 'Correct.' },
        { text: 'Lingual', why: 'Stratified squamous.' },
        { text: 'All of them', why: 'No.' },
        { text: 'None', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Respiratory-type epithelium in the nasopharynx.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 6-month-old boy has recurrent bacterial infections. Serum immunoglobulins of all classes are very low, and lymph node biopsy shows no follicles or germinal centers but a normal paracortex. Which cells are missing?',
      choices: [
        { text: 'B cells', why: 'Correct. X-linked agammaglobulinemia.' },
        { text: 'T cells', why: 'Paracortex normal.' },
        { text: 'Neutrophils', why: 'Not in nodes.' },
        { text: 'NK cells', why: 'No.' },
        { text: 'Dendritic cells', why: 'No.' },
      ],
      answer: 0,
      explanation: 'BTK defect.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A newborn has hypocalcemic seizures, a conotruncal heart defect and recurrent viral and fungal infections. Chest imaging shows no thymic shadow. Which lymph node zone would be depleted?',
      choices: [
        { text: 'Paracortex', why: 'Correct. T-cell zone; DiGeorge.' },
        { text: 'Germinal centers only', why: 'B cells.' },
        { text: 'Medullary cords', why: 'Plasma cells.' },
        { text: 'Subcapsular sinus', why: 'No.' },
        { text: 'Capsule', why: 'No.' },
      ],
      answer: 0,
      explanation: '22q11 deletion; 3rd/4th pouch failure.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 25-year-old with sickle cell disease has a small, fibrotic spleen. Smear shows Howell-Jolly bodies. Which infection risk is most increased?',
      choices: [
        { text: 'Encapsulated bacteria such as Streptococcus pneumoniae', why: 'Correct.' },
        { text: 'Pneumocystis', why: 'T-cell defect.' },
        { text: 'Candida', why: 'T-cell defect.' },
        { text: 'Giardia', why: 'IgA deficiency.' },
        { text: 'No increased risk', why: 'Asplenia raises risk.' },
      ],
      answer: 0,
      explanation: 'Loss of marginal zone/opsonization; vaccinate.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A child with hereditary spherocytosis has splenomegaly and jaundice. Where in the spleen are the spherocytes destroyed, and why?',
      choices: [
        { text: 'In the red pulp cords, because rigid spheres cannot pass the sinusoid slits and are phagocytosed', why: 'Correct.' },
        { text: 'In the PALS by T cells', why: 'No.' },
        { text: 'In germinal centers', why: 'No.' },
        { text: 'In the marginal zone by complement lysis', why: 'Intravascular mechanism.' },
        { text: 'In the capsule', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Extravascular hemolysis; splenectomy helps.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A lymph node biopsy shows back-to-back uniform follicles without polarization and without tingible-body macrophages; follicle cells stain for BCL-2. What explains the absent tingible-body macrophages?',
      choices: [
        { text: 'BCL-2 overexpression prevents B-cell apoptosis, so there is no debris to engulf', why: 'Correct. Follicular lymphoma.' },
        { text: 'Macrophages are destroyed by the tumor', why: 'No.' },
        { text: 'It is a reactive node', why: 'Reactive nodes have them.' },
        { text: 'T cells phagocytose the debris', why: 'No.' },
        { text: 'Fixation artifact', why: 'No.' },
      ],
      answer: 0,
      explanation: 't(14;18).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 3-year-old has painful skull lesions and a scaly scalp rash. Biopsy shows cells that are CD1a+ and S-100+ with tennis-racket granules on EM. What are these cells?',
      choices: [
        { text: 'Langerhans cells', why: 'Correct. Birbeck granules.' },
        { text: 'Follicular dendritic cells', why: 'No Birbeck granules.' },
        { text: 'Plasma cells', why: 'No.' },
        { text: 'Mast cells', why: 'No.' },
        { text: 'Melanocytes', why: 'S-100+ but no Birbeck granules.' },
      ],
      answer: 0,
      explanation: 'Langerhans cell histiocytosis.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 45-year-old has myasthenia gravis; CT shows an anterior mediastinal mass. Biopsy shows a neoplasm of epithelial cells with admixed immature T cells. Which normal thymic cell gave rise to it?',
      choices: [
        { text: 'Epithelioreticular (thymic epithelial) cell', why: 'Correct. Thymoma.' },
        { text: 'Hassall corpuscle macrophage', why: 'No.' },
        { text: 'Plasma cell', why: 'No.' },
        { text: 'Germinal center B cell', why: 'No.' },
        { text: 'Adipocyte', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Defective negative selection → autoimmunity.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A teenager with infectious mononucleosis has enlarged, tender nodes. Biopsy shows expansion of the T-cell zone by large activated lymphocytes. Which node compartment is expanded?',
      choices: [
        { text: 'Paracortex', why: 'Correct.' },
        { text: 'Germinal centers only', why: 'Also may be reactive, but T-cell zone dominates.' },
        { text: 'Subcapsular sinus', why: 'No.' },
        { text: 'Capsule', why: 'No.' },
        { text: 'Hilum', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Atypical lymphocytes are reactive CD8 T cells.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
