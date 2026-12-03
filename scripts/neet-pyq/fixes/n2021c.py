import os; exec(open(os.path.join(os.path.dirname(__file__), '_common.py')).read())
F = {}
def Q(n, q, o, **k): F[n] = dict(q=q, o=o, figs=k.pop('figs', []), **k)
def OF(n, boxes):
    names = ['q%03d-%s.png' % (n, c) for c in 'abcd']
    return ['[FIG:%s]' % x for x in names], dict(zip(names, boxes))
def chem(s):
    """C2H5OH -> subscripts on digits that follow a letter or ')' """
    return _re.sub(r'(?<=[A-Za-z\)\]])(\d+)', r'<sub>\1</sub>', s)
def rx(a, c, b): return '%s —%s→ %s' % (a, c, b)
Q(1, 'An organic compound contains 78% (by wt.) carbon and remaining percentage of hydrogen. The right option for the empirical formula of this compound is: [Atomic wt. of C is 12, H is 1]',
  [chem(x) for x in ['CH2', 'CH3', 'CH4', 'CH']])
Q(2, 'A particular station of All India Radio, New Delhi, broadcasts on a frequency of 1,368 kHz (kilohertz). The wavelength of the electromagnetic radiation emitted by the transmitter is: [speed of light, c = 3.0 × 10' + P(8) + ' ms' + P('–1') + ']',
  ['219.2 m', '2192 m', '21.92 cm', '219.3 m'])
Q(3, 'BF' + S(3) + ' is planar and electron deficient compound. Hybridization and number of electrons around the central atom, respectively are:',
  ['sp' + P(3) + ' and 6', 'sp' + P(2) + ' and 6', 'sp' + P(2) + ' and 8', 'sp' + P(3) + ' and 4'])
Q(4, 'Match List-I with List-II.' + ML([(chem('PCl5'), 'Square pyramidal'), (chem('SF6'), 'Trigonal planar'), (chem('BrF5'), 'Octahedral'), (chem('BF3'), 'Trigonal bipyramidal')]) + CH,
  MO('ii iii iv i', 'iii i iv ii', 'iv iii ii i', 'iv iii i ii'))
o, fq = OF(5, [(0.092, 0.122, 0.66, 0.338), (0.092, 0.343, 0.66, 0.562), (0.092, 0.567, 0.66, 0.785), (0.092, 0.79, 0.66, 1)])
Q(5, "Choose the correct option for graphical representation of Boyle's law, which shows a graph of pressure vs. volume of a gas at different temperatures.", o, figq=fq)
Cp, Cv = 'C' + S('P'), 'C' + S('V')
Q(6, 'Which one among the following is the correct option for right relationship between C' + S('P') + ' and C' + S('V') + ' for one mole of ideal gas?',
  [Cp + ' – ' + Cv + ' = R', Cp + ' = R' + Cv, Cv + ' = R' + Cp, Cp + ' + ' + Cv + ' = R'])
Q(7, 'The pK' + S('b') + ' of dimethylamine and pK' + S('a') + ' of acetic acid are 3.27 and 4.77 respectively at T(K). The correct option for the pH of dimethylammonium acetate solution is:',
  ['5.50', '7.75', '6.25', '8.50'])
Q(8, 'Which of the following reactions is the metal displacement reaction? Choose the right option.',
  [rx(chem('Cr2O3') + ' + 2Al', 'Δ', chem('Al2O3') + ' + 2Cr'), 'Fe + 2HCl → ' + chem('FeCl2') + ' + H' + S(2) + '↑', '2Pb(NO' + S(3) + ')' + S(2) + ' → 2PbO + 4NO' + S(2) + ' + O' + S(2) + '↑',
   rx('2KClO' + S(3), 'Δ', '2KCl + 3O' + S(2))])
Q(9, 'Tritium, a radioactive isotope of hydrogen, emits which of the following particles.', ['Alpha (α)', 'Gamma (γ)', 'Neutron (n)', 'Beta (β' + P('–') + ')'])
Q(10, 'The structures of beryllium chloride in solid state and vapour phase, are:', ['Linear in both', 'Dimer and Linear, respectively', 'Chain in both', 'Chain and dimer, respectively'])
Q(11, 'Among the following alkaline earth metal halides, one which is covalent and soluble in organic solvents is:', ['Strontium chloride', 'Magnesium chloride', 'Beryllium chloride', 'Calcium chloride'])
Q(12, 'The compound which shows metamerism is:', [chem(x) for x in ['C3H8O', 'C3H6O', 'C4H10O', 'C5H12']])
o, fq = OF(13, [(0.115, 0.11, 0.42, 0.53), (0.585, 0.11, 0.89, 0.53), (0.115, 0.57, 0.42, 1), (0.585, 0.57, 0.89, 1)])
Q(13, 'The correct structure of 2,6-Dimethyl-dec-4-ene is:', o, figq=fq)
Q(14, 'Dihedral angle of least stable conformer of ethane is:', ['180°', '60°', '0°', '120°'])
ip = '(CH' + S(3) + ')' + S(2)
Q(15, 'The major product of the following chemical reaction is:<br>' + rx(ip + 'CH–CH=CH' + S(2) + ' + HBr', '(C' + S(6) + 'H' + S(5) + 'CO)' + S(2) + 'O' + S(2), '?'),
  [ip + 'CH–CH' + S(2) + '–CH' + S(2) + '–O–COC' + S(6) + 'H' + S(5), ip + 'CH–CH(Br)–CH' + S(3), ip + 'CBr–CH' + S(2) + '–CH' + S(3), ip + 'CH–CH' + S(2) + '–CH' + S(2) + '–Br'])
Q(16, 'Right option for the number of tetrahedral and octahedral voids in hexagonal primitive unit cell are', ['6, 12', '2, 1', '12, 6', '8, 4'])
Q(17, 'The correct option for the number of body centred unit cells in all 14 types of Bravais lattice unit cells is:', ['5', '2', '3', '7'])
Pn = lambda n: 'P' + S(n)
Q(18, 'The following solutions were prepared by dissolving 10 g of glucose (' + chem('C6H12O6') + ') in 250 ml of water (P' + S(1) + '), 10 g of urea (' + chem('CH4N2O') + ') in 250 ml of water (P' + S(2) + ') and 10 g of sucrose (' + chem('C12H22O11') + ') in 250 ml of water (P' + S(3) + '). The right option for the decreasing order of osmotic pressure of these solutions is:',
  [' &gt; '.join(Pn(i) for i in t) for t in ['123', '231', '312', '213']])
Q(19, 'The molar conductance of NaCl, HCl and ' + chem('CH3COONa') + ' at infinite dilution are 126.45, 426.16 and 91.0 S cm' + P(2) + ' mol' + P('–1') + ' respectively. The molar conductance of ' + chem('CH3COOH') + ' at infinite dilution is. Choose the right option for your answer.',
  [x + ' S cm' + P(2) + ' mol' + P('–1') for x in ['390.71', '698.28', '540.48', '201.28']])
pg = 'pages/n2021/p15.png'
Q(20, 'For a reaction A → B, enthalpy of reaction is –4.2 kJ mol' + P('–1') + ' and enthalpy of activation is 9.6 kJ mol' + P('–1') + '. The correct potential energy profile for the reaction is shown in option.',
  ['[FIG:q020-%s.png]' % c for c in 'abcd'], figpage={'q020-a.png': (pg, 208, 213, 478, 437), 'q020-b.png': (pg, 518, 213, 785, 453), 'q020-c.png': (pg, 205, 453, 478, 692), 'q020-d.png': (pg, 518, 456, 785, 690)})
Q(21, 'The right option for the statement “Tyndall effect is exhibited by”, is:', ['Glucose solution', 'Starch solution', 'Urea solution', 'NaCl solution'])
Q(22, 'Which one of the following methods can be used to obtain highly pure metal which is liquid at room temperature?', ['Chromatography', 'Distillation', 'Zone refining', 'Electrolysis'])
Q(23, 'The maximum temperature that can be achieved in blast furnace is:', ['Upto 2200 K', 'Upto 1900 K', 'Upto 5000 K', 'Upto 1200 K'])
Q(24, 'Noble gases are named because of their inertness towards reactivity. Identify an incorrect statement about them.', ['Noble gases have very high melting and boiling points', 'Noble gases have weak dispersion forces',
  'Noble gases have large positive values of electron gain enthalpy', 'Noble gases are sparingly soluble in water'])
Q(25, 'Statement I: Acid strength increases in the order given as HF &lt;&lt; HCl &lt;&lt; HBr &lt;&lt; HI.<br>Statement II: As the size of the elements F, Cl, Br, I increases down the group, the bond strength of HF, HCl, HBr and HI decreases and so the acid strength increases.<br>In the light of the above statements, choose the correct answer from the options given below.',
  ['Both statement I and statement II are false', 'Statement I is correct but statement II is false', 'Statement I is incorrect but Statement II is true', 'Both statement I and statement II are true'])
Q(26, 'Zr (Z = 40) and Hf (Z = 72) have similar atomic and ionic radii because of:', ['Diagonal relationship', 'Lanthanoid contraction', 'Having similar chemical properties', 'Belonging to same group'])
Q(27, 'The incorrect statement among the following is:', ['Most of the trivalent Lanthanoid ions are colorless in the solid state', 'Lanthanoids are good conductors of heat and electricity',
  'Actinoids are highly reactive metals, especially when finely divided', 'Actinoid contraction is greater for element to element than Lanthanoid contraction'])
Q(28, 'Ethylene diaminetetraacetate (EDTA) ion is:', ['Unidentate ligand', 'Bidentate ligand with two “N” donor atoms', 'Tridentate ligand with three “N” donor atoms', 'Hexadentate ligand with four “O” and two “N” donor atoms'])
m = 'CH' + S(3) + ' – '
Q(29, "The correct sequence of bond enthalpy of 'C–X' bond is:", [m + 'F &gt; ' + m + 'Cl &gt; ' + m + 'Br &gt; ' + m + 'I', m + 'F &lt; ' + m + 'Cl &gt; ' + m + 'Br &gt; ' + m + 'I',
  m + 'Cl &gt; ' + m + 'F &gt; ' + m + 'Br &gt; ' + m + 'I', m + 'F &lt; ' + m + 'Cl &lt; ' + m + 'Br &lt; ' + m + 'I'])
Q(30, 'The major product formed in dehydrohalogenation reaction of 2-Bromo pentane is Pent-2-ene. This product formation is based on?', ['Hund’s rule', 'Hofmann rule', 'Huckel’s rule', 'Saytzeff’s rule'])
Q(31, 'What is the IUPAC name of the organic compound formed in the following chemical reaction?<br>' + rx('Acetone', '[(i) ' + chem('C2H5MgBr') + ', dry ether; (ii) H' + S(2) + 'O, H' + P('+') + ']', 'Product'),
  ['Pentan-2-ol', 'Pentan-3-ol', '2-methyl butan-2-ol', '2-methyl propan-2-ol'])
Q(32, "Identify the compound that will react with Hinsberg's reagent to give a solid which dissolves in alkali.",
  [chem('CH3–CH2–NH–CH3'), chem('CH3–CH2–NH2'), '(' + chem('CH3CH2') + ')' + S(2) + 'N–CH' + S(3), chem('CH3–CH2–NO2')])
Q(33, 'The RBC deficiency is deficiency disease of:', ['Vitamin B' + S(6), 'Vitamin B' + S(1), 'Vitamin B' + S(2), 'Vitamin B' + S(12)])
Q(34, 'Which one of the following polymers is prepared by addition polymerisation?', ['Nylon-66', 'Novolac', 'Dacron', 'Teflon'])
Q(35, 'Given below are two statements:<br>Statement I: Aspirin and Paracetamol belong to the class of narcotic analgesics.<br>Statement II: Morphine and Heroin are non-narcotic analgesics.<br>In the light of the above statements, choose the correct answer from the options given below.',
  ['Both statement I and statement II are false', 'Statement I is correct but statement II is false', 'Statement I is incorrect but Statement II is true', 'Both statement I and statement II are true'])
Q(36, 'From the following pairs of ions which one is not an iso-electronic pair?', ['Na' + P('+') + ', Mg' + P('2+'), 'Mn' + P('2+') + ', Fe' + P('3+'), 'Fe' + P('2+') + ', Mn' + P('2+'), 'O' + P('2–') + ', F' + P('–')])
Q(37, 'Which of the following molecules is non-polar in nature?', [chem(x) for x in ['CH2O', 'SbCl5', 'NO2', 'POCl3']])
Q(38, 'Choose the correct option for the total pressure (in atm.) in a mixture of 4 g O' + S(2) + ' and 2 g H' + S(2) + ' confined in a total volume of one litre at 0°C is: [Given r = 0.082 L atm mol' + P('–1') + 'K' + P('–1') + ', T = 273 K]',
  ['2.602', '25.18', '26.02', '2.518'])
dS = 'ΔS' + S('total')
Q(39, 'For irreversible expansion of an ideal gas under isothermal condition, the correct option is:', ['ΔU ≠ 0, ' + dS + ' ≠ 0', 'ΔU = 0, ' + dS + ' ≠ 0', 'ΔU ≠ 0, ' + dS + ' = 0', 'ΔU = 0, ' + dS + ' = 0'])
Q(40, 'Match List-I with List-II.' + ML([('2SO' + S(2) + '(g) + O' + S(2) + '(g) → 2SO' + S(3) + '(g)', 'Acid rain'), (rx('HOCl(g)', 'hν', 'ȮH + Ċl'), 'Smog'),
      (chem('CaCO3') + ' + ' + chem('H2SO4') + ' → ' + chem('CaSO4') + ' + ' + chem('H2O') + ' + ' + chem('CO2'), 'Ozone depletion'), (rx('NO' + S(2) + '(g)', 'hν', 'NO(g) + O(g)'), 'Tropospheric pollution')]) + CH,
  MO('ii iii iv i', 'iv iii i ii', 'iii ii iv i', 'i ii iii iv'))
Q(41, 'The correct option for the value of vapour pressure of a solution at 45°C with benzene to octane in molar ratio 3 : 2 is: [At 45°C vapour pressure of benzene is 280 mm Hg and that of octane is 420 mm Hg. Assume Ideal gas]',
  ['168 mm of Hg', '336 mm of Hg', '350 mm of Hg', '160 mm of Hg'])
Lam = 'Λ°'
Q(42, 'The molar conductivity of 0.007 M acetic acid is 20 S cm' + P(2) + ' mol' + P('–1') + '. What is the dissociation constant of acetic acid? Choose the correct option.<br>[' + Lam + S('H<sup>+</sup>') + ' = 350 S cm' + P(2) + 'mol' + P('–1') + '; ' + Lam + S('CH<sub>3</sub>COO<sup>–</sup>') + ' = 50 S cm' + P(2) + 'mol' + P('–1') + ']',
  [a + ' × 10' + P(b) + ' mol L' + P('–1') for a, b in [('2.50', '–4'), ('1.75', '–5'), ('2.50', '–5'), ('1.75', '–4')]])
Q(43, 'The slope of Arrhenius Plot (ln K v/s 1/T) of first order reaction is –5 × 10' + P(3) + ' K. The value of E' + S('a') + ' of the reaction is. Choose the correct option for your answer. [Given R = 8.314 JK' + P('–1') + ' mol' + P('–1') + ']',
  ['83.0 kJ mol' + P('–1'), '166 kJ mol' + P('–1'), '–83 kJ mol' + P('–1'), '41.5 kJ mol' + P('–1')])
Q(44, 'In which one of the following arrangements the given sequence is not strictly according to the properties indicated against it?',
  [' &lt; '.join(chem(x) for x in a) + ' : ' + b for a, b in [(['H2O', 'H2S', 'H2Se', 'H2Te'], 'Increasing pK' + S('a') + ' values'), (['NH3', 'PH3', 'AsH3', 'SbH3'], 'Increasing acidic character'),
   (['CO2', 'SiO2', 'SnO2', 'PbO2'], 'Increasing oxidizing power'), (['HF', 'HCl', 'HBr', 'HI'], 'Increasing acidic strength')]])
Q(45, 'Match List-I with List-II.' + ML([('[Fe(CN)' + S(6) + ']' + P('3–'), '5.92 BM'), ('[Fe(H' + S(2) + 'O)' + S(6) + ']' + P('3+'), '0 BM'), ('[Fe(CN)' + S(6) + ']' + P('4–'), '4.90 BM'), ('[Fe(H' + S(2) + 'O)' + S(6) + ']' + P('2+'), '1.73 BM')]) + CH,
  MO('ii iv iii i', 'i iii iv ii', 'iv i ii iii', 'iv ii i iii'))
o, fq = OF(46, [(0.112, 0.278, 0.62, 0.446), (0.112, 0.45, 0.62, 0.62), (0.112, 0.635, 0.62, 0.81), (0.112, 0.82, 0.62, 1)])
fq['q046-rx.png'] = (0.06, 0.085, 0.8, 0.255)
Q(46, 'The product formed in the following chemical reaction is: [FIG:q046-rx.png]', o, figq=fq)
Ph = 'C' + S(6) + 'H' + S(5)
Q(47, "The intermediate compound 'X' in the following chemical reaction is:<br>" + rx(rx(Ph + 'CH' + S(3) + ' + CrO' + S(2) + 'Cl' + S(2), 'CS' + S(2), 'X'), 'H' + S(3) + 'O' + P('+'), Ph + 'CHO'),
  [Ph + 'CH(OCOCH' + S(3) + ')' + S(2), Ph + 'CHCl' + S(2), Ph + 'CH' + S(2) + 'Cl', Ph + 'CH(OCrOHCl' + S(2) + ')' + S(2)])
Q(48, rx('CH' + S(3) + 'CH' + S(2) + 'COO' + P('–') + 'Na' + P('+'), 'NaOH, + ?, Heat', 'CH' + S(3) + 'CH' + S(3) + ' + Na' + S(2) + 'CO' + S(3)) + '.<br>Consider the above reaction and identify the missing reagent/chemical.',
  ['Red Phosphorus', 'CaO', 'DIBAL-H', 'B' + S(2) + 'H' + S(6)])
Q(49, 'Match List-I with List-II.' + ML([(rx('C' + S(6) + 'H' + S(6) + ' (benzene)', 'CO, HCl, Anhyd. AlCl' + S(3) + '/CuCl', ''), 'Hell-Volhard-Zelinsky reaction'), ('R–CO–CH' + S(3) + ' + NaOX →', 'Gattermann-Koch reaction'),
      (rx('R–CH' + S(2) + '–OH + R′COOH', 'Conc. H' + S(2) + 'SO' + S(4), ''), 'Haloform reaction'), (rx('R–CH' + S(2) + 'COOH', '(i) X' + S(2) + '/Red P, (ii) H' + S(2) + 'O', ''), 'Esterification')]) + CH,
  MO('iii ii i iv', 'i iv iii ii', 'ii iii iv i', 'iv i ii iii'))
Q(50, "The reagent 'R' in the given sequence of chemical reaction is:<br>" + rx(rx('2,4,6-Tribromoaniline', 'NaNO' + S(2) + ', HCl, 0–5°C', '2,4,6-Tribromobenzenediazonium chloride'), 'R', '1,3,5-Tribromobenzene'),
  [chem('CH3CH2OH'), 'HI', 'CuCN/KCN', 'H' + S(2) + 'O'])
