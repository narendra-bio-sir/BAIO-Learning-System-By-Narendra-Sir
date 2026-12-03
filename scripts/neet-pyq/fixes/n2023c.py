S = lambda n: '<sub>%s</sub>' % n
def opts4(key, n, boxes):
    names = ['q%03d-%s.png' % (n, c) for c in 'abcd']
    return ['[FIG:%s]' % x for x in names], dict(zip(names, boxes))
def rx(a, cond, b): return '%s —[%s]→ %s' % (a, cond, b)
Ph = 'C' + S(6) + 'H' + S(5)
SIG = lambda s, star='': 'σ%s%s' % ('<sup>*</sup>' if star else '', s)
pi = lambda st='': '(π%s2p<sub>x</sub> = π%s2p<sub>y</sub>)' % (('<sup>*</sup>',) * 2 if st else ('', ''))
base = 'σ1s &lt; σ<sup>*</sup>1s &lt; σ2s &lt; σ<sup>*</sup>2s &lt; '
z, zs = 'σ2p<sub>z</sub>', 'σ<sup>*</sup>2p<sub>z</sub>'
F = {}
F[1] = {'q': 'The right option for the mass of CO' + S(2) + ' produced by heating 20 g of 20% pure limestone is (Atomic mass of Ca = 40)<br>[CaCO' + S(3) + ' —1200 K→ CaO + CO' + S(2) + ']'}
F[3] = {'q': 'The relation between n' + S('m') + ' (n' + S('m') + ' = the number of permissible values of magnetic quantum number (m)) for a given value of azimuthal quantum number (<i>l</i>), is',
        'o': ['n' + S('m') + ' = <i>l</i> + 2', '<i>l</i> = (n' + S('m') + ' − 1)/2', '<i>l</i> = 2n' + S('m') + ' + 1', 'n' + S('m') + ' = 2<i>l</i><sup>2</sup> + 1']}
F[4] = {'figs': []}
F[6] = {'o': [base + pi() + ' &lt; ' + pi(1) + ' &lt; ' + z + ' &lt; ' + zs, base + pi() + ' &lt; ' + z + ' &lt; ' + pi(1) + ' &lt; ' + zs,
              base + z + ' &lt; ' + pi() + ' &lt; ' + pi(1) + ' &lt; ' + zs, base + z + ' &lt; ' + zs + ' &lt; ' + pi() + ' &lt; ' + pi(1)]}
o, fq = opts4('x', 8, [(0.09, 0.125, 0.48, 0.53), (0.535, 0.125, 1, 0.53), (0.09, 0.55, 0.48, 1), (0.535, 0.55, 1, 1)])
F[8] = {'q': 'Which amongst the following options is correct graphical representation of Boyle\'s Law?', 'o': o, 'figq': fq, 'figs': []}
F[13] = {'sub': [('3 3 13. Match', 'Match')]}
F[15] = {'sub': [('5 15. The number', 'The number')]}
F[18] = {'sub': [(' Reasons R:', '<br>Reason R:')]}
F[19] = {'sub': [('25<sup>o</sup> C', '25 °C')]}
F[20] = {'sub': [(' Reasons R:', '<br>Reason R:')]}
F[27] = {'q': 'Consider the following reaction and identify the product (P).<br>' + rx('CH' + S(3) + '–CH(CH' + S(3) + ')–CH(OH)–CH' + S(3), 'HBr', 'Product (P)') + '<br>3-Methylbutan-2-ol',
         'o': ['(CH' + S(3) + ')' + S(3) + 'C–CH' + S(2) + 'Br', 'CH' + S(3) + '–CBr(CH' + S(3) + ')–CH' + S(2) + '–CH' + S(3),
               'CH' + S(3) + 'CH=CH–CH' + S(3), 'CH' + S(3) + '–CH(CH' + S(3) + ')–CH(Br)–CH' + S(3)], 'figs': []}
F[28] = {'q': 'The given compound ' + Ph + '–CH=CH–CH(X)–CH' + S(2) + 'CH' + S(3) + ' is an example of ________.',
         'o': ['vinylic halide', 'benzylic halide', 'aryl halide', 'allylic halide'], 'figs': []}
o, fq = opts4('x', 29, [(0.125, 0.24, 0.75, 0.43), (0.125, 0.437, 0.75, 0.625), (0.125, 0.632, 0.75, 0.805), (0.125, 0.81, 0.8, 1)])
fq['q029-rx.png'] = (0.06, 0.05, 1, 0.24)
F[29] = {'q': 'Identify product (A) in the following reaction: [FIG:q029-rx.png]', 'o': o, 'figq': fq, 'figs': []}
o, fq = opts4('x', 30, [(0.12, 0.57, 0.47, 0.785), (0.6, 0.57, 0.92, 0.785), (0.12, 0.785, 0.47, 1), (0.6, 0.785, 0.95, 1)])
fq['q030-rx.png'] = (0.06, 0.11, 1, 0.46)
F[30] = {'q': 'Complete the following reaction: [FIG:q030-rx.png] [C] is ________', 'o': o, 'figq': fq, 'figs': []}
L = '(i) LiAlH' + S(4) + ', (ii) H' + S(3) + 'O<sup>+</sup>'
F[31] = {'q': 'Which of the following reactions will NOT give primary amine as the product?',
         'o': [rx('CH' + S(3) + 'CONH' + S(2), L, 'Product'), rx('CH' + S(3) + 'CONH' + S(2), 'Br' + S(2) + '/KOH', 'Product'),
               rx('CH' + S(3) + 'CN', L, 'Product'), rx('CH' + S(3) + 'NC', L, 'Product')]}
F[32] = {'q': 'Identify the product in the following reaction:<br>' + rx(Ph + 'N' + S(2) + '<sup>+</sup>Cl<sup>−</sup>', '(i) Cu' + S(2) + 'Br' + S(2) + '/HBr, (ii) Mg/dry ether, (iii) H' + S(2) + 'O', 'Product'),
         'o': ['4-Bromophenol (Br–C' + S(6) + 'H' + S(4) + '–OH)', 'Phenol (' + Ph + 'OH)', 'Benzene (C' + S(6) + 'H' + S(6) + ')', 'Phenylmagnesium bromide (' + Ph + 'MgBr)'], 'figs': []}
F[34] = {'q': 'Which amongst the following molecules on polymerization produces neoprene?',
         'o': ['H' + S(2) + 'C=C(CH' + S(3) + ')–CH=CH' + S(2), 'H' + S(2) + 'C=CH–CH=CH' + S(2), 'H' + S(2) + 'C=C(Cl)–CH=CH' + S(2), 'H' + S(2) + 'C=CH–C≡CH']}
F[35] = {'figs': []}
F[38] = {'q': 'On balancing the given redox reaction,<br>aCr' + S(2) + 'O' + S(7) + '<sup>2−</sup> + bSO' + S(3) + '<sup>2−</sup> (aq) + cH<sup>+</sup> (aq) → 2aCr<sup>3+</sup> (aq) + bSO' + S(4) + '<sup>2−</sup> (aq) + (c/2) H' + S(2) + 'O (l)<br>the coefficients a, b and c are found to be, respectively:'}
F[39] = {'q': 'Consider the following compounds/species: [FIG:q039-00.png] The number of compounds/species which obey Huckel\'s rule is ________.',
         'o': ['5', '4', '6', '2'], 'figq': {'q039-00.png': (0, 0.06, 1, 0.75)}}
F[40] = {'q': 'Given below are two statements:<br>Statement I: The nutrient deficient water bodies lead to eutrophication.<br>Statement II: Eutrophication leads to decrease in the level of oxygen in water bodies.<br>In the light of the above statements, choose the correct answer from the options given below:',
         'o': ['Statement I is incorrect but Statement II is true', 'Both Statement I and Statement II are true', 'Both Statement I and Statement II are false', 'Statement I is correct but Statement II is false'], 'figs': []}
F[41] = {'o': ['1/12', '1/2', '1/3', '1/4']}
F[42] = {'sub': [('Pumic stone', 'Pumice stone')]}
F[45] = {'q': 'Which of the following statements are INCORRECT?<br>A. All the transition metals except scandium form MO oxides which are ionic.<br>B. The highest oxidation number corresponding to the group number in transition metal oxides is attained in Sc' + S(2) + 'O' + S(3) + ' to Mn' + S(2) + 'O' + S(7) + '.<br>C. Basic character increases from V' + S(2) + 'O' + S(3) + ' to V' + S(2) + 'O' + S(4) + ' to V' + S(2) + 'O' + S(5) + '.<br>D. V' + S(2) + 'O' + S(4) + ' dissolves in acids to give VO' + S(4) + '<sup>3−</sup> salts.<br>E. CrO is basic but Cr' + S(2) + 'O' + S(3) + ' is amphoteric.<br>Choose the correct answer from the options given below:'}
F[47] = {'q': 'Consider the following reaction<br>' + rx(Ph + '–CH' + S(2) + '–O–' + Ph, 'HI, Δ', 'A + B') + '<br>Identify products A and B',
         'o': ['A = %sCH%s and B = %sI' % (Ph, S(3), Ph), 'A = %sCH%s and B = %sOH' % (Ph, S(3), Ph), 'A = %sCH%sOH and B = %sI' % (Ph, S(2), Ph), 'A = %sCH%sI and B = %sOH' % (Ph, S(2), Ph)], 'figs': []}
o, fq = opts4('x', 48, [(0.11, 0.2, 0.5, 0.6), (0.54, 0.2, 0.92, 0.6), (0.11, 0.6, 0.5, 0.99), (0.54, 0.595, 0.92, 1)])
F[48] = {'q': 'Which amongst the following will be most readily dehydrated under acidic conditions?', 'o': o, 'figq': fq, 'figs': []}
o, fq = opts4('x', 49, [(0.105, 0.415, 0.48, 0.705), (0.545, 0.415, 0.92, 0.705), (0.105, 0.705, 0.48, 1), (0.545, 0.705, 0.92, 1)])
fq['q049-rx.png'] = (0.06, 0.07, 1, 0.415)
F[49] = {'q': 'Identify the major product obtained in the following reaction: [FIG:q049-rx.png]', 'o': o, 'figq': fq, 'figs': []}
F[50] = {'q': 'Identify the final product [D] obtained in the following sequence of reactions,<br>' + rx(rx(rx(rx('CH' + S(3) + 'CHO', L, '[A]'), 'H' + S(2) + 'SO' + S(4) + ', Δ', '[B]'), 'HBr', '[C]'), Ph + 'Br, Na/dry ether', '[D]'),
         'o': ['HC≡C<sup>−</sup>Na<sup>+</sup>', 'Ethylbenzene (' + Ph + 'CH' + S(2) + 'CH' + S(3) + ')', 'Biphenyl (' + Ph + '–' + Ph + ')', 'C' + S(4) + 'H' + S(10)], 'figs': []}
