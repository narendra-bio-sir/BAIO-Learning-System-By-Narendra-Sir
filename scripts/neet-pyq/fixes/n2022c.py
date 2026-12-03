import os; exec(open(os.path.join(os.path.dirname(__file__), '_common.py')).read())
F = {}
def Q(n, q, o, **k): F[n] = dict(q=q, o=o, figs=k.pop('figs', []), **k)
def OF(n, boxes):
    names = ['q%03d-%s.png' % (n, c) for c in 'abcd']
    return ['[FIG:%s]' % x for x in names], dict(zip(names, boxes))
def chem(s): return _re.sub(r'(?<=[A-Za-z\)\]])(\d+)', r'<sub>\1</sub>', s)
def rx(a, c, b): return '%s —%s→ %s' % (a, c, b)
Q(1, 'What mass of 95% pure CaCO' + S(3) + ' will be required to neutralise 50 mL of 0.5 M HCl solution according to the following reaction?<br>CaCO' + S('3(s)') + ' + 2HCl' + S('(aq)') + ' → CaCl' + S('2(aq)') + ' + CO' + S('2(g)') + ' + 2H' + S(2) + 'O' + S('(l)') + '<br>[Calculate upto second place of decimal point]',
  ['9.50 g', '1.25 g', '1.32 g', '3.66 g'])
Q(2, 'Identify the incorrect statements from the following.', ['The shapes of d' + S('xy') + ', d' + S('yz') + ', and d' + S('zx') + ' orbitals are similar to each other; and d' + S('x<sup>2</sup>–y<sup>2</sup>') + ' and d' + S('z<sup>2</sup>') + ' are similar to each other.',
  'All the five 5d orbitals are different in size when compared to the respective 4d orbitals.', 'All the five 4d orbitals have shapes similar to the respective 3d orbitals.', 'In an atom, all the five 3d orbitals are equal in energy in free state.'])
Q(3, 'The IUPAC name of an element with atomic number 119 is.', ['ununcotium', 'ununennium', 'unnilennium', 'unununnium'])
Q(4, "Amongst the following which one will have maximum 'lone pair-lone pair' electron repulsions?", [chem(x) for x in ['XeF2', 'ClF3', 'IF5', 'SF4']])
O2 = lambda ch: 'O' + S(2) + P(ch)
Q(5, 'Which amongst the following is incorrect statement', ['O' + S(2) + P('+') + ' ion is diamagnetic.', 'The bond orders of ' + O2('+') + ', O' + S(2) + ', ' + O2('–') + ' and ' + O2('2–') + ' are 2.5, 2, 1.5 and 1, respectively',
  'C' + S(2) + ' molecule has four electrons in its two degenerate π molecular orbitals.', 'H' + S(2) + P('+') + ' ion has one electron.'])
o, fq = OF(6, [(0.09, 0.145, 0.43, 0.555), (0.53, 0.13, 0.89, 0.555), (0.09, 0.565, 0.43, 1), (0.53, 0.565, 0.89, 1)])
Q(6, 'Which of the following p-V curve represents maximum work done?', o, figq=fq)
Q(7, 'The pH of the solution containing 50 mL each of 0.10 M sodium acetate and 0.01 M acetic acid is [Given pK' + S('a') + ' of ' + chem('CH3COOH') + ' = 4.57]', ['2.57', '5.57', '3.57', '4.57'])
Q(8, 'Identify the incorrect statement from the following', ['Lithium is the strongest reducing agent among the alkali metals.', 'Alkali metals react with water to form their hydroxides.',
  'The oxidation number of K in KO' + S(2) + ' is +4.', 'Ionisation enthalpy of alkali metals decreases from top to bottom in the group.'])
Q(9, 'At 298 K, the standard electrode potentials of Cu' + P('2+') + '/Cu, Zn' + P('2+') + '/Zn, Fe' + P('2+') + '/Fe and Ag' + P('+') + '/Ag are 0.34 V, – 0.76 V, – 0.44 V and 0.80 V, respectively.<br>On the basis of standard electrode potential, predict which of the following reaction can not occur?',
  ['2CuSO' + S(4) + '(aq) + 2Ag(s) → 2Cu(s) + Ag' + S(2) + 'SO' + S(4) + '(aq)', 'CuSO' + S(4) + '(aq) + Zn(s) → ZnSO' + S(4) + '(aq) + Cu(s)', 'CuSO' + S(4) + '(aq) + Fe(s) → FeSO' + S(4) + '(aq) + Cu(s)', 'FeSO' + S(4) + '(aq) + Zn(s) → ZnSO' + S(4) + '(aq) + Fe(s)'])
Ph = 'C' + S(6) + 'H' + S(5)
LO = lambda *t: ['(a)-(%s), (b)-(%s), (c)-(%s), (d)-(%s)' % tuple(x.split()) for x in t]
Q(10, 'Match List-I with List-II' + ML([(chem('MgH2'), 'Electron precise'), (chem('GeH4'), 'Electron deficient'), (chem('B2H6'), 'Electron rich'), ('HF', 'Ionic')], 'List-I (Hydrides)', 'List-II (Nature)', lab='abcd') + 'Choose the correct answer from the options given below:',
  LO('ii iii iv i', 'iv i ii iii', 'iii i ii iv', 'i ii iv iii'))
Q(11, 'Match List I with List II.' + ML([('Li', 'absorbent for carbon dioxide'), ('Na', 'electrochemical cells'), ('KOH', 'coolant in fast breeder reactors'), ('Cs', 'photoelectric cell')], lab='abcd') + 'Choose the correct answer from the options given below:',
  LO('ii iii i iv', 'iv i iii ii', 'iii iv ii i', 'i iii iv ii'))
Q(12, 'Choose the correct statement:', ['Both diamond and graphite are used as dry lubricants.', 'Diamond and graphite have two dimensional network', 'Diamond is covalent and graphite is ionic',
  'Diamond is sp' + P(3) + ' hybridised and graphite is sp' + P(2) + ' hybridized.'])
Q(13, 'Which of the following statement is not correct about diborane?', ['Both the Boron atoms are sp' + P(2) + ' hybridised.', 'There are two 3-centre-2-electron bonds.',
  'The four terminal B-H bonds are two centre two electron bonds', 'The four terminal Hydrogen atoms and the two Boron atoms lie in one plane.'])
Q(14, "The Kjeldahl's method for the estimation of nitrogen can be used to estimate the amount of nitrogen in which one of the following compounds?",
  ['Azobenzene (' + Ph + '–N=N–' + Ph + ')', 'Nitrobenzene (' + Ph + 'NO' + S(2) + ')', 'Pyridine (C' + S(5) + 'H' + S(5) + 'N)', 'Aniline (' + Ph + 'NH' + S(2) + ')'])
o, fq = OF(15, [(0.1, 0.2, 0.32, 0.6), (0.54, 0.2, 0.72, 0.6), (0.1, 0.6, 0.32, 1), (0.54, 0.6, 0.72, 1)])
Q(15, 'Which compound amongst the following is not an aromatic compound?', o, figq=fq)
Q(16, 'Which of the following is suitable to synthesize chlorobenzene?', [Ph + 'NH' + S(2) + ', HCl, Heating', 'Benzene, Cl' + S(2) + ', anhydrous FeCl' + S(3), 'Phenol, NaNO' + S(2) + ', HCl, CuCl', 'C' + S(6) + 'H' + S(6) + ', HCl'])
Q(17, 'Given below are two statements: one is labelled as Assertion (A) and the other is labelled as Reason (R).<br>Assertion (A): In a particular point defect, an ionic solid is electrically neutral, even if few of its cations are missing from its unit cells.<br>Reason (R): In an ionic solid, Frenkel defect arises due to dislocation of cation from its lattice site to interstitial site, maintaining overall electrical neutrality.<br>In the light of the above statements, choose the most appropriate answer from the options given below:',
  ['(A) is not correct but (R) is correct', 'Both (A) and (R) are correct and (R) is the correct explanation of (A)', 'Both (A) and (R) are correct but (R) is not the correct explanation of (A)', '(A) is correct but (R) is not correct'])
Q(18, 'In one molal solution that contains 0.5 mole of a solute, there is', ['1000 g of solvent', '500 mL of solvent', '500 g of solvent', '100 mL of solvent'])
pi_, xi_ = 'p' + S('i'), 'x' + S('i')
Q(19, "Which one is not correct mathematical equation for Dalton's Law of partial pressure? Here p = total pressure of gaseous mixture",
  [pi_ + ' = ' + xi_ + 'p' + S('i') + P('o') + ', where ' + xi_ + ' = mole fraction of i' + P('th') + ' gas in gaseous mixture, p' + S('i') + P('o') + ' = pressure of i' + P('th') + ' gas in pure state',
   'p = p' + S(1) + ' + p' + S(2) + ' + p' + S(3), 'p = n' + S(1) + '(RT/V) + n' + S(2) + '(RT/V) + n' + S(3) + '(RT/V)',
   pi_ + ' = ' + xi_ + 'p, where ' + pi_ + ' = partial pressure of i' + P('th') + ' gas, ' + xi_ + ' = mole fraction of i' + P('th') + ' gas in gaseous mixture'])
Ec = 'E°' + S('cell')
Q(20, 'Given below are half cell reactions:<br>MnO' + S(4) + P('–') + ' + 8H' + P('+') + ' + 5e' + P('–') + ' → Mn' + P('2+') + ' + 4H' + S(2) + 'O, E°' + S('Mn<sup>2+</sup>/MnO<sub>4</sub><sup>–</sup>') + ' = –1.510 V<br>(1/2)O' + S(2) + ' + 2H' + P('+') + ' + 2e' + P('–') + ' → H' + S(2) + 'O, E°' + S('O<sub>2</sub>/H<sub>2</sub>O') + ' = +1.223 V<br>Will the permanganate ion, MnO' + S(4) + P('–') + ' liberate O' + S(2) + ' from water in the presence of an acid?',
  ['No because ' + Ec + ' = –2.733 V', 'Yes, because ' + Ec + ' = +0.287 V', 'No, because ' + Ec + ' = –0.287 V', 'Yes, because ' + Ec + ' = +2.733 V'])
t12 = 't' + S('1/2')
Q(21, 'The given graph is a representation of kinetics of a reaction. [FIG:q021-00.png] The y and x axes for zero and first order reactions, respectively are',
  ['zero order (y = rate and x = concentration), first order (y = rate and x = ' + t12 + ')', 'zero order (y = concentration and x = time), first order (y = ' + t12 + ' and x = concentration)',
   'zero order (y = concentration and x = time), first order (y = rate constant and x = concentration)', 'zero order (y = rate and x = concentration), first order (y = ' + t12 + ' and x = concentration)'],
  figq={'q021-00.png': (0.3, 0.06, 0.77, 0.395)})
SS = ['Statement I is incorrect but Statement II is correct', 'Both Statement I and Statement II are correct', 'Both Statement I and Statement II are incorrect', 'Statement I is correct but Statement II is incorrect']
AR = ['(A) is not correct but (R) is correct.', 'Both (A) and (R) are correct and (R) is the correct explanation of (A).', 'Both (A) and (R) are correct but (R) is not the correct explanation of (A).', '(A) is correct but (R) is not correct.']
Q(22, 'Given below are two statements:<br>Statement I: In the coagulation of negative sol, the flocculating power of the three given ions is in the order- Al' + P('3+') + ' &gt; Ba' + P('2+') + ' &gt; Na' + P('+') + '<br>Statement II: In the coagulation of positive sol, the flocculating power of the three salts is in the order- NaCl &gt; ' + chem('Na2SO4') + ' &gt; ' + chem('Na3PO4') + '<br>In the light of the above statements, choose the most appropriate answer from the options given below:', SS)
Q(23, 'Given below are two statements: one is labelled as Assertion (A) and the other is labelled as Reason (R)<br>Assertion (A): ICl is more reactive than I' + S(2) + '.<br>Reason (R): I-Cl bond is weaker than I-I bond<br>In the light of the above statements, choose the most appropriate answer from the options given below:', AR)
Q(24, 'Given below are two statements:<br>Statement I: The boiling points of the following hydrides of group 16 elements increases in the order- ' + ' &lt; '.join(chem(x) for x in ['H2O', 'H2S', 'H2Se', 'H2Te']) + '.<br>Statement II: The boiling points of these hydrides increase with increase in molar mass.<br>In the light of the above statements, choose the most appropriate answer from the options given below:', SS)
Q(25, 'Gadolinium has a low value of third ionisation enthalpy because of', ['high basic character', 'small size', 'high exchange enthalpy', 'high electronegativity'])
Q(26, 'The IUPAC name of the complex- [Ag(H' + S(2) + 'O)' + S(2) + '][Ag(CN)' + S(2) + '] is:', ['diaquasilver(I) dicyanidoargentate(I)', 'dicyanidosilver(II) diaquaargentate(II)', 'diaquasilver(II) dicyanidoargentate(II)', 'dicyanidosilver(I) diaquaargentate(I)'])
Q(27, 'The incorrect statement regarding chirality is:', ['A racemic mixture shows zero optical rotation.', 'S' + S('N') + '1 reaction yields 1 : 1 mixture of both enantiomers.',
  'The product obtained by S' + S('N') + '2 reaction of haloalkane having chirality at the reactive site shows inversion of configuration.', 'Enantiomers are superimposable mirror images on each other.'])
Q(28, 'Given below are two statements:<br>Statement I: The acidic strength of monosubstituted nitrophenol is higher than phenol because of electron withdrawing nitro group.<br>Statement II: o-nitrophenol, m-nitrophenol and p-nitrophenol will have same acidic strength as they have one nitro group attached to the phenolic ring.<br>In the light of the above statements, choose the most appropriate answer from the options given below:', SS)
Q(29, rx(rx('RMgX + CO' + S(2), 'dry ether', 'Y'), 'H' + S(3) + 'O' + P('+'), 'RCOOH') + '<br>What is Y in the above reaction?',
  ['(RCOO)' + S(2) + 'Mg', 'RCOO' + P('–') + 'Mg' + P('+') + 'X', 'R' + S(3) + 'CO' + P('–') + 'Mg' + P('+') + 'X', 'RCOO' + P('–') + 'X' + P('+')])
Q(30, 'Given below are two statements:<br>Statement I: The boiling points of aldehydes and ketones are higher than hydrocarbons of comparable molecular mass because of weak molecular association in aldehydes and ketones due to dipole - dipole interactions.<br>Statement II: The boiling points of aldehydes and ketones are lower than the alcohols of similar molecular mass due to the absence of H-bonding.<br>In the light of the above statements, choose the most appropriate answer from the options given below', SS)
Q(31, 'Match List-I with List-II.' + ML([('Cyanohydrin', chem('NH2OH')), ('Acetal', chem('RNH2')), ("Schiff's base", 'alcohol'), ('Oxime', 'HCN')], 'List-I (Products formed)', 'List-II (Reaction of carbonyl compound with)', lab='abcd') + 'Choose the correct answer from the options given below:',
  LO('iv iii ii i', 'iii iv ii i', 'ii iii iv i', 'i iii ii iv'))
Q(32, 'Given below are two statements:<br>Statement I: Primary aliphatic amines react with HNO' + S(2) + ' to give unstable diazonium salts.<br>Statement II: Primary aromatic amines react with HNO' + S(2) + ' to form diazonium salts which are stable even above 300 K.<br>In the light of the above statements, choose the most appropriate answer from the options given below:', SS)
Q(33, 'The incorrect statement regarding enzymes is', ['Enzymes are very specific for a particular reaction and substrate', 'Enzymes are biocatalysts', 'Like chemical catalysts enzymes reduce the activation energy of bio process.', 'Enzymes are polysaccharides.'])
Q(34, 'Which statement regarding polymers is not correct?', ['Thermosetting polymers are reusable.', 'Elastomers have polymer chains held together by weak intermolecular forces', 'Fibers possess high tensile strength.',
  'Thermoplastic polymers are capable of repeatedly softening and hardening on heating and cooling respectively'])
Q(35, 'Match List-I with List-II.' + ML([('Antacids', 'Salvarsan'), ('Antihistamines', 'Morphine'), ('Analgesics', 'Cimetidine'), ('Antimicrobials', 'Seldane')], 'List-I (Drug class)', 'List-II (Drug molecule)', lab='abcd') + 'Choose the correct answer from the options given below:',
  LO('iv iii i ii', 'iii ii iv i', 'iii iv ii i', 'i iv ii iii'))
Q(36, 'If radius of second Bohr orbit of the He' + P('+') + ' ion is 105.8 pm, what is the radius of third Bohr orbit of Li' + P('2+') + ' ion?', ['158.7 Å', '158.7 pm', '15.87 pm', '1.587 pm'])
Q(37, 'A 10.0 L flask contains 64 g of oxygen at 27° C. (Assume O' + S(2) + ' gas is behaving ideally). The pressure inside the flask in bar is (Given R = 0.0831 L bar K' + P('–1') + ' mol' + P('–1') + ')', ['4.9', '2.5', '498.6', '49.8'])
Q(38, '3O' + S(2) + '(g) ⇌ 2O' + S(3) + '(g) for the given reaction at 298 K, K' + S('c') + ' is found to be 3.0 × 10' + P('–59') + '. If the concentration of O' + S(2) + ' at equilibrium is 0.040 M then concentration of O' + S(3) + ' in M is',
  ['1.2 × 10' + P(21), '4.38 × 10' + P('–32'), '1.9 × 10' + P('–63'), '2.4 × 10' + P(31)])
Q(39, 'The correct IUPAC name of the following compound is: [FIG:q039-00.png]', ['6-bromo-4-methyl-2-chlorohexan-4-ol', '1-bromo-5-chloro-4-methylhexan-3-ol', '6-bromo-2-chloro-4-methylhexan-4-ol', '1-bromo-4-methyl-5-chlorohexan-3-ol'],
  figq={'q039-00.png': (0.06, 0.1, 0.55, 0.53)})
Q(40, 'Compound X on reaction with O' + S(3) + ' followed by Zn/H' + S(2) + 'O gives formaldehyde and 2-methyl propanal as products. The compound X is:', ['Pent-2-ene', '3-Methylbut-1-ene', '2-Methylbut-1-ene', '2-Methylbut-2-ene'])
Q(41, 'The pollution due to oxides of sulphur gets enhanced due to the presence of:<br>A. particulate matter<br>B. ozone<br>C. hydrocarbons<br>D. hydrogen peroxide<br>Choose the most appropriate answer from the options given below:',
  ['A, C, D only', 'A, D only', 'A, B, D only', 'B, C, D only'])
Q(42, 'Copper crystallises in fcc unit cell with cell edge length of 3.608 × 10' + P('–8') + ' cm. The density of copper is 8.92 g cm' + P('–3') + '. Calculate the atomic mass of copper.', ['65 u', '63.1 u', '31.55 u', '60'])
Q(43, 'Find the emf of the cell in which the following reaction takes place at 298 K<br>Ni(s) + 2Ag' + P('+') + ' (0.001 M) → Ni' + P('2+') + ' (0.001 M) + 2Ag(s)<br>(Given that E°' + S('cell') + ' = 10.5 V, 2.303 RT/F = 0.059 at 298 K)',
  ['1.05 V', '1.0385 V', '1.385 V', '0.9615 V'])
Q(44, 'For a first order reaction A → Products, initial concentration of A is 0.1 M, which becomes 0.001 M after 5 minutes. Rate constant for the reaction in min' + P('–1') + ' is', ['0.2303', '1.3818', '0.9212', '0.4606'])
Q(45, 'Match List-I with List-II.' + ML([('Haematite', chem('Fe3O4')), ('Magnetite', chem('ZnCO3')), ('Calamine', chem('Fe2O3')), ('Kaolinite', '[Al' + S(2) + '(OH)' + S(4) + 'Si' + S(2) + 'O' + S(5) + ']')], 'List-I (Ores)', 'List-II (Composition)') + 'Choose the correct answer from the options given below:',
  ['(A)-(%s), (B)-(%s), (C)-(%s), (D)-(%s)' % tuple(x.split()) for x in ['i iii ii iv', 'i ii iii iv', 'iii i ii iv', 'iii i iv ii']])
Q(46, 'In the neutral or faintly alkaline medium, KMnO' + S(4) + ' oxidises iodide into iodate. The change in oxidation state of manganese in this reaction is from', ['+6 to +5', '+7 to +4', '+6 to +4', '+7 to +3'])
Q(47, 'The order of energy absorbed which is responsible for the color of complexes<br>A. [Ni(H' + S(2) + 'O)' + S(2) + '(en)' + S(2) + ']' + P('2+') + '<br>B. [Ni(H' + S(2) + 'O)' + S(4) + '(en)]' + P('2+') + ' and<br>C. [Ni(en)' + S(3) + ']' + P('2+') + '<br>is',
  ['B &gt; A &gt; C', 'A &gt; B &gt; C', 'C &gt; B &gt; A', 'C &gt; A &gt; B'])
Q(48, 'Given below are two statements:<br>Statement I: In Lucas test, primary, secondary and tertiary alcohols are distinguished on the basis of their reactivity with conc. HCl + ZnCl' + S(2) + ', known as Lucas Reagent.<br>Statement II: Primary alcohols are most reactive and immediately produce turbidity at room temperature on reaction with Lucas Reagent.<br>In the light of the above statements, choose the most appropriate answer from the options given below:', SS)
o, fq = OF(49, [(0.106, 0.15, 0.6, 0.405), (0.106, 0.41, 0.6, 0.575), (0.106, 0.58, 0.65, 0.845), (0.106, 0.85, 0.65, 1)])
Q(49, 'Which one of the following is not formed when acetone reacts with 2-pentanone in the presence of dilute NaOH followed by heating?', o, figq=fq)
o, fq = OF(50, [(0.04, 0.2, 0.4, 0.322), (0.465, 0.2, 0.82, 0.322), (0.04, 0.33, 0.4, 0.418), (0.465, 0.33, 0.82, 0.418)])
fq['q050-rx.png'] = (0.06, 0.054, 0.72, 0.148)
Q(50, 'The product formed from the following reaction sequence is [FIG:q050-rx.png]', o, figq=fq)
