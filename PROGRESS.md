# PROGRESS — COMLEX L1 Study App

Read this first at the start of every session.

## Where we are

- **Last completed lecture:** `pop-health/injury-and-violence-prevention` — POP HEALTH › Week 3, Module 4, Injury and Violence Prevention, Dr Hall.pptx (batch 73 also did Osteopathic Medicine from a Population Health Perspective and Policy/Advocacy). 211 blocks done; ANATOMY, FMM1, FMM2, FMM3, OPP, POP HEALTH complete; FMM4 23 of 24.
- **Next in queue:** `fmm4/alcohol-metabolism` is the only block left (Alcohol metabolism.pptx, FMM4 Biochemistry zip). **Writing it has now been stopped by a safety classifier three times** (Batch 63, and twice on 2026-12-11; the third stop came before any file was written, even with the split-into-pieces plan). Do not retry it unless the user explicitly asks; the user was told the high-yield points to cover from First Aid/B&B instead. All other 211 blocks are complete; ask the user before the final merge of `dev` to `main`.
- **Merges to `main`:** 49 blocks (2026-12-08), 101 (2026-12-09), 149 (2026-12-10) and **211 blocks + the full-audit fixes (2026-12-11, user approved merging without Alcohol Metabolism)**. `main` = `dev` as of that merge.
- **Merging:** push to `dev` only (branch deploys are free); merge `dev` → `main` only when the user asks (15 Netlify credits per production deploy, 300/month). Record merges in the line above, in the merge commit itself, so the note doesn't cost a second deploy.
- **Queue plan:** finish the Upper Limb group, interleaving OPP Foundations lectures, then move through the remaining courses. Reorder whenever the user asks.

## Session checklist

1. Clone the repo, `git checkout dev`, `npm install`.
2. Read this file. Tell the user where we left off.
3. Stage the next 2–3 lectures from `C:\Users\jackp\Med School Powerpoints` (FMM lectures live inside the Canvas `.zip` files; see `tools/lectures.txt` for the exact zip and inner filename).
4. Extract: `python3 -I tools/extract_pptx.py <file.pptx> out.md` (text + speaker notes + picture count per slide).
   PDFs: `pdftotext -layout`. Render slides: `soffice --headless --convert-to pdf`, then `pdftoppm` to look at them.
5. Write `src/data/blocks/<course>/<slug>.js` (copy the structure of an existing block) and add an entry to `BLOCKS` in `src/data/manifest.js`. The id must match `src/data/inventory.js`.
6. Render chosen slide images: `python3 -I tools/render_slides.py <lecture.pdf> public/slides/<course>/<slug> <slide numbers…>`
7. `python3 -I tools/inventory.py` (regenerates `src/data/inventory.js` and the table below).
8. `npm run build` must pass, and so must the data check: `node tools/dump_blocks.mjs /tmp/bank.json && python3 -I tools/validate.py /tmp/bank.json` (exit 0 = no errors; `--all` lists info notes). Open the block in the preview and check it.
9. Commit and push to `dev`. Merge to `main` only when the user asks (Netlify free plan: 15 credits per production deploy, 300/month).

## Conventions

- **Block file shape:** `summary[]`, `sections[{id,title,beyondLecture?,nodes[]}]`, `foundation[]`, `clinical[]`.
- **Node types:** `p`, `heading`, `list` (items can be strings or `{text, beyondLecture, sub}`), `table` (`head`, `rows`, `caption`), `callout` (`variant`: boards | mechanism | omm | warn | mnemonic | note), `svg` (inline SVG string; use CSS vars `--ink --muted --paper --line --c1…--c6 --fill1…--fill5` so dark mode works, and prefix CSS class names per diagram), `slide` (`n`, `caption`, `identify[]`).
- **Text formatting:** `**bold**`, `*italic*` only.
- **Questions:** `{id, stem, choices:[{text, why}] ×5, answer (0-based index), explanation, omm, beyondLecture?}`. Question ids are `f1…` (foundation) and `c1…` (clinical). Never renumber an existing question: its id is the key for the user's saved progress and spaced-repetition schedule.
- **Beyond lecture:** anything not on the slides gets `beyondLecture: true` (node, list item, section or question).
- **Mechanism before facts:** lead sections with a `mechanism` callout explaining the why.
- **Lecture discrepancies:** flag with a `warn` callout quoting what the lecture says vs. standard references.
- **Slide images:** only slides with photos, radiographs, histology or complex figures; `public/slides/<course>/<slug>/slide-NN.webp`. Source `.pptx`/`.zip`/`.pdf` files are never committed (`.gitignore` blocks them).
- **Timed mode:** 90 s per question (COMLEX Level 1: 320 questions, 8 × 40-question sections, 1 hour each).
- **Reported issues:** the user pastes them from Analytics → "Copy issues for Claude". Add the block id to `tools/needs_review.txt` until fixed.

## App changes log

- 2026-12-08 — Initial build: Vite + React + Tailwind PWA (offline via vite-plugin-pwa), Library (by course / by system, pending lectures shown greyed), block study guide with accordions, slide images with zoom, inline SVG diagrams, Quiz Hub (block foundation/clinical quizzes, practice exam builder with course/system/lecture filters and pool filters, tutor/timed modes, strike-through, sentence highlighting, flags, review grid), SM-2-style spaced repetition with Due-today queue, Analytics (streak, accuracy, 7-day review forecast, mastery by course/system, missed queue, reported issues, export/import backup), dark mode, Netlify config.
- 2026-12-08 — Lectures 1–2: Brachial Plexus, Somatic Dysfunction.
- 2026-12-08 — Batch 2: Axilla, Arm & Cubital Fossa. User confirmed Netlify `dev` branch previews are on (previews are private; sign in to Netlify on the phone to view).
- 2026-12-08 — Batch 3: Anterior Forearm, Palm.
- 2026-12-08 — Batch 4: Posterior Forearm & Dorsal Hand, Upper Limb Joints.
- 2026-12-08 — Batch 5: Peripheral Neuropathy in the UE, Upper Limb Intro.
- 2026-12-08 — Batch 6: Muscles of the Shoulder, Pectoral Region & Breast, Joints of the Shoulder Region (finishes Upper Limb). Lecture discrepancies flagged: greater tubercle hits the "supraglenoid tubercle" at 90° (texts: acromion/arch); scapular rotation "around the coracoacromial ligament" (texts: AC joint/coracoclavicular ligament).
- 2026-12-08 — Batch 7: OPP Philosophy of Osteopathic Medicine, Physiology of OMT, Palpation of Landmarks. Flags: lecture pairs spindle→MET and GTO→counterstrain (board sources: MET↔GTO/reciprocal inhibition, counterstrain↔spindle); TART "at least one" vs two; umbilicus/iliac crest levels.
- 2026-12-08 — Batch 8: OPP Postural Exam (+scoliosis), Spinal Biomechanics T/L (Fryette, nomenclature, rule of 3s), OPP/OMT/OMM terminology glossary (PDF, no slides).
- 2026-12-08 — Batch 9: OPP Principles of MFR, Soft Tissue T/L, MFR T/L (incl. thoracic inlet + Sibson's fascia). Flags: lecture calls Sibson's fascia "deep cervical fascia" (texts: suprapleural thickening of endothoracic fascia); lecture chart draws BLT/LAS across direct/indirect (many sources: indirect).
- 2026-12-08 — Batch 10: OPP MFR Lumbosacral (+ SI decompression, respiratory sacral motion), Cervical MFR & ST (barriers, position of danger, VA test, 5 ST techniques), UE MFR & ST (scapular/shoulder MFR, forearm/IOM, carpal tunnel, epicondylitis, levator). Flag: lecture lumps Guyon's canal into cubital tunnel.
- 2026-12-08 — Batch 11: OPP MET History/Principles + Thoracic (types, forces, PIR vs RI, steps, errors, T1–12 examples), MET Lumbar (LBP workup, spondylolysis/listhesis, segmental dx, sphinx, seated + lateral recumbent), Cervical MET (OA/AA/C2–7 mechanics, testing, AA/C3/OA treatments, safety). Flag: lecture attributes PIR to a refractory period; boards = GTO.
- 2026-12-08 — Batch 12: OPP Rib Diagnosis & MET (pump/bucket/caliper, naming, BITE, active vs passive testing, landmarks, exhalation MET by muscle, inhalation respiratory assist), MET Upper Extremity + Spencer (radial head, wrist, SC/AC in scaption, neuro screen, EF CARP), MET Lower Extremity (contraindications/forces, hip incl. prone rotation, hamstrings/quads, tibia, talus, fibular head, navicular/cuboid, sprain chain to sacrum). Flags: LE slide labels the hip ER-SD barrier "external" (should be internal); rib muscle ranges (serratus 6–8 vs 6–10 technique); UE practice case has no answer key.
- 2026-12-08 — Batch 13: OPP Articulatory C/T/L (principles, absolute vs relative CI, VA test, ROM monitoring, levers/translation/fulcrum placement, seated/recumbent/prone/cervical techniques), Lymphatics (physiology, ducts/territories, flow mechanisms, inlet-first sequence, CI, releases, pumps with rates), AGR Sequencing (Stiles, tensegrity, Principle III, screen band patterns, vertebra vs rib, flexion tests, HIPLSIT). Flag: lecture puts the left lower lobe in the right lymphatic duct territory.
- 2026-12-08 — Batch 14: OPP 22 Things (history timeline, tenets verbatim, OMT complaints/values, five models) — OPP course complete (23/23); ANATOMY Lower Limb 01 Organization (limb rotation, dermatomes, saphenous veins, perforators/varicose/DVT, inguinal nodes, fascia lata/IT tract/saphenous opening, compartments) and 02 Anterior Thigh (cutaneous nn./meralgia, femoral triangle/sheath/canal/ring, femoral hernia + corona mortis, muscles, psoas abscess, patellar stability/fracture, Osgood-Schlatter, femoral a./profunda/nerve block).
- 2026-12-08 — Batch 15: ANATOMY LL 03 Medial Compartment (adductors, composite adductor magnus, obturator n./a., hip→knee referred pain, adductor canal + block, neurectomy/tenotomy), 04 Gluteal Region (cluneal nn., glutei, short rotators, piriformis key, Trendelenburg/lurching/gluteus maximus gait, IM injection zone, trochanteric vs cruciate anastomosis, sciatic n./block, piriformis syndrome), 05 Posterior Thigh/Popliteal Fossa (true hamstring criteria, pes anserinus/bursitis, avulsion, fossa boundaries/layers, popliteal a. aneurysm, tibial vs common fibular, popliteal nodes).
- 2026-12-08 — Batch 16: ANATOMY LL 06 Posterior Leg (cutaneous nn., shin splints, triceps surae + soleus pump, Achilles tendinitis/rupture/tennis leg, deep calf, posterior tibial a., tarsal tunnel), 07 Sole of Foot (cutaneous, plantar fasciitis/spur, 4 layers + LAFF, plantar arch, Morton neuroma vs syndrome, arches, flexible vs rigid pes planus), 08 Anterior & Lateral Leg/Dorsum (extensor/fibular retinacula orders, dorsalis pedis, fibular n. lesions/steppage vs slap gait, 5th MT avulsion vs Jones, anterior compartment syndrome, necrotizing fasciitis). Flag: superior retinaculum order (EHL lateral) differs from the ankle mnemonic (EHL second) by level.
- 2026-12-08 — Batch 17: ANATOMY LL 09 Hip Joint (neck-shaft angle/coxa vara-valga, anteversion, SCFE, capsule + iliofemoral/pubofemoral/ischiofemoral, femoral head blood supply child vs adult, neck vs intertrochanteric fx, posterior dislocation, DDH), 10 Knee Joint (Q-angle, varum/valgum, collaterals/cruciates, menisci, locking/unlocking, unhappy triad, bursae, Baker cyst, chondromalacia), 11 Ankle & Foot Joints (mortise, deltoid vs lateral ligs, inversion/eversion sprains, syndesmosis, bi-/trimalleolar fx, subtalar/TCN/midtarsal joints, plantar ligs, navicular & 5th MT avulsions, hallux valgus, hammer vs claw toe, clubfoot). Flag: lecture pairs medial-rotation pain with the medial meniscus, opposite to the McMurray convention (warn callout in the knee block).
- 2026-12-08 — Batch 18: ANATOMY Back: Vertebral Column (regional/atypical vertebrae, sacrum, joints, disc, ligaments, innervation incl. facet dorsal rami, vessels, curvatures, spina bifida, laminectomy), Suboccipital Region (C0–C3 joints, C1/C2, 4 muscles, triangle, occipital nerves), Back Region Correlations (LBP categories/red flags/differential, sprain vs strain, spondylo- terms, L5 root, LP case, C1 fracture case with craniovertebral ligaments, imaging/T1 vs T2). Lecturer: A. Imam, MD, PhD. Flag: lecture lists CN XI in PICA/lateral medullary deficits; standard list is V, VIII, IX, X (warn callout).
- 2026-12-08 — Merged `dev` → `main` (49 blocks, 1,028 questions); one production deploy.
- 2026-12-08 — Batch 19: ANATOMY Trunk: Thoracic Wall (Abouzaid: sternum/sternal angle, ribs + joints, cervical rib/TOS, intercostal layers + V-A-N + needle sites, INB, posterior/anterior intercostal and internal thoracic aa., azygos system, SVC/IVC collaterals, lymph, shingles), Abdomen Introduction (Imam: quadrants/regions, Camper/Scarpa, 5 muscles, rectus sheath/arcuate line, umbilical folds/fossae, T7–L1, epigastric aa., thoracoepigastric v./caput medusae, lymph, incisions), Inguinal Canal (Imam: rings, walls, contents, processus vaginalis, cord + fasciae, cremasteric reflex, female canal, 6 defenses, direct vs indirect, exam, repair terms). Flags: lecture says both obliques rotate trunk to the same side (texts: EO opposite side); one slide puts superficial ring medial to the pubic tubercle (standard + palpation slide: superolateral). Added systems Gastrointestinal/Reproductive to trunk blocks.
- 2026-12-08 — Batch 20: ANATOMY Trunk (Imam): Posterior Abdominal Wall & Diaphragm (bones, psoas/QL/iliacus, psoas abscess, diaphragm origins/arcuate ligs/openings T8-T10-T12/minor S-S-S/domes/blood, traumatic hernia, aorta branches, AAA, IVC + 3 collateral routes, lymph, sympathetic trunk, lumbar plexus vs psoas), Bony Pelvis (hip bone parts, true/false pelvis, inlet/outlet, male vs female, SI/pubic joints + ligaments, sciatic foramina, walls, levator ani parts, pelvic peritoneum pouches, endopelvic fascia, cervical ligaments, male pelvic fascia), Perineum 1 (triangles, ischioanal fossa/pudendal canal, anal canal + pectinate vs Hilton line table, sphincters, hemorrhoids/portocaval, UG diaphragm, perineal body, deep/superficial pouches, urethra, Colles fascia, Bartholin, episiotomy, pudendal nerve + block, arteries). No lecture errors flagged this batch.
- 2026-12-08 — Batch 21: Perineum 2 (Imam: scrotal layers/tunica vaginalis vs albuginea, testis internal, epididymis, ductus course, cord, testicular arteries/pampiniform/left varicocele, lymph, T10 innervation, hydrocele/varicocele/epididymitis, urethra parts, Buck fascia, penis, extravasation diagram, ED); Neck Fascia & Posterior Triangle (Abouzaid: platysma, investing/pretracheal/prevertebral/alar, carotid sheath, retropharyngeal/danger/prevertebral spaces + infections, SCM + torticollis, posterior triangle contents, CN XI, Erb point, cervical plexus, phrenic, block); Anterior Triangle (Abouzaid: 4 subtriangles, hyoid, supra/infrahyoids + nerves, thyroid arteries/veins/RLN, goiter, thyroidectomy complications, parathyroids, trachea/esophagus, tracheostomy). Flags: ductus turns medially at the ischial spine (slide says tuberosity); "cervical dystocia" should be dystonia.
- 2026-12-08 — Batch 22: Great Vs & Prevertebral Ms (Abouzaid: CCA/sinus/body, ECA branches diagram, ICA, IJV, CVC routes, prevertebral + scalenes, cervical sympathetic ganglia, Horner, subclavian parts diagram, steal, phrenic, vagus); Scalp/Face/Parotid (Imam: SCALP layers diagram, subgaleal vs cephalohematoma, scalp nerves/arteries, facial expression muscles, CN VII branches diagram, Bell palsy, V1–V3, trigeminal neuralgia, facial vessels/danger triangle, lymph, parotid relations/contents/innervation, Frey); Temporal/Infratemporal/PPF (Imam: temporal fossa/pterion, mastication muscles, TMJ, ITF, maxillary artery diagram, pterygoid plexus, V3 diagram, otic ganglion, blocks, PPF openings, V2, PPG). Flags: IJV joins subclavian VEIN (slide says artery); frontalis raises eyebrows; Bell sign = upward eye roll; TN attacks are seconds–2 min (slide >15 min); auriculotemporal is posterior division; chorda tympani crosses the middle ear (slide says internal ear).
- 2026-12-08 — Batch 23: Skull/Cervical Vertebrae/CN overview (Imam: neuro- vs viscerocranium, suture/synchondrosis/TMJ, fontanelles diagram, normas, pterion/EDH, blowout teardrop sign, norma basalis foramina, cranial fossae exit diagram, C1/C2/C7, OA vs AA, CN groups/functions); General Introduction to Anatomy (Imam: subdisciplines, regional vs systemic, anatomical position, planes diagram, axial CT viewing diagram, directional and movement terms); Overview of System-Based Anatomy (Imam: skin/fascia + burn depth diagram, bone supply/periosteum, joint classification diagram, synovial types, muscle naming/motor unit/spindle vs GTO, vessel walls/end arteries, lymph territories diagram, GSA/GSE/GVA/GVE, cord/cauda equina, PNS). Flags: calvarial sutures do not fuse in infancy (metopic does); posterior fontanelle closes ~1–3 mo (slide 8–9 mo); maxilla omitted from pneumatic bones; diploë = spongy layer; transverse sinus at superior (not inferior) nuchal line; TMJ surfaces are fibrocartilage; ossicles also have synovial joints; SO action vs test position; V carries IX's parotid fibers; dermis not the regenerative layer; cardiac muscle is striated; trapezius proprioception via ventral rami C3–C4; elastic laminae most distinct in muscular arteries; right lymphatic duct does not reach the umbilicus; odd GVA example. Also fixed tools/extract_pptx.py crash on slides whose notes slide has no text frame.
- 2026-12-09 — Fix: home-screen app showed "Image not found" for every slide while Safari worked. Service worker now caches only real image responses (cache renamed `slide-images-v2`), deletes the old `slide-images` cache on activate (`public/sw-cleanup.js`), never serves the app page for /slides/ requests, and Netlify returns a real 404 for missing slides. Slide figure shows a Retry button instead of "Image not found". Needs a main deploy to reach a home-screen app installed from the production URL.
- 2026-12-09 — Batch 24: Introduction to Medical Imaging (Imam: transmission/reflection/emission diagram, projection vs tomographic, x-ray production, density ladder + HU diagram, barium/iodine contrast studies, fluoroscopy, CT/MPR, US frequency trade-off, T1 vs T2, modality-choice tables); Introduction to Human Development (Ishteiwy: periods timeline with gestational-age offset, mitosis vs meiosis, nondisjunction, trisomy 21, cri-du-chat, PWS/Angelman imprinting diagram, PGC migration, teratoma, spermatogenesis vs oogenesis arrests diagram, spermiogenesis, LH/FSH); Week 1 (Ishteiwy: 28-day hormone/ovary/endometrium diagram, follicle stages, ovulation, corpus luteum/hCG, capacitation and 3 phases of fertilization, polyspermy block, cleavage/morula/blastocyst journey diagram, uterine phases, implantation, ectopic sites, contraception, infertility, IVF/ICSI and risks). Flags: radiography has a 5th density (metal/contrast); T2 fat is not reliably darkest (slide's own T2 shows bright fat); MSK ultrasound is widely used; 'weeks 3–8 gestation' is fertilization age, gestational (LMP) age is ~2 weeks more; crossing over happens in prophase I (pachytene); functional endometrium = compact + spongy layers.
- 2026-12-09 — Batch 25: Weeks 2–3 (Ishteiwy: week-of-twos diagram, day-by-day table, decidual reaction, complete vs partial mole, gastrulation/primitive streak/FGF8, teratoma, caudal dysgenesis, notochord/neurenteric canal, allantois/urachal anomalies, villus maturation diagram); Weeks 3–8 (neurulation and neuropore days, BMP gradient, neural crest derivatives, NTD types + spina bifida diagram, folate mechanism, mesoderm cross-section diagram, somite differentiation, folding, oropharyngeal/cloacal membranes, endoderm derivatives, yolk sac, HOX/retinoic acid, month-2 landmarks); 3rd Month to Birth (fetal milestones table, erythropoiesis timeline diagram, LBW/IUGR, decidua, placental layers/structure, circulation, what crosses, hormones, accreta/previa, cord insertions, amniotic fluid disorders, MZ twin timing diagram, stages of labor). Flags: adrenal cortex listed as endoderm on the germ-layer slide; primary villus 'cytotrophoblast only' key; limb buds week 5 (texts: end of week 4); ossification answer key says pelvis (slide says long bones/skull); decidua capsularis is at the abembryonic pole; DZ twins 90% vs ~2/3 elsewhere.
- 2026-12-09 — Batch 26: Birth Defects & Prenatal Diagnosis (Ishteiwy: critical-periods diagram, malformation/disruption/deformation, syndrome vs association, 5 teratology principles, Table 9.1 infectious and chemical teratogens, physical/hormonal agents, FAS criteria, paternal factors, AFP, CVS/amnio/PUBS timing diagram, fetal therapy); Musculoskeletal System & Limbs (Abouzaid: ossification types, joints, resegmentation diagram, vertebral ossification, hemivertebra, ribs/sternum, epimere vs hypomere, myogenesis, Poland, limb signaling diagram AER/ZPA, rotation, limb defects, clubfoot); Development of the Cranium (Ishteiwy: four-part skull grid diagram, calvaria/fontanelle timeline, chondrocranium components, viscerocranium, acrania, craniosynostosis shapes diagram). Skipped slides with patient photos (Zika infant). Flags: FAS 'low birth weight' key vs growth criterion; 'satellite cells' for myoblasts; amniotic bands called deformation (vs disruption); 'dermotome'; chondrocranium forms 'frontal bones'; arch 3 forms thyroid cornu; metopic ~8 yr vs imaging ~first year.
- 2026-12-09 — Batch 27 (2 lectures, finishes Anatomy): Development of Face, Palate & Nasal Cavities (Abouzaid: prominence map diagram, intermaxillary segment, nasolacrimal duct, primary vs secondary palate, palate/cleft diagram, cleft and facial-cleft tables, nasal cavity/choanae, sinuses); Pharyngeal Arches, Tongue & Thyroid (Ishteiwy: apparatus components, arch derivative table with nerves/arteries, pouch diagram, clefts/membranes, branchial anomalies, Treacher Collins/Pierre Robin/DiGeorge, tongue swellings diagram and innervation table, thyroid descent and anomalies, salivary glands). Skipped patient photos (cleft lips, syndromes). Flag: ethmoid/cribriform credited to medial nasal prominences (bone is chondrocranium).
- 2026-12-09 — Batch 28 (first FMM1 Biochem): Enzyme Kinetics & Regulation (Michaelis-Menten, Lineweaver-Burk inhibition diagram, allostery, covalent/proteolytic control, compartments, pathway-control diagram); Hexose Metabolism (Parker: GLUTs, HK vs GK, glycolysis control-point diagram, PFK-2/F2,6BP, PK and PKM2, fructose/galactose/polyol diagram and disease table); PPP & Gluconeogenesis (Parker: PPP and glutathione diagram, G6PD deficiency, transketolase/B1, gluconeogenesis bypass diagram, Cori/alanine cycles, substrates). SVG markers switched to markerUnits=userSpaceOnUse. Flags: AAT taught as competitive (it is a serpin suicide inhibitor); compartment slide says glucose-5-phosphatase in Golgi (G6Pase, ER); urate oxidase listed though humans lack it; PKM2 slide says 'protein kinase' (means pyruvate kinase).
- 2026-12-09 — Batch 29: Glycogen Metabolism (Parker: structure, phosphorolysis and the 3-ATP point, debranching, glycogenin/synthase/branching, cycle diagram, phosphorylation-switch diagram, allosteric table, liver vs muscle); Feed-Fast Cycle (Parker: state table, glucose sources over time, β-cell insulin secretion, insulin/glucagon actions, F2,6BP switch diagram, starvation fuel table, hepatocyte and muscle state tables, exercise/epinephrine receptors); Clinical Correlations Glucose Disorders & GSD (Parker: MODY2, PK deficiency, fructose and galactose disorder tables, GSD map diagram, von Gierke consequences diagram, GSD 0–VII table, Pompe forms, Cori, Andersen, McArdle). Skipped patient photos (cataract eye, von Gierke infant). Block ids follow the inventory slugs (`fmm1/feed-fast-cycle`, `fmm1/clinical-correlations-glucose-metabolism-disorders-glycogen`). Flags: speaker notes say insulin induces 'hexokinase' (glucokinase); feed-fast practice Q3 (FBPase) ambiguous, option A also true, and liver viscerosomatic given as T5–T9 (usually T6–T9 R); 'aldolase reductase' (aldose reductase); HFI 'tested in newborn screen' (it isn't); McArdle 'CK in urine' (CK is serum); PK vignette's maternal uncle implies X-linked (PK is AR); Cori 'majority asymptomatic' overstated.
- 2026-12-09 — Batch 30: Fibrous Proteins (Bateman: keratin classes and IF assembly, disulfides/arsenic, EBS, collagen structure and Gly-X-Y, hydroxylation/vitamin C, lysyl oxidase/Cu, types table, synthesis diagram with diseases, OI classes and dominant negative, EDS classic vs vascular, elastin hydrophobic recoil, AAT deficiency); Fatty Acid Oxidation preparatory (Parker: classification, adipose lipases, glycerol, carnitine shuttle + β-oxidation diagram, MCFA/VLCFA routes, regulation by malonyl-CoA, propionyl-CoA → succinyl-CoA, α/ω-oxidation, ketone synthesis/use diagram); TCA & Ox Phos (Parker: PDH complex and coenzymes, regulation, arsenic, PDH deficiency and diet, TCA cycle diagram and steps, anaplerosis, ETC diagram with inhibitors, cyanide antidotes, lactic acidemia, Leigh). Skipped patient photos (EBS, blue sclera, EDS skin/faces). Flags: fibrous supplemental table says 'tropocollagen' forms in ER (procollagen); FA ox slide says <C14 'use MCT transporter' (MCFAs cross without carnitine); glycerol metabolism 'liver only' (kidney too); TCA slide calls α-KGDH the key regulatory enzyme (boards: isocitrate DH rate-limiting); arsenate 'inhibits G3PDH' (uncouples GAPDH step); cyanide 'binds Cu(I)' (boards: Fe³⁺ of heme a₃ at the a₃–CuB site).
- 2026-12-09 — Fixes: (1) Batch 28 blocks (enzyme kinetics, hexose, PPP/gluconeogenesis): ~230 one-word distractor explanations rewritten with real reasons (ids unchanged; script `fixwhy.py` pattern: replace the nth `why:` after `id: 'xx',`). (2) **Answer-choice shuffle:** source files put ~75% of correct answers at B (anatomy 846/1081). `src/lib/startQuiz.js` now shuffles each question's choices per session and remaps `answer` (`shuffleChoices`); progress is keyed on qid and stores right/wrong only, so saved data is unaffected. Authoring convention unchanged; position in source files no longer matters.
- 2026-12-09 — Batch 31: Membrane Transport Disorders (Bateman: GLUT mechanism and family table, GLUT1 deficiency, CFTR structure/gating, airway vs sweat-duct diagram, CF clinical/diagnosis/supportive care with OMM adjunct, mutation classes, modulators); Lysosomal Storage Diseases (Bateman: management table, gangliosides, sphingolipid breakdown map, Tay-Sachs/Sandhoff with hexosaminidase subunit diagram, Fabry, Gaucher + SRT, Niemann-Pick A/B/C, MLD, Krabbe note, Hurler vs Hunter, I-cell/M6P, pattern table); FA Oxidation Disorders (Parker: defect map, hypoketotic hypoglycemia diagram, lab-pattern table, primary carnitine deficiency, CPT II with CPT II vs McArdle table, MCAD, Refsum, X-ALD, practice question). Skipped patient photos (Gaucher child, Hurler face). Flags: GLUT1 'reduced ascorbate' (it carries dehydroascorbate; reduced ascorbate uses SVCT); 'amplifiers' conflated with read-through agents; Niemann-Pick A/B symptom list includes type C features; MCAD 'glycine deportation' = conjugation.
- 2026-12-09 — Batch 32: LSD Typical Clinical Presentations (Bateman supplemental, text only: pattern→discriminator→confirm algorithm SVG, neuro-infant comparison table, Gaucher 1 vs NP-B, Fabry, MLD vs Tay-Sachs, NPC gaze palsy, Hurler/Hunter/I-cell table, Pompe); Metabolic Case Workshop (Parker: 4 cases with worked answers and drawn pedigree SVGs — essential fructosuria, von Gierke, G6PD, MCAD — plus 3 rapid-fire Qs; pedigree helper functions live in the block file); Introduction to Histology (Friedlander: processing pipeline SVG, H&E mechanism, special stains table, IF/IHC/FISH, microscopy magnification/resolution/contrast, darkfield, TEM/SEM, euchromatin/heterochromatin, mitosis SVG; 22 slide images; skipped biopsy-procedure photos). Flags: workshop case 1 key says 'avoid sucrose' (essential fructosuria needs no restriction) and its family history (father + paternal aunt + patient) looks AD — requires carrier mother for AR; MCAD case says newborn screen normal (MCAD is on the screen).
- 2026-12-09 — Batch 33: Epithelium I (Friedlander: classification SVG by layers and top-layer shape, surface/lining vs glands, exocrine vs endocrine, merocrine/apocrine/holocrine, goblet cells, 23 slides); Epithelium II (junction map SVG with blistering diseases, surface specializations, organelles as seen in epithelium, ribosomopathy table, immunostain pattern SVG, methotrexate/leucovorin case told without the autopsy photos or pejorative wording, 19 slides); Connective Tissue (CT spectrum SVG, resident vs wandering cells, fibers and ground substance, CT types table, collagen I–IV, stroma/parenchyma, OPP section on fascia/strain/sprain with one omm question, 23 slides; skipped the tattoo arm photo). Flags: death-cap toxin acts on RNA pol II, not ribosomes; Diamond-Blackfan is not a mild anemia and Shwachman-Diamond's key cytopenia is neutropenia; friction blisters split within the epidermis, not at the BM; desmosine is the elastin cross-link, not the source of stretch or the yellow color; stretching before exercise isn't shown to prevent strains/sprains.
- 2026-12-09 — Batch 34: Cartilage and Bone (Friedlander, PDF: cartilage-types SVG, matrix table, territorial/isogenous terms, appositional vs interstitial growth, synovium A/B cells, compact/spongy, lamellar vs woven, osteon + cutting-cone SVG, bone cells, osteoclast mechanism, Gla proteins, intramembranous vs endochondral, growth plate zones, periosteum/Sharpey fibers; disc OMM callout and one omm question; 29 slides); Muscle (Friedlander, PDF: three-type comparison table, sarcomere relaxed/contracted SVG, wrappings SVG, T-tubules/triads, satellite cells, spindles vs GTO with counterstrain/muscle energy OMM callout and one omm question, fiber types and type grouping, cardiac intercalated discs/ARVC, smooth muscle dense bodies/calmodulin, myometrium; 28 slides). Flags: MACI chondrocyte implantation is FDA-approved, not preclinical; cement lines are reversal lines; periosteum isn't made by surface osteoblasts; mineral is ~65–70% of dry weight (lecture 80%); A/I = anisotropic/isotropic; titin anchors myosin, not actin; hypertrophy adds satellite-cell nuclei; lipofuscin is a lipid-peroxidation wear-and-tear pigment; caveolae aren't the smooth muscle SR; loss of venous tone causes distributive shock, not instant death.
- 2026-12-09 — Batch 35: FMM1 Physiology begins. PHY#1 Homeostasis & Fluid Compartments (F. Johnson: feedback/feedforward SVG, local vs systemic control, osmosis/osmolarity, osmolal gap, 60-40-20 compartments SVG with the two membranes, Darrow-Yannet table, Starling/edema, lymphatic OMM callout; 2 omm questions); PHY#2 Transmembrane Signaling & Transport (R. & F. Johnson: receptor-family table, Gs/Gi/Gq SVG, G-protein receptor table, insulin RTK, JAK-STAT, transport-protein classes, carrier kinetics and renal glucose Tm, passive vs active transport SVG, digoxin, ORS); PHY#3 Resting Membrane Potential & APs (F. Johnson: Nernst, equilibrium-potential number line SVG, GHK, K⁺ and Ca²⁺ effects on excitability, AP + Na⁺ channel states SVG, refractory periods, local anesthetics, facilitated-segment OMM callout, 1 omm question). Mostly textbook-figure slides, so few slide images (6/12/9). Flags: GPCRs are ~⅓ of drugs (lecture: half); renal glucose threshold/Tm quoted as 250/350 (boards ~180–200/~375).
- 2026-12-09 — Batch 36: PHY#5 Autonomic Nervous System (R. Johnson: divisions, transmitter/receptor table, adrenergic receptor table, epi vs NE hemodynamics, cholinergic receptors and toxidromes, adrenal medulla, catecholamine synthesis/breakdown SVG, pheochromocytoma; skipped cartoon fight-or-flight figures; 1 omm question); PHY#6 Skeletal Muscle (F. Johnson: NMJ, safety factor/myasthenia, NMJ agents, filament proteins, 8-step E-C coupling SVG, cross-bridge cycle SVG, malignant hyperthermia, summation/tetanus, length-tension, force-velocity, muscle energy contraction-type OMM callout; 1 omm question); PHY#7 Smooth Muscle (F. Johnson: single- vs multi-unit, filament/dense-body comparison, calmodulin-MLCK E-C coupling, latch, four electrical patterns, MLCK-vs-MLCP SVG, relaxing/contracting mediator tables, drug callout; 1 omm question). Flags: NE does circulate (spillover + 20% adrenal), high plasma NE isn't diagnostic of pheo (use metanephrines); fly agaric's effects are ibotenic acid/muscimol, not muscarine; plasma cholinesterase is butyrylcholinesterase; 'inotropic' → ionotropic; latch reduces but doesn't eliminate ATP use. Merged dev → main at 101 blocks.
- 2026-12-09 — Batch 37: Visceral ANS Overview (Legradi: two-neuron chain SVG, sympathetic vs parasympathetic table, parasympathetic pathways, sympathetic-only targets, organ effects, enteric/Hirschsprung, viscerosomatic levels table + OMT callout; 4 omm questions); Autosomal Inheritance (Roark: drawn AD and AR pedigrees, FA AD/AR disease tables, the four lecture problems incl. 2/3 reasoning, penetrance/expressivity/heterogeneity/pleiotropy/mosaicism table; skipped patient photos); Sex-Linkage & Non-traditional Inheritance (Roark: X inactivation, drawn XLR/XLD/mitochondrial pedigrees, XLR cross table, heteroplasmy, PWS/AS imprinting SVG and table, UPD, Beckwith-Wiedemann, myotonic dystrophy and repeat-disease table; skipped patient photos). Flags: 'unaffected parents → zero AD risk' ignores de novo/mosaicism/penetrance; proband definition; X-inactivation timing (8–16-cell ≠ day 7–10); BWS is excess paternal 11p15 expression (↑IGF2), not an IGF2 deletion; mtDNA repair is limited, not absent.
- 2026-12-09 — Batch 38: Pedigree Practice Problems (Roark: 4-question decision SVG, mode fingerprint table, all 11 answer pedigrees + 4 sample questions as slides with explanations, de novo/mosaicism/penetrance clue table); Linkage & Gene Mapping (Roark: recombination/θ SVG, cM units, genetic vs physical distance, marker types, NF1 RFLP pedigree walk-through, LOD scores, linkage vs association, HLA associations, GWAS, physical mapping methods); Population Genetics (Roark: probability rules, Hardy-Weinberg SVG with the lecture problem and the unanswered '10 affected' variant, assumptions, X-linked and rare-disease shortcuts). Flags: 'syntenic' means same chromosome (not <50 cM; that's linked); 1 cM ≈ 1 Mb only on average; the log-scale slide is written backwards (10⁴ = 10,000, log₁₀ 10,000 = 4); noted that pedigree B in the XLD question is consistent but not diagnostic.
- 2026-12-09 — Batch 39 (FMM1 finished): Gene Regulation & Epigenetics (Roark: chromatin on/off SVG, histone code, DNA methylation, transcription machinery, enhancers/silencers, RNA processing SVG, translation, miRNA); Developmental Genetics (Roark: definitions, Hedgehog/Wnt/TGF-β/FGF/retinoic acid table, HOX colinearity SVG, homeotic flies, PAX6 master control, teratogens and timing); Genetics Drill Session (Roark PDF: all 12 drill answers taught — poly(A) stability, silencer, pedigree recognition, 60 cM → 50%, marker phase/uninformative pedigrees, 2/3 carrier risk SVG, Hardy-Weinberg, PWS, Antp → Scr). Flags: histone methylation effect depends on the residue; Apert syndrome is FGFR2 gain of function (slide 28 says FGFR3 under-activity); homeodomain is helix-turn-helix (slide 33 says helix-loop-helix); thalidomide was later FDA-approved and its enantiomers interconvert; PWS region is 15q, not 15p.
- 2026-12-09 — Batch 40 (first FMM2): Coagulation & Fibrinolysis I (primary hemostasis SVG with GP Ib/IIb-IIIa disorders, granule table, cascade and factor-class tables, TFPI/cell-based model, fibrin and XIIIa, vitamin K cycle and warfarin, brakes-on-the-cascade SVG with heparins/DOACs/protein C, fibrinolysis and D-dimer, drug comparison); Coagulation & Fibrinolysis II (primary vs secondary bleeding, hemophilia A/B/C table, emicizumab mechanism, fitusiran and gene therapy, vWD, acquired bleeding, VTE vs arterial, FVL and G20210A, DIC, PT/aPTT/TT/D-dimer table, panel-interpretation SVG with mixing study); Coagulation Case Book (8 cases as comparison tables, DIC loop SVG, summary matrix; text-only PDF so no page images). Skipped patient photos (C&F II slides 5, 6, 10). Flags: phosphatidylserine is exposed mainly on activated platelets (slide says damaged endothelium); APC's profibrinolytic action is mainly PAI-1 inactivation; vWD '2× hemophilia A' understates the prevalence gap; case book matrix lists D-dimer normal for FVL though case 4 has an acute DVT; case 6 'autoantibodies' are drug-dependent antibodies; petechiae are atypical for vitamin K deficiency bleeding.
- 2026-12-09 — Batch 41: Oxidative Stress (Bateman: redox vocabulary, O₂ biradical, half-life table, Fenton/Haber-Weiss, ROS sources table, respiratory burst + CGD, lipid/DNA/protein damage table, ROS cascade SVG with SOD/catalase/GPx/GR/NADPH, 'VERY IMPORTANT' glutathione slide + G6PD link, smoking/AAT, oxLDL and scavenger receptors, ischemia–reperfusion SVG); Lipoprotein Metabolism Disorders I (Parker: structure/density/composition, particle table, apo table with defects, LPL, three-pathway SVG, chylomicron and VLDL→LDL steps, PCSK9 mechanism, SREBP board pearl, HDL four roles, LCAT mechanism); Lipoprotein Metabolism Disorders II (Parker: atherosclerosis steps, lipid panel, primary vs secondary causes, TAG-pancreatitis mechanism, drug-group table, defect-and-drug SVG, types I–IV tables, FDB, apoE2 second hit, Fredrickson rapid review). Skipped patient photos (xanthomas, arcus, lipemia retinalis, plaque). Flags: 'IR injury leading cause of CVD death' overstated; HDL3 'TAG-rich' (HDL3 is small, lipid-poor; HDL2 CE-rich); lipid cutoffs (LDL ≥190, HDL <40 M/<50 F, screening from age 20); fibrates/niacin of little use in type I (LPL absent).
- 2026-12-09 — Batch 42 (FMM2 Biochem + Genetics done): Diet & Cardiovascular Risk (Parker: plate-to-plaque SVG, saturated fat vs dietary cholesterol mechanism, statin intensity and follow-up, drug table, visceral obesity, Mediterranean/plant-based/TLC/DASH table, fats table, soluble fiber mechanism, Na/K/Mg); Cytogenetics (Roark: notation, karyotype/FISH/CGH table, euploidy terms, MI vs MII nondisjunction and maternal age, trisomy 21/18/13 table, 5 A's, prenatal screen, balanced vs unbalanced SVG, reciprocal and Robertsonian translocation segregation, familial DS and recurrence risks, deletions/microdeletions table); Multifactorial Inheritance (Roark: Gaussian traits, liability threshold SVG, recurrence factors table, √f, Carter effect, twin rules, heritability worked table, twin-study pitfalls/epigenetic drift, CAD family history, FH table, LDLR classes I–V, PCSK9/APOB, FH therapy). Skipped patient photos and the meme. Flags: isochromosome listed as balanced (it is unbalanced); 'familial DS up to 5%' (translocation DS ~3–4%, only ~¼ inherited); H > 1 misinterpreted (means non-additive effects, not large environment); statins 'reduce production of LDL receptors' (they increase it); FH 1 in 500 (now ~1 in 250); female-proband rule is really 'less commonly affected sex'; almonds are MUFA, not omega-6.
- 2026-12-09 — Batch 43 (FMM2 Histology begins): Nervous Tissue (Friedlander: motor unit, synapse, neuron parts table, Nissl/axon hillock, peripheral nerve layers SVG, Schwann vs oligodendrocyte SVG, glia table, glymphatics, choroid plexus, cortex/cerebellum/spinal cord, DRG vs sympathetic ganglion, meninges; 26 page images); Blood (RBC design table, spectrin, retics, plasma vs serum, WBC recognition SVG, neutrophil granules, NETs, eos/baso/mast table, monocyte vs lymphocyte, platelet anatomy and response; 21 images); Blood Formation (marrow sites/sampling/cellularity, stem-cell hierarchy, erythroid and granulocytic series SVG with tables, erythroid islands, megakaryocyte endomitosis, left/right shift, plasma cell, sinusoid release; 21 images). Skipped injury/people/cartoon photos. Flags: CFU-GEMM's last M is megakaryocyte (slide says myelocytes); BFU-E precedes CFU-E (slide reverses); microglia are yolk-sac derived, not blood monocytes; CNS cells come from neuroepithelium, not ependyma; sensory ganglia also hold neuron cell bodies; Charcot-Leyden crystals = galectin-10, not the MBP granule core; factors VII/XII are not α-granule cargo.
- 2026-12-09 — Batch 44 (FMM2 Histology done): Cardiovascular (Friedlander: heart wall table, fibrous skeleton/WPW, Thebesian microvasculature, valve layers and avascularity, conduction system table, ANP granules, vessel-wall spectrum SVG, vessel classes table, capillary types table, pericytes, special veins, lymphatics; 25 page images); Lymphoid/Immune (nodules and germinal centers, lymph node SVG with lymph path, HEVs, FDC vs DC, medullary cords, thymus and blood-thymus barrier, spleen open-circulation SVG, tonsils; 22 images); Skin (epidermal strata SVG, layer table, melanin caps, melanocyte/Langerhans/Merkel table, receptors table and Pacinian adaptation, appendage SVG, hair parts, eccrine vs apocrine table and CF sweat-test mechanism, secretion types, nail; 28 images). Skipped photos of people, animals, an autopsy spleen and biopsy procedures. Flags: Thebesian veins drain myocardium INTO chambers (slide wording reversed); Birbeck granules are Langerhans-cell specific (both lectures generalize them); melanocytes are neural crest (only a subset via Schwann cell precursors); 'apocrine' sweat glands secrete mostly by merocrine exocytosis.
- 2026-12-09 — Batch 45 (FMM2 Physiology begins, Robert A. Johnson): Overview of the CV System (series/parallel circuit SVG with typical pressures and %CO, segment-function table, volume distribution, v = Q/A, hypoxemia vs hypoxia and 4-type hypoxia table with CO/cyanide boards, distributive shock mechanism and shock-type table, shunts table and Eisenmenger, failure/embolus table, compliance vs elasticity, MAP = CO × TPR worked examples; 12 images); Hemodynamics (coupling factors and drug callout, flow vs velocity and Doppler, Bernoulli, Ohm’s law and perfusion-pressure callout, Poiseuille SVG and fourth-power arithmetic, assumptions table, non-Newtonian blood/Fåhræus–Lindqvist/Waldenström, laminar vs turbulent SVG with Reynolds, sounds table; 14 images); Arterial System (pressure units, 3 gradient types and orthostatic pooling mechanism, direct vs indirect BP, Korotkoff mechanism, MAP estimate and pitfalls, Windkessel SVG with stiff vs compliant traces, SBP/DBP determinants table, pulse-pressure patterns, hematocrit table and polycythemia work-up, plasma skimming, series vs parallel SVG; 16 images). Flags: anemic hypoxia DOES reduce O₂ delivery (Berne & Levy table says normal); 'increased diameter' raises Re only with abrupt widening/flow separation (at constant flow wider = slower, Re falls); PRU conversion reversed on slide 46 (1 mmHg·s/mL = 1333 dyn·s/cm⁵); parallel resistance slide says 'minimal increase' (it decreases; R_T < smallest branch); PV is a myeloproliferative neoplasm, not 'RBC leukemia'.
- 2026-12-09 — Batch 46: Venous System (R. Johnson: venous compliance by shape change, Rpre/Rpost capillary-pressure table and Pc-tracks-Pv callout, gravity column, muscle pump/valves SVG, valves in series, thoraco-abdominal pump with OMM and Kussmaul/PEEP/Valsalva callouts, varicose/DVT/PTS table, ambulatory venous hypertension; 12 images; skipped photos of fainting soldiers/guardsman/exercisers); Microcirculation & Lymphatics (R. Johnson: arteriolar systemic vs local roles, electromechanical vs pharmacomechanical coupling, MLCK/MLCP table and drug mechanisms, neural/hormonal/local control table, epinephrine dose callout, network and recruitment, capillary types table, Starling SVG with lecture values and arithmetic, k/Pc/πP table, Guyton-vs-lecture values note, edema 4-mechanism table, lymphedema/filariasis and OMM lymphatic sequence; 18 images); Cardiac Muscle (Fruzsina K. Johnson: 3-muscle comparison table, intercalated discs, sarcomere bands, troponins, O₂ extraction/coronary reserve, AP plateau and no tetanus, EC coupling SVG skeletal vs cardiac, Ca²⁺ handling, Frank-Starling SVG, inotropes table, digoxin, afterload incl. AS exception and Laplace; 18 images). Flags: continuous capillaries do exchange via intercellular clefts (only BBB is sealed) — slide says all exchange through endothelial cells; H band = thick-filament region without thin-filament overlap (bare zone is the no-heads part); NCX is 3 Na⁺:1 Ca²⁺ (slide says 2–3); −90 mV resting potential is shared with skeletal muscle (the −70 comparison is neurons); Harvey’s De Motu Cordis was 1628 (slide cites the 1653 English edition).
- 2026-12-09 — Batch 47: Peripheral Circulation Intrinsic (R. Johnson: flow distribution and exercise table, arteriolar constrict/dilate table, systemic vs local hierarchy (vital-organ override), VSM Ca²⁺ and cAMP/cGMP, autoregulation + myogenic SVG, endothelial NO/PGI₂/ET-1 SVG, EDRF experiment, endothelial dysfunction table, COX-1/COX-2 table, metabolite table, active vs reactive hyperemia; 16 images); Peripheral Circulation Extrinsic (19-slide deck: systemic regulators SVG (NE α₁, epi β₂/α₁, Ang II, ADH V₁/V₂, ANP), neurogenic shock, vasopressor table and epinephrine reversal, ADH osmotic/non-osmotic, hormone table, capillary density and VEGF/HIF, anti-angiogenics, review table of all vasoactive terms from the final slide; 6 images); Renin–Angiotensin System (RAAS cascade SVG with controls/feedback/drug sites, renal Na⁺ handling, JGA and calcium paradox, pressure/sympathetic/macula densa controls, renovascular HTN, drug-effect table, hepatic renin clearance and secondary hyperaldosteronism, Conn vs secondary, OMM kidney viscerosomatic/Chapman; 13 images). Flags: JG renin receptor is β₁ (two slides say β-1/-3? and β2(3?); their own JGA figure says β₁); macula densa control of renin vs TGF terminology, PGE₂/NO stimulate and adenosine inhibits; slide labels renal sympathetic outflow T12–L2 while COMLEX viscerosomatic for kidney is T10–L1; PGI₂ is made by both COX isoforms in endothelium (platelets only COX-1), Vioxx withdrawn 2004; skin flow in exercise is biphasic.
- 2026-12-09 — Batch 48: Special Circulations (R. Johnson: basal flow table and dominant-control table, skin thermoregulation and AVAs, muscle staged β₂/α₁/metabolic response and post-exercise pooling, phasic coronary flow SVG with regulators table, Prinzmetal/steal/dominance, OMM cardiac T1–T5, cerebral CO₂/autoregulation/Cushing, renal arteriole table, penile NO–cGMP and veno-occlusion, PDE5 safety; 15 images; skipped the Pheidippides painting); Cardiac Action Potentials (Fruzsina K. Johnson: cell-type table, fast vs slow AP SVG with currents, phase table, IKr/IKs naming note and long QT genetics, refractory periods and R-on-T, Ca²⁺/K⁺ excitability, HCN/If and ivabradine, autonomic three-dial table, antiarrhythmic class table; 10 images); Cardiac Cycle (R. Johnson: definitions table, chambers/valves table, Wiggers SVG with 7 phases, phase table with valves/ECG/JVP/sounds, heart sounds and JVP waves, EF and HF categories, Fick, PV-loop intro, vagal right-SA/left-AV and chrono/dromo/ino/lusi; 10 images). Flags: sweat glands are sympathetic cholinergic, not parasympathetic (slide 9); cerebral flow is most sensitive to PaCO₂, O₂ only below ~50–60 mmHg; AVAs mainly dissipate heat (freeze protection via hunting reaction); Pheidippides story is legend (Herodotus: run to Sparta) and post-exercise arrhythmias also contribute; SA node has little IK1 (declining K⁺ current is delayed-rectifier deactivation); IKr/IKs names refer to activation kinetics (slide order is fine); preload ≈ EDV/LVEDP, CVP only for the right side; 'residual volume' should be ESV.
- 2026-12-10 — Batch 49: Cardiac Force (R. Johnson: preload/afterload/contractility table, dP/dt, Frank-Starling and RV/LV matching, length–tension + filament-overlap SVG, five-mechanism table (overlap, Ca²⁺ sensitivity, lattice spacing, titin passive tension, titin rotation), PV preload loops, function curves and β₁ shift, HF diuresis callout; 16 images; skipped Frank/Starling portraits); Factors Affecting Contractility (neural β₁/M₂ table, baroreflex + chemoreflex SVG (CN IX/X, NTS glutamate), standing and resetting, chemoreceptor glomus-cell mechanism, baro vs chemo table, Bainbridge and Bezold–Jarisch, glucagon/insulin/thyroxine, treppe, HR vs SV/CO; 17 images); Pressure–Volume Loops (normal loop SVG with A–F, ESPVR/EDPVR, reading a loop, work/power/efficiency/index, preload/afterload/contractility shift SVG with effects table incl. MVO₂, HFrEF/HFpEF/AS/AR/MR/MS table and isovolumetric-phase mnemonic; 17 images). Flags: Frank-Starling raises force, not 'contractility' (slide 48); 'volume in = out always' holds over several beats; carotid-body ATP is an excitatory transmitter released by depolarized glomus cells (hypoxia closes K⁺ channels), not an inhibitor depleted by hypoxia; baroreflex uses both vagal and sympathetic arms; Bainbridge receptors are type B atrial receptors (vagal afferents); ↑ afterload raises MVO₂ substantially even if loop area changes little (lecture: 'no effect on work/cheap fix'); cardiac index = CO/BSA, not weight; normal cardiac efficiency ~20–25% (5–10% in failure).
- 2026-12-10 — Batch 50: Cardiac and Vascular Curves (R. Johnson: arteries vs veins, cardiac function curve with contractility/afterload shifts, vascular function curve with MSFP ~7 mmHg, parallel shifts for volume/venous tone vs rotation for arteriolar tone, 7-panel combined-curve SVG `vc-`, 19 slides). CV Curve Lab (R. & F. Johnson: PV-loop drills incl. AS/AR/HFrEF/HFpEF, function-curve drills, MI → HF → RAAS → ACEi case; 17 slides). Introduction to ECG (F. Johnson: conduction system, pacemaker rates, conduction velocity order, β₁/M₂/non-DHP CCB on AV node, vectors, Einthoven/Goldberger/precordial leads and placement, lead territories, waves/intervals, QRS vectors, QTc/Bazett, interval table; SVGs `eg-` ECG beat, `ld-` hexaxial + precordial territory map; 16 slides; torso-figure slides 16/19/21 skipped). Flags: 'residual volume' = ESV; ACEi 'by far preferred' is outdated (ARNI + four pillars); ↓Ang II → lab says CVP unchanged (unchanged-to-↓ defensible); slide 49 dx is acute MI → acute HF; P duration <0.12 s (slide says 'should be 0.12'); PR 0.12–0.20 (slide 33 says 0.22); QTc cutoffs differ (<0.45/0.46 vs ≤0.44). 2923 questions.
- 2026-12-10 — Batch 51: ECG Approach to Analysis (F. Johnson: 8-step systematic read, calibration, sinus criteria, escape rhythms and AV blocks, three rate methods, intervals with worked QTc, 3-step axis with all 6 practice axes, LAD/RAD causes; SVGs `qr-` rate methods, `qa-` axis wheel + I/II quadrant table; 21 slides). ECG Axis Explanation (F. Johnson: vector facts, Case 1 aVL-isoelectric → +60°; SVG `qp-` projection of a +60° vector onto 6 leads; isoelectric-lead lookup table; 5 slides). FMM3 starts: ABG Analysis (Waechter handout PDF: format, equilibrium, 3 steps, all handout practice ABGs with answers, compensation rules; beyond: Winter's/expected compensation, anion gap, causes; SVG `bg-` flowchart; no slide images, it's a text handout). Flags: PR upper limit 0.20 not 0.22 (slides 13/19); P can be flat/biphasic in III; −90° axis is the LAD/extreme border. 2983 questions.
- 2026-12-10 — Batch 52: Acidoses and Alkaloses (four disorders, defense speeds, reference ranges, lecture compensation table + Winter's, respiratory causes, AG mechanism + high-AG anion table, normal-AG causes, K⁺ shift, urine Cl⁻ split for metabolic alkalosis, decision algorithm; SVG `ma-`; 7 slides). Amino Acid Metabolism (transport + Hartnup/cystinuria, 7 carbon-skeleton entry points with SVG `ck-`, sulfur AAs/homocystinuria/MMA with cofactor table, BCAA/MSUD, PKU (classic vs BH4), alkaptonuria, tyrosinemia I, essential AAs, Gly/Ser/creatine/Phe-Tyr/Trp derivatives, summary table; 18 slides, patient-photo slides skipped). Erythrocyte Metabolism (no mitochondria, 4 pathways with SVG `ry-`, PK deficiency, PPP/G6PD, MetHb + methylene blue/G6PD caveat, 2,3-BPG shunt, CBC indices, smears, retics, anemia classification, hemolysis labs, HS; 14 slides). Flags: slide 38 'methylmalonyl-CoA reductase' → mutase; megaloblastic anemia belongs to B12 deficiency, not isolated MMA; porphyrias don't usually cause anemia (sideroblastic does); sickle cell is hemolytic, not low production; lecture 'complete compensation' reconciled with 'never over-corrects'. 3043 questions.
- 2026-12-10 — Batch 53: Hb and O₂ Transport (O₂ carrying math, ligand binding/Kd, Mb vs Hb, heme pocket His F8/E7, T/R cooperativity, Bohr/CO₂ carbamate/2,3-BPG, effector table, CO poisoning with COHb levels and extra-Hb effects; SVG `od-` curves + shifts; 17 slides; news-photo slides skipped). Heme Metabolism (synthesis with ALAS1/ALAS2 regulation, sideroblastic anemia, lead, porphyria toxicity types, AIP vs PCT, excretion, degradation, bilirubin disorders, jaundice patterns, direct/indirect; SVG `hs-` pathway with compartments/enzymes/disorders; 12 slides; erythrodontia photo skipped). Hemoglobinopathies (HbA/A₂/F, switching, HPFH, HbS mechanism/complications/treatment, HbC/HbSC, α- and β-thal tables, smear, transfusion iron overload, electrophoresis, HbS/β-thal, HbM Boston, comparison; SVG `aq-` α-thal ladder; 12 slides; patient-photo slides 9/23 skipped). Flags: voxelotor withdrawn worldwide Sept 2024 (FDA alert); methylene blue doesn't correct HbM; 'β1' → β⁺; microcytes ≠ RBC pieces (schistocytes); HbC not rare in West Africa; Kd ratio 3.75× not 3×; PCT mostly acquired (familial AD). 3103 questions.
- 2026-12-10 — Batch 54: Iron and Copper Metabolism (absorption Dcytb/DMT1/ferroportin/hephaestin/transferrin, hepcidin regulation, IDA, iron panel incl. ACD, hemochromatosis + treatment, acute iron poisoning, Wilson vs Menkes, Cu enzymes; SVG `fe-` enterocyte + hepcidin; 10 slides; nail/eye photo slides skipped). Nitrogen Metabolism (transamination/PLP, ALT/AST, deamination enzymes + GDH regulation, glutamine and glucose–alanine transport, urea cycle steps/locations/bookkeeping, Krebs bicycle, NAG regulation; SVG `uc-` nitrogen flow + urea cycle; 16 slides). Urea Cycle Disorders (hyperammonemia thresholds/toxicity/presentations, scavengers, defect table, OTC vs CPS I vs UMP synthase orotic aciduria, arginase (pegzilarginase FDA accelerated approval 2026-02-23, verified), HHH; SVG `ha-` work-up algorithm; 8 slides). Flags: alcohol → AST>ALT (slide 8 lists under ALT); 'glutamine synthase' → synthetase; '25–30 mg' is recycled erythropoietic iron, not dietary absorption. 3163 questions.
- 2026-12-10 — Batch 55: Nucleotide Metabolism (de novo vs salvage, purine atoms/PRPP/committed step/IMP, RNR, inhibitor table incl. 6-MP/mycophenolate/hydroxyurea, gout vs pseudogout, Lesch-Nyhan/ADA/PNP, CPS I vs II, CAD/UMP synthase, TS/DHFR/5-FU/MTX, salvage/degradation, orotic aciduria, compare tables; SVG `nu-`; 16 slides; gout/hand photo slides skipped). Single Carbon Metabolism (carriers by oxidation state, SAM reactions, Met cycle, THF forms, MTHFR, methyl trap, folate deficiency/pregnancy, homocysteine causes table, B12 reactions/absorption/causes, MMA, SCD neuropathy, megaloblastic anemia, lecture practice answers; SVG `oc-` Met + folate cycles; 16 slides). Hemoglobin Disorder (Genetics, Roark: Hb progression, clusters/LCR, structural variant table, β⁰ vs β⁺ mutation classes, HPFH, ex vivo vs in vivo gene therapy, Casgevy vs Lyfgenia; verified Casgevy TDT approval 2024-01-16 and Lyfgenia boxed warning; SVG `gz-` gene clusters; 5 slides; patient-photo slide 6 skipped). Flags: 'dinucleotides' → nucleoside diphosphates; purine-rich vegetables not restricted in current gout guidance; ↑XO activity not a classic gout cause; slide 13 'methenylene/methenyl' → methylene/methyl; MTHFR uses FAD (not B12). 3223 questions.
- 2026-12-10 — Batch 56: FMM3 Histology (PDF decks, no speaker notes): Liver/Biliary/Pancreas (dual supply, classic lobule vs portal lobule vs acinus + zone table, triad/limiting plate, Disse/Kupffer/stellate, canaliculus → canal of Hering, gallbladder layers, exocrine pancreas vs parotid, islet cells + tumors; SVG `lz-`), Oral/GI (hollow-organ layers, papillae/taste buds, salivary glands + striated duct mechanism, esophagus, gastric regions/cells, crypt/villus cells, segment ID, colon/appendix/anal canal, B12 pathway; SVG `gw-`), Respiratory (respiratory + olfactory epithelium, larynx, trachea/bronchi, airway ladder, club cells, emphysema by acinus, alveolar cells, blood–air barrier, vessels/lymphatics; SVG `aw-`). Flags: islet 'EC cells make secretin/motilin/substance P' follows Ross but boards EC = serotonin; G cells are antral (slide 55 places them in fundic glands); human B cells mature in marrow, not GALT (slide 71); answer the textbook esophageal thirds on boards (slide 43 is the lecturer's view); smokers' cilia claim is true against the exaggeration but smoking still impairs clearance and causes metaplasia/goblet hyperplasia; serous demilune noted as an artifact. Skipped cartoon/news-photo pages (oral 34, 81; resp 17, 39, 78). Four oversized oral-GI images re-encoded ≤160 KB.
- 2026-12-10 — Batch 57: Urinary Histology (gross/lobes/rays, renal corpuscle + filtration barrier, mesangium, JGA, tubule ID table, vasculature, urothelium/ureter/bladder; SVG `rn-`), L#31 Urinary tract overview (corticopapillary gradient, segments, leaky vs tight epithelium, nephron types, 3 capillary beds, JGA/TGF, excretion math + Guyton table; SVG `jg-`), L#32 Clearance & GFR (barrier size/charge, autoregulation/myogenic, clearance equation, inulin/creatinine/PAH, RBF from Hct, interpretation + FENa; SVG `gf-`). Flags: L#31 nephron count is per kidney; aldosterone acts mainly on principal cells (late DCT/CNT/CCD), not 'distal tubule' generally; resistance units Ω·cm²; L#32 single 66.5 kDa cutoff oversimplifies (graded 7–70 kDa, myoglobin partly filtered); charge loss in minimal change is the classic but debated explanation; CrCl normalization is 1.73 m² and the normal range is wider; GBM three layers called artifact by histology lecturer (names still used on boards). Skipped the Goormaghtigh portrait, cartoons and icon slides.
- 2026-12-10 — Batch 58: L#33 Renal blood flow (Starling forces, afferent vs efferent table, peritubular/glomerulotubular balance, Ohm's law, SNS/Ang II, NO/PGs/NSAIDs, autoregulation myogenic vs TGF, renin stimuli; SVG `ae-`), L#34 Tubular functions I (Na⁺ balance, PT incl. HCO₃⁻ reclamation, loop, DCT, CCD hormones aldosterone/ADH/ANP, diuretic targets; SVG `na-`), L#34(2) Tubular functions II (urea handling/recycling, glucose SGLT2/SGLT1/GLUT + titration curve, amino acids, oligopeptides/proteins, organic ions, phosphate; SVG `tm-`). Flags: renal-dose dopamine does not protect the kidney (ANZICS 2000, KDIGO); TGF mediator is adenosine on the afferent arteriole, not RAAS/efferent; '0.04% lost' should be ~0.8% (FENa 0.5–1%); TAL builds the medullary (not cortical) interstitium, ~25% not 30%, and is not the last K⁺-reabsorbing site; early DCT is water-impermeable; ENaC ≠ Na⁺/K⁺-ATPase; ADH acts on CNT/CD, not DCT; PT is not where final urine pH is set; Tm vs threshold (180–200 vs ~300–350 mg/dL); cystinosis vs homocystinuria (slide 22 describes both identically; added cystinuria/Hartnup table).
- 2026-12-10 — Batch 59: L#35 ECF volume (ECV, volume–pressure loop, pressure natriuresis set point, SNS/low-pressure receptors NTS→CVLM→RVLM, Ang II/aldosterone, ADH vs ANP, obesity/nephron loss/HF; SVG `pn-`), L#36 ECF osmolarity (tonicity, free water clearance with worked examples, TF/P along nephron, countercurrent multiplier/exchanger, urea recycling, factors table, AVP V1/V2, central vs nephrogenic DI vs SIADH, safe correction; SVG `fw-`), L#37 K⁺/Mg²⁺ (internal shifts, segment table low vs high intake, three determinants, ROMK/BK, regulators table, Mg²⁺ handling, hyper/hypokalemia causes/effects/emergency Rx, diuretics; SVG `kk-`). Flags: ECV ≠ blood volume (HF/cirrhosis); HF therapy now four pillars, HF not necessarily hypotensive; SIADH causes are well known (slide 43 'unclear'); ADH acts on CNT + cortical and medullary CD, only AQP2 is ADH-gated; UT-A2 is thin (descending) limb; V1-renin is research-level; ROMK is an inward rectifier, not ATP-dependent transport; HCTZ is renal wasting not a shift; 'increased GFR' isn't a hypokalemia cause; ACEi/ARBs are K⁺-retaining but not diuretics; spironolactone blocks MR, not Na⁺ entry directly. Skipped stock photo (L#36 slide 1) and the unreadable Guyton system diagram (L#35 slide 6).
- 2026-12-10 — Batch 60: L#38 Ca/phosphate (segment table, TAL voltage, DCT TRPV5/NCX, CaSR/FHH, NaPi + PTH/FGF23, Ca vs Mg table, loops/Bartter vs thiazides/Gitelman; SVG `dv-`), PHY#39 renal acid–base (buffers, acid load, 3 renal roles, HCO₃⁻ reabsorption, NAE = NH₄⁺ + TA − HCO₃⁻, ammoniagenesis relay, UAG, α vs β IC, transporters, contraction alkalosis, RTA 1/2/3/4 table; SVG `nh-`), PHY#26 lung volumes (hypoxia types, airway divisions, non-respiratory functions incl. ACE/bradykinin/serotonin, volumes/capacities, He dilution + pleth, obstructive vs restrictive, V̇E/V̇A, depth vs rate, Bohr, regional ventilation; SVG `lu-`). Flags: TAL Ca²⁺/Mg²⁺ driven by lumen-positive voltage (ROMK) rather than 'chloride negativity'; thiazide hypocalciuria mechanism incl. proximal component; Bartter usually not hypomagnesemic; proximal RTA is self-limited, not 'severe'; NH₄⁺ relay (NHE3 → NKCC2 → Rhcg trapping) vs simple diffusion; '20 mmol/l' = mmol/day; carcinoid heart disease = ~50% of carcinoid *syndrome* (liver mets), classic not 'major' TR cause; Bohr 'must know' vs notes. Skipped the plethysmography photo of a person (PHY#26 slide 35).
- 2026-12-10 — Batch 61: PHY#27 Mechanics I & II (pleura/pressures, P_TP, pneumothorax incl. tension, respiratory cycle table, muscles + C3–C5, compliance/elastance, disease compliance table, Laplace/surfactant/hysteresis, NRDS vs ARDS; rib ME muscles OMM; SVG `pv-`), PHY#28 Mechanics III (Ohm/Poiseuille, resistance by generation, autonomic + humoral tone, bronchodilator pharm table, radial traction, EPP/dynamic compression, pursed lips, variable vs fixed obstruction + breath sounds, PFT obstructive vs restrictive table incl. DLCO, work of breathing; SVG `rw-`), PHY L#29 V/Q (pulmonary vs bronchial circulation, PVR determinants incl. alveolar vs extra-alveolar, HPV + PH/cor pulmonale, West zones table, regional V/Q, local V/Q feedback, 5 causes of hypoxemia with A–a, shunt vs V/Q on 100% O₂, dead space/Bohr, PE; good-lung-down positioning; SVG `vq-`). Flags: 'medium-size bronchioles (4–5th gen)' = medium-sized bronchi; histamine not a major asthma target (antihistamines aren’t asthma therapy); RV set by chest wall in the young, airway closure with age; work of breathing 3–5% vs texts ~1–3%; West zone 1 = no flow and normally absent, zone 2 not 'ideal', zone 3 not 'excess'; shunt usually normal/low PaCO₂ (not hypercapnia); Thebesian veins in physiologic shunt. Skipped the PHY#27 slide 32 patient photo and the PHY L#29 slide 37 TB gross specimen.
- 2026-12-10 — Batch 62: PHY L#30 diffusion/gas transport/control of breathing (hypoxia types, alveolar gas eq + A–a arithmetic, partial pressures air→tissue, Fick, perfusion vs diffusion limitation, DLCO table, O₂ content/hypoxia-type blood-value table, CO poisoning, CO₂ forms + Bohr/Haldane, DRG/VRG/pre-Bötzinger/PRG, receptors, central vs peripheral chemoreceptors, altitude; SVG `gx-`), FMM4 Micronutrients 1 (DRIs, absorption, B1 beriberi/Wernicke, B2, B3 pellagra/Hartnup/carcinoid/flushing, B5, B6/isoniazid, B1–B6 table; SVG `vb-` PDH cofactors), Micronutrients 2 (biotin, folate vitamers/leucovorin/NTDs, B12 absorption table + methyl trap + SCD + N₂O, vitamin C/scurvy/transporters, choline; SVG `mt-` folate–methionine cycle). Flags: 'nitrogen oxide' = nitrous oxide; pneumonia/alveolar edema hypoxemia is mainly shunt, not diffusion; CO₂ gradient causality; COPD 'hypoxic drive' myth; riboflavin–preeclampsia unproven; 'black tongue' = canine pellagra and black hairy tongue is unrelated; burning feet reported in humans; 'almost all carboxylases' = four; 'pernicious anemia' is a cause, not the deficiency’s name; circulating B12 '35/430 µg' impossible (stores are hepatic); folic acid CNS-blocking mechanism speculative; choline has an AI, not an RDA. Skipped all patient, animal (rat/chick) and Mickey Mantle photos.
- 2026-12-10 — Batch 63: FMM4 Micronutrients 3 (fat-soluble overview table; vitamin A metabolism/deficiency/toxicity/ATRA/isotretinoin; vitamin D synthesis, regulation, rickets/osteomalacia mechanism, resistant rickets table, CKD; vitamin E antioxidant + AVED/hemolysis; vitamin K Gla proteins, newborn VKDB, warfarin pearls; SVG `vk-` vitamin K cycle), Micronutrients 4 (iodine/thyroid synthesis, Graves vs Hashimoto table, Mg/Mn/Zn/Mo/Se table, acrodermatitis enteropathica, other trace elements, nutrient–drug interaction table, macronutrients/protein, EFAs + deficiency, fiber classification; SVG `ef-` ω-6/ω-3 pathways). Flags: 25(OH)D '50 ng/mL sufficient' (IOM ≥ 20 ng/mL; 50 nmol/L ≈ 20 ng/mL); vitamin E for ROP not routine; VKDB '3% of births' overstated; Mg sulfate is seizure prophylaxis, not preeclampsia treatment; restless legs → check ferritin; iron RDA 8 mg is men only; 1:1 ω-6:ω-3 'ideal' unproven. Skipped patient photos (eyes, children, goiter, Graves eyes, skin), rat photos, night-driving images and cartoons. Alcohol metabolism deferred.
- 2026-12-10 — Batch 64: FMM4 Biosynthesis of fats/membrane lipids/eicosanoids (citrate shuttle, ACC regulation, FAS, elongation/desaturation, synthesis vs β-ox table, G3P/TAG/VLDL, CDP routes, PE→PC, cardiolipin, sphingomyelin, eicosanoid pharm table, aspirin vs COX-2 mechanism, AERD; SVG `fz-`), Mississippi newborn screen (principles, timing, panel/methods table, MS counts, organic acidemia table, FAO table, CF IRT→sweat chloride, SCID TRECs, ethics; SVG `mm-` propionate pathway), Endocrine histology (PDF; pituitary cell table, Herring bodies, pituicytes, pineal + corpora arenacea, thyroid follicles/C cells, parathyroid chief/oxyphil/water-clear, adrenal zones, chromaffin, fetal zone, neuroblasts; SVG `zg-`). Flags: slide-9 'Acetyl-CoA' = ACC and AMPK activated by AMP (glucagon acts via PKA); 'TXA₂ = COX-1, PGI₂ = COX-2' simplification; MSUD doesn’t get glycine (isovaleric acidemia does); oxyphils may be functional. Skipped heel-stick photo and the stress/sports/lizard-photo slides.
- 2026-12-10 — Batch 65: FMM4 Female & Pregnancy histology (PDF; ovarian surface mesothelium, follicle stages, corona/cumulus, theca vs granulosa lutein cells, corpus albicans, endometrial phases + spiral arteries, decidua, transformation zone, vagina, placenta villi/syncytiotrophoblast, umbilical cord, breast TDLU and pregnancy/lactation; SVG `ov-` follicle + endometrial cycle), Male histology (testis, spermatogenesis layers, Sertoli/BTB, Leydig + Reinke crystals, spermiogenesis, duct pathway, epididymis stereocilia, seminal vesicle, prostate basal cells/corpora amylacea/zones, penis; SVG `tz-`), Endocrine overview (Johnson: local vs systemic, non-classic hormones, chemical-class table, prohormone processing/C-peptide/POMC/proglucagon, Ca²⁺ exceptions renin/PTH, binding proteins + TBG table, elimination, receptor regulation, GPCR/RTK/JAK-STAT/cGMP/nuclear; SVG `rx-`). Flags: ovarian 'surface epithelium origin' now mostly tubal STIC; prostate zones do matter (BPH transition, cancer peripheral); slide 42 GH/prolactin are JAK-STAT not catalytic RTKs; '>99% bound' not true for cortisol/aldosterone; T2DM resistance mostly post-receptor. Skipped bodybuilder photo.
- 2026-12-10 — Batch 66: FMM4 GI tract overview (F. Johnson: layers/plexuses, villus, splanchnic circulation, endocrine/neurocrine/paracrine, meal phases table, ENS vs ANS, ENS transmitter table, gastrin/CCK/secretin/GIP tables, ZES, incretins/GLP-1, candidate hormones, somatostatin/histamine/PGE₂; SVG `gh-` hormone map), GI motility (slow waves/ICC/spikes, peristaltic reflex, 5-HT pharm, MMC/SIBO, swallowing, esophageal disorders table, receptive relaxation, antral pump, gastric emptying table, gastroparesis/dumping/pyloric stenosis, colon, defecation, Hirschsprung; SVG `sw-`), GI secretions (saliva two-stage model, flow-rate dependence, autonomic table, salivary proteins, gastric gland cell table, IF/B₁₂, pepsin, lipase, parietal cell transport + signaling, acid drug table, phases table, PUD; SVG `pz-` parietal cell). Flags: Meissner plexus is within the submucosa; slow-wave pacemaker current is ICC ANO1; swallowing efferent is mainly CN X (IX only stylopharyngeus); 'pernicious anemia' = autoimmune cause; ranitidine withdrawn; GLP-1 is established, not candidate.
- 2026-12-10 — Batch 67: FMM4 Pancreatic, biliary & intestinal secretions (F. Johnson: acinar vs duct, enzyme table, flow-rate composition, phases, CF, bile/enterohepatic table, crypt Cl⁻ secretion, Brunner, enterokinase, NaCl absorption small bowel/colon, diarrhea types table, ORS; SVG `cx-` duct + crypt cells), Digestion & absorption (carb/protein/lipid assimilation, carb malabsorption table, Hartnup/cystinuria, steatorrhea table, celiac, fat-soluble vitamin table, B₁₂ path, B₁₂ vs folate table, Ca²⁺/vitamin D, iron + hepcidin, iron studies table; SVG `nt-` enterocyte + sites), Liver functions (function table, ascites mechanism, hepatocyte transporters, zones table, stellate cells, bile formation, bile acid pharm, lab patterns, bilirubin pathway, hereditary hyperbilirubinemias, neonatal jaundice, OMM; SVG `bz-` bilirubin + jaundice). Flags: Paneth cells don’t secrete the buffering fluid; colipase/PLA₂ are zymogens; maltose isn’t a monosaccharide; AA vs peptide proportions reversed on slide; luminal transferrin route outdated, hepcidin acts on ferroportin; intestinal calbindin is D9k; portal triad has the portal vein; CYP450 detox is zone 3; bile 10:3:1 is salts:phospholipid:cholesterol.
- 2026-12-10 — Batch 68: FMM4 Calcium-regulating hormones (F. Johnson: Ca/Pi pools, albumin/pH, excitability, hypo vs hyper table, CaSR, FHH, Mg²⁺, PTH actions, vitamin D/FGF23, PTH vs calcitriol vs calcitonin table, disorder lab table, calcitonin/MTC; SVG `kq-`), Pituitary gland (anatomy/sellar pearls, anterior vs posterior table, hormone families, hypothalamic factors, feedback localization table, GH/acromegaly, prolactin + hyperprolactinemia table, ADH disorders table, oxytocin/Ferguson; SVG `hq-` axes grid), Adrenal cortex (zones, steroidogenesis + CAH table, CBG, GR mechanism, cortisol effects table, 11β-HSD2, HPA/POMC/MC1R, Cushing localization table, Addison vs secondary table, aldosterone/SGK1, RAAS, renin-aldo patterns table, OMM; SVG `zq-` steroid pathway + CAH). Flags: hypercalcemia isn’t anti-arrhythmic; 25-OH-D usually low/normal in CKD; prolactin does have TRH stimulation and GH isn’t the only dual-control hormone; tropic vs trophic; glucocorticoids cause neutrophilia (not ↓ marrow release); PNMT = phenylethanolamine (not phentolamine); ovaries also make androgens; StAR vs desmolase rate-limiting reconciled.
- 2026-12-10 — Batch 69: FMM4 Endocrine pancreas (F. Johnson: GLUT/SGLT table, renal threshold, islet table, insulin synthesis/C-peptide/clearance, β-cell secretion, incretins/DPP-4, diabetes drug table, receptor signaling, insulin vs glucagon table, K⁺, proglucagon processing, somatostatin/amylin, T1 vs T2 table, OMM; SVG `bc-` β cell), Male sexual function (R. Johnson: Leydig synthesis, SHBG, HPG axis, hypogonadism table, T vs DHT vs E2 table, 5α-reductase, lifespan changes, puberty, testis/sperm/duct anatomy, semen, erection/emission/ejaculation + pharm table, OMM; SVG `tq-`), Female sexual function (F. Johnson: hormone table, steroidogenesis, two-cell table, E vs P table, SERM/drug table, GnRH/kisspeptin/inhibins, nine-event table, cycle pearls, contraception, disorders table, OMM; SVG `mc-` cycle hormone curves). Flags: renal glucose threshold ~180–200; slide-36 liver glucose/glycogen slips; proglucagon = differential processing not splicing; octreotide caveat in insulinoma; slide-15 typo (DHT); GnRH neurons not mainly arcuate (kisspeptin); estradiol closes epiphyses; eunuchoidism ≠ delayed puberty; sperm survive up to ~5 d; HSD17B3 is testicular; inhibin selective for FSH; estrogen 'CV protection' WHI caveat.
- 2026-12-10 — Batch 70: FMM4 Thyroid function (R. Johnson: anatomy/C cells/thyroglossal duct, synthesis steps + defects/drugs table, deiodinases, TBG/half-lives, TFT patterns table, nuclear receptor, systemic effects table hyper vs hypo, cardiac myocyte, disorders table, drug table, OMM; SVG `tf-` follicular cell). Pop Health Health Care Providers (Hall: FSMB 2024 workforce table, DOs, primary care 5 elements table, Starfield, teams, payment model table, DRG mechanism, EMR/APM burnout, NHE 2017, PCMH, scope of practice table, physician as agent; SVG `py-`). Systems of Care (Hall: hub-and-spoke, EMTALA table, four framework elements table, trauma levels, STEMI/stroke time targets, public health emergencies, equity, evidence table; SVG `sy-`). First Pop Health blocks; AI-people image slides skipped. Flags: TSH is from the anterior pituitary (slide 14); 'affinity' figures are half-lives (slide 23); adult cold/military thyroxine claim unsupported and thyroxine mislabeled T3 (slides 29–30); NHE data are 2017.
- 2026-12-10 — Batch 71: Pop Health Foundations of Population Health (Hall: PH vs pop health vs health care table, Winslow, kinds-of-medicine table, 6 pillars, levels of prevention + screening biases, history milestones table, PH 1.0/2.0/3.0 table, 10 essential services/core functions, three systems, collaborative practice, cultural competence/humility, LEARN/BATHE, interpreters, OMM; SVG `lw-`). Digital Health (Keel: technology table, AI vs augmented, prevention tools, digital equity, incidence/prevalence table + PPV, vital statistics, surveillance types, data sources, analytic cycle, care gaps, percentage points, responsible data use; SVG `ia-` bathtub + cycle). Behavior Change (Keel: approaches table, TTM stage table, stage-matching mechanism, MI skills + OARS/DARN-CAT, 5 As/5 Rs, OMM; SVG `yv-`). Flags: slide-23 prevalence example uses 50 cases but computes 250/10,000; slide-32 completion formula '+' should be '÷' (and 'HER' = EHR); ambivalence is contemplation, not precontemplation; person-first language for alcohol use disorder.
- 2026-12-11 — Batch 72: Pop Health Special Populations (Keel: HP2030 goals/priorities, equity-term table, health literacy + teach-back, adolescent data slides, causes of death, STI factors, suicide risk/protective/warning tables + clinical response (988, lethal means), Mississippi age/consent statutes + Title X, marriage ages, LGBTQI+ disparities/minority stress; SVG `mz-`). Environmental Health (Keel: air pollutant table, water, toxic substances table, children’s vulnerability, dose terms, graded/quantal/hormesis, routes/mechanisms, HP2030 EH objectives, environmental justice, disasters table, exposure assessment, hierarchy of controls, EPA/OSHA/NIOSH/SDWA/CAA table; SVG `dr-`). Health Care Payors (Keel: financing, ACA provisions, insurance terms + worked bill, Medicare parts table, ESRD, enrollment penalties, Medicaid/coverage gap, CHIP, VA/TRICARE/prison/workers’ comp/IHS; SVG `mk-`). Flags: 'race (biology)' (race is a social construct); Bhopal was 1984 not 1982; SDWA is 42 U.S.C. §300f; quantal curves are sigmoid, not linear; out-of-pocket/charity care are financing, not insurance; Medigap plans are lettered A–N.
- 2026-12-11 — Batch 73: Pop Health Osteopathic Medicine from a Population Health Perspective (Petree: DO vs MD table, related professions, OPP/OMM/OMT, tenets, TART, individual→population, upstream/downstream, Mr. M case, prevention levels with OMT, OMT barriers + solutions, settings, system shapes practice; SVG `up-`). Policy, Advocacy & Leadership (Hall: policy vs law, hierarchy, official/unofficial actors, MS bureaucracy/orgs, 5-step policy cycle, stakeholders, US spending/outcomes, policy variables, HP2030 358 objectives, federal roles, Iron Triangle vs Triple Aim/Quadruple Aim, ethics, culture; neutral summary of 2025–26 policy changes; SVG `pk-`). Injury & Violence Prevention (Hall: burden, Haddon energy model, MVC/falls/drowning/poisoning/burns/violence tables, SEM, strategies table, STEADI/car seats/naloxone/IPV screening, clinical workflow, SBIRT, fall case, OMM in osteoporosis; SVG `zv-`). Flags: ~224k deaths = unintentional only; poisoning is now #1 fatal unintentional mechanism; IPV is ~2 in 5 women / 1 in 4 men (not 1 in 3 for both). POP HEALTH complete.
- 2026-12-11 — **Full audit (211 blocks, 4,283 questions, 2,906 slides, 296 SVGs).** Added `tools/dump_blocks.mjs` + `tools/validate.py` (schema, node types, table shapes, slide files, SVG well-formedness and id/url refs, question structure, answer-key sanity from the per-choice explanations, formatting marks, manifest ↔ inventory). Every key re-checked: no mis-keyed answers found; 119 explanation/distractor-overlap flags and 16 multi-"Correct" flags reviewed by hand. Fixes: 13 SVGs with bare `&`/`<` or an unclosed `<g>` (blood-formation) made well-formed; 6 diagrams with clipped/overlapping labels (cardiac APs, GI slow waves, nephron legend + cortical label, junction title, MTHFR label); light-mode `--c3`/`--c5` darkened to green-700/amber-700 so coloured diagram text on pastel boxes is ≥4:1 (was 2.6–3.0); formatter now renders italic inside bold and `***bold italic***` (8 places showed raw asterisks); HLA `DRB1*15` → `DRB1∗15`; oral-GI viscerosomatic callout aligned to the OPP chart (small bowel T10–T11, duodenum T5–T9); 4 explanation rewordings (Hb curve "Right." → "Shifts the curve right.", etc.); orphan slide removed. App: stem highlighter no longer splits inside bold/decimals/abbreviations; timed clock uses wall time (keeps running while the phone is locked); practice builder intersects courses × systems; block page disables empty quizzes under Hide OMM and shows a retry if a block fails to load offline; Analytics due/forecast/missed follow Hide OMM; flagged count excludes hidden/stale ids; import restores theme correctly; slide alt text plain; slide cache 2000 → 4000 entries. Browser-tested: every block page in light and dark mode (console errors, all 2,906 slide images load, raw marks, overflow), a geometric text-contrast check of all 296 SVGs in both themes (0 below 3:1 after the colour fix), a label overlap/clipping scan plus 55 end-to-end flow checks (tutor/timed/auto-finish, SRS intervals, Hide OMM, exam filters, flags, reports, export/import, dark mode). Known, not changed: ~650 clinical stems are applied scenarios rather than full demographic/vitals vignettes (~200 with no patient, mostly Pop Health, genetics, ECG axis); 13 histology slides are 160–186 KB (recompressing lost detail).

## Lecture inventory

<!-- AUTO:START -->
**Total lectures: 212** · Completed: 211 · Pending: 1

| Course | Lectures | Done |
|---|---|---|
| anatomy | 52 | 52 |
| fmm1 | 35 | 35 |
| fmm2 | 35 | 35 |
| fmm3 | 32 | 32 |
| fmm4 | 24 | 23 |
| opp | 23 | 23 |
| pop-health | 11 | 11 |


### anatomy / back

- [x] `anatomy/back-region-correlations` — Back Region Correlations  
  <sub>Back Region Correlations with voice over.pptx</sub>
- [x] `anatomy/suboccipital-region` — Suboccipital region  
  <sub>Fall 2021 Suboccipital region (with voiceover).pptx</sub>
- [x] `anatomy/vertebral-column` — Vertebral Column  
  <sub>Fall 2021 Vertebral Column (with voiceover).pptx</sub>

### anatomy / embryology

- [x] `anatomy/introduction-to-human-development` — Introduction to Human Development  
  <sub>01EMB_Inroduction to Human Development..pptx</sub>
- [x] `anatomy/week-1` — Week 1  
  <sub>02EMB_Week  1..pptx</sub>
- [x] `anatomy/weeks-2-3` — Weeks 2-3  
  <sub>03EMB_Weeks 2-3..pptx</sub>
- [x] `anatomy/weeks-3-8` — Weeks 3-8  
  <sub>04EMB_Weeks 3-8..pptx</sub>
- [x] `anatomy/3rd-month-to-birth-fetus-and-placenta` — 3rd Month to Birth fetus and placenta  
  <sub>05EMB_3rd Month to Birth_fetus and placenta..pptx</sub>
- [x] `anatomy/birth-defects-and-prenatal-diagnosis` — Birth Defects and Prenatal Diagnosis  
  <sub>06EMB_Birth Defects and Prenatal Diagnosis..pptx</sub>
- [x] `anatomy/development-of-face-palate-nasal-cavities-ppt` — Development of face, palate & nasal cavities PPT  
  <sub>Development of face, palate & nasal cavities_PPT.pptx</sub>
- [x] `anatomy/development-of-the-cranium` — Development of the cranium  
  <sub>Development of the cranium.pptx</sub>
- [x] `anatomy/development-of-the-musculoskeletal-system-and-the-limbs` — Development of the Musculoskeletal System and the Limbs  
  <sub>Developmet of the Musculosketeal System and the Limbs.pptx</sub>
- [x] `anatomy/pharyngeal-arches-development-of-the-tongue-and-thyroid` — Pharyngeal Arches, Development of the Tongue and Thyroid  
  <sub>Pharyngeal Arches, Development of the Tongue and Thyroid.pptx</sub>

### anatomy / head-neck

- [x] `anatomy/neck-fascial-organization-posterior-triangle` — Neck-Fascial Organization & Posterior Triangle  
  <sub>01&02 Neck-Fascial Organization & Posterior riangle (with voiceover).pptx</sub>
- [x] `anatomy/neck-anterior-triangle` — Neck-Anterior Triangle  
  <sub>03 Neck-Anterior Triangle (with voiceover).pptx</sub>
- [x] `anatomy/neck-great-vs-prevertebral-ms` — Neck-Great Vs & Prevertebral Ms  
  <sub>04 Neck-Great Vs & Prevertebral Ms (with voiceover).pptx</sub>
- [x] `anatomy/skull-cervical-vertebrae-cranial-nerves` — Skull, Cervical Vertebrae & Cranial Nerves Overview  
  <sub>OMS MSK An Overview on the Anatomy of the Skull, Cervical Vertebrae and Cranial nerves (With Voiceover).pptx</sub>
- [x] `anatomy/scalp-face-and-parotid` — Scalp, Face and parotid  
  <sub>Scalp, Face and parotid (with voice over).pptx</sub>
- [x] `anatomy/temporal-infratemporal-and-pterygopalatine-fossae` — Temporal, Infratemporal and Pterygopalatine fossae  
  <sub>Temporal, Infratemporal and Pterygopalatine fossae (with voiceover).pptx</sub>

### anatomy / intro

- [x] `anatomy/introduction-to-medical-imaging` — Introduction to medical imaging  
  <sub>Fall 2021 Introduction to medical imaging (with voiceover) (2).pptx</sub>
- [x] `anatomy/general-introduction-to-anatomy` — General Introduction to Anatomy  
  <sub>OMS1 General Introduction to Anatomy.pptx</sub>
- [x] `anatomy/overview-of-system-based-anatomy` — Overview of System-Based Anatomy  
  <sub>OMS1 Overview of system-based Anatomy.pptx</sub>

### anatomy / lower-limb

- [x] `anatomy/lower-limb-organization` — Lower Limb Organization  
  <sub>01_LowerLimbOrganization (with voiceover) (1).pptx</sub>
- [x] `anatomy/anterior-compartment-of-the-thigh` — Anterior Compartment of The Thigh  
  <sub>02_Anterior Compartment of The Thigh (with voiceover).pptx</sub>
- [x] `anatomy/medial-compartment-of-the-thigh` — Medial Compartment of The Thigh  
  <sub>03_Medial Compartment of The Thigh (with voiceover).pptx</sub>
- [x] `anatomy/gluteal-region` — Gluteal Region  
  <sub>04_Gluteal Region (with voiceover).pptx</sub>
- [x] `anatomy/posterior-thigh-popliteal-fossa` — Posterior Thigh Popliteal Fossa  
  <sub>05_PosteriorThighPoplitealFossa (with voiceover).pptx</sub>
- [x] `anatomy/posterior-leg` — Posterior Leg  
  <sub>06_PosteriorLeg (with voiceover).pptx</sub>
- [x] `anatomy/sole-of-foot` — Sole Of Foot  
  <sub>07_SoleOfFoot (with voiceover).pptx</sub>
- [x] `anatomy/anterior-lateral-leg-and-dorsum-foot` — Anterior&Lateral Leg And Dorsum Foot  
  <sub>08_Anterior&LateralLegAndDorsumFoot (with voiceover).pptx</sub>
- [x] `anatomy/hip-joint` — Hip Joint  
  <sub>09_Hip Joint (with voiceover).pptx</sub>
- [x] `anatomy/knee-joint` — Knee Joint  
  <sub>10_KneeJoint (with voiceover).pptx</sub>
- [x] `anatomy/ankle-foot-joints` — Ankle&Foot Joints  
  <sub>11_Ankle&FootJoints (with voiceover).pptx</sub>

### anatomy / trunk

- [x] `anatomy/thoracic-wall` — Thoracic Wall  
  <sub>01 Thoracic Wall_ PPT (with voiceover) (1).pptx</sub>
- [x] `anatomy/bony-pelvis` — Bony Pelvis, Joints & Supporting Ligaments  
  <sub>ANATOMY OF BONY PELVIS, JOINTS, AND SUPPORTING LIGAMENTS (WITH VOICEOVER).pptx</sub>
- [x] `anatomy/abdominal-wall-inguinal-canal-and-spermatic-cord` — Abdominal wall, Inguinal canal and spermatic cord  
  <sub>Abdominal wall, Inguinal canal and spermatic cord with (voice over).pptx</sub>
- [x] `anatomy/abdomen-introduction` — Abdomen introduction  
  <sub>CAI 2021 Abdomen introduction (with voiceover).pptx</sub>
- [x] `anatomy/perineum-part-1` — Perineum part 1  
  <sub>Perineum part 1 (with voiceover).pptx</sub>
- [x] `anatomy/perineum-part-2` — Perineum part 2  
  <sub>Perineum part 2 OMS (with voiceover).pptx</sub>
- [x] `anatomy/posterior-abdominal-wall-and-diaphragm` — Posterior Abdominal wall and Diaphragm  
  <sub>Posterior Abdominal wall and Diaphragm (with voiceover).pptx</sub>

### anatomy / upper-limb

- [x] `anatomy/upper-limb-intro` — Upper Limb Intro & Conceptual Overview  
  <sub>UE 01_IntroConceptualOverveiw (with voiceover).pptx</sub>
- [x] `anatomy/muscles-of-the-shoulder` — Muscles of The Shoulder  
  <sub>UE 02_Muscles of The Shoulder (with voiceover).pptx</sub>
- [x] `anatomy/pectoral-region-breast` — Pectoral Region & Breast  
  <sub>UE 03_Pectoral Region & Breast (with voiceover).pptx</sub>
- [x] `anatomy/joints-of-the-shoulder-region` — Joints of the shoulder region  
  <sub>UE 04_Joints of the shoulder region (with voiceover).pptx</sub>
- [x] `anatomy/axilla` — Axilla  
  <sub>UE 05_Axilla (with voiceover).pptx</sub>
- [x] `anatomy/brachial-plexus` — Brachial Plexus  
  <sub>UE 06_Brachial Plexus (with voiceover).pptx</sub>
- [x] `anatomy/arm-cubital-fossa` — Arm Cubital Fossa  
  <sub>UE 07_ArmCubitalFossa (with voiceover).pptx</sub>
- [x] `anatomy/anterior-forearm` — Anterior Forearm  
  <sub>UE 08_AnteriorForearm (with voiceover).pptx</sub>
- [x] `anatomy/palm` — Palm  
  <sub>UE 09_Palm (with voiceover).pptx</sub>
- [x] `anatomy/posterior-forearm-dorsal-hand` — Posterior Forearm Dorsal Hand  
  <sub>UE 10_PosteriorForearmDorsalHand (with voiceover) (1).pptx</sub>
- [x] `anatomy/upper-limb-joints` — Upper Limb Joints (Elbow, Wrist, Hand)  
  <sub>UE 11_Joints (with voiceover).pptx</sub>
- [x] `anatomy/understanding-peripheral-neuropathy-in-the-ue` — Understanding Peripheral Neuropathy in the UE  
  <sub>UE 12_Understanding Peripheral Neuropathy in the UE (with voiceover) (1).pptx</sub>

### fmm1 / biochemistry

- [x] `fmm1/clinical-correlations-glucose-metabolism-disorders-glycogen` — Clinical Correlations Glucose Metabolism Disorders & Glycogen Storage Diseases  
  <sub>Biochemistry.zip › Clinical Correlations Glucose Metabolism Disorders & Glycogen Storage Diseases (Wednesday, 8-12 11AM).pptx</sub>
- [x] `fmm1/enzyme-kinetics-and-regulation` — Enzyme- Kinetics and Regulation  
  <sub>Biochemistry.zip › Enzyme- Kinetics and Regulation (Wednesday, 8-5 10AM).pptx</sub>
- [x] `fmm1/fatty-acid-oxidation-disorders` — Fatty Acid Oxidation - disorders  
  <sub>Biochemistry.zip › Fatty Acid Oxidation - disorders (Wednesday 8-19 11AM).pptx</sub>
- [x] `fmm1/fatty-acid-oxidation-preparatory-lecture` — Fatty Acid Oxidation - preparatory lecture  
  <sub>Biochemistry.zip › Fatty Acid Oxidation - preparatory lecture DSR (Thursday, 8-13 9AM).pptx</sub>
- [x] `fmm1/fibrous-proteins` — Fibrous Proteins  
  <sub>Biochemistry.zip › Fibrous Proteins-DSR (Thursday, 8-13 8am).pptx</sub>
- [x] `fmm1/glucose-metabolism-1-hexose-metabolism` — Glucose Metabolism 1-Hexose Metabolism  
  <sub>Biochemistry.zip › Glucose Metabolism 1-Hexose Metabolism DSR (Thursday, 8-6 9AM).pptx</sub>
- [x] `fmm1/glucose-metabolism-2-ppp-and-gluconeogenesis` — Glucose Metabolism 2-PPP and Gluconeogenesis  
  <sub>Biochemistry.zip › Glucose Metabolism 2-PPP and Gluconeogenesis DSR (Monday, 8-10 9AM).pptx</sub>
- [x] `fmm1/glycogen-metabolism` — Glycogen Metabolism  
  <sub>Biochemistry.zip › Glycogen Metabolism DSR (Wednesday, 8-12 9AM).pptx</sub>
- [x] `fmm1/lsd-typical-clinical-presentations` — LSD typical clinical presentations  
  <sub>Biochemistry.zip › LSD typical clinical presentations (supplemental).pptx</sub>
- [x] `fmm1/lysosomal-storage-diseases` — Lysosomal Storage Diseases  
  <sub>Biochemistry.zip › Lysosomal Storage Diseases (Wednesday 8-19 9am).pptx</sub>
- [x] `fmm1/membrane-transport-disorders` — Membrane Transport Disorders  
  <sub>Biochemistry.zip › Membrane Transport Disorders- DSR (Wednesday 8-19 8am).pptx</sub>
- [x] `fmm1/metabolic-case-workshop-with-pedigrees` — Metabolic Case Workshop with pedigrees  
  <sub>Biochemistry.zip › Metabolic Case Workshop with pedigrees.pptx</sub>
- [x] `fmm1/feed-fast-cycle` — Regulation of Glucose Metabolism & the Feed-Fast Cycle  
  <sub>Biochemistry.zip › Regulation of Glucose Metabolism-Introduction to the Feed-Fast Cycle LG (Wednesday, 8-12 10AM).pptx</sub>
- [x] `fmm1/tca-and-ox-phos` — TCA and Ox Phos  
  <sub>Biochemistry.zip › TCA and Ox Phos- (Monday, 8-17 9am).pptx</sub>

### fmm1 / genetics

- [x] `fmm1/autosomal-inheritance` — Autosomal Inheritance  
  <sub>Genetics.zip › Autosomal Inheritance - Roark.pptx</sub>
- [x] `fmm1/developmental-genetics` — Developmental Genetics  
  <sub>Genetics.zip › Developmental Genetics - Roark.pptx</sub>
- [x] `fmm1/gene-regulation-epigenetics` — Gene Regulation and Epigenetics  
  <sub>Genetics.zip › Gene Regulation and Epigenetics  -  Roark.pptx</sub>
- [x] `fmm1/genetics-drill-session` — Genetics Drill Session  
  <sub>Genetics.zip › Genetics Drill Session.pdf</sub>
- [x] `fmm1/linkage-and-gene-mapping` — Linkage and Gene Mapping  
  <sub>Genetics.zip › Linkage and Gene Mapping -  EAR-1.pptx</sub>
- [x] `fmm1/pedigree-practice-problems` — Pedigree Practice Problems  
  <sub>Genetics.zip › Pedigree Practice Problems.pptx</sub>
- [x] `fmm1/population-genetics` — Population Genetics  
  <sub>Genetics.zip › Population Genetics - Roark.pptx</sub>
- [x] `fmm1/sex-linkage-and-non-traditional-inheritance` — Sex-Linkage and Non-traditional Inheritance  
  <sub>Genetics.zip › Sex-Linkage and Non-traditional Inheritance.pptx</sub>

### fmm1 / histology

- [x] `fmm1/cartilage-and-bone-histology` — Cartilage and Bone Histology  
  <sub>Histology.zip › Cartilage_and_Bone_Histology_Fall_2026_August_19_2pm.pdf</sub>
- [x] `fmm1/connective-tissue-histology` — Connective Tissue Histology  
  <sub>Histology.zip › Connective_Tissue_Histology_Fall_2026_August_13_11am.pptx</sub>
- [x] `fmm1/epithelium-histology-ii` — Epithelium Histology II  
  <sub>Histology.zip › Epithelium_Histology_II_Fall_2026_August_13_10am.pptx</sub>
- [x] `fmm1/epithelium-histology-i` — Epithelium Histology I  
  <sub>Histology.zip › Epithelium_Histology_I_Fall_2026_August_06_11am.pptx</sub>
- [x] `fmm1/introduction-to-histology` — Introduction to Histology  
  <sub>Histology.zip › Introduction_to_Histology_Fall_2026_August_06_10am.pptx</sub>
- [x] `fmm1/muscle-histology` — Muscle Histology  
  <sub>Histology.zip › Muscle_Histology_Fall_2026_August_19_3pm.pdf</sub>

### fmm1 / physiology

- [x] `fmm1/intro-to-regulatory-systems-fluid-compartments` — Intro to regulatory systems, fluid compartments  
  <sub>Physiology.zip › PHY#1 - Intro to regulatory systems, fluid compartments Fall 2026.pptx</sub>
- [x] `fmm1/transmembrane-signaling-cell-membrane-transport` — Transmembrane signaling, cell membrane transport  
  <sub>Physiology.zip › PHY#2 - Transmembrane signaling, cell membrane transport Fall 2026.pptx</sub>
- [x] `fmm1/resting-membrane-potential-excitable-membranes` — Resting membrane potential, excitable membranes  
  <sub>Physiology.zip › PHY#3 - Resting membrane potential, excitable membranes Fall 2026 DSR.pptx</sub>
- [x] `fmm1/autonomic-nervous-system` — Autonomic Nervous System  
  <sub>Physiology.zip › PHY#5 -  Autonomic Nervous System.pptx</sub>
- [x] `fmm1/skeletal-muscle` — Skeletal muscle  
  <sub>Physiology.zip › PHY#6 - Skeletal muscle Fall 2026.pptx</sub>
- [x] `fmm1/smooth-muscle` — Smooth muscle  
  <sub>Physiology.zip › PHY#7 - Smooth muscle DSR OMS Fall 2026.pptx</sub>
- [x] `fmm1/visceral-autonomic-nervous-system-overview` — Visceral (autonomic) nervous system overview  
  <sub>Physiology.zip › Visceral (autonomic) nervous system overview (Wednesday 8-19 1pm).pptx</sub>

### fmm2 / biochemistry

- [x] `fmm2/coagulation-fibrinolysis-1` — Coagulation and Fibrinolysis 1  
  <sub>Biochemistry.zip › Coagulation and Fibrinolysis1 FA26 CANVAS.pptx</sub>
- [x] `fmm2/coagulation-fibrinolysis-2` — Coagulation and Fibrinolysis 2  
  <sub>Biochemistry.zip › Coagulation and Fibrinolysis2 FA26 CANVAS.pptx</sub>
- [x] `fmm2/coagulation-case-book-with-clinical-pearls` — Coagulation case book with clinical pearls  
  <sub>Biochemistry.zip › Coagulation case book with clinical pearls.pdf</sub>
- [x] `fmm2/diet-cardiovascular-risk` — Diet & Cardiovascular Risk  
  <sub>Biochemistry.zip › Diet & Cardiovascular Risk DSR (Wednesday, 9-2 8AM).pptx</sub>
- [x] `fmm2/lipoprotein-metabolism-disorders-i` — Lipoprotein Metabolism Disorders I  
  <sub>Biochemistry.zip › Lipoprotein Metabolism Disorders I (Monday, 8-31 8AM).pptx</sub>
- [x] `fmm2/lipoprotein-metabolism-disorders-ii` — Lipoprotein Metabolism Disorders II  
  <sub>Biochemistry.zip › Lipoprotein Metabolism Disorders II (Monday, 8-31 9AM).pptx</sub>
- [x] `fmm2/oxidative-stress` — Oxidative Stress  
  <sub>Biochemistry.zip › Oxidative Stress- (Wednesday 8-26 8am).pptx</sub>

### fmm2 / genetics

- [x] `fmm2/cytogenetics` — Cytogenetics  
  <sub>Genetics.zip › Cytogenetics.pptx</sub>
- [x] `fmm2/multifactorial-inheritance` — Multifactorial Inheritance  
  <sub>Genetics.zip › Multifactorial Inheritance - Roark.pptx</sub>

### fmm2 / histology

- [x] `fmm2/blood-formation-histology` — Blood Formation Histology  
  <sub>Histology.zip › Blood_Formation_Histology_(Thursday 9-10 10am)</sub>
- [x] `fmm2/blood-histology` — Blood Histology  
  <sub>Histology.zip › Blood_Histology_Fall_2026_August_27_11am.pdf</sub>
- [x] `fmm2/cardiovascular-histology` — Cardiovascular Histology  
  <sub>Histology.zip › Cardiovascular_Histology_(Thursday 9-10 11am)</sub>
- [x] `fmm2/lymphoid-immune-histology` — Lymphoid Immune Histology  
  <sub>Histology.zip › Lymphoid_Immune_Histology_Fall_2026_September_24_9am.pdf</sub>
- [x] `fmm2/nervous-tissue-histology` — Nervous Tissue Histology  
  <sub>Histology.zip › Nervous_Tissue_Histology_Fall_2026_August_27_10am (1).pdf</sub>
- [x] `fmm2/skin-histology` — Skin Histology  
  <sub>Histology.zip › Skin_Histology_Fall_2026_September_24_10am (1).pdf</sub>

### fmm2 / physiology

- [x] `fmm2/cv-curve-lab` — CV Curve Lab  
  <sub>Physiology.zip › CV Curve Lab SG.pptx</sub>
- [x] `fmm2/cardiac-and-vascular-curves` — Cardiac and Vascular Curves  
  <sub>Physiology.zip › Cardiac and Vascular Curves.pptx</sub>
- [x] `fmm2/cardiac-cycle` — Cardiac cycle  
  <sub>Physiology.zip › Cardiac cycle.pptx</sub>
- [x] `fmm2/cardiac-force-frank-starling-and-contractility` — Cardiac force Frank-Starling and contractility  
  <sub>Physiology.zip › Cardiac force Frank-Starling and contractility.pptx</sub>
- [x] `fmm2/ecg-axis-explanation` — ECG axis explanation  
  <sub>Physiology.zip › ECG axis explanation.pptx</sub>
- [x] `fmm2/factors-that-affect-cardiac-contractility` — Factors that affect cardiac contractility  
  <sub>Physiology.zip › Factors that affect cardiac contractility.pptx</sub>
- [x] `fmm2/microcirculation-lymphatics` — Microcirculation & Lymphatics  
  <sub>Physiology.zip › Microcirculation & Lymphatics 2026.pptx</sub>
- [x] `fmm2/the-arterial-system` — The arterial system  
  <sub>Physiology.zip › PHY#10- The arterial system 2026.pptx</sub>
- [x] `fmm2/cardiac-muscle` — Cardiac muscle  
  <sub>Physiology.zip › PHY#13 - Cardiac muscle Fall 2026 DSR.pptx</sub>
- [x] `fmm2/regulation-of-the-peripheral-circulation-intrinsic-control` — Regulation of the Peripheral Circulation - Intrinsic control  
  <sub>Physiology.zip › PHY#14 - Regulation of the Peripheral Circulation - Intrinsic control 2026.pptx</sub>
- [x] `fmm2/regulation-of-the-peripheral-circulation-extrinsic-control` — Regulation of the Peripheral Circulation - extrinsic control  
  <sub>Physiology.zip › PHY#15 - Regulation of the Peripheral Circulation - extrinsic control 2026.pptx</sub>
- [x] `fmm2/cardiac-action-potentials` — Cardiac action potentials  
  <sub>Physiology.zip › PHY#16 - Cardiac action potentials Fall 2026.pptx</sub>
- [x] `fmm2/ecg-approach-to-analysis` — ECG approach to analysis  
  <sub>Physiology.zip › PHY#20 - ECG approach to analysis.pptx</sub>
- [x] `fmm2/overview-of-the-cardiovascular-system` — Overview of the Cardiovascular System  
  <sub>Physiology.zip › PHY#8 - Overview  of the Cardiovascular System.pptx</sub>
- [x] `fmm2/hemodynamics` — Hemodynamics  
  <sub>Physiology.zip › PHY#9 - Hemodynamics 2026.pptx</sub>
- [x] `fmm2/introduction-to-ecg-revised` — Introduction to ECG revised  
  <sub>Physiology.zip › PHY^N19 - Introduction to ECG Fall 2026 revised.pptx</sub>
- [x] `fmm2/pressure-volume-loops` — Pressure volume loops  
  <sub>Physiology.zip › Pressure volume loops.pptx</sub>
- [x] `fmm2/renin-angiotensin-system` — Renin Angiotensin System  
  <sub>Physiology.zip › Renin Angiotensin System.pptx</sub>
- [x] `fmm2/special-circulations` — Special circulations  
  <sub>Physiology.zip › Special circulations.pptx</sub>
- [x] `fmm2/venous-system` — Venous System  
  <sub>Physiology.zip › Venous System 2026.pptx</sub>

### fmm3 / biochemistry

- [x] `fmm3/abg-analysis` — ABG Analysis  
  <sub>Biochemistry.zip › ABG_Analysis.pdf</sub>
- [x] `fmm3/acidoses-and-alkaloses` — Acidoses and alkaloses  
  <sub>Biochemistry.zip › Acidoses and alkaloses LG (10-22 11am).pptx</sub>
- [x] `fmm3/amino-acid-metabolism` — Amino Acid Metabolism  
  <sub>Biochemistry.zip › Amino Acid Metabolism DSR (10-6 8am).pptx</sub>
- [x] `fmm3/erythrocyte-metabolism` — Erythrocyte metabolism  
  <sub>Biochemistry.zip › Erythrocyte metabolism LG (Monday, 10-5 10AM).pptx</sub>
- [x] `fmm3/hb-and-o-transport` — Hb and O Transport  
  <sub>Biochemistry.zip › Hb and O Transport DSR (Monday, 9-28 8AM.pptx</sub>
- [x] `fmm3/heme-metabolism` — Heme metabolism  
  <sub>Biochemistry.zip › Heme metabolism F26 CANVAS.pptx</sub>
- [x] `fmm3/hemoglobinopathies` — Hemoglobinopathies  
  <sub>Biochemistry.zip › Hemoglobinapathies LG (Monday, 9-28 9AM).pptx</sub>
- [x] `fmm3/iron-and-copper-metabolism` — Iron and copper metabolism  
  <sub>Biochemistry.zip › Iron and copper metabolism F26 CANVAS.pptx</sub>
- [x] `fmm3/nitrogen-metabolism` — Nitrogen metabolism  
  <sub>Biochemistry.zip › Nitrogen metabolism DSR (Wednesday 9-30 10am).pptx</sub>
- [x] `fmm3/nitrogen-metabolism-disorders` — Nitrogen metabolism disorders  
  <sub>Biochemistry.zip › Nitrogen metabolism disorders CANVAS.pptx</sub>
- [x] `fmm3/nucleotide-metabolism` — Nucleotide Metabolism  
  <sub>Biochemistry.zip › Nucleotide Metabolism - FA26.pptx</sub>
- [x] `fmm3/single-carbon-metabolism` — Single Carbon Metabolism  
  <sub>Biochemistry.zip › Single Carbon Metabolism LG (10-12 9am).pptx</sub>

### fmm3 / genetics

- [x] `fmm3/hemoglobin-disorder` — Hemoglobin Disorder  
  <sub>Hemoglobin Disorder (Genetics) (1).pptx</sub>

### fmm3 / histology

- [x] `fmm3/liver-pancreas-histology` — Liver Pancreas Histology  
  <sub>Histology.zip › Liver_Pancreas_Histology_Fall_2026_October_15_10am.pdf</sub>
- [x] `fmm3/oral-gi-histology` — Oral GI Histology  
  <sub>Histology.zip › Oral_GI_Histology_Fall_2026_October_01_9am.pdf</sub>
- [x] `fmm3/respiratory-histology` — Respiratory Histology  
  <sub>Histology.zip › Respiratory_Histology_Fall_2026_October_01_8am.pdf</sub>
- [x] `fmm3/urinary-histology` — Urinary Histology  
  <sub>Histology.zip › Urinary_Histology_Fall_2026_October_15_11am.pdf</sub>

### fmm3 / physiology

- [x] `fmm3/urinary-tract-overview-functional-anatomy-of-the-kidneys` — Urinary tract overview Functional anatomy of the kidneys  
  <sub>Physiology.zip › L#31 Urinary tract overviewFunctional anatomy of the kidneys .pptx</sub>
- [x] `fmm3/assessment-of-renal-function-clearance-and-gfr` — Assessment of renal function - clearance and GFR  
  <sub>Physiology.zip › L#32 Assessment of renal function - clearance and GFR .pptx</sub>
- [x] `fmm3/renal-blood-flow` — Renal blood flow  
  <sub>Physiology.zip › L#33 Renal blood flow.pptx</sub>
- [x] `fmm3/tubular-functions-2` — Tubular functions 2  
  <sub>Physiology.zip › L#34 (2) - Tubular functions 2 (1).pptx</sub>
- [x] `fmm3/tubular-functions-i` — Tubular functions I  
  <sub>Physiology.zip › L#34 - Tubular functions I.pptx</sub>
- [x] `fmm3/control-of-extracellular-volume` — Control of extracellular volume  
  <sub>Physiology.zip › L#35 -Control of extracellular volume.pptx</sub>
- [x] `fmm3/control-of-extracellular-osmolarity` — Control of extracellular osmolarity  
  <sub>Physiology.zip › L#36- Control of extracellular osmolarity.pptx</sub>
- [x] `fmm3/potassium-and-magnesium-homeostasis` — Potassium and magnesium homeostasis  
  <sub>Physiology.zip › L#37 - Potassium and magnesium homeostasis.pptx</sub>
- [x] `fmm3/calcium-and-phosphate-homeostasis` — Calcium and phosphate homeostasis  
  <sub>Physiology.zip › L#38 - Calcium and phosphate homeostasis.pptx</sub>
- [x] `fmm3/ventilation-v-perfusion-q-relationships` — Ventilation (V) -perfusion (Q) relationships  
  <sub>Physiology.zip › PHY L#29 - Ventilation (V) -perfusion (Q) relationships Fall 2026.pptx</sub>
- [x] `fmm3/diffusion-gas-transport-and-control-of-breathing` — Diffusion, gas transport and control of breathing  
  <sub>Physiology.zip › PHY L#30 - Diffusion, gas transport and control of breathing Fall 2026.pptx</sub>
- [x] `fmm3/lung-volumes-and-alveolar-ventilation` — Lung volumes and alveolar ventilation  
  <sub>Physiology.zip › PHY#26 - Lung volumes and alveolar ventilation Fall 2026.pptx</sub>
- [x] `fmm3/mechanics-i-and-ii-respiratory-pressures-and-elastic-propert` — Mechanics I and II - respiratory pressures and elastic properties  
  <sub>Physiology.zip › PHY#27 - Mechanics I and II - respiratory pressures and elastic properties Fall 2026.pptx</sub>
- [x] `fmm3/mechanics-iii-airway-resistance-and-work-of-breathing` — Mechanics III - Airway resistance and work of breathing  
  <sub>Physiology.zip › PHY#28 - Mechanics III - Airway resistance and work of breathing Fall 2026.pptx</sub>
- [x] `fmm3/renal-regulation-of-acid-base-balance` — Renal regulation of acid-base balance  
  <sub>Physiology.zip › PHY#39 - Renal regulation of acid-base balance Fall 2026.pptx</sub>

### fmm4 / biochemistry

- [ ] `fmm4/alcohol-metabolism` — Alcohol metabolism  
  <sub>Biochemistry.zip › Alcohol metabolism (Wednesday 11-4 11am).pptx</sub>
- [x] `fmm4/biosynthesis-of-fats-membrane-lipids-eicosanoids` — Biosynthesis of fats, membrane lipids, eicosanoids  
  <sub>Biochemistry.zip › DSR- Biosynthesis of fats, membrane lipids, eicosanoids (Monday 11-9 8am).pptx</sub>
- [x] `fmm4/mississippi-newborn-screen` — Mississippi newborn screen  
  <sub>Biochemistry.zip › DSR-Mississippi newborn screen (Wednesday 11-11 8am).pptx</sub>
- [x] `fmm4/micronutrients-1` — Micronutrients 1  
  <sub>Biochemistry.zip › DSR_Micronutrients_1_(Monday 11-2 8am).pptx</sub>
- [x] `fmm4/micronutrients-2` — Micronutrients 2  
  <sub>Biochemistry.zip › DSR_Micronutrients_2_(Monday 11-2 9am).pptx</sub>
- [x] `fmm4/micronutrients-3` — Micronutrients 3  
  <sub>Biochemistry.zip › DSR_Micronutrients_3_(Wednesday 11-4 8am).pptx</sub>
- [x] `fmm4/micronutrients-4` — Micronutrients 4  
  <sub>Biochemistry.zip › Micronutrients_4_(Wednesday 11-4 9am).pptx</sub>

### fmm4 / histology

- [x] `fmm4/endocrine-histology` — Endocrine Histology  
  <sub>Histology.zip › Endocrine_Histology_Fall_2026_October_29_10am.pdf</sub>
- [x] `fmm4/female-pregnancy-histology` — Female Pregnancy Histology  
  <sub>Histology.zip › Female_Pregnancy_Histology_Fall_2026_November_12_10am_11am.pdf</sub>
- [x] `fmm4/male-histology` — Male Histology  
  <sub>Histology.zip › Male_Histology_Fall_2026_October_29_11am.pptx</sub>

### fmm4 / physiology

- [x] `fmm4/endocrine-overview` — Endocrine overview  
  <sub>Physiology.zip › Endocrine overview.pptx</sub>
- [x] `fmm4/gi-tract-overview-and-regulation-of-gi-functions` — GI tract overview and regulation of GI functions  
  <sub>Physiology.zip › PHY#40 - GI tract overview and regulation of GI functions.pptx</sub>
- [x] `fmm4/gastrointestinal-motility` — Gastrointestinal motility  
  <sub>Physiology.zip › PHY#41 - Gastrointestinal motility - Fall 2026.pptx</sub>
- [x] `fmm4/gastrointestinal-secretions` — Gastrointestinal secretions  
  <sub>Physiology.zip › PHY#42 - Gastrointestinal secretions - Fall 2026.pptx</sub>
- [x] `fmm4/pancreatic-and-bile-secretions` — Pancreatic and bile secretions  
  <sub>Physiology.zip › PHY#43 - Pancreatic and bile secretions Fall 2026.pptx</sub>
- [x] `fmm4/digestion-and-absorption` — Digestion and absorption  
  <sub>Physiology.zip › PHY#44 - Digestion and absorption - Fall 2026.pptx</sub>
- [x] `fmm4/liver-functions` — Liver functions  
  <sub>Physiology.zip › PHY#45 - Liver functions - Fall 2026.pptx</sub>
- [x] `fmm4/calcium-regulating-hormones` — Calcium regulating hormones  
  <sub>Physiology.zip › PHY#47 - Calcium regulating hormones Fall 2026.pptx</sub>
- [x] `fmm4/pituitary-gland` — Pituitary gland  
  <sub>Physiology.zip › PHY#48 - Pituitary gland Fall 2026.pptx</sub>
- [x] `fmm4/adrenal-cortex` — Adrenal cortex  
  <sub>Physiology.zip › PHY#49 -  Adrenal cortex Fall 2026.pptx</sub>
- [x] `fmm4/endocrine-pancreas` — Endocrine pancreas  
  <sub>Physiology.zip › PHY#50 - Endocrine pancreas - Fall 2026.pptx</sub>
- [x] `fmm4/endocrine-regulation-of-male-sexual-function` — Endocrine regulation of male sexual function  
  <sub>Physiology.zip › PHY#52 Endocrine regulation of male sexual function.pptx</sub>
- [x] `fmm4/endocrine-regulation-of-female-sexual-function` — Endocrine regulation of female sexual function  
  <sub>Physiology.zip › PHY#53 - Endocrine regulation of femal sexual function Fall 2026.pptx</sub>
- [x] `fmm4/thyroid-function` — Thyroid function  
  <sub>Physiology.zip › Thyroid function.pptx</sub>

### opp / articulatory-lymphatics

- [x] `opp/articulatory-cervical-thoracic-lumbar` — Articulatory - Cervical, Thoracic & Lumbar  
  <sub>F26 Articulatory - Cervical, Thoracic and Lumbar -Updated-1-1-1 (1).pptx</sub>
- [x] `opp/lymphatics` — Lymphatics  
  <sub>KMP - Lymphatics (1).pptx</sub>

### opp / foundations

- [x] `opp/22-things` — 22 Things to Know Now and Forever  
  <sub>22 Things to Know Now and Forever OPP.pdf</sub>
- [x] `opp/spinal-biomechanics-thoracic-lumbar` — Intro to Spinal Biomechanics - Thoracic & Lumbar  
  <sub>F26 Intro to Spinal Biomechanics - Thoracic and Lumbar Regions EBW.pptx</sub>
- [x] `opp/philosophy-of-osteopathic-medicine` — Philosophy of Osteopathic Medicine  
  <sub>F26 Philosophy of Osteopathic Medicine - TW.pptx</sub>
- [x] `opp/sequencing-a-treatment-using-agr` — Sequencing a Treatment Using AGR  
  <sub>F26 Sequencing a Treatment Using AGR - EW.pptx</sub>
- [x] `opp/physiology-of-omt` — Physiology of OMT  
  <sub>KMP26 - Physiology of OMT.pptx</sub>
- [x] `opp/opp-omt-or-omm` — OPP, OMT or OMM  
  <sub>OPP, OMT or OMM.pdf</sub>
- [x] `opp/palpation-of-landmarks` — Palpation of Landmarks  
  <sub>Palpation of Landmarks F26.pptx</sub>
- [x] `opp/postural-exam` — Postural Exam  
  <sub>Postural Exam F26 - EW .pptx</sub>
- [x] `opp/somatic-dysfunction` — Somatic Dysfunction  
  <sub>Somatic Dysfunction F26.pptx</sub>

### opp / mfr-soft-tissue

- [x] `opp/cervical-mfr-and-st` — Cervical MFR and ST  
  <sub>Cervical MFR and ST F26.pptx</sub>
- [x] `opp/mfr-lumbosacral` — MFR- Lumbosacral  
  <sub>F26 MFR- Lumbosacral .pptx</sub>
- [x] `opp/mfr-thoracic-and-lumbar` — MFR- Thoracic and Lumbar  
  <sub>F26 MFR- Thoracic and Lumbar  (3).pptx</sub>
- [x] `opp/principles-of-myofascial-release-mfr` — Principles of Myofascial Release (MFR)  
  <sub>F26 Principles of Myofascial Release (MFR).pptx</sub>
- [x] `opp/soft-tissue-thoracic-and-lumbar` — Soft Tissue- Thoracic and Lumbar  
  <sub>F26 Soft Tissue- Thoracic and Lumbar .pptx</sub>
- [x] `opp/ue-mfr-and-st` — UE MFR and ST  
  <sub>UE MFR and ST.pptx</sub>

### opp / muscle-energy

- [x] `opp/met-lower-extremity` — MET Lower Extremity  
  <sub>F26 - MET Lower Extremity - TW.pptx</sub>
- [x] `opp/history-and-principles-of-muscle-energy-and-thoracic-met` — History and Principles of Muscle Energy and Thoracic MET  
  <sub>F26 History and Principles of Muscle Energy and Thoracic MET - EW.pptx</sub>
- [x] `opp/met-lumbar` — MET Lumbar  
  <sub>KMP - MET Lumbar-1 (1).pptx</sub>
- [x] `opp/rib-diagnosis-and-muscle-energy-technique` — Rib Diagnosis and Muscle Energy Technique  
  <sub>KMP - Rib Diagnosis and Muscle Energy Technique (1).pptx</sub>
- [x] `opp/met-upper-extremity-spencer` — Muscle Energy Upper Extremity & Spencer Technique  
  <sub>Muscle Energy Upper Extremity and Spencer Technique-1 (1).pptx</sub>
- [x] `opp/cervical-met` — Cervical MET  
  <sub>S26 Cervical MET Canvas (1).pptx</sub>

### pop-health / pop-health

- [x] `pop-health/hall-health-care-providers` — Hall Health Care Providers  
  <sub>Hall Health Care Providers - Reference.pptx</sub>
- [x] `pop-health/hall-soc-reference` — Hall SOC Reference  
  <sub>Hall SOC Reference.pptx</sub>
- [x] `pop-health/foundations-of-population-health-and-osteopathic-perspective` — Foundations of Population Health and Osteopathic Perspective  
  <sub>Lesson 2, Part 1_Foundations of Population Health and Osteopathic Perspective_Reference Version.pptx</sub>
- [x] `pop-health/digital-health-data-and-population-analytics` — Digital Health, Data, and Population Analytics  
  <sub>Module 13 - Digital Health, Data, and Population Analytics - slide deck.pptx</sub>
- [x] `pop-health/behavior-change` — Behavior Change  
  <sub>Module 3 - Behavior Change - slide deck.pptx</sub>
- [x] `pop-health/special-populations` — Special Populations  
  <sub>Module 5 - Special Populations - slide deck.pptx</sub>
- [x] `pop-health/environmental-health` — Environmental Health  
  <sub>Module 6 - Environmental Health - slide deck.pptx</sub>
- [x] `pop-health/health-care-payors` — Health Care Payors  
  <sub>Module 9 - Health Care Payors - slide deck.pptx</sub>
- [x] `pop-health/osteopathic-medicine-from-a-population-health-perspective` — Osteopathic Medicine from a Population Health Perspective  
  <sub>Osteopathic Medicine from a Population Health Perspective.pptx</sub>
- [x] `pop-health/policy-advocacy-and-population-health-leadership` — Policy, Advocacy, and Population Health Leadership  
  <sub>PPT Policy, Advocacy, and Population Health Leadership.pptx</sub>
- [x] `pop-health/injury-and-violence-prevention` — Injury and Violence Prevention  
  <sub>Week 3, Module 4, Injury and Violence Prevention, Dr Hall.pptx</sub>
<!-- AUTO:END -->

- 2026-12-16 — Slide images: Retry now forces a real refetch (`?r=N`, stripped from the service-worker cache key), and a failed image is diagnosed (offline / Netlify sign-in required / 404 / unreachable) with a matching message. Cause of the user's blank slides on 2026-12-16: the whole site sits behind Netlify team login (SSO, all deploys); the installed iPhone app had a cached app shell but no valid login, so every not-yet-cached slide got a 401.
- 2026-12-16 — **Moved hosting to GitHub Pages** at the user's request (repo made public, user's choice): Vite `base` from `PAGES_BASE`, router `basename`, manifest `start_url`/`scope` and icons relative to base, service-worker slide route as a RegExp (functions can't see `base`), `dist/404.html` = `index.html` for deep links, Pages workflow on push to `main`. Netlify builds skipped via `ignore = "exit 0"`. Progress is per-site (localStorage), so the user must Export a backup from the old Netlify app and Import it in the new one.
