// Registry of courses and finished lecture blocks.
// To add a lecture: create src/data/blocks/<course>/<slug>.js and add one entry to BLOCKS.
// The id must match the lecture's id in inventory.js (run tools/inventory.py).

export const COURSES = [
  {
    id: 'anatomy',
    title: 'Anatomy',
    accent: 'bg-rose-500',
    groups: [
      { id: 'intro', title: 'Intro & Imaging' },
      { id: 'back', title: 'Back & Vertebral Column' },
      { id: 'upper-limb', title: 'Upper Limb' },
      { id: 'lower-limb', title: 'Lower Limb' },
      { id: 'trunk', title: 'Thorax, Abdomen, Pelvis & Perineum' },
      { id: 'head-neck', title: 'Head & Neck' },
      { id: 'embryology', title: 'Embryology' },
    ],
  },
  ...['fmm1', 'fmm2', 'fmm3', 'fmm4'].map((id, i) => ({
    id,
    title: `FMM ${i + 1}`,
    accent: ['bg-sky-500', 'bg-indigo-500', 'bg-violet-500', 'bg-fuchsia-500'][i],
    groups: [
      { id: 'biochemistry', title: 'Biochemistry' },
      { id: 'genetics', title: 'Genetics' },
      { id: 'histology', title: 'Histology' },
      { id: 'physiology', title: 'Physiology' },
    ],
  })),
  {
    id: 'opp',
    title: 'OPP',
    accent: 'bg-teal-500',
    groups: [
      { id: 'foundations', title: 'Foundations & Diagnosis' },
      { id: 'mfr-soft-tissue', title: 'Myofascial Release & Soft Tissue' },
      { id: 'muscle-energy', title: 'Muscle Energy' },
      { id: 'articulatory-lymphatics', title: 'Articulatory & Lymphatics' },
    ],
  },
  {
    id: 'pop-health',
    title: 'Population Health',
    accent: 'bg-amber-500',
    groups: [{ id: 'pop-health', title: 'Population Health' }],
  },
]

export const SYSTEMS = [
  'Musculoskeletal',
  'Nervous',
  'Cardiovascular',
  'Respiratory',
  'Renal & Urinary',
  'Gastrointestinal',
  'Endocrine',
  'Reproductive',
  'Blood & Lymphatic',
  'Integumentary',
  'Foundations (Biochem/Genetics/Cell)',
  'Population Health & Ethics',
]

export const BLOCKS = [
  {
    id: 'anatomy/axilla',
    course: 'anatomy',
    group: 'upper-limb',
    title: 'Axilla',
    lecturer: 'Kamal Abouzaid, MD, PhD',
    source: 'ANATOMY/UE 05_Axilla (with voiceover).pptx',
    systems: ['Musculoskeletal', 'Cardiovascular', 'Blood & Lymphatic'],
    discipline: 'Gross Anatomy',
    added: '2026-12-08',
    load: () => import('./blocks/anatomy/axilla.js'),
  },
  {
    id: 'anatomy/arm-cubital-fossa',
    course: 'anatomy',
    group: 'upper-limb',
    title: 'Arm & Cubital Fossa',
    lecturer: 'Kamal Abouzaid, MD, PhD',
    source: 'ANATOMY/UE 07_ArmCubitalFossa (with voiceover).pptx',
    systems: ['Musculoskeletal', 'Nervous'],
    discipline: 'Gross Anatomy',
    added: '2026-12-08',
    load: () => import('./blocks/anatomy/arm-cubital-fossa.js'),
  },
  {
    id: 'anatomy/anterior-forearm',
    course: 'anatomy',
    group: 'upper-limb',
    title: 'Anterior Forearm',
    lecturer: 'Kamal Abouzaid, MD, PhD',
    source: 'ANATOMY/UE 08_AnteriorForearm (with voiceover).pptx',
    systems: ['Musculoskeletal', 'Nervous', 'Cardiovascular'],
    discipline: 'Gross Anatomy',
    added: '2026-12-08',
    load: () => import('./blocks/anatomy/anterior-forearm.js'),
  },
  {
    id: 'anatomy/palm',
    course: 'anatomy',
    group: 'upper-limb',
    title: 'Palm',
    lecturer: 'Kamal Abouzaid, MD, PhD',
    source: 'ANATOMY/UE 09_Palm (with voiceover).pptx',
    systems: ['Musculoskeletal', 'Nervous', 'Cardiovascular'],
    discipline: 'Gross Anatomy',
    added: '2026-12-08',
    load: () => import('./blocks/anatomy/palm.js'),
  },
  {
    id: 'anatomy/brachial-plexus',
    course: 'anatomy',
    group: 'upper-limb',
    title: 'Brachial Plexus',
    lecturer: 'Kamal Abouzaid, MD, PhD',
    source: 'ANATOMY/UE 06_Brachial Plexus (with voiceover).pptx',
    systems: ['Musculoskeletal', 'Nervous'],
    discipline: 'Gross Anatomy',
    added: '2026-12-08',
    load: () => import('./blocks/anatomy/brachial-plexus.js'),
  },
  {
    id: 'opp/somatic-dysfunction',
    course: 'opp',
    group: 'foundations',
    title: 'Somatic Dysfunction',
    lecturer: 'Ethan Worthington, DO',
    source: 'OPP/Somatic Dysfunction F26.pptx',
    systems: ['Musculoskeletal', 'Nervous'],
    discipline: 'OPP',
    added: '2026-12-08',
    load: () => import('./blocks/opp/somatic-dysfunction.js'),
  },
]

export const courseById = Object.fromEntries(COURSES.map((c) => [c.id, c]))
export const blockById = Object.fromEntries(BLOCKS.map((b) => [b.id, b]))
