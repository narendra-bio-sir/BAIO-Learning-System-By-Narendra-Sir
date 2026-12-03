import os
PAGEDIR = 'n2026'
exec(open(os.path.join(os.path.dirname(__file__), '_scan.py')).read())
Q(1, 'P1-1', 4, 'The speed of light in vacuum is taken as unity. If light takes 6 min 40 s to reach the Earth from the Sun, the distance between the Sun and the Earth in new unit is:',
  ['3 × 10' + P(8), '500', '3 × 10' + P(10), '400'])
Q(2, 'P1-8', 4, 'Match List I with List II:' + ML([("Young's Modulus", '(Δd/ΔL)(L/d)'), ('Compressibility', 'FL/(A ΔL)'), ('Bulk Modulus', '−(1/ΔP)(ΔV/V)'), ("Poisson's Ratio", '−P(V/ΔV)')], 'List I', 'List II', rom=('I', 'II', 'III', 'IV')) + 'Choose the correct answer from the options given below:',
  LO('IV I II III', 'III II I IV', 'I IV III II', 'II III IV I'))
def f3():
    g = Fig(330, 315); L, R = 30, 300
    for k, (lab, typ, fwd) in enumerate([('4 Ω', 'rd', 1), ('3 Ω', 'rd', 0), ('2 Ω', 'dr', 1), ('5 Ω', 'dr', 0)]):
        y = 30 + k * 55; m = (L + R) / 2
        if typ == 'rd': g.resistor(L, y, m + 10, y, lab, side=1); a, b = m + 10, R
        else: a, b = L, m - 10; g.resistor(m - 10, y, R, y, lab, side=1)
        g.diode(a, y, b, y) if fwd else g.diode(b, y, a, y)
    g.line(L, 30, L, 270); g.line(R, 30, R, 270)
    g.battery(L, 270, R, 270, '10 V', plus_first=True, side=1); g.text(L + 110, 262, '+', size=13); g.text(L + 160, 262, '−', size=13)
    g.arrow(L, 250, L, 215); g.text(L - 8, 236, 'I', anchor='end', italic=True)
    return g.svg()
Q(3, 'P2-14', 4, 'The current I in the circuit shown below is: (All diodes are ideal and identical) [FIG:q003-00.png]', ['5/3 A', '5/9 A', '1/3 A', '15/2 A'],
  figsvg={'q003-00.png': f3()})
Q(4, 'P1-6', 3, 'The angular speed of a flywheel is increased from 600 rpm to 1200 rpm in 10 s. The number of revolutions completed by the flywheel during this time is:', ['900', '600', '150', '300'])
def f5(kind):
    g = Fig(250, 140); ox, oy, W, H = 30, 115, 180, 95
    X = lambda t: ox + t * 160; Y = lambda v: oy - v * 70
    g.axes(ox, oy, W, H, 't', 'K.E.', origin='0')
    if kind == 0: g.line(X(0), Y(0.7), X(1), Y(0.7)); g.line(X(1), oy - 4, X(1), oy + 4); g.text(X(1), oy + 17, 'T', italic=True)
    if kind == 1:
        g.line(X(0), Y(0.55), X(1.08), Y(0.55), dash=True); g.curve(lambda t: (t, 0.55 + 0.35 * math.sin(2 * math.pi * t)), 0, 1, X, Y)
        g.text(X(0.5), Y(0.55) - 8, 'T/2', italic=True); g.text(X(1), Y(0.55) - 8, 'T', italic=True)
    if kind == 2:
        g.curve(lambda t: (t, 0.7 * abs(math.sin(2 * math.pi * t))), 0, 1, X, Y); g.text(X(0.5), oy + 17, 'T/2', italic=True); g.text(X(1), oy + 17, 'T', italic=True)
    if kind == 3:
        g = Fig(250, 175); oy = 115; Y = lambda v: oy - v * 70; g.axes(ox, oy, W, H, 't', 'K.E.', origin='0', neg_y=50)
        g.curve(lambda t: (t, 0.6 * math.sin(2 * math.pi * t)), 0, 1, X, Y); g.text(X(0.5) + 4, oy - 8, 'T/2', italic=True, anchor='start'); g.text(X(1) + 4, oy - 8, 'T', italic=True, anchor='start')
    return g.svg()
Q(5, 'P1-13', 3, 'For a simple pendulum having time period T, the variation of kinetic energy (K.E.) with time (t) is represented by:',
  ['[FIG:q005-%s.png]' % c for c in 'abcd'], figsvg={'q005-%s.png' % c: f5(i) for i, c in enumerate('abcd')})
Q(6, 'P2-3', 4, 'A resistor is connected to a battery of 12 V emf and internal resistance 2 Ω. If the current in the circuit is 0.6 A, the terminal voltage of the battery is:', ['10 V', '1.2 V', '12 V', '10.8 V'])
vr = lambda g: 'v' + S('rms') + P(g)
Q(7, 'P1-12', 1, 'A flask contains argon and chlorine in the ratio of 2 : 1 by mass. The temperature of the mixture is 27°C. The ratio of root mean square speed of the molecules of the two gases (' + vr('Ar') + '/' + vr('Cl') + ') is: (Atomic mass of argon = 40.0 u and molecular mass of chlorine = 70.0 u)',
  ['√7/2', '7/4', '7/2', '2/√7'])
def f8():
    g = Fig(270, 200); A, B, C = (135, 25), (40, 180), (230, 180)
    g.poly([A, B, C], close=True)
    for k in range(12): x = 45 + k * 16; g.line(x, 180, x - 7, 189, w=1)
    Qp, Rp = (135 - 95 * 75 / 155, 100), (135 + 95 * 75 / 155, 100)
    g.arrow(12, 132, *Qp); g.line(*Qp, *Rp); g.arrow(Rp[0], Rp[1], 258, 132)
    g.line(Qp[0], Qp[1], 135, 82, dash=True); g.line(Rp[0], Rp[1], 135, 82, dash=True)
    g.line(Qp[0] - 26, Qp[1] - 16, Qp[0] + 26, Qp[1] + 16, dash=True); g.line(Rp[0] + 26, Rp[1] - 16, Rp[0] - 26, Rp[1] + 16, dash=True)
    g.path('M 126 44 A 22 22 0 0 0 144 44'); g.text(135, 60, '60°', size=12)
    g.text(135, 76, 'δ', size=14, italic=True); g.text(Qp[0] - 14, Qp[1] + 2, 'i', italic=True)
    for p, t, dx, dy in ((A, 'A', 0, -6), (B, 'B', -8, 14), (C, 'C', 8, 14), (Qp, 'Q', -4, 18), (Rp, 'R', 6, 18), ((12, 132), 'P', -2, 16), ((258, 132), 'S', 2, 16)):
        g.text(p[0] + dx, p[1] + dy, t)
    return g.svg()
Q(8, 'P2-9', 3, 'A ray of monochromatic light is passing through an equilateral prism (ABC) as shown in the figure. The refracted ray (QR) is parallel to its base (BC) and the angle of incidence (<i>i</i>) is 50°. Then the angle of deviation (δ) is: [FIG:q008-00.png]',
  ['45°', '35°', '40°', '55°'], figsvg={'q008-00.png': f8()})
Q(9, 'P2-11', 4, 'Match List I with List II:' + ML([('E = hν', 'de Broglie wavelength'), ('Diffraction and Interference', 'Particle nature of light'), ('λ = h/p', 'Wave nature of light'), ('Compton effect', 'Energy of photon')], 'List I', 'List II', rom=('I', 'II', 'III', 'IV')) + 'Choose the correct answer from the options given below:',
  LO('IV I II III', 'IV III II I', 'I IV III II', 'IV III I II'))
Q(10, 'P2-12', 3, 'In the first excited state of hydrogen atom, the energy of its electron is −3.4 eV. The radial distance of the electron from the hydrogen nucleus in this case is approximately: (Take 1 eV = 1.6 × 10' + P('−19') + ' J, e = 1.6 × 10' + P('−19') + ' C and 1/(4πε' + S(0) + ') = 9 × 10' + P(9) + ' N m' + P(2) + '/C' + P(2) + ')',
  ['2.1 × 10' + P('−%d' % k) + ' m' for k in (9, 8, 10, 11)])
Q(11, 'P1-4', 4, 'A box of mass 15 kg is kept on the floor of a stationary trolley. The coefficient of static friction between the box and the trolley is 0.12. Keeping the box in stationary state over the trolley, the maximum acceleration with which the trolley can be moved horizontally in m s' + P('−2') + ' is: (g = 10 m/s' + P(2) + ')',
  ['2.1', '1.8', '1.5', '1.2'])
def f12():
    g = Fig(290, 262); L, R, T, M, B = 45, 255, 30, 160, 225
    g.cap(L, T, 140, T, 'C_2', side=-1); g.cap(140, T, R, T, 'C_3', side=-1)
    g.cap(L, T, L, M, 'C_1', side=1); g.cap(R, T, R, M, 'C_4', side=-1)
    g.cap(L, M, R, M, 'C_5', side=-1); g.line(L, M, L, B); g.line(R, M, R, B)
    g.battery(L, B, R, B, '50 V', side=1)
    return g.svg()
Q(12, 'P2-2', 2, 'Five capacitors of capacitances C' + S(1) + ' = C' + S(2) + ' = C' + S(3) + ' = C' + S(4) + ' = 10 µF and C' + S(5) + ' = 2.5 µF are connected as shown, along with a battery of 50 V. [FIG:q012-00.png] The equivalent capacitance and the charges on each capacitor respectively are:',
  ['5 µF, 125 µC on C' + S(1) + ' to C' + S(4) + ' and 25 µC on C' + S(5), '5 µF, 125 µC on all capacitors', '5 µF, 250 µC on all capacitors', '4 µF, 250 µC on C' + S(1) + ' to C' + S(4) + ' and 125 µC on C' + S(5)],
  figsvg={'q012-00.png': f12()})
Q(13, 'P1-7', 4, "The amount of work done to raise a mass 'm' from the surface of the Earth to a height equal to the radius of the Earth 'R', will be:", ['2 mgR', 'mgR/4', 'mgR', 'mgR/2'])
Q(14, 'P1-1', 4, 'Each side of a metallic cube of mass 5.580 kg is measured to be 9.0 cm. Keeping the significant figures in view, the density of the material of the cube can be best expressed as X × 10' + P(3) + ' kg m' + P('−3') + ', where the value of X is:',
  ['7.654', '7.6', '7.65', '7.7'])
plots = [lambda t: abs(1 - 2 * t) * 0.9, lambda t: 0.9 * (1 - abs(1 - 2 * t)), lambda t: 0.9 * (1 - 2 * t), lambda t: 0.9 * (2 * t - 1), lambda t: 0.9 * (1 - 2 * t) ** 2]
Q(15, 'P1-2', 1, 'The following plots show variation of velocity (v) with time (t), of a ball thrown vertically upward, and falling back. Which of the following plots is/are correct? ' +
  ' '.join('[FIG:q015-%s.png]' % c for c in 'ABCDE'), ['C only', 'D only', 'B only', 'A and E only'],
  figsvg={'q015-%s.png' % c: sketch(f, label=c + '.', down=40 if c in 'CD' else 0, w=250) for c, f in zip('ABCDE', plots)})
Q(16, 'P1-13', 2, 'The sum of kinetic energy and potential energy of a simple pendulum bob is 0.02 joule. The speed of the simple pendulum bob at equilibrium position is approximately: (Consider mass of the bob = 20 g)', ['0.2 m/s', '1.41 m/s', '14.1 m/s', '2.0 m/s'])
Q(17, 'P2-10', 1, "In Young's double slit experiment, using monochromatic light of wavelength λ, the intensity of light at a point on the screen where the path difference is λ, is K units. The intensity of light at a point where the path difference is λ/3 will be:",
  ['K/4', 'K', '2K', 'K/2'])
def f18():
    g = Fig(330, 170); L, R, T, B = 150, 300, 40, 150
    g.line(L, T, 200, T); g.diode(250, T, 200, T); g.line(250, T, R, T); g.dot(200, T); g.dot(250, T)
    g.arrow(225, 18, 196, 18); g.arrow(225, 18, 254, 18); g.text(225, 14, 'v_D', italic=True)
    g.resistor(R, T, R, B, 'R', side=-1); g.line(R, B, L, B); g.line(L, T, L, 78); g.line(L, 112, L, B)
    g.circle(L, 95, 17); g.path('M %d 95 q 5 -8 10 0 q 5 8 10 0' % (L - 10)); g.text(L + 22, 100, 'v_i', anchor='start', italic=True)
    ox, oy = 12, 95; g.arrow(ox, oy, 120, oy); g.arrow(ox, 125, ox, 58); g.text(ox + 4, 62, 'v_i', anchor='start', italic=True); g.text(124, oy + 4, 't', anchor='start', italic=True)
    g.curve(lambda t: (t, math.sin(2 * math.pi * t)), 0, 1, lambda t: ox + t * 100, lambda v: oy - 22 * v)
    return g.svg()
vd = [lambda t: 0.8 * abs(math.sin(2 * math.pi * t)), lambda t: 0.8 * math.sin(2 * math.pi * t), lambda t: -0.8 * abs(math.sin(2 * math.pi * t)), lambda t: 0.8 * max(0, math.sin(2 * math.pi * t))]
Q(18, 'P2-14', 4, 'In the circuit shown below, the voltage appearing across the diode D will be of the form: [FIG:q018-00.png]', ['[FIG:q018-%s.png]' % c for c in 'abcd'],
  figsvg=dict([('q018-00.png', f18())] + [('q018-%s.png' % c, sketch(f, yl='v_D', up=45, down=45 if c in 'bc' else 0)) for c, f in zip('abcd', vd)]))
Q(19, 'P2-7', 4, 'An ac circuit contains a resistance of 1 kΩ, a capacitor of 0.1 µF and an inductor of 1 mH connected in series. The resonance frequency of the circuit is approximately:', ['13.5 kHz', '10.1 kHz', '20.7 kHz', '15.9 kHz'])
Q(20, 'P2-10', 3, 'In interference and diffraction, the light energy is redistributed. If it reduces in one region, producing a dark fringe, it increases in another region, producing a bright fringe.<br>A. As there is no gain or loss of energy, these phenomena are consistent with the principle of conservation of energy.<br>B. Diffraction and interference are characteristics exhibited only by light waves.<br>Choose the correct answer from the options given below:',
  ['A is true and B is also true', 'A is false, but B is true', 'A is true, but B is false', 'Both A and B are false'])
Q(21, 'P1-14', 2, 'For a travelling harmonic wave y(x, t) = 2.0 cos 2π(10t − 0.0080x + 0.35), where x and y are in cm and t in s. The phase difference between oscillatory motion of two points separated by a distance of 0.5 m is:',
  ['0.08π rad', '0.8π rad', '8π rad', '0.008π rad'])
Q(22, 'P1-4', 4, 'The magnitude and direction of the acceleration produced in a body of mass 5 kg when two mutually perpendicular forces 8 N and 6 N act on it, are respectively:',
  ['20 m s' + P('−2') + '; tan' + P('−1') + '(4/3) with 8 N force', '2 m s' + P('−2') + '; tan' + P('−1') + '(3/4) with 6 N force', '2 m s' + P('−2') + '; tan' + P('−1') + '(4/3) with 8 N force', '2 m s' + P('−2') + '; tan' + P('−1') + '(3/4) with 8 N force'])
Q(23, 'P2-2', 1, 'Consider two uncharged capacitors of equal capacitance 200 pF. One of them is charged by a 100 V supply and disconnected. Now this capacitor is connected to the uncharged capacitor. The amount of electrostatic energy lost in the process is:',
  ['0.5 × 10' + P('−6') + ' J', '1.0 J', '1.0 × 10' + P('−6') + ' J', '0.5 J'])
Q(24, 'P1-5', 3, 'The power of a crane, which lifts a mass of 1000 kg to a height of 20 m in 10 s is: (g = 9.8 m/s' + P(2) + ')', ['19.6 W', '39.2 W', '19.6 kW', '39.2 kW'])
Q(25, 'P1-1', 3, 'In a vernier callipers, 20 VSD coincide with 16 MSD (each division of length 1 mm). The least count of the vernier callipers is:', ['0.2 cm', '0.01 cm', '0.02 cm', '0.1 cm'])
Q(26, 'P1-2', 3, 'When a ruler falls vertically, 5 different persons catch it with different reaction times. (g = 9.8 m s' + P('−2') + ')<br>A. Person A has reaction time of 0.20 s.<br>B. Person B has reaction time of 0.22 s.<br>C. Person C has reaction time of 0.18 s.<br>D. Person D has reaction time of 0.19 s.<br>E. Person E has reaction time of 0.21 s.<br>What is the correct order of the distance travelled by the ruler for each person?',
  ['B &gt; E &gt; A &gt; C &gt; D', 'C &gt; D &gt; A &gt; B &gt; E', 'B &gt; E &gt; A &gt; D &gt; C', 'C &gt; D &gt; A &gt; E &gt; B'])
def f27():
    g = Fig(350, 230); A, B, C, D = (130, 40), (230, 40), (230, 140), (130, 140)
    g.poly([A, B, C, D], close=True); g.resistor(*D, *B, '2 Ω', side=1)
    g.line(*A, 40, 40); g.line(40, 40, 40, 205); g.battery(40, 205, 200, 205, 'E = 2 V', side=-1); g.line(200, 205, 320, 205); g.line(320, 205, 320, 140); g.line(*C, 320, 140)
    g.arrow(40, 135, 40, 110); g.text(32, 128, 'I', anchor='end', italic=True); g.arrow(320, 165, 320, 190); g.text(328, 182, 'I', anchor='start', italic=True)
    for p, t, dx, dy in ((A, 'A', 0, -8), (B, 'B', 6, -8), (C, 'C', 0, 18), (D, 'D', -2, 18)): g.text(p[0] + dx, p[1] + dy, t)
    return g.svg()
Q(27, 'P2-3', 1, 'A uniform metallic wire having resistance 4 Ω is bent to form a square loop (ABCD) (see figure). A resistance of 2 Ω is connected between points B and D and a battery of 2 V is connected across points A and C as shown in the figure. Now the value of current (I) is: [FIG:q027-00.png]',
  ['2 A', '8 A', '4.5 A', '4 A'], figsvg={'q027-00.png': f27()})
Q(28, 'P2-3', 3, 'A room heater is rated 400 W, 220 V. If the supply voltage drops to 200 V, what will be the power consumed (approximately)?', ['200 W', '400 W', '331 W', '121 W'])
Q(29, 'P2-4', 4, 'A 100-turn closely wound circular coil of radius 5 cm has a magnetic field of 3.14 × 10' + P('−3') + ' T at its centre. The current flowing through the coil, and the magnitude of the magnetic moment of this coil are, respectively: (Take µ' + S(0) + ' = 4π × 10' + P('−7') + ' T m/A)',
  ['2 A, 10 A m' + P(2), '2.5 A, 20 A m' + P(2), '2 A, 4 A m' + P(2), '2.5 A, 2 A m' + P(2)])
Q(30, 'P2-6', 4, 'A rectangular wire loop of sides 8 cm and 3 cm with a small cut, is moving out of a region of uniform magnetic field of magnitude 0.3 T directed normal to the plane of the loop. The emf developed across the cut, if the velocity of the loop is 2 cm s' + P('−1') + ', in a direction normal to the shorter side of the loop, will be:',
  [x + ' × 10' + P('−4') + ' volt' for x in ('4.8', '1.2', '1.3', '1.8')])
Q(31, 'P2-13', 4, 'Four statements are given (A is mass number):<br>A. The volume of a nucleus is proportional to A' + P('1/3') + '.<br>B. The volume of a nucleus is proportional to A.<br>C. The difference in mass of an atom and its nucleus is called the mass defect.<br>D. The difference in mass of a nucleus and its constituents is called the mass defect.<br>Choose the correct answer from the options given below:',
  ['A and C are true, but B and D are false', 'B and C are true, but A and D are false', 'A and D are true, but B and C are false', 'B and D are true, but A and C are false'])
Q(32, 'P2-13', 1, 'An unknown nucleus has a nuclear density of 2.29 × 10' + P(17) + ' kg/m' + P(3) + ' and mass of 19.926 × 10' + P('−27') + ' kg. Its mass number A is approximately: (Take R' + S(0) + ' = 1.2 × 10' + P('−15') + ' m, 4π = 12.56)',
  ['12', '20', '16', '19'])
Q(33, 'P1-13', 4, 'Savitha, a XI standard student, while conducting an experiment to determine the effective length of a simple pendulum L, notes down the data of time taken to complete 30 oscillations as 60 s and hence calculates the length of the simple pendulum as: (Take π' + P(2) + ' = 9.8, and g = 9.8 m/s' + P(2) + ')',
  ['0.75 m', '1.5 m', '2 m', '1 m'])
Q(34, 'P1-11', 4, 'An electric heater supplies heat to a system at a rate of 100 W. If the system performs work at a rate of 75 J/s, then the rate at which internal energy increases will be:', ['75 W', '100 W', '125 W', '25 W'])
def f35():
    g = Fig(260, 170); cx, cy, r = 90, 90, 62
    g.circle(cx, cy, r); g.dot(cx, cy, 2.5); g.text(cx - 6, cy + 18, 'C')
    g.line(cx, cy, cx + r, cy, dash=True); g.arrow(cx + r, cy, cx + r + 50, cy); g.text(cx + r + 54, cy + 5, 'x', anchor='start', italic=True)
    g.line(cx + r, 10, cx + r, 165); g.text(cx + r + 6, 20, "y′", anchor='start', italic=True); g.text(cx + r + 6, 165, 'y', anchor='start', italic=True)
    return g.svg()
Q(35, 'P1-6', 2, "A thin wire of length 'L' and linear mass density 'm' is bent into a circular ring (in x-y plane) with centre 'C' as shown in figure. The moment of inertia of the ring about an axis yy′ will be: [FIG:q035-00.png]",
  ['3mL' + P(3) + '/(8π)', '3mL' + P(3) + '/(8π' + P(2) + ')', '3mL' + P(2) + '/(8π)', '3mL' + P(2) + '/(8π' + P(2) + ')'], figsvg={'q035-00.png': f35()})
Q(36, 'P2-4', 1, 'A galvanometer of resistance 100 Ω gives full scale deflection for a current of 1 mA. It is converted into an ammeter of range 0 – 10 A. The shunt required is:', ['0.01 Ω', '0.10 Ω', '1.0 Ω', '0.001 Ω'])
def f37():
    g = Fig(340, 200); Y = 70; W = 4
    g.poly([(20, Y - 12), (20, 150), (40, 150), (40, Y + 12), (75, Y + 12), (75, Y - 12)], close=True, w=W * 0.6)
    g.poly([(320, Y - 12), (320, 150), (300, 150), (300, Y + 12), (265, Y + 12), (265, Y - 12)], close=True, w=W * 0.6)
    g.poly([(140, Y - 12), (200, Y - 12), (200, Y + 12), (140, Y + 12)], close=True, w=W * 0.6)
    g.resistor(75, Y, 140, Y, 'R_1', side=1); g.resistor(200, Y, 265, Y, 'R_2', side=1)
    g.line(30, 145, 310, 145, w=1.2); g.text(110, 165, 'metre bridge wire', size=11)
    g.line(58, Y, 58, 20); g.line(58, 20, 152, 20); g.circle(170, 20, 13); g.text(170, 25, 'G'); g.line(188, 20, 282, 20); g.line(282, 20, 282, Y)
    g.line(170, Y, 170, 95); g.battery(170, 95, 170, 125, 'E', side=-1); g.line(170, 125, 170, 135); g.arrow(170, 135, 170, 145)
    g.text(176, 142, 'jockey', anchor='start', size=11)
    return g.svg()
Q(37, 'P2-3', 4, 'In a metre bridge experiment (see figure), the positions of the cell, E, and galvanometer, G, are interchanged. We shall observe in the galvanometer: [FIG:q037-00.png]',
  ['Only the left-sided deflection', 'There will be no deflection irrespective of the position of the jockey', 'Only the right-sided deflection', 'Both right-sided and left-sided deflection and at balance point, no deflection'],
  figsvg={'q037-00.png': f37()})
Q(38, 'P2-7', 4, 'The peak value of an alternating current is 5 A and frequency is 60 Hz. How long will the current, starting from zero, take to reach the peak value?', ['1/120 s', '1/60 s', '1/30 s', '1/240 s'])
def f39w():
    g = Fig(280, 90); g.line(20, 25, 260, 25); g.line(20, 65, 260, 65)
    g.path('M 130 25 A 12 20 0 0 1 130 65 A 12 20 0 0 1 130 25'); g.arrow(130, 45, 130, 27); g.text(137, 42, 'a', anchor='start', italic=True)
    g.arrow(30, 45, 95, 45); g.arrow(165, 45, 235, 45); g.text(240, 50, 'I', anchor='start', italic=True)
    return g.svg()
def bplot(kind):
    a = 0.38
    def fn(t):
        out = a * a / max(t, a) * 0.9 / a
        if t <= a: return {0: 0.9 * t / a, 1: 0, 2: 0.6 - 0.15 * math.sin(math.pi * t / a) + 0.3 * t / a, 3: 0.9 * (t / a) ** 2}[kind]
        return out
    def ex(g, X, Y):
        g.line(X(a), Y(0), X(a), Y(0.9), dash=True); g.line(X(0), Y(0.9), X(a), Y(0.9), dash=True); g.text(X(a), Y(0) + 15, 'a', italic=True); g.text(X(1) + 4, Y(0) + 15, 'r', italic=True)
        if kind == 1: g.line(X(0), Y(0), X(a), Y(0)); g.line(X(a), Y(0), X(a), Y(0.9))
    return sketch(fn if kind != 1 else (lambda t: None if t < a else fn(t)) and None, yl='B', xl='', extra=lambda g, X, Y: (ex(g, X, Y), g.curve(lambda t: (t, fn(t)), a if kind == 1 else 0, 1, X, Y)), origin='')
Q(39, 'P2-4', 1, 'The figure given below shows a long straight solid wire of circular cross-section of radius ‘a’ carrying steady current I. The current I is uniformly distributed across its cross-section. The plot which correctly represents the variation of magnetic field (B) with distance (r) from the axis of the conductor in the region is: [FIG:q039-00.png]',
  ['[FIG:q039-%s.png]' % c for c in 'abcd'], figsvg=dict([('q039-00.png', f39w())] + [('q039-%s.png' % c, bplot(i)) for i, c in enumerate('abcd')]))
Q(40, 'P2-14', 2, 'Two statements are given below:<br>A. When the forward bias voltage across a p-n junction diode increases above a certain threshold voltage, the diode current increases significantly.<br>B. This current is called reverse saturation current.<br>Choose the correct answer from the options given below:',
  ['Both Statements A and B are true', 'Statement A is true, but Statement B is false', 'Both Statements A and B are false', 'Statement A is false, but Statement B is true'])
Q(41, 'P2-1', 3, 'Which of the following statements are correct?<br>A. Inside a conductor, the electrostatic field is zero.<br>B. Electric field at the surface of a charged conductor does not depend on its surface charge density.<br>C. The interior of a charged conductor can have no excess charge in the static situation.<br>D. At the surface of a charged conductor, the electrostatic field must be normal to the surface at every point.<br>E. The electrostatic potential is zero everywhere inside a charged conductor.<br>Choose the correct answer from the options given below:',
  ['A, B and D only', 'A, C and E only', 'A, C and D only', 'C, D and E only'])
Q(42, 'P2-11', 3, "For a metal of work function 6.6 eV, which of the following wavelengths of incident radiation does <i>not</i> give rise to the photoelectric effect? (Take Planck's constant as 6.6 × 10" + P('−34') + ' J s)',
  ['100 nm', '150 nm', '200 nm', '50 nm'])
Q(43, 'P2-9', 2, 'In a concave lens, a ray of light emanating from the object parallel to the principal axis of the lens, after refraction:',
  ['passes through 2F, which is the radius of curvature of the lens.', 'appears to diverge from the first principal focus.', 'emerges parallel to the principal axis.', 'passes through the second principal focus.'])
Q(44, 'P1-9', 1, 'A submarine is designed to withstand an absolute pressure of 100 atm. How deep can it go below the water surface? (Consider the density of water = 1000 kg m' + P('−3') + ', 1 atm = 1 × 10' + P(5) + ' Pa and gravitational acceleration g = 10 m/s' + P(2) + ')',
  ['990 m', '9900 m', '99 m', '9000 m'])
Q(45, 'P2-8', 3, 'Match List I with List II:' + ML([('Microwave', 'Electrons in atoms emit light when they move from a higher energy level to a lower energy level'), ('Visible light', 'Radioactive decay of nucleus'), ('Gamma rays', 'Vibration of atoms and molecules'), ('Infra-red rays', 'Klystron valve or magnetron valve')],
  'List I (Electromagnetic wave)', 'List II (Production)', rom=('I', 'II', 'III', 'IV')) + 'Choose the correct answer from the options given below:',
  LO('III I II IV', 'III IV I II', 'IV I II III', 'IV III II I'))
RN = ('I', 'II', 'III', 'IV')
Q(46, 'C2-9', 2, 'Select the reagents that reduce nitriles to primary amines:<br>A. (i) LiAlH' + S(4) + '; (ii) H' + S(2) + 'O<br>B. Sn + HCl<br>C. H' + S(2) + '/Ni<br>D. Na(Hg)/C' + S(2) + 'H' + S(5) + 'OH<br>E. Br' + S(2) + '/aq. NaOH<br>Choose the correct answer from the options given below:',
  ['B, D and E only', 'A, C and D only', 'A, D and E only', 'A, B and C only'])
Q(47, 'C2-4', 4, 'Match List I with List II:' + ML([(chem('V2O5'), 'Preparation of ammonia from N' + S(2) + '/H' + S(2) + ' mixture'), ('Fe', 'Polymerisation of alkynes'), (chem('PdCl2'), 'Preparation of H' + S(2) + 'SO' + S(4) + ' from SO' + S(2)), ('Ni complex', 'Oxidation of ethyne to ethanal')],
  'List I (Transition metal/compound/complex)', 'List II (Catalytic Role)', rom=RN) + 'Choose the correct answer from the options given below:', LO('III IV I II', 'IV I III II', 'II I IV III', 'III I IV II'))
Q(48, 'C1-5', 3, 'Consider the following reaction:<br>2A(g) + B(g) → 2D(g)<br>ΔU° = −10 kJ mol' + P('−1') + ' and ΔS° = −44 J K' + P('−1') + ' at 298 K.<br>Identify the correct option with ΔG° for the reaction and spontaneity of the reaction at 298 K. (Given: R = 8.31 J mol' + P('−1') + ' K' + P('−1') + ')',
  ['−1.635 kJ mol' + P('−1') + ', spontaneous', '−0.63568 kJ mol' + P('−1') + ', spontaneous', '+0.63568 kJ mol' + P('−1') + ', non-spontaneous', '+1.635 kJ mol' + P('−1') + ', non-spontaneous'])
Q(49, 'C1-2', 3, "Match List I with List II:" + ML([("n = 2, <i>l</i> = 1", '3d'), ("n = 4, <i>l</i> = 0", '2p'), ("n = 5, <i>l</i> = 3", '4s'), ("n = 3, <i>l</i> = 2", '5f')], 'List I (Quantum Numbers)', 'List II (Orbital)', rom=RN) + 'Choose the correct answer from the options given below:',
  LO('IV II III I', 'II III I IV', 'II III IV I', 'I II III IV'))
Q(50, 'C1-6', 4, 'In a qualitative analysis, Bi' + P('3+') + ' is detected by appearance of precipitate of BiO(OH)(s). Calculate pH when the following equilibrium exists at 298 K:<br>BiO(OH)(s) ⇌ BiO' + P('+') + '(aq) + OH' + P('−') + '(aq), K = 4 × 10' + P('−10') + '<br>(Given: log 2 = 0.3010)',
  ['8.714', '4.699', '5.286', '9.301'])
Q(51, 'C2-10', 2, 'The correct statement with regard to the secondary structure of DNA/RNA is:',
  ['RNA possesses a single strand helix structure and contains thymine as one of the four bases.', 'DNA possesses a double strand helix structure and contains thymine as one of the four bases.',
   'RNA possesses a double strand helix structure and contains uracil as one of the four bases.', 'DNA possesses a single strand helix structure and contains uracil as one of the four bases.'])
Q(52, 'C1-8', 4, 'The pair of molecules that are metamers among the following is:',
  [chem('CH3CH2CH2OH') + ' and CH' + S(3) + '–CH(OH)–CH' + S(3), chem('CH3CH2CH2CH2CH3') + ' and (CH' + S(3) + ')' + S(2) + 'CHCH' + S(2) + 'CH' + S(3),
   'H' + S(3) + 'C–CO–CH' + S(3) + ' and H' + S(3) + 'C–CH' + S(2) + '–CHO', chem('CH3OCH2CH2CH3') + ' and ' + chem('CH3CH2OCH2CH3')])
Q(53, 'C2-5', 4, 'Match List I with List II:' + ML([('[Pt(NH' + S(3) + ')' + S(2) + 'Cl' + S(2) + ']', 'Optical'), ('[Co(en)' + S(3) + ']' + P('3+'), 'Solvate'), ('[Co(NH' + S(3) + ')' + S(5) + 'NO' + S(2) + ']Cl' + S(2), 'Geometrical'), ('[Cr(H' + S(2) + 'O)' + S(6) + ']Cl' + S(3), 'Linkage')],
  'List I (Complex)', 'List II (Type of isomerism)', rom=RN) + 'Choose the correct answer from the options given below:', LO('III I II IV', 'I III II IV', 'II IV III I', 'III I IV II'))
Q(54, 'C2-3', 2, 'Match List I with List II:' + ML([('Zero order', 'mol' + P('−1') + ' L s' + P('−1')), ('First order', 'mol' + P('−2') + ' L' + P(2) + ' s' + P('−1')), ('Second order', 's' + P('−1')), ('Third order', 'mol L' + P('−1') + ' s' + P('−1'))],
  'List I (Order of reaction)', 'List II (Unit of rate constant)', rom=RN) + 'Choose the correct answer from the options given below:', LO('IV II I III', 'IV III I II', 'IV III II I', 'I II III IV'))
Q(55, 'C1-8', 1, 'The correct IUPAC name of the following compound is:<br>CH' + S(3) + '–CH' + S(2) + '–CH(CH' + S(2) + 'CH' + S(3) + ')–CH' + S(2) + '–CH(CH' + S(3) + ')–CH' + S(2) + '–CH' + S(3),
  ['3-ethyl-5-methylheptane', '2,4-diethylhexane', '3-methyl-5-ethylheptane', '3,5-diethylhexane'])
Q(56, 'C1-2', 1, 'A bulb is rated at 150 watt, converting 8% energy into light. If energy of one photon is 4.42 × 10' + P('−19') + ' J, how many photons are emitted by the bulb per second?',
  [x + ' × 10' + P(19) for x in ('2.71', '4.06', '27.2', '1.35')])
Q(57, 'C1-9', 3, 'Methane reacts with steam at 1273 K in the presence of nickel catalyst to form:', ['CO and H' + S(2) + 'O', 'CO' + S(2) + ' and H' + S(2), 'CO and H' + S(2), 'CO' + S(2) + ' and H' + S(2) + 'O'])
Ph = 'C' + S(6) + 'H' + S(5); Tol = 'p-CH' + S(3) + 'C' + S(6) + 'H' + S(4)
Q(58, 'C2-8', 4, 'Compound P (C' + S(8) + 'H' + S(8) + 'O) gives a red orange precipitate with 2,4-DNP reagent and it does not reduce Fehling’s reagent. On drastic oxidation with chromic acid, P gives an aromatic product Q that produces effervescence on treating with aq. NaHCO' + S(3) + '. Compounds P and Q, respectively, are:',
  ['P = ' + Ph + 'COCH' + S(3) + '; Q = ' + Ph + 'COCOOH', 'P = ' + Tol + 'CHO; Q = ' + Tol + 'COOH', 'P = ' + Tol + 'CHO; Q = p-HOOC–C' + S(6) + 'H' + S(4) + '–COOH', 'P = ' + Ph + 'COCH' + S(3) + '; Q = ' + Ph + 'COOH'])
Q(59, 'C1-4', 2, 'Match List I with List II:' + ML([(chem('C2H4'), '3 σ bonds, 2 π bonds'), (chem('C2H2'), '3 σ bonds, one lone pair'), (chem('CH4'), '4 σ bonds'), (chem('NH3'), '5 σ bonds, 1 π bond')], 'List I', 'List II', rom=RN) + 'Choose the correct answer from the options given below:',
  LO('III IV II I', 'IV I III II', 'I II IV III', 'II III I IV'))
Q(60, 'C2-9', 1, 'The following two reactions give the same foul smelling product Z.<br>' + rx(chem('C2H5Cl'), 'X', 'Z') + '<br>' + rx(rx(chem('C2H5CONH2'), 'Br' + S(2) + ', NaOH', 'Y'), 'CHCl' + S(3) + '/ethanolic KOH, Δ', 'Z') + '<br>X and Z, respectively, are:',
  ['X = AgCN; Z = ' + chem('C2H5NC'), 'X = KCN; Z = ' + chem('C2H5CN'), 'X = AgCN; Z = ' + chem('C2H5CN'), 'X = KCN; Z = ' + chem('C2H5NC')])
Q(61, 'C1-1', 4, 'The number of hydrogen atoms present in 5.4 g of urea is: (Given: Molar mass of urea = 60 g mol' + P('−1') + ', N' + S('A') + ': 6.022 × 10' + P(23) + ' particles mol' + P('−1') + ')',
  ['1.084 × 10' + P(23), '1.084 × 10' + P(22), '2.168 × 10' + P(22), '2.168 × 10' + P(23)])
Q(62, 'PB', 4, 'Identify the <i>incorrect</i> statement from the following:', ['Nitrogen can form pπ–pπ multiple bonds with itself.', 'P(C' + S(2) + 'H' + S(5) + ')' + S(3) + ' and As(C' + S(6) + 'H' + S(5) + ')' + S(3) + ' form dπ–dπ bond with transition metals.',
  'Phosphorus, arsenic and antimony show catenation property.', 'Nitrogen can form dπ–pπ bond with oxygen.'])
Q(63, 'C2-5', 3, 'Which one of the following is an ambidentate ligand?', ['Ethane-1,2-diamine', 'Ethylenediaminetetraacetate ion', 'Thiocyanate', 'Oxalate'])
Q(64, 'C1-3', 1, 'The correct order of increasing metallic character of Na, Be, P, Mg and Si is:', [' &lt; '.join(x.split()) for x in ('P Si Be Mg Na', 'P Si Na Mg Be', 'P Mg Be Si Na', 'Be Si P Mg Na')])
Q(65, 'C2-7', 2, 'Match List I with List II:' + ML([('Cumene (C' + S(6) + 'H' + S(5) + 'CH(CH' + S(3) + ')' + S(2) + ') → Phenol', '(i) oleum; (ii) NaOH, Δ; (iii) H' + P('+')), (chem('CH3COOH') + ' → ' + chem('CH3CH2OH'), '(i) O' + S(2) + '; (ii) H' + S(3) + 'O' + P('+')),
      (chem('CH3CH2CH2OH') + ' → CH' + S(3) + '–CH(OH)–CH' + S(3), '(i) CH' + S(3) + 'OH, H' + P('+') + '; (ii) H' + S(2) + ', catalyst'), ('Benzene → Phenol', '(i) conc. H' + S(2) + 'SO' + S(4) + ', Δ; (ii) H' + P('+') + '/H' + S(2) + 'O')], 'List I', 'List II', rom=RN) + 'Choose the correct answer from the options given below:',
  LO('II III I IV', 'II III IV I', 'II IV III I', 'I III IV II'))
Q(66, 'C2-4', 4, 'Although +3 oxidation state is most common in lanthanoids, cerium still shows +4 oxidation state because:',
  ['After losing one more electron, it acquires 4f' + P(14) + ' electronic configuration.', 'Its nearest inert gas is Radon.', 'Its atomic number is 61.', 'After losing one more electron, it acquires 4f' + P(0) + ' electronic configuration.'])
Pr = chem('CH3CH2CH2')
Q(67, 'C2-6', 2, 'In the following reaction sequence, X and Z, respectively are:<br>' + Pr + '–OH + PCl' + S(5) + ' → ' + Pr + 'Cl + X + HCl<br>' + rx(rx(Pr + 'Cl', 'alc. KOH, Δ', 'Y'), 'HBr, (C' + S(6) + 'H' + S(5) + 'CO)' + S(2) + 'O' + S(2), 'Z'),
  ['X = POCl' + S(3) + '; Z = CH' + S(3) + '–CH(Br)–CH' + S(3), 'X = POCl' + S(3) + '; Z = ' + Pr + '–Br', 'X = H' + S(3) + 'PO' + S(3) + '; Z = CH' + S(3) + '–CH(Br)–CH' + S(3), 'X = H' + S(3) + 'PO' + S(3) + '; Z = ' + Pr + '–Br'])
Q(68, 'C2-5', 2, 'Match List I with List II:' + ML([('[PtCl' + S(2) + '(NH' + S(3) + ')' + S(2) + ']', 'Octahedral'), ('[Co(NH' + S(3) + ')' + S(6) + ']Cl' + S(3), 'Trigonal bipyramidal'), ('[NiCl' + S(4) + ']' + P('2−'), 'Square planar'), ('[Fe(CO)' + S(5) + ']', 'Tetrahedral')],
  'List I (Complex/ion)', 'List II (Shape/geometry)', rom=RN) + 'Choose the correct answer from the options given below:', LO('III IV I II', 'III I IV II', 'IV I III II', 'I III IV II'))
Q(69, 'PR', 2, 'The functional group that can be identified through phthalein dye test is:', ['Aldehyde', 'Phenolic', 'Carboxylic acid', 'Alcohol'])
Q(70, 'C1-8', 1, 'Two products X and Y are formed in the following reaction sequence.<br>' + rx(rx('Benzene + CH' + S(3) + 'Cl', 'Anhydr. AlCl' + S(3), 'W'), 'dil. HNO' + S(3) + ' + dil. H' + S(2) + 'SO' + S(4) + ', warm', 'X + Y') + '<br>The suitable method that can be used for the separation of products X and Y is:',
  ['Fractional distillation', 'Sublimation', 'Differential extraction', 'Continuous extraction'])
Q(71, 'C2-1', 1, 'Identify the correct statements:<br>A. The molality of 2.5 g of ethanoic acid (Molar mass: 60 g mol' + P('−1') + ') in 75 g of benzene solution is 0.556 m.<br>B. The molarity of a solution containing 5 g of NaOH (molar mass: 40 g mol' + P('−1') + ') in 450 mL of solution is 0.278 M at 298 K.<br>C. Aquatic species are more comfortable in cold water.<br>D. The solubility of gas increases with decrease in pressure.<br>E. For a binary mixture of A and B, the number of moles of A and B are n' + S('A') + ' and n' + S('B') + ' respectively. The mole fraction of B will be x' + S('B') + ' = n' + S('A') + '/(n' + S('A') + ' + n' + S('B') + ').<br>Choose the correct answer from the options given below:',
  ['A, B and C only', 'A and B only', 'A and C only', 'A, D and E only'])
Q(72, 'C1-8', 2, 'During Lassaigne’s test, the elements present in an organic compound are converted from:', ['ionic form to ionic form', 'covalent form to ionic form', 'covalent form to covalent form', 'ionic form to covalent form'])
Q(73, 'C2-2', 2, 'A solution of copper sulphate is electrolysed for 10 minutes with a current of 1.5 amperes. The mass of copper deposited at cathode is: (Given: Molar mass of Cu = 63 g mol' + P('−1') + '; 1 F = 96487 C mol' + P('−1') + ')',
  ['1.7018 g', '0.2938 g', '2.4036 g', '0.5876 g'])
Q(74, 'C1-5', 2, 'At a certain temperature, T (K), during a process, 500 J is absorbed by the system and work of 200 J is done by the system. Then change in internal energy of the system is:', ['400 J', '300 J', '700 J', '500 J'])
def f75():
    g = Fig(260, 170); ox, oy = 40, 140
    g.arrow(ox, oy, 230, oy); g.arrow(ox, oy, ox, 15); g.text(232, oy + 5, 'time', anchor='start', size=13)
    g.text(26, 80, '[R] concentration', size=12); g.el[-1] = g.el[-1].replace('<text ', '<text transform="rotate(-90 22 80)" ', 1)
    g.line(ox, 35, 200, 115); g.text(ox + 6, 30, '[R' + '_0]', anchor='start', size=13); g.text(130, 68, 'k = − slope', anchor='start', size=13)
    return g.svg()
Q(75, 'C2-3', 1, 'For a certain reaction R → Product, the plot of concentration [R] vs time has a negative slope as shown. The order of reaction is: [FIG:q075-00.png]', ['0', '1', '2', '2.5'], figsvg={'q075-00.png': f75()})
Q(76, 'C1-4', 1, 'Identify the correct statement about ClF' + S(3) + ' from the following options:', ['It has T-shaped geometry with two lone pairs on Cl atom.', 'It has T-shaped geometry with three lone pairs on Cl atom.',
  'It has a trigonal pyramidal geometry with two lone pairs on Cl atom.', 'It has a planar trigonal geometry with two lone pairs on Cl atom.'])
Q(77, 'PR', 3, 'In a test tube containing a salt, a few drops of dilute H' + S(2) + 'SO' + S(4) + ' was added, which gave colourless vapours having the smell of vinegar. The vapours turned the blue litmus paper red. Identify the correct anion from the following:',
  ['Sulphide, S' + P('2−'), 'Sulphate, SO' + S(4) + P('2−'), 'Acetate, CH' + S(3) + 'COO' + P('−'), 'Carbonate, CO' + S(3) + P('2−')])
Q(78, 'C1-6', 2, 'At 298 K, a certain buffer solution contains equal concentrations of X' + P('−') + ' and HX. K' + S('b') + ' for X' + P('−') + ' is 10' + P('−10') + '. What is the pH of this buffer solution?', ['2', '4', '6', '10'])
Q(79, 'C2-2', 4, 'Calculate emf of the half cell given below:<br>Pt(s) | H' + S(2) + '(g, 2 atm) | HCl (aq, 0.02 M)<br>E°' + S('H<sub>2</sub>/H<sup>+</sup>') + ' = 0 V (Given: 2.303 RT/F = 0.059, log 2 = 0.3010)', ['−0.109 V', '0.035 V', '−0.035 V', '0.109 V'])
Q(80, 'C2-4', 3, 'The calculated ‘spin-only’ magnetic moment of Ti' + P('2+') + ' (3d' + P(2) + ') is:', ['5.92 BM', '3.87 BM', '2.84 BM', '4.90 BM'])
Q(81, 'PB', 4, 'Identify the <i>incorrect</i> statement from the following:', ['Carbon has the ability to form pπ–pπ multiple bond with itself.', 'ECl' + S(3) + ' (E = B and Al) is a monomer when E = B and a dimer when E = Al.',
  'The order of catenation property of Group 14 elements is C &gt;&gt; Si &gt; Ge ≈ Sn.', 'Oxygen exhibits only −2 oxidation state.'])
def f82():
    g = Fig(220, 162); C, L, R = (110, 45), (45, 110), (175, 110)
    for d in (-4, 4): g.line(C[0] - 8 + d * 0.7, C[1] + 10 + d * 0.7, L[0] + 10 + d * 0.7, L[1] - 10 + d * 0.7)
    g.line(C[0] + 8, C[1] + 10, R[0] - 10, R[1] - 10)
    for (x, y), lbl in ((C, '1'), (L, '2'), (R, '3')): g.text(x, y + 6, 'O', size=18); g.circle(x + (0 if lbl == '1' else 0), y + (-30 if lbl == '1' else 30), 9, w=1.2); g.text(x, y + (-26 if lbl == '1' else 34), lbl, size=12)
    def pair(x, y, h=True):
        for d in (-3, 3): g.dot(x + (d if h else 0), y + (0 if h else d), 1.6)
    pair(C[0], C[1] - 13); pair(L[0] - 14, L[1] - 2, False); pair(L[0], L[1] + 14); pair(R[0] + 14, R[1] - 2, False); pair(R[0], R[1] + 14); pair(R[0], R[1] - 16)
    return g.svg()
Q(82, 'C1-4', 2, '[FIG:q082-00.png] The correct formal charges on oxygen atoms numbered 2, 1 and 3 respectively are:', ['−1, 0, +1', '0, +1, −1', '0, 0, 0', '+1, 0, −1'], figsvg={'q082-00.png': f82()})
Q(83, 'PR', 4, 'Phenolphthalein is used as an indicator for the titration of sodium hydroxide solution against a standard solution of oxalic acid. The colour change that is observed at an alkaline pH close to the equivalence point during this titration is:',
  ['pinkish red to yellow', 'yellow to pinkish red', 'pink to colourless', 'colourless to pink'])
dm = ' dm' + P(3)
Q(84, 'C1-1', 2, 'When 1 dm' + P(3) + ' of CO' + S(2) + ' gas is passed over hot coke, the volume of gaseous mixture after complete reaction at STP becomes 1.4 dm' + P(3) + '. The composition of the gaseous mixture at STP is:',
  ['%s%s of CO, %s%s of CO%s' % (a, dm, b, dm, S(2)) for a, b in (('0.8', '0.8'), ('0.8', '0.6'), ('0.6', '0.8'), ('0.6', '0.4'))])
Q(85, 'C2-9', 3, 'The major product Z formed in the following sequence of reactions is:<br>' + rx(rx(rx(chem('C2H6'), 'Cl' + S(2) + ', UV light', 'X (monochlorinated product)'), 'NH' + S(3), 'Y'), '(i) NaNO' + S(2) + ', HCl; (ii) H' + S(2) + 'O', 'Z'),
  [chem('C2H5NO2'), chem('C2H5') + '–N=N–OH', chem('C2H5OH'), chem('C2H5NH2')])
Q(86, 'C2-3', 1, 'Given below is an expression for the rate constant of a first order reaction occurring at a certain temperature, T (K).<br><i>ln</i> k = 14.34 − (1.25 × 10' + P(4) + ')/T<br>The energy of activation in kcal mol' + P('−1') + ' for the reaction is: (Given: k in s' + P('−1') + ', R = 1.987 cal mol' + P('−1') + ' K' + P('−1') + ')',
  ['24.84', '14.34', '18.63', '12.42'])
Q(87, 'C1-6', 2, 'Given below are certain reactions. Identify the reaction for which K' + S('p') + ' ≠ K' + S('c') + '.',
  ['H' + S(2) + 'O(g) + CO(g) ⇌ H' + S(2) + '(g) + CO' + S(2) + '(g)', 'N' + S(2) + '(g) + 3H' + S(2) + '(g) ⇌ 2NH' + S(3) + '(g)', 'H' + S(2) + '(g) + I' + S(2) + '(g) ⇌ 2HI(g)', 'N' + S(2) + '(g) + O' + S(2) + '(g) ⇌ 2NO(g)'])
Q(88, 'C1-3', 1, 'Identify the <i>incorrect</i> statement from the following:', ['The largest and the smallest species among Mg, Mg' + P('2+') + ', Al and Al' + P('3+') + ' are Al and Mg' + P('2+') + ', respectively.',
  'The IUPAC name of the element with atomic number 107 is Unnilseptium.', 'The similarity in behaviour of Li with Mg is referred to as ‘diagonal relationship’.', 'The oxidation state and covalency of Al in [AlCl(H' + S(2) + 'O)' + S(5) + ']' + P('2+') + ' are 3 and 6 respectively.'])
Q(89, 'C2-1', 2, 'Mixture of chloroform and acetone forms a solution with negative deviation from Raoult’s law due to:', ['increase in escaping tendency of molecules of each component.', 'formation of hydrogen bonding between acetone and chloroform.',
  'stronger intermolecular forces between chloroform molecules than those between chloroform and acetone molecules.', 'repulsive forces.'])
Q(90, 'C2-6', 3, 'The number of chlorine atoms present in the organic products X and Y of the following reactions, respectively, are:<br>' + rx('Benzene + 6Cl' + S(2), 'Anhydr. AlCl' + S(3) + ', dark, cold', 'X') + '<br>' + rx('Benzene + 3Cl' + S(2), 'UV, 500 K', 'Y'),
  ['3 and 3', '6 and 3', '6 and 6', '3 and 6'])
CO = 'Choose the correct answer from the options given below:'
Q(91, 'B1-5', 4, 'In angiosperms, root hairs arise from which one of the following regions of the root?', ['The root cap zone', 'The region of meristematic activity', 'The region of elongation', 'The region of maturation'])
Q(92, 'B1-3', 2, 'In which one of the following, the ovules are <i>not</i> enclosed by an ovary wall and remain exposed?', [I('Funaria'), I('Pinus'), I('Selaginella'), I('Wolffia')])
Q(93, 'B2-5', 3, 'In the <i>lac</i> operon, the <i>z</i> gene codes for:', ['permease', 'transacetylase', 'beta-galactosidase', 'the repressor of <i>lac</i> operon'])
Q(94, 'B2-13', 3, 'Exploring molecular, genetic and species-level diversity for products of economic importance is called:', ['Biofortification', 'Bioremediation', 'Bioprospecting', 'Biomagnification'])
Q(95, 'B2-9', 1, 'Match List I with List II:' + ML([('Genetically modified organism', I('Agrobacterium tumefaciens')), ('Thermostable DNA polymerase', 'Bt cotton'), ('Ti plasmid', I('Thermus aquaticus')), ('pBR322', I('Escherichia coli'))], 'List I', 'List II', rom=RN) + CO,
  LO('II III I IV', 'II I IV III', 'I IV III II', 'I II IV III'))
Q(96, 'B2-12', 1, 'Match List I with List II:' + ML([('Productivity', 'Gross primary productivity minus respiration losses'), ('Net primary productivity', 'Rate of formation of new organic matter by consumers'), ('Gross primary productivity', 'Rate of biomass production'), ('Secondary productivity', 'Rate of production of organic matter during photosynthesis')], 'List I', 'List II', rom=RN) + CO,
  LO('III I IV II', 'I II III IV', 'I III IV II', 'III I II IV'))
Q(97, 'B2-13', 3, 'Since the origin and diversification of life on Earth, there have been five episodes of mass extinction of species. How is the sixth extinction, which is in progress, different from the previous episodes?',
  ['The present net species extinction rate is zero.', 'The current species extinction rate is nearly 10 times faster than that in previous episodes.', 'The present species extinction rates are 100 to 1000 times faster than in the pre-human times.', 'The current species extinction rates are far lower than those in previous episodes.'])
Q(98, 'B1-9', 1, 'Alpha-helix is found in which level of protein structure?', ['Secondary structure', 'Tertiary structure', 'Primary structure', 'Quaternary structure'])
Q(99, 'B1-6', 4, 'The main function of bulliform cells in grasses is:', ['to make the leaf impermeable to fungal spores.', 'to transport water.', 'to perform photosynthesis.', 'to minimize water loss during water stress.'])
Q(100, 'B2-9', 4, 'Identify the correct sequence of steps in each cycle of Polymerase Chain Reaction:', [' → '.join(x.split()) for x in ('Extension Annealing Denaturation', 'Annealing Denaturation Extension', 'Denaturation Extension Annealing', 'Denaturation Annealing Extension')])
Q(101, 'B1-10', 4, 'Match List I with List II:' + ML([('G' + S(1) + ' phase', 'Actual cell division occurs'), ('S phase', 'Cell is metabolically active and continuously grows but does not replicate its DNA'), ('G' + S(2) + ' phase', 'Synthesis of DNA occurs and the amount of DNA per cell doubles'), ('M phase', 'Proteins are synthesized while cell growth continues')],
  'List I (Phase of cell cycle)', 'List II (Activity)', rom=RN) + CO, LO('IV I II III', 'I II III IV', 'III IV I II', 'II III IV I'))
Q(102, 'B2-13', 2, 'Which of the following statements are correct?<br>A. The Amazon rainforest being cut and cleared for cultivation of soyabeans is an example of habitat loss.<br>B. Steller’s sea cow and passenger pigeon became extinct due to over-exploitation by humans.<br>C. The Nile perch introduced into Lake Victoria in East Africa helped in population growth of cichlid fish in the lake.<br>D. Water hyacinth is an invasive species.<br>E. When a species becomes extinct, the plant and animal species associated with it are not affected.<br>' + CO,
  ['A, B and E only', 'A, B and D only', 'C, D and E only', 'B, C and D only'])
Q(103, 'B2-5', 4, 'Which of the following statements are correct with reference to a transcription unit?<br>A. A transcription unit in DNA is defined primarily by three regions: promoter, structural gene and terminator.<br>B. The promoter is said to be located towards the 5′-end of the structural gene.<br>C. The promoter is a DNA sequence that provides binding site for RNA polymerase.<br>D. The promoter defines the template and coding strands.<br>E. The terminator is located towards the 3′-end of the coding strand and it defines the end of the process of transcription.<br>' + CO,
  ['A, B, C and D only', 'A, C, D and E only', 'B, C, D and E only', 'A, B, C, D and E'])
Q(104, 'B1-1', 4, 'Which one of the following statements is <i>not</i> true about the universal rules of binomial nomenclature?', ['Biological names are generally in Latin.', 'Both the words in a biological name, when handwritten, are separately underlined or printed in italics.',
  'The specific epithet in the biological name starts with a small letter.', 'The first word in the biological name represents the specific epithet, while the second component denotes the genus.'])
Q(105, 'B2-12', 2, 'Match List I with List II:' + ML([('Decomposition', 'Accumulation of dark coloured amorphous colloidal substance'), ('Detritus', 'Release of inorganic nutrients by the activity of microbes in soil'), ('Mineralisation', 'Breaking down of complex organic matter into inorganic substances'), ('Humification', 'Dead remains of plants and animals including fecal matter')], 'List I', 'List II', rom=RN) + CO,
  LO('IV III I II', 'III IV II I', 'I II III IV', 'III II I IV'))
Q(106, 'B1-8', 3, 'Which one of the following is the site for active ribosomal RNA synthesis?', ['Centrosome', 'Chromatin', 'Nucleolus', 'Kinetochore'])
Q(107, 'B1-12', 1, '2(C' + S(51) + 'H' + S(98) + 'O' + S(6) + ') + 145 O' + S(2) + ' → 102 CO' + S(2) + ' + 98 H' + S(2) + 'O + energy<br>The Respiratory Quotient (RQ) of a biomolecule used for respiration, as per the above equation, would be:', ['Between 0.5 and 0.95', 'Less than 0.5', '1.0', 'Between 1.25 and 2'])
Q(108, 'B2-4', 1, 'Match List I with List II:' + ML([('Incomplete dominance', 'Human skin colour'), ('Co-dominance', 'Inheritance of flower colour in <i>Antirrhinum</i> sp.'), ('Pleiotropy', 'Phenylketonuria disease in humans'), ('Polygenic inheritance', 'ABO blood groups')], 'List I', 'List II', rom=RN) + CO,
  LO('II IV III I', 'I III II IV', 'I IV III II', 'II I III IV'))
Q(109, 'B2-5', 3, 'Arrange the following steps of DNA fingerprinting in a correct sequence.<br>A. Isolation of DNA and its digestion by restriction endonucleases.<br>B. Hybridisation using a labelled VNTR probe.<br>C. Transferring of separated DNA fragments to synthetic membranes.<br>D. Detection of hybridised DNA fragments by autoradiography.<br>E. Separation of DNA fragments by electrophoresis.<br>' + CO,
  ['A, B, D, C, E', 'A, D, B, E, C', 'A, E, C, B, D', 'A, E, B, C, D'])
Q(110, 'B2-5', 1, 'Which of the following statements are correct with reference to packaging of DNA helix?<br>A. Histones are organized to form a unit of eight molecules called histone octamer.<br>B. Histones are negatively charged basic proteins.<br>C. Histones are rich in the basic amino acid residues – lysine and arginine.<br>D. The positively charged DNA is wrapped around the histone octamer to form nucleosome.<br>E. The packaging of chromatin at higher levels requires an additional set of proteins called non-histone chromosomal proteins.<br>' + CO,
  ['A, C and E only', 'B, D and E only', 'C, D and E only', 'A, B and D only'])
Q(111, 'B1-11', 4, 'Find the <i>incorrect</i> statement(s) about photosynthesis from the following:<br>A. The water splitting complex is associated with PS I.<br>B. C' + S(4) + ' plants use the C' + S(3) + ' pathway of CO' + S(2) + ' fixation as the main biosynthetic pathway.<br>C. In C' + S(4) + ' plants, photorespiration does not occur.<br>D. C' + S(3) + ' plants exhibit ‘Kranz’ anatomy.<br>E. ATP synthesis in chloroplast occurs through chemiosmosis.<br>Choose the answer from the options given below:',
  ['B and C only', 'B only', 'B and E only', 'A and D only'])
Q(112, 'B2-10', 1, 'Arrange the following steps of somatic hybridisation in a correct sequence.<br>A. Digestion of cell walls.<br>B. Isolation of naked protoplasts.<br>C. Fusion of protoplasts to get hybrid protoplast.<br>D. Isolation of single cells from two different varieties of plants.<br>E. Growing of hybrid protoplast to form a new plant.<br>' + CO,
  ['D, A, B, C, E', 'E, B, A, D, C', 'D, B, A, E, C', 'E, A, B, C, D'])
Q(113, 'B1-6', 3, 'Match List I with List II:' + ML([('Conjunctive tissue', 'Specialised cells in the vicinity of guard cells'), ('Casparian strips', 'Endodermal cells rich in starch'), ('Subsidiary cells', 'Tissue between xylem and phloem'), ('Starch sheath', 'Endodermal cells with suberin deposition')], 'List I', 'List II', rom=RN) + CO,
  LO('IV III I II', 'III IV II I', 'III IV I II', 'IV III II I'))
Q(114, 'B1-13', 4, 'Which one of the following is <i>not</i> a characteristic of plant cells in the phase of elongation?', ['New cell wall deposition', 'Cell enlargement', 'Increased vacuolation', 'Large conspicuous nuclei'])
Q(115, 'B1-13', 1, 'Match List I with List II:' + ML([('2,4-D', 'Brewing industry'), ('GA' + S(3), 'Stimulation of stomatal closure'), ('Kinetin', 'Herbicide'), ('ABA', 'Nutrient mobilisation')], 'List I (Growth Regulator)', 'List II (Function/Effect)', rom=RN) + CO,
  LO('III I IV II', 'IV III II I', 'I IV III II', 'I II IV III'))
Q(116, 'B1-11', 3, 'The enzyme required for carboxylation in the Calvin cycle is:', ['Hexokinase', 'PEP carboxylase', 'RuBP carboxylase – oxygenase', 'Carboxypeptidase'])
Q(117, 'B1-11', 1, 'How many ATP and NADPH molecules are required to make one molecule of glucose through the Calvin pathway?', ['18 ATP and 12 NADPH', '12 ATP and 18 NADPH', '24 ATP and 18 NADPH', '6 ATP and 12 NADPH'])
G2 = '<u>G</u>' + S('(2)'); epi = lambda s: '<span class="epi">' + s + '</span>'
Q(118, 'B1-5', 2, 'Which of the following floral formula is the correct floral formula of Solanaceae family?',
  ['⊕ ⚥ K' + S('(5)') + ' C' + S('(5)') + ' A' + S(5) + ' ' + G2, '⊕ ⚥ K' + S('(5)') + ' ' + epi('C' + S('(5)') + ' A' + S(5)) + ' ' + G2, '⊕ ⚥ K' + S(5) + ' C' + S(5) + ' A' + S(5) + ' ' + G2, '⊕ ⚥ K' + S(5) + ' ' + epi('C' + S('(5)') + ' A' + S(5)) + ' ' + G2])
Q(119, 'B2-13', 1, 'Which of the following is an <i>in situ</i> conservation method?', ['Sacred Groves', 'Wildlife Safari Parks', 'Botanical Gardens', 'Seed Banks'])
Q(120, 'B2-9', 4, 'Which of the following statements are <i>not</i> true regarding restriction endonucleases?<br>A. They are called molecular scissors.<br>B. These are the enzymes responsible for restricting the growth of bacteriophages in <i>E. coli</i>.<br>C. They cut the DNA only at the centre of the palindromic sites.<br>D. They remove nucleotides only from the ends of DNA fragments.<br>E. They recognise specific palindromic base-pair sequences.<br>Choose the answer from the options given below:',
  ['A and B only', 'A and E only', 'D and E only', 'C and D only'])
Q(121, 'B1-5', 4, 'In racemose inflorescence, ________.', ['the main axis terminates in a flower', 'flowers are solitary', 'the growth is limited', 'flowers are borne in an acropetal succession'])
Q(122, 'B2-1', 2, 'Arrange the following in the correct developmental sequence related to microsporogenesis:<br>A. Microspore tetrads<br>B. Sporogenous tissue<br>C. Pollen grains<br>D. Pollen mother cells<br>' + CO, ['D, A, C, B', 'B, D, A, C', 'B, D, C, A', 'A, D, C, B'])
Q(123, 'B1-9', 2, 'Identify the correct statements about biomolecules.<br>A. Lipids are generally water soluble.<br>B. Proteins are polypeptides.<br>C. Polysaccharides are long chains of sugars.<br>D. Adenine and guanine are substituted pyrimidines.<br>E. Almost all enzymes are proteins.<br>' + CO, ['B, D and E only', 'B, C and E only', 'A, B and C only', 'C, D and E only'])
Q(124, 'B2-4', 1, 'Which of the following statements are true with reference to the sex-determination in honeybees?<br>A. An offspring formed from the union of a sperm and an egg, develops as a female (queen or worker).<br>B. An unfertilized egg develops as a male by parthenogenesis.<br>C. A male has half the number of chromosomes than that of a female.<br>D. Males produce sperms by meiosis.<br>E. Honeybees have a haplodiploid sex-determination system.<br>' + CO,
  ['A, B, C and E only', 'B, C, D and E only', 'A, B, C and D only', 'A, B, D and E only'])
Q(125, 'B1-13', 4, 'Heterophyllous development in response to environment is an example of which of the following phenomena?', ['Redifferentiation', 'Elasticity', 'Dedifferentiation', 'Plasticity'])
Q(126, 'B1-9', 3, 'Which of the following statements are correct regarding amino acids?<br>A. They are substituted methanes.<br>B. Serine is an aromatic amino acid.<br>C. Valine is a neutral amino acid.<br>D. Lysine is an acidic amino acid.<br>' + CO, ['C and D only', 'B and C only', 'A and C only', 'A and B only'])
Q(127, 'B2-13', 3, '“The Evil Quartet” of biodiversity loss includes which of the following?', ['Over-exploitation; Alien species invasions; Air pollution; Co-extinctions', 'Habitat loss and fragmentation; Air pollution; Water pollution; Co-extinctions',
  'Habitat loss and fragmentation; Over-exploitation; Alien species invasions; Co-extinctions', 'Over-exploitation; Alien species invasions; Soil pollution; Co-extinctions'])
Q(128, 'B1-12', 3, 'Match List I with List II:' + ML([('Glycolysis', 'Inner mitochondrial membrane'), ('ETS', 'Mitochondrial matrix'), ('Accumulation of protons', 'Cytoplasm'), ('Krebs’ cycle', 'Intermembrane space')], 'List I (Process)', 'List II (Location)', rom=RN) + CO,
  LO('IV II I III', 'II III IV I', 'III I IV II', 'I IV III II'))
Q(129, 'B2-1', 4, 'Which one of the following is a triploid cell?', ['Synergid', 'Central cell', 'Zygote', 'Primary endosperm cell'])
Q(130, 'B2-1', 2, 'Which one of the following types of pollination brings genetically different types of pollen grains to the stigma?', ['Autogamy', 'Xenogamy', 'Geitonogamy', 'Cleistogamy'])
Q(131, 'B1-5', 1, 'Match List I with List II:' + ML([('Marginal', 'Mustard'), ('Axile', 'Pea'), ('Parietal', 'Marigold'), ('Basal', 'Lemon')], 'List I (Placentation)', 'List II (Example)', rom=RN) + CO, LO('II IV I III', 'I III II IV', 'III I IV II', 'IV II I III'))
Q(132, 'B1-2', 3, 'The main criteria used for Five Kingdom Classification proposed by R.H. Whittaker (1969) included:<br>A. Cell structure<br>B. Body organization<br>C. Presence of flagellum<br>D. Reproduction<br>E. Phylogenetic relationships<br>' + CO, ['A, B, C, D and E', 'B, C and D only', 'A, B, D and E only', 'A, B and E only'])
Q(133, 'B1-9', 1, 'Match List I with List II:' + ML([('Trypsin', 'Intercellular ground substance'), ('Morphine', 'Lectin'), ('Concanavalin A', 'Enzyme'), ('Collagen', 'Alkaloid')], 'List I', 'List II', rom=RN) + CO, LO('III IV II I', 'I II III IV', 'IV III II I', 'III II IV I'))
Q(134, 'B2-9', 2, 'Which of the following statements are correct with respect to DNA separation, isolation and visualization?<br>A. The cutting of DNA is done by molecular scissors.<br>B. The DNA fragments separate according to their size in an agarose gel, upon electrophoresis.<br>C. The separated DNA fragments can be seen without staining when exposed to UV light.<br>D. The separated DNA fragments, when stained with ethidium bromide, can be seen in visible light.<br>' + CO, ['B and D only', 'A and B only', 'B and C only', 'A and D only'])
Q(135, 'B2-4', 2, 'Which one of the following disorders is caused by the substitution of Glutamic acid (Glu) by Valine (Val) at the sixth position of the beta globin chain of the haemoglobin molecule?', ['Thalassemia', 'Sickle-cell anaemia', 'Phenylketonuria', 'Haemophilia'])
Q(136, 'B1-19', 3, 'Match List I with List II:' + ML([('Cortisol', 'Stimulates the formation of alveoli in mammary glands'), ('Aldosterone', 'Produces anti-inflammatory reactions'), ('Cholecystokinin', 'Stimulates reabsorption of Na' + P('+') + ' and water from renal tubule'), ('Progesterone', 'Stimulates secretion of pancreatic enzymes and bile juice')], 'List I', 'List II', rom=RN) + CO,
  LO('III II IV I', 'IV II I III', 'II III IV I', 'II III I IV'))
Q(137, 'B1-16', 4, 'Arrange the following events occurring in Renin-Angiotensin mechanism in the correct order:<br>A. Increase in blood pressure and Glomerular filtration rate.<br>B. Reabsorption of Na' + P('+') + ' and water from distal parts of tubule due to Aldosterone.<br>C. Fall in Glomerular filtration rate.<br>D. Vasoconstriction by Angiotensin II and release of Aldosterone.<br>E. Renin converts Angiotensinogen into Angiotensin I, followed by Angiotensin II.<br>' + CO,
  ['A, C, E, B, D', 'C, A, B, D, E', 'A, D, B, E, C', 'C, E, D, B, A'])
Q(138, 'B1-14', 3, 'In humans, respiration occurs in the following steps. Arrange these steps in the correct order.<br>A. Diffusion of O' + S(2) + ' and CO' + S(2) + ' between blood and tissues<br>B. Diffusion of O' + S(2) + ' and CO' + S(2) + ' across alveolar membrane<br>C. Pulmonary ventilation by which atmospheric air is drawn in and CO' + S(2) + ' rich alveolar air is released out<br>D. Cellular respiration<br>E. Transport of gases by the blood<br>' + CO,
  ['A, B, C, D, E', 'E, A, C, D, B', 'C, B, E, A, D', 'C, A, B, E, D'])
Q(139, 'B2-7', 1, 'The following are the stages of life cycle of <i>Plasmodium</i>. Arrange the stages in the proper order.<br>A. The parasites reproduce asexually in RBCs, bursting the cells.<br>B. The parasites reproduce asexually in liver cells, bursting the cells and releasing into blood.<br>C. Gametocytes develop in RBCs.<br>D. Sporozoites reach the liver through the blood.<br>E. Female mosquito injects sporozoites into humans during bite.<br>' + CO,
  ['E, D, B, A, C', 'A, B, C, D, E', 'C, A, B, D, E', 'E, C, D, B, A'])
Q(140, 'B2-9', 3, 'Insertion of a foreign DNA at BamHI site in an <i>E. coli</i> cloning vector pBR322 results in the loss of antibiotic resistance towards:', ['Ampicillin and tetracycline', 'Ampicillin', 'Tetracycline', 'Gentamycin'])
Q(141, 'B1-9', 3, 'The following reaction depicts the activity of a particular class of enzymes:<br>X–C–C–Y (Substrate) —E→ X–Y (Product) + C=C (Product)<br>(X and Y are attached to the two carbon atoms of the substrate)<br>Identify the enzyme class ‘E’ from the following options:', ['Transferases', 'Isomerases', 'Lyases', 'Ligases'])
Q(142, 'B1-18', 4, 'The specific receptors for neurotransmitters in a synapse are present on ________.', ['Schwann cell', 'Pre-synaptic membrane', 'Myelin sheath', 'Post-synaptic membrane'])
Q(143, 'B2-4', 1, 'What is the probability of having children with ‘O’ blood group, where both mother and father are heterozygous for ‘A’ and ‘B’ blood group, respectively?', ['25%', '0%', '75%', '50%'])
Q(144, 'B1-14', 1, 'Match List I with List II:' + ML([('ERV (Expiratory Reserve Volume)', '2500 – 3000 mL'), ('RV (Residual Volume)', '500 mL'), ('IRV (Inspiratory Reserve Volume)', '1000 – 1100 mL'), ('TV (Tidal Volume)', '1100 – 1200 mL')], 'List I (Respiratory Volume)', 'List II (Capacity in mL)', rom=RN) + CO,
  LO('III IV I II', 'III I IV II', 'I III II IV', 'I II III IV'))
Q(145, 'B2-6', 3, 'Which of the following is <i>not</i> an example of convergent evolution?', ['Flippers of penguins and dolphins', 'Eyes of octopuses and mammals', 'Fore limbs of whales and bats', 'Wings of butterflies and birds'])
Q(146, 'B1-7', 4, 'Male frogs can be distinguished from female frogs due to the presence of:<br>A. Bulging eyes<br>B. Vocal sacs<br>C. Webbed digits in feet<br>D. Copulatory pad on first digit of fore limbs<br>E. Olive green-coloured skin with dark irregular spots<br>' + CO, ['B and C only', 'C and E only', 'A and B only', 'B and D only'])
Q(147, 'B1-4', 2, 'A group of researchers procured some fish-like animals and upon investigation the following characters were observed:<br>A. Endoskeleton was made of cartilage.<br>B. Ectoparasitic; as they were found attached on fish skin with their circular sucking mouth.<br>C. Paired fins and scales were absent, but 7 pairs of gill slits were present.<br>Which of the following species of animals did they consider to fit best with these characters?',
  [I('Scoliodon') + ' sp.', I('Petromyzon') + ' sp.', I('Exocoetus') + ' sp.', I('Branchiostoma') + ' sp.'])
Q(148, 'B2-6', 4, 'Match List I with List II with respect to chronology of evolution of life forms:' + ML([('About 65 mya', 'Jawless fish probably evolved'), ('About 500 mya', 'The dinosaurs suddenly disappeared from the earth'), ('About 350 mya', 'Seaweeds and few plants probably existed'), ('About 320 mya', 'Invertebrates were formed and became active')], 'List I', 'List II', rom=RN) + CO,
  LO('III IV I II', 'I II III IV', 'II IV III I', 'II IV I III'))
Q(149, 'B2-3', 1, 'Match List I with List II:' + ML([('Progestasert', 'Barrier made of rubber used by females'), ('Multiload 375', 'Oral contraceptive'), ('Diaphragm', 'Hormone releasing IUD'), ('Saheli', 'Copper releasing IUD')], 'List I', 'List II', rom=RN) + CO,
  LO('III IV I II', 'IV II I III', 'IV III I II', 'III IV II I'))
cu = '/cu.mm'
Q(150, 'B1-15', 2, 'The WBC count of a person’s blood sample is 8000/cu.mm. How many eosinophils and lymphocytes would be in the same blood sample approximately?',
  ['%s%s and %s%s, respectively' % (a, cu, b, cu) for a, b in (('300 – 500', '1200 – 1500'), ('160 – 240', '1600 – 2000'), ('300 – 500', '500 – 700'), ('100 – 120', '160 – 200'))])
Q(151, 'B2-7', 3, 'Match List I with List II:' + ML([('Nicotine', 'Causes sense of euphoria and increased energy'), ('Morphine', 'Stimulates adrenal gland to release catecholamines into blood circulation'), ('Heroin', 'Effective sedative and painkiller'), ('Cocaine', 'A depressant; slows down body function')], 'List I (Drug)', 'List II (Effect)', rom=RN) + CO,
  LO('III II IV I', 'II III I IV', 'II III IV I', 'III II I IV'))
Q(152, 'B2-10', 1, 'The human protein named α-1-antitrypsin, obtained from transgenic animals, is used for the treatment of ________.', ['Emphysema', 'Alzheimer’s disease', 'Rheumatoid arthritis', 'Cystic fibrosis'])
Q(153, 'B1-4', 4, 'Select the set of fishes which belong to the class Osteichthyes:', ['Devil fish, Cuttlefish and Hagfish', 'Saw fish, Fighting fish and Dog fish', 'Starfish, Hagfish and Cuttlefish', 'Flying fish, Angel fish and Fighting fish'])
Q(154, 'B1-4', 2, 'Select the <i>incorrect</i> statements from the following:<br>A. Digestive system in Platyhelminthes is incomplete.<br>B. Bilateral symmetry is a characteristic feature of adult Echinoderms.<br>C. Pseudocoelom is possessed by Aschelminthes.<br>D. Notochord is persistent throughout life in the class Chondrichthyes.<br>E. Members of class Reptilia maintain a constant body temperature.<br>Choose the answer from the options given below:',
  ['A and C only', 'B and E only', 'C and D only', 'B and D only'])
Q(155, 'B1-8', 1, 'Non-membrane bound cell organelles found in both prokaryotic and eukaryotic cells are ________.', ['Ribosomes', 'Lysosomes', 'Centrosomes', 'Mitochondria'])
d = '<i>dN/dt</i> = rN'
Q(156, 'B2-11', 2, 'Which of the following equations depicts Verhulst-Pearl logistic population growth?', [d + '((K + N)/K)', d + '((K − N)/K)', d + '((K − N)/N)', d + '(K/(K − N))'])
rh = lambda s: 'Rh' + P(s + 've')
Q(157, 'B2-4', 3, 'Select the <i>incorrect</i> statements with reference to Rh grouping.<br>A. Erythroblastosis foetalis is a condition observed having foetus with ' + rh('−') + ' blood and mother with ' + rh('+') + ' blood.<br>B. Rh antigen is observed on RBCs in the majority of human beings.<br>C. Before blood transfusion, Rh group should also be matched.<br>D. Rh incompatibility is observed when a pregnant mother is ' + rh('−') + ' and the foetus is ' + rh('+') + '.<br>E. Erythroblastosis foetalis can be avoided by administering anti-Rh antibodies to the mother immediately after the delivery of the second child.<br>Choose the answer from the options given below:',
  ['C and D only', 'A and B only', 'A and E only', 'B and C only'])
Q(158, 'B2-8', 4, 'Match List I with List II:' + ML([('Streptokinase', 'Immunosuppressive agent'), ('Statins', 'Removal of clots from the blood vessels'), ('Lipases', 'Blood cholesterol-lowering agent'), ('Cyclosporin A', 'Detergent formulations')], 'List I (Bioactive molecules)', 'List II (Importance)', rom=RN) + CO,
  LO('II III I IV', 'IV III II I', 'III II IV I', 'II III IV I'))
Q(159, 'B1-4', 1, 'Match List I with List II:' + ML([('Molluscs', 'Pulmonary respiration only'), ('Reptiles', 'Branchial respiration'), ('Adult amphibians', 'Cellular respiration'), (I('Amoeba'), 'Pulmonary and Cutaneous respiration')], 'List I', 'List II', rom=RN) + CO,
  LO('II I IV III', 'I II IV III', 'II I III IV', 'III II I IV'))
Q(160, 'B2-4', 1, 'The sixth mutant codon of beta globin gene causing polymerization of Haemoglobin and change in RBC shape is ________.', ['GUG', 'AUG', 'GAG', 'CAG'])
Ca = 'Ca' + P('++')
Q(161, 'B1-17', 4, 'Choose the correct statements regarding muscle contraction.<br>A. A motor neuron carries a signal sent by the Central Nervous System (CNS) to the sarcolemma of the muscle fibre.<br>B. The neural signal generates an action potential which causes the release of ' + Ca + ' into sarcoplasm.<br>C. Increase in ' + Ca + ' inactivates the actin for breaking cross bridges.<br>D. Actin binds to the myosin head to form a cross bridge.<br>E. Shortening of sarcomere takes place, by pulling actin filaments towards the centre of ‘A’ band.<br>' + CO,
  ['C and D only', 'A and B only', 'C and E only', 'A, B, D and E only'])
Q(162, 'B1-17', 2, 'Which of the following statements are correct with reference to human endoskeleton?<br>A. Human skull is monocondylic.<br>B. The joint between any two adjoining vertebrae is a cartilaginous joint.<br>C. In human beings, the number of cervical vertebrae is seven.<br>D. All ribs except the last 2 pairs are bicephalic.<br>E. The occipital bone of skull is articulated with atlas vertebra.<br>' + CO,
  ['B and E only', 'B, C and E only', 'C, D and E only', 'A, B and D only'])
Q(163, 'B2-2', 2, 'Spermatogonia undergo a series of cell divisions to produce sperms. Select the correct statements from the following:<br>A. Spermatogonia always undergo meiotic cell division.<br>B. Primary spermatocytes divide mitotically to produce secondary spermatocytes.<br>C. Secondary spermatocytes, through their second meiotic division, produce haploid spermatids.<br>D. Spermatids produce spermatozoa through mitosis.<br>E. Spermatids transform into spermatozoa by spermiogenesis.<br>' + CO,
  ['A and E only', 'C and E only', 'A, C and E only', 'B, C and D only'])
Q(164, 'B1-16', 4, 'The JGA (Juxta Glomerular Apparatus) is a special sensitive region formed by cellular modifications in ________ related to the same nephron.', ['Distal convoluted tubule and efferent renal arteriole', 'Proximal convoluted tubule and efferent renal arteriole', 'Proximal convoluted tubule and afferent renal arteriole', 'Distal convoluted tubule and afferent renal arteriole'])
Q(165, 'B2-11', 2, 'Which one of the following is an appropriate example of ‘sexual deceit’?', ['Female wasp and fig', I('Ophrys') + ' and bumblebee', 'Sea anemone and clown fish', 'Cuckoo and crow'])
Q(166, 'B1-7', 4, 'Choose the correct statements regarding frog’s anatomy:<br>A. Hepatic portal system is the special venous connection between liver and intestine.<br>B. There are twelve pairs of cranial nerves arising from the brain.<br>C. The ureters and oviducts open separately into the cloaca in female frogs.<br>D. Hind-brain consists of cerebellum, medulla oblongata and optic lobes.<br>E. Sinus venosus joins the right atrium of heart.<br>' + CO, ['A, B and C only', 'B and D only', 'B and C only', 'A, C and E only'])
Q(167, 'B2-2', 2, 'Match List I with List II related to embryonic development at various months of pregnancy:' + ML([('The foetus movement starts and hair appears on the head', '24 weeks of pregnancy'), ('The foetus develops limbs and digits', '20 weeks of pregnancy'), ('The foetus develops external genital organs', '8 weeks of pregnancy'), ('The foetus body is covered with fine hair; eyelids separate and eyelashes are formed', '12 weeks of pregnancy')], 'List I', 'List II', rom=RN) + CO,
  LO('IV II III I', 'II III IV I', 'III II IV I', 'II IV III I'))
Q(168, 'B2-4', 3, 'In a population of a grasshopper species, the chromosome number of some members is 23 and some other members possess 24 chromosomes. The 23 and 24 chromosome-bearing members in this species are ________.', ['females and males, respectively', 'all males', 'males and females, respectively', 'all females'])
Q(169, 'B2-4', 1, 'In which animal do haploid cells divide mitotically to produce gametes?', ['Male honeybees', 'Male earthworms', 'Male frogs', 'Male grasshoppers'])
Q(170, 'B2-2', 3, 'Arrange the following cell layers/structures around the female gamete, from outer to inner side:<br>A. Zona pellucida<br>B. Perivitelline space<br>C. Corona radiata<br>D. Plasma membrane of ovum<br>' + CO, ['D, B, A, C', 'C, A, D, B', 'C, A, B, D', 'A, C, B, D'])
Q(171, 'B2-8', 1, 'What is the reason behind production of large holes in ‘Swiss Cheese’?', ['The production of large amount of CO' + S(2) + ' by ' + I('Propionibacterium sharmanii'), 'The production of large amount of CO' + S(2) + ' by ' + I('Clostridium butylicum'),
  'The production of large amount of CO' + S(2) + ' and H' + S(2) + ' by lactic acid bacteria called ' + I('Lactobacillus'), 'The production of large amount of CO' + S(2) + ' and H' + S(2) + ' by ' + I('Trichoderma polysporum')])
Q(172, 'B2-10', 1, 'The toxin proteins isolated from <i>Bacillus thuringiensis</i>, coded by which of the following genes would control cotton bollworms and corn borer, respectively?', [I('cryIAc') + ' and ' + I('cryIAb'), I('cryIAc') + ' and ' + I('cryIIAb'), I('cryIIAb') + ' and ' + I('cryIAc'), I('cryIAc') + ' and ' + I('cryIIIAb')])
Q(173, 'B2-12', 4, 'Ecological pyramids represent the relationship between the organisms at different trophic levels and they are generally inverted for:', ['Pyramid of number in grassland', 'Pyramid of energy in pond ecosystem', 'Pyramid of biomass in grassland', 'Pyramid of biomass in sea'])
Q(174, 'B2-3', 4, 'Choose the correct statement regarding GIFT to overcome infertility.', ['Ova collected from a female donor are transferred to the uterus of an infertile female.', 'Early embryos with up to 8 blastomeres are transferred to the uterus of an infertile female.',
  'Early embryos with up to 8 blastomeres are transferred into the fallopian tube of an infertile female.', 'It is the transfer of an ovum collected from a donor into the fallopian tube of another female who cannot produce ovum but can provide suitable environment for fertilization and development.'])
Q(175, 'B1-8', 4, 'Choose the correct statements regarding cell organelles and their inclusions.<br>A. The endomembrane system includes Golgi complex, endoplasmic reticulum and mitochondria.<br>B. Rough endoplasmic reticulum bears ribosomes on its surface.<br>C. Both mitochondria and plastids have circular DNA.<br>D. A network of microtubules, microfilaments and intermediate filaments present in the cytoplasm is called cytoskeleton.<br>E. Mitochondrion is a single membrane-bound structure.<br>' + CO,
  ['A and B only', 'A, B and C only', 'C, D and E only', 'B, C and D only'])
Q(176, 'B1-8', 3, 'Select the correct statements regarding cell membrane in eukaryotic cell.<br>A. Membrane of human RBCs has approximately 52% protein.<br>B. Major phospholipids are arranged in a bilayer.<br>C. Extensions of the plasma membrane into the cell form mesosomes.<br>D. Tails towards the inner part of lipids are hydrophobic and thus protected from aqueous medium.<br>E. Glycocalyx is present on the outer surface of the plasma membrane.<br>' + CO,
  ['C, D and E only', 'B, C and E only', 'A, B and D only', 'A, C and E only'])
Q(177, 'B1-17', 1, 'Match List I with List II related to muscular/skeletal system:' + ML([('Tetany', 'Inflammation of joints'), ('Arthritis', 'Autoimmune disorder affecting neuromuscular junction'), ('Myasthenia gravis', 'Wild contraction in muscle due to low Ca' + P('++') + ' in body fluid'), ('Muscular dystrophy', 'Progressive degeneration of skeletal muscle')], 'List I', 'List II', rom=RN) + CO,
  LO('III I II IV', 'I II III IV', 'IV III II I', 'III II I IV'))
ev = lambda *s: ' → '.join(s)
Hh, He, Hs, Ra = I('Homo habilis'), I('Homo erectus'), I('Homo sapiens'), I('Ramapithecus')
Q(178, 'B2-6', 1, 'Evolution of human appears parallel to the progressive development of brain and language skills. As such, the evolution of individual species in the sequence of their appearance is:',
  [ev(Ra, Hh, He, 'Neanderthal', Hs), ev(Hs, Ra, Hh, 'Neanderthal', He), ev(Hh, He, Ra, 'Neanderthal', Hs), ev('Neanderthal', Ra, Hh, He, Hs)])
Q(179, 'B1-4', 3, 'The flightless bird with forelimbs modified as paddle-like structures suited for swimming is known as:', [I('Struthio'), I('Neophron'), I('Aptenodytes'), I('Psittacula')])
Q(180, 'B2-11', 3, 'Choose the correct statements regarding population interactions between two species.<br>A. In both parasitism and commensalism, only one species benefits and the other species is harmed.<br>B. Both species benefit in mutualism.<br>C. Both species benefit in commensalism.<br>D. In parasitism, only one species benefits and the other species is harmed.<br>E. In amensalism, one species is harmed and the other is unaffected.<br>' + CO,
  ['B and E only', 'A and B only', 'B, D and E only', 'A and D only'])
