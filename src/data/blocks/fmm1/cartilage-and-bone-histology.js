// Source: FMM1/Histology.zip › Cartilage_and_Bone_Histology_Fall_2026_August_19_2pm.pdf — Edward Friedlander (80 slides, PDF)
// Content marked beyondLecture is board-standard material not on the slides.
// Decorative photos (shark, swimmers, film poster, frog) intentionally not reproduced.

const cartSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three cartilage types. Hyaline: chondrocytes in lacunae, often in isogenous groups, glassy matrix of fine type II collagen, perichondrium except at joint surfaces. Elastic: like hyaline plus a crisscross network of elastic fibers, with perichondrium; ear, epiglottis, Eustachian tube. Fibrocartilage: rows of chondrocytes between thick parallel type I collagen bundles, no perichondrium; discs, menisci, labrum, pubic symphysis, TMJ">
<style>
.ca-t{fill:var(--ink);font-size:13px;font-weight:700}
.ca-s{fill:var(--muted);font-size:11px}
.ca-b{fill:var(--ink);font-size:12.5px;font-weight:700}
</style>
<text class="ca-t" x="340" y="18" text-anchor="middle">Three cartilages: same chondrocytes, different fibers</text>
<g>
<rect x="20" y="40" width="200" height="130" rx="8" fill="var(--fill2)" stroke="var(--line)"/>
<rect x="20" y="40" width="200" height="12" rx="4" fill="var(--c5)" opacity="0.6"/>
<ellipse cx="70" cy="100" rx="16" ry="12" fill="var(--paper)" stroke="var(--ink)"/><circle cx="70" cy="100" r="5" fill="var(--c4)"/>
<ellipse cx="96" cy="104" rx="14" ry="11" fill="var(--paper)" stroke="var(--ink)"/><circle cx="96" cy="104" r="5" fill="var(--c4)"/>
<ellipse cx="160" cy="88" rx="15" ry="11" fill="var(--paper)" stroke="var(--ink)"/><circle cx="160" cy="88" r="5" fill="var(--c4)"/>
<ellipse cx="150" cy="140" rx="15" ry="11" fill="var(--paper)" stroke="var(--ink)"/><circle cx="150" cy="140" r="5" fill="var(--c4)"/>
<ellipse cx="83" cy="102" rx="34" ry="22" fill="none" stroke="var(--c4)" stroke-dasharray="3 3"/>
<text class="ca-b" x="120" y="192" text-anchor="middle">Hyaline</text>
<text class="ca-s" x="120" y="208" text-anchor="middle">fine type II collagen (invisible);</text>
<text class="ca-s" x="120" y="222" text-anchor="middle">isogenous groups; perichondrium</text>
<text class="ca-s" x="120" y="236" text-anchor="middle">(none on joint surfaces)</text>
<text class="ca-s" x="120" y="256" text-anchor="middle">joints, trachea, ribs, nose,</text>
<text class="ca-s" x="120" y="270" text-anchor="middle">larynx (thyroid, cricoid), growth plate</text>
</g>
<g>
<rect x="240" y="40" width="200" height="130" rx="8" fill="var(--fill2)" stroke="var(--line)"/>
<rect x="240" y="40" width="200" height="12" rx="4" fill="var(--c5)" opacity="0.6"/>
<path d="M250,70 q30,30 60,10 t60,20 t60,-10 M250,120 q30,-20 70,10 t60,-10 t50,20 M260,160 q40,-40 80,-20 t80,-30 M300,60 q10,50 -10,100 M380,60 q-20,40 10,100" stroke="var(--c6)" stroke-width="1.8" fill="none"/>
<ellipse cx="300" cy="100" rx="15" ry="11" fill="var(--paper)" stroke="var(--ink)"/><circle cx="300" cy="100" r="5" fill="var(--c4)"/>
<ellipse cx="380" cy="130" rx="15" ry="11" fill="var(--paper)" stroke="var(--ink)"/><circle cx="380" cy="130" r="5" fill="var(--c4)"/>
<text class="ca-b" x="340" y="192" text-anchor="middle">Elastic</text>
<text class="ca-s" x="340" y="208" text-anchor="middle">hyaline + crisscross elastic fibers;</text>
<text class="ca-s" x="340" y="222" text-anchor="middle">very flexible; perichondrium</text>
<text class="ca-s" x="340" y="256" text-anchor="middle">external ear, Eustachian tube,</text>
<text class="ca-s" x="340" y="270" text-anchor="middle">epiglottis, small laryngeal cartilages</text>
</g>
<g>
<rect x="460" y="40" width="200" height="130" rx="8" fill="var(--fill3)" stroke="var(--line)"/>
<path d="M470,66 h180 M470,82 h180 M470,118 h180 M470,134 h180 M470,160 h180" stroke="var(--c5)" stroke-width="5"/>
<ellipse cx="510" cy="100" rx="11" ry="8" fill="var(--paper)" stroke="var(--ink)"/><circle cx="510" cy="100" r="4" fill="var(--c4)"/>
<ellipse cx="540" cy="100" rx="11" ry="8" fill="var(--paper)" stroke="var(--ink)"/><circle cx="540" cy="100" r="4" fill="var(--c4)"/>
<ellipse cx="570" cy="100" rx="11" ry="8" fill="var(--paper)" stroke="var(--ink)"/><circle cx="570" cy="100" r="4" fill="var(--c4)"/>
<ellipse cx="600" cy="147" rx="11" ry="8" fill="var(--paper)" stroke="var(--ink)"/><circle cx="600" cy="147" r="4" fill="var(--c4)"/>
<text class="ca-b" x="560" y="192" text-anchor="middle">Fibrocartilage</text>
<text class="ca-s" x="560" y="208" text-anchor="middle">thick parallel type I bundles,</text>
<text class="ca-s" x="560" y="222" text-anchor="middle">rows of chondrocytes; toughest;</text>
<text class="ca-s" x="560" y="236" text-anchor="middle">NO perichondrium</text>
<text class="ca-s" x="560" y="256" text-anchor="middle">annulus fibrosus, menisci, labrum,</text>
<text class="ca-s" x="560" y="270" text-anchor="middle">pubic symphysis, TMJ disc</text>
</g>
<text class="ca-s" x="340" y="292" text-anchor="middle">Band across the top = perichondrium. All three are avascular: chondrocytes live on diffusion.</text>
</svg>`

const ostSvg = `
<svg viewBox="0 0 680 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Compact bone: osteons with a central Haversian canal, concentric lamellae, osteocytes in lacunae linked by canaliculi, a cement line at the edge of each osteon, Volkmann canals connecting Haversian canals, interstitial lamellae between osteons, and outer circumferential lamellae under the periosteum with Sharpey fibers. Below, a remodeling unit: osteoclasts in the cutting cone tunnel ahead, osteoblasts in the closing cone lay down new lamellae behind">
<style>
.os-t{fill:var(--ink);font-size:13px;font-weight:700}
.os-s{fill:var(--muted);font-size:11px}
.os-b{fill:var(--ink);font-size:11.5px;font-weight:700}
</style>
<defs><marker id="os-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker></defs>
<text class="os-t" x="340" y="18" text-anchor="middle">Compact bone and the remodeling unit that builds it</text>
<rect x="20" y="34" width="330" height="10" fill="var(--c5)" opacity="0.7"/>
<text class="os-s" x="355" y="43">periosteum</text>
<path d="M40,34 l-6,-10 M90,34 l-6,-10 M140,34 l-6,-10" stroke="var(--c5)" stroke-width="2"/>
<rect x="20" y="44" width="330" height="20" fill="var(--fill4)"/>
<path d="M20,50 h330 M20,58 h330" stroke="var(--line)"/>
<rect x="20" y="64" width="330" height="190" fill="var(--fill5)"/>
<g fill="none" stroke="var(--ink)">
<circle cx="110" cy="150" r="60" stroke="var(--c4)" stroke-width="2.5"/>
<circle cx="110" cy="150" r="48" stroke="var(--line)"/><circle cx="110" cy="150" r="36" stroke="var(--line)"/><circle cx="110" cy="150" r="24" stroke="var(--line)"/>
<circle cx="260" cy="170" r="55" stroke="var(--c4)" stroke-width="2.5"/>
<circle cx="260" cy="170" r="42" stroke="var(--line)"/><circle cx="260" cy="170" r="30" stroke="var(--line)"/><circle cx="260" cy="170" r="20" stroke="var(--line)"/>
</g>
<circle cx="110" cy="150" r="11" fill="var(--c1)" opacity="0.8"/>
<circle cx="260" cy="170" r="10" fill="var(--c1)" opacity="0.8"/>
<path d="M121,152 L249,168" stroke="var(--c1)" stroke-width="6" opacity="0.6"/>
<g fill="var(--c6)">
<ellipse cx="110" cy="108" rx="5" ry="2.5"/><ellipse cx="146" cy="128" rx="5" ry="2.5" transform="rotate(50 146 128)"/><ellipse cx="74" cy="170" rx="5" ry="2.5" transform="rotate(60 74 170)"/><ellipse cx="128" cy="186" rx="5" ry="2.5" transform="rotate(-30 128 186)"/>
<ellipse cx="260" cy="132" rx="5" ry="2.5"/><ellipse cx="226" cy="186" rx="5" ry="2.5" transform="rotate(60 226 186)"/><ellipse cx="292" cy="196" rx="5" ry="2.5" transform="rotate(-40 292 196)"/>
</g>
<path d="M110,108 v-6 M110,108 v18 M146,128 l-8,6 M74,170 l10,-6" stroke="var(--c6)" stroke-width="0.8"/>
<path d="M30,230 a40,40 0 0 1 30,-20 M180,90 a30,30 0 0 1 30,20" stroke="var(--line)" fill="none"/>
<line x1="110" y1="150" x2="400" y2="80" stroke="var(--muted)" stroke-width="0.8"/>
<text class="os-b" x="404" y="78">Haversian (central) canal</text>
<text class="os-s" x="404" y="92">vessels + nerve, runs lengthwise</text>
<line x1="190" y1="160" x2="400" y2="118" stroke="var(--muted)" stroke-width="0.8"/>
<text class="os-b" x="404" y="116">Volkmann canal</text>
<text class="os-s" x="404" y="130">crosswise link between canals</text>
<line x1="146" y1="128" x2="400" y2="156" stroke="var(--muted)" stroke-width="0.8"/>
<text class="os-b" x="404" y="154">Osteocyte in lacuna</text>
<text class="os-s" x="404" y="168">canaliculi carry nutrients to it</text>
<line x1="300" y1="210" x2="400" y2="194" stroke="var(--muted)" stroke-width="0.8"/>
<text class="os-b" x="404" y="192">Cement line</text>
<text class="os-s" x="404" y="206">osteon border; deflects cracks</text>
<line x1="185" y1="225" x2="400" y2="232" stroke="var(--muted)" stroke-width="0.8"/>
<text class="os-b" x="404" y="230">Interstitial lamellae</text>
<text class="os-s" x="404" y="244">remnants of older osteons</text>
<text class="os-b" x="404" y="54">Circumferential lamellae + Sharpey fibers</text>
<line x1="350" y1="52" x2="400" y2="50" stroke="var(--muted)" stroke-width="0.8"/>
<rect x="20" y="276" width="640" height="68" rx="8" fill="var(--fill1)" stroke="var(--line)"/>
<path d="M60,300 h300 a14,14 0 0 1 0,28 h-300" fill="var(--paper)" stroke="var(--ink)"/>
<g fill="var(--c1)"><circle cx="360" cy="306" r="7"/><circle cx="374" cy="314" r="7"/><circle cx="360" cy="322" r="7"/></g>
<g fill="var(--c3)"><rect x="160" y="298" width="10" height="7"/><rect x="200" y="298" width="10" height="7"/><rect x="240" y="298" width="10" height="7"/><rect x="160" y="323" width="10" height="7"/><rect x="200" y="323" width="10" height="7"/><rect x="240" y="323" width="10" height="7"/></g>
<line x1="390" y1="314" x2="440" y2="314" stroke="var(--muted)" stroke-width="2" marker-end="url(#os-ar)"/>
<text class="os-b" x="450" y="300">Cutting cone: osteoclasts tunnel</text>
<text class="os-b" x="450" y="316">Closing cone: osteoblasts fill in</text>
<text class="os-s" x="450" y="332">→ a new osteon among the old ones</text>
<text class="os-s" x="30" y="296">osteoblasts (lamellae)</text>
<text class="os-s" x="330" y="296">osteoclasts</text>
</svg>`

export default {
  summary: [
    '**Cartilage** = chondrocytes in **lacunae** inside a matrix of **type II collagen** + **hyaluronic acid–aggrecan "bottle brushes"** (chondroitin and keratan sulfate) that hold water. That makes it tough, flexible and **compressible**, but **avascular**: cells live on **diffusion**, so cartilage **heals poorly** (fibrous scar).',
    '**Three types:** **hyaline** (joints, airway, ribs, nose, growth plate; perichondrium except on articular surfaces), **elastic** (ear, Eustachian tube, **epiglottis**), **fibrocartilage** (**type I**; **annulus fibrosus**, menisci, labrum, pubic symphysis, TMJ; **no perichondrium**). Growth is **appositional** (from perichondrium) or **interstitial** (chondrocytes divide → **isogenous groups**). Two chondrocytes in **one lacuna** suggests **chondrosarcoma**.',
    '**Bone** = **type I collagen** + proteoglycans + **hydroxyapatite** (most of the dry weight). **Lamellar** (parallel collagen, adult) vs **woven** (crisscross: fetal and **fracture callus**, never normal in adults). **Compact** bone is built of **osteons** (Haversian canal, concentric lamellae, osteocytes in lacunae, **canaliculi**, Volkmann canals, cement lines); **spongy/cancellous** bone is trabecular, with marrow between.',
    '**Cells:** **osteoprogenitors** (BMP-responsive) → **osteoblasts** (cuboidal; lay down unmineralized **osteoid**) → **osteocytes** (in lacunae); **osteoclasts** (monocyte-lineage, **multinucleated**, **ruffled border**, sit in **Howship lacunae**); flat **endosteal/lining cells**. **Cutting cones** (osteoclasts) + **closing cones** (osteoblasts) remodel and create new osteons; the skeleton turns over about once a decade.',
    '**Formation:** **intramembranous** (no cartilage model: flat skull bones, most of the mandible and clavicle) vs **endochondral** (cartilage model: long bones, vertebrae, pelvis; **growth plate** lengthens bone until it closes). **Periosteum** (vascular, richly innervated) is anchored by **Sharpey fibers**. **Synovium** lines the joint (no basement membrane): **A cells** phagocytose, **B cells** make **hyaluronic acid and lubricin**.',
  ],
  sections: [
    {
      id: 'cartilage-design',
      title: 'Cartilage: designed for compression',
      nodes: [
        {
          type: 'p',
          text: 'The lecture frames cartilage as an engineering problem: build an endoskeleton for a large shark that grows with the animal, is hard but **flexible enough not to break**, has **low-friction joints**, good **tensile strength**, and **no vessels, lymphatics or nerves** (they would weaken it), so its cells must have **low metabolic needs**.',
        },
        {
          type: 'table',
          title: 'The molecular solution',
          head: ['Component', 'Role'],
          rows: [
            ['**Type II collagen**', 'Tensile strength; fine fibers in every direction (too thin to see on light microscopy in hyaline cartilage)'],
            ['**Hyaluronic acid**', 'Long anchoring backbone threaded among the collagen'],
            ['**Aggrecan**', 'Core proteoglycan branching off hyaluronic acid (the "bottle brush")'],
            ['**Chondroitin sulfate + keratan sulfate**', 'GAG bristles on aggrecan; negatively charged, hold water "just right"; also bind collagen'],
            ['**Chondrocytes**', 'As little as **1%** of adult cartilage mass; create and maintain the matrix'],
          ],
        },
        { type: 'slide', n: 5, caption: 'Everything is linked: type II collagen, hyaluronic acid, aggrecan and GAGs.', identify: ['Type II collagen (green)', 'Hyaluronic acid (red)', 'Aggrecan (black)', 'GAGs (blue)'] },
        { type: 'slide', n: 7, caption: 'Why cartilage is compressible and springy.', identify: ['Water pushed out under compression', 'Rebound as GAGs re-attract water'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why cartilage bounces back',
          text: 'The sulfated GAGs carry dense **negative charges** that attract cations and therefore **water** (osmotic swelling). The collagen network resists that swelling. Under load, water is squeezed out slowly, absorbing the force. When the load is removed, the fixed charges pull water back and the cartilage re-expands. Losing proteoglycans (aging, **osteoarthritis**) leaves cartilage that cannot hold water, so it fissures and wears away (beyond).',
        },
        {
          type: 'table',
          title: 'Parts you must recognize',
          head: ['Structure', 'What it is'],
          rows: [
            ['**Chondrocyte** in a **lacuna**', 'The cell and the space it sits in'],
            ['**Perichondrium**', 'Dense CT around most cartilage; **vascular**, supplies new cells. Outer **fibrogenic layer** (type I collagen, fibroblast-like) and inner **chondrogenic layer** (cells becoming chondrocytes); probably a continuum'],
            ['**Territorial matrix**', 'Around each chondrocyte: **more GAG, less collagen** (stains darker/basophilic)'],
            ['**Interterritorial matrix**', 'Between chondrocytes: **more collagen**'],
            ['**Pericellular matrix**', 'Thin collagen shell around a lacuna, like a very thin basement membrane'],
            ['**Isogenous group**', 'A few chondrocytes **sharing a territorial matrix**; descendants of one cell (interstitial growth)'],
          ],
        },
        { type: 'slide', n: 10, caption: 'Perichondrium: outer fibrogenic and inner chondrogenic cells.', identify: ['Fibrogenic layer (fibroblast-like)', 'Chondrogenic layer', 'Young chondrocytes'] },
        { type: 'slide', n: 13, caption: 'Territorial (darker, GAG-rich) vs interterritorial matrix.', identify: ['Territorial matrix', 'Interterritorial matrix', 'Lacunae'] },
        { type: 'slide', n: 15, caption: 'Isogenous groups (trichrome: collagen blue).', identify: ['Isogenous group', 'Territorial matrix', 'Interterritorial matrix'] },
        {
          type: 'table',
          title: 'Two ways cartilage grows',
          head: ['Growth', 'How', 'Where it matters'],
          rows: [
            ['**Appositional**', 'Inner perichondrium (chondrogenic cells) adds matrix and new chondrocytes **at the surface**', 'Width; cartilages that have perichondrium'],
            ['**Interstitial**', 'Existing **chondrocytes divide** and make matrix **from within** → isogenous groups', 'Length at the **growth plate**; articular cartilage (no perichondrium)'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Two cells, one lacuna',
          text: 'The lecture flags this as worth knowing: chondrocytes normally share **territory** (an isogenous group) but each has its own **lacuna**. Finding **two chondrocytes in the same lacuna** (along with atypical, plump nuclei and permeation of bone) is one of the features used to diagnose **chondrosarcoma** (malignant cartilage tumor; pelvis, proximal femur, shoulder of adults).',
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Chondrocyte implantation is not "preclinical"',
          text: 'Slide 17 says autologous chondrocyte transplants are offered by "stem cell clinics" while mainstream studies are still preclinical. **Autologous chondrocyte implantation** has been used clinically since the 1990s, and a matrix-based version (**MACI**) is **FDA-approved** (2016) for full-thickness cartilage defects of the knee. What remains unproven are the unregulated "stem cell" injections sold for arthritis. The core lesson stands: cartilage **repairs poorly** and injuries usually heal as **fibrocartilage or fibrous scar**.',
        },
      ],
    },
    {
      id: 'cartilage-types',
      title: 'Hyaline, elastic and fibrocartilage',
      nodes: [
        { type: 'svg', title: 'Cartilage types', svg: cartSvg },
        {
          type: 'table',
          head: ['Type', 'Matrix', 'Perichondrium', 'Locations'],
          rows: [
            ['**Hyaline**', 'Fine **type II** collagen, glassy', 'Yes, **except articular cartilage**', 'Nasal septum, trachea/bronchi, costal (rib) cartilages, **articular surfaces**, fetal skeleton, **epiphyseal (growth) plates**, thyroid/cricoid cartilages (beyond)'],
            ['**Elastic**', 'Hyaline + **elastic fibers** (crisscross)', 'Yes', '**External ear**, **Eustachian tube**, **epiglottis**, small laryngeal cartilages'],
            ['**Fibrocartilage**', 'Thick **type I** collagen bundles (parallel), less ground substance; toughest, springier than tendon but not flexible', '**No**', '**Annulus fibrosus**, knee **menisci**, glenoid and hip **labrum**, **TMJ**, **pubic symphysis**, where tendons/ligaments insert into bone'],
          ],
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Telling them apart on H&E',
          items: [
            'Fibers invisible, glassy matrix → **hyaline**.',
            'Fibers visible and **crisscross** → **elastic** (confirm with an elastic stain).',
            'Fibers visible and **parallel**, chondrocytes in rows → **fibrocartilage**.',
          ],
        },
        { type: 'slide', n: 22, caption: 'Hyaline cartilage of the trachea with its perichondrium.', identify: ['Hyaline cartilage', 'Perichondrium', 'Isogenous groups'] },
        { type: 'slide', n: 24, caption: 'Elastic stains: elastic cartilage of the epiglottis.', identify: ['Elastic fibers (dark)', 'Lacunae', 'Perichondrium'] },
        { type: 'slide', n: 28, caption: 'Fibrocartilage: annulus fibrosus (trichrome) and knee meniscus.', identify: ['Thick collagen bundles', 'Chondrocytes in rows'] },
        { type: 'slide', n: 29, caption: 'Intervertebral disc: fibrocartilage annulus fibrosus around the watery nucleus pulposus.', identify: ['Annulus fibrosus', 'Nucleus pulposus'] },
        {
          type: 'p',
          text: 'The **annulus fibrosus** must be tough and absorb a bad shock, so it is **fibrocartilage**. The **nucleus pulposus** is a cartilage variant with **less collagen and much more water** (a notochord remnant in development; beyond).',
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'Disc anatomy at the bedside',
          text: 'With age and repetitive flexion, the annulus develops fissures and the nucleus can herniate, usually **posterolaterally** where the **posterior longitudinal ligament is thinnest**. A posterolateral lumbar herniation typically compresses the **nerve root exiting one level below** (L4–L5 disc → **L5** root). Discs are avascular and heal slowly. In OMT, an acute radiculopathy with progressive neurologic deficit or cauda equina signs is a red flag requiring imaging and referral, not manipulation; HVLA is relatively contraindicated over an acute herniation.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'joints',
      title: 'The diarthrodial (synovial) joint',
      nodes: [
        {
          type: 'p',
          text: 'Bone allowed more complex joints than a shark has. In a **diarthrodial joint**, the almost frictionless gliding surfaces are covered by **hyaline articular cartilage** (no perichondrium), which is nourished by **synovial fluid** made by the **synovial membrane**.',
        },
        { type: 'slide', n: 32, caption: 'Trichrome of a diarthrodial joint: articular cartilages and synovium (arrows).', identify: ['Articular cartilage', 'Joint space', 'Synovium'] },
        { type: 'slide', n: 33, caption: 'Synovium: a surface layer without a basement membrane over vascular loose CT.', identify: ['Synovial lining cells', 'Vascular subsynovial tissue'] },
        {
          type: 'table',
          title: 'Synovium',
          head: ['Feature', 'Detail'],
          rows: [
            ['Lining', 'A "curious" 1–3-cell surface layer with **no basement membrane** (not a true epithelium), so extracellular fluid flows freely into the joint'],
            ['Extent', 'Lines the **entire joint cavity except** where there is articular cartilage'],
            ['**Type A synoviocytes**', '**Macrophage-like**: phagocytose debris in the joint space'],
            ['**Type B synoviocytes**', '**Fibroblast-like**: secrete **hyaluronic acid** and **lubricin**, turning extracellular fluid into synovial fluid'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Synovium in disease',
          items: [
            '**Rheumatoid arthritis:** the synovium proliferates into an inflamed **pannus** (hyperplastic synoviocytes, lymphocytes, plasma cells) that erodes cartilage and bone → symmetric MCP/PIP involvement.',
            '**Osteoarthritis:** primary **cartilage** failure (loss of proteoglycan, fibrillation, eburnation); synovium only mildly inflamed; DIP (Heberden) and PIP (Bouchard) nodes.',
            'Because articular cartilage has no blood supply, it depends on **joint motion** to circulate synovial fluid: one rationale for early mobilization and articulatory OMT after injury.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'bone-structure',
      title: 'Bone: architecture',
      nodes: [
        {
          type: 'p',
          text: 'Bone traded cartilage\'s flexibility for strength on land, and it stores **calcium and phosphate** to keep body fluids balanced. Most bones begin as **cartilage models**, and **healing fractures pass through a cartilage stage**.',
        },
        {
          type: 'table',
          head: ['Term', 'Meaning'],
          rows: [
            ['**Compact (cortical)** bone', 'Solid outer cortex, built from osteons'],
            ['**Spongy / trabecular / cancellous** bone', 'Inner lattice of trabeculae. Advantages: **less weight**, girder-like support, **stops cracks**, and room for **marrow** (blood formation, fat)'],
            ['**Lamellar** bone', 'Collagen in **parallel** sheets; **all healthy adult bone**, compact or spongy'],
            ['**Woven** bone', 'Collagen **crisscross**; takes stress equally in all directions; **fetal** and **healing (fracture callus)** bone. **Never normal in an adult** otherwise'],
          ],
        },
        { type: 'slide', n: 38, caption: 'Compact cortex vs spongy (trabecular) interior.', identify: ['Compact bone', 'Trabeculae', 'Marrow spaces'] },
        { type: 'slide', n: 39, caption: 'Lamellar bone: parallel collagen.', identify: ['Parallel lamellae', 'Osteocyte lacunae'] },
        { type: 'slide', n: 40, caption: 'Woven bone (polarized light): crisscross collagen.', identify: ['Disordered collagen fibers'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Woven bone in an adult = a disease process',
          text: 'Outside a healing fracture, woven bone in an adult points to rapid, disorganized bone formation: **Paget disease of bone** (mosaic pattern of irregular **cement lines**, ↑ alkaline phosphatase), **fibrous dysplasia**, **osteosarcoma** (malignant osteoid), and hyperparathyroidism.',
          beyondLecture: true,
        },
        { type: 'svg', title: 'The osteon and its remodeling unit', svg: ostSvg },
        {
          type: 'p',
          text: 'Cortical bone must be tough **and** alive, so it needs a blood supply and the ability to grow and remodel. The solution is the **osteon (Haversian system)**: a central **Haversian canal** carrying vessels, concentric **lamellae** around it, **osteocytes** in lacunae, and tiny **canaliculi** that let nutrients reach them. **Volkmann canals** connect Haversian canals. New osteons are laid down **among older ones**, leaving **interstitial lamellae**; adjacent lamellae alternate collagen direction, which resists fractures.',
        },
        { type: 'slide', n: 41, caption: 'Osteons laid down among older osteons.', identify: ['Newer osteon', 'Older osteon partly obliterated', 'Interstitial lamellae'] },
        { type: 'slide', n: 43, caption: 'Ground bone: Haversian systems connected by Volkmann canals.', identify: ['Haversian canal', 'Concentric lamellae', 'Interstitial lamellae', 'Volkmann canal'] },
        { type: 'slide', n: 59, caption: 'Osteon on H&E: Haversian canal with osteocytes in lacunae.', identify: ['Haversian canal', 'Osteocytes', 'Compact bone'] },
        { type: 'slide', n: 60, caption: 'Ground bone: canaliculi linking osteocyte lacunae.', identify: ['Lacunae (dark)', 'Canaliculi (fine lines)'] },
        { type: 'slide', n: 58, caption: 'Cement lines (blue) mark where formation started over a resorbed surface.', identify: ['Cement (reversal) lines'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'What a cement line is',
          text: 'The lecture explains cement lines as bands of extra chondroitin sulfate, weaker than the bone around them, that disperse impacts. The accepted view: a cement (**reversal**) line marks the spot where osteoclastic resorption **stopped** and new osteoblastic formation **began**. It is collagen-poor and highly mineralized. Its crack-deflecting role is real: microcracks run along cement lines instead of straight through the bone.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'bone-cells',
      title: 'Bone cells and matrix',
      nodes: [
        {
          type: 'table',
          head: ['Cell', 'Look', 'Job'],
          rows: [
            ['**Osteoprogenitor**', 'Not recognizable by H&E; fibroblasts that responded to **BMPs** and express bone transcription factors (**RUNX2**, osterix; beyond)', 'Become osteoblasts when bone must be made'],
            ['**Osteoblast**', '**Cuboidal**, basophilic, lined up on the bone surface', 'Lay down **osteoid** (unmineralized collagen seams), then mineralize it; secrete alkaline phosphatase and RANKL (beyond)'],
            ['**Osteocyte**', 'Small cell in a **lacuna** within mineralized bone; processes in **canaliculi**', 'Maintain the matrix; sense strain (mechanosensing; sclerostin, beyond)'],
            ['**Osteoclast**', 'Large, **multinucleated**; **ruffled border** against bone; sits in a **Howship lacuna (resorption bay)**', '**Resorb bone**; derived from the **monocyte/macrophage** lineage'],
            ['**Endosteal (lining) cell**', '**Flat** cells', 'Cover internal surfaces where bone is neither being made nor destroyed'],
          ],
        },
        { type: 'slide', n: 45, caption: 'Osteoblasts: cuboidal cells lining a trabecula (arrows).', identify: ['Osteoblasts', 'Bone matrix'] },
        { type: 'slide', n: 47, caption: 'Osteoclasts (arrows): multinucleated, in resorption bays.', identify: ['Multinucleated osteoclasts', 'Howship lacunae'] },
        { type: 'slide', n: 52, caption: 'Osteoblasts laying down a spicule of woven bone; osteoid seam between cells and mineral.', identify: ['Osteoblasts', 'Osteoid', 'Spicule of woven bone', 'Mesenchyme'] },
        { type: 'slide', n: 65, caption: 'Osteoclast ruffled border (EM) increases surface area against bone.', identify: ['Ruffled border', 'Sealing (clear) zone', 'Bone surface'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'How the osteoclast dissolves bone',
          text: 'The osteoclast seals onto bone with an integrin-based **clear zone**, creating a private compartment under the **ruffled border**. **Carbonic anhydrase II** makes H⁺, which a **proton pump (V-ATPase)** pushes into the compartment: the acid **dissolves hydroxyapatite**. Lysosomal **cathepsin K** then digests the exposed type I collagen. **TRAP** (tartrate-resistant acid phosphatase) is the marker. Failure of this machinery (carbonic anhydrase II deficiency, proton pump or chloride channel mutations) = **osteopetrosis**: dense but brittle bone that crowds out marrow.',
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Bone matrix',
          head: ['Component', 'Detail'],
          rows: [
            ['**Organic**', '**Type I collagen** (random in woven bone, parallel in lamellar), hyaluronic acid, chondroitin and keratan sulfate on aggrecan-like proteoglycans'],
            ['**Gla proteins**', '**Vitamin K** allows γ-carboxylation of glutamate → **γ-carboxyglutamic acid**, a calcium chelator. **Osteocalcin** and **matrix Gla protein (MGP)** bind matrix mineral'],
            ['"Bone glue" proteins', 'Osteonectin, osteopontin, osteocalcin (don\'t worry about details yet)'],
            ['**Mineral**', '**Hydroxyapatite** (calcium phosphate): the majority of bone\'s dry weight (lecture: 80%; most texts ~65–70%)'],
            ['**Osteoid**', 'Freshly laid, **not yet mineralized** collagen seam'],
          ],
        },
        {
          type: 'p',
          text: 'Osteoblasts shed **membrane-bound vesicles (matrix vesicles)** from their microvilli into the osteoid; these hold the bone-glue proteins and start mineralization after a delay, since laying new collagen on already-mineralized matrix would be harder.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Osteoid vs mineral: matching diseases',
          items: [
            '**Osteomalacia / rickets:** osteoid made but **not mineralized** (vitamin D deficiency, low phosphate) → wide osteoid seams; rickets also widens the growth plate.',
            '**Osteoporosis:** normal mineralization, **too little bone** (↓ trabecular mass); normal Ca, PO₄, ALP.',
            '**Osteogenesis imperfecta:** defective **type I collagen** → fractures, blue sclerae.',
            '**Warfarin** blocks vitamin K-dependent carboxylation, including osteocalcin; avoided in pregnancy partly for **fetal bone/cartilage** effects (warfarin embryopathy, nasal hypoplasia).',
          ],
          beyondLecture: true,
        },
        {
          type: 'p',
          text: 'Bone is created and destroyed continuously: the traditional estimate is that the **whole skeleton turns over at least once a decade**. Remodeling allows faster, more flexible growth, repairs microdamage, and lets **osteoclasts raise serum calcium** when needed.',
        },
      ],
    },
    {
      id: 'formation',
      title: 'Bone formation, growth plates and periosteum',
      nodes: [
        {
          type: 'table',
          head: ['Process', 'How', 'Bones'],
          rows: [
            ['**Intramembranous**', 'Osteoblasts differentiate **directly from mesenchyme**; no cartilage model', '**Flat bones of the skull** (a cartilage skull would be crushed at birth), most of the **mandible**, **clavicle**'],
            ['**Endochondral**', 'A **hyaline cartilage model** is replaced by bone', 'Long bones, vertebrae, pelvis, skull base; the **growth plate** continues the process after birth'],
          ],
        },
        { type: 'slide', n: 69, caption: 'Intramembranous bone "just starting": osteoid spicules forming in vascular mesenchyme, no cartilage.', identify: ['Woven bone spicules', 'Blood vessels', 'Mesenchyme'] },
        { type: 'slide', n: 71, caption: 'Endochondral ossification: calcified cartilage replaced by bone.', identify: ['Zone of resorption', 'Zone of ossification', 'Spicule of calcified cartilage matrix', 'Bone marrow cells', 'Osteoclasts'] },
        { type: 'slide', n: 72, caption: 'Epiphyseal plate still converting cartilage to bone years after birth.', identify: ['Epiphysis', 'Epiphyseal plate', 'Metaphyseal bone trabeculae'] },
        {
          type: 'table',
          title: 'Growth plate zones, epiphysis to diaphysis (beyond lecture)',
          head: ['Zone', 'What happens'],
          rows: [
            ['**Reserve (resting)**', 'Small, scattered chondrocytes (stem pool)'],
            ['**Proliferative**', 'Chondrocytes divide into **stacked columns** (interstitial growth). **FGFR3** gain-of-function slows this → **achondroplasia**'],
            ['**Hypertrophic**', 'Chondrocytes swell, make type X collagen, **calcify** the matrix, then die'],
            ['**Calcified cartilage / ossification**', 'Vessels invade; osteoblasts lay bone on calcified cartilage spicules; osteoclasts remodel'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the growth plate determines height',
          text: 'Long bones **lengthen only by interstitial growth of cartilage** at the epiphyseal plate, because mineralized bone can\'t expand from within. When the cartilage is used up (estrogen drives closure in both sexes; beyond), "the epiphysis has closed" and lengthening stops. **Width** increases by appositional bone growth from the periosteum. So disorders of growth-plate cartilage (achondroplasia, rickets, early closure from precocious puberty or estrogen excess) change **height**, while intramembranous bones are spared in achondroplasia (normal-size skull vault relative to a short face base).',
          beyondLecture: true,
        },
        { type: 'slide', n: 73, caption: 'Cutting cone and closing cone: the remodeling unit that forms an osteon.', identify: ['Osteoclasts at the tip (cutting cone)', 'Reversal zone', 'Osteoblasts (closing cone)', 'Completed Haversian system'] },
        { type: 'slide', n: 76, caption: 'Periosteum with circumferential lamellae and vascular canals beneath.', identify: ['Periosteum', 'Circumferential lamellae', 'Vascular canals'] },
        { type: 'slide', n: 79, caption: 'Sharpey (perforating) fibers running obliquely from periosteum into bone.', identify: ['Sharpey fibers'] },
        {
          type: 'table',
          title: 'Periosteum and attachments',
          head: ['Structure', 'Detail'],
          rows: [
            ['**Periosteum**', 'Collagenous layer around bone; **richly innervated** (why fractures and bone bruises hurt) and gives **vascular access**. Inner (cambium) layer holds osteoprogenitors that lay down **outer circumferential lamellae** as bone widens'],
            ['**Endosteum**', 'Thin cell layer lining marrow cavities and canals (endosteal cells)'],
            ['**Sharpey (perforating) fibers**', 'Tough collagen running **obliquely** from periosteum and tendons/ligaments **into bone**; keep the periosteum from peeling off and anchor **ligaments, tendons and teeth** (periodontal ligament)'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Periosteum is made by its own cells, not by surface osteoblasts',
          text: 'Slide 76 says the periosteum "is formed by osteoblasts on the surface." The periosteum is a **connective tissue membrane**: an outer **fibrous layer** (fibroblasts, type I collagen) and an inner **osteogenic (cambium) layer** of osteoprogenitor cells. The osteoblasts derived from that inner layer build the circumferential lamellae of bone beneath it. That osteogenic layer is why children\'s fractures heal fast and why periosteal reaction shows on X-ray.',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Intramembranous bone in disease',
          text: '**Cleidocranial dysplasia** (**RUNX2** haploinsufficiency, AD): the bones that form by intramembranous ossification fail: **absent/hypoplastic clavicles** (patients can bring their shoulders together), **open fontanelles and wide sutures**, supernumerary teeth. It answers the lecturer\'s "I don\'t know why" about the clavicle grouping with the skull: both rely on direct osteoblast differentiation.',
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which collagen type predominates in hyaline cartilage?',
      choices: [
        { text: 'Type I', why: 'Bone and fibrocartilage.' },
        { text: 'Type II', why: 'Correct.' },
        { text: 'Type III', why: 'Reticulin.' },
        { text: 'Type IV', why: 'Basement membrane.' },
        { text: 'Type X', why: 'Made by hypertrophic growth-plate chondrocytes only.' },
      ],
      answer: 1,
      explanation: 'Hyaline (and elastic) cartilage = **type II** collagen, too fine to see by light microscopy.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which molecule forms the core proteoglycan that branches off hyaluronic acid in cartilage?',
      choices: [
        { text: 'Aggrecan', why: 'Correct.' },
        { text: 'Lubricin', why: 'Synovial fluid lubricant.' },
        { text: 'Osteocalcin', why: 'Bone Gla protein.' },
        { text: 'Fibrillin', why: 'Elastic fiber microfibrils.' },
        { text: 'Keratan sulfate', why: 'A GAG side chain on aggrecan, not the core protein.' },
      ],
      answer: 0,
      explanation: 'HA backbone → **aggrecan** cores → chondroitin/keratan sulfate bristles: the bottle brush.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Why does damaged articular cartilage heal poorly?',
      choices: [
        { text: 'It has no chondrocytes', why: 'It has chondrocytes, just few.' },
        { text: 'It is avascular and lacks perichondrium, so cells and nutrients arrive only by diffusion', why: 'Correct.' },
        { text: 'Its collagen is type I', why: 'Articular cartilage is hyaline (type II).' },
        { text: 'It is innervated and painful', why: 'Cartilage has no nerves.' },
        { text: 'Osteoclasts destroy it', why: 'Not the reason for poor repair.' },
      ],
      answer: 1,
      explanation: 'No vessels and (on joint surfaces) **no perichondrium** → few new cells; repair = fibrocartilage/scar.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which structure is made of elastic cartilage?',
      choices: [
        { text: 'Epiglottis', why: 'Correct.' },
        { text: 'Tracheal rings', why: 'Hyaline.' },
        { text: 'Menisci', why: 'Fibrocartilage.' },
        { text: 'Costal cartilage', why: 'Hyaline.' },
        { text: 'Pubic symphysis', why: 'Fibrocartilage.' },
      ],
      answer: 0,
      explanation: 'Elastic: **external ear, Eustachian tube, epiglottis**.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which cartilage lacks a perichondrium?',
      choices: [
        { text: 'Tracheal hyaline cartilage', why: 'Has perichondrium.' },
        { text: 'Costal cartilage', why: 'Has perichondrium.' },
        { text: 'Fibrocartilage of the annulus fibrosus', why: 'Correct. Fibrocartilage (and articular cartilage) lack it.' },
        { text: 'Auricular elastic cartilage', why: 'Has perichondrium.' },
        { text: 'Fetal cartilage models of long bones', why: 'Have perichondrium.' },
      ],
      answer: 2,
      explanation: 'No perichondrium: **fibrocartilage** and **articular** hyaline cartilage.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'A cluster of chondrocytes that share a territorial matrix and arose from one cell is called:',
      choices: [
        { text: 'An osteon', why: 'Bone unit.' },
        { text: 'An isogenous group', why: 'Correct.' },
        { text: 'A Howship lacuna', why: 'Osteoclast resorption bay.' },
        { text: 'A cutting cone', why: 'Remodeling unit.' },
        { text: 'Perichondrium', why: 'Surrounding CT.' },
      ],
      answer: 1,
      explanation: '**Isogenous groups** reflect **interstitial** growth.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which synovial cells produce hyaluronic acid and lubricin?',
      choices: [
        { text: 'Type A synoviocytes', why: 'Macrophage-like phagocytes.' },
        { text: 'Type B synoviocytes', why: 'Correct. Fibroblast-like.' },
        { text: 'Chondrocytes', why: 'Make cartilage matrix.' },
        { text: 'Osteoblasts', why: 'Make bone matrix.' },
        { text: 'Mast cells', why: 'Histamine.' },
      ],
      answer: 1,
      explanation: '**B = biosynthetic** (HA, lubricin); **A = macrophage-like**.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Woven bone is normally found in an adult only in:',
      choices: [
        { text: 'The cortex of long bones', why: 'Lamellar.' },
        { text: 'Trabecular bone of vertebrae', why: 'Lamellar.' },
        { text: 'A healing fracture callus', why: 'Correct.' },
        { text: 'The skull vault', why: 'Lamellar once mature.' },
        { text: 'Sharpey fibers', why: 'Collagen anchors, not woven bone.' },
      ],
      answer: 2,
      explanation: 'Woven bone = **fetal or healing**; otherwise abnormal in adults (Paget, tumors).',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'What connects adjacent Haversian canals?',
      choices: [
        { text: 'Canaliculi', why: 'Link osteocyte lacunae.' },
        { text: 'Volkmann canals', why: 'Correct.' },
        { text: 'Cement lines', why: 'Osteon borders.' },
        { text: 'Sharpey fibers', why: 'Anchor periosteum.' },
        { text: 'Howship lacunae', why: 'Resorption bays.' },
      ],
      answer: 1,
      explanation: '**Volkmann (perforating) canals** run crosswise between Haversian canals.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'A large multinucleated cell with a ruffled border sitting in a shallow pit on a bone surface is a(n):',
      choices: [
        { text: 'Osteoblast', why: 'Cuboidal, single nucleus.' },
        { text: 'Osteocyte', why: 'Inside a lacuna within bone.' },
        { text: 'Osteoclast', why: 'Correct.' },
        { text: 'Chondroblast', why: 'Cartilage.' },
        { text: 'Endosteal cell', why: 'Flat, quiescent.' },
      ],
      answer: 2,
      explanation: '**Osteoclast** (monocyte lineage) in a **Howship lacuna**; ruffled border = resorption surface.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which bone forms by intramembranous ossification?',
      choices: [
        { text: 'Femur', why: 'Endochondral.' },
        { text: 'Parietal bone', why: 'Correct.' },
        { text: 'Vertebral body', why: 'Endochondral.' },
        { text: 'Humerus', why: 'Endochondral.' },
        { text: 'Ilium', why: 'Endochondral.' },
      ],
      answer: 1,
      explanation: 'Flat skull bones, most of the mandible and the clavicle form **without** a cartilage model.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Vitamin K is required for which modification of osteocalcin?',
      choices: [
        { text: 'Hydroxylation of proline', why: 'Vitamin C, collagen.' },
        { text: 'γ-Carboxylation of glutamate', why: 'Correct.' },
        { text: 'Phosphorylation of serine', why: 'Not vitamin K-dependent.' },
        { text: 'Glycosylation of asparagine', why: 'Not vitamin K-dependent.' },
        { text: 'Cross-linking of lysine', why: 'Lysyl oxidase (copper).' },
      ],
      answer: 1,
      explanation: '**Gla** residues chelate calcium (osteocalcin, MGP, clotting factors II, VII, IX, X).',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 52-year-old man has a 2-year history of a slowly enlarging, painful mass in his pelvis. Imaging shows a lytic lesion with ring-and-arc calcifications. Biopsy shows lobules of cartilage with plump, atypical chondrocytes, several of which share a single lacuna, permeating the surrounding bone. What is the most likely diagnosis?',
      choices: [
        { text: 'Enchondroma', why: 'Benign: small bland cells, one per lacuna, hands/feet, no permeation.' },
        { text: 'Chondrosarcoma', why: 'Correct.' },
        { text: 'Osteosarcoma', why: 'Malignant osteoid; usually adolescents, around the knee.' },
        { text: 'Osteochondroma', why: 'Cartilage-capped stalk projecting from bone.' },
        { text: 'Giant cell tumor', why: 'Osteoclast-like giant cells, epiphyseal.' },
      ],
      answer: 1,
      explanation: 'The lecture\'s clue: **two chondrocytes in one lacuna** (plus atypia and bone permeation) → **chondrosarcoma** (pelvis, adults).',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 34-year-old woman with lower back pain radiating down the lateral leg to the dorsum of the foot has weak great-toe extension. MRI shows a posterolateral disc herniation. Her osteopathic exam shows L4 FRS with paraspinal hypertonicity. Which statement about the herniated tissue is correct?',
      choices: [
        { text: 'The nucleus pulposus is type I collagen-rich fibrocartilage', why: 'The annulus is fibrocartilage; the nucleus is watery, low in collagen.' },
        { text: 'Material from the water-rich nucleus pulposus pushed through fissures in the fibrocartilage annulus fibrosus', why: 'Correct.' },
        { text: 'The annulus fibrosus is elastic cartilage', why: 'It is fibrocartilage.' },
        { text: 'The disc has a perichondrium that allows rapid repair', why: 'Fibrocartilage lacks perichondrium; discs heal slowly.' },
        { text: 'The disc is richly vascularized hyaline cartilage', why: 'Discs are largely avascular.' },
      ],
      answer: 1,
      explanation: 'Annulus = **fibrocartilage** (tough, no perichondrium); nucleus = water-rich. Weak EHL and dorsal foot numbness = **L5 root** from an L4–L5 posterolateral herniation. Progressive deficit is a red flag before any HVLA.',
      omm: true,
    },
    {
      id: 'c3',
      stem:
        'A 3-month-old has a large head, wide open fontanelles, and both shoulders can be brought together in front of the chest. Hypoplastic clavicles are seen on X-ray. A mutation in which gene, needed for osteoblast differentiation, is most likely?',
      choices: [
        { text: 'FGFR3', why: 'Achondroplasia: endochondral (growth plate) defect.' },
        { text: 'RUNX2', why: 'Correct. Cleidocranial dysplasia.' },
        { text: 'COL1A1', why: 'Osteogenesis imperfecta: fractures.' },
        { text: 'COL2A1', why: 'Cartilage dysplasias.' },
        { text: 'Carbonic anhydrase II', why: 'Osteopetrosis.' },
      ],
      answer: 1,
      explanation: 'Clavicles and skull vault both form by **intramembranous** ossification (direct osteoblast differentiation, **RUNX2**).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A 4-year-old has short limbs with a normal-length trunk, a prominent forehead and midface hypoplasia; intelligence is normal. Both parents are of average height. Which process is primarily impaired?',
      choices: [
        { text: 'Intramembranous ossification of the skull vault', why: 'The vault is relatively spared.' },
        { text: 'Chondrocyte proliferation at the epiphyseal growth plate', why: 'Correct. FGFR3 gain of function.' },
        { text: 'Osteoclast resorption', why: 'Osteopetrosis.' },
        { text: 'Type I collagen synthesis', why: 'OI.' },
        { text: 'Mineralization of osteoid', why: 'Rickets.' },
      ],
      answer: 1,
      explanation: '**Achondroplasia**: activating FGFR3 slows proliferative-zone chondrocytes → impaired **endochondral** lengthening; most cases are new mutations (advanced paternal age).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A 6-year-old has repeated fractures, anemia with hepatosplenomegaly and progressive vision loss. X-rays show diffusely dense bones with a "bone-in-bone" appearance. The defect most likely involves:',
      choices: [
        { text: 'Osteoblast mineralization', why: 'Would produce soft, under-mineralized bone.' },
        { text: 'Osteoclast acidification of the resorption compartment', why: 'Correct. Osteopetrosis.' },
        { text: 'Type I collagen', why: 'OI: thin, fragile bones.' },
        { text: 'Vitamin D activation', why: 'Rickets.' },
        { text: 'Fibrillin', why: 'Marfan.' },
      ],
      answer: 1,
      explanation: 'Osteoclasts can\'t acidify (carbonic anhydrase II, V-ATPase, CLCN7) → **osteopetrosis**: dense but brittle bone fills the marrow (anemia, extramedullary hematopoiesis) and narrows foramina (optic nerve).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 70-year-old man has bone pain, increasing hat size and hearing loss. Alkaline phosphatase is markedly elevated with normal calcium and phosphate. Bone biopsy would most likely show:',
      choices: [
        { text: 'Thin, normally mineralized trabeculae', why: 'Osteoporosis.' },
        { text: 'Wide unmineralized osteoid seams', why: 'Osteomalacia.' },
        { text: 'A mosaic of irregular cement lines with woven bone', why: 'Correct. Paget disease.' },
        { text: 'Dense bone filling the marrow', why: 'Osteopetrosis.' },
        { text: 'Atypical chondrocytes, two per lacuna', why: 'Chondrosarcoma.' },
      ],
      answer: 2,
      explanation: 'Chaotic osteoclast-then-osteoblast activity leaves many **cement (reversal) lines** and **woven bone** in an adult: **Paget disease**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 2-year-old with dark skin who is exclusively breastfed without supplements has bowed legs, widened wrists and a "rachitic rosary." Which histologic finding is expected?',
      choices: [
        { text: 'Excess unmineralized osteoid and a widened, disorganized growth plate', why: 'Correct. Rickets.' },
        { text: 'Two chondrocytes per lacuna', why: 'Chondrosarcoma.' },
        { text: 'Absent osteoclasts', why: 'Not rickets.' },
        { text: 'Woven bone mosaic with cement lines', why: 'Paget.' },
        { text: 'Normal osteoid with reduced trabecular number', why: 'Osteoporosis.' },
      ],
      answer: 0,
      explanation: 'Vitamin D deficiency → poor mineralization of **osteoid** and of calcified cartilage at the **growth plate** (which keeps proliferating).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A 45-year-old woman has morning stiffness lasting 2 hours and symmetric swelling of her MCP and PIP joints. Synovial biopsy shows marked hyperplasia of the synovial lining with lymphocytes and plasma cells, and inflamed tissue spreading over the articular cartilage. Which normal feature of synovium explains why inflammatory cells and proteins flood the joint fluid so readily?',
      choices: [
        { text: 'Synovium has a thick basement membrane', why: 'It has none.' },
        { text: 'The synovial lining lacks a basement membrane, so fluid and cells move freely between vessels and joint space', why: 'Correct.' },
        { text: 'Articular cartilage is richly vascular', why: 'It is avascular.' },
        { text: 'Type B cells are phagocytes', why: 'Type A cells are phagocytes.' },
        { text: 'Synovium covers the articular cartilage', why: 'It lines the cavity except over cartilage (the pannus is pathologic).' },
      ],
      answer: 1,
      explanation: 'No basement membrane = free exchange (lecture). In **RA**, synovium proliferates into **pannus** that erodes cartilage and bone.',
      omm: false,
    },
  ],
}
