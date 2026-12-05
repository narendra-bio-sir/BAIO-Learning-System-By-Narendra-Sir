/* PU-I Chapter 13 — Plant Growth and Development: topics, Study Mode and Concepts (English).
   Source: Narendra Sir's typed notes + NCERT Class 11 Ch 13 (reprint 2026-27, rationalised: no photoperiodism or
   vernalisation section). Built into pu1-ch13.html by build.js. */
const topics = [
  {id:'growth', name:'Growth & Its Characteristics'},
  {id:'phases', name:'Phases of Growth'},
  {id:'rates', name:'Growth Rates & Conditions for Growth'},
  {id:'differentiation', name:'Differentiation & Development'},
  {id:'pgr', name:'PGRs: Characteristics & Discovery'},
  {id:'auxin', name:'Auxins'},
  {id:'gibcyto', name:'Gibberellins & Cytokinins'},
  {id:'ethaba', name:'Ethylene & Abscisic Acid'}
];

const study = {
  'growth': {
    recap: [
      '<b>Growth</b>: an <b>irreversible, permanent increase in size</b> of an organ, its parts or even of an individual cell',
      'Growth is accompanied by <b>metabolic processes</b> (anabolic and catabolic) that occur at the <b>expense of energy</b>',
      'Plant growth is <b>indeterminate</b>: plants keep the capacity for unlimited growth because of <b>meristems</b>',
      'New cells are always added by meristems &mdash; the <b>open form of growth</b>',
      'Growth is <b>measurable</b>: fresh weight, dry weight, length, area, volume and cell number'
    ],
    sections: [
      {h:'Development Begins with Germination', body:'All structures of a plant &mdash; roots, stems, leaves, flowers, fruits and seeds &mdash; arise in an <b>orderly sequence</b>. The development of a mature plant from a <b>zygote</b> follows a <b>precise and highly ordered succession of events</b>. The <b>first step</b> in plant growth is <b>seed germination</b>. A seed germinates only when <b>favourable conditions</b> exist; otherwise it goes into a period of <b>suspended growth or rest</b>, and resumes growth when conditions return (NCERT Fig. 13.1, germination and seedling development in <b>bean</b>). Development is governed by factors that are both <b>intrinsic</b> (internal) and <b>extrinsic</b> (external) to the plant.'},
      {h:'What Is Growth?', body:'Growth is one of the most fundamental and conspicuous characteristics of a living being. It is an <b>irreversible permanent increase in size</b> of an organ or its parts or even of an individual cell. Growth is generally accompanied by <b>metabolic processes</b>, both anabolic and catabolic, that occur at the <b>expense of energy</b>. So the <b>expansion of a leaf</b> is growth, but the <b>swelling of a piece of wood</b> placed in water is <b>not</b> growth &mdash; it is reversible, physical imbibition with no metabolism.'},
      {h:'Plant Growth Is Generally Indeterminate', body:'Plant growth is unique because plants <b>retain the capacity for unlimited growth throughout their life</b>. This is due to <b>meristems</b> at certain locations, whose cells can <b>divide and self-perpetuate</b>. Their products soon lose the capacity to divide and make up the plant body. This form of growth, in which <b>new cells are always being added</b> to the plant body by the activity of meristems, is called the <b>open form of growth</b>.'},
      {h:'Primary and Secondary Growth', body:'The <b>root apical meristem</b> and <b>shoot apical meristem</b> are responsible for <b>primary growth</b> and mainly cause <b>elongation along the axis</b>. In <b>dicots and gymnosperms</b>, the <b>lateral meristems</b> &mdash; <b>vascular cambium</b> and <b>cork cambium</b> &mdash; appear later in life and increase the <b>girth</b> of the organs; this is <b>secondary growth</b> (NCERT Fig. 13.2). <b>Intercalary meristems</b> may also add to the elongation of plant axes.'},
      {h:'Growth Is Measurable', body:'At the cellular level, growth is mainly the result of an <b>increase in the amount of protoplasm</b>. As protoplasm is hard to measure directly, we measure a quantity more or less <b>proportional</b> to it: <b>fresh weight, dry weight, length, area, volume and cell number</b>. One <b>maize root apical meristem</b> can give rise to <b>more than 17,500 new cells per hour</b> (growth as cell number), while cells of a <b>watermelon</b> may increase in size by up to <b>3,50,000 times</b> (growth as cell size). The growth of a <b>pollen tube</b> is measured by its <b>length</b>, and of a <b>dorsiventral leaf</b> by its <b>surface area</b>.'}
    ],
    table: {title:'Parameters Used to Measure Growth', headers:['System','Parameter','Why'], rows:[
      ['Maize root apical meristem','Cell number','&gt; 17,500 new cells per hour'],
      ['Watermelon','Cell size','Cells enlarge up to 3,50,000 times'],
      ['Pollen tube','Length','Grows as a long tube'],
      ['Dorsiventral leaf','Surface area','Grows mainly in area'],
      ['Whole plant / organ','Fresh weight or dry weight','Proportional to protoplasm'],
      ['Fruits, organs','Volume','Increase in size in all directions']
    ]},
    keyList: {title:'Remember About Plant Growth', items:[
      'Growth = irreversible permanent increase in size; it needs metabolism and energy',
      'Swelling of wood in water is not growth (reversible, no metabolism)',
      'Open form of growth: meristems keep adding new cells throughout life',
      'Apical meristems: primary growth (length); vascular and cork cambium: secondary growth (girth)'
    ]}
  },

  'phases': {
    recap: [
      'The period of growth has <b>three phases</b>: <b>meristematic, elongation and maturation</b>',
      '<b>Meristematic</b> cells: rich protoplasm, large nuclei, thin <b>primary cellulosic walls</b>, many <b>plasmodesmata</b>',
      '<b>Elongation</b> zone (just behind the meristem): <b>vacuolation</b>, <b>cell enlargement</b>, new wall deposition',
      '<b>Maturation</b> zone: cells reach <b>maximal size</b> in wall thickening and protoplasmic modifications',
      'Zones of elongation are detected by the <b>parallel line technique</b> (NCERT Fig. 13.3)'
    ],
    sections: [
      {h:'Three Phases of Growth', body:'The period of growth is generally divided into <b>three phases</b>: <b>meristematic, elongation and maturation</b>. We can understand them by looking at a <b>root tip</b>. The phases are arranged one behind the other from the tip: the <b>meristematic zone</b> at the apex, the <b>zone of elongation</b> just behind it, and the <b>zone of maturation</b> further away from the apex.'},
      {h:'Meristematic Phase', body:'The <b>constantly dividing cells</b>, both at the <b>root apex</b> and the <b>shoot apex</b>, represent the meristematic phase of growth. The cells of this region are <b>rich in protoplasm</b> and possess <b>large conspicuous nuclei</b>. Their cell walls are <b>primary</b> in nature, <b>thin and cellulosic</b>, with <b>abundant plasmodesmatal connections</b>.'},
      {h:'Phase of Elongation', body:'The cells <b>proximal</b> (just next, away from the tip) to the meristematic zone represent the <b>phase of elongation</b>. <b>Increased vacuolation</b>, <b>cell enlargement</b> and <b>new cell wall deposition</b> are the characteristics of the cells in this phase. Most of the increase in length of a root or shoot happens here.'},
      {h:'Phase of Maturation', body:'Further away from the apex, more proximal to the phase of elongation, lies the portion of the axis undergoing the <b>phase of maturation</b>. The cells of this zone attain their <b>maximal size</b> in terms of <b>wall thickening</b> and <b>protoplasmic modifications</b>. Most of the tissues and cell types we study in anatomy (xylem, phloem, fibres, epidermis) represent this phase.'},
      {h:'Parallel Line Technique', body:'Marks are made at <b>equal distances</b> on a young root (or radicle) with ink, and their positions are seen again after some time (NCERT Fig. 13.3, zones <b>A to G</b>). The marks in the meristem and maturation zones stay close together, but the marks in the zone just behind the apex move far apart. In the figure, zones <b>A, B, C, D immediately behind the apex have elongated most</b> &mdash; they form the <b>zone of elongation</b>.'}
    ],
    table: {title:'Three Phases of Growth Compared', headers:['Feature','Meristematic','Elongation','Maturation'], rows:[
      ['Position','Root and shoot apex','Just behind the meristem','Further away from the apex'],
      ['Cell division','Constant','Stops','Absent'],
      ['Protoplasm and nucleus','Rich protoplasm, large nuclei','Increased vacuolation','Modified as per function'],
      ['Cell wall','Primary, thin, cellulosic','New wall deposition','Thickened (maximal)'],
      ['Main change','Increase in cell number','Cell enlargement','Wall thickening, specialisation'],
      ['Plasmodesmata','Abundant','Present','As per cell type']
    ]},
    keyList: {title:'Remember: Phases of Growth', items:[
      'Order from the tip: meristematic &rarr; elongation &rarr; maturation',
      'Meristematic: thin primary cellulosic walls, abundant plasmodesmata',
      'Elongation: vacuolation, enlargement, new wall deposition',
      'Parallel line technique: zones A&ndash;D just behind the apex elongate most'
    ]}
  },

  'rates': {
    recap: [
      '<b>Growth rate</b>: the increased growth <b>per unit time</b>; it may be <b>arithmetic</b> or <b>geometric</b>',
      '<b>Arithmetic</b>: one daughter cell divides, the other matures; <b>L<sub>t</sub> = L<sub>0</sub> + rt</b>; a <b>linear</b> curve',
      '<b>Geometric</b>: both daughter cells divide; <b>W<sub>1</sub> = W<sub>0</sub> e<sup>rt</sup></b>; lag, log and stationary phases give a <b>sigmoid (S) curve</b>',
      'r = <b>relative growth rate</b> = <b>efficiency index</b>; <b>absolute</b> vs <b>relative growth rate</b>',
      'Conditions: <b>water, oxygen, nutrients</b>, optimum <b>temperature</b>, and signals like <b>light and gravity</b>'
    ],
    sections: [
      {h:'Arithmetic Growth', body:'The increased growth per unit time is termed the <b>growth rate</b>, and it may be <b>arithmetic or geometric</b> (NCERT Fig. 13.4). In <b>arithmetic growth</b>, after mitotic cell division <b>only one daughter cell continues to divide</b> while the other <b>differentiates and matures</b>. The simplest example is a <b>root elongating at a constant rate</b>. On plotting length against time, a <b>linear curve</b> is obtained (NCERT Fig. 13.5). It is expressed as <b>L<sub>t</sub> = L<sub>0</sub> + rt</b>, where L<sub>t</sub> is the length at time t, L<sub>0</sub> the length at time zero, and r the growth rate or elongation per unit time.'},
      {h:'Geometric Growth', body:'In <b>geometric growth</b>, <b>both progeny cells</b> after mitotic division <b>retain the ability to divide</b> and continue to do so. In most systems the initial growth is <b>slow</b> (<b>lag phase</b>); it then increases rapidly at an <b>exponential rate</b> (<b>log or exponential phase</b>). With a <b>limited nutrient supply</b>, growth slows down, leading to a <b>stationary phase</b>. In the embryo, the early phase is geometric (all cells divide) and the later phase is arithmetic (NCERT Fig. 13.4 c).'},
      {h:'The Sigmoid Growth Curve', body:'If we plot the parameter of growth against time in geometric growth, we get a typical <b>sigmoid or S-curve</b> (NCERT Fig. 13.6), with the <b>lag phase</b>, <b>exponential phase</b> and <b>stationary phase</b>. A sigmoid curve is a characteristic of a living organism growing in a <b>natural environment</b>, and it is typical for <b>all cells, tissues and organs</b> of a plant, and for cells in culture. A tree showing seasonal activities gives a series of S-curves, one for each growing season.'},
      {h:'Exponential Growth Equation', body:'Exponential growth is expressed as <b>W<sub>1</sub> = W<sub>0</sub> e<sup>rt</sup></b>, where W<sub>1</sub> is the <b>final size</b> (weight, height, number), W<sub>0</sub> the <b>initial size</b> at the beginning of the period, r the <b>growth rate</b>, t the <b>time of growth</b> and e the <b>base of natural logarithms</b>. Here r is the <b>relative growth rate</b> and also the measure of the ability of the plant to produce new plant material, called the <b>efficiency index</b>. Hence the final size W<sub>1</sub> <b>depends on the initial size W<sub>0</sub></b>.'},
      {h:'Absolute and Relative Growth Rates', body:'Growth of living systems can be compared in two ways. (i) The measurement and comparison of <b>total growth per unit time</b> is the <b>absolute growth rate</b>. (ii) The growth of the system per unit time expressed on a <b>common basis</b>, for example <b>per unit initial parameter</b>, is the <b>relative growth rate</b>. In NCERT Fig. 13.7, leaves <b>A (5 cm<sup>2</sup>)</b> and <b>B (50 cm<sup>2</sup>)</b> both increase their area by <b>5 cm<sup>2</sup></b> to give A<sub>1</sub> (10 cm<sup>2</sup>) and B<sub>1</sub> (55 cm<sup>2</sup>). Their absolute growth is equal, but leaf <b>A</b> has the much <b>higher relative growth rate</b> (100% against 10%).'},
      {h:'Conditions for Growth', body:'<b>Water</b>: plant cells grow by cell enlargement, which needs water; <b>turgidity</b> helps extension growth, and water is the <b>medium for enzymatic activities</b>. So growth is intimately linked to the <b>water status</b> of the plant. <b>Oxygen</b> helps release <b>metabolic energy</b> for growth activities. <b>Nutrients</b> (macro and micro essential elements) are needed for the <b>synthesis of protoplasm</b> and act as a <b>source of energy</b>. Every plant has an <b>optimum temperature range</b>; any deviation could be detrimental. <b>Environmental signals</b> such as <b>light and gravity</b> also affect certain phases of growth.'}
    ],
    table: {title:'Arithmetic vs Geometric Growth', headers:['Feature','Arithmetic growth','Geometric growth'], rows:[
      ['Daughter cells','Only one keeps dividing; other matures','Both keep dividing'],
      ['Equation','L<sub>t</sub> = L<sub>0</sub> + rt','W<sub>1</sub> = W<sub>0</sub> e<sup>rt</sup>'],
      ['Curve','Linear (straight line)','Sigmoid (S-shaped)'],
      ['Phases','Constant rate throughout','Lag, exponential (log), stationary'],
      ['Example','Root elongating at a constant rate','Cells in culture, most plant organs'],
      ['NCERT figure','Fig. 13.4 a, 13.5','Fig. 13.4 b, 13.6']
    ]},
    keyList: {title:'Growth Rate Formulae', items:[
      'Arithmetic: L<sub>t</sub> = L<sub>0</sub> + rt (linear curve)',
      'Geometric: W<sub>1</sub> = W<sub>0</sub> e<sup>rt</sup> (sigmoid curve); r = relative growth rate = efficiency index',
      'Equal absolute growth can mean very different relative growth (leaf A 100%, leaf B 10%)',
      'Water, O<sub>2</sub>, nutrients, optimum temperature, light and gravity are needed for growth'
    ]}
  },

  'differentiation': {
    recap: [
      '<b>Differentiation</b>: cells from apical meristems and cambium <b>mature to perform specific functions</b>',
      '<b>Dedifferentiation</b>: living differentiated cells <b>regain the capacity to divide</b> (e.g., interfascicular cambium, cork cambium)',
      '<b>Redifferentiation</b>: cells from dedifferentiated tissue again <b>lose the capacity to divide</b> and mature',
      'Growth and differentiation in plants are both <b>open</b>; <b>development = growth + differentiation</b>',
      '<b>Plasticity</b>: different structures in response to environment or phase of life, e.g., <b>heterophylly</b>'
    ],
    sections: [
      {h:'Differentiation', body:'The cells derived from <b>root apical and shoot apical meristems</b> and <b>cambium</b> differentiate and mature to perform specific functions; this act leading to maturation is termed <b>differentiation</b>. During differentiation, cells undergo few to major <b>structural changes</b> both in their <b>cell walls and protoplasm</b>. For example, to form a <b>tracheary element</b>, cells <b>lose their protoplasm</b> and develop a very strong, elastic, <b>lignocellulosic secondary cell wall</b>, to carry water over long distances even under extreme tension.'},
      {h:'Dedifferentiation and Redifferentiation', body:'Living differentiated cells that have lost the capacity to divide can <b>regain the capacity of division</b> under certain conditions; this is <b>dedifferentiation</b>. Example: the formation of meristems &mdash; <b>interfascicular cambium</b> and <b>cork cambium</b> &mdash; from fully differentiated <b>parenchyma cells</b>. Such meristems divide and produce cells that once again <b>lose the capacity to divide</b> but mature to perform specific functions; they are <b>redifferentiated</b>. Secondary xylem, secondary phloem and cork in a woody dicot are products of redifferentiation. Parenchyma cells made to divide in <b>plant tissue culture</b> form a <b>callus</b> by dedifferentiation.'},
      {h:'Differentiation Is Open', body:'Growth in plants is open: it can be <b>indeterminate or determinate</b>. Differentiation in plants is also <b>open</b>, because cells or tissues arising from the <b>same meristem</b> have <b>different structures at maturity</b>. The final structure of a cell is also determined by its <b>location</b>. For example, cells positioned <b>away from the root apical meristem</b> differentiate as <b>root-cap cells</b>, while those pushed to the <b>periphery</b> mature as <b>epidermis</b>.'},
      {h:'Development', body:'<b>Development</b> includes <b>all changes</b> an organism goes through during its life cycle, from <b>germination of the seed to senescence</b>. NCERT Fig. 13.8 shows the sequence for a plant cell: a <b>meristematic cell</b> undergoes <b>cell division</b> and <b>plasmatic growth</b>, then <b>expansion (elongation)</b>, <b>differentiation</b> and <b>maturation</b> to a <b>mature cell</b>, which finally undergoes <b>senescence</b> and <b>death</b>. The same sequence applies to tissues and organs. Broadly, <b>development is the sum of growth and differentiation</b>.'},
      {h:'Plasticity and Heterophylly', body:'Plants follow different pathways in response to the <b>environment</b> or <b>phases of life</b> to form different kinds of structures; this ability is called <b>plasticity</b>. Example: <b>heterophylly</b> in <b>cotton, coriander and larkspur</b>, where leaves of the <b>juvenile plant differ in shape</b> from those of the <b>mature plant</b> (heterophylly due to phase of life). In <b>buttercup</b>, leaves produced <b>in air</b> differ from those produced <b>in water</b> (heterophylly due to environment) (NCERT Fig. 13.9).'},
      {h:'Factors Controlling Development', body:'Development in plants (both growth and differentiation) is under the control of <b>intrinsic</b> and <b>extrinsic</b> factors. <b>Intrinsic</b> factors include <b>intracellular (genetic)</b> factors and <b>intercellular</b> factors &mdash; chemicals such as <b>plant growth regulators</b>. <b>Extrinsic</b> factors include <b>light, temperature, water, oxygen and nutrition</b>.'}
    ],
    table: {title:'Differentiation, Dedifferentiation and Redifferentiation', headers:['Process','What happens','Example'], rows:[
      ['Differentiation','Meristem-derived cells mature for a specific function; lose capacity to divide','Tracheary element loses protoplasm, gets lignified wall'],
      ['Dedifferentiation','Differentiated living cells regain capacity to divide','Parenchyma &rarr; interfascicular cambium, cork cambium; callus'],
      ['Redifferentiation','Cells from dedifferentiated tissue mature again; lose capacity to divide','Secondary xylem, secondary phloem, cork'],
      ['Open differentiation','Same meristem gives different structures by position','Root-cap cells vs epidermis'],
      ['Plasticity (phase of life)','Juvenile and adult leaves differ','Cotton, coriander, larkspur'],
      ['Plasticity (environment)','Air and water leaves differ','Buttercup']
    ]},
    keyList: {title:'Remember: Differentiation & Development', items:[
      'Development = growth + differentiation; seed germination to senescence',
      'Dedifferentiation: parenchyma &rarr; interfascicular cambium and cork cambium',
      'Heterophylly: larkspur, cotton, coriander (phase); buttercup (environment)',
      'Intrinsic factors: genetic + PGRs; extrinsic: light, temperature, water, O<sub>2</sub>, nutrition'
    ]}
  },

  'pgr': {
    recap: [
      '<b>PGRs</b>: small, simple molecules of <b>diverse chemical composition</b>; also called <b>plant hormones</b> or <b>phytohormones</b>',
      'Classes: indole (<b>IAA</b>), adenine derivative (<b>kinetin</b>), carotenoid derivative (<b>ABA</b>), terpene (<b>GA<sub>3</sub></b>), gas (<b>ethylene</b>)',
      '<b>Promoters</b>: auxins, gibberellins, cytokinins; <b>inhibitor</b>: ABA; <b>ethylene</b> fits either, but is largely an <b>inhibitor</b>',
      'Discovery of all five groups was <b>accidental</b>: Darwins &rarr; Went (auxin), Kurosawa (GA), Skoog &amp; Miller (kinetin), ABA, Cousins (ethylene)',
      'PGRs may act <b>synergistically or antagonistically</b>; several PGRs together control dormancy, abscission, senescence'
    ],
    sections: [
      {h:'Characteristics of PGRs', body:'The <b>plant growth regulators (PGRs)</b> are <b>small, simple molecules</b> of <b>diverse chemical composition</b>. They could be <b>indole compounds</b> (indole-3-acetic acid, <b>IAA</b>); <b>adenine derivatives</b> (N<sup>6</sup>-furfurylamino purine, <b>kinetin</b>); <b>derivatives of carotenoids</b> (abscisic acid, <b>ABA</b>); <b>terpenes</b> (gibberellic acid, <b>GA<sub>3</sub></b>) or <b>gases</b> (ethylene, <b>C<sub>2</sub>H<sub>4</sub></b>). PGRs are variously described as <b>plant growth substances, plant hormones or phytohormones</b>.'},
      {h:'Promoters and Inhibitors', body:'One group of PGRs is involved in <b>growth-promoting</b> activities such as cell division, cell enlargement, pattern formation, tropic growth, flowering, fruiting and seed formation; these are the <b>plant growth promoters</b> &mdash; <b>auxins, gibberellins and cytokinins</b>. The other group plays an important role in plant <b>responses to wounds and stresses</b> of biotic and abiotic origin, and in <b>growth-inhibiting</b> activities such as <b>dormancy and abscission</b>; <b>abscisic acid</b> belongs to this group. The gaseous PGR <b>ethylene</b> could fit either group, but it is <b>largely an inhibitor</b> of growth activities.'},
      {h:'Discovery of Auxin', body:'The discovery of each of the five major groups of PGRs was <b>accidental</b>. It started with <b>Charles Darwin and his son Francis Darwin</b>, who observed that the <b>coleoptiles of canary grass</b> responded to <b>unilateral illumination</b> by growing <b>towards the light</b> source (<b>phototropism</b>). After a series of experiments they concluded that the <b>tip of the coleoptile</b> was the site of a <b>transmittable influence</b> that caused the bending of the entire coleoptile (NCERT Fig. 13.10). <b>Auxin</b> was isolated by <b>F.W. Went</b> from tips of coleoptiles of <b>oat seedlings</b>.'},
      {h:'Discovery of Gibberellins and Cytokinins', body:'The <b>&lsquo;bakanae&rsquo; (foolish seedling) disease</b> of rice seedlings was caused by the fungal pathogen <b><i>Gibberella fujikuroi</i></b>. <b>E. Kurosawa (1926)</b> reported the symptoms of the disease in uninfected rice seedlings when they were treated with <b>sterile filtrates of the fungus</b>; the active substances were later identified as <b>gibberellic acid</b>. <b>F. Skoog</b> and co-workers observed that callus from <b>internodal segments of tobacco stems</b> proliferated only if, in addition to auxins, the medium was supplemented with <b>extracts of vascular tissues, yeast extract, coconut milk or DNA</b>. <b>Miller et al. (1955)</b> identified and crystallised the cytokinesis-promoting substance and named it <b>kinetin</b>.'},
      {h:'Discovery of ABA and Ethylene', body:'During the <b>mid-1960s</b>, three independent researches reported the purification and characterisation of three kinds of inhibitors: <b>inhibitor-B, abscission II and dormin</b>. Later all three were proved to be <b>chemically identical</b> and named <b>abscisic acid (ABA)</b>. <b>H.H. Cousins (1910)</b> confirmed the release of a <b>volatile substance from ripened oranges</b> that hastened the <b>ripening of stored unripened bananas</b>; this volatile substance was later identified as <b>ethylene</b>, a gaseous PGR.'},
      {h:'PGRs Work Together', body:'For any and every phase of growth, differentiation and development, one or the other PGR has a role. Such roles could be <b>complementary or antagonistic</b>, and <b>individualistic or synergistic</b>. Many events involve <b>more than one PGR</b>, e.g., <b>dormancy</b> in seeds and buds, <b>abscission</b>, <b>senescence</b> and <b>apical dominance</b>. PGRs are only <b>one kind of intrinsic control</b>; with genomic control and extrinsic factors they govern growth. Many extrinsic factors such as <b>temperature and light</b> control growth <b>via PGRs</b>.'}
    ],
    table: {title:'Discovery of the Five PGRs', headers:['PGR','Discovered by','Key observation'], rows:[
      ['Auxin','Charles &amp; Francis Darwin; F.W. Went','Canary grass coleoptile bends to light; Went isolated auxin from oat coleoptile tips'],
      ['Gibberellin','E. Kurosawa (1926)','Bakanae (foolish seedling) disease of rice by <i>Gibberella fujikuroi</i>'],
      ['Cytokinin','F. Skoog; Miller et al. (1955)','Tobacco callus needed coconut milk, yeast extract or DNA; kinetin crystallised'],
      ['Abscisic acid','Three groups, mid-1960s','Inhibitor-B, abscission II and dormin proved identical'],
      ['Ethylene','H.H. Cousins (1910)','Gas from ripe oranges hastened ripening of bananas']
    ]},
    keyList: {title:'Chemical Nature of PGRs', items:[
      'Indole compound: IAA (auxin)',
      'Adenine derivative: kinetin, N<sup>6</sup>-furfurylamino purine (cytokinin)',
      'Carotenoid derivative: abscisic acid; terpene: gibberellic acid (GA<sub>3</sub>)',
      'Gas: ethylene (C<sub>2</sub>H<sub>4</sub>)'
    ]}
  },

  'auxin': {
    recap: [
      'Auxin (Greek <i>auxein</i> = to grow) was <b>first isolated from human urine</b>; the term covers <b>IAA</b> and similar compounds',
      'Produced at <b>growing apices of stems and roots</b>, then migrate to regions of action',
      'Natural: <b>IAA, IBA</b>; synthetic: <b>NAA, 2,4-D</b>',
      'Effects: <b>rooting of stem cuttings</b>, flowering in <b>pineapple</b>, <b>apical dominance</b>, <b>parthenocarpy</b> (tomato), <b>herbicide</b> (2,4-D)',
      'Prevents <b>early</b> fruit and leaf drop but promotes <b>abscission of older</b> leaves and fruits; controls <b>xylem differentiation</b>'
    ],
    sections: [
      {h:'What Are Auxins?', body:'<b>Auxins</b> (from Greek <b><i>auxein</i></b> : to grow) were <b>first isolated from human urine</b>. The term &lsquo;auxin&rsquo; is applied to <b>indole-3-acetic acid (IAA)</b> and to other natural and synthetic compounds having certain growth-regulating properties. They are generally produced by the <b>growing apices of the stems and roots</b>, from where they <b>migrate to the regions of their action</b>.'},
      {h:'Natural and Synthetic Auxins', body:'Auxins like <b>IAA</b> and <b>indole butyric acid (IBA)</b> have been isolated from plants &mdash; they are <b>natural auxins</b>. <b>NAA</b> (naphthalene acetic acid) and <b>2,4-D</b> (2,4-dichlorophenoxyacetic acid) are <b>synthetic auxins</b>. All these auxins have been used extensively in <b>agricultural and horticultural</b> practices.'},
      {h:'Rooting, Flowering and Fruit Drop', body:'Auxins help to <b>initiate rooting in stem cuttings</b>, an application widely used for <b>plant propagation</b>. Auxins <b>promote flowering</b>, e.g., in <b>pineapples</b>. They help to <b>prevent fruit and leaf drop at early stages</b>, but <b>promote the abscission of older, mature leaves and fruits</b>.'},
      {h:'Apical Dominance', body:'In most higher plants, the <b>growing apical bud inhibits the growth of the lateral (axillary) buds</b>; this phenomenon is called <b>apical dominance</b>. Removal of shoot tips (<b>decapitation</b>) usually results in the <b>growth of lateral buds</b> into branches (NCERT Fig. 13.11). It is widely applied in <b>tea plantations</b> and <b>hedge-making</b>: removing the tips makes the plants bushy, giving more leaves to pluck and a dense hedge.'},
      {h:'Parthenocarpy, Herbicides and Xylem', body:'Auxins induce <b>parthenocarpy</b> (fruit without fertilisation), e.g., in <b>tomatoes</b>. They are widely used as <b>herbicides</b>: <b>2,4-D</b>, widely used to kill <b>dicotyledonous weeds</b>, does <b>not affect mature monocotyledonous plants</b>; gardeners use it to prepare <b>weed-free lawns</b>. Auxin also <b>controls xylem differentiation</b> and <b>helps in cell division</b>.'}
    ],
    table: {title:'Auxin: Effects and Uses', headers:['Effect','Use / example'], rows:[
      ['Initiates rooting in stem cuttings','Plant propagation (IBA, NAA)'],
      ['Promotes flowering','Pineapple'],
      ['Prevents early fruit and leaf drop','Holds young fruits on the tree'],
      ['Promotes abscission of older leaves and fruits','Shedding of mature organs'],
      ['Apical dominance','Decapitation in tea plantations and hedges'],
      ['Parthenocarpy','Seedless tomatoes'],
      ['Herbicide (2,4-D)','Kills dicot weeds; weed-free lawns'],
      ['Xylem differentiation, cell division','Vascular tissue formation']
    ]},
    keyList: {title:'Remember: Auxins', items:[
      'First isolated from human urine; IAA, IBA natural; NAA, 2,4-D synthetic',
      'Apical dominance: apical bud suppresses lateral buds; decapitation removes it',
      '2,4-D kills dicot weeds, not mature monocots (lawn grass)',
      'Rooting in cuttings, pineapple flowering, tomato parthenocarpy'
    ]}
  },

  'gibcyto': {
    recap: [
      '<b>Gibberellins</b>: more than <b>100</b> known (GA<sub>1</sub>, GA<sub>2</sub>, GA<sub>3</sub> &hellip;) from fungi and higher plants; <b>all are acidic</b>',
      'GAs: longer <b>grape stalks</b>, elongated <b>apples</b>, delay <b>senescence</b>, speed <b>malting</b>, <b>sugarcane</b> yield (+20 tonnes/acre), early seeds in <b>conifers</b>, <b>bolting</b>',
      '<b>Cytokinins</b>: specific effects on <b>cytokinesis</b>; discovered as <b>kinetin</b> from <b>autoclaved herring sperm DNA</b>',
      'Kinetin is <b>not natural</b>; <b>zeatin</b> (natural) from <b>corn kernels and coconut milk</b>',
      'Cytokinins: new leaves, chloroplasts, lateral shoots, <b>overcome apical dominance</b>, <b>delay leaf senescence</b>'
    ],
    sections: [
      {h:'Gibberellins: Nature', body:'<b>Gibberellins</b> are another kind of <b>promotory PGR</b>. There are <b>more than 100 gibberellins</b> reported from widely different organisms such as <b>fungi and higher plants</b>, denoted <b>GA<sub>1</sub>, GA<sub>2</sub>, GA<sub>3</sub></b> and so on. <b>Gibberellic acid (GA<sub>3</sub>)</b> was one of the <b>first</b> gibberellins to be discovered and remains the <b>most intensively studied</b> form. <b>All GAs are acidic</b>, and they produce a wide range of physiological responses.'},
      {h:'Effects and Uses of Gibberellins', body:'Their ability to <b>increase the length of the axis</b> is used to increase the <b>length of grape stalks</b>. Gibberellins cause fruits like <b>apple to elongate</b> and improve their shape. They <b>delay senescence</b>, so fruits can be left on the tree longer to <b>extend the market period</b>. <b>GA<sub>3</sub></b> is used to <b>speed up the malting process</b> in the brewing industry.'},
      {h:'Sugarcane, Conifers and Bolting', body:'<b>Sugarcane</b> stores carbohydrate as sugar in its stems; spraying sugarcane with gibberellins <b>increases the length of the stem</b>, increasing the yield by as much as <b>20 tonnes per acre</b>. Spraying <b>juvenile conifers</b> with GAs <b>hastens the maturity period</b>, leading to <b>early seed production</b>. Gibberellins also promote <b>bolting</b> &mdash; <b>internode elongation just prior to flowering</b> &mdash; in <b>beet, cabbages</b> and many plants with a <b>rosette habit</b>.'},
      {h:'Cytokinins: Discovery and Sources', body:'<b>Cytokinins</b> have specific effects on <b>cytokinesis</b>. They were discovered as <b>kinetin</b> (a <b>modified form of adenine</b>, a purine) from <b>autoclaved herring sperm DNA</b>. <b>Kinetin does not occur naturally in plants</b>. The search for natural substances with cytokinin-like activity led to the isolation of <b>zeatin</b> from <b>corn kernels and coconut milk</b>. Natural cytokinins are synthesised in regions of <b>rapid cell division</b>, e.g., <b>root apices, developing shoot buds and young fruits</b>.'},
      {h:'Effects of Cytokinins', body:'Cytokinins help to produce <b>new leaves</b>, <b>chloroplasts in leaves</b>, <b>lateral shoot growth</b> and <b>adventitious shoot formation</b>. They help <b>overcome apical dominance</b> (the opposite of auxin). They promote <b>nutrient mobilisation</b>, which helps in the <b>delay of leaf senescence</b>. In tissue culture, auxin and cytokinin together make callus proliferate.'}
    ],
    table: {title:'Gibberellins vs Cytokinins', headers:['Feature','Gibberellins','Cytokinins'], rows:[
      ['Discovery','Bakanae disease of rice (Kurosawa, 1926)','Kinetin from autoclaved herring sperm DNA'],
      ['Chemical nature','Terpenes; all acidic (GA<sub>3</sub>)','Adenine (purine) derivatives'],
      ['Natural forms','More than 100 GAs (fungi, plants)','Zeatin (corn kernels, coconut milk)'],
      ['Main effect','Elongation of axis, bolting','Cell division (cytokinesis)'],
      ['Senescence','Delay senescence (fruits stay longer)','Delay leaf senescence (nutrient mobilisation)'],
      ['Uses','Grape stalks, apple shape, malting, sugarcane, conifers','New leaves, chloroplasts, lateral and adventitious shoots'],
      ['Apical dominance','&mdash;','Overcome apical dominance']
    ]},
    keyList: {title:'Remember: GAs and Cytokinins', items:[
      'GA<sub>3</sub>: first discovered, most studied; all GAs acidic; &gt; 100 GAs',
      'Bolting = internode elongation before flowering (beet, cabbage, rosette plants)',
      'Kinetin: not natural, from autoclaved herring sperm DNA; zeatin: natural',
      'Cytokinins overcome apical dominance and delay leaf senescence'
    ]}
  },

  'ethaba': {
    recap: [
      '<b>Ethylene</b>: simple <b>gaseous</b> PGR, made in large amounts by <b>senescing tissues</b> and <b>ripening fruits</b>',
      'Ethylene: <b>fruit ripening</b>, <b>respiratory climacteric</b>, senescence and abscission, breaks dormancy, deep-water rice elongation',
      '<b>Ethephon</b> releases ethylene slowly: ripens tomatoes and apples, thins cotton, cherry, walnut, more <b>female flowers</b> in cucumber',
      '<b>ABA</b>: general <b>growth inhibitor</b>; inhibits seed germination; <b>closes stomata</b>; the <b>stress hormone</b>',
      'ABA: seed development, maturation and <b>dormancy</b>; <b>antagonist to GAs</b>'
    ],
    sections: [
      {h:'Ethylene: Nature and Seedling Effects', body:'<b>Ethylene</b> is a <b>simple gaseous PGR</b>. It is synthesised in <b>large amounts</b> by tissues undergoing <b>senescence</b> and by <b>ripening fruits</b>. Its influences include <b>horizontal growth of seedlings</b>, <b>swelling of the axis</b> and <b>apical hook formation</b> in dicot seedlings. Ethylene promotes <b>senescence and abscission</b> of plant organs, especially of <b>leaves and flowers</b>.'},
      {h:'Ripening and Respiratory Climacteric', body:'Ethylene is <b>highly effective in fruit ripening</b>. It <b>enhances the respiration rate</b> during ripening of fruits; this rise in the rate of respiration is called the <b>respiratory climacteric</b>. Ethylene <b>breaks seed and bud dormancy</b>, <b>initiates germination in peanut seeds</b> and <b>sprouting of potato tubers</b>. It promotes <b>rapid internode/petiole elongation in deep-water rice</b>, helping leaves and upper parts of the shoot to <b>remain above water</b>. It also promotes <b>root growth and root hair formation</b>, increasing the absorption surface.'},
      {h:'Ethylene in Agriculture: Ethephon', body:'Ethylene is used to <b>initiate flowering</b> and to <b>synchronise fruit-set in pineapples</b>, and it <b>induces flowering in mango</b>. Since it regulates so many processes, it is one of the <b>most widely used PGRs</b> in agriculture. The most widely used source of ethylene is <b>ethephon</b>: in aqueous solution it is readily absorbed, transported within the plant and <b>releases ethylene slowly</b>. Ethephon <b>hastens fruit ripening</b> in <b>tomatoes and apples</b>, <b>accelerates abscission</b> in flowers and fruits (<b>thinning of cotton, cherry, walnut</b>) and <b>promotes female flowers in cucumbers</b>, increasing yield.'},
      {h:'Abscisic Acid: The Inhibitor', body:'<b>Abscisic acid (ABA)</b> was discovered for its role in regulating <b>abscission and dormancy</b>, but it has wide-ranging effects. It acts as a <b>general plant growth inhibitor</b> and an <b>inhibitor of plant metabolism</b>. ABA <b>inhibits seed germination</b>. ABA <b>stimulates the closure of stomata</b> and <b>increases the tolerance of plants to various kinds of stresses</b>; therefore it is also called the <b>stress hormone</b>.'},
      {h:'ABA, Seeds and Dormancy', body:'ABA plays an important role in <b>seed development, maturation and dormancy</b>. By <b>inducing dormancy</b>, ABA helps seeds to <b>withstand desiccation</b> and other factors unfavourable for growth. In most situations, <b>ABA acts as an antagonist to GAs</b> (e.g., GAs promote germination, ABA inhibits it).'}
    ],
    table: {title:'Ethylene vs Abscisic Acid', headers:['Feature','Ethylene','Abscisic acid (ABA)'], rows:[
      ['Chemical nature','Gas (C<sub>2</sub>H<sub>4</sub>)','Carotenoid derivative'],
      ['Discovery','H.H. Cousins (1910), ripe oranges','Mid-1960s: inhibitor-B, abscission II, dormin'],
      ['Group','Largely an inhibitor (fits either group)','Growth inhibitor'],
      ['Dormancy','Breaks seed and bud dormancy','Induces seed dormancy'],
      ['Germination','Initiates germination in peanut','Inhibits seed germination'],
      ['Special role','Fruit ripening, respiratory climacteric','Stomatal closure, stress hormone'],
      ['Agricultural use','Ethephon: ripening, thinning, female flowers in cucumber','Helps seeds withstand desiccation']
    ]},
    keyList: {title:'Remember: Ethylene & ABA', items:[
      'Respiratory climacteric: rise in respiration during fruit ripening (ethylene)',
      'Ethephon: ripening (tomato, apple), thinning (cotton, cherry, walnut), female flowers (cucumber)',
      'Deep-water rice: ethylene elongates internodes and petioles to stay above water',
      'ABA: stress hormone, closes stomata, seed dormancy, antagonist to GAs'
    ]}
  }
};

const concepts = {
  'growth': {
    hook:'A dry piece of wood kept in water swells and grows bigger &mdash; so does a young leaf on a plant. Why do biologists call only one of them &ldquo;growth&rdquo;?',
    chain:[
      'Growth is an irreversible permanent increase in size of a cell, organ or organism.',
      'It is driven by metabolism (anabolic and catabolic) and uses energy.',
      'Plants keep meristems all their life, so new cells are always added: the open form of growth.',
      'Apical meristems lengthen the axis (primary growth); vascular and cork cambium widen it (secondary growth).',
      'Growth is measured through quantities proportional to protoplasm: weight, length, area, volume or cell number.'
    ],
    misconceptions:[
      {wrong:'Any increase in size is growth.', right:'Only an irreversible, permanent increase driven by metabolism is growth; swelling of wood in water is reversible imbibition.'},
      {wrong:'Plants stop growing when they become adults, like animals.', right:'Plant growth is indeterminate: meristems keep adding cells throughout life.'},
      {wrong:'One parameter, such as height, is enough to measure growth in all plants.', right:'The parameter depends on the system: cell number (maize root), cell size (watermelon), length (pollen tube), area (leaf).'}
    ],
    analogy:'A meristem is like a printing press that never stops: it keeps printing new pages (cells) all its life, and the printed pages then get bound into books (tissues).',
    analytical:[
      {q:'Why is no single parameter good enough to show growth throughout the life of a flowering plant?', a:'Different parts grow in different ways: a meristem grows by cell number, a fruit by cell size, a pollen tube by length and a leaf by area; and parameters like fresh weight change with water content.'},
      {q:'What would happen if the meristems of a plant stopped dividing?', a:'No new cells would be added, so open growth would stop; the plant could not lengthen, branch or thicken any more.'}
    ]
  },
  'phases': {
    hook:'If you mark a young root with ink lines 1 mm apart and look again a day later, the lines near the very tip and far from the tip are still close together. Only the lines in between have moved apart. Why?',
    chain:[
      'The very tip has meristematic cells that only divide; they stay small.',
      'Just behind them, cells take in water, form big vacuoles and enlarge: the zone of elongation.',
      'Further back, cells stop enlarging and mature: walls thicken and protoplasm is modified.',
      'Marks in the elongation zone separate the most because its cells lengthen the most.',
      'This is the parallel line technique; in NCERT Fig. 13.3 zones A&ndash;D elongated most.'
    ],
    misconceptions:[
      {wrong:'A root grows longest at its very tip.', right:'Most lengthening happens in the zone of elongation just behind the meristematic tip.'},
      {wrong:'Meristematic cells have thick secondary walls.', right:'They have thin, primary, cellulosic walls with abundant plasmodesmata.'},
      {wrong:'Maturation zone cells keep dividing.', right:'They have stopped dividing and reach their maximal size and specialised structure.'}
    ],
    analogy:'Think of a factory line: the first room makes new boxes (meristematic), the next room fills and inflates them (elongation), and the last room seals and labels them for a job (maturation).',
    analytical:[
      {q:'Why do cells in the zone of elongation show increased vacuolation?', a:'They take in water, which collects in vacuoles; turgor pressure then pushes the walls outward and the cell enlarges.'},
      {q:'How would the parallel line marks look if the whole root grew uniformly?', a:'All the marks would move apart equally; in reality only marks just behind the apex separate, proving growth is localised.'}
    ]
  },
  'rates': {
    hook:'Two leaves both gain 5 cm<sup>2</sup> of area in a day. One was 5 cm<sup>2</sup>, the other 50 cm<sup>2</sup>. Did they grow equally?',
    chain:[
      'Growth rate is increase per unit time; it is arithmetic or geometric.',
      'Arithmetic: one daughter cell divides, the other matures; L<sub>t</sub> = L<sub>0</sub> + rt gives a straight line.',
      'Geometric: both daughter cells divide; W<sub>1</sub> = W<sub>0</sub> e<sup>rt</sup>; growth is lag, then exponential, then stationary as nutrients run short: an S-curve.',
      'r is the relative growth rate or efficiency index, so final size depends on initial size.',
      'Absolute growth compares total gain; relative growth compares gain per unit initial size.'
    ],
    misconceptions:[
      {wrong:'Equal absolute growth means equal growth efficiency.', right:'Leaf A (5 to 10 cm<sup>2</sup>) grew 100%, leaf B (50 to 55 cm<sup>2</sup>) only 10%; A has the higher relative growth rate.'},
      {wrong:'A sigmoid curve shows constant growth.', right:'It shows slow (lag), rapid (exponential) and then levelled (stationary) growth.'},
      {wrong:'Arithmetic growth gives a curved graph.', right:'Arithmetic growth gives a straight (linear) line of length against time.'}
    ],
    analogy:'Arithmetic growth is like saving ₹10 every day; geometric growth is like compound interest, where the money already earned also earns, until the bank sets a limit (stationary phase).',
    analytical:[
      {q:'Why does geometric growth slow down and reach a stationary phase?', a:'Nutrient supply is limited (and space and other factors), so cells can no longer divide at the exponential rate.'},
      {q:'What kind of growth curve would a tree with seasonal activity show?', a:'A series of S-curves, one for each growing season, separated by periods of little growth.'}
    ]
  },
  'differentiation': {
    hook:'Every cell of a mango tree came from one zygote and has the same genes. Yet one becomes a dead, hollow xylem vessel and another becomes a living leaf cell. How?',
    chain:[
      'Cells from apical meristems and cambium stop dividing and mature for a specific job: differentiation.',
      'A tracheary element loses its protoplasm and builds a strong lignocellulosic wall to carry water.',
      'Some living differentiated cells can divide again (dedifferentiation), e.g., parenchyma forming interfascicular and cork cambium.',
      'Their products mature again (redifferentiation), e.g., secondary xylem, secondary phloem and cork.',
      'Development is the sum of growth and differentiation and is open and plastic, as heterophylly shows.'
    ],
    misconceptions:[
      {wrong:'Differentiated plant cells can never divide again.', right:'Living differentiated cells such as parenchyma can dedifferentiate and divide again.'},
      {wrong:'Heterophylly is only caused by the environment.', right:'It can be due to phase of life (cotton, coriander, larkspur) or environment (buttercup in air and water).'},
      {wrong:'Development means only growth.', right:'Development = growth + differentiation, from germination to senescence.'}
    ],
    analogy:'Differentiation is like students choosing streams after school; dedifferentiation is a graduate going back to college; redifferentiation is that person graduating again in a new specialisation.',
    analytical:[
      {q:'What would you call parenchyma cells made to divide in tissue culture, and the mass they form?', a:'They have dedifferentiated, and the undifferentiated mass of dividing cells is a callus.'},
      {q:'Why is differentiation in plants called open?', a:'Cells from the same meristem form different structures depending on their position, e.g., root-cap cells versus epidermis.'}
    ]
  },
  'pgr': {
    hook:'A fungus makes rice seedlings grow so tall that they fall over and die &mdash; the farmers called it the &ldquo;foolish seedling&rdquo; disease. How did this lead to the discovery of a plant hormone?',
    chain:[
      'PGRs are small, simple molecules of diverse chemical nature: indole, adenine derivative, carotenoid derivative, terpene or gas.',
      'Promoters (auxins, gibberellins, cytokinins) drive division, enlargement, flowering and fruiting.',
      'Inhibitors (ABA, and largely ethylene) control dormancy, abscission and stress responses.',
      'Each discovery was accidental: canary grass coleoptiles, bakanae of rice, tobacco callus, three identical inhibitors, ripe oranges.',
      'PGRs act synergistically or antagonistically, and light and temperature often act through them.'
    ],
    misconceptions:[
      {wrong:'Plant hormones are all proteins like many animal hormones.', right:'PGRs are small, simple molecules: indole, adenine derivatives, carotenoid derivatives, terpenes or a gas.'},
      {wrong:'Ethylene is a growth promoter.', right:'Ethylene could fit either group but is largely an inhibitor of growth activities.'},
      {wrong:'Went discovered phototropism.', right:'The Darwins observed phototropism in canary grass; Went isolated auxin from oat coleoptile tips.'}
    ],
    analogy:'PGRs are like the members of an orchestra: each plays its own instrument, but the music (growth and development) comes from how they play together, sometimes in harmony and sometimes against each other.',
    analytical:[
      {q:'Why did Kurosawa use sterile filtrates of the fungus?', a:'To show that a chemical released by the fungus, not the fungus itself, caused the tall growth of healthy rice seedlings.'},
      {q:'Why was coconut milk useful in Skoog&rsquo;s experiments?', a:'It contains a cytokinin (zeatin) that, with auxin, makes the tobacco callus divide and proliferate.'}
    ]
  },
  'auxin': {
    hook:'Tea garden workers keep plucking the top buds of tea bushes, and gardeners keep trimming hedges. Why does cutting the tip make a plant bushier instead of weaker?',
    chain:[
      'Auxin (IAA) is made at the growing apices of stems and roots and moves to its sites of action.',
      'Auxin from the apical bud inhibits the growth of lateral buds: apical dominance.',
      'Decapitation removes the auxin source, so lateral buds grow into branches.',
      'Auxins also start roots on stem cuttings, make pineapples flower and give seedless tomatoes.',
      'Synthetic auxin 2,4-D kills dicot weeds but spares mature monocots, giving weed-free lawns.'
    ],
    misconceptions:[
      {wrong:'Auxin always prevents abscission.', right:'Auxin prevents early fruit and leaf drop but promotes abscission of older, mature leaves and fruits.'},
      {wrong:'2,4-D kills grasses in a lawn.', right:'2,4-D kills dicot weeds; it does not affect mature monocots such as lawn grass.'},
      {wrong:'NAA and IBA are both synthetic.', right:'IBA (and IAA) are natural, isolated from plants; NAA and 2,4-D are synthetic.'}
    ],
    analogy:'The apical bud is like a strict class monitor: while the monitor is in the room the other students (lateral buds) stay quiet; remove the monitor and everyone gets busy.',
    analytical:[
      {q:'Which PGR would you use to induce rooting in a twig, and why?', a:'An auxin such as IBA or NAA; auxins initiate roots in stem cuttings.'},
      {q:'Why is decapitation used in tea plantations?', a:'Removing the apical bud removes apical dominance; lateral buds grow, the bush gets more branches and more young leaves to pluck.'}
    ]
  },
  'gibcyto': {
    hook:'Spraying one chemical on sugarcane can add up to 20 tonnes of crop per acre, and another chemical keeps a cut leaf green for days. What are they doing inside the plant?',
    chain:[
      'Gibberellins (more than 100, all acidic; GA<sub>3</sub> most studied) increase the length of the axis.',
      'So they lengthen grape stalks and sugarcane stems, elongate apples, cause bolting and hasten maturity in conifers.',
      'They also delay senescence and speed up malting in brewing.',
      'Cytokinins (kinetin from herring sperm DNA; natural zeatin) promote cytokinesis in regions of rapid division.',
      'Cytokinins make new leaves, chloroplasts and lateral shoots, overcome apical dominance and delay leaf senescence by mobilising nutrients.'
    ],
    misconceptions:[
      {wrong:'Kinetin is the natural cytokinin of plants.', right:'Kinetin does not occur naturally in plants; zeatin is a natural cytokinin.'},
      {wrong:'Bolting means the growth of roots.', right:'Bolting is internode elongation just before flowering in rosette plants like beet and cabbage.'},
      {wrong:'Gibberellins and cytokinins both promote apical dominance.', right:'Cytokinins help overcome apical dominance; apical dominance is due to auxin.'}
    ],
    analogy:'Gibberellins are like a stretching coach who makes the stem taller; cytokinins are like a builder who keeps making new rooms (cells) and keeps the old rooms (leaves) in good repair.',
    analytical:[
      {q:'What would happen if GA<sub>3</sub> were applied to rice seedlings?', a:'The seedlings would grow abnormally tall and thin, like the bakanae (foolish seedling) disease.'},
      {q:'What would happen if you forgot to add cytokinin to a tissue culture medium?', a:'Cell division would be poor, so the callus would not proliferate and shoots would not form.'}
    ]
  },
  'ethaba': {
    hook:'One rotten mango in a box can ripen (and spoil) all the others in a few days. And during a drought, a plant shuts its stomata within minutes. Which two hormones are behind these?',
    chain:[
      'Ethylene, a gas, is produced in large amounts by ripening fruits and senescing tissues.',
      'It raises respiration during ripening (respiratory climacteric) and spreads to nearby fruits.',
      'It also promotes senescence, abscission, breaking of dormancy, deep-water rice elongation and root hairs; ethephon releases it slowly in farms.',
      'ABA is a general growth inhibitor: it inhibits germination and closes stomata during stress (stress hormone).',
      'ABA induces seed dormancy so seeds survive desiccation; it acts as an antagonist to GAs.'
    ],
    misconceptions:[
      {wrong:'Ethylene induces dormancy.', right:'Ethylene breaks seed and bud dormancy; ABA induces dormancy.'},
      {wrong:'ABA opens stomata to cool the leaf.', right:'ABA stimulates closure of stomata to save water during stress.'},
      {wrong:'Ethephon is a gas sprayed on crops.', right:'Ethephon is applied as an aqueous solution; inside the plant it releases ethylene slowly.'}
    ],
    analogy:'Ethylene is like a &ldquo;ripen now&rdquo; message passed from fruit to fruit in the air; ABA is the plant&rsquo;s emergency brake, pulled in drought or before winter.',
    analytical:[
      {q:'What happens if a rotten fruit is mixed with unripe fruits?', a:'The rotten fruit releases ethylene, which hastens ripening (and spoilage) of the unripe fruits.'},
      {q:'Why is ABA called the stress hormone?', a:'It increases tolerance to stresses: it closes stomata during water stress and induces dormancy so seeds withstand desiccation.'}
    ]
  }
};

module.exports = {topics, study, concepts};
