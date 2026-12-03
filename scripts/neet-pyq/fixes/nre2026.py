import os
PAGEDIR = 'nre'
exec(open(os.path.join(os.path.dirname(__file__), '_scan.py')).read())
RN = ('I', 'II', 'III', 'IV'); CO = 'Choose the correct answer from the options given below:'
Q(1, 'P2-7', 3, 'An ac voltage V = 220 sin(2 × 10' + P(3) + 't) Volt is applied to a series LCR circuit. Then the current amplitude in this circuit is: (Given: L = 10 mH, C = 25 µF, R = 100 Ω)', ['11.0 A', '22.0 A', '2.2 A', '5.5 A'])
nA, nB = 'n' + S('A'), 'n' + S('B')
Q(2, 'P1-12', 2, 'The mean free path of molecules in an ideal gas A is half that of another ideal gas B. The diameter of the spherical molecules of gas A is twice the diameter of the molecules of B. If number densities of the gases A and B are ' + nA + ' and ' + nB + ', respectively, then the correct option is:',
  [nA + ' = (1/4)' + nB, nA + ' = (1/2)' + nB, nA + ' = ' + nB, nA + ' = 2' + nB])
r1, r2 = 'ρ' + S(1), 'ρ' + S(2)
Q(3, 'P1-13', 2, 'A cylindrical cork of uniform density floats in a liquid of density ' + r1 + '. If the cork is depressed slightly and released, it oscillates harmonically with time period T. If the same cork floats in another liquid of density ' + r2 + ', then the similar oscillation has time period 2T. The value of ' + r2 + '/' + r1 + ' is:',
  ['1/2', '1/4', '4', '2'])
Q(4, 'P1-13', 4, 'Consider a spring-mass simple harmonic oscillator in one dimension. The mass of the particle is <i>m</i> kg and the spring constant is <i>k</i> N m' + P('−1') + '. At a given instant, the extension of the spring is <i>x</i> meter and the speed of the particle is <i>v</i> m s' + P('−1') + '. On the <i>x</i> - <i>v</i> plane, if the graph of <i>v</i> as a function of <i>x</i> is a circle, then the correct option is:',
  ['k = m' + P(2), 'k = √m', 'k = 1/m', 'k = m'])
Q(5, 'P1-11', 1, 'In an adiabatic expansion, the temperature of one mole of an ideal monatomic gas (γ = 5/3) decreases from 60 K to 50 K. The work done by the gas in the process is: (Take the universal gas constant as R = 8.3 J mol' + P('−1') + ' K' + P('−1') + ')', ['124.5 J', '166 J', '41.5 J', '83 J'])
Q(6, 'P2-8', 1, 'The following table presents the part of the electromagnetic spectrum and their corresponding major applications.' + ML([('Microwave', 'For purifying the water'), ('UV rays', 'For warming the food'), ('Gamma rays', 'For AM and FM communication systems'), ('Radio wave', 'For treating the Cancer cells')], 'Part of the electromagnetic spectrum', 'Applications', lab='PQRS', rom=RN) + 'The correct option is:',
  ['P-II, Q-I, R-IV, S-III', 'P-II, Q-IV, R-III, S-I', 'P-I, Q-II, R-III, S-IV', 'P-I, Q-IV, R-II, S-III'])
def f7():
    g = Fig(300, 150); O = (190, 85); R = 55
    g.circle(*O, R); g.dot(*O, 2.5); g.text(O[0] + 2, O[1] + 18, 'O', italic=True)
    B, A = (20, 60), (285, 75)
    g.line(*B, *A, dash=True); yl = lambda x: 60 + 15 * (x - 20) / 265
    g.poly([(140, yl(140) - 3), (240, yl(240) - 3), (240, yl(240) + 3), (140, yl(140) + 3)], close=True, fill='#ccc', w=1); g.line(20, 60, 285, 75, dash=True)
    g.dot(*B); g.dot(*A); g.text(B[0] - 4, B[1] + 18, 'B'); g.text(A[0] + 2, A[1] - 8, 'A')
    g.line(B[0], B[1] + 6, *O, w=1); g.text(95, 96, '3R', italic=True); g.line(*O, A[0], A[1] + 6, w=1); g.text(245, 98, '2R', italic=True)
    g.text(170, 120, 'ρ', italic=True)
    return g.svg()
Q(7, 'P2-2', 2, 'A unit positive point charge is taken slowly through an infinitesimally thin tube that is inside a charged dielectric sphere of radius R, having uniform positive charge density ρ, as shown in the figure. The initial and final positions of the charge are marked by A and B at distances 2R and 3R respectively, from the centre of the sphere. In this process, the magnitude of the total work done on the point charge is ρR' + P(2) + '/(nε' + S(0) + '). The value of n is: (ε' + S(0) + ' is the permittivity of vacuum) [FIG:q007-00.png]',
  ['9', '18', '2', '6'], figsvg={'q007-00.png': f7()})
def pair8(iconst, vconst):
    g = Fig(330, 120)
    for k, (yl, const) in enumerate((('I', iconst), ('|V|', vconst))):
        ox, oy = 30 + k * 160, 95; g.axes(ox, oy, 120, 80, 't', yl, origin='')
        if const: g.line(ox, oy - 50, ox + 90, oy - 50)
        else: g.line(ox, oy - 62, ox + 85, oy)
    return g.svg()
Q(8, 'P2-11', 3, 'A beam of light falls on a metal surface such that photo-electrons are generated. If power of the light source starts to decrease linearly with time <i>t</i>, then variation of the photocurrent <i>I</i> and magnitude of the stopping potential |<i>V</i>| with time is best represented by:',
  ['[FIG:q008-%s.png]' % c for c in 'abcd'], figsvg={'q008-%s.png' % c: pair8(i, v) for c, (i, v) in zip('abcd', ((1, 0), (1, 1), (0, 1), (0, 0)))})
def f9():
    g = Fig(220, 160); g.line(110, 15, 170, 15, w=3); g.line(140, 15, 140, 120); g.text(148, 70, '10 m', anchor='start', size=13)
    g.dot(140, 124, 5); g.text(150, 128, 'B', anchor='start', italic=True); g.dot(30, 124, 5); g.text(26, 112, 'A', italic=True)
    g.arrow(40, 124, 100, 124, dash=True); g.text(60, 150, '10 m s^{−1}', size=13)
    return g.svg()
Q(9, 'P1-5', 1, 'Bob <i>B</i> of mass <i>m</i> at rest is hanging vertically from the ceiling via a massless string of length 10 m, as shown in the figure. Point mass <i>A</i> of mass <i>m</i> travelling horizontally with speed 10 m s' + P('−1') + ' hits bob <i>B</i> elastically. The bob <i>B</i> rises <i>h</i> meter after the collision. Taking the acceleration due to gravity g = 10 m s' + P('−2') + ' and neglecting the size of the bob, the value of <i>h</i> is: [FIG:q009-00.png]',
  ['5', '2.5', '8', '7'], figsvg={'q009-00.png': f9()})
Q(10, 'P1-12', 3, 'An ideal gas is made of polyatomic molecules. Each of the molecules has three translational, three rotational and <i>f</i> number of vibrational modes. If the ratio of heat capacities C' + S('P') + '/C' + S('V') + ' of the gas is 8/7, then the value of <i>f</i> is:', ['2', '1', '4', '3'])
def f11(kind):
    def ex(g, X, Y):
        g.line(X(0.4), Y(0), X(0.4), Y(1.05), dash=True, w=1); g.text(X(0.4), Y(0) + 15, '1', size=12)
        if kind == 0: g.line(X(0.15), Y(0), X(0.4), Y(0.25), dash=True); g.line(X(0.4), Y(0.25), X(1), Y(0.85))
        if kind == 1: g.line(X(0.4), Y(0.4), X(1), Y(0.4))
        if kind == 2: g.line(X(0), Y(0), X(0.4), Y(0), w=2.5); g.line(X(0.4), Y(0), X(1), Y(0.6))
        if kind == 3: g.line(X(0), Y(0), X(0.4), Y(0.4), dash=True); g.line(X(0.4), Y(0.4), X(1), Y(1))
    return sketch(None, yl='v', xl='σ/ρ', w=250, extra=ex)
Q(11, 'P1-9', 3, 'In the measurement of viscosity of liquids using terminal velocity experiment, spherical balls of same radius but having different densities are used. The variation of the terminal velocity (<i>v</i>) with the ratio of density of spherical ball (σ) to density of the liquid (ρ), is best represented by:',
  ['[FIG:q011-%s.png]' % c for c in 'abcd'], figsvg={'q011-%s.png' % c: f11(i) for i, c in enumerate('abcd')})
Q(12, 'P1-7', 4, 'In a solar system, the time-period of revolution of a planet tracing a circular orbit of radius R is proportional to:', ['R' + P(2), 'R' + P(3), 'R' + P('1/2'), 'R' + P('3/2')])
def f13():
    g = Fig(340, 150)
    for k, ax in enumerate(('A', 'B')):
        cx = 70 + k * 170; cy = 75; R, r = 45, 12; bx = cx + R + r
        g.circle(cx, cy, R); g.circle(bx, cy, r); g.dot(cx, cy, 2.2); g.dot(bx, cy, 2); g.line(cx, cy, bx, cy, dash=True, w=1)
        g.text(cx - R - 6, cy + 4, 'A', anchor='end', italic=True); g.text(bx + r + 4, cy - 10, 'B', anchor='start', italic=True)
        x = cx if ax == 'A' else bx; g.line(x, 15, x, 140, dash=True, w=1.2); g.text(x + 4, 18, 'I_' + ax, anchor='start', italic=True)
    return g.svg()
Q(13, 'P1-6', 4, 'A solid sphere A of radius R and mass M is attached at a point to a smaller solid sphere B of radius r &lt; R and mass m &lt; M. Assume that the line joining their centres lies along the horizontal. The moment of inertia of the system calculated about a vertical axis passing through the centre of A is I' + S('A') + ' and that calculated about a vertical axis passing through the centre of B is I' + S('B') + '. The difference I' + S('A') + ' − I' + S('B') + ' is: [FIG:q013-00.png]',
  ['(m − M)(R − r)' + P(2), '0', '(M − m)(R + r)' + P(2), '(m − M)(R + r)' + P(2)], figsvg={'q013-00.png': f13()})
nuc = lambda a, x: '<sup>%s</sup>%s' % (a, x)
Q(14, 'P2-13', 3, 'Consider the following nuclear reaction:<br>' + nuc(238, 'U') + ' → ' + nuc(234, 'Th') + ' + ' + nuc(4, 'He') + '<br>Take masses of ' + nuc(238, 'U') + ', ' + nuc(234, 'Th') + ' and ' + nuc(4, 'He') + ' as 238.050 u, 234.043 u and 4.003 u, respectively. The Q value for the reaction, in keV, is: [Given: 1 u = 931.5 MeV c' + P('−2') + ']',
  ['3736', '3740', '3726', '3730'])
e0 = 'ε' + S(0)
Q(15, 'P2-2', 1, 'Consider a fixed uniformly charged insulating sphere with radius R and total charge +Q. A point charge −q (q &lt;&lt; Q) with mass m is released from rest at a distance of 3R from the centre of the charged sphere. When the point charge reaches the surface of the sphere, its speed is: (' + e0 + ' is the permittivity of vacuum, neglect gravitational forces).',
  ['√(Qq/(3π' + e0 + 'mR))', '√(Qq/(4π' + e0 + 'mR))', '√(3Qq/(4π' + e0 + 'mR))', '√(2Qq/(3π' + e0 + 'mR))'])
def f16():
    g = Fig(420, 150)
    g.battery(20, 25, 180, 25, 'V', side=1); g.arrow(120, 25, 140, 25); g.text(130, 18, 'I_A', italic=True, size=12)
    g.line(20, 25, 20, 95); g.line(180, 25, 180, 95); g.resistor(20, 95, 100, 95); g.resistor(100, 95, 180, 95)
    g.text(60, 118, 'R_0(1−αΔT)', size=11); g.text(140, 118, 'R_0(1+αΔT)', size=11); g.text(100, 142, '(A)', size=12)
    L, R = 240, 400; g.battery(L, 20, R, 20, 'V', side=1); g.arrow(R - 40, 20, R - 20, 20); g.text(R - 28, 13, 'I_B', italic=True, size=12)
    g.line(L, 20, L, 110); g.line(R, 20, R, 110); g.resistor(L, 60, R, 60); g.resistor(L, 110, R, 110)
    g.text(320, 80, 'R_0(1−αΔT)', size=11); g.text(320, 130, 'R_0(1+αΔT)', size=11); g.text(320, 146, '(B)', size=12)
    return g.svg()
Q(16, 'P2-3', 3, 'Consider two circuits, (A) and (B), each having two resistors. One of them has a positive temperature coefficient of resistance, +α, while the other one has a negative temperature of coefficient, −α, as shown in the figure. The current through these circuits are denoted by I' + S('A') + ' and I' + S('B') + '. At initial temperature, the resistance of the two resistors is R' + S(0) + '. As the temperature is increased, the correct option that describes the variation of current in these circuits is: [FIG:q016-00.png]',
  ['I' + S('A') + ' increases while I' + S('B') + ' decreases', 'both I' + S('A') + ' and I' + S('B') + ' remain constant', 'I' + S('A') + ' remains constant while I' + S('B') + ' increases', 'I' + S('A') + ' decreases while I' + S('B') + ' increases'],
  figsvg={'q016-00.png': f16()})
pw = [lambda t: 0.75, lambda t: 0.9 * t * t, lambda t: 0.85 * abs(math.sin(3 * math.pi * t)), lambda t: 0.85 * (1 - abs(math.sin(math.pi * t)))]
Q(17, 'P2-6', 4, 'A conducting loop of finite resistance lies on the <i>x</i> - <i>y</i> plane. There is a constant magnetic field in the <i>z</i> direction. The area of the loop varies with time <i>t</i>, as A = A' + S(0) + '(1 + sin <i>t</i>) in appropriate units. The figure that correctly indicates the qualitative behaviour of the power <i>P</i> dissipated in the loop as a function of time is:',
  ['[FIG:q017-%s.png]' % c for c in 'abcd'], figsvg={'q017-%s.png' % c: sketch(f, yl='P') for c, f in zip('abcd', pw)})
Q(18, 'P2-11', 1, 'A photon and an electron, each of 20 eV energy, move in free space. The ratio of linear momentum of electron p' + S('e') + ' to that of photon p' + S('Ph') + ', p' + S('e') + '/p' + S('Ph') + ' is: (Take speed of light = 3 × 10' + P(8) + ' m s' + P('−1') + ', charge of electron = −1.6 × 10' + P('−19') + ' C and mass of electron = 9 × 10' + P('−31') + ' kg)',
  ['225', '275', '2/450', '1/250'])
Q(19, 'P1-1', 3, 'Consider that σ' + S('s') + ', k' + S('B') + ', b represent Stefan-Boltzmann constant, Boltzmann constant and Wien’s displacement law constant, respectively. The dimension of σ' + S('s') + 'k' + S('B') + P('−1') + 'b is:',
  ['[L' + P('−1') + 'T' + P('−1') + 'K' + P('−3') + ']', '[L' + P('−1') + 'T' + P('−1') + 'K' + P('−4') + ']', '[L' + P('−1') + 'T' + P('−1') + 'K' + P('−2') + ']', '[L' + P('−1') + 'K' + P('−2') + ']'])
m0 = 'µ' + S(0) + 'I' + P(2)
Q(20, 'P2-4', 4, 'Two infinitely long parallel conducting wires A and B carry currents I and 2I, respectively, in the same direction. The wire A has uniform mass per unit length λ and lies on an insulated floor. The wire B is kept fixed at a height h above the floor. The minimum magnitude of h so that the wire A does not rise from the floor is: [g is the acceleration due to gravity and µ' + S(0) + ' is the permeability of free space.]',
  ['2' + m0 + '/(πλg)', '4' + m0 + '/(πλg)', m0 + '/(2πλg)', m0 + '/(πλg)'])
Q(21, 'P2-9', 1, 'Which of the following measurements require ‘index correction’?', ['Measurement of focal length of lenses using optical bench', 'Measurement of speed of sound using resonance tube', 'Measurement of resistance of a wire using meter bridge', 'Measurement of gravitational acceleration using simple pendulum'])
Q(22, 'P2-6', 2, 'Two identical inductors are connected in two different configurations P and Q, where a time varying current <i>I</i>(<i>t</i>) is flowing, as shown in the figure. The induced emf between points <i>a</i> and <i>b</i> for configuration P is E' + S('P') + ' and that for configuration Q is E' + S('Q') + '. The ratio E' + S('P') + '/E' + S('Q') + ' is: [Neglect the effect of mutual inductance.] [FIG:q022-00.png]',
  ['1', '2', '1/4', '1/2'], figpage={'q022-00.png': (PG(5), 225, 485, 640, 815, [(225, 570, 300, 690)])})
Q(23, 'P2-14', 1, 'Three identical p-n junction diodes D' + S(1) + ', D' + S(2) + ' and D' + S(3) + ' are connected across a battery as shown in the figure. If the width of the depletion regions of D' + S(1) + ', D' + S(2) + ' and D' + S(3) + ' are W' + S(1) + ', W' + S(2) + ' and W' + S(3) + ', respectively, then the correct option is: [FIG:q023-00.png]',
  ['W' + S(3) + ' &gt; W' + S(2) + ' &gt; W' + S(1), 'W' + S(2) + ' &gt; W' + S(1) + ' = W' + S(3), 'W' + S(1) + ' &gt; W' + S(2) + ' &gt; W' + S(3), 'W' + S(3) + ' = W' + S(1) + ' &gt; W' + S(2)],
  figpage={'q023-00.png': (PG(5), 205, 1345, 640, 1700, [(300, 1560, 332, 1592), (362, 1562, 392, 1597), (205, 1680, 262, 1700)])})
def f24():
    g = Fig(260, 190); L, R = 30, 230
    g.cap(L, 30, 130, 30, 'P', side=-1); g.cap(130, 30, R, 30, 'Q', side=-1); g.line(L, 30, L, 160); g.line(R, 30, R, 160)
    g.cap(L, 95, R, 95, 'S', side=-1); g.battery(L, 160, R, 160, 'V', side=1)
    return g.svg()
Q(24, 'P2-2', 2, 'Three identical capacitors P, Q and S, each of the capacitance C, are connected to a battery of voltage V, as shown in the figure. If the energy stored in the capacitor P and total energy stored in the system are U' + S('P') + ' and U' + S('T') + ', respectively, then the ratio U' + S('P') + '/U' + S('T') + ' is: [FIG:q024-00.png]',
  ['1/2', '1/6', '2/3', '1/3'], figsvg={'q024-00.png': f24()})
def f25():
    g = Fig(320, 150); O = (70, 75); g.circle(*O, 62); g.dot(*O); g.text(O[0] - 4, O[1] + 18, 'O', italic=True)
    g.line(O[0], O[1], 290, O[1], dash=True); g.dot(170, O[1]); g.text(170, O[1] + 18, 'A', italic=True); g.dot(270, O[1]); g.text(270, O[1] + 18, 'B', italic=True)
    return g.svg()
Q(25, 'P1-6', 1, 'A thin horizontal disc is rotating about a vertical axis passing through its fixed centre O. Its angular momentum is L' + S('A') + ' and L' + S('B') + ' computed about points A and B, respectively, with OB = 2 × OA. The value of L' + S('A') + '/L' + S('B') + ' is: [FIG:q025-00.png]',
  ['1', '2', '1/4', '1/2'], figsvg={'q025-00.png': f25()})
def f26():
    g = Fig(300, 152); L, R, T, B = 30, 270, 30, 115
    g.line(L, T, 70, T); g.dot(70, T); g.text(70, T - 8, 'C', italic=True)
    g.diode(130, T, 85, T); g.line(70, T, 85, T); g.line(130, T, 145, T)
    g.line(97.5, 20, 92, 15); g.line(97.5, 40, 103, 45)
    g.dot(145, T); g.text(145, T - 8, 'B', italic=True); g.resistor(145, T, 225, T, 'R', side=-1); g.dot(225, T); g.text(232, T - 8, 'A', italic=True); g.line(225, T, R, T)
    g.line(L, T, L, B); g.line(R, T, R, B); g.battery(L, B, R, B, 'V_i', side=1)
    return g.svg()
Q(26, 'P2-14', 4, 'An ideal Zener diode with breakdown voltage of −3 V is reverse biased with a negative input voltage V' + S('i') + ' = −5 V. The magnitude of voltage difference between points B and A is: [FIG:q026-00.png]',
  ['1 V', '0 V', '3 V', '2 V'], figsvg={'q026-00.png': f26()})
def f27():
    g = Fig(320, 110)
    g.path('M 10 20 L 110 20 C 150 20 170 38 210 38 L 310 38'); g.path('M 10 90 L 110 90 C 150 90 170 72 210 72 L 310 72')
    g.line(60, 20, 60, 90, dash=True, w=1); g.line(260, 38, 260, 72, dash=True, w=1)
    g.text(60, 14, 'P', italic=True); g.text(260, 32, 'Q', italic=True)
    g.arrow(20, 55, 50, 55); g.arrow(270, 55, 300, 55)
    return g.svg()
Q(27, 'P1-9', 2, 'Water flows in a streamline motion through a horizontal pipe of circular cross-section as shown in the figure. The pressure difference of water between P and Q is 15 N m' + P('−2') + '. The area of cross-section at P and Q are 40 cm' + P(2) + ' and 20 cm' + P(2) + ', respectively. The rate of flow of water through the pipe, in cm' + P(3) + 's' + P('−1') + ', is: [Take density of water = 1000 kg m' + P('−3') + '] [FIG:q027-00.png]',
  ['300', '400', '100', '200'], figsvg={'q027-00.png': f27()})
mk = 'µ' + S('k')
Q(28, 'P1-5', 2, 'A particle of mass M moves along a horizontal <i>x</i> axis from <i>x</i> = 0 to <i>x</i> = L. The coefficient of kinetic friction varies as a function of <i>x</i> as ' + mk + '(<i>x</i>) = µ' + S(0) + ' − α<i>x</i>, where µ' + S(0) + ', α are constants of appropriate dimensions, so that ' + mk + '(L) = 0. The total work done by the frictional force during the motion is <i>n</i>µ' + S(0) + 'MgL, where g is the acceleration due to gravity. The value of <i>n</i> is:',
  ['1/3', '1/2', '3', '1'])
l = lambda k: 'λ' + S(k); V = lambda k: 'V' + S(k)
Q(29, 'P2-11', 3, 'A ray of light with wavelength λ is incident on three different photoelectric cells namely 1, 2 and 3. The threshold wavelength of these photoelectric cells are ' + l(1) + ', ' + l(2) + ', and ' + l(3) + ', respectively and the magnitude of stopping potentials of these cells are ' + V(1) + ', ' + V(2) + ' and ' + V(3) + ', respectively. The relation between λ and threshold wavelengths are ' + l(1) + ' &lt; λ, ' + l(2) + ' &gt; λ and ' + l(3) + ' &gt;&gt; λ. The correct option is:',
  [V(1) + ' &gt; ' + V(2) + ', ' + V(3) + ' = 0', V(1) + ' &lt; ' + V(2) + ', ' + V(3) + ' = 0', V(1) + ' = 0, ' + V(2) + ' &lt; ' + V(3), V(1) + ' = 0, ' + V(2) + ' &gt; ' + V(3)])
Q(30, 'P2-12', 2, 'Consider that an electron is revolving in an excited state of Hydrogen atom with velocity √25.6 × 10' + P(5) + ' m s' + P('−1') + '. The radius of the orbit is <i>x</i> × 10' + P('−9') + ' m. The value of <i>x</i> is: [Take the mass of electron to be 9 × 10' + P('−31') + ' kg, charge of electron = −1.6 × 10' + P('−19') + ' C and 1/(4πε' + S(0) + ') = 9 × 10' + P(9) + ' N m' + P(2) + ' C' + P('−2') + ']',
  ['2', '1', '4', '3'])
Q(31, 'P1-4', 3, 'A car travels on a circular racetrack of radius 50 m, which is banked at an angle θ. If the car travels at a speed 10 m s' + P('−1') + ', then the wear and tear on its tyres is minimum. Taking the acceleration due to gravity to be 10 m s' + P('−2') + ', the value of θ is:',
  ['tan' + P('−1') + '(√3/2)', 'tan' + P('−1') + '(2√3)', 'tan' + P('−1') + '(1/5)', 'tan' + P('−1') + '(2/5)'])
def f32():
    g = Fig(300, 185); ox, oy = 60, 155; X = lambda v: ox + v * 32; Y = lambda p: oy - p * 0.38
    g.axes(ox, oy, 180, 140, '', '', origin='')
    g.text(ox + 186, oy + 5, 'V (m^3)', anchor='start', size=13); g.text(ox + 8, oy - 132, 'p (N/m^2)', anchor='start', size=13)
    g.poly([(X(2), Y(300)), (X(5), Y(300)), (X(5), Y(100)), (X(2), Y(100))], close=True)
    for (a, b, c, d) in ((2, 300, 5, 300), (5, 300, 5, 100), (5, 100, 2, 100), (2, 100, 2, 300)):
        g.head((X(a) + X(c)) / 2, (Y(b) + Y(d)) / 2, math.degrees(math.atan2(Y(d) - Y(b), X(c) - X(a))))
    for t, v, p in (('a', 2, 300), ('b', 5, 300), ('c', 5, 100), ('d', 2, 100)): g.text(X(v) + (-8 if v == 2 else 8), Y(p) + (-6 if p == 300 else 16) + (14 if t == 'a' else 0), t, italic=True, size=13)
    g.line(X(2), Y(100), X(2), oy, dash=True, w=1); g.line(X(5), Y(100), X(5), oy, dash=True, w=1); g.text(X(2), oy + 15, '2', size=12); g.text(X(5), oy + 15, '5', size=12)
    g.line(ox, Y(300), X(2), Y(300), dash=True, w=1); g.line(ox, Y(100), X(2), Y(100), dash=True, w=1); g.text(ox - 4, Y(300) + 4, '300', anchor='end', size=12); g.text(ox - 4, Y(100) + 4, '100', anchor='end', size=12)
    return g.svg()
Q(32, 'P1-11', 1, 'One mole of an ideal monatomic gas undergoes a cyclic process as shown in the figure. The total heat supplied to the gas is: [FIG:q032-00.png]', ['600 J', '800 J', '400 J', '500 J'], figsvg={'q032-00.png': f32()})
def f33():
    g = Fig(200, 170); O = (100, 85); R = 60
    g.circle(*O, R); g.line(30, 85, 170, 85, dash=True, w=1); g.line(100, 15, 100, 155, dash=True, w=1)
    for s in (-1, 1):
        x, y = O[0] + s * R * 0.7, O[1] - R * 0.7; g.line(*O, x, y, dash=True, w=1); g.arrow(x - s * 4, y - 6, x + s * 8, y + 3)
    g.text(104, 22, 'A', anchor='start', italic=True); g.text(104, 140, 'B', anchor='start', italic=True); g.text(128, 78, 'θ', italic=True)
    g.path('M 118 85 A 18 18 0 0 0 113 72', w=1)
    return g.svg()
def f33o(kind):
    def ex(g, X, Y):
        g.text(X(0), Y(0) + 15, 'π/2', size=11); g.text(X(1), Y(0) + 15, '−π/2', size=11)
    fn = [lambda t: 0.85 * math.sin(math.pi * t), lambda t: 0.85 * (1 - t), lambda t: 0.6, lambda t: 0.85 * abs(math.cos(math.pi * t))][kind]
    return sketch(fn, yl='P', xl='θ', extra=ex, origin='')
Q(33, 'P1-6', 1, 'A frictionless circular wire of unit radius is fixed on the horizontal plane. Two point particles of unit mass start moving simultaneously from point A (θ = π/2) with identical uniform angular speeds in opposite directions, and meet again at point B (θ = −π/2). During this time, which of the following figures schematically represent the magnitude of the total linear momentum <i>P</i> of the system, as a function of θ? [FIG:q033-00.png]',
  ['[FIG:q033-%s.png]' % c for c in 'abcd'], figsvg=dict([('q033-00.png', f33())] + [('q033-%s.png' % c, f33o(i)) for i, c in enumerate('abcd')]))
def f34():
    g = Fig(330, 120); y = 55
    g.line(10, y, 320, y, dash=True, w=1); g.arrow(30, y, 30, y - 22); g.text(30, y + 16, 'O', italic=True)
    g.path('M 180 20 Q 194 55 180 90 Q 166 55 180 20'); g.text(180, 14, 'L_1', italic=True)
    g.path('M 202 20 L 216 20 Q 207 55 216 90 L 202 90 Q 211 55 202 20'); g.text(209, 14, 'L_2', italic=True)
    g.arrow(30, 104, 180, 104, both=True); g.text(105, 117, '30 cm', size=12)
    g.arrow(180, 104, 209, 104, both=True); g.text(195, 117, '3 cm', size=12)
    return g.svg()
Q(34, 'P2-9', 4, 'The lens combination as shown in the figure, consists of two lenses, L' + S(1) + ' and L' + S(2) + ', of the focal lengths +10 cm and −10 cm, respectively. The position of the image formed is: [FIG:q034-00.png]',
  ['30 cm to the right of the concave lens', '60 cm to the right of the concave lens', '20 cm to the left of the concave lens', '60 cm to the left of the concave lens'], figsvg={'q034-00.png': f34()})
v_ = lambda k: '<i>v</i>' + S(k)
Q(35, 'P1-7', 1, 'Two planets P' + S(1) + ' and P' + S(2) + ' with equal mass have radii R' + S(1) + ' and R' + S(2) + ', respectively, where R' + S(2) + ' = R' + S(1) + '/2. The escape speeds of P' + S(1) + ' and P' + S(2) + ' are ' + v_(1) + ' and ' + v_(2) + ', respectively. Then ' + v_(2) + '/' + v_(1) + ' is:',
  ['√2', '2', '1/√2', '1'])
Q(36, 'P2-8', 4, 'An electromagnetic wave travelling in a lossless dielectric medium having a dielectric constant, ε' + S('r') + ' = 9, has the electric field, E' + S('x') + ' = E' + S(0) + ' sin(kz − 2π × 10' + P(6) + 't) V m' + P('−1') + ' where E' + S(0) + ' is the amplitude and k is the wave vector. Among the following options, the <b>incorrect</b> choice is:',
  ['The magnetic field is given by the relation B' + S('y') + ' = (B' + S(0) + '/<i>v</i>) sin(kz − 2π × 10' + P(6) + 't) where <i>v</i> is the speed of the electromagnetic wave inside the medium', 'The direction of propagation of the electromagnetic wave is along +z',
   'The speed of the electromagnetic wave inside the medium is 10' + P(8) + ' m s' + P('−1'), 'The wavelength of the electromagnetic wave inside the medium is 300 m'])
Q(37, 'P1-2', 1, 'Consider a particle moving along a straight line, whose position as a function of time is given by s(t) = αt' + P(2) + ' − βt + γ, where α = 1 m s' + P('−2') + ', β = 6 m s' + P('−1') + ' and γ = 5 m. The average speed of the particle, in m s' + P('−1') + ', from t = 0 to t = 6 s is:', ['3', '0', '12', '6'])
def f38(kind):
    fn = [lambda t: 0.08 + 0.85 * math.exp(-6 * t), lambda t: 0.05 + 0.8 * math.exp(-((t - 0.45) / 0.2) ** 4), lambda t: 0.1 + 0.75 * t, lambda t: 0.85 - 0.6 * t ** 2.2][kind]
    def ex(g, X, Y):
        for k, d in enumerate((0, 90, 180)): g.text(X(d / 180), Y(0) + 15, str(d), size=11)
    return sketch(fn, yl='N(θ)', xl='θ (degree)', w=270, extra=ex, origin='')
Q(38, 'P2-12', 1, 'In Geiger-Marsden experiment, the number of scattered α-particles <i>N</i>(θ) is plotted as a function of scattering angle θ. Which of the following options represents the correct plot? (<i>N</i>(θ) on a logarithmic scale)',
  ['[FIG:q038-%s.png]' % c for c in 'abcd'], figsvg={'q038-%s.png' % c: f38(i) for i, c in enumerate('abcd')})
Q(39, 'P1-14', 1, 'For sound waves, if the number of nodes for the 5' + P('th') + ' harmonic of an open-ended pipe is <i>n</i> and that for the 9' + P('th') + ' harmonic of the same pipe with one of its ends closed is <i>m</i>, the ratio <i>n</i>/<i>m</i> is:', ['1', '3/5', '5/9', '9/5'])
m0 = 'µ' + S(0)
Q(40, 'P2-6', 3, 'Consider a long solenoid of length <i>l</i> and radius r. If n is the number of turns per unit length and ' + m0 + ' is the permeability of free space, the inductance of the solenoid is:',
  ['(' + m0 + '/2π)n' + P(2) + 'r' + P(2) + '<i>l</i>', '2' + m0 + 'πn' + P(2) + 'r' + P(2) + '<i>l</i>', m0 + 'πn' + P(2) + 'r' + P(2) + '<i>l</i>', m0 + 'n' + P(2) + 'r' + P(2) + '<i>l</i>'])
def f41():
    g = Fig(180, 190); O = (90, 95); R = 50
    g.circle(*O, R); g.dot(*O); g.text(O[0] - 8, O[1] + 5, 'O', anchor='end', italic=True); g.line(*O, O[0] + R * 0.6, O[1] + R * 0.8, w=1); g.text(O[0] + 16, O[1] + 18, 'r', italic=True, size=13)
    g.line(90, 10, 90, 45); g.head(90, 30, 90); g.text(96, 22, 'I_0', anchor='start', italic=True)
    g.line(90, 145, 90, 180); g.head(90, 168, 90); g.text(96, 178, 'I_0', anchor='start', italic=True)
    for t, x, y in (('A', 78, 42), ('B', 30, 100), ('C', 78, 158), ('D', 148, 100)): g.text(x, y, t)
    return g.svg()
Q(41, 'P2-4', 3, 'A current I' + S(0) + ' flows through a metallic circular loop of radius r as shown in the figure. Resistance of the segment ABC is half that of ADC. Magnitude of magnetic field at the center O of the loop is: [FIG:q041-00.png]',
  [m0 + 'I' + S(0) + '/(2r)', m0 + 'I' + S(0) + '/(2πr)', m0 + 'I' + S(0) + '/(12r)', m0 + 'I' + S(0) + '/(4r)'], figsvg={'q041-00.png': f41()})
Q(42, 'P1-10', 1, 'The temperature of a metallic sphere of radius R is increased by a small amount ΔT. If the linear coefficient of thermal expansion of the metal is α, the approximate increase in the volume of the sphere is:',
  [k + 'πR' + P(3) + 'αΔT' for k in ('4', '6', '2', '3')])
Q(43, 'P1-1', 2, 'One main scale division of a Vernier calliper is equal to 1 mm and the number of divisions on the Vernier scale is 10. When both the jaws touch each other, the Vernier scale shifts to the left of zero of the main scale in such a way that 4' + P('th') + ' Vernier division coincides with a division of the main scale. If this Vernier calliper measures the length of a wire to be 1 cm, the actual length of the wire is:',
  ['1.00 cm', '1.04 cm', '0.60 cm', '0.96 cm'], note='The answer key supplied with this paper gives option (2) “or bonus”.')
def f44():
    g = Fig(240, 170)
    g.el.append('<rect x="40" y="110" width="180" height="50" fill="#ddd" stroke="none"/>')
    g.line(40, 60, 220, 60); g.line(40, 110, 220, 110); g.line(60, 10, 60, 160, dash=True, w=1)
    g.text(200, 40, 'n_P = 1', anchor='end', size=13); g.text(200, 96, 'n_Q = 1.25', anchor='end', size=13); g.text(200, 140, 'n_R = 1.5', anchor='end', size=13)
    g.dot(100, 85); g.text(108, 82, 'O', anchor='start', italic=True); g.arrow(50, 85, 50, 60, both=False); g.arrow(50, 85, 50, 110); g.text(46, 90, '5 cm', anchor='end', size=12)
    return g.svg()
Q(44, 'P2-9', 4, 'Consider three media P, Q and R with refractive indices 1, 1.25, and 1.5, respectively. The medium Q having a thickness of 5 cm is placed between extended media P and R as shown in the figure. An object O is placed at the center of medium Q. If viewed from medium P near the normal direction, the apparent depth of O is h' + S(1) + '. For similar observation from medium R, the apparent depth is h' + S(2) + '. The value of |h' + S(1) + ' − h' + S(2) + '|, in cm, is: [FIG:q044-00.png]',
  ['2', '3', '0', '1'], figsvg={'q044-00.png': f44()})
def f45():
    g = Fig(320, 130); O = (150, 65)
    g.circle(*O, 55, fill='#ddd'); g.circle(185, 65, 22, fill='#fff'); g.dot(*O); g.line(15, 65, 305, 65, dash=True, w=1)
    g.dot(185, 65, 2.5); g.text(185, 58, 'Q', size=12); g.dot(190, 77, 2); g.text(196, 82, 'A', anchor='start', size=11)
    g.dot(30, 65); g.text(30, 58, 'C', size=12); g.dot(270, 65); g.text(270, 58, 'B', size=12)
    return g.svg()
E = lambda k: 'E' + S(k)
Q(45, 'P2-1', 4, 'A point charge Q is placed inside a cavity within a solid isolated conducting sphere. Consider points A, B and C as shown in the figure, where the magnitudes of the electric fields are ' + E('A') + ', ' + E('B') + ' and ' + E('C') + ', respectively. The points B and C are at the same distance from the center of the solid sphere. The correct option is: [FIG:q045-00.png]',
  [E('A') + ' = 0, ' + E('B') + ' &gt; ' + E('C'), E('A') + ' ≠ 0, ' + E('B') + ' &lt; ' + E('C'), E('A') + ' = 0, ' + E('B') + ' = ' + E('C'), E('A') + ' ≠ 0, ' + E('B') + ' = ' + E('C')], figsvg={'q045-00.png': f45()})
Q(46, 'C2-4', 2, 'The lanthanide ion having four unpaired electrons is (Given: Atomic numbers of Ce = 58, Nd = 60, Tb = 65 and Ho = 67)', ['Tb' + P('3+'), 'Ho' + P('3+'), 'Nd' + P('3+'), 'Ce' + P('3+')])
Q(47, 'C2-2', 4, 'The standard electrode potential (E°) for the half-cell reaction Fe' + P('3+') + ' + e' + P('−') + ' → Fe' + P('2+') + ' at 298 K is (Given: E°(Fe' + P('3+') + '/Fe) = −0.04 V and E°(Fe' + P('2+') + '/Fe) = −0.44 V at 298 K)',
  ['−0.48 V', '+0.92 V', '+0.40 V', '+0.76 V'])
SS2 = ['Statement-I is correct but Statement-II is incorrect.', 'Statement-I is incorrect but Statement-II is correct.', 'Both Statement-I and Statement-II are correct.', 'Both Statement-I and Statement-II are incorrect.']
Q(48, 'PB', 2, 'Given below are two statements:<br>Statement-I: Heating NaCl with concentrated H' + S(2) + 'SO' + S(4) + ' and MnO' + S(2) + ' results in oxidation of Mn.<br>Statement-II: Heating NaI with concentrated H' + S(2) + 'SO' + S(4) + ' and MnO' + S(2) + ' results in reduction of Mn.<br>In light of the above statements, choose the <i>most appropriate</i> answer from the options given below:', SS2)
Q(49, 'C2-5', 3, 'The complex which has <i>facial</i> and <i>meridional</i> isomers is (Given: py = pyridine and en = H' + S(2) + 'N–CH' + S(2) + '–CH' + S(2) + '–NH' + S(2) + ')',
  ['[Co(NH' + S(3) + ')' + S(4) + '(H' + S(2) + 'O)' + S(2) + ']' + P('3+'), '[Ni(en)' + S(2) + '(H' + S(2) + 'O)' + S(2) + ']' + P('2+'), '[Cr(py)' + S(3) + '(Cl)' + S(3) + ']', '[Cr(H' + S(2) + 'O)' + S(6) + ']' + P('3+')])
Q(50, 'C1-9', 3, 'Among the following, the compound having conjugated double bonds is', ['hepta-1,5-diene', 'hepta-1,6-diene', 'hepta-1,3-diene', 'hepta-1,4-diene'])
Q(51, 'C1-4', 4, 'Match the species in List I with their geometry in List II' + ML([(chem('PCl5'), 'Tetrahedral'), (chem('BrF5'), 'Square Planar'), ('BF' + S(4) + P('−'), 'Trigonal bipyramidal'), ('[Ni(CN)' + S(4) + ']' + P('2−'), 'Square pyramidal')], 'List I', 'List II', rom=RN) + CO,
  LO('III I II IV', 'III II I IV', 'IV III I II', 'III IV I II'))
Q(52, 'C1-8', 1, 'The amino acid that gives a red-blood colour on treating its sodium fusion extract with sodium nitroprusside is', ['methionine', 'serine', 'leucine', 'threonine'])
Q(53, 'C1-5', 3, 'A protein undergoes reversible thermal denaturation from its initial state <b>N</b> to denatured state <b>D</b> according to N ⇌ D. At 60 °C, the concentrations of both N and D are equal at equilibrium, and the standard enthalpy change of denaturation is 666 kJ mol' + P('−1') + '. The standard entropy change (ΔS° in kJ K' + P('−1') + 'mol' + P('−1') + ') of the protein upon denaturation at 60 °C is closest to',
  ['333.0', '11.1', '2.0', '2000.0'])
Q(54, 'C2-3', 4, '2A —k→ B is a zero-order reaction, where k = 1.0 mol L' + P('−1') + ' min' + P('−1') + '. If the initial concentration of A is 2 M, then the time taken to complete 75% of the reaction will be', ['1.0 min', '2.0 min', '1.5 min', '0.75 min'])
Q(55, 'C2-5', 1, 'Given below are two statements:<br>Statement-I: [Fe(ox)' + S(3) + ']' + P('3−') + ' is chiral.<br>Statement-II: <i>trans</i>-[Cr(H' + S(2) + 'O)' + S(2) + '(ox)' + S(2) + ']' + P('−') + ' is chiral.<br>(Given: oxH' + S(2) + ' = HOOC–COOH)<br>In the light of the above statements, choose the <i>most appropriate</i> answer from the options given below:', SS2)
Q(56, 'C2-4', 3, 'Given below are two statements: One is labelled as Assertion A and the other is labelled as Reason R.<br>Assertion A: Generally, 3d transition metals have high melting points.<br>Reason R: Involvement of 3d-electrons in addition to 4s-electrons in the interatomic metallic bonding.<br>In light of the above statements, choose the <i>most appropriate</i> answer from the options given below:',
  ['A is correct but R is not correct.', 'A is not correct but R is correct.', 'Both A and R are correct and R is the correct explanation of A.', 'Both A and R are correct and R is NOT the correct explanation of A.'])
Q(57, 'C2-5', 3, 'Among the species given below, the spin-only magnetic moment is highest for (Given: Atomic number of Ti = 22, Mn = 25, Fe = 26 and Co = 27)',
  ['[Co(NH' + S(3) + ')' + S(6) + ']' + P('3+'), '[Ti(H' + S(2) + 'O)' + S(6) + ']' + P('3+'), '[Mn(CN)' + S(6) + ']' + P('3−'), '[Fe(CN)' + S(6) + ']' + P('3−')])
Q(58, 'C2-5', 3, 'According to crystal field theory, the correct order of ligands with respect to their decreasing order of field strength is', [' &gt; '.join(x) for x in (('Cl' + P('−'), 'H' + S(2) + 'O', 'NH' + S(3), 'CO'), ('Cl' + P('−'), 'NH' + S(3), 'H' + S(2) + 'O', 'CO'), ('CO', 'NH' + S(3), 'H' + S(2) + 'O', 'Cl' + P('−')), ('CO', 'H' + S(2) + 'O', 'NH' + S(3), 'Cl' + P('−')))])
Q(59, 'PR', 3, 'In potash alum, the ratio of K' + P('+') + ' and SO' + S(4) + P('2−') + ' ions is', ['2:3', '3:2', '1:2', '2:1'])
Q(60, 'C1-3', 3, 'Given below are two statements: One is labelled as Assertion A and the other is labelled as Reason R.<br>Assertion A: The first ionization enthalpy of O is lower than that of N and F.<br>Reason R: The loss of an electron from O leads to stable half-filled p orbital.<br>In light of the above statements, choose the <i>most appropriate</i> answer from the options given below:',
  ['A is correct but R is not correct.', 'A is not correct but R is correct.', 'Both A and R are correct and R is the correct explanation of A.', 'Both A and R are correct and R is NOT the correct explanation of A.'])
Q(61, 'C2-9', 3, 'Given below are two statements:<br>Statement-I: Oxidation of <i>p</i>-nitrotoluene with acidic KMnO' + S(4) + ' gives an acid that is stronger than benzoic acid.<br>Statement-II: Reduction of <i>p</i>-nitrotoluene with Sn/HCl followed by neutralization gives an amine that is more basic than aniline.<br>In the light of the above statements, choose the <i>most appropriate</i> answer from the options given below.', SS2)
Q(62, 'C1-8', 3, 'The following carbocation is stabilized by the interaction of the empty <i>p</i> orbital with<br>C' + S(6) + 'H' + S(5) + '–C' + P('+') + 'H–CH' + S(3) + ' (1-phenylethyl cation)',
  ['empty σ* and filled π orbitals', 'empty σ* and empty π* orbitals', 'filled σ and filled π orbitals', 'empty σ and empty π* orbitals'])
psi = [smooth([(0, .95), (.25, .25), (.6, .05), (1, .02)]), smooth([(0, .95), (.18, -.15), (.32, -.45), (.6, -.12), (1, -.03)]), smooth([(0, .95), (.15, -.1), (.28, -.4), (.45, .05), (.6, .3), (.8, .1), (1, .03)]), smooth([(0, 0), (.15, .35), (.3, 0), (.45, -.2), (.7, -.05), (1, 0)])]
def f63(k):
    def ex(g, X, Y): g.text(X(0) + 30, Y(0.8), 'ABCD'[k], size=14)
    return sketch(psi[k], yl='ψ_r', xl='r', up=60, down=30, extra=ex, w=200)
Q(63, 'C1-2', 1, 'Consider the following schematic plots of orbital wavefunction (ψ' + S('r') + ') against distance (r) from the nucleus. ' + ' '.join('[FIG:q063-%s.png]' % c for c in 'ABCD') + ' The figure representing two radial nodes in the orbital is',
  ['C', 'D', 'A', 'B'], figsvg={'q063-%s.png' % c: f63(i) for i, c in enumerate('ABCD')})
ksp = lambda a, b: '%s × 10%s' % (a, P(b))
Q(64, 'C1-6', 2, 'The correct order of solubility of the given salts in water at 298 K is' + '<table class="ml"><tr><th>Salt</th><th>K' + S('sp') + ' at 298 K</th></tr><tr><td>AgBr</td><td>' + ksp('5.0', '−13') + '</td></tr><tr><td>Zn(OH)' + S(2) + '</td><td>' + ksp('1.0', '−15') + '</td></tr><tr><td>Hg' + S(2) + 'Cl' + S(2) + '</td><td>' + ksp('1.3', '−18') + '</td></tr></table>',
  [' &gt; '.join(x) for x in (('Hg' + S(2) + 'Cl' + S(2), 'AgBr', 'Zn(OH)' + S(2)), ('Zn(OH)' + S(2), 'AgBr', 'Hg' + S(2) + 'Cl' + S(2)), ('Hg' + S(2) + 'Cl' + S(2), 'Zn(OH)' + S(2), 'AgBr'), ('AgBr', 'Zn(OH)' + S(2), 'Hg' + S(2) + 'Cl' + S(2)))])
Q(65, 'C2-5', 1, 'A 1:3 electrolyte in an aqueous solution is', ['[Co(NH' + S(3) + ')' + S(6) + ']Cl' + S(3), '[Co(NH' + S(3) + ')' + S(3) + '(NO' + S(2) + ')' + S(3) + ']', '[CoCl' + S(2) + '(NH' + S(3) + ')' + S(4) + ']Cl', '[CoCl(NH' + S(3) + ')' + S(5) + ']Cl' + S(2)])
Q(66, 'C2-10', 1, 'The correct statement about peptides and proteins is', ['In β-pleated sheet structures, peptide chains are held together by intermolecular hydrogen bonds.', 'In α-helices, the polypeptide chain is twisted into a left-handed screw (helix) through intramolecular hydrogen bonds.',
  'Tertiary structure of proteins has two or more polypeptide subunits.', 'Only the proteins having a quaternary structure are biologically active.'])
Cy = 'C' + S(6) + 'H' + S(11)
Q(67, 'C2-9', 2, 'One of the products formed in the following reaction is<br>' + Cy + '–MgBr (cyclohexylmagnesium bromide) + ' + Cy + '–NH' + S(2) + ' (cyclohexylamine) →',
  ['Bicyclohexyl (' + Cy + '–' + Cy + ')', 'Cyclohexane (C' + S(6) + 'H' + S(12) + ')', 'Dicyclohexylamine (' + Cy + '–NH–' + Cy + ')', '2-Cyclohexylcyclohexan-1-amine'])
Q(68, 'C1-7', 3, 'In an acidic medium, 10 mL of 0.25 M oxalic acid is titrated with KMnO' + S(4) + ' solution. If the volume of KMnO' + S(4) + ' solution required to reach end point is 10 mL, the strength of the KMnO' + S(4) + ' solution is', ['0.25 M', '0.15 M', '0.10 M', '0.20 M'])
Q(69, 'C1-9', 3, 'Consider the following reaction sequences and choose the correct option.<br>' + rx('Ph–C≡C–Me', 'H' + S(2) + ', Pd/C (Lindlar’s Catalyst)', 'K') + '; ' + rx('K', 'HBr', 'M') + '<br>' + rx('Ph–C≡C–Me', 'Na/liq. NH' + S(3), 'L') + '; ' + rx('L', 'HBr, benzoyl peroxide', 'N'),
  ['M and N are geometrical isomers', 'M and N are stereoisomers', 'K and L are geometrical isomers', 'K and L are enantiomers'])
Q(70, 'C2-8', 2, 'Arrange the following compounds in the increasing order of polarity<br>A. ' + chem('CH3CH2OCH2CH3') + '<br>B. ' + chem('CH3CH2OH') + '<br>C. ' + chem('CH3COCH3') + '<br>D. ' + chem('CH3COOH') + '<br>' + CO,
  [' &lt; '.join(x.split()) for x in ('C A B D', 'A C B D', 'A B C D', 'C A D B')])
def f71():
    g = Fig(330, 230); ox, oy = 40, 200
    g.arrow(ox, oy, 320, oy); g.arrow(ox, oy, ox, 10); g.text(180, 222, 'Volume', size=13); g.text(20, 110, 'Pressure', size=13); g.el[-1] = g.el[-1].replace('<text ', '<text transform="rotate(-90 20 110)" ', 1)
    p1, p2, p3, p4 = (80, 40), (190, 85), (280, 170), (140, 140)
    g.path('M %d %d Q 110 80 %d %d' % (p1 + p2)); g.path('M %d %d Q 255 115 %d %d' % (p2 + p3)); g.path('M %d %d Q 200 150 %d %d' % (p3 + p4)); g.path('M %d %d Q 95 95 %d %d' % (p4 + p1))
    for p in (p1, p2, p3, p4): g.dot(*p, 4)
    g.head(145, 72, 15); g.head(238, 125, 60); g.head(210, 156, 200); g.head(105, 90, 250)
    g.text(150, 64, '1', size=13); g.text(250, 122, '2', size=13); g.text(210, 172, '3', size=13); g.text(96, 112, '4', size=13)
    g.text(p1[0] + 8, p1[1] - 8, 'p_1, V_1, T_1', anchor='start', size=12); g.text(p2[0] + 8, p2[1] + 4, 'p_2, V_2, T_1', anchor='start', size=12)
    g.text(p3[0] - 4, p3[1] - 10, 'p_3, V_3, T_2', anchor='end', size=12); g.text(p4[0] - 6, p4[1] + 18, 'p_4, V_4, T_2', anchor='end', size=12)
    g.text(185, 196, 'Processes 2 and 4 are adiabatic', size=12)
    return g.svg()
w_ = lambda k: 'w' + S(k); dU = lambda k: 'ΔU' + S(k); V_ = lambda k: 'V' + S(k)
Q(71, 'C1-5', 3, 'Consider the reversible processes for 1.0 mol of an ideal gas as shown in the figure. [FIG:q071-00.png] ' + ', '.join(w_(k) for k in (1, 2, 3)) + ' and ' + w_(4) + ' represent work done (in calories) in the processes 1, 2, 3 and 4, respectively; ' + dU(2) + ' and ' + dU(4) + ' are changes in the internal energy for the processes 2 and 4, respectively. [use R = 2 cal K' + P('−1') + 'mol' + P('−1') + '] The correct option is',
  [w_(1) + ' + ' + w_(2) + ' = 2T' + S(1) + ' ln(' + V_(2) + '/' + V_(1) + ')', w_(1) + ' + ' + w_(2) + ' + ' + w_(3) + ' + ' + w_(4) + ' = 0', w_(1) + ' + ' + w_(3) + ' = −2T' + S(1) + ' ln(' + V_(2) + '/' + V_(1) + ') − 2T' + S(2) + ' ln(' + V_(4) + '/' + V_(3) + ')', w_(2) + ' + ' + w_(4) + ' = ' + dU(2) + ' − ' + dU(4)],
  figsvg={'q071-00.png': f71()})
Q(72, 'C2-4', 3, 'The green paramagnetic species formed by heating KMnO' + S(4) + ' at 513 K is', ['MnO', 'KO' + S(2), 'K' + S(2) + 'MnO' + S(4), 'Mn' + S(3) + 'O' + S(4)])
Q(73, 'C1-1', 1, 'The numbers 17.0145 and 21.0235 were rounded to three figures after the decimal point. The resulting numbers, respectively, are', ['17.014 and 21.024', '17.015 and 21.024', '17.014 and 21.023', '17.015 and 21.023'])
SSb = ['Statement I is correct but Statement II is incorrect', 'Statement I is incorrect but Statement II is correct', 'Both Statement I and Statement II are correct', 'Both Statement I and Statement II are incorrect']
Q(74, 'C1-9', 2, 'Given below are two statements:<br>Statement I: <i>trans</i>-But-2-ene upon treatment with Br' + S(2) + ' in CCl' + S(4) + ' gives the following product [FIG:q074-a.png]<br>Statement II: <i>cis</i>-But-2-ene upon treatment with alkaline KMnO' + S(4) + ' gives the following product [FIG:q074-b.png]<br>In the light of the above statements, choose the <i>most appropriate</i> answer from the options given below.', SSb,
  figsvg={'q074-a.png': newman(('Br', 'H', 'Me'), ('H', 'Me', 'Br')), 'q074-b.png': newman(('OH', 'H', 'Me'), ('H', 'OH', 'Me'))})
Q(75, 'C2-8', 2, 'Consider the following reaction, and choose the correct option.<br>' + rx('Toluene (C' + S(6) + 'H' + S(5) + 'CH' + S(3) + ')', 'i. CrO' + S(2) + 'Cl' + S(2) + ', CS' + S(2) + '; ii. H' + S(3) + 'O' + P('+'), 'P'),
  ['On treatment with bromine water, compound P gives a white precipitate.', 'Compound P is obtained by the hydrogenation of benzoyl chloride with Pd on BaSO' + S(4) + '.', 'On treating compound P with saturated NaHCO' + S(3) + ' solution, brisk effervescence is observed.', 'Compound P can be prepared by treating benzene with anhydrous AlCl' + S(3) + ' and CH' + S(3) + 'COCl.'])
Q(76, 'B1-9', 4, 'Match the vitamins in List I with their sources in List II' + ML([('vitamin A', 'meat'), ('vitamin B' + S(12), 'sunflower oil'), ('vitamin E', 'green leafy vegetables'), ('vitamin K', 'carrots')], 'List I', 'List II', rom=RN) + CO,
  LO('IV II I III', 'III I IV II', 'II III IV I', 'IV I II III'))
T[76] = 'C2-10'
Q(77, 'C1-1', 3, 'The amount of carbon dioxide evolved upon complete combustion of 116 g of <i>n</i>-butane is (Given: atomic mass in amu H = 1, C = 12 and O = 16)', ['176 g', '362 g', '352 g', '322 g'])
o, fq = OF(78, 14, [(250, 1180, 662, 1391), (250, 1395, 545, 1580), (250, 1585, 668, 1800), (250, 1800, 590, 1985)], {2: [(240, 1585, 300, 1622), (240, 1585, 270, 1665)], 3: [(575, 1820, 600, 1870)]})
Q(78, 'C2-8', 3, 'The compound that <b>CANNOT</b> be obtained from the aldol condensation reaction shown below, is<br>2,2-Dimethylcyclopentan-1-one + PhCHO —NaOH, Δ→', o, figpage=fq)
Q(79, 'PB', 3, 'The correct statement is', ['Magnesium has a maximum covalency of four.', 'Aluminium has five valence orbitals.', 'Boron has a maximum covalency of four.', 'Beryllium has three valence orbitals.'])
Q(80, 'C2-5', 2, 'The formula of tetraammineaquachloridocobalt(III) chloride is', ['[Co(NH' + S(3) + ')' + S(4) + '(H' + S(2) + 'O)Cl]Cl', '[Co(NH' + S(3) + ')' + S(4) + '(H' + S(2) + 'O)Cl]Cl' + S(2), '[Co(NH' + S(3) + ')' + S(4) + 'Cl' + S(2) + '] × H' + S(2) + 'O', '[Co(NH' + S(3) + ')' + S(4) + ']Cl' + S(3) + ' × H' + S(2) + 'O'])
Q(81, 'C2-1', 1, 'Assertion A: For an ideal solution formed by mixing liquids <b>P</b> and <b>Q</b>, Δ' + S('mix') + 'H = 0 and Δ' + S('mix') + 'V = 0<br>Reason R: No interactions occur between P and Q<br>In the light of the above statements, choose the <i>most appropriate</i> answer from the options given below.',
  ['A is correct but R is not correct', 'A is not correct but R is correct', 'Both A and R are correct and R is the correct explanation of A', 'Both A and R are correct but R is NOT the correct explanation of A'])
U = lambda x: '<u>' + x + '</u>'
Q(82, 'C2-9', 4, 'Identify the reactions which give aniline as the major product.<br>A. ' + rx('Benzonitrile (C' + S(6) + 'H' + S(5) + 'CN)', 'LiAlH' + S(4), '') + '<br>B. ' + rx('Benzamide (C' + S(6) + 'H' + S(5) + 'CONH' + S(2) + ')', 'KOH, Br' + S(2), '') + '<br>C. ' + rx('Nitrobenzene (C' + S(6) + 'H' + S(5) + 'NO' + S(2) + ')', 'NaBH' + S(4), '') + '<br>D. ' + rx('Acetanilide (C' + S(6) + 'H' + S(5) + 'NHCOCH' + S(3) + ')', 'HCl, H' + S(2) + 'O, Δ', '') + '<br>Choose the correct answer from the options given below.',
  ['A and C only', 'C and D only', 'A and B only', 'B and D only'])
Q(83, 'C1-7', 4, 'The correct decreasing order of oxidation state of the underlined atom in each molecule is',
  [U('Pb') + 'O' + S(2) + ' &gt; ' + U('N') + S(2) + 'O' + S(3) + ' &gt; ' + U('S') + 'O' + S(3), U('P') + S(4) + 'O' + S(6) + ' &gt; ' + U('Cl') + S(2) + 'O' + S(7) + ' &gt; ' + U('Al') + 'H' + S(3),
   U('P') + S(4) + 'O' + S(10) + ' &gt; ' + U('S') + 'O' + S(3) + ' &gt; H' + S(2) + U('O'), U('N') + S(2) + 'O' + S(5) + ' &gt; ' + U('Al') + S(2) + 'O' + S(3) + ' &gt; H' + S(2) + U('S')])
Q(84, 'C2-8', 1, 'For the following reaction sequence, choose the correct option<br>' + rx('Benzene', 'i. CH' + S(3) + 'COCl, AlCl' + S(3) + '; ii. NaOCl', 'P + Q'),
  ['If P gives a carboxylic acid on acidification, Q gives a poisonous gas on exposure to air and light.', 'Both P and Q are carbonyl compounds.', 'If P is the sodium salt of a carboxylic acid, Q is a primary alcohol.', 'P and Q are aromatic compounds.'])
Ss = 'ΔS' + S('system'); Su = 'ΔS' + S('surroundings')
Q(85, 'C1-5', 2, 'Two moles of an ideal gas undergo free expansion from 10 L to 100 L at 300 K. The values of ' + Ss + ' and ' + Su + ' are (R is universal gas constant)',
  [Ss + ' = 0; ' + Su + ' = 4.606 R', Ss + ' = 4.606 R; ' + Su + ' = 0', Ss + ' = 0; ' + Su + ' = 0', Ss + ' = 4.606 R; ' + Su + ' = −4.606 R'])
def f86():
    g = Fig(240, 190); ox, oy = 50, 165; Y = lambda v: oy - v * 17
    g.axes(ox, oy, 170, 150, '1/T', 'ln k', origin='')
    for v in (2, 4, 6, 8): g.line(ox - 4, Y(v), ox, Y(v)); g.text(ox - 7, Y(v) + 4, str(v), anchor='end', size=12)
    g.line(ox, Y(6), 200, oy - 8)
    return g.svg()
Q(86, 'C2-3', 1, 'For an elementary chemical reaction, the Arrhenius plot is given below. [FIG:q086-00.png] If the energy of activation is 6.64 kJ mol' + P('−1') + ' and R = 8.3 J K' + P('−1') + ' mol' + P('−1') + ', the temperature at which the rate constant becomes e' + P(2) + ' min' + P('−1') + ', is',
  ['200 K', '250 K', '125 K', '150 K'], figsvg={'q086-00.png': f86()})
Q(87, 'C2-1', 3, 'Consider the following statements about the solutions formed by mixing two liquids.<br>A. An ideal solution thus formed obeys Raoult’s law throughout the composition range.<br>B. Mixture of chloroform and acetone shows negative deviation from Raoult’s law.<br>C. Mixture of aniline and phenol shows positive deviation from Raoult’s law.',
  ['A only', 'A and C only', 'A and B only', 'B and C only'])
Q(88, 'C1-4', 2, 'The highest occupied molecular orbital for Ne' + S(2) + ' is', ['π' + P('*') + S('2p'), 'σ' + P('*') + S('2p'), 'π' + S('2p'), 'σ' + S('2p')])
Lm = 'Λ' + S('m')
Q(89, 'C2-2', 3, 'For a salt <b>XY</b>, which is a strong electrolyte, the plot of ' + Lm + ' versus √c has a slope of −90.0 S cm' + P(2) + ' mol' + P('−3/2') + ' L' + P('1/2') + ' at 298 K. At 0.01 M concentration of <b>XY</b>, the value of ' + Lm + ' is 145.0 S cm' + P(2) + ' mol' + P('−1') + '. The limiting molar conductivity of <b>Y</b>' + P('−') + ' ion (λ' + P('0') + S('Y<sup>−</sup>') + ', in S cm' + P(2) + ' mol' + P('−1') + ') at 298 K will be (Given: λ' + P(0) + S('X<sup>+</sup>') + ' = 74.0 S cm' + P(2) + ' mol' + P('−1') + ')',
  ['90.0', '76.0', '80.0', '100.0'])
Q(90, 'C1-3', 1, 'Among the following options, the correct trend in the electron gain enthalpy is', [' &gt; '.join(x.split()) for x in ('Cl F Br I', 'I Br Cl F', 'F Cl Br I', 'Br Cl F I')])
Q(91, 'B1-10', 1, 'Given below are two statements:<br>Statement I: Chromosomes are fully condensed at the end of prophase I.<br>Statement II: Meiosis I resembles mitosis.<br>In the light of the above statements, choose the <i>most appropriate</i> answer from the options given below:',
  ['Statement I is correct, but Statement II is false', 'Statement I is incorrect, but Statement II is true', 'Both Statement I and Statement II are true', 'Both Statement I and Statement II are false'])
Q(92, 'B1-4', 1, 'Which of the following is <b>not</b> a characteristic of chordates?', ['Absence of gills', 'Presence of post anal part (tail)', 'Presence of notochord', 'Central nervous system is dorsal'])
Q(93, 'B1-5', 3, 'Phyllotaxy is the pattern of arrangement of ________.', ['fruits', 'sepals', 'leaves', 'flowers'])
Q(94, 'B1-19', 4, 'Which one of the following statements is <b>incorrect</b>?', ['Glucagon stimulates glycogenolysis', 'β-cells of pancreas secrete insulin', 'α-cells of pancreas secrete glucagon', 'α-cells of pancreas secrete insulin'])
Q(95, 'B1-8', 4, 'The plastid that stores xanthophyll is known as ________.', ['aleuroplast', 'amyloplast', 'chloroplast', 'chromoplast'])
Q(96, 'B1-2', 3, 'Match List-I with List-II.<table class="ml"><tr><th>List-I</th><th>List-II</th></tr><tr><td>(A) Fusion of protoplasms between gametes</td><td>(I) Meiosis</td></tr><tr><td>(B) Fusion of two nuclei</td><td>(II) Plasmogamy</td></tr><tr><td>(C) Generation of haploid spores</td><td>(III) Karyogamy</td></tr></table>' + CO,
  ['A-III, B-II, C-I', 'A-I, B-III, C-II', 'A-II, B-III, C-I', 'A-II, B-I, C-III'])
Q(97, 'B1-3', 3, 'Given below are two statements:<br>Statement I: In gymnosperms, the male and female gametophytes remain within the sporangia.<br>Statement II: In gymnosperms, seeds are not covered.<br>In the light of the above statements, choose the <i>most appropriate</i> answer from the options given below:',
  ['Statement I is correct but Statement II is incorrect', 'Statement I is incorrect but Statement II is correct', 'Both Statement I and Statement II are correct', 'Both Statement I and Statement II are incorrect'])
Q(98, 'B1-4', 3, 'In water, frogs respire using ________.', ['lungs', 'trachea', 'skin', 'buccal cavity'])
Q(99, 'B1-2', 3, 'Mad cow disease is caused by ________.', [I('Aspergillus') + ' sp.', I('Mycoplasma') + ' sp.', 'prions', 'viroids'])
Q(100, 'B1-11', 4, 'Which of the following statements regarding photorespiration are correct?<br>(a) Do not occur in C3 plants<br>(b) CO' + S(2) + ' is consumed and O' + S(2) + ' is generated<br>(c) Phosphoglycolate is formed<br>(d) No synthesis of ATP and NADPH<br>' + CO,
  ['(b) and (d) only', '(a) and (b) only', '(a) and (d) only', '(c) and (d) only'])
Q(101, 'B1-11', 4, 'Select the correct sequence of experiments that led to a gradual understanding of photosynthesis in green plants.',
  [' → '.join(x) for x in (('Release of oxygen', 'production of glucose', 'absorption spectra of chlorophyll a and b', 'role of air'), ('Production of glucose', 'role of air', 'release of oxygen', 'absorption spectra of chlorophyll a and b'),
   ('Absorption spectra of chlorophyll a and b', 'production of glucose', 'release of oxygen', 'role of air'), ('Role of air', 'release of oxygen', 'production of glucose', 'absorption spectra of chlorophyll a and b'))])
Q(102, 'B1-11', 2, 'How many turns of Calvin cycle are required for the formation of three molecules of glucose?', ['1', '18', '6', '3'])
Q(103, 'B1-8', 3, 'Mitochondrial inner membrane encloses ________.', ['mucus', 'aqueous humor', 'matrix', 'cytosol'])
Q(104, 'B1-15', 2, 'Which of the following statements is <b>incorrect</b>?', ['Fibrin is produced from fibrinogen', 'Fibrinogen is produced from fibrin', 'Blood coagulates in response to an injury', 'Blood clot consists of fibrins'])
Q(105, 'B1-3', 2, 'Sphenopsida class belongs to ________.', ['gymnosperms', 'pteridophytes', 'bryophytes', 'angiosperms'])
Q(106, 'B1-2', 2, 'Match List-I with List-II.' + ML([('Spherical', 'Vibrio'), ('Rod', 'Cocci'), ('Comma', 'Spirilla'), ('Spirillum', 'Bacilli')], 'List-I', 'List-II', rom=RN) + CO,
  LO('II I IV III', 'II IV I III', 'I III II IV', 'III II I IV'))
Q(107, 'B1-8', 2, 'Which of the following are characteristics of prokaryotic cells?<br>(a) Ribosomes are made of 50S and 30S subunits<br>(b) They can have plasmids<br>(c) They contain mesosome<br>(d) They have peroxisomes<br>' + CO,
  ['(a), (c) and (d) only', '(a), (b) and (c) only', '(b) and (c) only', '(a) and (c) only'])
Q(108, 'B1-8', 4, 'Smooth endoplasmic reticulum ________.', ['is actively involved in protein synthesis', 'is a site for the synthesis of carbohydrates', 'has ribosomes attached to its surface', 'is the major site for the synthesis of lipids'])
Q(109, 'B1-4', 1, 'Given below are two statements:<br>Statement I: The class name Reptilia refers to creeping or crawling mode of locomotion.<br>Statement II: All organisms belonging to Reptilia have three chambered heart.<br>In the light of the above statements, choose the <i>most appropriate</i> answer from the options given below:', SSb)
Q(110, 'B1-7', 1, 'In frogs, the number of pairs of cranial nerves arising from the brain are ________.', ['10', '12', '6', '9'])
Q(111, 'B1-8', 3, 'Cell theory was formulated by ________.', ['Singer and Nicolson', 'Antonie Von Leeuwenhoek', 'Schleiden and Schwann', 'Robert Brown'])
Q(112, 'B1-19', 4, 'Which of the following statements related to pituitary gland are <b>correct</b>?<br>(a) It is divided anatomically into adenohypophysis and neurohypophysis<br>(b) It secretes follicle stimulating hormone<br>(c) It secretes melanocyte stimulating hormone<br>(d) It does not secrete prolactin<br>' + CO,
  ['(c) and (d) only', '(b) and (c) only', '(a) and (b) only', '(a), (b) and (c) only'])
Q(113, 'B1-2', 2, 'Which of the following is <b>not</b> a prokaryote?', ['Mycoplasma', 'Fungi', 'Bacteria', 'Blue green algae'])
Q(114, 'B1-13', 1, 'Length of the stem at time 0 is 20 cm. The arithmetic growth rate is 30 cm per day. What is the length of the stem at the end of the 7' + P('th') + ' day?', ['230 cm', '460 cm', '50 cm', '170 cm'])
Q(115, 'B1-18', 2, 'Which of the following is <b>not</b> a part of human central neural system?', ['Pia mater', 'Pericardium', 'Arachnoid', 'Dura mater'])
Q(116, 'B1-13', 4, 'Which of the following plant growth regulators promotes internode elongation prior to flowering in cabbage?', ['Indole butyric acid', 'Ethephon', 'Abscisic acid', 'Gibberellin'])
Q(117, 'B1-5', 2, 'Match List-I with List-II.' + ML([('Marginal placentation', I('Argemone')), ('Axile placentation', 'Tomato'), ('Parietal placentation', I('Primrose')), ('Free central placentation', 'Pea')], 'List-I', 'List-II', rom=RN) + CO,
  LO('IV III I II', 'IV II I III', 'II IV I III', 'IV II III I'))
Q(118, 'B1-13', 3, 'Which of the following plant growth regulators is used as <u>herbicide</u>?', ['Abscisic acid', 'Gibberellin', '2,4-D', 'Kinetin'])
Q(119, 'B1-4', 1, 'Given below are two statements:<br>Statement I: When any plane passing through the central axis of the body divides the organism into two identical halves, it is called radial symmetry.<br>Statement II: In phylum Echinodermata, both adults and larvae are radially symmetrical.<br>In the light of the above statements, choose the <i>most appropriate</i> answer from the options given below:', SSb)
Q(120, 'B1-9', 4, 'Match List-I with List-II.' + ML([('Starch', 'Fights infection'), ('Antibody', 'Energy storage'), ('Concanavalin A', 'Glucose transport'), ('Glut-4', 'Lectin')], 'List-I', 'List-II', rom=RN) + CO,
  LO('II I III IV', 'I II III IV', 'I II IV III', 'II I IV III'))
Q(121, 'B1-17', 1, 'The number of vertebrae in a human is ________.', ['26', '206', '7', '12'])
Q(122, 'B1-11', 4, 'Which pigment has absorption peak at 700 nm in the photosynthetic reaction centre PS I (P700)?', ['Xanthophylls', 'Carotenoids', 'Chlorophyll b', 'Chlorophyll a'])
Q(123, 'B1-1', 3, 'Arrange the following taxonomic categories in ascending order.<br>(a) Genus (b) Class (c) Order (d) Phylum (e) Family (f) Kingdom (g) Species<br>' + CO,
  [', '.join('(%s)' % c for c in x) for x in ('gcdbeaf', 'fcbgdea', 'gaecbdf', 'acdgfbe')])
Q(124, 'B1-1', 2, 'Match List-I with List-II.' + ML([('Family', 'Sapindales'), ('Genus', 'Dicotyledonae'), ('Class', 'Anacardiaceae'), ('Phylum', 'Angiospermae'), ('Order', I('Mangifera'))], 'List-I', 'List-II', lab='ABCDE', rom=('I', 'II', 'III', 'IV', 'V')) + CO,
  [', '.join('%s-%s' % (L, r) for L, r in zip('ABCDE', x.split())) for x in ('II III V I IV', 'III V II IV I', 'I V II IV III', 'II I III IV V')])
Q(125, 'B1-9', 3, 'Arrange the following elements in descending order of their contribution to percentage weight of the human body.<br>(a) Oxygen (b) Carbon (c) Hydrogen (d) Nitrogen<br>' + CO,
  [', '.join('(%s)' % c for c in x) for x in ('bcda', 'bacd', 'abcd', 'cabd')])
Q(126, 'B1-8', 4, 'Match List-I with List-II.' + ML([('Cristae', 'Flat membrane sacs in stroma of chloroplast'), ('Cisternae', 'Infoldings in mitochondria'), ('Thylakoids', 'Cell membrane'), ('Phospholipid', 'Disc shaped sacs in the Golgi apparatus')], 'List-I', 'List-II', rom=RN) + CO,
  LO('II IV III I', 'IV III I II', 'III IV I II', 'II IV I III'))
Q(127, 'B1-15', 4, 'The number of action potentials generated by sino-arterial node (SAN) in a healthy human is ________ per minute.', ['100 - 110', '120 - 140', '28 - 30', '70 - 75'])
Q(128, 'B1-2', 3, 'Symbiotic association between fungi and algae are called ________.', ['mycorrhiza', 'chrysophytes', 'lichens', 'sponges'])
Q(129, 'B1-12', 2, 'How many molecules of pyruvic acid are produced at the end of glycolysis from 206 molecules of glucose?', ['103', '412', '206', '309'])
Q(130, 'B1-17', 1, 'Which of the following represents the correct sequence of arrangement of bones in the lower limb of humans?', ['Femur-patella-tibia-tarsal', 'Femur-tarsal-patella-tibia', 'Femur-tibia-patella-tarsal', 'Patella-femur-tibia-tarsal'])
Q(131, 'B1-1', 1, 'Genus represents ________.', ['a group of closely related species', 'a group of closely related families', 'an individual plant or animal', 'a population of plants and animals'])
Q(132, 'B1-10', 1, 'The correct sequence of adult cell cycle phases is ________.', ['G1-S-G2-M', 'S-M-G2-G1', 'G1-G2-S-M', 'G1-M-G2-S'])
Q(133, 'B1-8', 3, 'Endomembrane system includes ________.', ['mitochondria, chloroplast, peroxisomes and vacuole', 'Golgi complex, chloroplast, peroxisomes and vacuole', 'endoplasmic reticulum, Golgi complex, lysosomes and vacuole', 'endoplasmic reticulum, chloroplast, peroxisomes and vacuole'])
Q(134, 'B1-11', 4, 'Photorespiration reaction catalyzed by RuBisCo is shown below:<br>RuBP + O' + S(2) + ' → 3-Phosphoglycerate + X<br>Identify “X” from the given options:', ['Oxaloacetate', 'Malate', 'Phosphoenolpyruvate', '2-Phosphoglycolate'])
AR4 = ['A is correct but R is not correct', 'A is not correct but R is correct', 'Both A and R are correct and R is the correct explanation of A', 'Both A and R are correct but R is not the correct explanation of A']
Q(135, 'B1-5', 3, 'Which of the following are characteristic features of Solanaceae family?<br>(a) Flowers are bisexual and actinomorphic<br>(b) Calyx have five sepals and are united<br>(c) Androecium have five stamens and are epipetalous<br>(d) Ovary is inferior<br>' + CO,
  ['(a) and (b) only', '(b), (c) and (d) only', '(a), (b) and (c) only', '(d) only'])
Q(136, 'B2-2', 3, 'Sperm motility is due to ________.', ['amoeboid movement', 'muscular movement', 'flagellar movement', 'ciliary movement'])
Q(137, 'B2-11', 3, 'Given below are two statements: one is labelled as <b>Assertion A</b> and the other is labelled as <b>Reason R</b>.<br>Assertion A: Abingdon tortoise in Galapagos islands became extinct within a decade after goats were introduced.<br>Reason R: Goats were more efficient at browsing than Abingdon tortoise.<br>In the light of the above statements, choose the <i>most appropriate</i> answer from the options given below:', AR4)
Q(138, 'B2-11', 2, 'Match List-I with List-II.' + ML([('Both species are harmed', 'Predation'), ('One species is harmed and the other is benefited', 'Mutualism'), ('Both species are benefited', 'Competition'), ('One is benefited while the other has no effect', 'Commensalism')], 'List-I', 'List-II', rom=RN) + CO,
  LO('II I IV III', 'III I II IV', 'III IV II I', 'I II III IV'))
Q(139, 'B2-2', 2, 'Which of the following structure is <b>not</b> a part of the male reproductive system?', ['Vasa efferentia', 'Infundibulum', 'Rete testis', 'Epididymis'])
Q(140, 'B2-1', 2, 'Which of the following plant produces non-albuminous seeds?', ['Barley', 'Pea', 'Wheat', 'Maize'])
Q(141, 'B2-5', 3, 'Which of the following statements about lac-operon is <b>correct</b>?', ['Genes <i>i, z, y</i> and <i>a</i> share single common promoter', 'Galactose can act as an inducer of lac operon', 'Gene <i>i</i> is constitutively expressed', 'Lactose activates repressor to bind to the operator'])
Q(142, 'B2-7', 1, 'Which of the following is used as an effective sedative and painkiller for treating post-surgery patients?', ['Morphine', 'Anti-retroviral drugs', 'Interferon', 'Antibiotics'])
Q(143, 'B1-17', 2, 'Which of the following is the <b>correct</b> order of arrangement of vertebrate column from the head to toe?', ['Cervical vertebra, lumbar vertebra, thoracic vertebra, sacrum', 'Cervical vertebra, thoracic vertebra, lumbar vertebra, sacrum', 'Cervical vertebra, thoracic vertebra, sacrum, lumbar vertebra', 'Sacrum, lumbar vertebra, thoracic vertebra, cervical vertebra'])
Q(144, 'B1-17', 3, 'Muscle contraction is initiated by a signal sent by the central nervous system by the release of ________.', ['cyclic guanine monophosphate', 'cyclic adenine monophosphate', 'acetyl choline', 'acetyl coenzyme A'])
Q(145, 'B2-6', 3, 'Given below are two statements: one is labelled as <b>Assertion A</b> and the other is labelled as <b>Reason R</b>.<br>Assertion A: Forelimbs of human and bats are homologous.<br>Reason R: Forelimbs of humans and bats have similar anatomical structure.<br>In the light of the above statements, choose the <i>most appropriate</i> answer from the options given below:',
  ['A is true but R is false', 'A is false but R is true', 'Both A and R are correct and R is the correct explanation of A', 'Both A and R are true, but R is not the correct explanation of A'])
Q(146, 'B2-4', 4, 'Given below are two statements:<br>Statement I: Down’s syndrome is caused by the absence of one of the X-chromosomes.<br>Statement II: Turner’s syndrome is caused by the presence of an additional copy of the chromosomes.<br>In the light of the above statements, choose the correct answer from the options given below:', SSb)
Q(147, 'B1-16', 2, 'Which of the following statements about the reabsorption process in Henle’s loop are <b>correct</b>?<br>(a) The descending limb of Henle’s loop is permeable to water but almost impermeable to electrolytes.<br>(b) Urine gets concentrated in Henle’s loop.<br>(c) Reabsorption of Na' + P('+') + ' and water takes place in Henle’s loop.<br>(d) Active or passive transport of electrolytes occurs in the ascending limb of Henle’s loop.<br>' + CO,
  ['(a), (b) and (c) only', '(a), (b) and (d) only', '(a) and (b) only', '(b), (c) and (d) only'])
Q(148, 'B2-1', 1, 'If the diploid chromosome number of typical angiosperm is 36, what would be the chromosome number in its endosperm?', ['54', '72', '18', '36'])
Q(149, 'B2-13', 4, 'Arrange the following in descending order of number of species in the Amazonian rain forest.<br>(a) Plants (b) Birds (c) Fishes (d) Invertebrates (e) Mammals<br>' + CO,
  [' &gt; '.join('(%s)' % c for c in x) for x in ('ebacd', 'badce', 'cbdea', 'dacbe')])
Q(150, 'B2-6', 3, 'A population of diploid organisms is at Hardy-Weinberg equilibrium. If the frequency of allele A is 0.1, the frequency of AA is ________.', ['0.10', '0.99', '0.01', '0.02'])
Q(151, 'B1-15', 4, 'The opening between the right atrium and the right ventricle is guarded by ________.', ['semilunar valve', 'sino-atrial node', 'bicuspid valve', 'tricuspid valve'])
Q(152, 'B2-5', 4, 'Which of the following enzymes synthesizes precursor mRNA?', ['RNA polymerase III', 'DNA polymerase', 'RNA polymerase I', 'RNA polymerase II'])
Q(153, 'B2-9', 3, 'Given below are two statements: one is labelled as <b>Assertion A</b> and the other is labelled as <b>Reason R</b>.<br>Assertion A: In recombinant DNA technology, lysozyme is used for disrupting bacterial cells while cellulase is for plant cells.<br>Reason R: Isolation of genetic material needs disruption of cells.<br>In the light of the above statements, choose the <i>most appropriate</i> answer from the options given below:', AR4)
Q(154, 'B2-2', 2, 'Which of the following hormone is <b>not</b> secreted by human placenta?', ['Progesterone', 'LH', 'hCG', 'Estrogen'])
Q(155, 'B2-7', 1, 'Colostrum, secreted by mother during initial days of lactation, is abundant in ________.', ['IgA', 'IgD', 'IgG', 'IgM'])
Q(156, 'B2-11', 1, 'Consider a population of 10 million cells. Given the per-capita birth rate of 0.002 (per unit time) and the per-capita death rate of 0.002 (per unit time), the expected number of cells after 10 generations is ________.', ['10 million', '100 million', '1 million', '5 million'])
Q(157, 'B2-9', 3, 'Given below are two statements:<br>Statement I: Plasmids are autonomously replicating DNA.<br>Statement II: Plasmids are extrachromosomal DNA.<br>In the light of the above statements, choose the <i>most appropriate</i> answer from the options given below:', SSb)
Q(158, 'B2-9', 1, 'During PCR, primers bind to the DNA strands in the ________ step.', ['annealing', 'ligation', 'denaturation', 'extension'])
Q(159, 'B2-9', 3, 'Match List-I with List-II.' + ML([('Transformation', 'Restriction enzyme'), ('Cloning site', 'Transfer DNA to host bacteria'), ('Selection', 'Replication'), ('Ori', 'Antibiotic')], 'List-I', 'List-II', rom=RN) + CO,
  LO('III IV II I', 'IV I III II', 'II I IV III', 'I II IV III'))
Q(160, 'B2-6', 4, 'Adaptive radiation in placental mammals and Australian Marsupials leading to similarity between distant species is an example of ________.', ['founder effect', 'genetic drift', 'divergent evolution', 'convergent evolution'])
Q(161, 'B2-2', 1, 'The covering of ovum at ovulation is ________.', ['zona pellucida', 'chorion', 'endometrium', 'zona radiata'])
Q(162, 'B2-12', 4, 'Which of the following statements are <b>correct</b>?<br>(a) Energy flow from producers to consumers is unidirectional<br>(b) Energy pyramid can never be inverted<br>(c) Transfer of energy follows the 1% law<br>' + CO, ['(a) and (c) only', '(b) and (c) only', '(a), (b) and (c)', '(a) and (b) only'])
Q(163, 'B2-1', 3, 'How many theca are present in each lobe of a typical bilobed angiosperm anther?', ['8', '12', '2', '6'])
Q(164, 'B2-7', 2, 'Which of the following statements is <b>correct</b> about <i>Plasmodium</i>?', ['Gametocytes develop in mosquito gut', 'Fertilization takes place in mosquito gut', 'Reproduces sexually in liver cells', 'Reproduces sexually in RBCs'])
Ia = lambda s: 'I' + P(s)
Q(165, 'B2-4', 2, 'For a person with blood group ‘O’, which of the following is <b>not</b> a possible combination of parents’ blood group genotypes?',
  ['Father: %si and Mother: %si' % (Ia('B'), Ia('B')), 'Father: %s%s and Mother: %si' % (Ia('A'), Ia('B'), Ia('A')), 'Father: %si and Mother: %si' % (Ia('A'), Ia('B')), 'Father: %si and Mother: %si' % (Ia('A'), Ia('A'))])
Q(166, 'B2-8', 3, 'Which of the following is used as a clot buster?', ['Cyclosporin A', 'Statins', 'Streptokinase', 'Penicillin'])
Q(167, 'B2-3', 4, 'Which of the following disease is <b>not</b> sexually transmitted?', ['Gonorrhoea', 'Genital warts', 'Syphilis', 'Tuberculosis'])
Q(168, 'B2-4', 3, 'Given below are two statements: one is labelled as <b>Assertion A</b> and the other is labelled as <b>Reason R</b>.<br>Assertion A: In an experiment, Mendel observed that the F1 progeny plants are all tall and none are dwarf.<br>Reason R: Stem height is a contrasting trait, with tall being dominant and dwarf being recessive.<br>In the light of the above statements, choose the <i>most appropriate</i> answer from the options given below:', AR4)
Q(169, 'B2-3', 1, 'The method of directly injecting a sperm into ovum in assisted reproductive technology is called:', ['Intra cytoplasmic sperm injection (ICSI)', 'Embryo transfer (ET)', 'Gamete intra fallopian transfer (GIFT)', 'Zygote intra fallopian transfer (ZIFT)'])
Q(170, 'B2-10', 3, 'The inactive form of Bt toxin is converted to the active form in the insect gut ________.', ['by proteases', 'by nucleases', 'due to alkaline pH', 'due to acidic pH'])
Q(171, 'B2-11', 3, 'Given below are two statements: one is labelled as <b>Assertion A</b> and the other is labelled as <b>Reason R</b>.<br>Assertion A: The logistic growth model of populations is considered more realistic than the exponential growth model.<br>Reason R: Resources are finite.<br>In the light of the above statements, choose the <i>most appropriate</i> answer from the options given below:', AR4)
Q(172, 'B2-7', 4, 'Which of the following are secondary lymphoid organs?<br>(a) Bone marrow<br>(b) Tonsils<br>(c) Spleen<br>(d) Thymus<br>' + CO, ['(b) and (d) only', '(a) and (d) only', '(a) and (b) only', '(b) and (c) only'])
Q(173, 'B2-1', 4, 'Which of the following in female gametophyte of an angiosperm helps in guiding the pollen tube for fertilizing the eggs?', ['Central cells', 'Polar nucleus', 'Antipodals', 'Synergids'])
Q(174, 'B2-2', 1, 'Given below are two statements:<br>Statement I: Ovulation is caused by LH surge leading to rupture of Graafian follicles.<br>Statement II: Graafian follicle remaining after ovulation transform into corpus luteum and secretes large amount of estrogen.<br>In the light of the above statements, choose the <i>most appropriate</i> answer from the options given below:', SSb)
Q(175, 'B2-6', 2, 'Given below are two statements:<br>Statement I: Modern <i>Homo sapiens</i> arose in Australia and moved across continents.<br>Statement II: <i>Homo sapiens</i> arose around 75000 to 10000 years ago.<br>In the light of the above statements, choose the <i>most appropriate</i> answer from the options given below:', SSb)
Q(176, 'B2-12', 1, 'Which of the following are primary consumers in a food chain?', ['Herbivores', 'Carnivores', 'Parasites', 'Predators'])
Q(177, 'B2-6', 1, 'Which of the following is <u>not</u> evidence for evolution?', ['Embryological support for evolution as proposed by Ernst Heckel', 'Divergent evolution of anatomical structures such as forelimbs', 'Convergent evolution of traits like wings of birds and butterflies', 'Paleontological evidence from fossil records'])
Q(178, 'B1-4', 3, 'Sponges exchange O' + S(2) + ' with CO' + S(2) + ' by ________.', ['tracheal tubes', 'gills', 'simple diffusion over their entire body surfaces', 'moist cuticle'])
Q(179, 'B1-19', 4, 'Match List-I with List-II.' + ML([('Excess growth hormone', 'Reabsorption of water and electrolytes in kidney'), ('Luteinizing hormone', 'Contraction of uterus during child birth'), ('Vasopressin', 'Acromegaly'), ('Oxytocin', 'Ovulation')], 'List-I', 'List-II', rom=RN) + CO,
  LO('II IV I III', 'IV III I II', 'III IV II I', 'III IV I II'))
Q(180, 'B2-6', 4, 'Natural selection can lead to ________.<br>(a) stabilisation<br>(b) genetic drift<br>(c) directional change<br>(d) disruption<br>' + CO, ['(a), (b), (c) and (d)', '(a) and (c) only', '(a) only', '(a), (c) and (d) only'])
