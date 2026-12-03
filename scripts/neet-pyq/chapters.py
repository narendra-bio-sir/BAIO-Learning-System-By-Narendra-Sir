"""Chapter ids for NEET PYQ tagging. Biology ids match pyq-weightage.js; Physics/Chemistry follow the
rationalised NCERT (2023-24 onward). Topics no longer in NCERT or NEET get id None (left out)."""
import re, difflib
BIO = {
 'pu1-ch1': 'The Living World', 'pu1-ch2': 'Biological Classification', 'pu1-ch3': 'Plant Kingdom',
 'pu1-ch4': 'Animal Kingdom', 'pu1-ch5': 'Morphology of Flowering Plants', 'pu1-ch6': 'Anatomy of Flowering Plants',
 'pu1-ch7': 'Structural Organisation in Animals', 'pu1-ch8': 'Cell: The Unit of Life', 'pu1-ch9': 'Biomolecules',
 'pu1-ch10': 'Cell Cycle and Cell Division', 'pu1-ch11': 'Photosynthesis in Higher Plants', 'pu1-ch12': 'Respiration in Plants',
 'pu1-ch13': 'Plant Growth and Development', 'pu1-ch14': 'Breathing and Exchange of Gases', 'pu1-ch15': 'Body Fluids and Circulation',
 'pu1-ch16': 'Excretory Products and their Elimination', 'pu1-ch17': 'Locomotion and Movement', 'pu1-ch18': 'Neural Control and Coordination',
 'pu1-ch19': 'Chemical Coordination and Integration',
 'pu2-ch1': 'Sexual Reproduction in Flowering Plants', 'pu2-ch2': 'Human Reproduction', 'pu2-ch3': 'Reproductive Health',
 'pu2-ch4': 'Principles of Inheritance and Variation', 'pu2-ch5': 'Molecular Basis of Inheritance', 'pu2-ch6': 'Evolution',
 'pu2-ch7': 'Human Health and Disease', 'pu2-ch8': 'Microbes in Human Welfare', 'pu2-ch9': 'Biotechnology: Principles and Processes',
 'pu2-ch10': 'Biotechnology and its Applications', 'pu2-ch11': 'Organisms and Populations', 'pu2-ch12': 'Ecosystem',
 'pu2-ch13': 'Biodiversity and Conservation'}
PHY = {
 'pu1-phy-ch1': 'Units and Measurements', 'pu1-phy-ch2': 'Motion in a Straight Line', 'pu1-phy-ch3': 'Motion in a Plane',
 'pu1-phy-ch4': 'Laws of Motion', 'pu1-phy-ch5': 'Work, Energy and Power', 'pu1-phy-ch6': 'System of Particles and Rotational Motion',
 'pu1-phy-ch7': 'Gravitation', 'pu1-phy-ch8': 'Mechanical Properties of Solids', 'pu1-phy-ch9': 'Mechanical Properties of Fluids',
 'pu1-phy-ch10': 'Thermal Properties of Matter', 'pu1-phy-ch11': 'Thermodynamics', 'pu1-phy-ch12': 'Kinetic Theory',
 'pu1-phy-ch13': 'Oscillations', 'pu1-phy-ch14': 'Waves',
 'pu2-phy-ch1': 'Electric Charges and Fields', 'pu2-phy-ch2': 'Electrostatic Potential and Capacitance', 'pu2-phy-ch3': 'Current Electricity',
 'pu2-phy-ch4': 'Moving Charges and Magnetism', 'pu2-phy-ch5': 'Magnetism and Matter', 'pu2-phy-ch6': 'Electromagnetic Induction',
 'pu2-phy-ch7': 'Alternating Current', 'pu2-phy-ch8': 'Electromagnetic Waves', 'pu2-phy-ch9': 'Ray Optics and Optical Instruments',
 'pu2-phy-ch10': 'Wave Optics', 'pu2-phy-ch11': 'Dual Nature of Radiation and Matter', 'pu2-phy-ch12': 'Atoms', 'pu2-phy-ch13': 'Nuclei',
 'pu2-phy-ch14': 'Semiconductor Electronics: Materials, Devices and Simple Circuits'}
CHE = {
 'pu1-che-ch1': 'Some Basic Concepts of Chemistry', 'pu1-che-ch2': 'Structure of Atom',
 'pu1-che-ch3': 'Classification of Elements and Periodicity in Properties', 'pu1-che-ch4': 'Chemical Bonding and Molecular Structure',
 'pu1-che-ch5': 'Thermodynamics', 'pu1-che-ch6': 'Equilibrium', 'pu1-che-ch7': 'Redox Reactions',
 'pu1-che-ch8': 'Organic Chemistry: Some Basic Principles and Techniques', 'pu1-che-ch9': 'Hydrocarbons',
 'pu2-che-ch1': 'Solutions', 'pu2-che-ch2': 'Electrochemistry', 'pu2-che-ch3': 'Chemical Kinetics',
 'pu2-che-ch4': 'The d- and f-Block Elements', 'pu2-che-ch5': 'Coordination Compounds', 'pu2-che-ch6': 'Haloalkanes and Haloarenes',
 'pu2-che-ch7': 'Alcohols, Phenols and Ethers', 'pu2-che-ch8': 'Aldehydes, Ketones and Carboxylic Acids', 'pu2-che-ch9': 'Amines',
 'pu2-che-ch10': 'Biomolecules',
 # p-Block elements left the rationalised NCERT text but stay in the NEET (NMC) syllabus
 'neet-che-pb': 'p-Block Elements'}
ALIAS = {
 'bio': {'Cell : The Unit of Life': 'pu1-ch8', 'Cell The Unit of Life': 'pu1-ch8', 'Biotechnology : Principles and Processes': 'pu2-ch9',
         'Digestion and Absorption': None, 'Food Production': None, 'Strategies for Enhancement in Food Production': None,
         'Transport in Plants': None, 'Mineral Nutrition': None, 'Environmental Issues': None},
 'phy': {'Mechanical Properties of Solid': 'pu1-phy-ch8', 'Mechanical Properties of Fluid': 'pu1-phy-ch9',
         'System of Particles & Rotational Motion': 'pu1-phy-ch6', 'Semiconductor Electronics': 'pu2-phy-ch14',
         'Communication Systems': None, 'Physical World': None, 'Experimental Skills': 'pu1-phy-ch1'},
 'che': {'The p-Block Elements': 'neet-che-pb', 'The p-Block Elements (Group 15 to 18)': 'neet-che-pb', 'p-Block Elements': 'neet-che-pb',
         'The p-Block Elements (Group 13 and 14)': 'neet-che-pb', 'The d-and f-Block Elements': 'pu2-che-ch4',
         'Organic Chemistry-Some Basic Principles and Techniques': 'pu1-che-ch8', 'Biomolecules': 'pu2-che-ch10',
         'The Solid State': None, 'Surface Chemistry': None, 'States of Matter': None, 'Hydrogen': None, 'The s-Block Elements': None,
         'Polymers': None, 'Chemistry in Everyday Life': None, 'Environmental Chemistry': None,
         'General Principles and Processes of Isolation of Elements': None, 'Isolation of Elements': None}}
TABLE = {'bio': BIO, 'phy': PHY, 'che': CHE}


def norm(s):
    return re.sub(r'[^a-z0-9]+', ' ', s.lower().replace('&', 'and')).strip()


def match(subj, title, cutoff=0.82):
    """Return (id or None, matched name) for a chapter heading, or ('?', '') if it is not a heading."""
    t = norm(title)
    for k, v in ALIAS[subj].items():
        if norm(k) == t: return v, k
    names = {norm(v): k for k, v in TABLE[subj].items()}
    names.update({norm(k): ('ALIAS', k) for k in ALIAS[subj]})
    m = difflib.get_close_matches(t, list(names), n=1, cutoff=cutoff)
    if not m: return '?', ''
    v = names[m[0]]
    if isinstance(v, tuple): return ALIAS[subj][v[1]], v[1]
    return v, TABLE[subj][v]
