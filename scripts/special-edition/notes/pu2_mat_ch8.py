# II PUC Maths Ch 8 Application of Integrals: Special Edition notes, keyed by NCERT page number.
JOIN = {299: 298}
SEC = {296: 'Exercise 8.1 · Miscellaneous Examples', 298: 'Miscellaneous Exercise · Summary'}
NOTES = {
 292: [{'h': 'Why integrals for area', 'c': 't', 'b': ['Geometry formulas fail for regions bounded by curves', 'Scope: lines, circles, parabolas, ellipses (standard forms)']},
       {'h': 'Elementary strip', 'c': 'p', 'b': ['Thin vertical strip: height y, width dx', 'Elementary area dA = y dx, y = f(x)']}],
 293: [{'h': 'Area formulas', 'c': 't', 'fx': [['Vertical strips (x-axis)', 'A = ∫<sub>a</sub><sup>b</sup> y dx = ∫<sub>a</sub><sup>b</sup> f(x) dx'], ['Horizontal strips (y-axis)', 'A = ∫<sub>c</sub><sup>d</sup> x dy = ∫<sub>c</sub><sup>d</sup> g(y) dy']]},
       {'h': 'Curve below the x-axis', 'c': 'o', 'b': ['Integral comes out negative: take its absolute value', 'Part above and part below: A = |A<sub>1</sub>| + A<sub>2</sub>'], 'warn': 'Never let positive and negative parts cancel: split at the crossing point'}],
 294: [{'h': 'Example 1: circle', 'c': 't', 'b': ['x<sup>2</sup> + y<sup>2</sup> = a<sup>2</sup>: symmetric about both axes', 'Area = 4 ∫<sub>0</sub><sup>a</sup> √(a<sup>2</sup> − x<sup>2</sup>) dx'], 'fx': [['Area of circle', 'πa<sup>2</sup>']]}],
 295: [{'h': 'Example 2: ellipse', 'c': 't', 'b': ['x<sup>2</sup>/a<sup>2</sup> + y<sup>2</sup>/b<sup>2</sup> = 1: y = (b/a)√(a<sup>2</sup> − x<sup>2</sup>)', 'Area = 4(b/a) ∫<sub>0</sub><sup>a</sup> √(a<sup>2</sup> − x<sup>2</sup>) dx'], 'fx': [['Area of ellipse', 'πab']]},
       {'h': 'Method', 'c': 'o', 'ck': ['Sketch the region', 'Use symmetry (×2 or ×4)', 'Pick vertical or horizontal strips', 'Use ∫√(a<sup>2</sup> − x<sup>2</sup>) dx standard form']}],
 296: [{'h': 'Exercise 8.1', 'c': 'o', 'tb': [['Q1: x<sup>2</sup>/16 + y<sup>2</sup>/9 = 1', '12π'], ['Q2: x<sup>2</sup>/4 + y<sup>2</sup>/9 = 1', '6π']], 'qa': [['Q3: first quadrant, x<sup>2</sup> + y<sup>2</sup> = 4, x = 0 to 2', '(A) π'], ['Q4: y<sup>2</sup> = 4x, y-axis and y = 3', '(B) 9/4']]},
       {'h': 'Ellipse with horizontal strips', 'c': 'p', 'b': ['Area = 4 ∫<sub>0</sub><sup>b</sup> x dy gives the same πab']}],
 297: [{'h': 'Examples 3–4', 'c': 't', 'tb': [['y = 3x + 2, x = −1 to 1 (crosses at x = −2/3)', '1/6 + 25/6 = 13/3'], ['y = cos x, 0 to 2π', '1 + 2 + 1 = 4']], 'tip': 'Find where the curve crosses the x-axis and add the absolute areas'}],
 298: [{'h': 'Miscellaneous exercise', 'c': 'o', 'tb': [['y = x<sup>2</sup>, x = 1 to 2', '7/3'], ['y = x<sup>4</sup>, x = 1 to 5', '624/5'], ['∫<sub>−6</sub><sup>0</sup> |x + 3| dx', '9'], ['y = sin x, 0 to 2π', '4']], 'qa': [['Q4: y = x<sup>3</sup>, x = −2 to 1', '(D) 17/4'], ['Q5: y = x|x|, x = −1 to 1', '(C) 2/3']]},
       {'h': 'Summary', 'c': 't', 'ck': ['Area with x-axis: ∫<sub>a</sub><sup>b</sup> f(x) dx', 'Area with y-axis: ∫<sub>c</sub><sup>d</sup> φ(y) dy', 'Take absolute values below the axis']},
       {'h': 'Historical note', 'c': 'b', 'b': ['Method of exhaustion: Eudoxus, Archimedes', 'Newton (1665): fluxions; Leibnitz: symbol ∫', 'Limit-based rigour: Cauchy (19th c.)']}],
}
