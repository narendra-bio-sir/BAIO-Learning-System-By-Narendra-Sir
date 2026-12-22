window.CAROUSELS['pu1-ch17'] = {
  ch: 17, title: 'LOCOMOTION AND MOVEMENT',
  slides: [
    { type: 'cover', a: 'LOCOMOTION &<br>MOVEMENT', b: 'MUSCLES AND BONES',
      list: ['Types of movement', 'Muscle structure', 'Sliding filament theory', 'Skeletal system & joints', 'Disorders'] },

    { h: 'Types of Movement & Muscle', k: 'How cells and bodies move',
      fig: { cards: [['🫧', 'Amoeboid', '**macrophages, leucocytes**: pseudopodia by streaming of cytoplasm'], ['🌀', 'Ciliary', 'clears dust in the **trachea**; moves **ova** in the oviduct'], ['💪', 'Muscular', 'limbs, jaws, tongue']], cols: 3 },
      table: [['Muscle', 'Look', 'Control'],
              ['Skeletal', 'Striated', 'Voluntary'], ['Visceral (smooth)', 'Not striated', 'Involuntary'], ['Cardiac', 'Striated, branched', 'Involuntary']] },

    { h: 'Inside a Skeletal Muscle', k: 'From fascicle to sarcomere',
      pts: ['Muscle bundles (**fascicles**) are held by **fascia**; each fibre is a **syncytium** (many nuclei)',
            '**Sarcolemma** = membrane; **sarcoplasmic reticulum** = store of **Ca²⁺**',
            'Myofibrils show **light I-bands (actin)** and **dark A-bands (myosin)**',
            '**Z-line** bisects the I-band; **M-line** is in the middle of the A-band; **H-zone** = part of A-band without thin filaments'],
      box: ['tip', '**Sarcomere** = the part of a myofibril between **two Z-lines**: the unit of contraction.'] },

    { h: 'Contractile Proteins', k: 'Actin and myosin',
      fig: { vs: [['Actin (thin filament)', '#0F8A76', ['Two **F-actin** strands (polymers of **G-actin**) wound together', '**Tropomyosin** runs along it', '**Troponin** covers the myosin-binding sites at rest']],
                  ['Myosin (thick filament)', '#C2185B', ['Made of **meromyosin** units', '**Heavy meromyosin**: globular head + short arm = **cross arm**', 'Head has **ATPase** and binding sites for ATP and actin']]] } },

    { h: 'Sliding Filament Theory', k: 'How a muscle contracts',
      fig: { flow: [['Nerve signal', 'at the **neuromuscular junction**; **acetylcholine** released'], ['Ca²⁺ released', 'from the sarcoplasmic reticulum'], ['Ca²⁺ binds troponin', 'actin binding sites exposed'],
                    ['Cross bridge', 'energised myosin head binds actin and pulls it to the centre'], ['Sarcomere shortens', 'Z-lines come closer']], v: 1 },
      box: ['trap', 'During contraction the **I-band shortens**, but the **A-band keeps its length**.'] },

    { h: 'Red vs White Fibres', k: 'Two kinds of muscle fibre',
      fig: { vs: [['Red fibres', '#C2185B', ['Rich in **myoglobin**', 'Many **mitochondria**', '**Aerobic**: work for long']],
                  ['White fibres', '#2C6BD6', ['Little myoglobin', 'Few mitochondria, much **sarcoplasmic reticulum**', '**Anaerobic**: quick, tire fast']]] },
      box: ['tip', 'Repeated contraction builds up **lactic acid**, causing **fatigue**.'] },

    { h: 'Skeletal System', k: '206 bones',
      fig: { stats: [['80', 'axial skeleton'], ['126', 'appendicular skeleton'], ['22', 'skull bones'], ['26', 'vertebrae']] },
      pts: ['Skull: **8 cranial + 14 facial**; plus **hyoid** and **6 ear ossicles**; skull is **dicondylic**',
            'Vertebrae: **cervical 7, thoracic 12, lumbar 5**, sacral 1, coccygeal 1; the first is the **atlas**',
            'Ribs: **12 pairs**: true **1–7**, false **8–10** (vertebrochondral), floating **11–12**'] },

    { h: 'Limbs & Girdles', k: 'Appendicular skeleton',
      table: [['Forelimb', 'Hind limb'],
              ['Humerus', 'Femur (longest bone)'], ['Radius + ulna', 'Tibia + fibula'], ['Carpals 8', 'Tarsals 7'], ['Metacarpals 5', 'Metatarsals 5'], ['Phalanges 14', 'Phalanges 14'], ['—', 'Patella (knee cap)']],
      pts: ['**Pectoral girdle**: clavicle + scapula (**glenoid cavity**); **pelvic girdle**: ilium, ischium, pubis fused (**acetabulum**)'] },

    { h: 'Joints', k: 'Where bones meet',
      rows: [['Fibrous', '**no movement**: sutures of the skull', '#7A4B00'],
             ['Cartilaginous', '**limited movement**: between vertebrae', '#D2691E'],
             ['Ball and socket', 'humerus and pectoral girdle', '#5B2EE0'], ['Hinge', 'knee', '#0F8A76'], ['Pivot', 'atlas and axis', '#C2185B'],
             ['Gliding', 'between carpals', '#2C6BD6'], ['Saddle', 'carpal and metacarpal of the **thumb**', '#5B2EE0']],
      box: ['tip', 'Synovial joints have a **fluid-filled synovial cavity**: free movement.'] },

    { h: 'Disorders', k: 'Muscles and bones',
      fig: { cards: [['⚡', 'Myasthenia gravis', '**autoimmune**; neuromuscular junction; fatigue, paralysis'], ['📉', 'Muscular dystrophy', 'progressive degeneration; often **genetic**'],
                     ['🧂', 'Tetany', 'rapid spasms: **low Ca²⁺** in body fluid'], ['🦴', 'Osteoporosis', 'less bone mass; low **oestrogen** is a cause'],
                     ['🔥', 'Arthritis', 'inflammation of joints'], ['💎', 'Gout', '**uric acid crystals** in joints']] } },

    { h: 'Quick Revision', k: 'NEET · KCET one-liners',
      table: [['Fact', 'Answer'],
              ['Ca²⁺ store in muscle', 'Sarcoplasmic reticulum'], ['Unit of contraction', 'Sarcomere'], ['Covers binding sites', 'Troponin'],
              ['Shortens on contraction', 'I-band'], ['Total bones', '206'], ['Longest bone', 'Femur'],
              ['Floating ribs', '11th and 12th pairs'], ['Pivot joint', 'Atlas and axis'], ['Low Ca²⁺ spasms', 'Tetany']] }
  ]
};
