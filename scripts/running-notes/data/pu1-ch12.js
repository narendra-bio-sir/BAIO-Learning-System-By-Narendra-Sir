/* Running Notes: I PUC Biology Ch 12, Respiration in Plants.
   Every fact is from NCERT Class XI Biology, Chapter 12 (Reprint 2026-27). */
window.RN = { id: 'pu1-ch12', cls: 'I PUC', chapter: 12, title: 'Respiration in Plants', blocks: [
['title', 'Respiration<br>in Plants', '~ Narendra Sir\'s running notes · NCERT · I PUC ~'],

['h', 'Energy for life'],
['li', 'Energy comes from ==oxidation of macromolecules (food)==.'],
['li', 'Only cells with ==chloroplasts== photosynthesise; non-green parts need translocated food.'],
['li', 'All food respired ultimately comes from ==photosynthesis==.', 1],
['li', 'Breakdown occurs in ==cytoplasm and mitochondria== (eukaryotes).'],
['li', '{Respiration}: breaking ==C-C bonds== by oxidation, releasing energy.', 1],
['li', 'Compounds oxidised = ==respiratory substrates==; usually ==carbohydrates==; also proteins, fats, organic acids.'],
['li', 'Energy released ==step-wise== by enzymes and trapped as ==ATP==.'],
['li', 'ATP = ==energy currency of the cell==.', 1],
['li', 'Carbon skeletons are ==precursors for biosynthesis==.'],

['h', 'Do plants breathe?'],
['li', 'Plants need O<sub>2</sub> and give out CO<sub>2</sub>, but have ==no specialised respiratory organs==.'],
['li', 'Gas exchange by ==stomata and lenticels==.', 1],
['sub', 'Why no respiratory organs?'],
['li', '1. Each plant part ==handles its own gas exchange==.'],
['li', '2. ==Low demand==: roots, stems, leaves respire far slower than animals.'],
['li', '3. ==Short diffusion distance==: living cells near the surface; interior cells of stems are ==dead==.'],
['li', '==Loosely packed parenchyma== gives interconnected air spaces.'],

['h', 'Combustion vs respiration'],
['center', '==C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6O<sub>2</sub> → 6CO<sub>2</sub> + 6H<sub>2</sub>O + Energy=='],
['li', 'Complete combustion gives energy mostly as ==heat==.'],
['li', 'Cells oxidise glucose in ==several small steps== so energy can be coupled to ATP synthesis.', 1],
['li', 'First cells probably lived in an atmosphere ==lacking oxygen==.'],
['li', 'Anaerobes: ==facultative== or ==obligate==.'],
['li', 'All organisms can partly oxidise glucose without O<sub>2</sub> = ==glycolysis==.'],

['h', 'Glycolysis'],
['li', 'Greek: ==glycos = sugar, lysis = splitting==.'],
['li', 'Scheme by ==Gustav Embden, Otto Meyerhof, J. Parnas== → ==EMP pathway==.', 1],
['li', 'Only respiratory process in ==anaerobic organisms==.'],
['li', 'Occurs in the ==cytoplasm== of ==all living organisms==.', 1],
['li', 'Glucose → ==2 pyruvic acid== by partial oxidation.'],
['li', 'Sucrose → glucose + fructose by ==invertase==.', 1],
['li', 'Glucose and fructose phosphorylated by ==hexokinase==.', 1],
['li', 'A chain of ==ten reactions== under different enzymes.'],

['h', 'Steps of glycolysis'],
['flow', ['Glucose → ==glucose-6-phosphate== (uses ATP)', '→ ==fructose-6-phosphate==', '→ ==fructose 1,6-bisphosphate== (uses ATP)', '→ ==PGAL== + ==DHAP== (3C each)', 'PGAL → ==BPGA== (NADH + H<sup>+</sup> formed)', 'BPGA → ==3-PGA== (ATP formed)', '→ 2-PG → ==PEP==', 'PEP → ==pyruvic acid== (ATP formed)']],

['h', 'Glycolysis: energy count'],
['li', 'ATP ==used at two steps==: glucose → G6P; F6P → F1,6-BP.', 1],
['li', 'NADH + H<sup>+</sup> formed when ==PGAL → BPGA== (two redox equivalents removed).', 1],
['li', 'ATP formed at ==BPGA → PGA== and ==PEP → pyruvic acid==.', 1],
['li', 'Pyruvic acid = ==key product== of glycolysis.'],
['table', ['Fate of pyruvate', 'Condition'], [
  ['{Lactic acid fermentation}', 'anaerobic'],
  ['{Alcoholic fermentation}', 'anaerobic'],
  ['{Aerobic respiration (Krebs\' cycle)}', 'needs ==O<sub>2</sub>==']], [55, 45]],

['h', 'Fermentation'],
['li', 'Yeast: incomplete oxidation under ==anaerobic== conditions → ==CO<sub>2</sub> + ethanol==.', 1],
['li', 'Enzymes: ==pyruvic acid decarboxylase== and ==alcohol dehydrogenase==.', 1],
['li', 'Some bacteria: pyruvic acid → ==lactic acid==.'],
['li', 'Muscles in exercise (O<sub>2</sub> low): pyruvic acid → lactic acid by ==lactate dehydrogenase==.', 1],
['li', 'Reducing agent ==NADH + H<sup>+</sup>== is reoxidised to NAD<sup>+</sup>.', 1],
['li', 'Releases ==less than 7%== of glucose energy; ==hazardous== (acid or alcohol).', 1],
['li', 'Yeasts ==poison themselves at about 13% alcohol==.', 1],

['h', 'Aerobic respiration'],
['li', 'Complete oxidation of organic substances with O<sub>2</sub> → CO<sub>2</sub>, water, ==large energy==.'],
['li', 'Pyruvate moves from cytoplasm into ==mitochondria==.'],
['table', ['Event', 'Site'], [
  ['complete oxidation of pyruvate, removing all H → ==3 CO<sub>2</sub>==', '==matrix=='],
  ['electrons to O<sub>2</sub> with ==ATP synthesis==', '==inner membrane==']], [62, 38]],

['h', 'Link reaction'],
['li', 'Pyruvate undergoes ==oxidative decarboxylation== by ==pyruvic dehydrogenase==.', 1],
['li', 'Needs coenzymes ==NAD<sup>+</sup> and Coenzyme A==; ==Mg<sup>2+</sup>==.'],
['center', 'Pyruvic acid + CoA + NAD<sup>+</sup> → ==Acetyl CoA + CO<sub>2</sub> + NADH + H<sup>+</sup>=='],
['li', '==2 NADH== from 2 pyruvic acid (one glucose).'],
['li', 'Acetyl CoA enters the ==TCA cycle (Krebs\' cycle)==, after ==Hans Krebs==.'],

['h', 'TCA cycle'],
['flow', ['Acetyl group + ==OAA (4C)== + water → ==citric acid (6C)== by ==citrate synthase==', 'Citrate → ==isocitrate==', 'Two decarboxylations → ==α-ketoglutaric acid (5C)== → ==succinyl-CoA==', 'Succinyl-CoA → succinic acid (==GTP formed==)', '→ malic acid → ==OAA regenerated==']],
['li', 'GTP formation = ==substrate level phosphorylation==; GTP → GDP makes ATP.', 1],
['li', '==3 NAD<sup>+</sup> → NADH==, ==1 FAD<sup>+</sup> → FADH<sub>2</sub>== per turn.', 1],
['li', 'Needs replenishment of ==OAA== and regeneration of NAD<sup>+</sup> and FAD<sup>+</sup>.'],

['h', 'Tally so far (one glucose)'],
['li', 'Pyruvic acid + 4NAD<sup>+</sup> + FAD<sup>+</sup> + 2H<sub>2</sub>O + ADP + Pi → ==3CO<sub>2</sub> + 4NADH + 4H<sup>+</sup> + FADH<sub>2</sub> + ATP==.'],
['li', 'Glucose gives ==8 NADH + H<sup>+</sup>, 2 FADH<sub>2</sub>== and ==2 ATP== in TCA (counting link reaction).', 1],
['li', 'O<sub>2</sub> has not entered yet; ATP mostly comes from the ==ETS==.'],

['h', 'Electron transport system (ETS)'],
['li', 'Located on the ==inner mitochondrial membrane==.', 1],
['table', ['Complex', 'Role'], [
  ['{I}', '==NADH dehydrogenase==; passes electrons to ==ubiquinone=='],
  ['{II}', 'FADH<sub>2</sub> (from ==succinate==) gives electrons to ubiquinone'],
  ['{III}', '==cytochrome bc<sub>1</sub>==; ubiquinol → ==cytochrome c=='],
  ['{IV}', '==cytochrome c oxidase==: ==cytochromes a, a<sub>3</sub>== + ==two copper centres=='],
  ['{V}', '==ATP synthase==']], [18, 82]],
['li', '==Cytochrome c==: small mobile carrier on the outer surface of inner membrane, between III and IV.', 1],
['li', '==1 NADH → 3 ATP==; ==1 FADH<sub>2</sub> → 2 ATP==.', 1],

['h', 'Oxidative phosphorylation'],
['li', 'O<sub>2</sub> acts only at the ==terminal stage== but drives the whole process.'],
['li', 'O<sub>2</sub> = ==final hydrogen acceptor==.', 1],
['li', 'Energy of ==oxidation-reduction== makes the proton gradient → ==oxidative phosphorylation==.'],
['li', 'Photophosphorylation uses ==light energy== instead.'],
['table', ['ATP synthase part', 'Feature'], [
  ['{F<sub>1</sub>}', '==peripheral== headpiece; site of ==ATP synthesis=='],
  ['{F<sub>0</sub>}', '==integral== protein; ==channel for protons==']], [30, 70]],
['li', 'For each ATP, ==4H<sup>+</sup>== pass through F<sub>0</sub> from ==intermembrane space to matrix==.', 1],

['h', 'Respiratory balance sheet'],
['li', 'Theoretical; assumes:'],
['li', '- a sequential pathway: glycolysis → TCA → ETS'],
['li', '- glycolytic NADH enters mitochondria'],
['li', '- no intermediates used for other compounds'],
['li', '- only ==glucose== is respired'],
['li', 'Real cells: pathways work ==simultaneously==; substrates enter and leave as needed.'],
['box', 'Net gain', '==38 ATP== per glucose in aerobic respiration.'],

['h', 'Fermentation vs aerobic respiration'],
['table', ['Feature', 'Fermentation', 'Aerobic respiration'], [
  ['Breakdown', '==partial==', '==complete== to CO<sub>2</sub> + H<sub>2</sub>O'],
  ['Net ATP', '==2==', '==many more (38)=='],
  ['NADH → NAD<sup>+</sup>', '==slow==', '==vigorous==']], [28, 34, 38]],

['h', 'Amphibolic pathway'],
['li', '==Glucose== is the favoured substrate; carbohydrates first converted to glucose.'],
['table', ['Substrate', 'Enters as'], [
  ['{Fatty acids}', '==acetyl CoA=='],
  ['{Glycerol}', '==PGAL=='],
  ['{Amino acids} (after ==deamination==)', 'Krebs\' cycle intermediates, ==pyruvate or acetyl CoA==']], [40, 60]],
['li', 'Same compounds are ==withdrawn== to synthesise fatty acids and proteins.'],
['li', 'Catabolism = breakdown; anabolism = synthesis.'],
['li', 'Respiratory pathway is used in both → ==amphibolic pathway==, not just catabolic.', 1],

['h', 'Respiratory quotient (RQ)'],
['center', '==RQ = volume of CO<sub>2</sub> evolved / volume of O<sub>2</sub> consumed=='],
['li', 'Also called ==respiratory ratio==; depends on the ==substrate==.'],
['table', ['Substrate', 'RQ'], [
  ['{Carbohydrates}', '==1.0== (6CO<sub>2</sub> / 6O<sub>2</sub>)'],
  ['{Fats} (tripalmitin)', '==0.7== (102CO<sub>2</sub> / 145O<sub>2</sub>)'],
  ['{Proteins}', 'about ==0.9==']], [45, 55]],
['li', 'Tripalmitin: ==2(C<sub>51</sub>H<sub>98</sub>O<sub>6</sub>) + 145O<sub>2</sub> → 102CO<sub>2</sub> + 98H<sub>2</sub>O==.'],
['li', 'Pure proteins or fats are ==never== used alone as substrates.', 1],

['h', 'Quick revision'],
['table', ['Fact', 'Answer'], [
  ['EMP pathway', 'glycolysis'],
  ['Site of glycolysis', 'cytoplasm'],
  ['Sucrose splitting enzyme', 'invertase'],
  ['Yeast alcohol limit', 'about 13%'],
  ['Link reaction enzyme', 'pyruvic dehydrogenase'],
  ['Substrate level phosphorylation', 'succinyl-CoA → succinic acid'],
  ['Mobile carrier III → IV', 'cytochrome c'],
  ['Net ATP per glucose', '38'],
  ['RQ of fats', '0.7']], [50, 50]],
['box', 'Narendra Sir\'s Challenge', 'Count the ATP used and made directly in glycolysis. What is the net ATP when one glucose is fermented to alcohol?']
]};
