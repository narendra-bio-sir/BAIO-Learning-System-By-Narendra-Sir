window.CAROUSELS['pu2-ch5'] = {
  ch: 5, title: 'MOLECULAR BASIS OF INHERITANCE',
  slides: [
    { type: 'cover', a: 'MOLECULAR<br>BASIS OF', b: 'INHERITANCE · DNA TO PROTEIN',
      list: ['DNA structure & packaging', 'Replication', 'Transcription & genetic code', 'Translation & lac operon', 'Genome project & fingerprinting'] },

    { h: 'Structure of DNA', k: 'Double helix', fig: 'dna',
      pts: ['Nucleotide = **nitrogen base + pentose sugar + phosphate**; base joins sugar by an **N-glycosidic** bond',
            'Nucleotides join by **3′–5′ phosphodiester** bonds; **Chargaff**: A = T and G = C'],
      box: ['trap', 'Human DNA is about **2.2 m** long; the haploid genome has **3.3 × 10⁹ bp**. E. coli has **4.6 × 10⁶ bp**.'] },

    { h: 'Packaging of DNA', k: 'How 2.2 m fits in a nucleus',
      fig: { flow: [['DNA', 'negatively charged'], ['Nucleosome', 'histone octamer + ~200 bp'], ['Chromatin fibre', '"beads on a string"'], ['Chromosome', 'at metaphase']] },
      pts: ['**Histones** are rich in **lysine and arginine**, so they are positively charged and hold DNA',
            'Extra packaging needs **non-histone chromosomal (NHC) proteins**'],
      box: ['tip', '**Euchromatin** = loose, light, **active**. **Heterochromatin** = dense, dark, **inactive**.'] } ,

    { h: 'Search for Genetic Material', k: 'Three classic experiments',
      fig: { flow: [['Griffith, 1928', 'S and R strains of Streptococcus pneumoniae in mice: "transforming principle"', '🐁'],
                    ['Avery, MacLeod, McCarty, 1944', 'the transforming principle is **DNA**', '🧪'],
                    ['Hershey & Chase, 1952', 'phage with ³²P (DNA) and ³⁵S (protein): only DNA enters bacteria', '🦠']] },
      pts: ['**RNA was the first genetic material**; it is reactive and can act as a catalyst',
            'DNA is more stable (2′-OH absent, thymine in place of uracil), so it became the genetic material'] },

    { h: 'DNA Replication', k: 'Semi-conservative',
      fig: { flow: [['¹⁵N / ¹⁵N', 'parent DNA (heavy)'], ['Gen 1', 'all hybrid ¹⁵N / ¹⁴N'], ['Gen 2', 'half hybrid, half light ¹⁴N / ¹⁴N']] },
      pts: ['**Meselson & Stahl (1958)**: E. coli in ¹⁵N, then ¹⁴N; DNA separated by **CsCl density gradient**',
            '**DNA polymerase** works only **5′ → 3′**: leading strand is continuous, lagging strand in **Okazaki fragments**',
            'Fragments are joined by **DNA ligase**; replication starts at the **origin (ori)**, in **S phase**'],
      box: ['tip', 'Semi-conservative = each new DNA keeps **one old strand + one new strand**. Taylor showed it in **Vicia faba**.'] },

    { h: 'Transcription', k: 'DNA → RNA',
      table: [['Enzyme (eukaryotes)', 'Makes'],
              ['RNA polymerase I', 'rRNAs: 28S, 18S, 5.8S'], ['RNA polymerase II', 'hnRNA (precursor of mRNA)'], ['RNA polymerase III', 'tRNA, 5S rRNA, snRNAs']],
      pts: ['Transcription unit = **promoter + structural gene + terminator**; template strand runs **3′ → 5′**',
            'hnRNA processing: **splicing** (introns out), **capping** (methyl guanosine triphosphate at 5′), **tailing** (poly-A at 3′)'],
      box: ['trap', 'Bacteria have **one** RNA polymerase for all RNAs. In eukaryotes **introns** are removed and **exons** joined.'] },

    { h: 'The Genetic Code', k: 'Triplet · 64 codons',
      fig: { stats: [['64', 'codons'], ['61', 'code for amino acids'], ['3', 'stop: UAA, UAG, UGA'], ['AUG', 'start codon = methionine']] },
      pts: ['Code is **triplet, unambiguous, degenerate** (many codons for one amino acid), **comma-less, nearly universal**',
            'George Gamow proposed the triplet; **Nirenberg** and **Har Gobind Khorana** cracked the code'],
      box: ['trap', '**Frameshift**: inserting or deleting 1 or 2 bases changes the reading frame; 3 bases add or remove one amino acid.'] },

    { h: 'Translation', k: 'mRNA → protein',
      fig: { flow: [['Charging of tRNA', 'amino acid attached (aminoacylation)'], ['Initiation', 'small subunit meets mRNA at AUG'], ['Elongation', 'peptide bonds; rRNA acts as ribozyme'], ['Termination', 'stop codon + release factor']] },
      pts: ['**tRNA** is the adapter: its **anticodon** pairs with the mRNA codon',
            'Untranslated regions (**UTRs**) on both ends of mRNA help efficient translation'],
      box: ['tip', 'In bacteria **23S rRNA** works as the ribozyme that makes peptide bonds.'] },

    { h: 'The lac Operon', k: 'Jacob & Monod · E. coli', fig: 'lac',
      pts: ['**Lactose** is the inducer; the repressor comes from the **i gene**',
            'This is **negative regulation**: the repressor switches the operon off'] },

    { h: 'Human Genome Project', k: '1990 → 2003',
      fig: { stats: [['3.16 bn', 'base pairs (3164.7 million)'], ['30,000', 'genes, about'], ['2%', 'or less codes for proteins'], ['99.9%', 'bases same in all people']] },
      pts: ['Largest known gene: **dystrophin** (2.4 million bases); average gene: about 3000 bases',
            '**Chromosome 1** has the most genes (2968), **Y** the fewest (231)',
            'About **1.4 million SNPs** (single base differences) were found'] },

    { h: 'DNA Fingerprinting', k: 'Alec Jeffreys · VNTR',
      fig: { flow: [['Isolate DNA'], ['Cut', 'restriction enzymes'], ['Separate & blot', 'gel electrophoresis → nylon membrane (Southern blot)'], ['Hybridise', 'labelled VNTR probe'], ['Autoradiogram', 'band pattern']] },
      pts: ['Uses **repetitive (satellite) DNA**; **VNTRs** differ in copy number between people',
            'Uses: **forensics**, **paternity tests**, population and evolution studies'],
      box: ['trap', 'Every person has a unique band pattern except **identical twins**. Polymorphism is the basis.'] },

    { h: 'Quick Revision', k: 'NEET · KCET one-liners',
      table: [['Fact', 'Answer'],
              ['Proved DNA is genetic material', 'Hershey & Chase'], ['Semi-conservative replication', 'Meselson & Stahl'], ['Joins Okazaki fragments', 'DNA ligase'],
              ['Histones are rich in', 'Lysine, arginine'], ['Start codon', 'AUG (methionine)'], ['Stop codons', 'UAA, UAG, UGA'],
              ['Inducer of lac operon', 'Lactose'], ['Largest human gene', 'Dystrophin'], ['DNA fingerprinting probe', 'VNTR']] }
  ]
};
