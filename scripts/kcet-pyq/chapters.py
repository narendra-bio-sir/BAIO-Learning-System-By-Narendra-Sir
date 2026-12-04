"""Keyword chapter tagging for KCET PYQs (rationalised NCERT chapter ids, same ids as pyq.html).
classify(subject, text) -> (chapter id | 'DROP' | None, score). 'DROP' = topic no longer in the
rationalised NCERT / KCET syllabus (left out of the app). Hand fixes go in fixes.json."""
import re

K = {}
# ---------------- Physics ----------------
K['phy'] = {
 'pu1-phy-ch1': ['dimension', 'dimensional', 'significant figure', 'least count', 'vernier', 'screw gauge', 'percentage error', 'error in', 'unit of', 'si unit', 'measurement'],
 'pu1-phy-ch2': ['straight line', 'velocity-time', 'velocity time', 'displacement-time', 'uniformly accelerated', 'free fall', 'dropped from', 'relative velocity', 'retardation', 'stopping distance', 'average speed', 'average velocity'],
 'pu1-phy-ch3': ['projectile', 'circular motion', 'centripetal', 'angular velocity of', 'vector', 'resultant', 'river', 'rain', 'horizontal range', 'maximum height', 'trajectory'],
 'pu1-phy-ch4': ['friction', 'newton', 'momentum', 'impulse', 'tension', 'pulley', 'inclined plane', 'banking', 'lift', 'recoil', 'force acting', 'equilibrium of'],
 'pu1-phy-ch5': ['work done', 'kinetic energy', 'potential energy', 'power', 'collision', 'elastic collision', 'inelastic', 'spring constant', 'work-energy', 'coefficient of restitution'],
 'pu1-phy-ch6': ['moment of inertia', 'torque', 'angular momentum', 'centre of mass', 'center of mass', 'rolling', 'radius of gyration', 'rotational', 'disc', 'ring', 'rotating'],
 'pu1-phy-ch7': ['gravitation', 'gravity', 'satellite', 'escape velocity', 'orbital', 'kepler', 'planet', 'earth', 'geostationary', 'gravitational'],
 'pu1-phy-ch8': ['young', 'stress', 'strain', 'elastic', 'bulk modulus', 'rigidity', 'poisson', 'breaking'],
 'pu1-phy-ch9': ['viscosity', 'viscous', 'surface tension', 'capillary', 'bernoulli', 'terminal velocity', 'pressure', 'fluid', 'liquid drop', 'reynolds', 'stokes', 'buoyant', 'hydraulic'],
 'pu1-phy-ch10': ['thermal expansion', 'specific heat', 'latent heat', 'calorimet', 'conduction', 'convection', 'radiation', 'stefan', 'wien', 'newton\'s law of cooling', 'cooling', 'thermal conductivity', 'black body', 'celsius', 'fahrenheit', 'coefficient of linear'],
 'pu1-phy-ch11': ['thermodynamic', 'adiabatic', 'isothermal', 'isobaric', 'isochoric', 'carnot', 'heat engine', 'refrigerator', 'entropy', 'internal energy', 'first law', 'second law', 'cyclic process'],
 'pu1-phy-ch12': ['kinetic theory', 'rms speed', 'r.m.s', 'mean free path', 'degrees of freedom', 'ideal gas', 'equipartition', 'avogadro', 'gas molecules'],
 'pu1-phy-ch13': ['simple harmonic', 'shm', 's.h.m', 'oscillat', 'pendulum', 'time period', 'spring-mass', 'amplitude'],
 'pu1-phy-ch14': ['wave', 'sound', 'beats', 'doppler', 'organ pipe', 'string', 'stationary wave', 'resonance', 'harmonic', 'overtone', 'node', 'antinode', 'frequency of'],
 'pu2-phy-ch1': ['coulomb', 'electric field', 'electric flux', 'gauss', 'charge', 'dipole', 'charged', 'line charge', 'surface charge'],
 'pu2-phy-ch2': ['potential', 'capacitor', 'capacitance', 'dielectric', 'equipotential', 'parallel plate', 'electrostatic energy'],
 'pu2-phy-ch3': ['current', 'resistance', 'resistor', 'ohm', 'kirchhoff', 'wheatstone', 'potentiometer', 'meter bridge', 'emf', 'internal resistance', 'drift', 'resistivity', 'cell of', 'galvanometer', 'ammeter', 'voltmeter', 'conductivity'],
 'pu2-phy-ch4': ['magnetic field', 'biot', 'ampere', 'solenoid', 'toroid', 'lorentz', 'cyclotron', 'moving coil', 'current loop', 'magnetic force', 'circular coil'],
 'pu2-phy-ch5': ['magnetism', 'bar magnet', 'diamagnetic', 'paramagnetic', 'ferromagnetic', 'susceptibility', 'magnetic moment', 'hysteresis', 'earth\'s magnetic', 'dip', 'declination', 'magnetisation', 'magnetization', 'curie'],
 'pu2-phy-ch6': ['induction', 'induced emf', 'faraday', 'lenz', 'eddy', 'self inductance', 'mutual inductance', 'inductance', 'magnetic flux', 'motional emf'],
 'pu2-phy-ch7': ['alternating', 'a.c', 'ac circuit', 'lcr', 'reactance', 'impedance', 'resonant', 'power factor', 'transformer', 'rms value', 'r.m.s value', 'wattless', 'choke'],
 'pu2-phy-ch8': ['electromagnetic wave', 'electromagnetic spectrum', 'displacement current', 'microwave', 'infrared', 'ultraviolet', 'x-ray', 'gamma ray', 'em wave'],
 'pu2-phy-ch9': ['lens', 'mirror', 'refraction', 'refractive index', 'prism', 'total internal reflection', 'critical angle', 'microscope', 'telescope', 'focal length', 'magnification', 'dispersion', 'optical fibre', 'concave', 'convex', 'image'],
 'pu2-phy-ch10': ['interference', 'diffraction', 'young\'s double slit', 'ydse', 'fringe', 'polarisation', 'polarization', 'brewster', 'malus', 'huygens', 'coherent', 'single slit', 'wavefront', 'polaroid'],
 'pu2-phy-ch11': ['photoelectric', 'work function', 'threshold', 'de broglie', 'photon', 'stopping potential', 'photo electron', 'photoelectron', 'matter wave', 'davisson'],
 'pu2-phy-ch12': ['bohr', 'hydrogen atom', 'rutherford', 'alpha particle', 'spectral', 'balmer', 'lyman', 'paschen', 'impact parameter', 'energy level', 'orbit of electron'],
 'pu2-phy-ch13': ['nucleus', 'nuclear', 'binding energy', 'mass defect', 'radioactive', 'half life', 'half-life', 'decay', 'fission', 'fusion', 'isotope', 'nucleon'],
 'pu2-phy-ch14': ['semiconductor', 'diode', 'p-n', 'pn junction', 'transistor', 'zener', 'rectifier', 'logic gate', 'nand', 'nor', 'doping', 'n-type', 'p-type', 'depletion', 'led', 'forbidden'],
 'DROP': ['modulation', 'communication', 'antenna', 'bandwidth', 'carrier wave', 'sky wave', 'space wave', 'demodulation', 'amplitude modulated'],
}
# ---------------- Chemistry ----------------
K['che'] = {
 'pu1-che-ch1': ['mole', 'molarity', 'molality', 'empirical formula', 'molecular formula', 'stoichiometr', 'limiting reagent', 'avogadro', 'mass percent', 'atomic mass', 'significant'],
 'pu1-che-ch2': ['quantum number', 'orbital', 'aufbau', 'hund', 'pauli', 'heisenberg', 'uncertainty', 'de broglie', 'electronic configuration', 'photoelectric', 'bohr', 'nodes', 'node', 'radial', 'azimuthal', 'spectrum of hydrogen', 'wavelength'],
 'pu1-che-ch3': ['ionisation enthalpy', 'ionization enthalpy', 'electron gain', 'electronegativity', 'atomic radius', 'ionic radius', 'periodic', 'isoelectronic', 'group', 'period'],
 'pu1-che-ch4': ['hybridisation', 'hybridization', 'vsepr', 'bond order', 'molecular orbital', 'dipole moment', 'hydrogen bond', 'shape of', 'geometry', 'sigma', 'pi bond', 'lone pair', 'paramagnetic', 'bond angle', 'resonance', 'formal charge', 'ionic bond', 'covalent'],
 'pu1-che-ch5': ['enthalpy', 'entropy', 'gibbs', 'spontaneous', 'hess', 'internal energy', 'work done', 'isothermal', 'adiabatic', 'heat of', 'thermodynamic', 'bond enthalpy', 'calorimet'],
 'pu1-che-ch6': ['equilibrium', 'le chatelier', 'kp', 'kc', 'ph', 'buffer', 'solubility product', 'ksp', 'ionic product', 'hydrolysis', 'common ion', 'acid', 'base', 'conjugate', 'dissociation constant', 'ka', 'kb', 'lewis acid'],
 'pu1-che-ch7': ['oxidation number', 'oxidation state', 'redox', 'oxidising', 'oxidizing', 'reducing agent', 'disproportionation', 'balanced'],
 'pu1-che-ch8': ['iupac', 'isomer', 'inductive', 'electromeric', 'hyperconjugation', 'carbocation', 'carbanion', 'free radical', 'nucleophile', 'electrophile', 'lassaigne', 'chromatography', 'kjeldahl', 'dumas', 'estimation of', 'resonance effect'],
 'pu1-che-ch9': ['alkane', 'alkene', 'alkyne', 'benzene', 'aromatic', 'markovnikov', 'ozonolysis', 'wurtz', 'friedel', 'hydrocarbon', 'conformation', 'newman', 'kharasch', 'acetylene', 'ethylene', 'methane', 'toluene', 'huckel'],
 'pu2-che-ch1': ['raoult', 'colligative', 'osmotic', 'van\'t hoff', 'vant hoff', 'elevation in boiling', 'depression in freezing', 'azeotrop', 'henry', 'vapour pressure', 'vapor pressure', 'mole fraction', 'solution', 'ideal solution'],
 'pu2-che-ch2': ['electrochemical', 'electrode', 'emf', 'nernst', 'kohlrausch', 'conductivity', 'conductance', 'molar conductivity', 'faraday', 'electrolysis', 'galvanic', 'cell potential', 'corrosion', 'fuel cell', 'battery', 'salt bridge'],
 'pu2-che-ch3': ['rate constant', 'rate of reaction', 'order of reaction', 'first order', 'zero order', 'half life', 'half-life', 'activation energy', 'arrhenius', 'molecularity', 'rate law', 'kinetics', 'second order'],
 'pu2-che-ch4': ['transition', 'd-block', 'f-block', 'lanthan', 'actinoid', 'actinide', 'kmno4', 'k2cr2o7', 'dichromate', 'permanganate', 'interstitial', 'magnetic moment', 'chromium', 'manganese', 'zinc', 'copper'],
 'pu2-che-ch5': ['coordination', 'complex', 'ligand', 'werner', 'crystal field', 'chelate', 'denticity', 'iupac name of', '[co', '[fe', '[ni', '[cr', '[pt', '[cu', 'ambidentate', 'cfse', 'carbonyl', 'spectrochemical'],
 'pu2-che-ch6': ['haloalkane', 'haloarene', 'alkyl halide', 'sn1', 'sn2', 's n 1', 's n 2', 'chloroform', 'iodoform', 'freon', 'ddt', 'chlorobenzene', 'grignard', 'finkelstein', 'swarts', 'sandmeyer', 'wurtz-fittig', 'fittig', 'enantiomer', 'racemic', 'chiral', 'optical'],
 'pu2-che-ch7': ['alcohol', 'phenol', 'ether', 'lucas', 'reimer', 'kolbe', 'williamson', 'ethanol', 'methanol', 'picric', 'anisole', 'dehydration of'],
 'pu2-che-ch8': ['aldehyde', 'ketone', 'carboxylic', 'cannizzaro', 'aldol', 'tollen', 'fehling', 'clemmensen', 'wolff', 'kishner', 'rosenmund', 'stephen', 'hell-volhard', 'hvz', 'acetone', 'acetaldehyde', 'formaldehyde', 'benzaldehyde', 'acetic acid', 'carbonyl compound', 'etard', 'gattermann'],
 'pu2-che-ch9': ['amine', 'aniline', 'diazonium', 'hinsberg', 'gabriel', 'hoffmann', 'hofmann', 'carbylamine', 'nitro', 'coupling', 'basicity of amines', 'amide'],
 'pu2-che-ch10': ['glucose', 'fructose', 'sucrose', 'maltose', 'lactose', 'starch', 'cellulose', 'carbohydrate', 'protein', 'amino acid', 'peptide', 'enzyme', 'vitamin', 'nucleic', 'dna', 'rna', 'nucleotide', 'denaturation', 'glycosidic', 'zwitter', 'anomer'],
 'DROP': ['unit cell', 'crystal lattice', 'packing efficiency', 'bcc', 'fcc', 'schottky', 'frenkel', 'crystalline', 'amorphous', 'adsorption', 'colloid', 'tyndall', 'emulsion', 'catalysis', 'freundlich', 'metallurgy', 'ore', 'roasting', 'calcination', 'smelting', 'froth flotation', 'ellingham', 'leaching', 'zone refining', 'polymer', 'nylon', 'bakelite', 'teflon', 'polythene', 'rubber', 'buna', 'monomer', 'terylene', 'antacid', 'analgesic', 'antiseptic', 'detergent', 'drug', 'antibiotic', 'sweetener', 'interhalogen', 'xenon', 'noble gas', 'ozone', 'sulphuric acid', 'sulfuric acid', 'nitric acid', 'ammonia', 'phosphorus', 'oxoacid', 'oxo acid', 'halogen', 'group 15', 'group 16', 'group 17', 'group 18', 'hydrogen peroxide', 'heavy water', 'alkali metal', 'alkaline earth', 'plaster of paris', 'baking soda', 'washing soda', 'smog', 'pollution', 'greenhouse', 'boyle', 'charles', 'van der waals', 'gas law', 'borax', 'diborane', 'silicones', 'silicates', 'zeolite', 'chlorine', 'sulphur', 'nitrogen'],
}
# ---------------- Mathematics ----------------
K['mat'] = {
 'pu1-mat-ch1': ['set', 'subset', 'power set', 'venn', 'union', 'intersection', 'complement'],
 'pu1-mat-ch2': ['cartesian product', 'relation from', 'domain', 'range', 'real valued function'],
 'pu1-mat-ch3': ['sin', 'cos', 'tan', 'cot', 'sec', 'cosec', 'radian', 'trigonometric'],
 'pu1-mat-ch4': ['complex', 'iota', 'modulus', 'argument', 'conjugate', 'quadratic', 'roots of'],
 'pu1-mat-ch5': ['inequalit', 'inequation'],
 'pu1-mat-ch6': ['permutation', 'combination', 'arrange', 'ways', 'factorial', 'committee', 'selected', 'word'],
 'pu1-mat-ch7': ['binomial', 'expansion', 'coefficient of', 'middle term', 'general term'],
 'pu1-mat-ch8': ['a.p', 'g.p', 'arithmetic progression', 'geometric progression', 'series', 'sequence', 'sum of first', 'terms of', 'arithmetic mean', 'geometric mean', 'common ratio', 'common difference'],
 'pu1-mat-ch9': ['straight line', 'slope', 'intercept', 'perpendicular distance', 'collinear', 'line passing', 'line joining'],
 'pu1-mat-ch10': ['circle', 'parabola', 'ellipse', 'hyperbola', 'eccentricity', 'focus', 'directrix', 'latus rectum', 'conic'],
 'pu1-mat-ch11': ['coordinate axes', 'octant', 'section formula'],
 'pu1-mat-ch12': ['lim', 'limit', 'derivative of'],
 'pu1-mat-ch13': ['mean deviation', 'variance', 'standard deviation', 'median', 'statistic', 'observations'],
 'pu1-mat-ch14': ['sample space', 'event', 'mutually exclusive', 'dice', 'die', 'coin'],
 'pu2-mat-ch1': ['relation', 'reflexive', 'symmetric', 'transitive', 'equivalence', 'one-one', 'onto', 'bijective', 'injective', 'surjective', 'binary operation', 'composition', 'invertible', 'function f'],
 'pu2-mat-ch2': ['sin-1', 'cos-1', 'tan-1', 'cot-1', 'sec-1', 'cosec-1', 'sin^-1', 'tan^-1', 'inverse trigonometric', 'principal value'],
 'pu2-mat-ch3': ['matrix', 'matrices', 'transpose', 'skew', 'symmetric matrix', 'order of'],
 'pu2-mat-ch4': ['determinant', 'adjoint', 'adj', 'cofactor', 'minor', 'inverse of', 'cramer', 'area of triangle', 'consistent'],
 'pu2-mat-ch5': ['continuous', 'continuity', 'differentiable', 'dy/dx', 'dy dx', 'derivative', 'rolle', 'mean value', 'second order derivative', 'logarithmic differentiation', 'parametric'],
 'pu2-mat-ch6': ['tangent', 'normal', 'maximum', 'minimum', 'increasing', 'decreasing', 'rate of change', 'approximate', 'local max', 'local min', 'stationary'],
 'pu2-mat-ch7': ['integral', 'integrate', 'dx', 'antiderivative', '∫'],
 'pu2-mat-ch8': ['area bounded', 'area of the region', 'area enclosed', 'area under', 'bounded by'],
 'pu2-mat-ch9': ['differential equation', 'order and degree', 'degree of', 'general solution', 'integrating factor', 'homogeneous', 'variable separable'],
 'pu2-mat-ch10': ['vector', 'unit vector', 'dot product', 'cross product', 'scalar product', 'projection', 'collinear vectors', 'position vector', 'a.b', 'axb'],
 'pu2-mat-ch11': ['direction cosine', 'direction ratio', 'skew lines', 'plane', 'shortest distance', 'line x', 'angle between the lines', 'three dimensional'],
 'pu2-mat-ch12': ['linear programming', 'lpp', 'objective function', 'feasible', 'corner point', 'constraints', 'optimal'],
 'pu2-mat-ch13': ['probability', 'conditional', 'bayes', 'random variable', 'binomial distribution', 'independent events', 'probability distribution', 'mean of the', 'bag contains', 'drawn'],
 'DROP': ['mathematical induction', 'statement', 'tautology', 'contrapositive', 'negation of', 'converse of', 'mathematical reasoning', 'logical'],
}
# ---------------- Biology ----------------
K['bio'] = {
 'pu1-ch1': ['taxonomy', 'taxonomic', 'binomial nomenclature', 'herbarium', 'museum', 'botanical garden', 'taxon', 'species', 'genus', 'family', 'order'],
 'pu1-ch2': ['monera', 'protista', 'fungi', 'virus', 'viroid', 'lichen', 'bacteria', 'mycoplasma', 'archae', 'kingdom', 'diatom', 'dinoflagellate', 'euglenoid', 'slime mould', 'phycomycetes', 'ascomycetes', 'basidiomycetes', 'deuteromycetes', 'whittaker'],
 'pu1-ch3': ['algae', 'bryophyte', 'pteridophyte', 'gymnosperm', 'angiosperm', 'chlorophyceae', 'phaeophyceae', 'rhodophyceae', 'moss', 'liverwort', 'fern', 'cycas', 'pinus', 'selaginella', 'salvinia', 'marchantia', 'funaria', 'heterospor', 'alternation of generation'],
 'pu1-ch4': ['phylum', 'porifera', 'coelenterata', 'cnidaria', 'ctenophora', 'platyhelminthes', 'aschelminthes', 'annelida', 'arthropoda', 'mollusca', 'echinodermata', 'hemichordata', 'chordata', 'pisces', 'amphibia', 'reptilia', 'aves', 'mammalia', 'coelom', 'notochord', 'metamerism', 'diploblastic', 'triploblastic', 'cyclostomata'],
 'pu1-ch5': ['inflorescence', 'placentation', 'aestivation', 'phyllotaxy', 'venation', 'floral formula', 'stipule', 'tap root', 'fibrous root', 'rhizome', 'tuber', 'corm', 'tendril', 'thorn', 'drupe', 'perianth', 'epipetalous', 'hypogynous', 'perigynous', 'epigynous', 'solanaceae', 'fabaceae', 'liliaceae', 'morphology'],
 'pu1-ch6': ['meristem', 'xylem', 'phloem', 'cambium', 'tissue system', 'epidermis', 'stomata', 'vascular bundle', 'secondary growth', 'annual ring', 'periderm', 'cork', 'lenticel', 'sclerenchyma', 'collenchyma', 'parenchyma', 'endodermis', 'pericycle', 'heartwood', 'sapwood', 'dicot stem', 'monocot root'],
 'pu1-ch7': ['epithelium', 'epithelial', 'connective tissue', 'areolar', 'cartilage', 'neural tissue', 'cockroach', 'frog', 'earthworm', 'tight junction', 'gap junction', 'adhering junction', 'squamous', 'columnar', 'cuboidal'],
 'pu1-ch8': ['cell wall', 'plasma membrane', 'mitochondria', 'ribosome', 'golgi', 'lysosome', 'endoplasmic', 'centriole', 'nucleolus', 'chloroplast', 'vacuole', 'fluid mosaic', 'cilia', 'flagella', 'prokaryotic', 'eukaryotic', 'mesosome', 'cell theory', 'cytoskeleton', 'microbodies', 'plastid'],
 'pu1-ch9': ['biomolecule', 'enzyme', 'amino acid', 'lipid', 'nucleotide', 'nucleoside', 'polysaccharide', 'cellulose', 'starch', 'glycogen', 'inulin', 'competitive inhibit', 'cofactor', 'coenzyme', 'prosthetic', 'peptide bond', 'glycosidic', 'secondary metabolite', 'fatty acid', 'activation energy'],
 'pu1-ch10': ['mitosis', 'meiosis', 'cell cycle', 'prophase', 'metaphase', 'anaphase', 'telophase', 'interphase', 'cytokinesis', 'synapsis', 'chiasma', 'crossing over', 'zygotene', 'pachytene', 'diplotene', 'diakinesis', 'leptotene', 'g1', 'g2', 's phase', 'meiosis-i', 'meiosis-ii', 'chromosomes present', 'daughter cell'],
 'pu1-ch11': ['photosynthesis', 'calvin', 'c4', 'c3', 'chlorophyll', 'photosystem', 'light reaction', 'photophosphorylation', 'photorespiration', 'rubisco', 'kranz', 'hill reaction', 'pep carboxylase', 'thylakoid', 'stroma', 'photolysis'],
 'pu1-ch12': ['glycolysis', 'krebs', 'tca', 'electron transport', 'oxidative phosphorylation', 'fermentation', 'respiratory quotient', 'pyruvate', 'acetyl coa', 'anaerobic respiration', 'aerobic respiration', 'atp synthase', 'citric acid cycle'],
 'pu1-ch13': ['auxin', 'gibberellin', 'cytokinin', 'abscisic', 'ethylene', 'phytohormone', 'plant growth regulator', 'vernalisation', 'vernalization', 'photoperiod', 'dormancy', 'apical dominance', 'bolting', 'senescence', 'differentiation', 'dedifferentiation', 'growth rate', 'sigmoid', 'pineapple'],
 'pu1-ch14': ['respiratory', 'lungs', 'alveoli', 'tidal volume', 'vital capacity', 'residual volume', 'oxygen dissociation', 'haemoglobin', 'hemoglobin', 'carbonic anhydrase', 'emphysema', 'asthma', 'inspiration', 'expiration', 'pneumotaxic', 'trachea', 'bronchi', 'pleura', 'partial pressure'],
 'pu1-ch15': ['blood', 'plasma', 'erythrocyte', 'leucocyte', 'wbc', 'rbc', 'platelet', 'neutrophil', 'lymphocyte', 'coagulation', 'clotting', 'heart', 'cardiac', 'ecg', 'sa node', 'av node', 'systole', 'diastole', 'blood group', 'rh factor', 'lymph', 'artery', 'vein', 'circulation', 'hypertension', 'angina'],
 'pu1-ch16': ['excretion', 'kidney', 'nephron', 'glomerul', 'urine', 'urea', 'uric acid', 'ammonotelic', 'ureotelic', 'uricotelic', 'loop of henle', 'renin', 'adh', 'dialysis', 'micturition', 'pct', 'dct', 'collecting duct', 'gfr', 'counter current'],
 'pu1-ch17': ['muscle', 'skeleton', 'bone', 'joint', 'sarcomere', 'actin', 'myosin', 'tropomyosin', 'troponin', 'myasthenia', 'tetany', 'gout', 'arthritis', 'osteoporosis', 'vertebra', 'ribs', 'sternum', 'pelvic', 'pectoral', 'locomotion', 'synovial', 'amoeboid'],
 'pu1-ch18': ['neuron', 'nerve', 'synapse', 'neurotransmitter', 'brain', 'cerebrum', 'cerebellum', 'medulla', 'hypothalamus', 'corpus callosum', 'action potential', 'resting potential', 'reflex', 'axon', 'dendrite', 'myelin', 'node of ranvier', 'spinal cord', 'eye', 'retina', 'ear', 'cochlea'],
 'pu1-ch19': ['hormone', 'endocrine', 'pituitary', 'thyroid', 'adrenal', 'pancreas', 'insulin', 'glucagon', 'cortisol', 'thymus', 'pineal', 'melatonin', 'parathyroid', 'goitre', 'cretinism', 'diabetes', 'addison', 'cushing', 'gigantism', 'acromegaly', 'oxytocin', 'vasopressin', 'aldosterone', 'gonadotropin'],
 'pu2-ch1': ['pollen', 'pollination', 'anther', 'microsporangium', 'megasporangium', 'embryo sac', 'ovule', 'double fertilisation', 'double fertilization', 'endosperm', 'apomixis', 'polyembryony', 'parthenocarp', 'synergid', 'antipodal', 'tapetum', 'emasculation', 'cleistogam', 'chasmogam', 'geitonogamy', 'xenogamy', 'autogamy', 'scutellum', 'coleoptile', 'perisperm', 'filiform', 'false fruit'],
 'pu2-ch2': ['testis', 'testes', 'ovary', 'spermatogenesis', 'oogenesis', 'sperm', 'ovum', 'menstrual', 'ovulation', 'corpus luteum', 'graafian', 'fertilisation in human', 'implantation', 'placenta', 'parturition', 'lactation', 'colostrum', 'seminiferous', 'leydig', 'sertoli', 'epididymis', 'vas deferens', 'fallopian', 'oviduct', 'blastocyst', 'morula', 'gestation', 'foetus', 'fetus', 'infundibulum', 'fimbriae', 'isthmus', 'labia', 'acrosome', 'endometrium'],
 'pu2-ch3': ['contracepti', 'iud', 'cu-t', 'copper t', 'condom', 'vasectomy', 'tubectomy', 'mtp', 'amniocentesis', 'sexually transmitted', 'std', 'sti', 'infertility', 'ivf', 'zift', 'gift', 'icsi', 'art', 'rch', 'saheli', 'reproductive health', 'lactational amenorrhea', 'test tube'],
 'pu2-ch4': ['mendel', 'monohybrid', 'dihybrid', 'test cross', 'dominance', 'codominance', 'incomplete dominance', 'multiple allele', 'blood group', 'linkage', 'recombination', 'morgan', 'drosophila', 'sex determination', 'xo', 'zw', 'haplodiploid', 'mutation', 'pedigree', 'haemophilia', 'hemophilia', 'colour blind', 'color blind', 'sickle', 'thalassemia', 'phenylketonuria', 'down', 'turner', 'klinefelter', 'kline', 'aneuploid', 'polyploid', 'polygenic', 'pleiotropy', 'heterogamety', 'homogamety', 'allele', 'genotype', 'phenotype', 'chromosomal disorder', 'mendelian disorder', 'non-mendelian'],
 'pu2-ch5': ['dna', 'rna', 'replication', 'transcription', 'translation', 'genetic code', 'codon', 'anticodon', 'trna', 'mrna', 'rrna', 'operon', 'lac', 'nucleosome', 'histone', 'griffith', 'hershey', 'meselson', 'chargaff', 'human genome', 'hgp', 'dna fingerprinting', 'vntr', 'okazaki', 'splicing', 'capping', 'tailing', 'intron', 'exon', 'promoter', 'terminator', 'rna polymerase', 'euchromatin', 'heterochromatin', 'transforming principle'],
 'pu2-ch6': ['evolution', 'darwin', 'lamarck', 'natural selection', 'hardy', 'weinberg', 'genetic drift', 'founder', 'adaptive radiation', 'homologous', 'analogous', 'convergent', 'divergent', 'industrial melanism', 'miller', 'oparin', 'big bang', 'fossil', 'homo', 'australopithecus', 'neanderthal', 'ramapithecus', 'dryopithecus', 'saltation', 'de vries', 'origin of life', 'lobefin', 'coelacanth', 'marsupial'],
 'pu2-ch7': ['disease', 'pathogen', 'malaria', 'plasmodium', 'typhoid', 'pneumonia', 'common cold', 'amoebiasis', 'ascariasis', 'filariasis', 'elephantiasis', 'ringworm', 'immunity', 'antibody', 'antigen', 'vaccine', 'vaccination', 'allergy', 'autoimmune', 'aids', 'hiv', 'cancer', 'tumour', 'tumor', 'carcinogen', 'drug', 'alcohol', 'opioid', 'cannabinoid', 'cocaine', 'morphine', 'heroin', 'smack', 'addiction', 'interferon', 'lymphoid', 'thymus', 'bone marrow', 'igA', 'ige', 'igg', 'innate'],
 'pu2-ch8': ['microbe', 'lactobacillus', 'curd', 'cheese', 'yeast', 'saccharomyces', 'fermented', 'antibiotic', 'penicillin', 'citric acid', 'aspergillus', 'acetobacter', 'clostridium', 'lipase', 'pectinase', 'streptokinase', 'cyclosporin', 'statin', 'trichoderma', 'monascus', 'sewage', 'bod', 'floc', 'activated sludge', 'biogas', 'methanogen', 'methanobacterium', 'biocontrol', 'bacillus thuringiensis', 'baculovirus', 'nucleopolyhedrovirus', 'biofertiliser', 'biofertilizer', 'mycorrhiza', 'rhizobium', 'cyanobacteria', 'anabaena', 'nostoc', 'glomus', 'gobar'],
 'pu2-ch9': ['recombinant', 'restriction enzyme', 'restriction endonuclease', 'ecori', 'plasmid', 'vector', 'pbr322', 'cloning', 'ligase', 'gel electrophoresis', 'pcr', 'polymerase chain', 'taq', 'bioreactor', 'downstream processing', 'competent', 'microinjection', 'biolistic', 'gene gun', 'selectable marker', 'insertional inactivation', 'ori', 'elution', 'ethidium bromide', 'palindrom', 'sticky end', 'agrobacterium', 'ti plasmid', 'transformation', 'rop', 'beta-galactosidase', 'blue-white'],
 'pu2-ch10': ['bt cotton', 'cry', 'rnai', 'rna interference', 'meloidogyne', 'nematode', 'gene therapy', 'ada', 'adenosine deaminase', 'insulin production', 'humulin', 'transgenic', 'rosie', 'alpha-1-antitrypsin', 'biopiracy', 'basmati', 'gm crop', 'genetically modified', 'geac', 'elisa', 'molecular diagnosis', 'golden rice', 'biopatent'],
 'pu2-ch11': ['population', 'natality', 'mortality', 'age pyramid', 'logistic', 'exponential growth', 'carrying capacity', 'predation', 'competition', 'parasitism', 'commensalism', 'mutualism', 'amensalism', 'gause', 'competitive exclusion', 'brood parasitism', 'verhulst', 'r-selected', 'resource partitioning', 'organism and', 'habitat', 'niche', 'conformer', 'regulator', 'migrate', 'suspend', 'hibernation', 'aestivation', 'biome', 'allen'],
 'pu2-ch12': ['ecosystem', 'food chain', 'food web', 'trophic', 'productivity', 'gpp', 'npp', 'decomposition', 'detritus', 'humification', 'mineralisation', 'mineralization', 'ecological pyramid', 'pyramid of', 'standing crop', 'energy flow', '10 percent', 'succession', 'pioneer', 'nutrient cycling', 'carbon cycle', 'phosphorus cycle', 'stratification'],
 'pu2-ch13': ['biodiversity', 'species richness', 'hotspot', 'endemic', 'extinct', 'red list', 'iucn', 'in situ', 'ex situ', 'sacred grove', 'national park', 'sanctuary', 'biosphere reserve', 'cryopreservation', 'evil quartet', 'alien species', 'co-extinction', 'rivet', 'species-area', 'humboldt', 'tilman', 'amazon', 'genetic diversity', 'ecological diversity', 'over-exploitation', 'habitat loss', 'nile perch', 'clarias', 'parthenium', 'lantana', 'eichhornia'],
 'DROP': ['reproduction in organism', 'vegetative propagule', 'gemmule', 'zoospore', 'conidia', 'bulbil', 'offset', 'clone', 'juvenile phase', 'oestrus', 'estrus', 'seasonal breeder', 'plant breeding', 'inbreeding', 'outbreeding', 'mob', 'mutation breeding', 'single cell protein', 'scp', 'tissue culture', 'micropropagation', 'somatic hybrid', 'apiculture', 'animal husbandry', 'poultry', 'fishery', 'green revolution', 'biofortification', 'pollution', 'ozone', 'greenhouse', 'global warming', 'deforestation', 'chipko', 'jhum', 'eutrophication', 'biomagnification', 'smog', 'digestion', 'digestive', 'stomach', 'intestine', 'bile', 'pepsin', 'trypsin', 'saliva', 'villi', 'jaundice', 'kwashiorkor', 'marasmus', 'transpiration', 'guttation', 'root pressure', 'imbibition', 'plasmolysis', 'water potential', 'mineral nutrition', 'nitrogenase', 'hydroponics', 'essential element', 'deficiency symptom', 'leghaemoglobin', 'mass flow', 'ascent of sap'],
}


def norm(t):
    t = t.lower().replace('’', "'")
    return re.sub(r'\s+', ' ', t)


def classify(subj, text):
    t = norm(text)
    best, bs = None, 0
    scores = {}
    for ch, kws in K[subj].items():
        s = 0
        for kw in kws:
            kw = kw.lower()
            if len(kw) <= 3:
                s += len(re.findall(r'(?<![a-z])' + re.escape(kw) + r'(?![a-z])', t)) * 1.0
            else:
                s += t.count(kw) * (1.0 + 0.15 * len(kw.split()))
        scores[ch] = s
    for ch, s in scores.items():
        if s > bs: best, bs = ch, s
    return best, bs, scores
