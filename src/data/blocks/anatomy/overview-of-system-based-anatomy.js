// Source: ANATOMY/OMS1 Overview of system-based Anatomy.pptx — Dr. A. Imam, MD, PhD (40 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const burnSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Layers of skin and subcutaneous tissue with the depth reached by first- to fourth-degree burns">
<style>
.bn-t{fill:var(--ink);font-size:13px;font-weight:700}
.bn-s{fill:var(--muted);font-size:11px}
.bn-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.bn-ar{stroke-width:6;stroke-linecap:round}
</style>
<text class="bn-t" x="340" y="18" text-anchor="middle">Skin layers and burn depth</text>
<rect x="20" y="40" width="330" height="34" fill="var(--fill4)" stroke="var(--line)"/>
<text class="bn-b" x="30" y="62">EPIDERMIS</text>
<text class="bn-s" x="120" y="62">keratinized; basal layer regenerates</text>
<rect x="20" y="74" width="330" height="76" fill="var(--fill3)" stroke="var(--line)"/>
<text class="bn-b" x="30" y="98">DERMIS</text>
<text class="bn-s" x="30" y="114">collagen/elastic network (Langer lines),</text>
<text class="bn-s" x="30" y="128">vessels, nerve endings, hair follicles,</text>
<text class="bn-s" x="30" y="142">sebaceous and sweat glands</text>
<rect x="20" y="150" width="330" height="62" fill="var(--fill1)" stroke="var(--line)"/>
<text class="bn-b" x="30" y="174">SUBCUTANEOUS TISSUE</text>
<text class="bn-s" x="30" y="190">(hypodermis = superficial fascia):</text>
<text class="bn-s" x="30" y="204">fat in collagen; skin ligaments</text>
<rect x="20" y="212" width="330" height="22" fill="var(--fill2)" stroke="var(--c1)"/>
<text class="bn-b" x="30" y="228">DEEP (INVESTING) FASCIA</text>
<rect x="20" y="234" width="330" height="50" fill="var(--fill5)" stroke="var(--line)"/>
<text class="bn-b" x="30" y="262">MUSCLE / BONE</text>
<line class="bn-ar" x1="400" y1="42" x2="400" y2="64" stroke="var(--c4)"/>
<text class="bn-b" x="392" y="300" text-anchor="middle">1°</text>
<line class="bn-ar" x1="460" y1="42" x2="460" y2="104" stroke="var(--c3)"/>
<text class="bn-b" x="460" y="300" text-anchor="middle">2°</text>
<line class="bn-ar" x1="520" y1="42" x2="520" y2="150" stroke="var(--c6)"/>
<text class="bn-b" x="520" y="300" text-anchor="middle">3°</text>
<line class="bn-ar" x1="650" y1="42" x2="650" y2="270" stroke="var(--c2)"/>
<text class="bn-b" x="650" y="300" text-anchor="middle">4°</text>
<text class="bn-s" x="410" y="62">sunburn</text>
<text class="bn-s" x="470" y="100">blisters,</text>
<text class="bn-s" x="470" y="114">painful</text>
<text class="bn-s" x="530" y="146">full thickness,</text>
<text class="bn-s" x="530" y="160">painless; graft</text>
<text class="bn-s" x="640" y="230" text-anchor="end">fat, muscle,</text>
<text class="bn-s" x="640" y="244" text-anchor="end">bone</text>
</svg>`

const jointSvg = `
<svg viewBox="0 0 680 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Classification of joints into solid fibrous and cartilaginous joints and cavitated synovial joints, with examples">
<style>
.jt-t{fill:var(--ink);font-size:13px;font-weight:700}
.jt-s{fill:var(--muted);font-size:11px}
.jt-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.jt-l{fill:none;stroke:var(--line);stroke-width:1.5}
</style>
<text class="jt-t" x="340" y="18" text-anchor="middle">Joint classification</text>
<rect x="290" y="30" width="100" height="28" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<text class="jt-b" x="340" y="49" text-anchor="middle">JOINTS</text>
<path class="jt-l" d="M320,58 L180,82 M360,58 L540,82"/>
<rect x="110" y="82" width="140" height="26" rx="8" fill="var(--fill2)" stroke="var(--c1)"/>
<text class="jt-b" x="180" y="100" text-anchor="middle" fill="var(--c1)">SOLID (no cavity)</text>
<rect x="450" y="82" width="180" height="26" rx="8" fill="var(--fill4)" stroke="var(--c6)"/>
<text class="jt-b" x="540" y="100" text-anchor="middle" fill="var(--c6)">ARTICULAR CAVITY</text>
<path class="jt-l" d="M150,108 L90,132 M210,108 L270,132"/>
<rect x="20" y="132" width="140" height="26" rx="8" fill="var(--fill1)" stroke="var(--line)"/>
<text class="jt-b" x="90" y="150" text-anchor="middle">FIBROUS</text>
<text class="jt-s" x="24" y="178">• Suture (skull)</text>
<text class="jt-s" x="24" y="194">• Syndesmosis (tibiofibular,</text>
<text class="jt-s" x="34" y="208">interosseous membrane)</text>
<text class="jt-s" x="24" y="224">• Gomphosis (tooth socket)</text>
<rect x="196" y="132" width="150" height="26" rx="8" fill="var(--fill1)" stroke="var(--line)"/>
<text class="jt-b" x="271" y="150" text-anchor="middle">CARTILAGINOUS</text>
<text class="jt-s" x="200" y="178">• Primary = synchondrosis</text>
<text class="jt-s" x="210" y="192">hyaline; growth plate,</text>
<text class="jt-s" x="210" y="206">1st sternocostal</text>
<text class="jt-s" x="200" y="226">• Secondary = symphysis</text>
<text class="jt-s" x="210" y="240">fibrocartilage; IVD,</text>
<text class="jt-s" x="210" y="254">pubic symphysis</text>
<path class="jt-l" d="M540,108 L540,132"/>
<rect x="470" y="132" width="140" height="26" rx="8" fill="var(--fill1)" stroke="var(--line)"/>
<text class="jt-b" x="540" y="150" text-anchor="middle">SYNOVIAL</text>
<text class="jt-s" x="400" y="178">• Pivot: atlanto-axial (uniaxial)</text>
<text class="jt-s" x="400" y="194">• Hinge: elbow (uniaxial)</text>
<text class="jt-s" x="400" y="210">• Plane: acromioclavicular (gliding)</text>
<text class="jt-s" x="400" y="226">• Saddle: thumb CMC (biaxial)</text>
<text class="jt-s" x="400" y="242">• Condyloid: MCP (biaxial)</text>
<text class="jt-s" x="400" y="258">• Ball and socket: hip (multiaxial)</text>
<text class="jt-s" x="20" y="282">Mobility: none (sutures) → some (IVD) → free (glenohumeral)</text>
</svg>`

const lymphSvg = `
<svg viewBox="0 0 680 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lymphatic drainage territories of the right lymphatic duct and the thoracic duct">
<style>
.ly-t{fill:var(--ink);font-size:13px;font-weight:700}
.ly-s{fill:var(--muted);font-size:11px}
.ly-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.ly-body{stroke:var(--ink);stroke-width:1.5}
</style>
<text class="ly-t" x="340" y="18" text-anchor="middle">Lymph drainage territories (figure facing you)</text>
<circle class="ly-body" cx="170" cy="56" r="22" fill="var(--fill1)"/>
<path class="ly-body" d="M148,56 A22,22 0 0,1 170,34 L170,78 A22,22 0 0,1 148,56 Z" fill="var(--fill3)"/>
<rect class="ly-body" x="130" y="80" width="80" height="70" rx="10" fill="var(--fill1)"/>
<rect class="ly-body" x="130" y="80" width="40" height="70" rx="10" fill="var(--fill3)"/>
<rect class="ly-body" x="104" y="84" width="22" height="110" rx="8" fill="var(--fill3)"/>
<rect class="ly-body" x="214" y="84" width="22" height="110" rx="8" fill="var(--fill1)"/>
<rect class="ly-body" x="130" y="150" width="80" height="50" rx="6" fill="var(--fill1)"/>
<rect class="ly-body" x="134" y="200" width="32" height="80" rx="8" fill="var(--fill1)"/>
<rect class="ly-body" x="174" y="200" width="32" height="80" rx="8" fill="var(--fill1)"/>
<line x1="20" y1="150" x2="250" y2="150" stroke="var(--c6)" stroke-width="1.5" stroke-dasharray="5 4"/>
<text class="ly-s" x="252" y="154">diaphragm level</text>
<path d="M176,270 L176,96 Q180,84 196,86" fill="none" stroke="var(--c4)" stroke-width="3"/>
<circle cx="196" cy="86" r="5" fill="var(--c4)"/>
<rect x="340" y="48" width="320" height="92" rx="10" fill="var(--fill3)" stroke="var(--c3)" stroke-width="1.5"/>
<text class="ly-b" x="354" y="70" fill="var(--c3)">RIGHT LYMPHATIC DUCT (shaded)</text>
<text class="ly-s" x="354" y="90">Right side of head and neck, right upper limb,</text>
<text class="ly-s" x="354" y="106">right side of thorax</text>
<text class="ly-s" x="354" y="126">→ right venous angle (R IJV + R subclavian)</text>
<rect x="340" y="152" width="320" height="110" rx="10" fill="var(--fill2)" stroke="var(--c4)" stroke-width="1.5"/>
<text class="ly-b" x="354" y="174" fill="var(--c4)">THORACIC DUCT (everything else)</text>
<text class="ly-s" x="354" y="194">Both lower limbs, pelvis, abdomen, left thorax,</text>
<text class="ly-s" x="354" y="210">left upper limb, left head and neck</text>
<text class="ly-s" x="354" y="230">Begins at the cisterna chyli (~L1–L2), carries chyle</text>
<text class="ly-s" x="354" y="250">→ LEFT venous angle (L IJV + L subclavian)</text>
</svg>`

export default {
  summary: [
    '**Skin** = epidermis (protective, keratinized) + dermis (collagen/elastic network whose fiber direction forms **Langer\'s tension lines**). Beneath lies **subcutaneous tissue (superficial fascia)**, then **deep (investing) fascia**. Burn severity depends on **extent more than degree**; third-degree (full-thickness) burns cannot heal from within and need **grafting**.',
    '**Bone**: compact (dense, thickest at mid-shaft) around spongy bone and marrow. The **periosteum** has an outer fibrous and an inner **osteogenic** layer and is richly innervated, which is why **fractures hurt**; strip it off and the underlying compact bone dies.',
    '**Joints**: fibrous (suture, syndesmosis, gomphosis), cartilaginous (**synchondrosis** = hyaline; **symphysis** = fibrocartilage), and **synovial** (6 shapes: pivot, hinge, plane, saddle, condyloid, ball-and-socket). Joint capsules are rich in **GSA pain and proprioceptive fibers** whose cell bodies sit in the **DRG**.',
    '**Muscle**: a **motor unit** = one motor neuron + all the fibers it supplies. The **muscle spindle** drives the stretch reflex (contraction); the **Golgi tendon organ** drives the inverse stretch reflex (relaxation via an inhibitory interneuron).',
    '**Lymph** returns leaked fluid and protein to the veins: the **right lymphatic duct** drains the right head/neck, right upper limb and right thorax; the **thoracic duct** drains everything else into the **left venous angle**. Nerves carry 4 general modalities: **GSA, GSE, GVA, GVE**.',
  ],
  sections: [
    {
      id: 'integument',
      title: 'Integumentary system and fascia',
      nodes: [
        {
          type: 'p',
          text: 'The skin is the **largest organ**. Its functions follow from being the body\'s boundary: **protection**, **containing the viscera**, a **barrier** that keeps the internal environment stable, **heat regulation** (sweat glands, blood vessels, fat) and **exteroception** (sensing the outside world).',
        },
        { type: 'svg', title: 'Skin layers and burn depth', svg: burnSvg },
        {
          type: 'table',
          title: 'Layers from superficial to deep',
          head: ['Layer', 'Composition', 'Key points'],
          rows: [
            ['**Epidermis**', 'Keratinized stratified squamous epithelium', 'Tough protective layer; avascular; continually replaced from its basal layer'],
            ['**Dermis**', 'Dense collagen/elastic fiber network', 'Fiber orientation = **tension (Langer) lines**; deepest part holds **hair follicles, arrector pili, sebaceous glands**'],
            ['**Subcutaneous tissue (hypodermis)**', '**Superficial fascia**: fat in a collagen mesh', 'Between dermis and deep fascia; **skin ligaments** tie the dermis to deep fascia'],
            ['**Deep (investing) fascia**', 'Dense sheet ensheathing muscles', 'Specialized into **intermuscular septa, subserous fascia, retinacula** (hold tendons), **bursae** (friction points), **aponeuroses** (flat tendons of broad muscles)'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'The lecture introduces the skin as "made up of three layers" but then lists four, including the subcutaneous tissue and deep fascia. Strictly, **skin = epidermis + dermis**; the hypodermis and deep fascia lie beneath it.',
            'The lecture labels the dermis "regenerative." New skin cells come from the **stratum basale of the epidermis** (and stem cells in hair follicles and glands). The dermis supports regeneration with its blood supply and adnexa.',
          ],
        },
        {
          type: 'list',
          title: 'Clinical correlations',
          items: [
            '**Tension (Langer) lines**: incisions **parallel** to them gape less and heal with thinner scars; incisions across them gape and scar more.',
            '**Stretch marks (striae)**: dermal collagen tears under rapid stretch (e.g., abdominal enlargement in pregnancy).',
            '**Burns** may be thermal, electrical, radioactive or chemical; the **extent (body surface area) matters more than the degree**.',
          ],
        },
        {
          type: 'table',
          title: 'Burn classification',
          head: ['Degree', 'Depth', 'Healing'],
          rows: [
            ['**First**', 'Superficial epidermis (sunburn)', 'Heals without scarring'],
            ['**Second**', 'Through the epidermis into the dermis', 'Heals from surviving basal cells and adnexa; blisters, painful'],
            ['**Third**', 'Epidermis and dermis destroyed (full thickness)', 'Cannot heal from within → **skin graft**; painless (nerve endings destroyed)'],
            ['**Fourth**', 'Through skin into fat, muscle and bone', 'Surgical reconstruction or amputation'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**Rule of nines** (adult): head 9%, each upper limb 9%, anterior trunk 18%, posterior trunk 18%, each lower limb 18%, perineum 1%. It is used to estimate burned body surface area (partial- and full-thickness only) for **Parkland fluid resuscitation**.',
            'A painful, blistered burn = second degree; a **leathery, white, painless** burn = third degree.',
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'omm',
          items: [
            'Fascia is continuous from the superficial fascia to deep fascia to intermuscular septa: the anatomical basis for **myofascial release** and for treating **restricted fascial planes** remote from the symptom.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'skeletal',
      title: 'Skeletal system and joints',
      nodes: [
        {
          type: 'p',
          text: 'The skeleton has an **axial** part (skull, vertebral column, ribs, sternum) and an **appendicular** part (limb girdles and limbs). It is built from **bone** and **cartilage**. Bone is rigid yet slightly elastic; its jobs are **protection, support, levers for movement, calcium storage** and **hematopoiesis**.',
        },
        {
          type: 'table',
          title: 'Two kinds of bone tissue',
          head: ['Type', 'Structure', 'Where / role'],
          rows: [
            ['**Compact**', 'Dense, hard', 'Weight bearing; **thickest at the mid-shaft** of long bones'],
            ['**Spongy (trabecular, cancellous)**', 'Lattice of trabeculae', 'Supports the **marrow** in the medullary cavity, the site of blood cell formation'],
          ],
          caption: 'A bone\'s strength depends on its compact-to-spongy ratio.',
        },
        { type: 'slide', n: 10, caption: 'Blood supply, periosteum and innervation of a long bone.', identify: ['Periosteum', 'Nutrient artery and foramen', 'Periosteal arteries', 'Epiphyseal and metaphyseal arteries', 'Medullary cavity'] },
        {
          type: 'table',
          title: 'Supply of a long bone',
          head: ['Component', 'Details'],
          rows: [
            ['**Periosteum**', 'Outer **fibrous** layer (carries vessels) + inner **osteogenic** layer (makes new bone for **fracture healing**)'],
            ['**Nutrient artery**', 'Enters the shaft through the **nutrient foramen**, branches in the medullary cavity → marrow, spongy bone, **deeper compact bone**'],
            ['**Periosteal arteries**', 'Supply **most of the compact bone**: if the periosteum is stripped, the bone beneath dies'],
            ['**Epiphyseal and metaphyseal arteries**', 'Supply the bone ends; arise from the arteries that supply the joint'],
            ['**Veins and lymphatics**', 'Leave through the nutrient foramina and articular ends; lymphatics are abundant in the periosteum'],
            ['**Nerves**', 'Follow the vessels. **Periosteal (sensory) nerves** are very sensitive to tearing and tension → acute fracture pain. **Vasomotor nerves** control vessels inside the bone'],
          ],
        },
        { type: 'svg', title: 'Joint classification', svg: jointSvg },
        { type: 'slide', n: 14, caption: 'Synovial joint types with anatomical examples.', identify: ['Pivot: atlanto-axial', 'Plane: acromioclavicular', 'Hinge: elbow', 'Saddle: thumb CMC', 'Condyloid: MCP', 'Ball and socket: hip'] },
        {
          type: 'list',
          title: 'Synovial joints',
          items: [
            '**The most common type**: bones separated by an **articular cavity** (a potential space) holding **synovial fluid** made by the synovial membrane.',
            'Synovial fluid **nourishes the avascular articular cartilage** and **lubricates** the joint surfaces.',
            'Some contain a fibrocartilage divider, a **meniscus/disc** (knee, TMJ), that reduces friction and improves fit.',
            'Reinforced by **intrinsic ligaments** (thickenings of the capsule) and **extrinsic ligaments** (separate from it). Tendons crossing friction points have **bursae** or synovial sheaths.',
          ],
        },
        {
          type: 'list',
          title: 'Vessels and nerves of joints',
          items: [
            '**Periarticular arterial anastomoses** supply joints, which keeps flow going when a joint is bent and kinks one branch.',
            'Articular veins are **venae comitantes** in the capsule.',
            'The capsule and ligaments are rich in **GSA fibers** (pain and **proprioception**; cell bodies in the **dorsal root ganglion**). The **GSE fibers** to the muscles that move the joint travel with them.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          items: [
            '**Hilton\'s law**: the nerve that supplies a joint also supplies the muscles that move it and the skin over their insertions. That is why hip disease can be felt in the knee: the **obturator nerve** supplies both joints.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'muscle',
      title: 'Muscular system',
      nodes: [
        {
          type: 'table',
          title: 'Three muscle types',
          head: ['Type', 'Control', 'Action'],
          rows: [
            ['**Skeletal (striated)**', 'Voluntary', 'Moves bones at joints (and the eyes); short, quick contractions'],
            ['**Smooth**', 'Involuntary (ANS; enteric NS in the gut)', 'Sustained or periodic contraction of vessels and hollow organs'],
            ['**Cardiac**', 'Involuntary, rhythmic', 'Changes chamber volumes; papillary muscles act on the AV valves'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'The lecture calls cardiac muscle "a combination of striated and smooth muscle histology." Cardiac muscle is **striated** (with central nuclei, branching fibers and **intercalated discs**); it shares **involuntary control** with smooth muscle, not its histology.',
          ],
        },
        {
          type: 'table',
          title: 'How muscles are named',
          head: ['Basis', 'Examples'],
          rows: [
            ['Attachments', 'Sternocleidomastoid'],
            ['Shape', 'Deltoid (triangular)'],
            ['Position', 'Medial, lateral, anterior, posterior'],
            ['Length / size', 'Longus/brevis; maximus/minimus'],
            ['Number of heads', 'Biceps, triceps'],
            ['Architecture', '**Pennate** (uni-, bi-, multipennate: feather-like), **circular** (sphincters), **digastric** (two bellies with an intermediate tendon), **fusiform**, **flat parallel**'],
          ],
        },
        {
          type: 'list',
          title: 'Motor units and functional roles',
          items: [
            '**Motor unit** = one motor neuron + all the fibers it supplies; when the neuron fires, **all its fibers contract together**. Small units (eye muscles) give fine control; large units (gluteus maximus) give power.',
            '**Prime mover (agonist)**: main muscle producing a movement. **Synergist**: complements it. **Fixator**: steadies the proximal part during distal movement. **Antagonist**: opposes the prime mover and **relaxes as it contracts**. One muscle can play different roles in different movements.',
            'Connective tissue wraps every level: **epimysium** (whole muscle) → **perimysium** (fascicle) → **endomysium** (single fiber). All are continuous with the tendon.',
          ],
        },
        {
          type: 'table',
          title: 'Reflex regulation of muscle',
          head: ['', 'Stretch reflex', 'Inverse stretch reflex'],
          rows: [
            ['**Receptor**', '**Muscle spindle** (in the muscle belly, parallel to fibers)', '**Golgi tendon organ (GTO)** (at the musculotendinous junction, in series)'],
            ['**Senses**', 'Muscle **length** (stretch)', 'Muscle **tension**'],
            ['**Circuit**', 'Afferent → ventral horn **motor neuron** (monosynaptic)', 'Afferent → **inhibitory interneuron** → motor neuron'],
            ['**Result**', 'Reflex **contraction**', 'Reflex **relaxation**'],
          ],
          caption: 'Together they control movement and feed proprioception (sense of body position and motion, even blindfolded). The lecture\'s "Golgi tension organ" is usually called the Golgi tendon organ.',
        },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'The lecture says the proprioceptive fibers to the trapezius travel in the **dorsal** rami of C3 and C4. They come from the **ventral (anterior) rami of C3–C4** through the cervical plexus. CN XI provides the motor supply.',
          ],
        },
        {
          type: 'callout',
          variant: 'omm',
          items: [
            '**Muscle energy** uses these reflexes: after an isometric contraction, the agonist relaxes (**post-isometric relaxation**, attributed to the GTO), and contracting the antagonist relaxes the agonist (**reciprocal inhibition**).',
            '**Counterstrain** is thought to work by quieting an overactive **muscle spindle** (shortening the muscle resets the gamma/fusimotor drive).',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'circulatory',
      title: 'Circulatory and lymphatic systems',
      nodes: [
        {
          type: 'p',
          text: '**Circulatory system = cardiovascular system (heart + vessels) + lymphatics.** The heart is two pumps working at once but arranged **in series**: the **right side** is a **low-pressure** pump to the lungs (pulmonary circulation); the **left side** is a **high-pressure** pump to everything else (systemic). **Arteries carry blood away** from the heart and **veins carry it back**, whatever its oxygen content; exchange happens at the capillaries.',
        },
        {
          type: 'table',
          title: 'Vessel wall layers',
          head: ['Tunic', 'Tissue', 'Role'],
          rows: [
            ['**Intima**', 'Endothelium', 'Lining; exchange'],
            ['**Media**', 'Smooth muscle', '**Regulates diameter** → regulates blood pressure ("tonus")'],
            ['**Adventitia**', 'Connective tissue', 'Anchors the vessel into surrounding fascia'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'The lecture says internal and external elastic laminae are found **only in elastic (conducting) arteries**. In histology, these laminae are most distinct in **muscular (distributing) arteries**. Elastic arteries such as the aorta have **many concentric elastic lamellae** throughout the media, so a separate internal lamina is hard to see.',
          ],
        },
        { type: 'slide', n: 26, caption: 'Vessel types arranged into a perfusion network.', identify: ['Elastic (conducting) arteries', 'Muscular arteries and arterioles (regulation)', 'Capillary bed (exchange)', 'Venules and veins with valves (return and storage)'] },
        {
          type: 'table',
          title: 'Anastomoses vs end arteries',
          head: ['Term', 'Meaning', 'Examples / consequence'],
          rows: [
            ['**Anastomosis**', 'Anatomical communication between vessels', 'Arteries around joints'],
            ['**Collateral circulation**', 'Functional alternative pathway through anastomoses', 'Keeps tissue alive distal to an occlusion (if it develops slowly)'],
            ['**Terminal (end) arteries**', 'No effective anastomoses', 'Retina, brain, parts of the intestine: blockage → **infarct**'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**Central retinal artery occlusion** = an end-artery blockage: sudden painless monocular blindness with a **cherry-red spot**.',
            '**Functional end arteries** (anastomoses too small to rescue tissue after sudden blockage) include the **coronary, renal and splenic** arteries: wedge-shaped infarcts.',
            '**Watershed areas** (splenic flexure, between ACA and MCA territories) are at risk in **hypotension**, not focal occlusion.',
          ],
          beyondLecture: true,
        },
        { type: 'svg', title: 'Lymph drainage territories', svg: lymphSvg },
        {
          type: 'list',
          title: 'The lymphatic system',
          items: [
            'A third network alongside arteries and veins that constantly returns **surplus interstitial fluid, leaked plasma proteins and debris from infection** to the veins. This fluid, **lymph**, is clear, watery and plasma-like.',
            '**Lymphatic capillaries** start blind in the tissue spaces and form **plexuses** → **lymphatic vessels** (thin, vein-like, **many valves**) with **lymph nodes** along them → final **lymphatic trunks/ducts**.',
            '**Lymph nodes** filter lymph through a **reticular fiber mesh** packed with **B cells, T cells and macrophages**: afferent vessels in, efferent vessel out.',
            '**Lymphoid organs** that produce lymphocytes: **red bone marrow, spleen, thymus** (T cells) and **Peyer\'s patches** in the intestinal wall.',
            'Lymphatics also absorb and transport **dietary fat** from the small intestine (lacteals → chyle).',
          ],
        },
        { type: 'slide', n: 27, caption: 'The two lymphatic drainage territories.', identify: ['Right lymphatic duct territory', 'Thoracic duct', 'Jugular, subclavian and bronchomediastinal trunks'] },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'The lecture text says the right lymphatic duct drains the "right side of the body down to the umbilicus." The drawing on the same slide, and standard texts, limit it to the **right side of the head and neck, right upper limb and right thorax**. The right side of the abdomen drains to the **thoracic duct**.',
          ],
        },
        {
          type: 'callout',
          variant: 'omm',
          items: [
            'Lymph moves only by external forces (skeletal muscle pumping, arterial pulsation, **thoracic pressure changes from the diaphragm**), so osteopathic lymphatic technique first **opens the thoracic inlet** (where the ducts drain), then uses diaphragm redoming and pumps (thoracic, pedal).',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'nervous',
      title: 'Nervous system',
      nodes: [
        {
          type: 'p',
          text: 'The nervous system **regulates the body** by detecting and reacting to **internal stimuli (interoception**: viscera, smooth muscle) and **external stimuli (exteroception**: skin, skeletal muscle). It divides into the **CNS** (brain and spinal cord), the **PNS** (cranial and spinal nerves and ganglia: somatic and autonomic), and the **enteric nervous system** in the gut wall.',
        },
        {
          type: 'table',
          title: 'Neural tissue',
          head: ['Cell', 'Features'],
          rows: [
            ['**Neuron**', 'Cell body, **dendrites** and one **axon**; communicates through **synapses**, where neurotransmitters excite (+) or inhibit (−). Many neurons can **converge** on one; one can **diverge** to many; the **algebraic sum** decides whether the next neuron fires'],
            ['**Glia** (~5× more numerous)', 'Non-excitable support cells: structure, insulation, nourishment'],
            ['**Oligodendrocytes** (CNS) / **Schwann cells** (PNS)', 'Make **myelin**. Myelin = white matter and faster conduction. In the PNS, a myelinating Schwann cell wraps **one** axon; an unmyelinating Schwann cell holds **several** axons'],
          ],
        },
        {
          type: 'table',
          title: 'The four general modalities',
          head: ['Modality', 'What it does', 'Cell body / origin', 'Example'],
          rows: [
            ['**GSA** (general somatic afferent)', 'Sensation from skin, muscles, joints (exteroceptive + proprioceptive)', '**DRG** → dorsal horn', 'Touch on the skin'],
            ['**GSE** (general somatic efferent)', 'Motor to **skeletal muscle**', '**Ventral horn**', 'Contracting biceps'],
            ['**GVA** (general visceral afferent)', 'Sensation from viscera (stretch, ischemia; interoceptive)', '**DRG** → dorsal horn', 'Bladder fullness, angina'],
            ['**GVE** (general visceral efferent)', 'Autonomic motor to **smooth muscle, cardiac muscle, glands**', '**Lateral horn** (T1–L2 sympathetic)', 'Arrector pili, sweat glands, vessels'],
          ],
          caption: 'Like a telephone cable, most nerves are mixed and carry several modalities; each named nerve carries a fixed set.',
        },
        { type: 'slide', n: 35, caption: 'GSA, GSE, GVA and GVE pathways through a spinal nerve.', identify: ['DRG (sensory cell bodies)', 'Ventral horn (GSE)', 'Lateral horn (GVE)', 'Dorsal horn (afferents)', 'Arrector pili in the dermis'] },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'The slide\'s GVA example is "arrector pili – smooth muscle proprioception," which is not a standard example. The classic GVA examples are **visceral stretch and ischemic pain** (distended bowel, angina), which travel back with autonomic nerves and cause **referred pain**.',
          ],
        },
        {
          type: 'list',
          title: 'CNS anatomy',
          items: [
            'Brain: **cerebrum, thalamus, cerebellum, brainstem**, in the neurocranium; it continues as the spinal cord at the **foramen magnum**.',
            'Gray matter = cell bodies and synapses (cortex, nuclei, the cord\'s central H); white matter = myelinated **tracts**.',
            'The **spinal cord** has cervical, thoracic, lumbar and sacral regions and ends at the **conus medullaris (~L1–L2 in adults)**. Below that, the long lumbosacral roots run down the canal as the **cauda equina**.',
          ],
        },
        { type: 'slide', n: 37, caption: 'Spinal cord regions and cross-sections.', identify: ['Cervical and lumbar enlargements', 'Conus medullaris (~L1)', 'Cauda equina'] },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**Lumbar puncture** is done at **L3–L4 or L4–L5** (line between the iliac crests ≈ L4), below the conus, where a needle pushes cauda equina roots aside instead of piercing cord.',
            '**Cauda equina syndrome**: saddle anesthesia, bowel/bladder dysfunction, bilateral LMN leg signs: a surgical emergency.',
          ],
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Peripheral nervous system',
          head: ['Element', 'Details'],
          rows: [
            ['**Nerve coverings**', '**Endoneurium** (each fiber) → **perineurium** (fascicle) → **epineurium** (whole nerve)'],
            ['**Spinal nerves**', '**31 pairs**: 8 cervical, 12 thoracic, 5 lumbar, 5 sacral, 1 coccygeal; exit through intervertebral foramina; split into **dorsal and ventral primary rami**'],
            ['**Cranial nerves**', '12 pairs; all from the brain except XI (spinal root from the upper cord); all leave through skull foramina'],
            ['**Sensory ganglia**', 'Cell bodies only, **no synapses** (DRG, sensory cranial ganglia)'],
            ['**Autonomic ganglia**', 'Cell bodies **and synapses** (pre- to postganglionic)'],
            ['**Plexuses**', 'Input nerves mix and redistribute into **new output nerves**. Somatic: **brachial (C5–T1 ventral rami)** → musculocutaneous, median, ulnar, radial (also carries sympathetic fibers to vessels and skin). Visceral: **cardiac, pulmonary, esophageal, prevertebral**'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          items: [
            'There are 8 cervical nerves but only 7 cervical vertebrae: **C1–C7 exit above their vertebra**, **C8 exits below C7**, and every nerve from T1 down exits **below** its vertebra.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'The orientation of collagen bundles in the dermis that determines how a skin incision gapes is known as:',
      choices: [
        { text: 'Dermatomes', why: 'Spinal nerve skin territories.' },
        { text: 'Tension (Langer) lines', why: 'Correct.' },
        { text: 'Striae', why: 'Stretch marks (torn dermis).' },
        { text: 'Retinacula', why: 'Deep fascial bands holding tendons.' },
        { text: 'Skin ligaments', why: 'Tie dermis to deep fascia.' },
      ],
      answer: 1,
      explanation: '**Langer lines**: cutting parallel to them gives smaller scars.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'A burn that destroys the epidermis and entire dermis but does not reach fat or muscle is classified as:',
      choices: [
        { text: 'First degree', why: 'Epidermis only.' },
        { text: 'Second degree', why: 'Some dermis survives.' },
        { text: 'Third degree', why: 'Correct: full thickness; requires grafting.' },
        { text: 'Fourth degree', why: 'Extends into fat, muscle or bone.' },
        { text: 'Superficial partial thickness', why: 'Second degree.' },
      ],
      answer: 2,
      explanation: '**Third degree** = full thickness: no basal cells left, so it **cannot heal from within**.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which layer of the periosteum is required for fracture healing?',
      choices: [
        { text: 'Outer fibrous layer', why: 'Carries vessels; does not make bone.' },
        { text: 'Inner osteogenic layer', why: 'Correct.' },
        { text: 'Endomysium', why: 'Muscle.' },
        { text: 'Articular cartilage', why: 'Not periosteum.' },
        { text: 'Epineurium', why: 'Nerve.' },
      ],
      answer: 1,
      explanation: 'Periosteum: outer **fibrous** + inner **osteogenic** layer (new bone).',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'The intervertebral disc forms which type of joint?',
      choices: [
        { text: 'Synchondrosis', why: 'Hyaline (primary): growth plate.' },
        { text: 'Symphysis', why: 'Correct: secondary cartilaginous (fibrocartilage).' },
        { text: 'Syndesmosis', why: 'Fibrous (ligament/membrane).' },
        { text: 'Gomphosis', why: 'Tooth.' },
        { text: 'Plane synovial', why: 'The facet joints are synovial, not the disc.' },
      ],
      answer: 1,
      explanation: 'IVD and pubic symphysis = **symphyses** (fibrocartilage, slight movement).',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which joint is a saddle-type synovial joint?',
      choices: [
        { text: 'Atlanto-axial', why: 'Pivot.' },
        { text: 'Elbow (humeroulnar)', why: 'Hinge.' },
        { text: 'Carpometacarpal joint of the thumb', why: 'Correct.' },
        { text: 'Metacarpophalangeal', why: 'Condyloid.' },
        { text: 'Acromioclavicular', why: 'Plane.' },
      ],
      answer: 2,
      explanation: 'Thumb **CMC = saddle** (biaxial), allowing opposition.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Sensory fibers that carry pain and proprioception from a joint capsule have their cell bodies in the:',
      choices: [
        { text: 'Ventral horn', why: 'GSE motor neurons.' },
        { text: 'Lateral horn', why: 'GVE preganglionic neurons.' },
        { text: 'Dorsal root ganglion', why: 'Correct: GSA cell bodies.' },
        { text: 'Sympathetic chain ganglion', why: 'Postganglionic autonomic neurons.' },
        { text: 'Thalamus', why: 'Third-order neurons.' },
      ],
      answer: 2,
      explanation: 'Articular **GSA** fibers: cell bodies in the **DRG**.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'A motor unit is best defined as:',
      choices: [
        { text: 'One muscle fiber and all the neurons that supply it', why: 'Reversed.' },
        { text: 'One motor neuron and all the muscle fibers it supplies', why: 'Correct.' },
        { text: 'One fascicle with its perimysium', why: 'Structural, not functional.' },
        { text: 'A muscle and its antagonist', why: 'No.' },
        { text: 'A muscle spindle and its afferent', why: 'Receptor.' },
      ],
      answer: 1,
      explanation: 'When the neuron fires, **all its fibers contract together**.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which receptor senses muscle tension and, through an inhibitory interneuron, causes reflex relaxation?',
      choices: [
        { text: 'Muscle spindle', why: 'Senses length → contraction.' },
        { text: 'Golgi tendon organ', why: 'Correct: inverse stretch reflex.' },
        { text: 'Pacinian corpuscle', why: 'Vibration/pressure.' },
        { text: 'Free nerve ending', why: 'Pain/temperature.' },
        { text: 'Merkel disc', why: 'Light touch.' },
      ],
      answer: 1,
      explanation: '**GTO** → Ib afferent → inhibitory interneuron → **relaxation**.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which tunic of an artery regulates its diameter and therefore blood pressure?',
      choices: [
        { text: 'Tunica intima', why: 'Endothelium; exchange.' },
        { text: 'Tunica media', why: 'Correct: smooth muscle.' },
        { text: 'Tunica adventitia', why: 'Connective tissue anchoring.' },
        { text: 'Internal elastic lamina', why: 'Elastic, not contractile.' },
        { text: 'Vasa vasorum', why: 'Vessels of the wall.' },
      ],
      answer: 1,
      explanation: '**Media** = smooth muscle → tone ("tonus") → pressure.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Lymph from the left upper limb enters the venous system through which channel?',
      choices: [
        { text: 'Right lymphatic duct', why: 'Right head/neck, right UE, right thorax only.' },
        { text: 'Thoracic duct at the left venous angle', why: 'Correct.' },
        { text: 'Cisterna chyli directly into the IVC', why: 'Cisterna chyli feeds the thoracic duct.' },
        { text: 'Azygos vein', why: 'Not a lymph route.' },
        { text: 'Left renal vein', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Everything except the right upper quadrant drains to the **thoracic duct** → **left IJV/subclavian junction**.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which modality is carried by fibers leaving the lateral horn to the arrector pili muscles?',
      choices: [
        { text: 'GSA', why: 'Sensory from skin.' },
        { text: 'GSE', why: 'Skeletal muscle.' },
        { text: 'GVA', why: 'Visceral sensory.' },
        { text: 'GVE', why: 'Correct: sympathetic motor to smooth muscle.' },
        { text: 'SVA', why: 'Taste/smell.' },
      ],
      answer: 3,
      explanation: 'Lateral horn (T1–L2) → **GVE** sympathetic to arrector pili, sweat glands, vessels.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'In an adult, the spinal cord ends at about which vertebral level?',
      choices: [
        { text: 'T10', why: 'Too high.' },
        { text: 'L1–L2', why: 'Correct: conus medullaris.' },
        { text: 'L4', why: 'Lumbar puncture level.' },
        { text: 'S2', why: 'End of the dural sac.' },
        { text: 'Coccyx', why: 'Filum terminale attachment.' },
      ],
      answer: 1,
      explanation: '**Conus medullaris ~L1–L2**; below it is the **cauda equina**.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 34-year-old cook spills hot oil on his forearm. The area is red, blistered and extremely painful to light touch. Capillary refill in the burn is present. How deep is the injury, and how will it heal?',
      choices: [
        { text: 'First degree; heals without blisters', why: 'Blisters mean deeper.' },
        { text: 'Second degree; heals from surviving basal cells and dermal adnexa', why: 'Correct.' },
        { text: 'Third degree; needs grafting', why: 'Third degree is painless and leathery.' },
        { text: 'Fourth degree; needs amputation', why: 'Far too deep.' },
        { text: 'Third degree; heals from the deep fascia', why: 'Deep fascia does not regenerate skin.' },
      ],
      answer: 1,
      explanation: 'Painful + blisters = **second degree**: enough epidermal cells survive (basal layer, follicles) to regrow skin.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A surgeon planning an abdominal incision wants the thinnest possible scar. Which principle should guide the direction of the incision?',
      choices: [
        { text: 'Cut perpendicular to Langer lines so collagen holds the edges together', why: 'Cutting across them makes the wound gape.' },
        { text: 'Cut parallel to the tension (Langer) lines', why: 'Correct.' },
        { text: 'Follow the dermatome boundaries', why: 'Nerve territories, not collagen.' },
        { text: 'Cut along stretch marks', why: 'Not a principle.' },
        { text: 'Direction does not matter if sutured', why: 'It does.' },
      ],
      answer: 1,
      explanation: 'Incisions **parallel to tension lines** gape less and heal with **thinner scars**.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'During ORIF of a tibial shaft fracture, a resident strips the periosteum widely off the bone to see better. Weeks later the fragments have not united. Which explanation best fits?',
      choices: [
        { text: 'Loss of the nutrient artery supply to the marrow', why: 'The nutrient artery enters through its foramen; stripping mainly removes periosteal supply.' },
        { text: 'Loss of the periosteal blood supply to compact bone and of the osteogenic layer', why: 'Correct.' },
        { text: 'Damage to the epiphyseal arteries', why: 'Shaft fracture, not ends.' },
        { text: 'Loss of vasomotor nerves', why: 'Not the main issue.' },
        { text: 'Excess synovial fluid', why: 'Not a joint.' },
      ],
      answer: 1,
      explanation: 'Periosteal arteries feed most of the compact bone, and the **osteogenic layer** makes callus. Strip it and the bone dies or fails to unite.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 6-year-old has knee pain and a limp for 3 weeks. The knee exam is normal, but internal rotation of the right hip is painful and limited. Why might hip disease present as knee pain?',
      choices: [
        { text: 'The femoral artery supplies both joints', why: 'Pain is neural, not vascular.' },
        { text: 'The obturator nerve supplies both the hip and knee joints (Hilton\'s law)', why: 'Correct.' },
        { text: 'The sciatic nerve supplies the hip capsule only', why: 'Not the explanation.' },
        { text: 'Knee pain is always psychogenic in children', why: 'No.' },
        { text: 'Lymph from the hip drains to popliteal nodes', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Joints share nerves with the muscles that move them; the **obturator nerve** innervates hip and knee, so hip pathology (e.g., SCFE, Perthes) is felt at the knee.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A DO treats a hypertonic right upper trapezius. She has the patient shrug the shoulder against her equal counterforce for 3–5 seconds, then takes up the new slack. Which receptor\'s reflex is mainly credited with the relaxation after the contraction?',
      choices: [
        { text: 'Muscle spindle via the stretch reflex', why: 'That causes contraction.' },
        { text: 'Golgi tendon organ via an inhibitory interneuron', why: 'Correct: post-isometric relaxation.' },
        { text: 'Pacinian corpuscles in the skin', why: 'Vibration.' },
        { text: 'Nociceptors in the capsule', why: 'Pain.' },
        { text: 'Baroreceptors', why: 'Blood pressure.' },
      ],
      answer: 1,
      explanation: '**Muscle energy (post-isometric relaxation)** is classically explained by **GTO**-mediated autogenic inhibition (inverse stretch reflex).',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 68-year-old wakes with sudden painless loss of vision in the left eye. Fundoscopy shows a pale retina with a cherry-red spot at the fovea. Why is the damage so complete?',
      choices: [
        { text: 'The retina is supplied by a terminal (end) artery with no effective anastomoses', why: 'Correct.' },
        { text: 'The retina has rich collateral circulation that failed', why: 'It has none to speak of.' },
        { text: 'Venous drainage is blocked', why: 'That gives hemorrhages ("blood and thunder").' },
        { text: 'Lymphatic drainage is blocked', why: 'Not relevant.' },
        { text: 'Arteriolar smooth muscle spasm alone', why: 'The anatomy explains it.' },
      ],
      answer: 0,
      explanation: '**Central retinal artery occlusion**: an **end artery**, so occlusion causes infarction. The fovea\'s choroidal supply gives the cherry-red spot.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'After a motor-vehicle crash, a 40-year-old has milky fluid in the left pleural space with high triglycerides. Injury to which structure is most likely, and where does it normally empty?',
      choices: [
        { text: 'Right lymphatic duct; right venous angle', why: 'Usually right-sided; does not carry intestinal chyle.' },
        { text: 'Thoracic duct; left venous angle', why: 'Correct: chylothorax.' },
        { text: 'Azygos vein; SVC', why: 'Would cause hemothorax.' },
        { text: 'Cisterna chyli; IVC', why: 'Abdominal; empties into the thoracic duct.' },
        { text: 'Bronchomediastinal trunk; trachea', why: 'No.' },
      ],
      answer: 1,
      explanation: 'The **thoracic duct** carries **chyle** (dietary fat) and empties at the **left IJV–subclavian junction**; tears cause **chylothorax**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A 52-year-old has severe low back pain, numbness around the anus and inner thighs, and new urinary retention after lifting. Which structure is compressed, and why is the spinal cord itself usually spared at this level?',
      choices: [
        { text: 'Conus medullaris; the cord ends at L4', why: 'The cord ends at ~L1–L2.' },
        { text: 'Cauda equina; the cord ends at ~L1–L2 and only nerve roots fill the lower canal', why: 'Correct.' },
        { text: 'Lumbar sympathetic chain; it is outside the canal', why: 'Not this picture.' },
        { text: 'Femoral nerve; it exits at L5', why: 'No.' },
        { text: 'Dorsal root ganglia only', why: 'Not the syndrome.' },
      ],
      answer: 1,
      explanation: 'Below the conus the canal holds the **cauda equina**. A large central disc herniation compresses it: saddle anesthesia, retention, LMN signs. Emergency decompression.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c9',
      stem:
        'A 60-year-old has crushing substernal pressure radiating to the left arm. Which modality carries the pain from the ischemic myocardium, and where are the cell bodies?',
      choices: [
        { text: 'GSA; dorsal root ganglia', why: 'Somatic; the heart is a viscus.' },
        { text: 'GVA; dorsal root ganglia (T1–T4/5) traveling with sympathetic fibers', why: 'Correct.' },
        { text: 'GVE; lateral horn', why: 'Efferent.' },
        { text: 'GSE; ventral horn', why: 'Motor.' },
        { text: 'GVA; nodose ganglion of the vagus only', why: 'Vagal afferents carry reflex information, not pain.' },
      ],
      answer: 1,
      explanation: 'Cardiac pain = **GVA** with cell bodies in the **upper thoracic DRG**; those segments also receive arm and chest-wall GSA, so the pain is **referred** there. In OMM terms this is the **T1–T5 viscerosomatic level** for the heart.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
