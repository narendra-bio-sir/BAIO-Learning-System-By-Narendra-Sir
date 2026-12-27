# I PUC Ch 13 Plant Growth and Development: Special Edition notes, keyed by NCERT page number.
SKIP = []
NOPYQ = [179, 180]
MOVE = {'n2016b-42': 178, 'a2014-12': 177, 'n2016b-41': 172, 'k2019-41': 172, 'n2013-40': 177, 'k2016-49': 176}
SEC = {166: 'Introduction', 167: '13.1 Growth · 13.1.1 Growth is indeterminate', 168: '13.1.2 Growth is measurable · 13.1.3 Phases of growth', 169: '13.1.4 Growth rates',
       170: '13.1.4 Arithmetic and geometric growth (Figures 13.5, 13.6)', 171: '13.1.4 Absolute and relative growth rate · 13.1.5 Conditions for growth',
       172: '13.2 Differentiation, dedifferentiation, redifferentiation · 13.3 Development', 173: '13.3 Development: plasticity (Figures 13.8, 13.9)',
       174: '13.4 Plant growth regulators · 13.4.1 Characteristics · 13.4.2 Discovery', 175: '13.4.2 Discovery · 13.4.3 Physiological effects: auxins',
       176: '13.4.3 Auxins · Gibberellins · Cytokinins', 177: '13.4.3 Ethylene · Abscisic acid', 178: '13.4.3 ABA · Summary', 179: 'Summary · Exercises', 180: 'Exercises'}
NOTES = {
 166: [{'h': 'Development', 'c': 't', 'b': ['Zygote → seed → seedling → mature plant', 'Growth + differentiation together = development']},
       {'h': 'Germination', 'c': 'p', 'b': ['Seed germinates when conditions are favourable', 'Plumule and radicle emerge']}],
 167: [{'h': 'Growth', 'c': 't', 'b': ['Irreversible permanent increase in size', 'Accompanied by metabolic (anabolic + catabolic) processes', 'Needs energy']},
       {'h': 'Indeterminate growth', 'c': 'p', 'b': ['Meristems keep dividing → <b>open form of growth</b>', 'Primary growth: root and shoot apical meristems (length)', 'Secondary growth: lateral meristems, vascular and cork cambium (girth)'], 'tip': 'Figure 13.1: germination and seedling development in bean'}],
 168: [{'h': 'Growth is measurable', 'c': 't', 'b': ['At cellular level: increase in protoplasm', 'Parameters: fresh weight, dry weight, length, area, volume, cell number'], 'tip': 'One maize root apical meristem: >17,500 new cells per hour; watermelon cells grow up to 3,50,000 times'},
       {'h': 'Phases of growth (Fig 13.2)', 'c': 'p', 'tb': [['Meristematic', 'root/shoot apex; rich protoplasm, large nuclei, thin primary walls'], ['Elongation', 'just behind; vacuolation, cell enlargement, new wall'], ['Maturation', 'further away; max size, wall thickening']]},
       {'tip': 'Figure 13.3: parallel lines on a root tip detect the zone of elongation'}],
 169: [{'h': 'Growth rate', 'c': 't', 'b': ['Increased growth per unit time', 'Arithmetic or geometric']},
       {'h': 'Arithmetic growth', 'c': 'p', 'b': ['One daughter cell divides, other differentiates', '<b>Lt = L0 + rt</b>: linear curve'], 'tip': 'e.g. root elongating at a constant rate'}],
 170: [{'h': 'Geometric growth', 'c': 't', 'b': ['Both daughter cells divide', 'Lag phase → <b>log (exponential) phase</b> → stationary phase', 'Plot = <b>sigmoid (S) curve</b>: typical of organisms in natural environment'], 'tip': '<b>W1 = W0 e<sup>rt</sup></b>; r = relative growth rate (efficiency index)'},
       {'h': 'Draw', 'c': 'p', 'b': ['Fig 13.5 constant linear growth', 'Fig 13.6 idealised sigmoid growth curve']}],
 171: [{'h': 'Comparing growth', 'c': 't', 'tb': [['Absolute growth rate', 'total growth per unit time'], ['Relative growth rate', 'growth per unit time per unit initial size']], 'tip': 'Two leaves both grow 5 cm²: same absolute rate, but smaller leaf has higher relative rate'},
       {'h': 'Conditions for growth', 'c': 'p', 'ck': ['<b>Water</b>: turgidity for cell enlargement; medium for enzymes', '<b>Oxygen</b>: metabolic energy', 'Nutrients: protoplasm and energy', 'Optimum temperature; light and gravity']}],
 172: [{'h': 'Three terms', 'c': 't', 'tb': [['Differentiation', 'cells from meristems mature for specific functions; e.g. tracheary elements lose protoplasm'], ['Dedifferentiation', 'living differentiated cells regain ability to divide; e.g. interfascicular cambium, cork cambium'], ['Redifferentiation', 'products of dedifferentiated cells mature again']]},
       {'h': 'Development', 'c': 'p', 'b': ['All changes in the life cycle, from germination to senescence'], 'tip': 'Differentiation in plants is open: same meristem → different structures'}],
 173: [{'h': 'Plasticity', 'c': 't', 'b': ['Different pathways in response to environment or life stage', '<b>Heterophylly</b>: different leaf shapes on one plant'], 'tb': [['Cotton, coriander, larkspur', 'juvenile vs mature leaves differ'], ['Buttercup', 'leaves in air vs in water differ']]},
       {'h': 'Figure 13.8: learn', 'c': 'p', 'b': ['Cell division → differentiation → maturation → senescence → death', 'Controlled by intrinsic (PGRs, genetic) and extrinsic (light, temperature, water, O₂, nutrition) factors']}],
 174: [{'h': 'Plant growth regulators', 'c': 't', 'tb': [['Promoters', 'auxins, gibberellins, cytokinins'], ['Inhibitor', 'abscisic acid (ABA)'], ['Ethylene', 'gaseous; mostly inhibitor, some promoter role']], 'tip': 'Also called plant hormones or phytohormones'},
       {'h': 'Chemical nature', 'c': 'p', 'tb': [['Auxins', 'indole compounds (IAA)'], ['Gibberellic acid', 'terpenes'], ['Cytokinins', 'adenine derivatives (kinetin)'], ['ABA', 'carotenoid derivative'], ['Ethylene', 'gas']]},
       {'h': 'Darwin (Fig 13.10)', 'c': 'o', 'b': ['Charles and Francis Darwin: canary grass coleoptiles bend to unilateral light = <b>phototropism</b>', 'Tip of coleoptile sensed the light']}],
 175: [{'h': 'Discoveries', 'c': 't', 'tb': [['F.W. Went (1928)', '<b>auxin</b> from oat (Avena) coleoptile tips'], ['E. Kurosawa', '"bakanae" (foolish seedling) disease of rice by <i>Gibberella fujikuroi</i> → <b>gibberellic acid</b>'], ['Skoog and Miller (1955)', '<b>kinetin</b> from herring sperm DNA; cytokinesis'], ['1960s', '<b>ABA</b>: abscisin II + dormin'], ['Cousins (1910)', 'ripened oranges hastened banana ripening → <b>ethylene</b>']]},
       {'h': 'Auxins', 'c': 'p', 'b': ['Greek <i>auxein</i> = to grow; first isolated from human urine', 'Natural: IAA, IBA; synthetic: NAA, 2,4-D']}],
 176: [{'h': 'Auxin uses', 'c': 't', 'ck': ['Rooting in stem cuttings', 'Flowering in pineapples', 'Prevent early fruit and leaf drop; promote abscission of older parts', '<b>Apical dominance</b>: apical bud suppresses lateral buds', 'Parthenocarpy (tomato)', '<b>2,4-D</b>: weedicide for dicot weeds; lawns'], 'tip': 'Decapitation (removing shoot tip) → lateral branches: tea plantations, hedges (Fig 13.11)'},
       {'h': 'Gibberellins', 'c': 'p', 'b': ['More than 100; GA₃ most studied', 'Increase axis length: grapes stalk, sugarcane (+20 tonnes/acre)', 'Fruits elongate and improve shape (apple)', 'Delay senescence; speed up malting (brewing)', 'Hasten maturity in juvenile conifers', '<b>Bolting</b> in beet, cabbage, rosette plants']},
       {'h': 'Cytokinins', 'c': 'o', 'b': ['Kinetin: modified adenine; zeatin from corn kernels and coconut milk', 'Made where cell division is rapid: root apices, shoot buds, young fruits']}]
 ,
 177: [{'h': 'Cytokinin effects', 'c': 't', 'ck': ['New leaves, chloroplasts, lateral shoot growth, adventitious shoots', 'Overcome apical dominance', 'Nutrient mobilisation → <b>delay leaf senescence</b>']},
       {'h': 'Ethylene', 'c': 'p', 'b': ['Gas; from tissues undergoing senescence and ripening fruits', 'Horizontal growth of seedlings, swelling of axis, apical hook', 'Senescence and abscission of leaves, flowers', '<b>Fruit ripening</b>: increases respiration = <b>respiratory climacteric</b>', 'Breaks seed and bud dormancy; potato sprouting', 'Deep-water rice: rapid internode elongation', 'Root growth and root hairs; flowering and fruit-set in <b>pineapple</b>, flowering in mango'], 'tip': 'Most used source: <b>ethephon</b>; releases ethylene slowly'},
       {'h': 'Abscisic acid', 'c': 'o', 'b': ['Growth inhibitor; inhibits seed germination', '<b>Stomatal closure</b>; tolerance to stresses → "<b>stress hormone</b>"']}],
 178: [{'h': 'ABA roles', 'c': 't', 'b': ['Seed development, maturation, <b>dormancy</b>', 'Seeds withstand desiccation', 'Generally antagonist to GAs']},
       {'h': 'Summary', 'c': 'p', 'b': ['Growth: measurable, sigmoid curve', 'Differentiation, dedifferentiation, redifferentiation', 'Five PGRs: auxin, GA, cytokinin, ethylene, ABA'], 'tip': 'PGRs act together, synergistically or antagonistically; light (photoperiod) and temperature (vernalisation) also control flowering'}],
 179: [{'h': 'Revise', 'c': 'b', 'ck': ['One use of each PGR', 'Who discovered each PGR', 'Arithmetic vs geometric growth']}],
 180: [{'h': 'Exercises: focus', 'c': 'b', 'ck': ['Which PGR for: rooting, ripening, bolting, stomatal closure, delayed senescence']}],
}
# NEET 2015 re-exam and 2017-2020 PYQs: pages where word overlap picked the wrong page
MOVE = dict(globals().get('MOVE', {}), **{'n2020-b19': 170, 'n2017-b136': 176})
