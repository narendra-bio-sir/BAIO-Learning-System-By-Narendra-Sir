/* PU-I Ch13 — Plant Growth and Development: KCET practice, descriptive questions, board important, glossary,
   tree, compare matrix, study tips and the Important Diagrams list. Built into pu1-ch13.html by build.js. */
const E='Easy', M='Medium', H='Hard';

/* ---------- KCET: [format, difficulty, q, [correct, ...wrong], explanation, colA?, colB?] ---------- */
const kcet = {
  'growth': [
    ['recall',E,'Growth in plants is:',['Irreversible and permanent increase in size','Reversible increase in size','Only increase in water content','Only increase in number of leaves'],'NCERT definition.'],
    ['recall',M,'The open form of growth in plants is due to:',['Meristems','Permanent tissues','Vascular bundles','Stomata'],'Meristems keep adding cells.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-i','A-i, B-ii','Both i','Both ii'],'Apical meristems: length; lateral meristems: girth.',['A. Apical meristems','B. Lateral meristems'],['i. Increase in girth (secondary growth)','ii. Elongation along the axis (primary growth)']],
    ['statement',H,'Which of the following is/are correct?\n(i) Growth of a pollen tube is measured by its length\n(ii) Growth of a watermelon is mainly increase in cell number\n(iii) Growth of a dorsiventral leaf is measured as surface area',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Watermelon grows by increase in cell size.'],
    ['recall',M,'One maize root apical meristem can give rise to more than:',['17,500 new cells per hour','3,50,000 cells per hour','1,750 cells per hour','175 cells per day'],'NCERT.'],
    ['diagram',M,'In NCERT Fig. 13.2, the lateral meristem marked ? in the shoot increases the girth of the organ. It is the:',['Vascular cambium','Shoot apical meristem','Root apical meristem','Intercalary meristem'],'Lateral meristems (vascular and cork cambium) cause secondary growth.'],
    ['diagram',M,'In NCERT Fig. 13.1 (germination in bean), the part of the seedling marked ? lies below the cotyledons, above the root. It is the:',['Hypocotyl','Epicotyl','Epicotyl hook','Seed coat'],'The hypocotyl lies between the cotyledons and the radicle.'],
    ['recall',M,'Growth at the cellular level is mainly due to increase in:',['Protoplasm','Cell wall','Vacuole size only','Water only'],'NCERT.']
  ],
  'phases': [
    ['recall',E,'The three phases of growth are:',['Meristematic, elongation and maturation','Lag, log and stationary','Juvenile, adult and old','Division, death and decay'],'NCERT.'],
    ['recall',M,'Cells with thin primary cellulosic walls and abundant plasmodesmata are in the:',['Meristematic phase','Elongation phase','Maturation phase','Senescent phase'],'NCERT.'],
    ['recall',M,'Increased vacuolation and cell enlargement are features of the:',['Elongation phase','Meristematic phase','Maturation phase','Lag phase'],'NCERT.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-i','A-i, B-ii','Both i','Both ii'],'Maturation: maximal size; meristematic: division.',['A. Meristematic phase','B. Maturation phase'],['i. Maximal wall thickening and protoplasmic modification','ii. Constantly dividing cells at the apex']],
    ['statement',H,'Which of the following is/are correct?\n(i) The zone of elongation lies just behind the meristem\n(ii) Maturation-zone cells divide actively\n(iii) Meristematic cells have large conspicuous nuclei',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Maturation-zone cells do not divide.'],
    ['diagram',M,'In NCERT Fig. 13.3 (parallel line technique), the zones A&ndash;D marked ? immediately behind the root apex have elongated the most. They represent the:',['Zone of elongation','Meristematic zone','Zone of maturation','Root cap'],'Zones A, B, C and D elongated most.'],
    ['recall',M,'Zones of elongation in a root are detected by the:',['Parallel line technique','Auxanometer','Potometer','Respirometer'],'NCERT Fig. 13.3.'],
    ['recall',M,'Most tissues studied in plant anatomy represent the phase of:',['Maturation','Elongation','Division','Lag'],'NCERT.']
  ],
  'rates': [
    ['recall',E,'L<sub>t</sub> = L<sub>0</sub> + rt represents:',['Arithmetic growth','Geometric growth','Sigmoid growth','Relative growth only'],'Linear curve.'],
    ['recall',M,'In W<sub>1</sub> = W<sub>0</sub> e<sup>rt</sup>, r is called the:',['Efficiency index (relative growth rate)','Absolute growth rate','Base of logarithm','Time of growth'],'NCERT.'],
    ['recall',M,'A root elongating at a constant rate shows:',['Arithmetic growth','Geometric growth','Exponential growth','No growth'],'NCERT.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-i','A-i, B-ii','Both i','Both ii'],'Arithmetic: linear; geometric: sigmoid.',['A. Arithmetic growth','B. Geometric growth'],['i. Sigmoid curve','ii. Linear curve']],
    ['statement',H,'Leaves A (5 cm<sup>2</sup>) and B (50 cm<sup>2</sup>) both grow by 5 cm<sup>2</sup>. Which is/are correct?\n(i) Their absolute growth is equal\n(ii) Leaf B has the higher relative growth rate\n(iii) Leaf A has the higher relative growth rate',['(i) and (iii) only','(ii) only','(i) and (ii) only','(iii) only'],'A grew 100%, B 10%.'],
    ['diagram',M,'In NCERT Fig. 13.6 (sigmoid growth curve), the phase marked ? at the start shows slow growth. It is the:',['Lag phase','Exponential phase','Stationary phase','Maturation phase'],'Initial slow growth is the lag phase; it is followed by the exponential (log) phase.'],
    ['diagram',H,'In NCERT Fig. 13.6, growth levels off in the phase marked ?. This is mainly because of:',['Limited nutrient supply','Unlimited nutrients','Increased cell division','Excess light'],'Stationary phase.'],
    ['recall',M,'Turgidity of cells helps in:',['Extension growth','Cell death','Dormancy','Lignification'],'Water is needed for growth.']
  ],
  'differentiation': [
    ['recall',E,'Development is the sum of:',['Growth and differentiation','Growth and death','Division and senescence','Dedifferentiation and death'],'NCERT.'],
    ['recall',M,'Formation of interfascicular cambium from parenchyma is:',['Dedifferentiation','Redifferentiation','Differentiation','Senescence'],'NCERT.'],
    ['recall',M,'Heterophylly due to environment is seen in:',['Buttercup','Cotton','Coriander','Larkspur'],'Leaves in air and water.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-i','A-i, B-ii','Both i','Both ii'],'Dedifferentiation gives cambium; redifferentiation gives secondary tissues.',['A. Dedifferentiation','B. Redifferentiation'],['i. Secondary xylem from cambium','ii. Cork cambium from parenchyma']],
    ['statement',H,'Which of the following is/are correct?\n(i) Differentiation in plants is open\n(ii) Tracheary elements keep their protoplasm\n(iii) Plasticity is shown by heterophylly',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Tracheary elements lose protoplasm.'],
    ['diagram',M,'In NCERT Fig. 13.8 (sequence of development in a plant cell), the process marked ? follows plasmatic growth and leads to a mature cell. It is:',['Differentiation','Dedifferentiation','Senescence','Cell division'],'Plasmatic growth &rarr; differentiation &rarr; mature cell.'],
    ['diagram',M,'In NCERT Fig. 13.9 (b), buttercup forms finely dissected leaves in the habitat marked ?. This habitat is:',['Water','Terrestrial (air)','Desert','Saline soil'],'Heterophylly due to environment.'],
    ['recall',M,'An intrinsic intercellular factor controlling development is:',['Plant growth regulator','Light','Temperature','Water'],'PGRs.']
  ],
  'pgr': [
    ['recall',E,'Which is a gaseous PGR?',['Ethylene','Auxin','Cytokinin','ABA'],'C<sub>2</sub>H<sub>4</sub>.'],
    ['recall',M,'Kinetin is chemically a/an:',['Adenine derivative','Indole compound','Terpene','Carotenoid derivative'],'NCERT.'],
    ['recall',M,'Bakanae disease of rice is caused by:',['<i>Gibberella fujikuroi</i>','<i>Pythium</i>','<i>Puccinia</i>','<i>Xanthomonas</i>'],'Kurosawa (1926).'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-i','A-i, B-ii','Both i','Both ii'],'Cousins: ethylene; Went: auxin.',['A. H.H. Cousins','B. F.W. Went'],['i. Auxin from oat coleoptile tips','ii. Volatile substance from ripe oranges']],
    ['statement',H,'Which of the following is/are correct?\n(i) Inhibitor-B, abscission II and dormin are chemically identical\n(ii) Kinetin was crystallised by Kurosawa\n(iii) ABA is a carotenoid derivative',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Miller et al. crystallised kinetin.'],
    ['diagram',M,'In NCERT Fig. 13.10, the coleoptile marked ? has its tip removed and does not bend towards light. This shows that:',['The tip is the source of the transmittable influence (auxin)','Light is not needed for bending','The base makes auxin','Coleoptiles never bend'],'Darwins&rsquo; experiment on canary grass.'],
    ['recall',M,'Charles and Francis Darwin observed phototropism in coleoptiles of:',['Canary grass','Oat','Rice','Wheat'],'NCERT.'],
    ['recall',M,'Which PGR group is largely an inhibitor though it fits either group?',['Ethylene','Auxin','Gibberellin','Cytokinin'],'NCERT.']
  ],
  'auxin': [
    ['recall',E,'Auxin was first isolated from:',['Human urine','Oat coleoptile','Coconut milk','Fungus'],'NCERT.'],
    ['recall',M,'Which is a synthetic auxin?',['2,4-D','IAA','IBA','Zeatin'],'NAA and 2,4-D are synthetic.'],
    ['recall',M,'Apical dominance is caused by:',['Auxin','Cytokinin','ABA','Gibberellin'],'Apical bud inhibits lateral buds.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-i','A-i, B-ii','Both i','Both ii'],'2,4-D: weedicide; IBA: rooting.',['A. 2,4-D','B. IBA'],['i. Rooting of stem cuttings','ii. Kills dicot weeds']],
    ['statement',H,'Which of the following is/are correct about auxins?\n(i) They induce parthenocarpy in tomato\n(ii) They promote flowering in pineapple\n(iii) They prevent abscission of all old leaves',['(i) and (ii) only','(iii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'They promote abscission of older leaves.'],
    ['diagram',M,'In NCERT Fig. 13.11, the plant marked ? has its apical bud removed. Its lateral buds:',['Grow into branches','Remain dormant','Die','Form roots'],'Decapitation removes apical dominance.'],
    ['recall',M,'Decapitation is widely practised in:',['Tea plantations and hedge-making','Rice fields','Sugarcane fields','Brewing'],'NCERT.'],
    ['recall',M,'2,4-D does not affect:',['Mature monocot plants','Dicot weeds','Broad-leaved weeds','Any weed'],'Selective weedicide.']
  ],
  'gibcyto': [
    ['recall',E,'All gibberellins are:',['Acidic','Basic','Gaseous','Neutral proteins'],'NCERT.'],
    ['recall',M,'Bolting in cabbage is induced by:',['Gibberellins','Cytokinins','ABA','Ethylene'],'Internode elongation before flowering.'],
    ['recall',M,'A natural cytokinin isolated from corn kernels is:',['Zeatin','Kinetin','IAA','GA<sub>3</sub>'],'Kinetin is not natural.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-i','A-i, B-ii','Both i','Both ii'],'GA lengthens grape stalks; cytokinin delays leaf senescence.',['A. Gibberellin','B. Cytokinin'],['i. Delay of leaf senescence by nutrient mobilisation','ii. Increase in length of grape stalks']],
    ['statement',H,'Which of the following is/are correct?\n(i) GA<sub>3</sub> speeds up malting in brewing\n(ii) Kinetin occurs naturally in plants\n(iii) Cytokinins help overcome apical dominance',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Kinetin is not natural.'],
    ['diagram',M,'In this table comparing gibberellins and cytokinins, the source marked ? from which kinetin was first discovered is:',['Autoclaved herring sperm DNA','Coconut milk','Corn kernels','Human urine'],'Kinetin: a modified adenine from herring sperm DNA.'],
    ['recall',M,'Spraying sugarcane with gibberellins increases yield by up to:',['20 tonnes per acre','2 tonnes per acre','200 tonnes per acre','5 tonnes per hectare'],'Longer stems.'],
    ['recall',M,'Natural cytokinins are synthesised in:',['Root apices, developing shoot buds and young fruits','Old leaves','Dead wood','Mature seeds only'],'Rapid cell division.']
  ],
  'ethaba': [
    ['recall',E,'The stress hormone is:',['Abscisic acid','Ethylene','Auxin','Cytokinin'],'NCERT.'],
    ['recall',M,'Ethephon promotes female flowers in:',['Cucumber','Mango','Pineapple','Apple'],'Increases yield.'],
    ['recall',M,'The rise in respiration during fruit ripening is called:',['Respiratory climacteric','Respiratory quotient','Oxidative phosphorylation','Bolting'],'Ethylene.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-i','A-i, B-ii','Both i','Both ii'],'Ethylene ripens; ABA closes stomata.',['A. Ethylene','B. ABA'],['i. Stomatal closure','ii. Fruit ripening']],
    ['statement',H,'Which of the following is/are correct?\n(i) Ethylene breaks seed and bud dormancy\n(ii) ABA promotes seed germination\n(iii) ABA acts as an antagonist to GAs',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(i) and (ii) only'],'ABA inhibits germination.'],
    ['diagram',M,'In this table comparing ethylene and ABA, the special role of ABA marked ? is:',['Stomatal closure; stress hormone','Fruit ripening','Bolting','Rooting of cuttings'],'ABA closes stomata and increases stress tolerance.'],
    ['recall',M,'In deep-water rice, ethylene promotes:',['Internode and petiole elongation','Leaf fall','Dormancy','Stomatal closure'],'Keeps leaves above water.'],
    ['recall',M,'Ethephon is used for thinning of:',['Cotton, cherry and walnut','Rice','Tea','Sugarcane'],'Accelerates abscission.']
  ]
};

/* ---------- Descriptive: [marks, difficulty, question, answer] ---------- */
const desc = {
  'growth': [
    [1,E,'Define growth.','An irreversible permanent increase in size of an organ or its parts or even of an individual cell.'],
    [1,E,'What is the first step in plant growth?','Seed germination.'],
    [2,M,'Why is plant growth said to be indeterminate? What is the open form of growth?','(i) Plants retain the capacity for unlimited growth throughout life because of meristems. (ii) Open form of growth: new cells are always being added to the plant body by the activity of meristems.'],
    [2,M,'Distinguish between primary and secondary growth.','(i) Primary growth: by root and shoot apical meristems; elongation along the axis. (ii) Secondary growth: by lateral meristems (vascular cambium and cork cambium); increase in girth; in dicots and gymnosperms.'],
    [2,M,'Is the swelling of a piece of wood in water growth? Why?','No. (i) It is reversible imbibition of water. (ii) It involves no metabolism and no increase in protoplasm, whereas growth is irreversible and metabolic.'],
    [3,M,'How is growth measured? Give examples.','(i) Growth is mainly increase in protoplasm, which is hard to measure, so proportional parameters are used: fresh weight, dry weight, length, area, volume and cell number. (ii) Maize root apex: cell number (&gt; 17,500 cells per hour); watermelon: cell size (up to 3,50,000 times). (iii) Pollen tube: length; dorsiventral leaf: surface area.'],
    [3,H,'Why is no single parameter good enough to show growth throughout the life of a flowering plant?','(i) Different parts grow in different ways: meristems by cell number, fruits by cell size, pollen tubes by length, leaves by area. (ii) Fresh weight changes with water content and dry weight needs destroying the plant. (iii) So the parameter must suit the organ and the stage of growth.'],
    [5,H,'Describe the characteristics of plant growth.','<b>Growth</b> is an irreversible permanent increase in size, accompanied by metabolism at the expense of energy. <b>Indeterminate</b>: plants keep the capacity for unlimited growth because of meristems; new cells are always added (open form of growth). <b>Primary growth</b> by root and shoot apical meristems (elongation); <b>secondary growth</b> by vascular cambium and cork cambium (girth) in dicots and gymnosperms. <b>Measurable</b>: by fresh weight, dry weight, length, area, volume and cell number &mdash; maize root apex (&gt; 17,500 cells/hour), watermelon (cell size up to 3,50,000 times), pollen tube (length), dorsiventral leaf (area). Growth begins with <b>seed germination</b> under favourable conditions.']
  ],
  'phases': [
    [1,E,'Name the three phases of growth.','Meristematic, elongation and maturation.'],
    [1,E,'Which technique is used to detect zones of elongation?','The parallel line technique.'],
    [2,M,'Give the characteristics of cells in the meristematic phase.','(i) Constantly dividing; rich in protoplasm with large conspicuous nuclei. (ii) Primary, thin, cellulosic walls with abundant plasmodesmatal connections.'],
    [2,M,'What are the features of the phase of elongation?','(i) Increased vacuolation and cell enlargement. (ii) New cell wall deposition; the zone lies just behind the meristem.'],
    [2,M,'What happens in the phase of maturation?','(i) Cells attain their maximal size in terms of wall thickening and protoplasmic modifications. (ii) Most tissues and cell types studied in anatomy represent this phase.'],
    [3,M,'Explain the parallel line technique.','(i) A young root is marked with ink lines at equal intervals. (ii) After some time, marks in the zone just behind the apex move far apart while others stay close. (iii) In NCERT Fig. 13.3, zones A, B, C and D immediately behind the apex elongated most &mdash; the zone of elongation.'],
    [3,H,'Distinguish between the three phases of growth.','Meristematic: at apex, constant division, rich protoplasm, thin primary walls. Elongation: just behind meristem, vacuolation, enlargement, new wall deposition. Maturation: further away, maximal size, wall thickening and protoplasmic modification.'],
    [5,H,'Describe the phases of growth with reference to a root tip.','The period of growth has <b>three phases</b>. <b>Meristematic phase</b>: constantly dividing cells at the root and shoot apex; rich protoplasm, large conspicuous nuclei; primary, thin, cellulosic walls with abundant plasmodesmata. <b>Elongation phase</b>: cells just proximal to the meristem; increased vacuolation, cell enlargement and new cell wall deposition. <b>Maturation phase</b>: further from the apex; cells attain maximal size in wall thickening and protoplasmic modifications; most tissues represent this phase. The zone of elongation is detected by the <b>parallel line technique</b> (NCERT Fig. 13.3): zones A&ndash;D just behind the apex elongate most.']
  ],
  'rates': [
    [1,E,'Define growth rate.','The increased growth per unit time.'],
    [1,E,'Write the equation for arithmetic growth.','L<sub>t</sub> = L<sub>0</sub> + rt.'],
    [2,M,'What is arithmetic growth? Give an example.','(i) After mitosis only one daughter cell continues to divide while the other differentiates and matures; growth is at a constant rate (linear curve). (ii) Example: a root elongating at a constant rate.'],
    [2,M,'What is the efficiency index?','(i) In W<sub>1</sub> = W<sub>0</sub> e<sup>rt</sup>, r is the relative growth rate. (ii) It measures the ability of the plant to produce new plant material, called the efficiency index.'],
    [2,M,'Differentiate between absolute and relative growth rate.','(i) Absolute growth rate: total growth per unit time. (ii) Relative growth rate: growth per unit time per unit initial parameter (common basis).'],
    [3,M,'Explain the sigmoid growth curve.','(i) In geometric growth, growth is first slow (lag phase), then rapid at an exponential rate (log phase), then slows due to limited nutrients (stationary phase). (ii) Plotting size against time gives an S-shaped (sigmoid) curve. (iii) It is typical of all cells, tissues and organs of a plant in a natural environment.'],
    [3,H,'Leaves A and B have areas 5 cm<sup>2</sup> and 50 cm<sup>2</sup>; both grow by 5 cm<sup>2</sup>. Which shows higher relative growth rate and why?','(i) Absolute growth is equal (5 cm<sup>2</sup> each). (ii) Relative growth: A = 5/5 = 100%; B = 5/50 = 10%. (iii) So leaf A has the higher relative growth rate, as growth per unit initial area is greater.'],
    [5,H,'Describe arithmetic and geometric growth with equations and curves. List the conditions for growth.','<b>Arithmetic growth</b>: one daughter cell divides, the other matures; root elongating at constant rate; <b>L<sub>t</sub> = L<sub>0</sub> + rt</b>; linear curve. <b>Geometric growth</b>: both daughter cells divide; lag, exponential (log) and stationary phases; <b>W<sub>1</sub> = W<sub>0</sub> e<sup>rt</sup></b> (r = relative growth rate / efficiency index; e = base of natural logarithms); sigmoid curve; final size depends on initial size. <b>Conditions for growth</b>: water (cell enlargement, turgidity, medium for enzymes), oxygen (metabolic energy), nutrients (protoplasm, energy), optimum temperature, and light and gravity as signals.']
  ],
  'differentiation': [
    [1,E,'Define differentiation.','Maturation of cells from apical meristems and cambium to perform specific functions.'],
    [1,E,'What is plasticity?','The ability of plants to follow different pathways in response to environment or phases of life to form different structures.'],
    [2,M,'Define dedifferentiation with an example.','(i) Living differentiated cells regain the capacity to divide. (ii) Example: interfascicular cambium and cork cambium formed from parenchyma cells.'],
    [2,M,'What is redifferentiation? Give examples.','(i) Cells produced by dedifferentiated tissue again lose the capacity to divide and mature to perform specific functions. (ii) Examples: secondary xylem, secondary phloem, cork.'],
    [2,M,'What is heterophylly? Give examples.','(i) Different shapes of leaves on the same plant, an example of plasticity. (ii) Phase of life: cotton, coriander, larkspur (juvenile vs adult); environment: buttercup (air vs water).'],
    [3,M,'&lsquo;Both growth and differentiation in higher plants are open.&rsquo; Comment.','(i) Growth is open: meristems keep adding new cells throughout life (indeterminate). (ii) Differentiation is open: cells from the same meristem form different structures depending on position. (iii) E.g., cells away from the root apical meristem form root-cap cells, those at the periphery form epidermis.'],
    [3,H,'What is development? Give the sequence of development of a plant cell.','(i) Development is all changes an organism goes through from germination to senescence; development = growth + differentiation. (ii) Sequence: meristematic cell &rarr; cell division, plasmatic growth &rarr; expansion (elongation) &rarr; differentiation, maturation &rarr; mature cell &rarr; senescence &rarr; death (NCERT Fig. 13.8). (iii) It is controlled by intrinsic (genetic, PGRs) and extrinsic (light, temperature, water, O<sub>2</sub>, nutrition) factors.'],
    [5,H,'Explain differentiation, dedifferentiation and redifferentiation. Add a note on plasticity.','<b>Differentiation</b>: cells from apical meristems and cambium mature for specific functions with changes in wall and protoplasm; e.g., tracheary elements lose protoplasm and form lignocellulosic secondary walls. <b>Dedifferentiation</b>: differentiated living cells regain capacity to divide; e.g., interfascicular cambium and cork cambium from parenchyma; callus in tissue culture. <b>Redifferentiation</b>: products of such meristems lose capacity to divide and mature; e.g., secondary xylem, phloem, cork. Differentiation is <b>open</b> (root cap vs epidermis). <b>Plasticity</b>: different structures in response to environment or phase of life; <b>heterophylly</b> in cotton, coriander, larkspur (phase) and buttercup (air vs water).']
  ],
  'pgr': [
    [1,E,'What are PGRs?','Small, simple molecules of diverse chemical composition that regulate growth; plant hormones or phytohormones.'],
    [1,E,'Who discovered the bakanae disease effect in rice?','E. Kurosawa (1926).'],
    [2,M,'Name the chemical nature of any four PGRs.','IAA: indole compound; kinetin: adenine derivative; ABA: carotenoid derivative; GA<sub>3</sub>: terpene; ethylene: gas.'],
    [2,M,'Classify PGRs based on their functions.','(i) Growth promoters: auxins, gibberellins, cytokinins (division, enlargement, flowering, fruiting). (ii) Growth inhibitors: ABA (dormancy, abscission, stress); ethylene fits either but is largely an inhibitor.'],
    [2,M,'How was ethylene discovered?','(i) H.H. Cousins (1910) confirmed release of a volatile substance from ripened oranges. (ii) It hastened ripening of stored unripened bananas; it was later identified as ethylene.'],
    [3,M,'Describe the experiment that led to the discovery of auxin.','(i) Charles and Francis Darwin observed that coleoptiles of canary grass bend towards unilateral light (phototropism). (ii) Experiments showed that the tip was the site of a transmittable influence causing bending (NCERT Fig. 13.10). (iii) F.W. Went isolated auxin from tips of oat coleoptiles.'],
    [3,H,'How were cytokinins and ABA discovered?','(i) Skoog found tobacco internode callus proliferated only if auxin medium had vascular tissue extract, yeast extract, coconut milk or DNA. (ii) Miller et al. (1955) crystallised the active substance, kinetin. (iii) Mid-1960s: inhibitor-B, abscission II and dormin were found to be chemically identical and named abscisic acid.'],
    [5,H,'List the five main groups of natural PGRs. Write a note on the discovery of any one and the discovery of all in brief.','Five groups: <b>auxins, gibberellins, cytokinins, abscisic acid and ethylene</b>. All discoveries were accidental. <b>Auxin</b>: Darwins observed phototropism in canary grass coleoptiles; tip is the source; F.W. Went isolated auxin from oat coleoptile tips. <b>Gibberellin</b>: bakanae (foolish seedling) disease of rice by <i>Gibberella fujikuroi</i>; Kurosawa (1926) produced symptoms with sterile fungal filtrates; gibberellic acid identified. <b>Cytokinin</b>: Skoog &mdash; tobacco callus needed coconut milk/yeast extract/DNA; Miller et al. (1955) crystallised kinetin. <b>ABA</b>: inhibitor-B, abscission II, dormin identical (mid-1960s). <b>Ethylene</b>: Cousins (1910), volatile from ripe oranges ripened bananas.']
  ],
  'auxin': [
    [1,E,'Name two natural auxins.','IAA and IBA.'],
    [1,E,'What is decapitation?','Removal of the shoot tip, which leads to growth of lateral buds.'],
    [2,M,'What is apical dominance? How is it used in practice?','(i) The growing apical bud inhibits the growth of lateral (axillary) buds. (ii) Decapitation removes it; used in tea plantations and hedge-making to make plants bushy.'],
    [2,M,'Why is 2,4-D used to prepare weed-free lawns?','(i) 2,4-D, a synthetic auxin, kills dicotyledonous weeds. (ii) It does not affect mature monocots like lawn grass.'],
    [2,M,'Name two synthetic auxins and give one use of auxins in horticulture.','(i) NAA and 2,4-D. (ii) Auxins initiate rooting in stem cuttings for plant propagation (also parthenocarpy in tomato).'],
    [3,M,'Give any three physiological effects of auxins.','(i) Initiate rooting in stem cuttings. (ii) Promote flowering in pineapple; induce parthenocarpy in tomato. (iii) Cause apical dominance; control xylem differentiation; prevent early fruit and leaf drop but promote abscission of older ones.'],
    [3,H,'Explain apical dominance with reference to NCERT Fig. 13.11.','(i) In plant (a), the apical bud is intact and lateral buds stay suppressed by auxin from the apex. (ii) In plant (b), the apical bud is removed (decapitation) and lateral buds grow into branches. (iii) This shows auxin from the apical bud causes apical dominance.'],
    [5,H,'Describe the discovery, types and physiological effects of auxins.','<b>Discovery</b>: Darwins &mdash; canary grass coleoptile bends to light, tip is the source; Went isolated auxin from oat coleoptile tips. First isolated from <b>human urine</b>; Greek <i>auxein</i> = to grow. <b>Types</b>: natural IAA, IBA; synthetic NAA, 2,4-D. Produced at growing apices, migrate to regions of action. <b>Effects</b>: rooting in stem cuttings; flowering in pineapple; prevent early fruit and leaf drop but promote abscission of old ones; <b>apical dominance</b> (decapitation in tea and hedges); <b>parthenocarpy</b> in tomato; <b>herbicide</b> 2,4-D kills dicot weeds, not mature monocots; xylem differentiation and cell division.']
  ],
  'gibcyto': [
    [1,E,'Name the first gibberellin discovered.','Gibberellic acid (GA<sub>3</sub>).'],
    [1,E,'Name a natural cytokinin.','Zeatin.'],
    [2,M,'What is bolting? Which PGR promotes it?','(i) Internode elongation just prior to flowering in rosette plants like beet and cabbage. (ii) Gibberellins.'],
    [2,M,'How do gibberellins increase the yield of sugarcane?','(i) Sugarcane stores sugar in its stem. (ii) GAs increase stem length, raising yield by as much as 20 tonnes per acre.'],
    [2,M,'How was kinetin discovered? Is it natural?','(i) From autoclaved herring sperm DNA; a modified form of adenine. (ii) No, kinetin does not occur naturally in plants.'],
    [3,M,'Give any three uses of gibberellins.','(i) Increase length of grape stalks. (ii) Elongate apples and improve shape; delay senescence to extend market period. (iii) Speed up malting in brewing; increase sugarcane yield; early seed production in conifers.'],
    [3,H,'Give the physiological effects of cytokinins.','(i) Promote cytokinesis; made in regions of rapid division (root apices, shoot buds, young fruits). (ii) Produce new leaves, chloroplasts, lateral and adventitious shoots; overcome apical dominance. (iii) Promote nutrient mobilisation and delay leaf senescence.'],
    [5,H,'Write a note on gibberellins: discovery, nature and agricultural uses.','<b>Discovery</b>: bakanae (foolish seedling) disease of rice by <i>Gibberella fujikuroi</i>; Kurosawa (1926) caused symptoms with sterile fungal filtrates; active substance gibberellic acid. <b>Nature</b>: more than 100 GAs (GA<sub>1</sub>, GA<sub>2</sub>, GA<sub>3</sub>&hellip;) from fungi and plants; all acidic; GA<sub>3</sub> first and most studied. <b>Uses</b>: longer grape stalks; elongated, well-shaped apples; delay senescence (longer market period); malting in brewing; sugarcane yield up to 20 tonnes/acre; early seeds in juvenile conifers; <b>bolting</b> in beet and cabbage.']
  ],
  'ethaba': [
    [1,E,'What is respiratory climacteric?','The rise in rate of respiration during ripening of fruits, enhanced by ethylene.'],
    [1,E,'Name the stress hormone.','Abscisic acid (ABA).'],
    [2,M,'Why is ABA called the stress hormone?','(i) It stimulates closure of stomata during water stress. (ii) It increases the tolerance of plants to various stresses.'],
    [2,M,'What is ethephon? Give two uses.','(i) The most widely used source of ethylene; releases ethylene slowly in the plant. (ii) Hastens ripening of tomatoes and apples; promotes female flowers in cucumber; thinning of cotton, cherry, walnut.'],
    [2,M,'How does ethylene help deep-water rice?','(i) It promotes rapid internode/petiole elongation. (ii) Leaves and upper parts of the shoot remain above water.'],
    [3,M,'Give any three physiological effects of ethylene.','(i) Promotes fruit ripening and respiratory climacteric. (ii) Promotes senescence and abscission of leaves and flowers; breaks seed and bud dormancy (peanut, potato). (iii) Horizontal growth, swelling of axis, apical hook in dicot seedlings; root hair formation.'],
    [3,H,'Give the physiological effects of ABA.','(i) General growth and metabolism inhibitor; inhibits seed germination. (ii) Stimulates stomatal closure; increases stress tolerance (stress hormone). (iii) Role in seed development, maturation and dormancy; helps seeds withstand desiccation; antagonist to GAs.'],
    [5,H,'Which PGR would you use to (a) induce rooting in a twig (b) quickly ripen a fruit (c) delay leaf senescence (d) induce growth in axillary buds (e) bolt a rosette plant (f) induce immediate stomatal closure?','(a) <b>Auxin</b> (IBA/NAA) &mdash; initiates roots in cuttings. (b) <b>Ethylene</b> (ethephon) &mdash; hastens ripening. (c) <b>Cytokinin</b> &mdash; nutrient mobilisation delays senescence. (d) <b>Cytokinin</b> &mdash; overcomes apical dominance. (e) <b>Gibberellin</b> &mdash; internode elongation before flowering. (f) <b>Abscisic acid</b> &mdash; stimulates stomatal closure.']
  ]
};

/* ---------- Board important (2026-27 blueprint: Ch13 = 7 marks; 1M x2, 2M x1, 3M x1) ---------- */
const board = {
  intro:'Chapter 13 carries <b>7 marks</b> in the 2026-27 I PUC blueprint: <b>two 1-mark</b>, <b>one 2-mark</b> and <b>one 3-mark</b> question. Most frequent areas: <b>definitions</b> (growth, differentiation, dedifferentiation, plasticity), <b>arithmetic vs geometric growth</b>, the <b>sigmoid curve</b>, <b>discovery of PGRs</b>, and <b>physiological effects</b> of auxins, gibberellins, cytokinins, ethylene and ABA. Practise the NCERT exercise &ldquo;which PGR would you use&rdquo; well.',
  parts:[
    {label:'Very Short Answer (VSA — 1 Mark Each)', marks:1, items:[
      {q:'Define growth.', a:'An irreversible permanent increase in size of an organ, its parts or an individual cell.'},
      {q:'What is the open form of growth?', a:'Growth in which new cells are always added by meristems.'},
      {q:'Define dedifferentiation.', a:'Regaining of the capacity to divide by living differentiated cells.'},
      {q:'What is plasticity?', a:'Ability of plants to form different structures in response to environment or phase of life.'},
      {q:'Name a plant showing heterophylly due to environment.', a:'Buttercup.'},
      {q:'What is apical dominance?', a:'Inhibition of lateral buds by the growing apical bud.'},
      {q:'Name a synthetic auxin used as a weedicide.', a:'2,4-D.'},
      {q:'What is bolting?', a:'Internode elongation just prior to flowering in rosette plants.'},
      {q:'Name the gaseous PGR.', a:'Ethylene.'},
      {q:'Which PGR is called the stress hormone?', a:'Abscisic acid.'},
      {q:'What is respiratory climacteric?', a:'Rise in respiration rate during fruit ripening.'},
      {q:'Name a natural cytokinin.', a:'Zeatin.'}
    ]},
    {label:'Short Answer I (SA-I — 2 Marks Each)', marks:2, items:[
      {q:'Distinguish between arithmetic and geometric growth.', a:'Arithmetic: one daughter cell divides, L<sub>t</sub> = L<sub>0</sub> + rt, linear curve. Geometric: both divide, W<sub>1</sub> = W<sub>0</sub> e<sup>rt</sup>, sigmoid curve.'},
      {q:'Differentiate absolute and relative growth rate.', a:'Absolute: total growth per unit time. Relative: growth per unit time per unit initial parameter.'},
      {q:'Why is ABA called the stress hormone?', a:'Closes stomata and increases tolerance to stresses.'},
      {q:'Give two uses of gibberellins.', a:'Longer grape stalks; sugarcane yield; malting; apple shape; bolting.'},
      {q:'Give two effects of cytokinins.', a:'Overcome apical dominance; delay leaf senescence; new leaves and chloroplasts.'},
      {q:'What is ethephon? Give one use.', a:'Source of ethylene; ripens tomatoes/apples, female flowers in cucumber.'},
      {q:'Define dedifferentiation and redifferentiation with examples.', a:'Parenchyma &rarr; cork cambium (dedifferentiation); cambium &rarr; secondary xylem (redifferentiation).'}
    ]},
    {label:'Short Answer II / Explanatory (SA-II — 3 Marks Each)', marks:3, items:[
      {q:'Explain the phases of growth.', a:'Meristematic (division, thin walls, plasmodesmata); elongation (vacuolation, enlargement, new walls); maturation (maximal size, wall thickening).'},
      {q:'Explain the sigmoid growth curve with a diagram.', a:'Lag, exponential (log) and stationary phases; geometric growth; typical of cells, tissues, organs.'},
      {q:'Write a note on the discovery of PGRs.', a:'Darwins and Went (auxin); Kurosawa (GA); Skoog and Miller (kinetin); ABA (three inhibitors); Cousins (ethylene).'},
      {q:'Give three physiological effects of auxin.', a:'Rooting, apical dominance, parthenocarpy, 2,4-D weedicide, flowering in pineapple, xylem differentiation.'},
      {q:'Give three effects of ethylene.', a:'Fruit ripening (climacteric), breaks dormancy, deep-water rice elongation, female flowers in cucumber, abscission.'},
      {q:'&lsquo;Growth and differentiation in plants are open.&rsquo; Comment.', a:'Meristems add cells throughout life; same meristem gives different structures by position.'}
    ]},
    {label:'Long Answer (LA — 5 Marks Each)', marks:5, items:[
      {q:'Which PGR would you use to (a) root a twig (b) ripen a fruit (c) delay leaf senescence (d) grow axillary buds (e) bolt a rosette plant (f) close stomata?', a:'Auxin; ethylene; cytokinin; cytokinin; gibberellin; ABA.'},
      {q:'Describe arithmetic and geometric growth with equations and graphs.', a:'L<sub>t</sub> = L<sub>0</sub> + rt (linear); W<sub>1</sub> = W<sub>0</sub> e<sup>rt</sup> (sigmoid); efficiency index.'},
      {q:'Write the physiological effects of gibberellins and cytokinins.', a:'GA: grapes, apple, senescence, malting, sugarcane, conifers, bolting. Cytokinin: division, leaves, chloroplasts, lateral shoots, senescence delay.'}
    ]}
  ],
  diagrams:[
    {title:'Idealised Sigmoid Growth Curve', labels:'Size/weight of the organ (Y-axis), Time (X-axis), Lag phase, Exponential (log) phase, Stationary phase'},
    {title:'Sequence of the Developmental Process in a Plant Cell', labels:'Meristematic cell, Cell division, Plasmatic growth, Expansion (elongation), Differentiation, Maturation, Mature cell, Senescence, Death'},
    {title:'Apical Dominance', labels:'(a) Apical bud intact, lateral buds suppressed; (b) Apical bud removed, lateral buds grow into branches'},
    {title:'Arithmetic and Geometric Growth', labels:'(a) Arithmetic, (b) Geometric, (c) Zygote divided, Geometric phase: all cells divide, Arithmetic phase, Cells capable of division, Cells that lose capacity to divide'},
    {title:'Heterophylly in Larkspur and Buttercup', labels:'(a) Larkspur: juvenile and adult leaves; (b) Buttercup: terrestrial habitat and water habitat leaves'}
  ]
};

/* ---------- Glossary ---------- */
const glossary = [
  ['Growth','An irreversible permanent increase in size of an organ, its parts or an individual cell.'],
  ['Meristem','A group of cells that can divide and self-perpetuate; site of growth in plants.'],
  ['Open form of growth','Growth in which new cells are always added to the plant body by meristems.'],
  ['Indeterminate growth','Unlimited growth throughout life, as in plants with active meristems.'],
  ['Primary growth','Elongation along the axis by root and shoot apical meristems.'],
  ['Secondary growth','Increase in girth by vascular cambium and cork cambium.'],
  ['Germination','The first step of plant growth; seed resumes growth under favourable conditions.'],
  ['Meristematic phase','Phase of constantly dividing cells at the root and shoot apex.'],
  ['Phase of elongation','Phase of vacuolation, cell enlargement and new wall deposition.'],
  ['Phase of maturation','Phase in which cells reach maximal size in wall thickening and protoplasmic modification.'],
  ['Parallel line technique','Marking a root at equal intervals to detect the zone of elongation.'],
  ['Growth rate','Increased growth per unit time.'],
  ['Arithmetic growth','Growth in which only one daughter cell keeps dividing; L<sub>t</sub> = L<sub>0</sub> + rt; linear curve.'],
  ['Geometric growth','Growth in which both daughter cells keep dividing; W<sub>1</sub> = W<sub>0</sub> e<sup>rt</sup>.'],
  ['Sigmoid curve','S-shaped growth curve with lag, exponential and stationary phases.'],
  ['Lag phase','Initial slow phase of geometric growth.'],
  ['Exponential (log) phase','Phase of rapid growth at an exponential rate.'],
  ['Stationary phase','Phase in which growth slows and stops due to limited nutrients.'],
  ['Efficiency index','The relative growth rate r; ability of a plant to produce new material.'],
  ['Absolute growth rate','Total growth per unit time.'],
  ['Relative growth rate','Growth per unit time per unit initial parameter.'],
  ['Differentiation','Maturation of meristem-derived cells to perform specific functions.'],
  ['Dedifferentiation','Regaining of the capacity to divide by living differentiated cells.'],
  ['Redifferentiation','Loss of capacity to divide again by cells produced from dedifferentiated tissue.'],
  ['Callus','A mass of undifferentiated (dedifferentiated) dividing cells.'],
  ['Development','All changes in the life cycle of an organism from germination to senescence; growth + differentiation.'],
  ['Plasticity','Ability of plants to form different structures in response to environment or phase of life.'],
  ['Heterophylly','Occurrence of leaves of different shapes on the same plant, e.g., larkspur, buttercup.'],
  ['Senescence','Ageing phase that ends in death of a cell, organ or organism.'],
  ['Plant growth regulator (PGR)','A small, simple molecule regulating growth; plant hormone or phytohormone.'],
  ['Auxin','Growth promoter (IAA, IBA, NAA, 2,4-D); rooting, apical dominance, parthenocarpy.'],
  ['Apical dominance','Inhibition of lateral buds by the growing apical bud.'],
  ['Decapitation','Removal of the shoot tip so that lateral buds grow.'],
  ['Parthenocarpy','Development of fruit without fertilisation, e.g., tomato with auxin.'],
  ['2,4-D','Synthetic auxin used to kill dicot weeds.'],
  ['Phototropism','Growth of a plant part towards light.'],
  ['Coleoptile','Protective sheath over the young shoot of grass seedlings.'],
  ['Gibberellin','Acidic growth promoter (GA<sub>3</sub>); stem elongation, bolting, malting.'],
  ['Bakanae','Foolish seedling disease of rice caused by <i>Gibberella fujikuroi</i>.'],
  ['Bolting','Internode elongation just prior to flowering in rosette plants.'],
  ['Cytokinin','PGR promoting cytokinesis; kinetin, zeatin.'],
  ['Kinetin','Cytokinin (N<sup>6</sup>-furfurylamino purine) from autoclaved herring sperm DNA; not natural.'],
  ['Zeatin','Natural cytokinin from corn kernels and coconut milk.'],
  ['Ethylene','Gaseous PGR; fruit ripening, abscission, breaks dormancy.'],
  ['Respiratory climacteric','Rise in respiration rate during ripening of fruits.'],
  ['Ethephon','Compound that releases ethylene slowly in plants.'],
  ['Abscisic acid (ABA)','Growth inhibitor; stress hormone; stomatal closure and seed dormancy.'],
  ['Dormancy','A period of suspended growth of seeds or buds.'],
  ['Abscission','Shedding of plant organs such as leaves, flowers and fruits.']
];

/* ---------- Tree ---------- */
const tree = [
  {kingdom:'Growth & Its Characteristics', groups:[
    {name:'Definition', detail:'<b>Irreversible permanent</b> increase in size; needs metabolism and energy.'},
    {name:'Indeterminate', detail:'<b>Meristems</b> add cells all life: <b>open form</b> of growth.'},
    {name:'Primary / secondary', detail:'Apical meristems: <b>length</b>; vascular and cork cambium: <b>girth</b>.'},
    {name:'Measurable', detail:'Weight, length, area, volume, <b>cell number</b>; maize 17,500 cells/h.'}]},
  {kingdom:'Phases of Growth', groups:[
    {name:'Meristematic', detail:'Dividing cells; <b>thin primary</b> walls, plasmodesmata.'},
    {name:'Elongation', detail:'<b>Vacuolation</b>, enlargement, new wall deposition.'},
    {name:'Maturation', detail:'<b>Maximal size</b>; wall thickening, protoplasmic modification.'},
    {name:'Detection', detail:'<b>Parallel line technique</b>; zones A&ndash;D elongate most.'}]},
  {kingdom:'Growth Rates & Conditions', groups:[
    {name:'Arithmetic', detail:'<b>L<sub>t</sub> = L<sub>0</sub> + rt</b>; linear curve.'},
    {name:'Geometric', detail:'<b>W<sub>1</sub> = W<sub>0</sub> e<sup>rt</sup></b>; lag, log, stationary; <b>S-curve</b>.'},
    {name:'Absolute vs relative', detail:'Total gain vs gain <b>per unit initial size</b>.'},
    {name:'Conditions', detail:'Water, O<sub>2</sub>, nutrients, <b>optimum temperature</b>, light, gravity.'}]},
  {kingdom:'Differentiation & Development', groups:[
    {name:'Differentiation', detail:'Cells mature for a job; tracheary elements lose protoplasm.'},
    {name:'De- / redifferentiation', detail:'Parenchyma &rarr; <b>cambium</b>; cambium &rarr; <b>secondary tissues</b>.'},
    {name:'Development', detail:'<b>Growth + differentiation</b>; germination to senescence.'},
    {name:'Plasticity', detail:'<b>Heterophylly</b>: larkspur, cotton, coriander; buttercup.'}]},
  {kingdom:'PGRs: Nature & Discovery', groups:[
    {name:'Nature', detail:'Indole, adenine derivative, carotenoid derivative, terpene, <b>gas</b>.'},
    {name:'Promoters', detail:'<b>Auxins, gibberellins, cytokinins</b>.'},
    {name:'Inhibitors', detail:'<b>ABA</b>; ethylene largely an inhibitor.'},
    {name:'Discovery', detail:'Darwins/Went, <b>Kurosawa</b>, Skoog &amp; Miller, ABA, <b>Cousins</b>.'}]},
  {kingdom:'Auxins', groups:[
    {name:'Types', detail:'Natural <b>IAA, IBA</b>; synthetic <b>NAA, 2,4-D</b>.'},
    {name:'Rooting & flowering', detail:'Stem cuttings; <b>pineapple</b> flowering.'},
    {name:'Apical dominance', detail:'Apical bud suppresses laterals; <b>decapitation</b> in tea.'},
    {name:'Other', detail:'<b>Parthenocarpy</b> (tomato); 2,4-D weedicide; xylem.'}]},
  {kingdom:'Gibberellins & Cytokinins', groups:[
    {name:'Gibberellins', detail:'&gt; 100; <b>all acidic</b>; GA<sub>3</sub> most studied.'},
    {name:'GA uses', detail:'Grapes, apple, <b>malting</b>, sugarcane, conifers, <b>bolting</b>.'},
    {name:'Cytokinins', detail:'<b>Kinetin</b> (herring DNA, not natural); <b>zeatin</b> (natural).'},
    {name:'Cytokinin effects', detail:'New leaves, chloroplasts, <b>overcome apical dominance</b>, delay senescence.'}]},
  {kingdom:'Ethylene & ABA', groups:[
    {name:'Ethylene', detail:'Gas; <b>ripening</b>, respiratory climacteric, abscission.'},
    {name:'Ethephon', detail:'Tomato/apple ripening; thinning; <b>female flowers</b> in cucumber.'},
    {name:'ABA', detail:'<b>Stress hormone</b>; closes stomata; inhibits germination.'},
    {name:'Seeds', detail:'ABA: <b>dormancy</b>, desiccation tolerance; antagonist to GAs.'}]}
];

/* ---------- Compare matrix ---------- */
const compare = [
  {name:'Auxin (IAA)', organ:'Growth promoter (indole compound)', purpose:'Cell enlargement, rooting, apical dominance', structuralChange:'Made at growing apices of stem and root', keyFeature:'Rooting, parthenocarpy, 2,4-D weedicide', example:'Tea plantation decapitation, tomato'},
  {name:'Gibberellin (GA<sub>3</sub>)', organ:'Growth promoter (terpene, acidic)', purpose:'Elongation of axis', structuralChange:'More than 100 GAs in fungi and plants', keyFeature:'Bolting, malting, delays senescence', example:'Grapes, apple, sugarcane, cabbage'},
  {name:'Cytokinin (kinetin / zeatin)', organ:'Growth promoter (adenine derivative)', purpose:'Cell division (cytokinesis)', structuralChange:'Made in root apices, shoot buds, young fruits', keyFeature:'Overcomes apical dominance; delays leaf senescence', example:'Coconut milk, corn kernels'},
  {name:'Ethylene', organ:'Gaseous PGR; largely inhibitor', purpose:'Ripening, senescence, abscission', structuralChange:'Made by ripening fruits and senescing tissues', keyFeature:'Respiratory climacteric; breaks dormancy', example:'Ethephon: tomato, apple, cucumber'},
  {name:'Abscisic acid (ABA)', organ:'Growth inhibitor (carotenoid derivative)', purpose:'Dormancy, stress tolerance', structuralChange:'Inhibitor-B = abscission II = dormin', keyFeature:'Stress hormone; closes stomata', example:'Seed dormancy, desiccation tolerance'},
  {name:'Arithmetic growth', organ:'Type of growth rate', purpose:'Constant increase', structuralChange:'One daughter cell divides, other matures', keyFeature:'L<sub>t</sub> = L<sub>0</sub> + rt; linear curve', example:'Root elongating at constant rate'},
  {name:'Geometric growth', organ:'Type of growth rate', purpose:'Exponential increase', structuralChange:'Both daughter cells divide', keyFeature:'W<sub>1</sub> = W<sub>0</sub> e<sup>rt</sup>; sigmoid curve', example:'Cells in culture, plant organs'},
  {name:'Meristematic phase', organ:'Phase of growth', purpose:'Cell division', structuralChange:'Thin primary cellulosic walls, plasmodesmata', keyFeature:'Rich protoplasm, large nuclei', example:'Root and shoot apex'},
  {name:'Elongation phase', organ:'Phase of growth', purpose:'Cell enlargement', structuralChange:'Increased vacuolation, new wall deposition', keyFeature:'Zone just behind the meristem', example:'Zones A&ndash;D (Fig. 13.3)'},
  {name:'Maturation phase', organ:'Phase of growth', purpose:'Specialisation', structuralChange:'Maximal wall thickening, protoplasmic modification', keyFeature:'Cells stop dividing', example:'Xylem, phloem, fibres'},
  {name:'Dedifferentiation', organ:'Developmental process', purpose:'Regain capacity to divide', structuralChange:'Parenchyma becomes meristematic', keyFeature:'Forms secondary meristems / callus', example:'Interfascicular and cork cambium'},
  {name:'Redifferentiation', organ:'Developmental process', purpose:'Mature again for a function', structuralChange:'Products of cambium lose capacity to divide', keyFeature:'Forms secondary tissues', example:'Secondary xylem, phloem, cork'}
];

/* ---------- Study tips ---------- */
const tips = {
  title:'Study Tips &ndash; Plant Growth and Development',
  intro:'How to study this chapter well, and what to focus on for the board exam, NEET and KCET.',
  theoryHead:'📘 Theory &mdash; How to Study This Chapter',
  neetHead:'🎯 NEET Strategy for This Chapter',
  theory:[
    'Split the chapter into two halves: <b>growth and development</b> (growth, phases, rates, differentiation) and <b>PGRs</b> (five hormones). Finish the first half with diagrams, then learn the PGRs as a table.',
    'Draw the <b>sigmoid curve</b> and the <b>arithmetic line</b> side by side and write their equations under them: <b>L<sub>t</sub> = L<sub>0</sub> + rt</b> and <b>W<sub>1</sub> = W<sub>0</sub> e<sup>rt</sup></b>. Learn what each letter means; r is the <b>efficiency index</b>.',
    'For the three phases of growth, draw a root tip and mark <b>meristematic &rarr; elongation &rarr; maturation</b> from the tip upwards, with two features each.',
    'Make one <b>PGR master table</b> with columns: chemical nature, discovery (who, what), natural / synthetic forms, effects, agricultural uses. Fill it from memory once a day for a week.',
    'Learn <b>differentiation, dedifferentiation and redifferentiation</b> with one example each (tracheary element; cork cambium from parenchyma; secondary xylem), and <b>heterophylly</b> examples by phase (larkspur, cotton, coriander) and by environment (buttercup).'
  ],
  neet:[
    'Discovery facts are favourites: <b>canary grass</b> (Darwins), <b>oat</b> coleoptile (Went), <b><i>Gibberella fujikuroi</i></b> and <b>bakanae</b> (Kurosawa, 1926), <b>herring sperm DNA</b> and <b>tobacco callus</b> (Skoog, Miller 1955), <b>inhibitor-B / abscission II / dormin</b> (ABA, 1960s), <b>ripe oranges</b> (Cousins, 1910).',
    'Watch the traps: <b>kinetin is not natural</b> (zeatin is); <b>2,4-D kills dicot weeds</b>, not mature monocots; <b>cytokinin overcomes</b> apical dominance while <b>auxin causes</b> it; <b>ethylene breaks</b> dormancy while <b>ABA induces</b> it; <b>buttercup</b> heterophylly is due to environment.',
    'Use&ndash;PGR matching is common: rooting (auxin), parthenocarpy in tomato (auxin), grape stalks / malting / sugarcane / bolting (GA), female flowers in cucumber and ripening (ethephon), stomatal closure (ABA), delay of leaf senescence (cytokinin).',
    'Numbers to remember: <b>17,500</b> cells per hour (maize root apex), <b>3,50,000</b> times (watermelon cell size), <b>&gt; 100</b> gibberellins, <b>20 tonnes per acre</b> (sugarcane), leaf A <b>100%</b> vs leaf B <b>10%</b> relative growth.'
  ]
};

/* Important diagrams: NCERT Class XI figures (pu1-ch13-assets/ncert-fig-13-*.jpg); every diagram of this chapter has an NCERT figure */
const diagrams = [
  {key:'tier1', fig:'Idealised Sigmoid Growth Curve', marks:'3 M', pr:'high', prLabel:'★★★ Must Learn', labels:'Size/weight of the organ (Y-axis), Time (X-axis), Lag phase, Exponential phase, Stationary phase', src:'ncert-fig-13-6.jpg', ncert:'Fig. 13.6'},
  {key:'tier1', fig:'Sequence of the Developmental Process in a Plant Cell', marks:'3 M', pr:'high', prLabel:'★★★ Must Learn', labels:'Meristematic cell, Cell division, Plasmatic growth, Expansion (Elongation), Differentiation, Maturation, Mature cell, Senescence, Death', src:'ncert-fig-13-8.jpg', ncert:'Fig. 13.8'},
  {key:'tier1', fig:'Apical Dominance', marks:'2 M', pr:'high', prLabel:'★★★ Must Learn', labels:'(a) Plant with apical bud intact, (b) Plant with apical bud removed, lateral buds grown into branches', src:'ncert-fig-13-11.jpg', ncert:'Fig. 13.11'},
  {key:'tier2', fig:'Arithmetic and Geometric Growth', marks:'3 M', pr:'med', prLabel:'★★☆ High Probability', labels:'(a) Arithmetic, (b) Geometric, (c) Zygote divided, Geometric phase: all cells divide, Arithmetic phase, Cells capable of division, Cells that lose capacity to divide', src:'ncert-fig-13-4.jpg', ncert:'Fig. 13.4'},
  {key:'tier2', fig:'Constant Linear Growth (Length vs Time)', marks:'2 M', pr:'med', prLabel:'★★☆ High Probability', labels:'Height of the plant (Y-axis), Time (X-axis), straight line (L<sub>t</sub> = L<sub>0</sub> + rt)', src:'ncert-fig-13-5.jpg', ncert:'Fig. 13.5'},
  {key:'tier2', fig:'Absolute and Relative Growth Rates', marks:'2 M', pr:'med', prLabel:'★★☆ High Probability', labels:'Leaf A 5 cm<sup>2</sup> &rarr; A<sub>1</sub> 10 cm<sup>2</sup>, Leaf B 50 cm<sup>2</sup> &rarr; B<sub>1</sub> 55 cm<sup>2</sup>', src:'ncert-fig-13-7.jpg', ncert:'Fig. 13.7'},
  {key:'tier2', fig:'Heterophylly in Larkspur and Buttercup', marks:'2 M', pr:'med', prLabel:'★★☆ High Probability', labels:'(a) Larkspur: Juvenile, Adult; (b) Buttercup: Terrestrial habitat, Water habitat', src:'ncert-fig-13-9.jpg', ncert:'Fig. 13.9'},
  {key:'tier3', fig:'Germination and Seedling Development in Bean', marks:'2 M', pr:'mod', prLabel:'★☆☆ Key Structure', labels:'Seed coat, Cotyledon(s), Hypocotyl, Epicotyl, Epicotyl hook, Soil line', src:'ncert-fig-13-1.jpg', ncert:'Fig. 13.1'},
  {key:'tier3', fig:'Locations of Apical Meristems and Vascular Cambium', marks:'2 M', pr:'mod', prLabel:'★☆☆ Key Structure', labels:'Shoot apical meristem, Vascular cambium (shoot), Vascular cambium (root), Root apical meristem, Shoot, Root', src:'ncert-fig-13-2.jpg', ncert:'Fig. 13.2'},
  {key:'tier3', fig:'Parallel Line Technique (Zones of Elongation)', marks:'2 M', pr:'mod', prLabel:'★☆☆ Key Structure', labels:'Root before and after growth, Marks A&ndash;G, Zones A&ndash;D elongated most', src:'ncert-fig-13-3.jpg', ncert:'Fig. 13.3'},
  {key:'tier3', fig:'Coleoptile Experiment: Tip Is the Source of Auxin', marks:'2 M', pr:'mod', prLabel:'★☆☆ Key Experiment', labels:'a, b, c, d coleoptiles, Direction of light (arrows), Tip removed, Tip covered', src:'ncert-fig-13-10.jpg', ncert:'Fig. 13.10'}
];
const diagramSections = [{key:'tier1',title:'Tier 1 — Highest Priority'},{key:'tier2',title:'Tier 2 — High Probability'},{key:'tier3',title:'Tier 3 — Key Structures & Experiments'}];

module.exports = {kcet, desc, board, glossary, tree, compare, tips, diagrams, diagramSections};
