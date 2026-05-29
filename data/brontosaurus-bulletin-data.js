(function () {
  "use strict";

  window.brontosaurusBulletinData = {
    updated: "28 May 2026",
    evidenceKey: [
      {
        id: "documented",
        label: "Documented",
        description: "Direct fossil, museum, nomenclatural or published descriptive evidence"
      },
      {
        id: "modeled",
        label: "Modeled",
        description: "Quantitative or comparative reconstruction from preserved anatomy"
      },
      {
        id: "contested",
        label: "Contested",
        description: "Interpretation shaped by sampling, taxonomic philosophy or changing reconstruction"
      }
    ],
    heroFacts: [
      {
        value: "1879",
        label: "Brontosaurus named",
        note: "Marsh's thunder lizard"
      },
      {
        value: "1903",
        label: "Folded into Apatosaurus",
        note: "Riggs and priority"
      },
      {
        value: "2015",
        label: "Revived in a revision",
        note: "specimen-level analysis"
      }
    ],
    specimens: [
      {
        id: "ypm1860",
        shelf: "01",
        code: "YPM 1860",
        name: "Apatosaurus ajax",
        institution: "Yale Peabody Museum",
        discovered: "Named by O. C. Marsh in 1877",
        locality: "Morrison Formation, Colorado",
        material: "Original Apatosaurus material, important because the older name has priority when taxa are treated as the same genus.",
        importance: "Riggs's 1903 synonymy mattered because Apatosaurus had been published before Brontosaurus. Priority, not public affection, controlled the formal name.",
        status: "documented",
        citation: "Marsh 1877; Riggs 1903"
      },
      {
        id: "ypm1980",
        shelf: "02",
        code: "YPM 1980",
        name: "B. excelsus holotype",
        institution: "Yale Peabody Museum",
        discovered: "Named by O. C. Marsh in 1879",
        locality: "Como Bluff, Wyoming",
        material: "The classic Brontosaurus excelsus material from the Morrison Formation, long treated as Apatosaurus excelsus after Riggs.",
        importance: "This is the name-bearing anchor for the thunder lizard. The 2015 revision treated it as distinct enough to restore Brontosaurus.",
        status: "documented",
        citation: "Marsh 1879; Tschopp et al. 2015"
      },
      {
        id: "amnh460",
        shelf: "03",
        code: "AMNH 460",
        name: "The public mount",
        institution: "American Museum of Natural History",
        discovered: "Collected in the late 1890s; mounted in 1905",
        locality: "Como Bluff, Wyoming",
        material: "A mounted sauropod assembled from multiple specimens and historically labeled Brontosaurus before later Apatosaurus treatment.",
        importance: "AMNH's mount made the name visible to millions. It also records the skull problem: the original head was sculpted from another sauropod model.",
        status: "documented",
        citation: "AMNH"
      },
      {
        id: "cm3018",
        shelf: "04",
        code: "CM 3018",
        name: "Apatosaurus louisae context",
        institution: "Carnegie Museum of Natural History",
        discovered: "Carnegie Quarry, Dinosaur National Monument",
        locality: "Morrison Formation, Utah",
        material: "A large Apatosaurus skeleton associated historically with the skull debates that corrected many old sauropod mounts.",
        importance: "It is not a Brontosaurus holotype, but it helps explain why apatosaurine skull reconstructions changed after decades of Camarasaurus-like heads.",
        status: "documented",
        citation: "NPS; AMNH; Carnegie Museum"
      },
      {
        id: "revision2015",
        shelf: "05",
        code: "2015 matrix",
        name: "Brontosaurus revived",
        institution: "Peer-reviewed revision",
        discovered: "Published by Tschopp, Mateus and Benson",
        locality: "Diplodocid specimens across institutions",
        material: "A specimen-level phylogenetic dataset comparing diplodocid characters and proposing Brontosaurus as distinct from Apatosaurus.",
        importance: "This is the modern source of the Brontosaurus revival, including B. excelsus and additional species-level combinations.",
        status: "contested",
        citation: "Tschopp et al. 2015"
      }
    ],
    specimenTimeline: [
      {
        year: "1877",
        title: "Apatosaurus first",
        body: "Marsh names Apatosaurus ajax from Morrison material."
      },
      {
        year: "1879",
        title: "Thunder lizard",
        body: "Marsh names Brontosaurus excelsus from a larger sauropod specimen."
      },
      {
        year: "1903",
        title: "Riggs revises",
        body: "Elmer Riggs treats Brontosaurus as too close to Apatosaurus for a separate genus."
      },
      {
        year: "1905",
        title: "The public mount",
        body: "AMNH's sauropod mount keeps Brontosaurus in public memory."
      },
      {
        year: "2015",
        title: "The name returns",
        body: "A specimen-level revision argues Brontosaurus is a valid genus."
      }
    ],
    anatomy: [
      {
        id: "skull",
        number: "1",
        label: "Skull caution",
        x: 9,
        y: 35,
        status: "contested",
        title: "The head is the danger zone",
        body: "Brontosaurus is famous partly because old mounts and drawings used skulls that later proved misleading. Cranial reconstructions should be treated as comparison-based.",
        evidence: "AMNH and Carnegie mount histories; apatosaurine skull reassessments.",
        limit: "A complete, securely associated Brontosaurus skull is not the anchor for the genus."
      },
      {
        id: "neck",
        number: "2",
        label: "Robust neck",
        x: 19,
        y: 38,
        status: "documented",
        title: "A deep apatosaurine neck",
        body: "Compared with Diplodocus, Brontosaurus-like apatosaurines read as heavier and deeper through the neck and forebody.",
        evidence: "Cervical vertebrae and comparative diplodocid anatomy.",
        limit: "Living posture still depends on cartilage, soft tissue and motion modeling."
      },
      {
        id: "torso",
        number: "3",
        label: "Deep torso",
        x: 37,
        y: 48,
        status: "documented",
        title: "Not just a skinny long-neck",
        body: "The body is robust, with a deep ribcage and massive limb support, helping separate the apatosaurine visual profile from Diplodocus.",
        evidence: "Mounted skeletons and postcranial comparisons in the 2015 revision.",
        limit: "Soft-tissue volume changes exact mass and center-of-gravity readings."
      },
      {
        id: "forelimb",
        number: "4",
        label: "Forelimbs",
        x: 31,
        y: 69,
        status: "modeled",
        title: "Columnar support under a heavy front",
        body: "The forelimbs support a powerful shoulder and neck region; posture is reconstructed from joints, limb proportions and trackway constraints.",
        evidence: "Appendicular skeletons and digital/physical mount work.",
        limit: "Exact foot pads and gait cycle are not preserved as soft anatomy."
      },
      {
        id: "pelvis",
        number: "5",
        label: "Pelvis and hips",
        x: 50,
        y: 55,
        status: "documented",
        title: "The engine room",
        body: "Pelvic and hindlimb anatomy carried a broad, heavy body and linked the long tail to powerful locomotor musculature.",
        evidence: "Apatosaurine postcranial fossils and comparative sauropod anatomy.",
        limit: "Muscle volume and fat distribution remain reconstructed."
      },
      {
        id: "tail",
        number: "6",
        label: "Long tail",
        x: 78,
        y: 51,
        status: "modeled",
        title: "Balance, display and motion",
        body: "The tail balanced the heavy front end and may have supported communication or display behaviors, but its exact use cannot be read from length alone.",
        evidence: "Caudal series, mount posture and diplodocid comparisons.",
        limit: "No fossil records a tail-crack, display routine or defensive swing."
      }
    ],
    massMethods: [
      {
        id: "excelsus",
        label: "B. excelsus",
        status: "modeled",
        title: "The classic thunder lizard scale",
        estimate: 22,
        range: [20, 24],
        unit: "m",
        body: "Brontosaurus excelsus is usually restored as a large but not record-breaking sauropod: shorter than the longest Diplodocus readings, but heavier in build.",
        source: "Marsh 1879; Tschopp et al. 2015"
      },
      {
        id: "parvus",
        label: "B. parvus",
        status: "contested",
        title: "A smaller species-level reading",
        estimate: 19,
        range: [17, 21],
        unit: "m",
        body: "Material treated as Brontosaurus parvus in the 2015 revision shows why species identity, maturity and completeness matter before size becomes a headline.",
        source: "Tschopp et al. 2015"
      },
      {
        id: "louisae",
        label: "Apatosaurus comparator",
        status: "modeled",
        title: "The nearby apatosaurine comparison",
        estimate: 23,
        range: [22, 24],
        unit: "m",
        body: "Apatosaurus louisae provides an important anatomical comparison for skull, neck and body reconstruction, even though it is not presented here as Brontosaurus.",
        source: "AMNH; NPS"
      }
    ],
    motionReadings: [
      {
        title: "Neck height",
        value: "model-dependent",
        body: "AMNH sauropod biomechanics exhibits emphasize that Apatosaurus-like necks were not giraffe towers.",
        status: "contested"
      },
      {
        title: "Robust build",
        value: "visible in postcrania",
        body: "The apatosaurine body plan is heavier through the neck and torso than the Diplodocus public silhouette.",
        status: "documented"
      },
      {
        title: "Exact mass",
        value: "not a fossil measurement",
        body: "Body mass changes with restored soft tissue, missing elements and scale assumptions.",
        status: "modeled"
      }
    ],
    biteReadings: [
      {
        id: "skulls",
        label: "Wrong skulls",
        status: "documented",
        title: "A mount can teach the wrong face",
        body: "AMNH documents that its early mount used a sculpted head based on Camarasaurus because no head was found with the specimen.",
        evidence: "Museum mount history and later replacement with a Carnegie skull cast.",
        caution: "This is a display-history problem, not proof that the body fossil was fake.",
        source: "AMNH"
      },
      {
        id: "teeth",
        label: "Peg teeth",
        status: "modeled",
        title: "Diplodocid feeding tools",
        body: "Close apatosaurine and diplodocid evidence supports a small-headed herbivore with front-working teeth rather than a broad chewing skull.",
        evidence: "Apatosaurus skull work, comparative diplodocid feeding anatomy and replacement-tooth evidence.",
        caution: "The site avoids showing a full Brontosaurus skull as if it were directly known from the type specimen.",
        source: "Berman and McIntosh 1978; D'Emic et al. 2013"
      },
      {
        id: "browse",
        label: "Feeding height",
        status: "contested",
        title: "The neck was long, not unlimited",
        body: "Apatosaurus-like neck models support a broad reach but not necessarily a habitual giraffe-like high-browsing pose.",
        evidence: "Digital range-of-motion models and AMNH sauropod biomechanics material.",
        caution: "Mount posture and living posture are not automatically the same thing.",
        source: "Stevens and Parrish 1999; AMNH"
      },
      {
        id: "diet",
        label: "Plant diet",
        status: "documented",
        title: "A giant herbivore",
        body: "Brontosaurus-like sauropods were plant eaters whose size, reach and tooth replacement helped them process large amounts of vegetation.",
        evidence: "Sauropod jaw/teeth anatomy and Morrison ecosystem context.",
        caution: "Specific plant preferences remain a reconstruction, not a menu preserved in the bones.",
        source: "Sauropod feeding literature"
      }
    ],
    growthStages: [
      {
        id: "juvenile",
        label: "Juvenile material",
        age: "early growth",
        length: "smaller apatosaurines",
        status: "contested",
        title: "Small bones complicate names",
        body: "A juvenile or subadult-looking skeleton can preserve real taxonomic characters, but it can also mislead if growth-stage differences are mistaken for species-level separation.",
        source: "Tschopp et al. 2015"
      },
      {
        id: "subadult",
        label: "Subadult",
        age: "rapid growth",
        length: "changing proportions",
        status: "modeled",
        title: "Ontogeny changes proportions",
        body: "Sauropods did not simply scale up like statues. Proportions, muscle attachments and skeletal robustness changed through growth.",
        source: "Sauropod growth literature"
      },
      {
        id: "adult",
        label: "Adult",
        age: "mature animal",
        length: "roughly 20-24 m in classic readings",
        status: "documented",
        title: "The adult public icon",
        body: "Adult or near-adult apatosaurine material supplies the heavy-bodied, long-tailed animal that made Brontosaurus visually memorable.",
        source: "Marsh 1883; AMNH"
      },
      {
        id: "revision",
        label: "Revision",
        age: "classification stage",
        length: "character matrix",
        status: "contested",
        title: "The name depends on characters",
        body: "The 2015 revival rests on anatomical character sampling across many diplodocid specimens, not on one dramatic new fossil discovery.",
        source: "Tschopp et al. 2015"
      }
    ],
    growthPlot: [
      { x: 0, y: 8 },
      { x: 4, y: 21 },
      { x: 8, y: 42 },
      { x: 12, y: 63 },
      { x: 17, y: 80 },
      { x: 23, y: 93 },
      { x: 30, y: 100 }
    ],
    formations: [
      {
        id: "como",
        label: "Como Bluff",
        geography: "Wyoming",
        age: "Morrison Formation, Late Jurassic",
        fossils: "Brontosaurus excelsus and the AMNH mount story both run through Como Bluff collections.",
        setting: "A Bone Wars locality whose fossils moved from quarry ledgers into scientific names and museum spectacle.",
        status: "documented"
      },
      {
        id: "dinosaur",
        label: "Dinosaur Monument",
        geography: "Utah and Colorado borderlands",
        age: "Morrison Formation, Late Jurassic",
        fossils: "Apatosaurus louisae and related skull-history context help correct old reconstructions.",
        setting: "The quarry record clarifies apatosaurine skull and neck readings, even when the subject is Brontosaurus rather than Apatosaurus.",
        status: "documented"
      },
      {
        id: "museums",
        label: "Museum Halls",
        geography: "New York, Chicago, Pittsburgh and New Haven",
        age: "Twentieth-century display history",
        fossils: "Mounted skeletons, sculpted skulls, labels and later renovations shaped the public animal.",
        setting: "The Brontosaurus story is as much about how institutions revised knowledge in public as it is about quarry excavation.",
        status: "modeled"
      }
    ],
    appearanceQuestions: [
      {
        id: "name",
        label: "The public name",
        status: "contested",
        title: "Brontosaurus had better sound design",
        documented: "Brontosaurus was formally synonymized under Apatosaurus in 1903 but stayed familiar in museums, books and popular culture.",
        interpreted: "The name persisted because it was vivid, memorable and attached to visible mounts.",
        open: "Public familiarity is not a taxonomic argument, but it affects how scientific corrections are heard.",
        source: "AMNH; Riggs 1903"
      },
      {
        id: "mounts",
        label: "Mount corrections",
        status: "documented",
        title: "The wrong skull was fixed later",
        documented: "AMNH records the old Camarasaurus-like head and later replacement during fossil-hall renovation.",
        interpreted: "A mount is a public scientific argument, and updating it is part of the evidence trail.",
        open: "Every mount still includes reconstructed posture, soft tissue and missing-element decisions.",
        source: "AMNH"
      },
      {
        id: "revival",
        label: "2015 revival",
        status: "contested",
        title: "Valid genus or taxonomic split?",
        documented: "Tschopp and colleagues found Brontosaurus distinct enough to separate from Apatosaurus in their analysis.",
        interpreted: "Many uses now accept Brontosaurus, but genus boundaries are partly judgment calls around anatomical difference.",
        open: "Future datasets can still revise species assignments or genus-level boundaries.",
        source: "Tschopp et al. 2015"
      }
    ],
    taxonomyTimeline: [
      {
        year: "1877",
        status: "documented",
        title: "Apatosaurus ajax is named",
        body: "Marsh publishes Apatosaurus before Brontosaurus, setting up the later priority problem.",
        source: "Marsh 1877"
      },
      {
        year: "1879",
        status: "documented",
        title: "Brontosaurus excelsus is named",
        body: "Marsh names the thunder lizard from Morrison Formation material at Como Bluff.",
        source: "Marsh 1879"
      },
      {
        year: "1883",
        status: "modeled",
        title: "A restoration becomes an icon",
        body: "Marsh publishes a skeletal restoration that helps turn Brontosaurus into a visual animal, even while skull evidence remained uncertain.",
        source: "Marsh 1883"
      },
      {
        year: "1903",
        status: "documented",
        title: "Riggs synonymizes the name",
        body: "Riggs argues Brontosaurus is not distinct enough from Apatosaurus for a separate genus, making Apatosaurus excelsus the formal combination.",
        source: "Riggs 1903"
      },
      {
        year: "1905",
        status: "documented",
        title: "AMNH mounts the animal",
        body: "The Museum's sauropod mount, then popularly tied to Brontosaurus, gives the public a memorable skeleton even as scientific labels shifted.",
        source: "AMNH"
      },
      {
        year: "2015",
        status: "contested",
        title: "Brontosaurus returns",
        body: "Tschopp, Mateus and Benson revise diplodocids and restore Brontosaurus as a valid genus distinct from Apatosaurus.",
        source: "Tschopp et al. 2015"
      }
    ],
    sources: [
      {
        id: "marsh1877",
        year: "1877",
        category: "description",
        authors: "Marsh, O. C.",
        title: "Notice of new dinosaurian reptiles from the Jurassic formation.",
        publication: "American Journal of Science 14",
        note: "Original publication that includes Apatosaurus ajax, the older name central to the priority issue.",
        href: "https://doi.org/10.2475/ajs.s3-14.84.514"
      },
      {
        id: "marsh1879",
        year: "1879",
        category: "description",
        authors: "Marsh, O. C.",
        title: "Notice of new Jurassic reptiles.",
        publication: "American Journal of Science 18",
        note: "Original naming publication for Brontosaurus excelsus.",
        href: "https://doi.org/10.2475/ajs.s3-18.108.501"
      },
      {
        id: "marsh1883",
        year: "1883",
        category: "description",
        authors: "Marsh, O. C.",
        title: "Principal characters of American Jurassic dinosaurs. Part VI. Restoration of Brontosaurus.",
        publication: "American Journal of Science 26",
        note: "Classic restoration that made Brontosaurus a visually legible sauropod.",
        href: "https://www.biodiversitylibrary.org/part/276614"
      },
      {
        id: "riggs1903",
        year: "1903",
        category: "taxonomy",
        authors: "Riggs, E. S.",
        title: "Structure and relationships of opisthocoelian dinosaurs. Part I. Apatosaurus Marsh.",
        publication: "Field Columbian Museum Geological Series",
        note: "Key work that placed Brontosaurus under Apatosaurus.",
        href: "https://books.google.com/books/about/Structure_and_Relationships_of_Opisthoc.html?id=MYUK1fbwMdcC"
      },
      {
        id: "tschopp2015",
        year: "2015",
        category: "taxonomy",
        authors: "Tschopp, E., Mateus, O. and Benson, R. B. J.",
        title: "A specimen-level phylogenetic analysis and taxonomic revision of Diplodocidae.",
        publication: "PeerJ 3",
        note: "Modern revision that revived Brontosaurus as a valid genus.",
        href: "https://doi.org/10.7717/peerj.857"
      },
      {
        id: "amnh2012",
        year: "2012",
        category: "museums",
        authors: "American Museum of Natural History",
        title: "Apatosaurus: Don't Call It Brontosaurus!",
        publication: "Official museum resource",
        note: "AMNH account of AMNH 460, the 1905 mount, synonymy and skull replacement history.",
        href: "https://www.amnh.org/explore/news-blogs/brontosaurus-apatosaurus"
      },
      {
        id: "amnhDisplay",
        year: "Current",
        category: "museums",
        authors: "American Museum of Natural History",
        title: "Apatosaurus: Sauropod First Displayed in 1905.",
        publication: "Official exhibition resource",
        note: "Display context for the first mounted sauropod and its skull caveat.",
        href: "https://www.amnh.org/exhibitions/permanent/saurischian-dinosaurs/apatosaurus"
      },
      {
        id: "amnhNeck",
        year: "Current",
        category: "anatomy",
        authors: "American Museum of Natural History",
        title: "The Sauropod Puzzle.",
        publication: "Sauropod biomechanics exhibition resource",
        note: "Accessible museum summary of Apatosaurus neck modeling and low-profile posture.",
        href: "https://www.amnh.org/exhibitions/dinosaurs-ancient-fossils/sauropod-biomechanics/the-sauropod-puzzle"
      },
      {
        id: "berman1978",
        year: "1978",
        category: "anatomy",
        authors: "Berman, D. S. and McIntosh, J. S.",
        title: "Skull and relationships of the Upper Jurassic sauropod Apatosaurus (Reptilia, Saurischia).",
        publication: "Bulletin of Carnegie Museum of Natural History 8",
        note: "Classic skull reassessment behind the correction of old apatosaurine head reconstructions.",
        href: "https://doi.org/10.5962/p.228587"
      },
      {
        id: "npsLouisae",
        year: "Current",
        category: "museums",
        authors: "National Park Service",
        title: "Apatosaurus louisae.",
        publication: "Dinosaur National Monument official resource",
        note: "Official context for Carnegie Quarry Apatosaurus material.",
        href: "https://www.nps.gov/places/apatosaurus-louisae.htm"
      },
      {
        id: "carnegieSkull",
        year: "Current",
        category: "museums",
        authors: "Carnegie Museum of Natural History",
        title: "The Two-Headed Dinosaur.",
        publication: "Official museum article",
        note: "Museum discussion of Apatosaurus skull history and the old Camarasaurus head.",
        href: "https://carnegiemnh.org/the-two-headed-dinosaur/"
      },
      {
        id: "demic2013",
        year: "2013",
        category: "feeding",
        authors: "D'Emic, M. D., Whitlock, J. A., Smith, K. M., Fisher, D. C. and Wilson, J. A.",
        title: "Evolution of high tooth replacement rates in sauropod dinosaurs.",
        publication: "PLOS ONE 8",
        note: "Tooth replacement context for diplodocid and sauropod feeding evidence.",
        href: "https://doi.org/10.1371/journal.pone.0069235"
      },
      {
        id: "stevens1999",
        year: "1999",
        category: "anatomy",
        authors: "Stevens, K. A. and Parrish, J. M.",
        title: "Neck posture and feeding habits of two Jurassic sauropod dinosaurs.",
        publication: "Science 284",
        note: "Classic digital neck-posture study including Apatosaurus.",
        href: "https://doi.org/10.1126/science.284.5415.798"
      }
    ],
    sourceCategories: [
      { id: "all", label: "All texts" },
      { id: "description", label: "Description" },
      { id: "taxonomy", label: "Taxonomy" },
      { id: "museums", label: "Museum history" },
      { id: "anatomy", label: "Anatomy" },
      { id: "feeding", label: "Feeding" }
    ]
  };
})();
