window.CAROUSELS['pu2-ch2'] = {
  ch: 2, title: 'HUMAN REPRODUCTION',
  slides: [
    { type: 'cover', a: 'HUMAN<br>REPRODUCTION', b: 'GAMETES TO BIRTH',
      list: ['Male & female systems', 'Spermatogenesis & oogenesis', 'Menstrual cycle', 'Fertilisation & implantation', 'Pregnancy & parturition'] },

    { h: 'Male Reproductive System', k: 'Testes, ducts and glands',
      fig: { cards: [['🥚', 'Testes', '~250 lobules, each with **1–3 seminiferous tubules**'], ['🧪', 'Leydig cells', 'between the tubules; secrete **androgens**'],
                     ['🛤️', 'Ducts', 'rete testis → vasa efferentia → **epididymis** → vas deferens → urethra'], ['💧', 'Glands', '**seminal vesicles** (paired), **prostate**, **bulbourethral** (paired)']] },
      pts: ['**Sertoli cells** in the tubules nourish the developing sperm',
            'Each testis is oval, about **4–5 cm long** and **2–3 cm wide**'],
      box: ['trap', 'The **scrotum** keeps the testes **2–2.5 °C below** body temperature. Sperm cannot form at normal body temperature.'] },

    { h: 'Female Reproductive System', k: 'Ovaries, oviducts, uterus',
      fig: { cards: [['🥚', 'Ovaries', 'make the ovum and the hormones **estrogen and progesterone**'], ['🌀', 'Oviduct', '10–12 cm: **infundibulum** (fimbriae) → **ampulla** → **isthmus**'],
                     ['🫀', 'Uterus', 'wall: **perimetrium**, **myometrium** (contracts at birth), **endometrium** (cyclic)'], ['🍼', 'Mammary glands', 'alveoli → tubules → ducts → **lactiferous duct** → nipple']] },
      pts: ['**Fimbriae** collect the ovum released from the ovary',
            'The cervical canal and the vagina together form the **birth canal**'],
      box: ['trap', 'Fertilisation happens at the **ampullary–isthmic junction** of the oviduct, not in the uterus.'] },

    { h: 'Spermatogenesis', k: 'In the seminiferous tubules · from puberty',
      fig: { flow: [['Spermatogonium (2n, 46)', 'multiplies by mitosis'], ['Primary spermatocyte (2n)', 'meiosis I'], ['2 secondary spermatocytes (n, 23)', 'meiosis II'],
                    ['4 spermatids (n)', 'spermiogenesis'], ['4 spermatozoa', 'released by spermiation']], v: 1 },
      pts: ['**GnRH** → pituitary releases **LH** (acts on Leydig cells: androgens) and **FSH** (acts on Sertoli cells: spermiogenesis)'],
      box: ['tip', '**1 primary spermatocyte → 4 sperms.** Spermiogenesis changes shape (spermatid → sperm); spermiation releases them.'] },

    { h: 'Structure of a Sperm', k: 'Head, neck, middle piece, tail', fig: 'sperm',
      pts: ['**Acrosome** holds enzymes that help the sperm enter the ovum',
            '**Middle piece** is packed with mitochondria that power the tail',
            'One ejaculate has **200–300 million** sperms'],
      box: ['trap', 'For normal fertility: at least **60%** sperms of normal shape and size, and at least **40%** with vigorous motility.'] },

    { h: 'Oogenesis', k: 'Starts before birth · completes on fertilisation',
      fig: { flow: [['Oogonia (2n)', 'formed in the fetal ovary; none added after birth'], ['Primary oocyte', 'starts meiosis I, then pauses at prophase I'], ['Primary → secondary → tertiary follicle', 'the tertiary follicle has an antrum'],
                    ['Secondary oocyte + 1st polar body', 'meiosis I finishes inside the tertiary follicle'], ['Graafian follicle → ovulation', 'secondary oocyte released'], ['Ovum + 2nd polar body', 'meiosis II finishes only when a sperm enters']], v: 1 },
      box: ['trap', 'Only **60,000–80,000** primary follicles are left in each ovary at puberty. **1 oocyte → 1 ovum** (plus polar bodies).'] },

    { h: 'Sperm vs Ovum Formation', k: 'Most asked comparison',
      table: [['Feature', 'Spermatogenesis', 'Oogenesis'],
              ['Where', 'Seminiferous tubules', 'Ovary'], ['Starts', 'At puberty', 'Before birth'], ['Goes on', 'Continuously', 'In cycles; stops at menopause'],
              ['From 1 mother cell', '4 sperms', '1 ovum + polar bodies'], ['Meiosis II', 'Finished in the testis', 'Finished only after sperm entry'], ['Size of gamete', 'Small, motile', 'Large, non-motile']] },

    { h: 'Menstrual Cycle', k: 'About 28–29 days',
      fig: { flow: [['Menstrual', 'days 1–5 · endometrium sheds', '🩸'], ['Follicular', 'FSH, LH rise · follicle grows · endometrium regrows', '🌱'],
                    ['Ovulation', 'day ~14 · LH surge', '🥚'], ['Luteal', 'corpus luteum · progesterone', '🛡️']] },
      pts: ['First cycle = **menarche**; cycles stop at about 50 years = **menopause**',
            '**Progesterone** from the corpus luteum keeps the endometrium ready for implantation',
            'No fertilisation → corpus luteum degenerates → endometrium breaks down → next menstruation'],
      box: ['trap', 'The **LH surge** in the middle of the cycle causes **ovulation**. Menstruation happens only if the ovum is **not** fertilised.'] },

    { h: 'Fertilisation & Implantation', k: 'Oviduct → uterus',
      fig: { flow: [['Fertilisation', 'ampullary–isthmic junction'], ['Cleavage', 'mitotic divisions'], ['Morula', '8–16 blastomeres'], ['Blastocyst', 'trophoblast + inner cell mass'], ['Implantation', 'in the endometrium']] },
      pts: ['Sperm entry triggers the oocyte to **finish meiosis II**',
            'Sex is fixed at fertilisation: an **X sperm → girl**, a **Y sperm → boy**',
            'The **inner cell mass** has **stem cells** that can form every tissue and organ'],
      box: ['tip', 'Remember the trip as **F-C-M-B-I**: Fertilisation, Cleavage, Morula, Blastocyst, Implantation.'] },

    { h: 'Pregnancy & Placenta', k: 'About 9 months',
      fig: { cards: [['🧬', 'Placenta hormones', '**hCG, hPL, estrogens, progestogens**'], ['🪶', 'Relaxin', 'from the **ovary** in late pregnancy'],
                     ['💓', 'After 1 month', 'the heart forms'], ['✋', 'End of month 2', 'limbs and digits'], ['🫁', 'End of 12 weeks', 'most organ systems formed'], ['👶', 'Month 5', 'first movements, hair on the head']], cols: 3 },
      pts: ['Chorionic villi + uterine tissue form the **placenta**; the **umbilical cord** joins it to the embryo',
            'Inner cell mass → 3 germ layers: **ectoderm, mesoderm, endoderm**'] },

    { h: 'Parturition & Lactation', k: 'Birth and milk',
      fig: { flow: [['Fully developed fetus + placenta', 'send signals'], ['Fetal ejection reflex'], ['Oxytocin', 'from the pituitary'], ['Strong uterine contractions', 'birth of the baby']] },
      pts: ['Parturition is controlled by a complex **neuroendocrine** mechanism',
            '**Colostrum**, the milk of the first few days, has **IgA antibodies** that protect the newborn'],
      box: ['trap', 'Oxytocin causes uterine contractions; contractions cause more oxytocin. This loop continues until the baby is born.'] },

    { h: 'Quick Revision', k: 'NEET · KCET one-liners',
      table: [['Fact', 'Answer'],
              ['Androgen-secreting cells', 'Leydig cells'], ['Nourish sperms', 'Sertoli cells'], ['Site of fertilisation', 'Ampullary–isthmic junction'],
              ['Causes ovulation', 'LH surge'], ['Keeps the endometrium ready', 'Progesterone'], ['Stage that implants', 'Blastocyst'],
              ['Hormone for birth', 'Oxytocin'], ['Antibody in colostrum', 'IgA'], ['Placental hormones', 'hCG, hPL, estrogens, progestogens']] }
  ]
};
