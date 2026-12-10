// Source: FMM2/Histology.zip › Skin_Histology_Fall_2026_September_24_10am (1).pdf — Edward Friedlander (PDF author field: Eduardo Garcia) (77 pages)
// Content marked beyondLecture is board-standard material not on the slides.
// Photos of people, animals and biopsy procedures intentionally not reproduced.

const epiSvg = `
<svg viewBox="0 0 680 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Layers of the epidermis from deep to superficial. Stratum basale: single row of cuboidal stem cells on the basement membrane, anchored by hemidesmosomes, with melanocytes and Merkel cells. Stratum spinosum: several layers of keratinocytes joined by many desmosomes (prickles), with Langerhans cells; site of most vitamin D synthesis. Stratum granulosum: flattened cells with blue keratohyalin granules (filaggrin) and lamellar bodies, forming the water barrier. Stratum lucidum: clear layer only in thick skin. Stratum corneum: anucleate keratin-filled dead cells that shed. Dermis below: papillary dermis in dermal papillae between rete pegs, reticular dermis deeper">
<style>
.ep-t{fill:var(--ink);font-size:13px;font-weight:700}
.ep-n{fill:var(--ink);font-size:12px;font-weight:700}
.ep-s{fill:var(--muted);font-size:10.5px}
</style>
<text class="ep-t" x="340" y="18" text-anchor="middle">Epidermis: "Come, Let's Get Sun Burned" (corneum → basale)</text>
<rect x="20" y="30" width="300" height="46" fill="#f2c9d6"/>
<g stroke="#d99ab0"><line x1="20" y1="40" x2="320" y2="40"/><line x1="20" y1="50" x2="320" y2="50"/><line x1="20" y1="60" x2="320" y2="60"/><line x1="20" y1="70" x2="320" y2="70"/></g>
<rect x="20" y="76" width="300" height="14" fill="#f7e3d0"/>
<rect x="20" y="90" width="300" height="24" fill="#d8c2e6"/>
<g fill="#3b2a7a"><ellipse cx="50" cy="102" rx="16" ry="5"/><ellipse cx="110" cy="102" rx="16" ry="5"/><ellipse cx="170" cy="102" rx="16" ry="5"/><ellipse cx="230" cy="102" rx="16" ry="5"/><ellipse cx="290" cy="102" rx="16" ry="5"/></g>
<g fill="#2c1a52"><circle cx="68" cy="96" r="1.6"/><circle cx="128" cy="108" r="1.6"/><circle cx="188" cy="96" r="1.6"/><circle cx="252" cy="108" r="1.6"/></g>
<rect x="20" y="114" width="300" height="80" fill="#f0d2e2"/>
<g fill="#7a5ab0"><circle cx="45" cy="130" r="6"/><circle cx="95" cy="132" r="6"/><circle cx="145" cy="130" r="6"/><circle cx="195" cy="132" r="6"/><circle cx="245" cy="130" r="6"/><circle cx="295" cy="132" r="6"/><circle cx="70" cy="160" r="6"/><circle cx="120" cy="162" r="6"/><circle cx="170" cy="160" r="6"/><circle cx="220" cy="162" r="6"/><circle cx="270" cy="160" r="6"/></g>
<path d="M232,176 l10,-8 l6,10 l10,-6 M232,176 l-8,8" stroke="var(--c4)" stroke-width="2" fill="none"/>
<circle cx="232" cy="176" r="4" fill="var(--c4)"/>
<path d="M20,194 L320,194" stroke="var(--ink)" stroke-width="0"/>
<rect x="20" y="194" width="300" height="20" fill="#e0b5cf"/>
<g fill="#4a2a7a"><rect x="30" y="198" width="10" height="13" rx="3"/><rect x="50" y="198" width="10" height="13" rx="3"/><rect x="70" y="198" width="10" height="13" rx="3"/><rect x="110" y="198" width="10" height="13" rx="3"/><rect x="130" y="198" width="10" height="13" rx="3"/><rect x="170" y="198" width="10" height="13" rx="3"/><rect x="190" y="198" width="10" height="13" rx="3"/><rect x="230" y="198" width="10" height="13" rx="3"/><rect x="270" y="198" width="10" height="13" rx="3"/><rect x="290" y="198" width="10" height="13" rx="3"/></g>
<g fill="#6b3d1e"><circle cx="34" cy="198" r="2"/><circle cx="114" cy="198" r="2"/><circle cx="174" cy="198" r="2"/><circle cx="274" cy="198" r="2"/></g>
<circle cx="90" cy="206" r="6" fill="#d9c7a0" stroke="#6b3d1e"/><path d="M90,200 l-10,-14 M90,200 l12,-12" stroke="#6b3d1e" stroke-width="1.5"/>
<circle cx="150" cy="208" r="5" fill="var(--c2)"/>
<line x1="20" y1="214" x2="320" y2="214" stroke="var(--ink)" stroke-width="2"/>
<rect x="20" y="215" width="300" height="70" fill="var(--fill4)"/>
<path d="M20,215 Q60,250 100,215 Q140,250 180,215 Q220,250 260,215 Q290,240 320,215" fill="none" stroke="var(--muted)" stroke-dasharray="3 3"/>
<text class="ep-s" x="170" y="262" text-anchor="middle">dermis: papillary (in papillae),</text>
<text class="ep-s" x="170" y="276" text-anchor="middle">reticular (deeper)</text>
<text class="ep-n" x="340" y="50">Stratum corneum</text><text class="ep-s" x="340" y="64">anucleate, keratin-filled dead cells; shed</text>
<text class="ep-n" x="340" y="84">Stratum lucidum</text><text class="ep-s" x="452" y="84">(thick skin only: palms, soles)</text>
<text class="ep-n" x="340" y="108">Stratum granulosum</text><text class="ep-s" x="340" y="122">keratohyalin (filaggrin) + lamellar bodies → WATER BARRIER</text>
<text class="ep-n" x="340" y="144">Stratum spinosum</text><text class="ep-s" x="340" y="158">desmosomes ("prickles"); vitamin D synthesis;</text>
<text class="ep-s" x="340" y="172">Langerhans cells (CD1a, Birbeck granules) — green</text>
<text class="ep-n" x="340" y="198">Stratum basale</text><text class="ep-s" x="340" y="212">stem cells; hemidesmosomes; melanin caps; melanocytes</text>
<text class="ep-s" x="340" y="226">(tan, dendritic) and Merkel cells (blue) sit here</text>
<text class="ep-s" x="340" y="252">Basal cell → corneum and shed ≈ 4 weeks</text>
<text class="ep-s" x="340" y="266">(nucleated layers replaced every ~30 days)</text>
</svg>`

const adnexSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Skin appendages and receptors. Pilosebaceous unit: hair follicle with bulb and dermal papilla, sebaceous gland emptying holocrine sebum into the infundibulum, and arrector pili smooth muscle inserting at the bulge. Eccrine sweat gland: coiled secretory tubule deep in dermis with clear cells, dark cells and myoepithelial cells, a two-layer cuboidal duct opening directly on the skin via a spiral acrosyringium. Apocrine gland: wide lumen, decapitation-type secretion, empties into the hair follicle; axilla and anogenital region after puberty. Receptors: Merkel discs in the basal epidermis (light touch), Meissner corpuscles in dermal papillae (fine discriminative touch, lips and fingertips), Pacinian corpuscles deep in dermis and hypodermis (vibration and pressure), Ruffini endings (stretch)">
<style>
.ad-t{fill:var(--ink);font-size:13px;font-weight:700}
.ad-n{fill:var(--ink);font-size:11.5px;font-weight:700}
.ad-s{fill:var(--muted);font-size:10.5px}
</style>
<text class="ad-t" x="340" y="18" text-anchor="middle">Appendages and mechanoreceptors</text>
<rect x="20" y="32" width="640" height="26" fill="var(--fill1)"/>
<path d="M20,58 Q50,76 80,58 Q110,76 140,58 Q170,76 200,58 Q230,76 260,58 Q290,76 320,58 Q350,76 380,58 Q410,76 440,58 Q470,76 500,58 Q530,76 560,58 Q590,76 620,58 Q640,70 660,58" fill="none" stroke="var(--ink)"/>
<rect x="20" y="62" width="640" height="150" fill="var(--fill4)" opacity="0.6"/>
<rect x="20" y="212" width="640" height="56" fill="var(--fill5)" opacity="0.8"/>
<text class="ad-s" x="30" y="226">hypodermis (fat)</text>
<path d="M120,20 L120,200" stroke="#5a3a1e" stroke-width="5"/>
<path d="M108,58 L108,196 Q120,214 132,196 L132,58" fill="none" stroke="var(--ink)"/>
<ellipse cx="120" cy="200" rx="16" ry="12" fill="#e7b9a0" stroke="var(--ink)"/>
<circle cx="120" cy="204" r="5" fill="var(--fill4)" stroke="var(--ink)"/>
<g fill="#f7efc4" stroke="var(--ink)"><circle cx="150" cy="96" r="10"/><circle cx="160" cy="112" r="9"/><circle cx="146" cy="116" r="8"/></g>
<path d="M132,140 L190,96" stroke="#c0392b" stroke-width="4"/>
<text class="ad-n" x="200" y="88">Arrector pili</text><text class="ad-s" x="200" y="100">smooth muscle → bulge</text>
<text class="ad-n" x="168" y="132">Sebaceous gland</text><text class="ad-s" x="168" y="144">holocrine → infundibulum</text>
<text class="ad-n" x="60" y="250">Hair bulb + dermal papilla</text>
<path d="M330,56 L330,170" stroke="var(--c2)" stroke-width="3"/>
<path d="M330,170 q-14,8 0,16 q14,8 0,16 q-14,8 0,16 q14,8 0,16" fill="none" stroke="var(--c2)" stroke-width="6"/>
<path d="M330,56 q6,-6 0,-12 q-6,-6 0,-12" fill="none" stroke="var(--c2)" stroke-width="2"/>
<text class="ad-n" x="346" y="186">Eccrine gland</text><text class="ad-s" x="346" y="198">coiled tubule: clear, dark,</text><text class="ad-s" x="346" y="210">myoepithelial cells; 2-layer</text><text class="ad-s" x="346" y="222">cuboidal duct; opens on skin</text>
<text class="ad-s" x="340" y="86">acrosyringium (spiral)</text>
<path d="M460,62 Q470,120 470,150" stroke="var(--c5)" stroke-width="3" fill="none"/>
<ellipse cx="472" cy="168" rx="20" ry="16" fill="none" stroke="var(--c5)" stroke-width="6"/>
<text class="ad-n" x="500" y="164">Apocrine gland</text><text class="ad-s" x="500" y="176">wide lumen; empties into</text><text class="ad-s" x="500" y="188">hair follicle; axilla, groin;</text><text class="ad-s" x="500" y="200">active after puberty</text>
<circle cx="250" cy="57" r="4" fill="var(--c2)"/><text class="ad-s" x="258" y="50">Merkel disc</text>
<ellipse cx="410" cy="70" rx="6" ry="10" fill="none" stroke="var(--c3)" stroke-width="2"/><text class="ad-s" x="420" y="100">Meissner (papilla)</text>
<g fill="none" stroke="var(--c1)"><ellipse cx="600" cy="236" rx="22" ry="16"/><ellipse cx="600" cy="236" rx="15" ry="10"/><ellipse cx="600" cy="236" rx="8" ry="5"/></g>
<text class="ad-n" x="600" y="284" text-anchor="middle">Pacinian (deep)</text>
<text class="ad-s" x="600" y="296" text-anchor="middle">vibration, pressure</text>
<path d="M570,110 l8,-6 l8,8 l8,-6 l8,6" stroke="var(--muted)" fill="none"/><rect x="566" y="98" width="46" height="20" rx="8" fill="none" stroke="var(--muted)"/>
<text class="ad-s" x="589" y="134" text-anchor="middle">Ruffini (stretch)</text>
</svg>`

export default {
  summary: [
    '**Skin** = **epidermis** (keratinized stratified squamous) + **dermis** (papillary: loose CT in **dermal papillae**; reticular: dense irregular) over the **hypodermis** (fat). **Thick (glabrous) skin** of palms/soles: thick corneum, **stratum lucidum**, no hair, fingerprint ridges. Appendages (adnexa): hair, sebaceous, eccrine and apocrine glands, nails.',
    '**Epidermal layers (deep → surface):** **basale** (stem cells, hemidesmosomes, melanin), **spinosum** (desmosome "prickles"; most **vitamin D** synthesis), **granulosum** (**keratohyalin/filaggrin**; the **water barrier**), **lucidum** (thick skin only), **corneum** (anucleate keratin). Turnover ~30 days. **Rete pegs** interlock with dermal papillae to resist shear.',
    '**Non-keratinocytes:** **melanocytes** (basal layer; neural crest; pale cytoplasm; **transfer melanosomes** to basal keratinocytes, which hold most melanin as supranuclear caps), **Langerhans cells** (spinosum; **CD1a**, **Birbeck granules**; carry antigen to nodes), **Merkel cells** (basal; neuroendocrine; light-touch **tactile discs**; Merkel cell carcinoma).',
    '**Receptors:** **Meissner** corpuscles (dermal papillae of lips/fingertips; fine touch, Braille), **Pacinian** corpuscles (deep, ~1 mm onion-like; **vibration** and pressure), **Ruffini** endings (stretch), Merkel discs (sustained light touch), free nerve endings (pain, temperature; beyond).',
    '**Glands and hair:** **sebaceous** = **holocrine** (whole cells break down to sebum), part of the **pilosebaceous unit** with the follicle and **arrector pili** (smooth muscle at the bulge); **eccrine** = coiled **merocrine** glands (clear, dark, myoepithelial cells) with a **two-layer cuboidal duct** that reabsorbs Na⁺ and spirals through the epidermis (**acrosyringium**); **apocrine** = large lumens, decapitation-style secretion, open into follicles in **axilla/anogenital** skin after puberty.',
  ],
  sections: [
    {
      id: 'overview',
      title: 'Skin organization',
      nodes: [
        {
          type: 'list',
          items: [
            'The skin (integumentary system) is the **heaviest organ** and the only one-organ system: **protection**, **antigen recognition**, **thermoregulation** (sweat, blood flow), **vitamin D activation**, and identity/appearance.',
            '**Epidermis**: stratified squamous epithelium. **Dermis**: dense irregular CT beneath. **Hypodermis (subcutis)**: fat and loose tissue.',
            '**Thick skin** (palms, soles): very thick epidermis and corneum, **stratum lucidum**, **no hair**, ridges (fingerprints); also called **glabrous** skin. Everywhere else is **thin skin**.',
          ],
        },
        { type: 'slide', n: 4, caption: 'Epidermis (stratified squamous), dermis (dense irregular CT) and hypodermis.', identify: ['Epidermis', 'Dermis', 'Hair follicle'] },
        { type: 'slide', n: 19, caption: 'Thick skin (trichrome): stratum corneum, lucidum, granulosum, spinosum and basale over the dermis.', identify: ['Stratum corneum', 'Stratum lucidum', 'Stratum granulosum', 'Stratum spinosum', 'Stratum basale', 'Dermis'] },
      ],
    },
    {
      id: 'epidermis',
      title: 'Epidermal layers',
      nodes: [
        { type: 'svg', title: 'Epidermal strata and resident cells', svg: epiSvg },
        { type: 'slide', n: 6, caption: 'Layers of the epidermis: stratum basale, spinosum, granulosum and corneum.', identify: ['Stratum basale', 'Stratum spinosum', 'Stratum granulosum', 'Stratum corneum'] },
        {
          type: 'table',
          head: ['Layer', 'Look', 'Function'],
          rows: [
            ['**Stratum basale** (germinativum)', 'Single row of **cuboidal** cells, little cytoplasm; most **melanin** here', '**Stem cells**: one daughter stays, one moves up; **hemidesmosomes** and anchoring fibrils fix it to the basement membrane'],
            ['**Stratum spinosum**', 'Several layers; desmosomes look like **prickles** after fixation shrinkage ("prickle cells"); flatter near the top', 'Keratinocytes mature and stick tight; **most vitamin D** made here (7-dehydrocholesterol + UVB)'],
            ['**Stratum granulosum**', 'Flattened cells with **blue keratohyalin granules** (**filaggrin**)', '**Water-tight barrier** (lamellar-body lipids; beyond); more granules where corneum is thicker'],
            ['**Stratum lucidum**', 'Homogeneous, densely woven keratin at the bottom of the corneum', '**Thick skin only**'],
            ['**Stratum corneum**', '**Anucleate**, flattened, keratin-packed dead cells', 'Mechanical and chemical barrier; shed'],
          ],
        },
        { type: 'slide', n: 9, caption: 'EM of the basal layer: hemidesmosomes (HD) and anchoring fibrils/filaments attach basal cells to the basement membrane (BM).', identify: ['Hemidesmosomes', 'Basement membrane', 'Anchoring fibrils', 'Basal cell'] },
        { type: 'slide', n: 10, caption: 'Most epidermal melanin lies in the basal layer, inside basal keratinocytes more than in the melanocytes themselves.', identify: ['Melanin in basal cells', 'Dermal papillae'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why melanin sits in the basal layer',
          text: 'Melanosomes donated to basal keratinocytes gather as **supranuclear caps**, an umbrella over the nucleus. The basal layer holds the **dividing stem cells**, whose DNA most needs protection from **UV**, because a mutation there is copied into every descendant cell. Differences in skin color come from the **number, size and distribution of melanosomes**, not the number of melanocytes (beyond).',
        },
        { type: 'slide', n: 16, caption: 'Granular layer: keratinocytes with blue-staining keratohyalin granules (arrows) under the corneum.', identify: ['Keratohyalin granules', 'Stratum corneum'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Junctions and blistering diseases (beyond lecture)',
          items: [
            '**Pemphigus vulgaris**: IgG against **desmoglein 3 (desmosomes)** → **intraepidermal** (suprabasal) blisters, flaccid, **Nikolsky +**, "fish-net" IF, "tombstone" basal cells.',
            '**Bullous pemphigoid**: IgG against **BP180/BP230 (hemidesmosomes)** → **subepidermal** tense blisters, Nikolsky −, linear IF at the basement membrane, elderly.',
            '**Filaggrin** loss-of-function → ichthyosis vulgaris and **atopic dermatitis** (broken barrier).',
          ],
          beyondLecture: true,
        },
        { type: 'slide', n: 23, caption: 'Rete ridges (pegs) of epidermis interdigitate with dermal papillae to anchor the epidermis against shear.', identify: ['Rete ridges', 'Dermal papillae', 'Papillary dermis', 'Reticular dermis'] },
        { type: 'slide', n: 25, caption: 'Thick skin: epidermal pegs and dermal papillae underlie the dermal ridges that make fingerprints.', identify: ['Stratum corneum', 'Stratum granulosum', 'Stratum spinosum', 'Stratum basale', 'Dermal papilla'] },
        { type: 'slide', n: 27, caption: 'Papillary dermis (loose, fine fibers within the papillae) vs reticular dermis (coarse, net-like dense irregular CT).', identify: ['Papillary dermis', 'Reticular dermis'] },
      ],
    },
    {
      id: 'cells',
      title: 'Melanocytes, Langerhans cells and Merkel cells',
      nodes: [
        {
          type: 'table',
          head: ['Cell', 'Location', 'Recognition', 'Function'],
          rows: [
            ['**Melanocyte**', 'Among basal cells', 'Smaller, darker nucleus; **pale, less pigmented** cytoplasm; pale halo (no desmosomes); **Melan-A**, S-100 stains', 'Make **melanosomes** and inject them into keratinocytes (**cytocrine secretion / pigment donation**)'],
            ['**Langerhans cell**', 'Mostly **stratum spinosum**', 'Guesswork on H&E; **CD1a** (and langerin) stains; **Birbeck granules** ("tennis rackets") on EM', 'Antigen capture; migrate to **regional lymph nodes** to present'],
            ['**Merkel cell**', '**Basal epidermis** (contacting nerve endings)', 'Desmosomes to keratinocytes; **neurosecretory granules**; synapses with nerve terminals', '**Tactile disc**: lightest sustained touch ("a gnat on my skin"); **Merkel cell carcinoma**'],
          ],
        },
        { type: 'slide', n: 28, caption: 'Melanocyte (M) in the basal layer: smaller dark nucleus, pale cytoplasm and a fixation halo.', identify: ['Melanocyte (M)', 'Basal keratinocytes'] },
        { type: 'slide', n: 29, caption: 'Melan-A stain highlights dendritic melanocytes in the basal layer.', identify: ['Melanocytes (stained)', 'Stratum basale', 'Stratum spinosum'] },
        { type: 'slide', n: 30, caption: 'Pigment donation: dendritic melanocytes transfer melanosomes (with a bit of their cytoplasm) to nearby basal keratinocytes.', identify: ['Melanocyte dendrites', 'Melanosomes in keratinocytes'] },
        { type: 'slide', n: 32, caption: 'Langerhans cells stained with CD1a: dendritic cells spread through the epidermis.', identify: ['Langerhans cells (CD1a+)', 'Epidermis'] },
        { type: 'slide', n: 33, caption: 'Birbeck granules (GB): tennis-racket-shaped granules on EM, characteristic of Langerhans cells.', identify: ['Birbeck granule (GB)'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Two clarifications',
          items: [
            'Slide 33 says Langerhans cells, "like other dendritic macrophages," contain Birbeck granules. Birbeck granules (made with **langerin**, CD207) are **specific to Langerhans cells**; other dendritic cells lack them.',
            'Slide 31 says melanocytes "arise from the Schwann cells of nearby nerves." Melanocytes derive from the **neural crest**: most migrate into the skin directly in the embryo, and a subset arises from **nerve-associated Schwann cell precursors**, so the statement is partly true but not the whole story.',
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Pigment disorders (beyond lecture)',
          items: [
            '**Albinism**: normal **number** of melanocytes, **no melanin** (tyrosinase defect, OCA1).',
            '**Vitiligo**: **loss of melanocytes** (autoimmune).',
            '**Melasma, freckles (ephelides)**: more melanin, normal melanocyte number; **lentigo**: more melanocytes.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'receptors',
      title: 'Sensory receptors',
      nodes: [
        {
          type: 'table',
          head: ['Receptor', 'Location', 'Structure', 'Senses'],
          rows: [
            ['**Merkel disc** (tactile disc)', 'Basal epidermis', 'Merkel cell + nerve terminal', 'Light, sustained touch; texture'],
            ['**Meissner corpuscle**', '**Dermal papillae**, especially **lips and fingertips**', 'Nerve twig spiraling among stacked Schwann cells in a capsule', '**Fine, discriminative touch**, slightest pressure change (Braille)'],
            ['**Pacinian (lamellar) corpuscle**', '**Deep dermis/hypodermis**, palms and soles (also around the pancreas)', '~1 mm **onion**: a few Schwann cell layers inside, many fibroblast/collagen lamellae with fluid outside, one central axon', 'Pressure and **high-frequency vibration** ("rough or smooth?")'],
            ['**Ruffini ending**', 'Dermis', 'Branched unmyelinated fibers tangled in a capsule', '**Stretch and torque**'],
            ['Free nerve endings (beyond)', 'Epidermis and dermis', 'Bare terminals', 'Pain, temperature, itch'],
          ],
        },
        { type: 'slide', n: 35, caption: 'Merkel cell with its nerve twig forms a tactile disc in the basal epidermis.', identify: ['Merkel cell', 'Afferent nerve terminal', 'Basal layer'] },
        { type: 'slide', n: 37, caption: 'Pacinian corpuscle: concentric lamellae around a single central nerve fiber, like an onion.', identify: ['Concentric lamellae', 'Central nerve fiber'] },
        { type: 'slide', n: 40, caption: 'Meissner corpuscle in a dermal papilla: nerve twig spiraling among Schwann cells.', identify: ['Meissner (tactile) corpuscle', 'Dermal papilla', 'Epidermis'] },
        { type: 'slide', n: 41, caption: 'Meissner corpuscles on H&E: look in the dermal papillae.', identify: ['Meissner corpuscle (outlined)'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the Pacinian onion detects vibration, not steady pressure',
          text: 'When pressure is applied, the fluid-filled lamellae deform and the central axon fires; but within milliseconds the fluid redistributes and the lamellae slip, so the deformation **no longer reaches the axon** even though pressure continues. The corpuscle therefore signals **changes** (rapidly adapting), and repeated changes = **vibration** (best ~200–300 Hz; beyond). Merkel discs, by contrast, adapt slowly and report sustained touch.',
        },
      ],
    },
    {
      id: 'hair',
      title: 'Hair and the pilosebaceous unit',
      nodes: [
        { type: 'svg', title: 'Appendages and receptors', svg: adnexSvg },
        {
          type: 'list',
          items: [
            'Hair is everywhere except the **palms, soles, sides of the hands and feet**, and immediately around the **urethral and anal openings**.',
            '**Hair cycle**: **anagen** (growth), **catagen** (regression), **telogen** (rest); club hairs detach and the dermal papilla sprouts a replacement.',
            '**Hair types**: **lanugo** (long, fine, pigmented, before birth), **vellus** (short ≤2 mm peach fuzz, unpigmented; often no medulla, arrector pili or sebaceous gland), **terminal** (thicker). **Male-pattern baldness** is the one case where terminal hairs revert to vellus (androgen sensitivity is genetic).',
            'Follicle regions: **ostium** (opening), **infundibulum** (funnel down to the sebaceous duct), **isthmus** (above arrector pili), **bulge** (arrector pili insertion; stem cells; beyond), **inferior segment** ending in the **bulb** around the **dermal papilla**.',
            'Hair shaft: **cuticle** (scaly dead cells), **cortex** (tightly woven pigmented keratin), **medulla** (loose, unpigmented, if present).',
          ],
        },
        { type: 'slide', n: 50, caption: 'Hair follicle in longitudinal section: hair, inner and outer root sheaths, dermal sheath, bulb and dermal papilla.', identify: ['Hair shaft', 'Inner and outer root sheaths', 'Dermal sheath', 'Bulb', 'Dermal papilla'] },
        { type: 'slide', n: 51, caption: 'Hair in cross section: cuticle, cortex and medulla inside the epithelial sheath and dermis.', identify: ['Cuticle', 'Cortex', 'Medulla', 'Epithelial sheath', 'Dermis'] },
        { type: 'slide', n: 54, caption: 'Arrector pili: a smooth muscle bundle running obliquely to the follicle.', identify: ['Arrector pili muscle', 'Hair follicle'] },
        { type: 'slide', n: 56, caption: 'Sebaceous gland emptying into the follicle; lipid-rich cells break apart to release sebum (holocrine).', identify: ['Sebaceous gland', 'Hair follicle', 'Sebum duct'] },
        { type: 'slide', n: 58, caption: 'Pilosebaceous unit: hair follicle (hf), sebaceous gland (seb) emptying into the infundibulum, sweat gland nearby.', identify: ['Hair follicle (hf)', 'Sebaceous gland (seb)', 'Sweat gland'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Acne and the pilosebaceous unit (beyond lecture)',
          text: 'Androgens enlarge sebaceous glands → ↑ sebum; abnormal keratinization plugs the infundibulum (**comedone**); *Cutibacterium acnes* thrives and inflammation follows. **Isotretinoin** shrinks sebaceous glands (the lecture notes they can "disappear") but is highly **teratogenic** (iPLEDGE). *Demodex* mites live harmlessly in the infundibulum eating sebum and keratin.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'glands',
      title: 'Sweat glands and nails',
      nodes: [
        {
          type: 'table',
          head: ['', '**Eccrine**', '**Apocrine**'],
          rows: [
            ['Number / location', '~4 million, **everywhere** (most on palms, soles, forehead)', '**Axilla, anogenital**, areola (and modified: ceruminous, Moll glands; beyond)'],
            ['Opens onto', '**Skin surface** directly (spiral **acrosyringium** through epidermis)', '**Hair follicle**'],
            ['Secretory part', 'Coiled tubule: **clear cells** (salt water, merocrine), **dark cells** (glycoproteins), **myoepithelial cells**', '**Wide lumen**, single huge mitochondria-rich secretory cell type with "**decapitation**" (apocrine) secretion; few myoepithelial cells'],
            ['Duct', '**Two-layer stratified cuboidal**, darker-staining; reabsorbs **Na⁺** (hypotonic sweat, especially when acclimatized)', 'Short, into follicle'],
            ['Onset / control', 'From birth; **sympathetic cholinergic** (beyond)', '**Puberty** (androgen-driven); adrenergic (beyond)'],
            ['Function', '**Thermoregulation**', 'Odor (after bacterial action), pheromones (beyond)'],
          ],
        },
        { type: 'slide', n: 65, caption: 'Eccrine secretory tubule: myoepithelial cells (Myo) and clear secretory cells (Sec); dark cells line the lumen.', identify: ['Myoepithelial cells', 'Clear (secretory) cells', 'Dark cells'] },
        { type: 'slide', n: 69, caption: 'Eccrine gland: paler secretory portions vs darker-staining duct portions; myoepithelial cells around the secretory tubule.', identify: ['Secretory portion', 'Duct portion', 'Myoepithelial cells'] },
        { type: 'slide', n: 72, caption: 'Acrosyringium: the eccrine duct spirals through the epidermis and stratum corneum.', identify: ['Spiraled duct in epidermis', 'Duct coiling through stratum corneum'] },
        { type: 'slide', n: 74, caption: 'Apocrine sweat gland: huge lumen and tall, eosinophilic secretory cells with apical blebs (decapitation).', identify: ['Wide lumen', 'Secretory cells with apical snouts'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why sweat ends up hypotonic, and the CF sweat test',
          text: 'The **clear cells** secrete an isotonic, plasma-like fluid. As it flows up the **duct**, ductal cells **reabsorb Na⁺** (ENaC) and **Cl⁻** (through **CFTR**), producing **hypotonic** sweat; aldosterone and heat acclimatization boost Na⁺ reabsorption. In **cystic fibrosis**, ductal **CFTR** fails, Cl⁻ is not reabsorbed (and Na⁺ follows poorly), so sweat Cl⁻ is high: **sweat chloride >60 mmol/L** is diagnostic (beyond detail).',
        },
        {
          type: 'list',
          title: 'Types of secretion',
          items: [
            '**Merocrine (eccrine)**: exocytosis, cell intact (eccrine sweat, most glands).',
            '**Apocrine**: apical cytoplasm pinched off with the secretion (classically apocrine sweat; mammary lipid).',
            '**Holocrine**: the whole cell disintegrates into the secretion (**sebaceous** gland).',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: '"Apocrine" sweat glands mostly don\'t secrete apocrinely',
          text: 'The name stuck from the classic light-microscope look of apical blebs. EM studies show apocrine sweat glands release most of their product by **merocrine** exocytosis, with some apocrine "decapitation." The **mammary gland** (milk lipid droplets) is the clearest true apocrine example. On exams, still answer **apocrine gland = decapitation secretion** and **sebaceous = holocrine**.',
          beyondLecture: true,
        },
        { type: 'slide', n: 76, caption: 'Nail: nail plate (hard keratin) on the nail bed; root in a proximal fold with the matrix (germinative zone); eponychium (cuticle), lunula and hyponychium.', identify: ['Nail plate', 'Nail matrix', 'Eponychium', 'Lunula', 'Hyponychium (nail bed)'] },
        {
          type: 'list',
          title: 'Nail and biopsy notes',
          items: [
            '**Nail plate** = tightly woven hard keratin (corneocyte outlines visible), firmly attached to the **nail bed**; grows from the **matrix** (germinative zone) in the proximal fold; the white **lunula** is the distal matrix; **eponychium** = cuticle.',
            'Skin biopsy choice: **elliptical excision** for possible cancer you want removed whole, **punch** for lesions covering an area, **scrapings** for some infections (fungi, leprosy).',
          ],
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which epidermal layer contains the stem cells?',
      choices: [
        { text: 'Stratum corneum', why: 'Dead cells.' },
        { text: 'Stratum granulosum', why: 'Barrier.' },
        { text: 'Stratum spinosum', why: 'Maturing cells.' },
        { text: 'Stratum basale', why: 'Correct.' },
        { text: 'Stratum lucidum', why: 'Thick skin keratin.' },
      ],
      answer: 3,
      explanation: 'Germinativum.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Keratohyalin granules (filaggrin) are characteristic of the:',
      choices: [
        { text: 'Stratum basale', why: 'No.' },
        { text: 'Stratum spinosum', why: 'Desmosomes.' },
        { text: 'Stratum granulosum', why: 'Correct.' },
        { text: 'Stratum corneum', why: 'Anucleate.' },
        { text: 'Dermis', why: 'No.' },
      ],
      answer: 2,
      explanation: 'Water barrier layer.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'The stratum lucidum is found in:',
      choices: [
        { text: 'All skin', why: 'No.' },
        { text: 'Thick skin of palms and soles', why: 'Correct.' },
        { text: 'Scalp only', why: 'No.' },
        { text: 'Lips only', why: 'No.' },
        { text: 'Mucous membranes', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Glabrous skin.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'The "prickles" between cells of the stratum spinosum represent:',
      choices: [
        { text: 'Tight junctions', why: 'No.' },
        { text: 'Desmosomes exaggerated by fixation shrinkage', why: 'Correct.' },
        { text: 'Hemidesmosomes', why: 'Basal layer to BM.' },
        { text: 'Gap junctions', why: 'No.' },
        { text: 'Melanosomes', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Target in pemphigus.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Melanocytes transfer pigment to keratinocytes by:',
      choices: [
        { text: 'Holocrine secretion', why: 'Sebaceous.' },
        { text: 'Injecting melanosomes via dendrites (cytocrine secretion)', why: 'Correct.' },
        { text: 'Diffusion of free melanin', why: 'No.' },
        { text: 'Gap junctions', why: 'No.' },
        { text: 'Exocytosis into blood', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Pigment donation, mostly to basal cells.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which cell in the epidermis is CD1a positive and has Birbeck granules?',
      choices: [
        { text: 'Melanocyte', why: 'Melan-A.' },
        { text: 'Merkel cell', why: 'Neuroendocrine.' },
        { text: 'Langerhans cell', why: 'Correct.' },
        { text: 'Keratinocyte', why: 'No.' },
        { text: 'Mast cell', why: 'Dermis.' },
      ],
      answer: 2,
      explanation: 'Antigen-presenting cell.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Merkel cells function primarily in:',
      choices: [
        { text: 'Pigmentation', why: 'Melanocytes.' },
        { text: 'Light touch (tactile discs)', why: 'Correct.' },
        { text: 'Antigen presentation', why: 'Langerhans.' },
        { text: 'Sweat secretion', why: 'Eccrine.' },
        { text: 'Vitamin D synthesis', why: 'Keratinocytes.' },
      ],
      answer: 1,
      explanation: 'Neurosecretory granules; synapse with nerves.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which receptor, located deep in the dermis, senses high-frequency vibration?',
      choices: [
        { text: 'Meissner corpuscle', why: 'Fine touch, papillae.' },
        { text: 'Pacinian corpuscle', why: 'Correct.' },
        { text: 'Merkel disc', why: 'Sustained touch.' },
        { text: 'Ruffini ending', why: 'Stretch.' },
        { text: 'Free nerve ending', why: 'Pain.' },
      ],
      answer: 1,
      explanation: 'Onion-like lamellae.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Sebaceous glands secrete by which mechanism?',
      choices: [
        { text: 'Merocrine', why: 'Eccrine.' },
        { text: 'Apocrine', why: 'Classic apocrine glands.' },
        { text: 'Holocrine', why: 'Correct.' },
        { text: 'Endocrine', why: 'No.' },
        { text: 'Paracrine', why: 'No.' },
      ],
      answer: 2,
      explanation: 'Whole cells break down into sebum.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The pilosebaceous unit consists of:',
      choices: [
        { text: 'Hair follicle, sebaceous gland and arrector pili muscle', why: 'Correct.' },
        { text: 'Eccrine gland and duct', why: 'No.' },
        { text: 'Melanocyte and keratinocytes', why: 'Epidermal melanin unit.' },
        { text: 'Nail matrix and plate', why: 'No.' },
        { text: 'Pacinian and Meissner corpuscles', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Site of acne.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'An eccrine sweat duct is lined by:',
      choices: [
        { text: 'Simple squamous epithelium', why: 'No.' },
        { text: 'Two-layer stratified cuboidal epithelium', why: 'Correct.' },
        { text: 'Pseudostratified ciliated epithelium', why: 'No.' },
        { text: 'Transitional epithelium', why: 'No.' },
        { text: 'Keratinized squamous throughout the dermis', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Darker-staining than the secretory part.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Apocrine sweat glands differ from eccrine glands in that they:',
      choices: [
        { text: 'Open directly onto the skin surface everywhere', why: 'Eccrine.' },
        { text: 'Open into hair follicles in axillary and anogenital skin and become active at puberty', why: 'Correct.' },
        { text: 'Are holocrine', why: 'Sebaceous.' },
        { text: 'Lack myoepithelial cells', why: 'They have a few.' },
        { text: 'Regulate body temperature', why: 'Eccrine.' },
      ],
      answer: 1,
      explanation: 'Large lumens, androgen-driven.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 55-year-old has flaccid oral and skin blisters that extend with lateral pressure. Biopsy shows a split just above the basal layer with "tombstone" basal cells; IF shows intercellular IgG in a net pattern. What is targeted?',
      choices: [
        { text: 'Desmoglein in desmosomes', why: 'Correct. Pemphigus vulgaris.' },
        { text: 'Hemidesmosome BP180', why: 'Bullous pemphigoid.' },
        { text: 'Filaggrin', why: 'Ichthyosis/atopic.' },
        { text: 'Type VII collagen', why: 'Epidermolysis bullosa acquisita.' },
        { text: 'Melanocytes', why: 'Vitiligo.' },
      ],
      answer: 0,
      explanation: 'Acantholysis of the spinous layer.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'An 80-year-old has tense blisters on the trunk; Nikolsky sign is negative. Biopsy shows a subepidermal split with eosinophils and linear IgG along the basement membrane. Which structure is targeted?',
      choices: [
        { text: 'Hemidesmosomes', why: 'Correct. Bullous pemphigoid.' },
        { text: 'Desmosomes', why: 'Pemphigus.' },
        { text: 'Tight junctions', why: 'No.' },
        { text: 'Keratohyalin', why: 'No.' },
        { text: 'Meissner corpuscles', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Anchor basal cells to the basement membrane.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 25-year-old has depigmented patches on the hands and around the mouth. Biopsy of a patch shows absent melanocytes in the basal layer. What is the diagnosis, and how does it differ from albinism?',
      choices: [
        { text: 'Vitiligo: melanocytes are lost; in albinism melanocytes are present but make no melanin', why: 'Correct.' },
        { text: 'Albinism: melanocytes absent', why: 'Backwards.' },
        { text: 'Melasma', why: 'Hyperpigmentation.' },
        { text: 'Langerhans cell loss', why: 'No pigment effect.' },
        { text: 'Merkel cell carcinoma', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Autoimmune destruction.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A 4-year-old with recurrent pneumonias and poor weight gain has a sweat chloride of 92 mmol/L. Which skin structure\'s dysfunction produces this result?',
      choices: [
        { text: 'Eccrine sweat duct (failed Cl⁻ reabsorption via CFTR)', why: 'Correct.' },
        { text: 'Apocrine gland', why: 'Not tested.' },
        { text: 'Sebaceous gland', why: 'No.' },
        { text: 'Stratum granulosum', why: 'No.' },
        { text: 'Eccrine clear cells overproducing sweat', why: 'Secretion is normal-ish; reabsorption fails.' },
      ],
      answer: 0,
      explanation: 'Cystic fibrosis.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 72-year-old has a rapidly growing red-violet nodule on sun-exposed skin. Biopsy shows small blue cells with neuroendocrine granules and dot-like keratin staining; Merkel cell polyomavirus is detected. Which normal cell does this tumor resemble?',
      choices: [
        { text: 'Merkel cell', why: 'Correct.' },
        { text: 'Melanocyte', why: 'Melanoma.' },
        { text: 'Basal keratinocyte', why: 'Basal cell carcinoma (palisading).' },
        { text: 'Langerhans cell', why: 'LCH.' },
        { text: 'Pacinian corpuscle', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Merkel cell carcinoma; aggressive.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 22-year-old with severe nodulocystic acne starts isotretinoin. Which skin structure shrinks, and what must she agree to?',
      choices: [
        { text: 'Sebaceous glands; strict contraception (iPLEDGE) because it is teratogenic', why: 'Correct.' },
        { text: 'Eccrine glands; sun avoidance', why: 'No.' },
        { text: 'Melanocytes; no contraception needed', why: 'No.' },
        { text: 'Hair bulbs; weekly biopsies', why: 'No.' },
        { text: 'Apocrine glands; none', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Sebaceous glands can nearly disappear.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A patient with diabetic neuropathy cannot feel a 128-Hz tuning fork at the toes but still feels a light touch with a wisp of cotton on the fingertips. Which receptors carry the lost sensation, and where are they?',
      choices: [
        { text: 'Pacinian corpuscles deep in the dermis/hypodermis', why: 'Correct. Vibration.' },
        { text: 'Meissner corpuscles in dermal papillae', why: 'Fine touch.' },
        { text: 'Merkel discs in the basal epidermis', why: 'Sustained touch.' },
        { text: 'Free nerve endings', why: 'Pain/temperature.' },
        { text: 'Muscle spindles', why: 'Proprioception.' },
      ],
      answer: 0,
      explanation: 'Large myelinated fibers fail first in length-dependent neuropathy.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A child with atopic dermatitis and ichthyosis vulgaris has a loss-of-function mutation affecting the protein in keratohyalin granules. Why is the skin dry and prone to allergen entry?',
      choices: [
        { text: 'Filaggrin loss impairs the stratum granulosum/corneum barrier', why: 'Correct.' },
        { text: 'Melanin is absent', why: 'No.' },
        { text: 'Hemidesmosomes fail', why: 'Blistering.' },
        { text: 'Sweat glands are absent', why: 'No.' },
        { text: 'Langerhans cells are missing', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Barrier defect → water loss and sensitization.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
