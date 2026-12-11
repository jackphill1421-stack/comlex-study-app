// Source: FMM4/Histology_export (1).zip › Male_Histology_Fall_2026_October_29_11am.pptx — Edward Friedlander (69 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const tzSvg = `<svg viewBox="0 0 680 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Left: the seminiferous epithelium from basement membrane to lumen. Outside the tubule, interstitial Leydig cells respond to LH and make testosterone; myoid cells in the tunica propria contract. In the basal compartment, below the Sertoli tight junctions that form the blood-testis barrier, are spermatogonia (2n, mitotic stem cells). Above the barrier, in the adluminal compartment, are primary spermatocytes (4n DNA, long meiosis I prophase), short-lived secondary spermatocytes (2n DNA, haploid chromosome number), spermatids (1n) and spermatozoa released into the lumen. Sertoli cells span the epithelium, respond to FSH, make androgen-binding protein, inhibin B and anti-Mullerian hormone, and phagocytose residual bodies. Spermatogenesis takes about 64 to 74 days. Right: the duct pathway. Seminiferous tubules, tubuli recti lined by Sertoli cells, rete testis with low cuboidal epithelium, efferent ductules with a saw-tooth ciliated and nonciliated epithelium, epididymis with pseudostratified columnar epithelium bearing stereocilia, ductus deferens with a thick three-layer muscle coat, then the ejaculatory duct (joined by the seminal vesicle duct) which lacks a muscle wall and runs through the prostate to the prostatic urethra.">
<style>.tz-t{fill:var(--ink);font-size:13px;font-weight:700}.tz-h{fill:var(--ink);font-size:11px;font-weight:700}.tz-v{fill:var(--ink);font-size:10.5px}.tz-s{fill:var(--muted);font-size:10px}</style>
<defs><marker id="tz-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker></defs>
<text class="tz-t" x="340" y="18" text-anchor="middle">Testis: seminiferous epithelium and the sperm duct pathway</text>
<rect x="20" y="34" width="300" height="34" rx="4" fill="var(--fill5)" stroke="var(--line)"/>
<text class="tz-h" x="30" y="49" text-anchor="start">Lumen: spermatozoa released</text>
<text class="tz-s" x="30" y="62" text-anchor="start">spermiation</text>
<rect x="20" y="72" width="300" height="34" rx="4" fill="var(--fill2)" stroke="var(--line)"/>
<text class="tz-h" x="30" y="87" text-anchor="start">Spermatids (1n): spermiogenesis</text>
<text class="tz-s" x="30" y="100" text-anchor="start">acrosome, flagellum, protamines</text>
<rect x="20" y="110" width="300" height="34" rx="4" fill="var(--fill2)" stroke="var(--line)"/>
<text class="tz-h" x="30" y="125" text-anchor="start">Secondary spermatocytes</text>
<text class="tz-s" x="30" y="138" text-anchor="start">brief; rarely seen</text>
<rect x="20" y="148" width="300" height="34" rx="4" fill="var(--fill3)" stroke="var(--line)"/>
<text class="tz-h" x="30" y="163" text-anchor="start">Primary spermatocytes (4n DNA)</text>
<text class="tz-s" x="30" y="176" text-anchor="start">largest; long prophase I</text>
<rect x="20" y="186" width="300" height="34" rx="4" fill="var(--fill1)" stroke="var(--line)"/>
<text class="tz-h" x="30" y="201" text-anchor="start">— Sertoli tight junctions: blood–testis barrier —</text>
<rect x="20" y="224" width="300" height="34" rx="4" fill="var(--fill3)" stroke="var(--line)"/>
<text class="tz-h" x="30" y="239" text-anchor="start">Spermatogonia (2n)</text>
<text class="tz-s" x="30" y="252" text-anchor="start">mitotic stem cells on BM</text>
<rect x="20" y="262" width="300" height="34" rx="4" fill="var(--fill4)" stroke="var(--line)"/>
<text class="tz-h" x="30" y="277" text-anchor="start">Myoid cells · Leydig cells (LH → T)</text>
<text class="tz-s" x="30" y="290" text-anchor="start">interstitium</text>
<rect x="20" y="304" width="300" height="30" rx="4" fill="var(--fill5)" stroke="var(--line)"/>
<text class="tz-v" x="30" y="323" text-anchor="start">Sertoli (FSH): ABP, inhibin B, AMH; eats residual bodies</text>
<line x1="336" y1="44" x2="336" y2="296" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#tz-ar)"/>
<text class="tz-s" x="344" y="172" text-anchor="start" style="writing-mode:vertical-rl">basal → luminal</text>
<rect x="370" y="36" width="290" height="30" rx="5" fill="var(--fill3)" stroke="var(--line)"/>
<text class="tz-h" x="380" y="50" text-anchor="start">Seminiferous tubules</text>
<text class="tz-s" x="380" y="62" text-anchor="start">site of spermatogenesis</text>
<line x1="640" y1="62" x2="640" y2="76" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#tz-ar)"/>
<rect x="370" y="73" width="290" height="30" rx="5" fill="var(--fill3)" stroke="var(--line)"/>
<text class="tz-h" x="380" y="87" text-anchor="start">Tubuli recti</text>
<text class="tz-s" x="380" y="99" text-anchor="start">Sertoli cells only</text>
<line x1="640" y1="99" x2="640" y2="113" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#tz-ar)"/>
<rect x="370" y="110" width="290" height="30" rx="5" fill="var(--fill2)" stroke="var(--line)"/>
<text class="tz-h" x="380" y="124" text-anchor="start">Rete testis</text>
<text class="tz-s" x="380" y="136" text-anchor="start">low cuboidal, single cilium</text>
<line x1="640" y1="136" x2="640" y2="150" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#tz-ar)"/>
<rect x="370" y="147" width="290" height="30" rx="5" fill="var(--fill2)" stroke="var(--line)"/>
<text class="tz-h" x="380" y="161" text-anchor="start">Efferent ductules</text>
<text class="tz-s" x="380" y="173" text-anchor="start">saw-tooth: ciliated + short cells</text>
<line x1="640" y1="173" x2="640" y2="187" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#tz-ar)"/>
<rect x="370" y="184" width="290" height="30" rx="5" fill="var(--fill2)" stroke="var(--line)"/>
<text class="tz-h" x="380" y="198" text-anchor="start">Epididymis</text>
<text class="tz-s" x="380" y="210" text-anchor="start">pseudostratified + stereocilia</text>
<line x1="640" y1="210" x2="640" y2="224" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#tz-ar)"/>
<rect x="370" y="221" width="290" height="30" rx="5" fill="var(--fill4)" stroke="var(--line)"/>
<text class="tz-h" x="380" y="235" text-anchor="start">Ductus deferens</text>
<text class="tz-s" x="380" y="247" text-anchor="start">thick 3-layer muscle; ampulla</text>
<line x1="640" y1="247" x2="640" y2="261" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#tz-ar)"/>
<rect x="370" y="258" width="290" height="30" rx="5" fill="var(--fill4)" stroke="var(--line)"/>
<text class="tz-h" x="380" y="272" text-anchor="start">Ejaculatory duct (+ SV duct)</text>
<text class="tz-s" x="380" y="284" text-anchor="start">no muscle wall; in prostate</text>
<line x1="640" y1="284" x2="640" y2="298" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#tz-ar)"/>
<rect x="370" y="295" width="290" height="30" rx="5" fill="var(--fill4)" stroke="var(--line)"/>
<text class="tz-h" x="380" y="309" text-anchor="start">Prostatic urethra</text>
</svg>`

export default {
  summary: [
    '**Testis**: thick **tunica albuginea**, ~250 lobules, each with 1–4 coiled **seminiferous tubules** (150–250 µm). Tubules have **myoid cells** (tunica propria) and a **germinal epithelium** of **Sertoli cells** plus germ cells maturing from the basement membrane to the lumen. Between tubules: **Leydig cells** (testosterone; pink **Reinke crystalloids**).',
    'Germ cells: **spermatogonia** (2n, basal, mitotic) → **primary spermatocytes** (largest, long prophase I) → **secondary spermatocytes** (brief) → **spermatids** (1n; small dark nuclei) → **spermiogenesis** (Golgi, cap, acrosome, maturation phases) → **spermatozoa**. Daughter cells stay linked by **cytoplasmic bridges**.',
    '**Sertoli cells** (FSH): **tight junctions = blood–testis barrier**, support and nurture germ cells, phagocytose **residual bodies**, make **ABP**, **inhibin B**, **AMH**. Postmitotic in adults. Spermatogenesis needs **very high local (intratesticular) testosterone**, so **exogenous androgens suppress LH and cause infertility**.',
    'Duct path: **tubuli recti** (Sertoli only) → **rete testis** → **efferent ductules** (**saw-tooth**: ciliated + microvillous cells) → **epididymis** (tall columnar with **stereocilia**) → **vas deferens** (very thick 3-layer muscle, crumpled lumen) → **ejaculatory duct** (joins seminal vesicle duct; **no muscle wall**, inside prostate).',
    '**Seminal vesicle**: folded pseudostratified epithelium with lipofuscin and polyploid "**monster cells**"; most of the semen volume (fructose). **Prostate**: 30–50 tubuloalveolar glands in **fibromuscular stroma** (≥ half smooth muscle); **secretory + basal cell** layers (loss of basal cells = carcinoma); **corpora amylacea**. **Cowper’s glands** (pre-ejaculate); **erectile tissue**; **pampiniform plexus** (thick-walled veins); **dartos** (scrotal smooth muscle).',
  ],
  sections: [
    {
      id: 'testis',
      title: 'Testis structure',
      nodes: [
        {
          type: 'list',
          items: [
            '**Spermatic cord**: **tunica vaginalis** (peritoneal extension), **cremaster** (skeletal muscle from the **internal oblique**), **testicular artery**, **pampiniform plexus** (countercurrent cooling), **vas deferens**.',
            '**Tunica albuginea**: very thick dense connective tissue capsule; beneath it the vascular **tunica vasculosa**. Thin septa divide the testis into ~**250 lobules**.',
            'Each lobule holds 1–4 coiled **seminiferous tubules**; the tubules straighten at the **mediastinum testis** into the **rete testis**.',
            '**Before puberty**, tubules have no lumens (**seminiferous cords**): Sertoli cells and spermatogonia only.',
            'The tubule wall: a thin **tunica propria** with **myoid (peritubular) cells**, modified smooth muscle for peristalsis.',
          ],
        },
        { type: 'slide', n: 4, caption: 'Testis anatomy: tunica albuginea, septa and lobules with seminiferous tubules, straight tubules, rete testis in the mediastinum, efferent ductules, epididymis (head, body, tail) and vas deferens.', identify: ['Tunica albuginea', 'Seminiferous tubules', 'Rete testis', 'Efferent ductules', 'Epididymis', 'Vas deferens'] },
        { type: 'slide', n: 7, caption: 'Testis section: lobules of seminiferous tubules separated by inconspicuous septa, converging on the mediastinum with rete testis; tunica albuginea around the outside.', identify: ['Lobules', 'Seminiferous tubules', 'Mediastinum with rete testis', 'Tunica albuginea'] },
        { type: 'slide', n: 8, caption: 'Prepubertal testis: solid seminiferous cords without lumens.', identify: ['Seminiferous cords', 'Interstitium'] },
        { type: 'slide', n: 9, caption: 'Seminiferous tubule (150–250 µm) with germinal epithelium and a central lumen containing sperm tails.', identify: ['Germinal epithelium', 'Lumen', 'Basement membrane'] },
        { type: 'slide', n: 10, caption: 'Seminiferous epithelium schematic: spermatogonia at the base, primary and secondary spermatocytes, spermatids and spermatozoa toward the lumen, all supported by Sertoli cells.', identify: ['Spermatogonium', 'Primary spermatocyte', 'Secondary spermatocyte', 'Spermatid', 'Spermatozoa', 'Sertoli cell'] },
        { type: 'slide', n: 12, caption: 'Interstitial cells of Leydig: clusters of pink polygonal cells between tubules (testosterone), some containing rod-shaped Reinke crystalloids.', identify: ['Leydig cells', 'Reinke crystalloids', 'Seminiferous tubules'] },
        { type: 'svg', title: 'Seminiferous epithelium and the duct pathway', svg: tzSvg },
      ],
    },
    {
      id: 'spermatogenesis',
      title: 'Spermatogenesis and spermiogenesis',
      nodes: [
        {
          type: 'list',
          items: [
            '**Spermatogonia** (reserve "dark A", committed "pale A", then B) sit on the basement membrane and divide by mitosis.',
            'Descendants of a pale A spermatogonium remain joined by **intercytoplasmic bridges** ("string of pearls"), so a clone develops synchronously.',
            '**Primary spermatocytes**: the largest germ cells; **prophase I lasts up to ~22 days**, so they are the most common dividing cell seen; 46 chromosomes, each with two chromatids (4n DNA). Crossing-over occurs here.',
            '**Secondary spermatocytes**: after meiosis I; no DNA synthesis; they quickly undergo meiosis II, so they are rarely seen.',
            '**Spermatids**: haploid, small dark round (early) or elongated (late) nuclei near the lumen; they no longer divide.',
            'Whole cycle from spermatogonium to sperm takes about **64–74 days**; then ~2 weeks in the epididymis.',
          ],
        },
        { type: 'slide', n: 16, caption: 'Seminiferous epithelium with labeled spermatogonia, primary spermatocytes (large, with prophase chromatin), spermatids and Sertoli cells.', identify: ['Spermatogonia', 'Primary spermatocytes in prophase', 'Spermatids', 'Sertoli cell'] },
        { type: 'slide', n: 17, caption: 'Germ cells at different stages: large primary spermatocytes vs smaller secondary spermatocytes.', identify: ['Primary spermatocytes', 'Secondary spermatocytes'] },
        { type: 'slide', n: 19, caption: 'Spermatids: distinctly small, dark nuclei (round early, elongated later) near the lumen, above the spermatocytes and spermatogonia.', identify: ['Spermatids', 'Spermatocytes', 'Spermatogonia'] },
        {
          type: 'table',
          title: 'Phases of spermiogenesis',
          head: ['Phase', 'Events'],
          rows: [
            ['**Golgi**', 'Glycoprotein granules coalesce into the **acrosomal vesicle** next to the nucleus; centrioles move to the opposite pole to start the **axoneme**'],
            ['**Cap**', 'Acrosome spreads into a cap; axoneme grows; nucleus condenses as **histones are replaced by protamines**'],
            ['**Acrosome**', 'Head embeds in the Sertoli cell, tail points to the lumen; microtubules form the **manchette**; **mitochondria spiral** around the middle piece; fibrous sheath on the principal piece'],
            ['**Maturation**', 'Excess cytoplasm shed as the **residual body** (eaten by Sertoli cells); cells separate and are released (**spermiation**)'],
          ],
        },
        { type: 'slide', n: 23, caption: 'Maturation phase: the residual body of cytoplasm is shed; the sperm has principal piece, annulus, middle piece, neck, nucleus and acrosomal cap.', identify: ['Residual body', 'Acrosomal cap', 'Middle piece', 'Principal piece', 'Manchette'] },
        { type: 'slide', n: 24, caption: 'Parts of a sperm: head (acrosome, nucleus), neck with centrioles, midpiece (mitochondria) and tail.', identify: ['Acrosome', 'Nucleus', 'Centrioles', 'Mitochondria (midpiece)'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Sperm parts and defects',
          items: [
            '**Acrosome** (from **Golgi**): hydrolytic enzymes (acrosin, hyaluronidase) to penetrate the zona.',
            '**Midpiece**: mitochondria power the flagellum (ATP).',
            '**Axoneme**: 9+2 microtubules with **dynein** arms. **Primary ciliary dyskinesia / Kartagener** (dynein defect) → immotile sperm (infertility), sinusitis, bronchiectasis, situs inversus.',
            '**Cystic fibrosis** → congenital bilateral absence of the vas deferens (obstructive azoospermia).',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'sertoli-leydig',
      title: 'Sertoli and Leydig cells',
      nodes: [
        { type: 'slide', n: 26, caption: 'Sertoli cell–only tubules from a sterile man: tall Sertoli cells with pale oval nuclei and prominent nucleoli are easy to see without germ cells.', identify: ['Sertoli cell nuclei', 'Absent germ cells', 'Tubule basement membrane'] },
        {
          type: 'table',
          title: 'Sertoli vs Leydig cells',
          head: ['', 'Sertoli', 'Leydig'],
          rows: [
            ['Location', 'Inside tubules, spanning basement membrane to lumen', 'Interstitium between tubules'],
            ['Stimulus', '**FSH** (and testosterone)', '**LH**'],
            ['Products', '**Androgen-binding protein** (keeps local T high), **inhibin B** (→ ↓ FSH), **AMH** (fetal regression of Müllerian ducts), aromatase (some estradiol), tubular fluid', '**Testosterone** (local and systemic)'],
            ['Other roles', '**Tight junctions → blood–testis barrier** (protects haploid antigens from immune attack); nurse and position germ cells; phagocytose residual bodies', 'Steroid cell features: SER, lipid, tubular cristae; Reinke crystalloids'],
            ['Temperature', 'Sensitive to heat (cryptorchidism → infertility)', 'Relatively resistant (testosterone usually normal in cryptorchidism)'],
            ['Tumor', 'Sertoli cell tumor (rare)', '**Leydig cell tumor**: Reinke crystals, precocious puberty or gynecomastia'],
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why anabolic steroid users become infertile',
          text: 'Spermatogenesis needs **intratesticular testosterone ~50–100× the serum level**, made by Leydig cells next door and held in the tubules by **ABP**. Exogenous testosterone or anabolic steroids raise serum androgen, which **suppresses GnRH, LH and FSH**. Leydig cells stop making local testosterone, so **intratesticular T collapses** even though serum T is high. Result: **azoospermia and testicular atrophy** (often with gynecomastia from aromatized androgens). Recovery after stopping can take months.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'ducts',
      title: 'Excurrent ducts',
      nodes: [
        { type: 'slide', n: 27, caption: 'Testis duct system: seminiferous tubules → tubuli recti (straight tubules) → rete testis in the mediastinum → efferent ductules → ductus epididymis → ductus deferens.', identify: ['Tubulus rectus', 'Rete testis', 'Efferent ductules', 'Ductus epididymis', 'Ductus deferens'] },
        { type: 'slide', n: 30, caption: 'Efferent ductule: pseudostratified epithelium with alternating tall ciliated and short microvillous cells giving a saw-tooth luminal outline, surrounded by smooth muscle.', identify: ['Saw-tooth lumen', 'Ciliated cells', 'Nonciliated cells', 'Smooth muscle'] },
        { type: 'slide', n: 31, caption: 'Duct of the epididymis: tall principal cells with long stereocilia, basal cells, a regular round lumen with sperm, and circular smooth muscle.', identify: ['Principal cells', 'Stereocilia', 'Basal cells', 'Sperm in lumen', 'Smooth muscle'] },
        { type: 'slide', n: 34, caption: 'Epididymis at high power: pseudostratified columnar epithelium bearing long stereocilia (actually long microvilli).', identify: ['Stereocilia', 'Principal cells', 'Basal cells'] },
        { type: 'slide', n: 37, caption: 'Vas (ductus) deferens: a small crumpled lumen with stereociliated epithelium surrounded by an extremely thick three-layer smooth muscle coat.', identify: ['Lumen', 'Epithelium with stereocilia', 'Inner longitudinal', 'Middle circular', 'Outer longitudinal muscle'] },
        {
          type: 'list',
          items: [
            '**Epididymis**: absorbs most testicular fluid (stereocilia = long microvilli), stores sperm, and is where sperm gain **motility and fertilizing ability** (capacitation occurs later in the female tract). The tail acquires a thick three-layer muscle coat.',
            '**Vas deferens**: the thickest muscular wall of the duct system (inner longitudinal, middle circular, outer longitudinal); dilates into the **ampulla** behind the bladder.',
            'Most ejaculated sperm come from the **vas** (and epididymal tail). A few men keep sperm in the seminal vesicles, which may explain sperm in the ejaculate long after vasectomy (always confirm azoospermia before relying on it).',
          ],
        },
      ],
    },
    {
      id: 'glands',
      title: 'Accessory glands',
      nodes: [
        { type: 'slide', n: 40, caption: 'Seminal vesicle: elaborately folded mucosa (large storage capacity) with a smooth muscle wall.', identify: ['Mucosal folds', 'Smooth muscle'] },
        { type: 'slide', n: 43, caption: 'Seminal vesicle epithelium: pseudostratified secretory cells with golden lipofuscin pigment and occasional huge polyploid "monster cell" nuclei (not cancer).', identify: ['Lipofuscin pigment', 'Monster cells', 'Secretory epithelium'] },
        { type: 'slide', n: 47, caption: 'Paired ejaculatory ducts within the prostate: lined by seminal-vesicle-like epithelium, lacking their own smooth muscle wall.', identify: ['Ejaculatory ducts', 'Prostatic stroma'] },
        {
          type: 'list',
          items: [
            '**Seminal vesicles**: paired, unbranched, very coiled, muscular glands; produce **most (~60–70%) of semen volume**, rich in **fructose** (sperm fuel), prostaglandins and semenogelin (coagulation).',
            '**Ejaculatory ducts**: begin where the seminal vesicle duct joins the ampulla of the vas; run through the prostate to the urethra; hallmark is **no smooth muscle in the wall** (so the prostate’s own contraction drives emptying).',
            '**Prostate**: 30–50 tubuloalveolar glands in **fibromuscular stroma** (at least half smooth muscle) draining into the prostatic urethra. Secretes **PSA** (liquefies semen), acid phosphatase, zinc and citrate (~25–30% of volume).',
            'Prostatic acini: **secretory cells** (columnar/cuboidal; PSA+) over a layer of **basal cells** (high-molecular-weight keratin, 34βE12 / p63). **Corpora amylacea**: laminated concretions in older men, insignificant.',
            '**Cowper’s (bulbourethral) glands**: pea-sized mucous glands in the **skeletal muscle of the urogenital diaphragm**; pre-ejaculate lubricates and neutralizes the urethra. **Glands of Littré** along the penile urethra secrete mucus.',
          ],
        },
        { type: 'slide', n: 50, caption: 'Prostate zones: central, fibromuscular, transition, peripheral and periurethral regions around the urethra and ejaculatory ducts.', identify: ['Central zone', 'Transition zone', 'Peripheral zone', 'Fibromuscular stroma', 'Ejaculatory duct'] },
        { type: 'slide', n: 55, caption: 'Prostatic acini: tall secretory cells on top of a second layer of flattened basal cells, in smooth-muscle-rich stroma.', identify: ['Secretory cells', 'Basal cells', 'Fibromuscular stroma'] },
        { type: 'slide', n: 56, caption: 'Basal-cell immunostain (34βE12, brown) outlining benign prostatic glands; absence of this layer is a key sign of carcinoma.', identify: ['Basal cells (brown)', 'Benign glands'] },
        { type: 'slide', n: 60, caption: 'Prostate glands containing corpora amylacea: round, laminated eosinophilic concretions of no significance.', identify: ['Corpora amylacea', 'Prostatic glands'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Prostate zones do matter for boards',
          text: 'The lecture calls the zones "of little real-world importance" for histology, and they can’t be seen on a slide. Clinically they are high-yield: **BPH** arises in the **transition (periurethral) zone** → urethral compression → urinary obstruction, often **not palpable** on DRE. **Adenocarcinoma** arises mostly (~70%) in the **peripheral zone** (posterior) → **palpable on DRE**, often without early urinary symptoms; diagnosed by **absent basal cells**, prominent nucleoli, perineural invasion; **osteoblastic** bone metastases. **Prostatitis** affects the peripheral zone.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'penis-scrotum',
      title: 'Penis, pampiniform plexus and scrotum',
      nodes: [
        {
          type: 'list',
          items: [
            'Each **corpus cavernosum** and the **corpus spongiosum** (around the urethra) is wrapped in a tough **tunica albuginea**; Buck’s and Colles’ fascia outside.',
            '**Erectile tissue**: endothelium-lined vascular spaces separated by fibromuscular trabeculae; **helicine arteries** dilate (parasympathetic, **NO → cGMP**), sinusoids fill and compress the outflow veins against the tunica albuginea. **PDE-5 inhibitors** (sildenafil) prolong cGMP.',
            '**Pampiniform plexus** veins have unusually thick, **inner circular / outer longitudinal smooth muscle** walls, resembling arteries (resist hydrostatic pressure; countercurrent heat exchange).',
            'Skin: abundant sebaceous glands around the corona; the scrotum has smooth muscle in the dermis, the **dartos muscle**, which wrinkles the skin for temperature control.',
          ],
        },
        { type: 'slide', n: 63, caption: 'Corpus cavernosum surrounded by a thick tunica albuginea.', identify: ['Tunica albuginea', 'Erectile tissue (cavernous spaces)'] },
        { type: 'slide', n: 64, caption: 'Erectile tissue: vascular spaces (CS) separated by fibromuscular septa with nerves.', identify: ['Cavernous spaces', 'Fibromuscular septa', 'Nerves'] },
        { type: 'slide', n: 67, caption: 'Pampiniform plexus vein with a thick muscular wall (inner circular, outer longitudinal) next to a thinner-walled vessel.', identify: ['Thick-walled vein', 'Inner circular muscle', 'Outer longitudinal muscle'] },
        { type: 'slide', n: 68, caption: 'Scrotal dermis with the dartos muscle: smooth muscle bundles scattered in the dermis.', identify: ['Dartos smooth muscle', 'Dermis'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Scrotal and testicular correlations',
          items: [
            '**Varicocele**: dilated pampiniform plexus, "**bag of worms**", **left > right** (left gonadal vein drains at a right angle into the left renal vein; nutcracker compression); does not transilluminate; impairs fertility via heat. A new right-sided or non-reducing varicocele → image for a mass (RCC, IVC obstruction).',
            '**Hydrocele**: fluid in the **tunica vaginalis** (patent processus vaginalis in infants); **transilluminates**.',
            '**Testicular torsion**: twisting of the spermatic cord, absent cremasteric reflex, high-riding horizontal testis → emergency detorsion within ~6 hours.',
            '**Seminoma** (most common germ cell tumor; fried-egg cells, ↑ PLAP), **embryonal**, **yolk sac** (Schiller-Duval bodies, ↑ AFP), **choriocarcinoma** (↑ hCG). Testis drains to **para-aortic** nodes; scrotum to **superficial inguinal** nodes.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'The blood–testis barrier is formed by:',
      choices: [
        { text: 'Tight junctions between Sertoli cells', why: 'Correct.' },
        { text: 'Leydig cell junctions', why: 'No.' },
        { text: 'Myoid cells', why: 'They surround the tubule but aren’t the barrier.' },
        { text: 'The tunica albuginea', why: 'Capsule.' },
        { text: 'Endothelial fenestrations', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Protects haploid germ cells from immune attack.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Leydig cells respond to which hormone and produce what?',
      choices: [
        { text: 'LH → testosterone', why: 'Correct.' },
        { text: 'FSH → inhibin B', why: 'Sertoli.' },
        { text: 'FSH → ABP', why: 'Sertoli.' },
        { text: 'LH → AMH', why: 'Sertoli.' },
        { text: 'GnRH → testosterone', why: 'GnRH acts on the pituitary.' },
      ],
      answer: 0,
      explanation: 'Interstitial cells; Reinke crystalloids.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'The most numerous dividing germ cells seen in seminiferous tubules are primary spermatocytes because:',
      choices: [
        { text: 'Their prophase I lasts up to ~22 days', why: 'Correct.' },
        { text: 'They divide by mitosis rapidly', why: 'No.' },
        { text: 'They are stem cells', why: 'Spermatogonia are.' },
        { text: 'They are haploid', why: 'Spermatids are.' },
        { text: 'They are stored in the lumen', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Secondary spermatocytes are brief and rarely seen.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'During spermiogenesis, the acrosome is derived from the:',
      choices: [
        { text: 'Golgi apparatus', why: 'Correct.' },
        { text: 'Mitochondria', why: 'Midpiece.' },
        { text: 'Centrioles', why: 'Axoneme.' },
        { text: 'Nucleus', why: 'No.' },
        { text: 'Rough ER only', why: 'Enzymes made there but packaged by Golgi.' },
      ],
      answer: 0,
      explanation: 'Golgi phase → acrosomal vesicle.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Nuclear condensation of the spermatid involves replacement of histones by:',
      choices: [
        { text: 'Protamines', why: 'Correct.' },
        { text: 'Lamins', why: 'No.' },
        { text: 'Ubiquitin', why: 'No.' },
        { text: 'Dynein', why: 'Axoneme motor.' },
        { text: 'Tubulin', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Compact sperm head.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which duct has a "saw-tooth" luminal outline from alternating ciliated and nonciliated cells?',
      choices: [
        { text: 'Efferent ductules', why: 'Correct.' },
        { text: 'Epididymis', why: 'Smooth outline with stereocilia.' },
        { text: 'Vas deferens', why: 'Crumpled lumen, thick muscle.' },
        { text: 'Rete testis', why: 'Low cuboidal.' },
        { text: 'Tubuli recti', why: 'Sertoli cells.' },
      ],
      answer: 0,
      explanation: 'Head of the epididymis region.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Stereocilia of the epididymis are actually:',
      choices: [
        { text: 'Long microvilli for absorption', why: 'Correct.' },
        { text: 'Motile cilia', why: 'No axoneme.' },
        { text: 'Flagella', why: 'No.' },
        { text: 'Keratin projections', why: 'No.' },
        { text: 'Secretory granules', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Absorb testicular fluid.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which structure has the thickest smooth muscle wall in the male duct system?',
      choices: [
        { text: 'Vas deferens', why: 'Correct.' },
        { text: 'Ejaculatory duct', why: 'Lacks a muscle wall.' },
        { text: 'Rete testis', why: 'No.' },
        { text: 'Efferent ductules', why: 'Thin.' },
        { text: 'Tubuli recti', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Three layers; crumpled lumen.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Seminal vesicle secretions are notably rich in:',
      choices: [
        { text: 'Fructose', why: 'Correct.' },
        { text: 'PSA', why: 'Prostate.' },
        { text: 'Acid phosphatase', why: 'Prostate.' },
        { text: 'Mucus only', why: 'Cowper’s.' },
        { text: 'Testosterone', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Most of the semen volume.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'f10',
      stem: 'Benign prostatic glands are distinguished from adenocarcinoma by the presence of:',
      choices: [
        { text: 'A basal cell layer', why: 'Correct.' },
        { text: 'Corpora amylacea', why: 'Benign but not diagnostic.' },
        { text: 'PSA staining', why: 'Both.' },
        { text: 'Smooth muscle stroma', why: 'Both.' },
        { text: 'Lipofuscin', why: 'Seminal vesicle.' },
      ],
      answer: 0,
      explanation: '34βE12/p63 stain.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Cowper’s (bulbourethral) glands are located in:',
      choices: [
        { text: 'Skeletal muscle of the urogenital diaphragm near the base of the prostate', why: 'Correct.' },
        { text: 'The seminal vesicle wall', why: 'No.' },
        { text: 'The penile glans', why: 'No.' },
        { text: 'The epididymis', why: 'No.' },
        { text: 'The rete testis', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Female counterpart: Bartholin glands.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'The dartos muscle is:',
      choices: [
        { text: 'Smooth muscle in the scrotal dermis', why: 'Correct.' },
        { text: 'Skeletal muscle of the spermatic cord', why: 'Cremaster.' },
        { text: 'Smooth muscle around the vas', why: 'No.' },
        { text: 'Myoid cells of tubules', why: 'No.' },
        { text: 'Ischiocavernosus', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Wrinkles the scrotum for temperature control.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A 29-year-old bodybuilder injecting testosterone for 2 years has small testes and azoospermia; serum testosterone is high. Why is he infertile?',
      choices: [
        { text: 'Suppressed LH/FSH → Leydig cells stop making intratesticular testosterone needed for spermatogenesis', why: 'Correct.' },
        { text: 'Testosterone is directly toxic to sperm', why: 'No.' },
        { text: 'Obstruction of the vas', why: 'No.' },
        { text: 'Sertoli cell tumor', why: 'No.' },
        { text: 'Antisperm antibodies', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Intratesticular T is ~50–100× serum.',
      omm: false,
    },
    {
      id: 'c2',
      stem: 'A 24-year-old with cystic fibrosis has infertility: semen volume is low, pH acidic, fructose absent and no sperm. Explanation?',
      choices: [
        { text: 'Congenital bilateral absence of the vas deferens and seminal vesicle dysfunction', why: 'Correct.' },
        { text: 'Kartagener syndrome', why: 'Sperm present but immotile.' },
        { text: 'Klinefelter syndrome', why: 'Normal volume/fructose.' },
        { text: 'Varicocele', why: 'No.' },
        { text: 'Hyperprolactinemia', why: 'No.' },
      ],
      answer: 0,
      explanation: 'No seminal vesicle fructose → low volume, acidic.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem: 'A 68-year-old has nocturia, weak stream and hesitancy; DRE shows a smooth, enlarged, rubbery prostate. Which zone is enlarged?',
      choices: [
        { text: 'Transition (periurethral) zone', why: 'Correct. BPH.' },
        { text: 'Peripheral zone', why: 'Carcinoma.' },
        { text: 'Central zone', why: 'No.' },
        { text: 'Fibromuscular zone', why: 'No.' },
        { text: 'Seminal vesicle', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Treat with α₁-blockers and 5α-reductase inhibitors.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem: 'A 66-year-old with a hard nodule on the posterior prostate has a biopsy showing small crowded glands with prominent nucleoli; a 34βE12 stain is negative around them. Diagnosis?',
      choices: [
        { text: 'Prostatic adenocarcinoma', why: 'Correct.' },
        { text: 'BPH', why: 'Basal cells present.' },
        { text: 'Prostatitis', why: 'No.' },
        { text: 'Corpora amylacea', why: 'Insignificant.' },
        { text: 'Seminal vesicle tissue', why: 'Has basal cells and lipofuscin.' },
      ],
      answer: 0,
      explanation: 'Peripheral zone; osteoblastic metastases.',
      omm: false,
    },
    {
      id: 'c5',
      stem: 'A 17-year-old has a left scrotal mass that feels like a "bag of worms," larger when standing, not transilluminating. Why is it left-sided?',
      choices: [
        { text: 'The left testicular vein drains into the left renal vein at a right angle', why: 'Correct. Varicocele.' },
        { text: 'The left testis has no pampiniform plexus', why: 'No.' },
        { text: 'The left testicular artery is longer', why: 'No.' },
        { text: 'Patent processus vaginalis', why: 'Hydrocele/hernia.' },
        { text: 'Torsion', why: 'Acute pain.' },
      ],
      answer: 0,
      explanation: 'Nutcracker compression also contributes.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem: 'A 35-year-old has a painless testicular mass. Histology shows sheets of large cells with clear cytoplasm and central nuclei ("fried eggs") with lymphocytic septa. Which lymph nodes drain this tumor first?',
      choices: [
        { text: 'Para-aortic (retroperitoneal) nodes', why: 'Correct. Seminoma.' },
        { text: 'Superficial inguinal nodes', why: 'Scrotal skin.' },
        { text: 'Internal iliac nodes', why: 'Prostate.' },
        { text: 'Axillary nodes', why: 'No.' },
        { text: 'Popliteal nodes', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Testis descends from the abdomen with its lymphatics.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem: 'A 32-year-old who had a vasectomy 6 months ago still has motile sperm on semen analysis. What explanation does the lecture offer besides recanalization?',
      choices: [
        { text: 'Sperm stored in the seminal vesicles distal to the vasectomy site', why: 'Correct.' },
        { text: 'Sperm produced in the prostate', why: 'No.' },
        { text: 'Sperm stored in Cowper’s glands', why: 'No.' },
        { text: 'Spermatogenesis in the epididymis', why: 'No.' },
        { text: 'Laboratory error only', why: 'Possible, but not the lecture’s point.' },
      ],
      answer: 0,
      explanation: 'Always confirm azoospermia before relying on vasectomy.',
      omm: false,
    },
    {
      id: 'c8',
      stem: 'A 54-year-old with chronic pelvic pain syndrome (chronic prostatitis) has pelvic floor tenderness and restricted sacral motion. Which OMT plan matches the prostate’s innervation?',
      choices: [
        { text: 'Treat T10–L2 (sympathetic) and sacrum/pelvic diaphragm (S2–S4 parasympathetic), plus pelvic floor myofascial release', why: 'Correct.' },
        { text: 'Treat only the occipitoatlantal joint', why: 'Vagus doesn’t supply the prostate.' },
        { text: 'HVLA to T1–T4', why: 'Wrong levels.' },
        { text: 'OMT is contraindicated in men over 50', why: 'No.' },
        { text: 'Treat only C3–C5', why: 'Diaphragm.' },
      ],
      answer: 0,
      explanation: 'Pelvic floor dysfunction drives many CP/CPPS symptoms.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
