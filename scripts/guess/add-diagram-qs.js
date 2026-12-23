// Adds NCERT diagram questions to the NEET and KCET guess papers (guess/neet-bot.js, neet-zoo.js, kcet.js).
// Each new question takes the place of a plain single-correct question of the same chapter in the same paper,
// so every chapter keeps its blueprint share. The figures are the A-D labelled NCERT figures of Diagram MCQs
// (diagram-mcq-assets/). Run once: node scripts/guess/add-diagram-qs.js (it refuses to run twice).
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SIZE = {}; // image sizes, read from the JPEG headers
function jpegSize(f){ const b = fs.readFileSync(f); let i = 2; while(i < b.length){ const m = b[i + 1], l = b.readUInt16BE(i + 2); if(m >= 0xC0 && m <= 0xC3) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]; i += 2 + l; } }
const P = ['Part A', 'Part B', 'Part C', 'Part D'];
const fig = (img, alt, cap) => { const [w, h] = SIZE[img] || (SIZE[img] = jpegSize(path.join(ROOT, 'diagram-mcq-assets', img + '.jpg')));
  return '<figure class="dg"><img src="diagram-mcq-assets/' + img + '.jpg" width="' + w + '" height="' + h + '" alt="' + alt + '" loading="lazy"><figcaption>' + cap + '</figcaption></figure>'; };
// [set, chapter, paper, index in the chapter's list to replace (a plain question of that paper), section, question, figure, options, answer, explanation]
const ADD = [
 /* ---------- NEET Botany ---------- */
 ['nbot','pu1-ch2',1,1,'2.6','The bacteriophage shown infects a bacterium. Which labelled part encloses the viral genetic material that is injected into the host cell?',
  fig('1-2-6','Bacteriophage with four parts marked A, B, C and D','NCERT Class XI Fig. 2.6'),P,2,'C is the head (capsid), which encloses the DNA. A, the tail fibres, attach the phage to the bacterium; D, the sheath, contracts to inject the DNA; B is the collar.'],
 ['nbot','pu1-ch5',1,0,'5.7.2','In the maize grain shown, the proteinaceous layer that separates the endosperm from the embryo, and the sheath that encloses the radicle and root cap, are respectively',
  fig('1-5-15','Monocot (maize) seed with parts marked A, B, C and D','NCERT Class XI Fig. 5.15'),['B and C','A and D','B and D','A and C'],0,'B is the aleurone layer (the proteinaceous outer layer of the endosperm) and C is the coleorhiza around the radicle and root cap. A is the scutellum, the single cotyledon; D is the coleoptile around the plumule.'],
 ['nbot','pu1-ch8',1,0,'8.5.7','In the chloroplast shown, which labelled part holds the enzymes for the synthesis of carbohydrates and proteins, along with small circular DNA and ribosomes?',
  fig('1-8-8','Section of a chloroplast with parts marked A, B, C and D','NCERT Class XI Fig. 8.8'),P,2,'C is the stroma, the matrix with enzymes, double-stranded circular DNA and 70S ribosomes. A thylakoids are stacked into B grana; D stroma lamellae connect the grana.'],
 ['nbot','pu1-ch12',1,0,'12.5','In the electron transport system shown, which labelled complex passes the electrons to molecular oxygen, the final acceptor, forming water?',
  fig('1-12-4','Electron transport system in the inner mitochondrial membrane with complexes marked A, B, C and D','NCERT Class XI Fig. 12.4'),P,2,'C is complex IV, cytochrome c oxidase (cytochromes a and a3 with copper), which reduces O₂ to water. A is complex I (NADH dehydrogenase), B complex III (cytochrome bc₁) and D complex V, the ATP synthase.'],
 ['nbot','pu2-ch1',1,0,'1.2.1','In the enlarged microsporangium shown, which labelled wall layer nourishes the developing pollen grains? Its cells have dense cytoplasm and generally more than one nucleus.',
  fig('2-1-3','Enlarged view of one microsporangium with layers marked A, B, C and D','NCERT Class XII Fig. 1.3'),P,1,'B is the tapetum, the innermost wall layer that nourishes the pollen. D endothecium and C middle layers protect and help dehiscence; A is the sporogenous tissue of microspore mother cells.'],
 ['nbot','pu1-ch3',2,4,'3.2.2','In the moss plant shown, which two labelled parts belong to the diploid sporophyte?',
  fig('1-3-2c','Funaria gametophyte bearing a sporophyte, parts marked A, B, C and D','NCERT Class XI Fig. 3.2 (c)'),['A and C','B and D','A and B','C and D'],0,'The sporophyte (foot, A seta and C capsule) grows on the gametophyte. D, the leafy main axis, and B, the rhizoids, are parts of the haploid gametophyte.'],
 ['nbot','pu1-ch13',2,4,'13.1.1','Which labelled meristems are responsible for the increase in girth (secondary growth) of the plant?',
  fig('1-13-2','Plant showing apical meristems and vascular cambium marked A, B, C and D','NCERT Class XI Fig. 13.2'),['A and D','B and C','A and B','C and D'],1,'B and C are the vascular cambium of shoot and root, lateral meristems that cause secondary growth. A, the shoot apical meristem, and D, the root apical meristem, cause primary growth (elongation).'],
 ['nbot','pu1-ch12',2,1,'12.4.1','In the citric acid cycle shown, GTP is formed by substrate-level phosphorylation when succinyl CoA is converted into the labelled compound',
  fig('1-12-3','Citric acid cycle with compounds marked A, B, C and D','NCERT Class XI Fig. 12.3'),P,3,'D is succinic acid: the change of succinyl CoA to succinic acid gives one GTP. A acetyl CoA joins oxaloacetic acid to form B citric acid; C α-ketoglutaric acid is formed with the release of CO₂ and NADH.'],
 ['nbot','pu2-ch5',2,6,'5.5.1','In the transcription unit shown, which labelled strand has the same sequence as the RNA (with thymine in place of uracil), and which labelled region gives the binding site for RNA polymerase?',
  fig('2-5-9','Transcription unit with promoter, strands and terminator marked A, B, C and D','NCERT Class XII Fig. 5.9'),['D and A','B and A','D and C','B and C'],0,'D is the coding strand (5′→3′, same sequence as the RNA) and A the promoter upstream, where RNA polymerase binds. B is the template strand (3′→5′); C is the terminator at the 3′ end of the coding strand.'],
 ['nbot','pu2-ch1',2,3,'1.2.2','In the anatropous ovule shown, the female gametophyte and the mass of cells with abundant reserve food are respectively',
  fig('2-1-7d2','Anatropous ovule with parts marked A, B, C and D','NCERT Class XII Fig. 1.7 (d)'),['A and B','B and A','A and C','D and B'],0,'A is the embryo sac (female gametophyte) and B the nucellus, which has reserve food. C and D are the outer and inner integuments, which form the seed coat.'],
 ['nbot','pu1-ch3',3,6,'3.3','In the Equisetum plant shown, the sporophylls bearing sporangia are aggregated into compact structures. These are labelled',
  fig('1-3-3','Equisetum plant with parts marked A, B, C and D','NCERT Class XI Fig. 3.3'),P,2,'C is the strobilus (cone), a compact group of sporophylls. B is the underground rhizome; D is a node bearing a whorl of scale leaves and A an internode.'],
 ['nbot','pu1-ch6',3,5,'6.2.6','Which statement about the labelled parts of the dorsiventral leaf shown is correct?',
  fig('1-6-5','T.S. of a dicot leaf with parts marked A, B, C and D','NCERT Class XI Fig. 6.5'),['A is more numerous on the adaxial (upper) surface','B is spongy parenchyma with large air spaces','C is the bundle sheath, a layer of thick-walled cells around the vascular bundle','D lies just below the adaxial epidermis'],2,'C, the bundle sheath, surrounds the vascular bundles. A, the stomata, are more on the abaxial (lower) surface; B is the palisade parenchyma below the upper epidermis; D, the spongy parenchyma, lies below the palisade and above the lower epidermis.'],
 ['nbot','pu1-ch11',3,6,'11.7.1','In the Z scheme shown, which labelled part has P680 as its reaction centre and is linked to the splitting of water?',
  fig('1-11-5','Z scheme of light reaction with parts marked A, B, C and D','NCERT Class XI Fig. 11.5'),P,3,'D is photosystem II (reaction centre P680); the splitting of water on its inner side supplies its electrons. B is photosystem I (P700), A the electron transport system between them and C the NADPH formed at the end.'],
 ['nbot','pu2-ch1',3,7,'1.4.2','In the L.S. of the grass embryo shown, the scutellum and the coleorhiza are labelled respectively',
  fig('2-1-14','L.S. of a grass embryo with parts marked A, B, C and D','NCERT Class XII Fig. 1.14'),['B and C','A and C','B and D','D and A'],0,'B is the scutellum, the single cotyledon on one side of the embryonal axis, and C the coleorhiza, the sheath around the radicle. A is the coleoptile around the plumule; D is the epiblast.'],
 ['nbot','pu1-ch5',3,7,'5.7.1','In the dicot seed shown, the scar through which the seed was attached to the fruit, and the small pore above it, are labelled respectively',
  fig('1-5-14','Dicot seed with parts marked A, B, C and D','NCERT Class XI Fig. 5.14'),['C and B','B and C','A and D','C and D'],0,'C is the hilum, the scar of attachment, and B the micropyle, the small pore above it. A is the radicle and D the plumule of the embryonal axis.'],
 /* ---------- NEET Zoology ---------- */
 ['nzoo','pu1-ch4',1,1,'4.2.11','The figure shows the fundamental characters of chordates. Which labelled structure is replaced by a vertebral column in adult vertebrates?',
  fig('1-4-16','Chordate characters marked A, B, C and D','NCERT Class XI Fig. 4.16'),P,2,'C is the notochord, which is replaced by a cartilaginous or bony vertebral column in adult vertebrates. A are the pharyngeal gill slits, B the dorsal hollow nerve cord and D the post-anal part.'],
 ['nzoo','pu1-ch15',1,0,'15.3.1','In the section of the human heart shown, which labelled part generates the maximum number of action potentials per minute and is therefore called the pacemaker?',
  fig('1-15-2','Section of the human heart with parts marked A, B, C and D','NCERT Class XI Fig. 15.2'),P,2,'C is the sino-atrial (SA) node, which generates 70-75 action potentials a minute and sets the rhythm. A is the atrio-ventricular node, D the bundle of His and B the chordae tendineae, which hold the AV valves.'],
 ['nzoo','pu1-ch18',1,0,'18.4','In the sagittal section of the human brain shown, the centre that controls body temperature, hunger and thirst, and the tract of fibres that connects the two cerebral hemispheres, are respectively',
  fig('1-18-4','Sagittal section of the human brain with parts marked A, B, C and D','NCERT Class XI Fig. 18.4'),['A and D','C and D','A and B','B and C'],0,'A is the hypothalamus (body temperature, eating and drinking, hypothalamic hormones) and D the corpus callosum. B is the cerebellum and C the pons of the hindbrain.'],
 ['nzoo','pu2-ch2',1,0,'2.2','In the female reproductive system shown, fertilisation of the ovum normally takes place in the labelled part',
  fig('2-2-3b','Fallopian tube and ovary with parts marked A, B, C and D','NCERT Class XII Fig. 2.3 (b)'),P,0,'A is the ampulla, the wider part of the oviduct, where fertilisation takes place. B are the fimbriae that collect the ovum, C the funnel-shaped infundibulum and D the narrow isthmus that joins the uterus.'],
 ['nzoo','pu2-ch6',1,1,'6.1','In S.L. Miller\'s experiment shown, which labelled part supplied water vapour to the mixture of CH₄, NH₃ and H₂?',
  fig('2-6-1','Miller\'s experiment apparatus with parts marked A, B, C and D','NCERT Class XII Fig. 6.1'),P,1,'B, the boiling water, supplied the water vapour. C, the spark discharge between D, the electrodes, gave the energy like lightning; A, the condenser, cooled the products, and amino acids collected in the water below.'],
 ['nzoo','pu1-ch7',2,5,'7.2.2','In the internal organs of frog shown, the organ that stores bile and the common chamber through which faeces, urine and sex cells pass out are respectively',
  fig('1-7-2','Internal organs of frog with parts marked A, B, C and D','NCERT Class XI Fig. 7.2'),['B and A','C and A','B and D','D and A'],0,'B is the gall bladder, which stores bile from C, the liver. A is the cloaca, the common chamber that opens out. D are the fat bodies.'],
 ['nzoo','pu1-ch14',2,2,'14.1.1','Which labelled part is a thin elastic cartilaginous flap that prevents the entry of food into the larynx during swallowing?',
  fig('1-14-1','Human respiratory system with parts marked A, B, C and D','NCERT Class XI Fig. 14.1'),P,2,'C is the epiglottis, which covers the glottis while swallowing. D is the trachea, A a bronchiole and B the diaphragm.'],
 ['nzoo','pu1-ch17',2,3,'17.4','In the vertebral column shown, the ribs articulate with the vertebrae of the labelled region',
  fig('1-17-7','Vertebral column (right lateral view) with regions marked A, B, C and D','NCERT Class XI Fig. 17.7'),P,3,'D is the thoracic region (12 vertebrae), with which the 12 pairs of ribs articulate dorsally. C is cervical (7), A lumbar (5) and B the sacrum.'],
 ['nzoo','pu2-ch2',2,4,'2.4','In the graph of the menstrual cycle shown, the hormone whose surge around the middle of the cycle induces ovulation is labelled',
  fig('2-2-9','Ovarian and pituitary hormone levels in the menstrual cycle, marked A, B, C and D','NCERT Class XII Fig. 2.9'),P,1,'B is LH: the LH surge around day 14 induces ovulation. D is FSH, A estrogen (peaks before ovulation) and C progesterone (secreted by the corpus luteum in the luteal phase).'],
 ['nzoo','pu2-ch9',2,7,'9.3.3','In the polymerase chain reaction shown, which labelled step needs a thermostable DNA polymerase isolated from Thermus aquaticus?',
  fig('2-9-6','Polymerase chain reaction with steps marked A, B, C and D','NCERT Class XII Fig. 9.6'),P,0,'A is extension, in which Taq polymerase extends the primers using the nucleotides; it stays active at the high temperature of denaturation. B is denaturation, C annealing and D the primers.'],
 ['nzoo','pu1-ch16',3,5,'16.1','In the human urinary system shown, which labelled part is an endocrine gland and not a part of the excretory system?',
  fig('1-16-1','Human urinary system with parts marked A, B, C and D','NCERT Class XI Fig. 16.1'),P,3,'D is the adrenal gland on top of the kidney, an endocrine gland. A is the renal artery, C the ureter and B the urinary bladder.'],
 ['nzoo','pu1-ch19',3,6,'19.2.7','In the adrenal gland shown, the region that secretes adrenaline and noradrenaline (the emergency hormones) and the region that secretes corticoids are respectively',
  fig('1-19-4','Adrenal gland on the kidney with parts marked A, B, C and D','NCERT Class XI Fig. 19.4'),['D and A','A and D','C and B','D and C'],0,'D is the adrenal medulla (catecholamines) and A the adrenal cortex (glucocorticoids and mineralocorticoids). C is the whole adrenal gland and B the kidney.'],
 ['nzoo','pu1-ch17',3,7,'17.4','In the rib cage shown, the labelled ribs that do not articulate directly with the sternum but join the seventh rib with hyaline cartilage are',
  fig('1-17-8','Ribs and rib cage with parts marked A, B, C and D','NCERT Class XI Fig. 17.8'),P,3,'D are the false ribs (8th, 9th and 10th pairs). C are the true ribs (first seven pairs), joined to B, the sternum; A is the vertebral column.'],
 ['nzoo','pu2-ch2',3,8,'2.1','In the male reproductive system shown, which labelled gland\'s secretion also helps in the lubrication of the penis?',
  fig('2-2-1b','Male reproductive system with parts marked A, B, C and D','NCERT Class XII Fig. 2.1 (b)'),P,1,'B is the bulbourethral gland. A, the seminal vesicle, and C, the prostate, also add to the seminal plasma; D is the epididymis, which stores sperms.'],
 ['nzoo','pu2-ch10',3,6,'10.2.1','In the maturation of pro-insulin shown, which labelled part is removed and is absent in mature insulin?',
  fig('2-10-3','Maturation of pro-insulin into insulin, parts marked A, B, C and D','NCERT Class XII Fig. 10.3'),P,0,'A is the free C peptide, removed during maturation. Mature insulin keeps only B, the B peptide, and C, the A peptide, joined by disulphide bridges; D is the proinsulin.'],
 /* ---------- KCET ---------- */
 ['kcet','pu2-ch1',1,0,'1.2','In the L.S. of a flower shown, the landing platform for pollen grains is the labelled part',
  fig('2-1-1','L.S. of a flower with parts marked A, B, C and D','NCERT Class XII Fig. 1.1'),P,3,'D is the stigma, which receives the pollen. A is the style, C the ovary and B the anther.'],
 ['kcet','pu2-ch2',1,1,'2.2','Which labelled layer of the uterus undergoes cyclical changes during the menstrual cycle, and which shows strong contractions during delivery?',
  fig('2-2-3b2','Uterus with layers marked A, B, C and D','NCERT Class XII Fig. 2.3 (b)'),['C and A','A and C','B and A','C and B'],0,'C, the endometrium, changes during the cycle and A, the thick smooth-muscle myometrium, contracts during delivery. B is the perimetrium and D the cervix.'],
 ['kcet','pu2-ch5',1,2,'5.6.1','In the figure, the labelled part that is complementary to the codon and base-pairs with it is',
  fig('2-5-12','tRNA and mRNA during translation, parts marked A, B, C and D','NCERT Class XII Fig. 5.12'),P,3,'D is the anticodon loop of the tRNA, which pairs with B, the codon on C, the mRNA. A is the tRNA, the adapter molecule.'],
 ['kcet','pu1-ch6',1,0,'6.1.1','In the stomatal apparatus shown, the specialised epidermal cells in the vicinity of the guard cells are labelled',
  fig('1-6-1','Stomata with bean-shaped guard cells, parts marked A, B, C and D','NCERT Class XI Fig. 6.1'),P,0,'A are the subsidiary cells. D are the bean-shaped guard cells around B, the stomatal pore; C are ordinary epidermal cells.'],
 ['kcet','pu1-ch19',1,0,'19.2','Which labelled gland secretes thymosins and degenerates in old individuals?',
  fig('1-19-1','Locations of endocrine glands marked A, B, C and D','NCERT Class XI Fig. 19.1'),P,2,'C is the thymus, which secretes thymosins (for T-lymphocytes) and degenerates with age. A is the pineal, B the adrenal and D the pancreas.'],
 ['kcet','pu1-ch8',1,0,'8.5.10','In the nucleus shown, the spherical structure that is the active site of ribosomal RNA synthesis is labelled',
  fig('1-8-11','Structure of the nucleus with parts marked A, B, C and D','NCERT Class XI Fig. 8.11'),P,3,'D is the nucleolus, the site of rRNA synthesis. A is a nuclear pore, B the nuclear membrane and C the nucleoplasm.'],
 ['kcet','pu2-ch1',2,5,'1.2.2','In the anatropous ovule shown, the stalk that attaches the ovule to the placenta is labelled',
  fig('2-1-7d','Anatropous ovule with parts marked A, B, C and D','NCERT Class XII Fig. 1.7 (d)'),P,1,'B is the funicle. A, the hilum, is where the body of the ovule fuses with the funicle; C is the chalazal pole and D the micropyle.'],
 ['kcet','pu2-ch2',2,4,'2.1','In the figure, the seminiferous tubules open into the vasa efferentia through the labelled part',
  fig('2-2-1b2','Male reproductive system with parts marked A, B, C and D','NCERT Class XII Fig. 2.1 (b)'),P,3,'D is the rete testis. B, the vasa efferentia, lead to the epididymis and then C, the vas deferens; A are the testicular lobules with the seminiferous tubules.'],
 ['kcet','pu2-ch5',2,7,'5.1.2','In the nucleosome shown, the H1 histone is labelled',
  fig('2-5-4','Nucleosome with parts marked A, B, C and D','NCERT Class XII Fig. 5.4'),P,2,'C is the H1 histone. D, the negatively charged DNA, wraps around A, the positively charged histone octamer (B, the core of histone molecules).'],
 ['kcet','pu1-ch13',2,1,'13.3','In the sequence of development of a plant cell shown, the stage in which cells undergo structural changes in their walls and protoplasm to perform specific functions is',
  fig('1-13-8','Sequence of the developmental process in a plant cell, stages marked A, B, C and D','NCERT Class XI Fig. 13.8'),P,1,'B is differentiation. A is plasmatic growth (cell division), C expansion (elongation) and D senescence.'],
 ['kcet','pu1-ch7',2,1,'7.2.2','In the male reproductive system of frog shown, the testes are connected to the kidneys by the labelled ducts',
  fig('1-7-3','Male reproductive system of frog with parts marked A, B, C and D','NCERT Class XI Fig. 7.3'),P,0,'A are the vasa efferentia (10-12), which join the testes to the kidneys. B is the testis, C the fat bodies and D the urinogenital duct that opens into the cloaca.'],
 ['kcet','pu1-ch16',2,1,'16.1','The Malpighian body (renal corpuscle) in the figure is formed by the labelled parts',
  fig('1-16-3','Nephron with blood vessels, parts marked A, B, C and D','NCERT Class XI Fig. 16.3'),['B and D','A and B','C and D','A and C'],0,'B, the glomerulus, and D, the Bowman\'s capsule around it, form the Malpighian body. C is the afferent arteriole and A Henle\'s loop.'],
 ['kcet','pu2-ch2',3,8,'2.3','In the human sperm shown, the cap-like structure filled with enzymes that help in fertilisation of the ovum is labelled',
  fig('2-2-6','Structure of a human sperm with parts marked A, B, C and D','NCERT Class XII Fig. 2.6'),P,1,'B is the acrosome. A is the haploid nucleus; C, the middle piece, has many D mitochondria for the energy for movement.'],
 ['kcet','pu1-ch5',3,2,'5.2.1','In the root tip shown, the root hairs arise from the cells of the labelled region',
  fig('1-5-3','Regions of the root tip marked A, B, C and D','NCERT Class XI Fig. 5.3'),P,3,'D is the region of maturation, from whose epidermal cells root hairs arise. B is the root cap, C the region of meristematic activity and A the region of elongation.'],
 ['kcet','pu1-ch11',3,2,'11.6','In the light harvesting complex shown, a single chlorophyll a molecule forms the labelled part',
  fig('1-11-4','Light harvesting complex with parts marked A, B, C and D','NCERT Class XI Fig. 11.4'),P,0,'A is the reaction centre, a chlorophyll a molecule. C are the accessory pigment molecules of the antenna that pass on the energy of B, the photon; D is the primary acceptor.'],
 ['kcet','pu1-ch18',3,2,'18.2','In the neuron shown, the granular bodies in the cell body and dendrites are labelled',
  fig('1-18-1','Structure of a neuron with parts marked A, B, C and D','NCERT Class XI Fig. 18.1'),P,1,'B are Nissl\'s granules. C are the dendrites, D a node of Ranvier on the myelinated axon and A a synaptic knob with synaptic vesicles.'],
 ['kcet','pu1-ch3',3,2,'3.2.1','In the female thallus of Marchantia shown, the labelled structures that hold asexual buds, which detach and grow into new individuals, are',
  fig('1-3-2','Female thallus of Marchantia with parts marked A, B and C','NCERT Class XI Fig. 3.2 (a)'),['Part A','Part B','Part C','None of these'],2,'C are the gemma cups, which hold the gemmae (asexual buds). A are the rhizoids and B the archegoniophore, which bears the female sex organs.'],
 ['kcet','pu2-ch11',3,7,'11.1.1','In the age pyramids shown, the one that represents a growing population is labelled',
  fig('2-11-1','Age pyramids of human populations marked A, B and C','NCERT Class XII Fig. 11.1'),['Part A','Part B','Part C','None of these'],2,'C is the expanding (triangular) pyramid, with a large base of pre-reproductive individuals. A is stable (bell-shaped) and B declining (urn-shaped).'],
];
const FILES = { nbot: 'guess/neet-bot.js', nzoo: 'guess/neet-zoo.js', kcet: 'guess/kcet.js' };
global.window = {};
for(const k in FILES) eval(fs.readFileSync(path.join(ROOT, FILES[k]), 'utf8'));
const G = window.GUESS;
for(const a of ADD){
  const [set, ch, paper, i, sec, q, f, opts, ans, ex] = a, L = G[set][ch], n = L.length / 3, idx = i;
  if(Math.floor(i / n) !== paper - 1) throw new Error(set + ' ' + ch + ' P' + paper + ': index ' + i + ' is not in that paper (n=' + n + ')');
  if(L[i][5]) throw new Error(set + ' ' + ch + ' P' + paper + ' #' + idx + ' is not a plain question (' + L[i][5] + '): already done?');
  L[i] = [sec, q + f, opts, ans, ex, 'dg'];
}
// write each file back: keep its header comment, one question per line
for(const k in FILES){
  const file = path.join(ROOT, FILES[k]), src = fs.readFileSync(file, 'utf8');
  const head = src.slice(0, src.indexOf('window.GUESS.' + k + ' = {'));
  let out = head + 'window.GUESS.' + k + ' = {\n';
  out += Object.keys(G[k]).map(ch => JSON.stringify(ch) + ': [\n' + G[k][ch].map(q => ' ' + JSON.stringify(q)).join(',\n') + '\n]').join(',\n');
  fs.writeFileSync(file, out + '\n};\n');
}
console.log('added', ADD.length, 'diagram questions');
