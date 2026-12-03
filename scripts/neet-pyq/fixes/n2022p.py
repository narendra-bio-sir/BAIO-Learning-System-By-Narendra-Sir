import os; exec(open(os.path.join(os.path.dirname(__file__), '_common.py')).read())
F = {}
def Q(n, q, o, **k): F[n] = dict(q=q, o=o, figs=k.pop('figs', []), **k)
def OF(n, boxes):
    names = ['q%03d-%s.png' % (n, c) for c in 'abcd']
    return ['[FIG:%s]' % x for x in names], dict(zip(names, boxes))
hat = lambda c: c + '̂'
Q(1, 'Plane angle and solid angle have:', ['Both units and dimension', 'Units but no dimensions', 'Dimensions but no units', 'No units and no dimensions'])
Q(2, 'The dimension [MLT' + P('–2') + 'A' + P('–2') + '] belong to the:', ['electric permittivity', 'magnetic flux', 'self inductance', 'magnetic permeability'])
Q(3, 'The ratio of the distance traveled by a freely falling body in the 1' + P('st') + ', 2' + P('nd') + ', 3' + P('rd') + ' and 4' + P('th') + ' second:', ['1 : 1 : 1 : 1', '1 : 2 : 3 : 4', '1 : 4 : 9 : 16', '1 : 3 : 5 : 7'])
Q(4, 'The displacement time graphs of two moving particle make angles of 30° and 45° with the x-axis as shown in the figure. The ratio of their respective velocity is: [FIG:q004-00.png]',
  ['1 : √3', '√3 : 1', '1 : 1', '1 : 2'], figq={'q004-00.png': (0.27, 0.22, 0.69, 0.785)})
Q(5, 'A shell of mass m is at rest initially. It explodes into three fragments having mass in the ratio 2 : 2 : 1. If the fragments having equal mass fly off along mutually perpendicular directions with speed v, the speed of the third (lighter) fragment is:',
  ['3√2 v', 'v', '√2 v', '2√2 v'])
Q(6, 'An electric lift with a maximum load of 2000 kg (lift + passengers) is moving up with a constant speed of 1.5 ms' + P('–1') + '. The frictional force opposing the motion is 3000 N. The minimum power delivered by the motor to the lift in watts is: (g = 10 ms' + P('–2') + ')',
  ['23500', '23000', '20000', '34500'])
Q(7, 'The energy that will be ideally radiated by a 100 kW transmitter in 1 hour is:', ['1 × 10' + P(5) + ' J', '36 × 10' + P(7) + ' J', '36 × 10' + P(4) + ' J', '36 × 10' + P(5) + ' J'])
Q(8, 'The angular speed of a fly wheel moving with uniform angular acceleration changes from 1200 rpm to 3120 rpm in 16 seconds. The angular acceleration in rad/s' + P(2) + ' is:', ['104π', '2π', '4π', '12π'])
Q(9, 'The ratio of the radius of gyration of a thin uniform disc about an axis passing through its centre and normal to its plane to the radius of gyration of the disc about its diameter is:',
  ['1 : √2', '2 : 1', '√2 : 1', '4 : 1'])
Q(10, 'Two objects of mass 10 kg and 20 kg respectively are connected to the two ends of a rigid rod of length 10 m with negligible mass. The distance of the centre of mass of the system from the 10 kg mass is:',
  ['5 m', '(10/3) m', '(20/3) m', '10 m'])
Q(11, 'A body of mass 60 g experiences a gravitational force of 3.0 N, when placed at a particular point. The magnitude of the gravitational field intensity at that point is:', ['180 N/kg', '0.05 N/kg', '50 N/kg', '20 N/kg'])
Q(12, 'A spherical ball is dropped in a long column of a highly viscous liquid. The curve in the graph shown which represents the speed of the ball (v) as a function of time (t) is: [FIG:q012-00.png]',
  ['D', 'A', 'B', 'C'], figq={'q012-00.png': (0.3, 0.25, 0.68, 0.83)})
Q(13, 'If a soap bubble expands, the pressure inside the bubble:', ['is equal to the atmospheric pressure', 'decreases', 'increases', 'remains the same'])
Q(14, 'An ideal gas undergoes four different processes from the same initial state as shown in the figure below. Those processes are adiabatic, isothermal, isobaric and isochoric. The curve which represents the adiabatic process among 1, 2, 3 and 4 is: [FIG:q014-00.png]',
  ['4', '1', '2', '3'], figq={'q014-00.png': (0.25, 0.27, 0.72, 0.845)})
Q(15, 'If the initial tension on a stretched string is doubled, then the ratio of the initial and final speed of a transverse wave along the string is:', ['1 : 2', '1 : 1', '√2 : 1', '1 : √2'])
Q(16, 'Two hollow conducting sphere of radii R' + S(1) + ' and R' + S(2) + ' (R' + S(1) + ' &gt;&gt; R' + S(2) + ') have equal charges. The potential would be:',
  ['dependent on the material property of the sphere', 'more on bigger sphere', 'more on smaller sphere', 'equal on both the sphere'])
Q(17, 'The angle between the electric lines of force and the equipotential surface is:', ['180°', '0°', '45°', '90°'])
Q(18, 'As the temperature increases, the electrical resistance:', ['decrease for conductors but increases for semiconductors', 'increases for both conductors and semiconductors',
  'decreases for both conductors and semiconductors', 'increases for conductors but decreases for semiconductors'])
Q(19, 'A copper wire of length 10 m and radius (10' + P('–2') + '/√π) m has electrical resistance of 10 Ω. The current density in the wire for an electric field strength of 10 V/m is:',
  ['10' + P(5) + ' A/m' + P(2), '10' + P(4) + ' A/m' + P(2), '10' + P(6) + ' A/m' + P(2), '10' + P('–5') + ' A/m' + P(2)])
Q(20, 'Two resistors of resistance, 100 Ω and 200 Ω are connected in parallel in an electrical circuit. The ratio of the thermal energy developed in 100 Ω to that in 200 Ω in a given time is:', ['4 : 1', '1 : 2', '2 : 1', '1 : 4'])
Idl = 'I d<b>l</b>'
Q(21, "Given below are two statements:<br>Statement I: Biot-Savart's law gives us the expression for the magnetic field strength of an infinitesimal current element (" + Idl + ") of the current carrying conductor only.<br>Statement II: Biot-Savart's law is analogous to Coulomb's inverse square law of charge q, with the former being related to the field produced by a scalar source, " + Idl + ', while the latter being produced by a vector source, q.<br>In light of above statements choose the most appropriate answer from the options given below',
  ['Statement I is incorrect and Statement II is correct', 'Both Statement I and Statement II are correct', 'Both Statement I and Statement II are incorrect', 'Statement I is correct and Statement II is incorrect.'])
Q(22, 'A long solenoid of radius 1 mm has 100 turns per mm. If 1 A current flows in the solenoid, the magnetic field strength at the centre of the solenoid is:',
  ['6.28 × 10' + P('–4') + ' T', '6.28 × 10' + P('–2') + ' T', '12.56 × 10' + P('–2') + ' T', '12.56 × 10' + P('–4') + ' T'])
Q(23, 'A square loop of side 1 m and resistance 1 Ω is placed in a magnetic field of 0.5 T. If the plane of loop of perpendicular to the direction of a magnetic field, the magnetic flux through the loop is:',
  ['zero weber', '2 weber', '0.5 weber', '1 weber'])
Q(24, 'The peak voltage of the ac source is equal to', ['1/√2 times the rms value of the source', 'the value of voltage supplied to the circuit', 'the rms value of the ac source', '√2 times the rms value of the ac source'])
er, mr = 'ε' + S('r'), 'μ' + S('r')
Q(25, 'When light propagates through a material medium of relative permittivity ' + er + ' and relative permeability ' + mr + ', the velocity of light, v is given by: (c - velocity of light in vacuum)',
  ['v = c/√(' + er + mr + ')', 'v = c', 'v = √(' + mr + '/' + er + ')', 'v = √(' + er + '/' + mr + ')'])
Q(26, 'Match List-I with List-II' + ML([('AM radio waves', '10' + P('–10') + ' m'), ('Microwaves', '10' + P(2) + ' m'), ('Infrared radiations', '10' + P('–2') + ' m'), ('X-rays', '10' + P('–4') + ' m')],
      'List-I (Electromagnetic waves)', 'List-II (Wavelength)', lab='abcd') + 'Choose the correct answer from the options given below:',
  ['(a)-(ii), (b)-(iii), (c)-(iv), (d)-(i)', '(a)-(iv), (b)-(iii), (c)-(ii), (d)-(i)', '(a)-(iii), (b)-(ii), (c)-(i), (d)-(iv)', '(a)-(iii), (b)-(iv), (c)-(ii), (d)-(i)'])
Q(27, 'A biconvex lens has radii of curvature, 20 cm each. If the refractive index of the material of the lens is 1.5, the power of the lens is:', ['Infinity', '+2D', '+20D', '+5D'])
nuc = lambda a, z, x: '<sup>%s</sup><sub>%s</sub>%s' % (a, z, x)
Q(28, 'A light ray falls on a glass surface of refractive index √3, at an angle 60°. The angle between the refracted and reflected rays would be:', ['120°', '30°', '60°', '90°'])
Q(29, "In a Young's double slit experiment, a student observes 8 fringes in a certain segment of screen when a monochromatic light of 600 nm wavelength is used. If the wavelength of light is changed to 400 nm, then the number of fringes he would observe in the same region of the screen is",
  ['12', '6', '8', '9'])
o, fq = OF(30, [(0.105, 0.215, 0.43, 0.6), (0.54, 0.215, 0.88, 0.6), (0.105, 0.6, 0.43, 1), (0.54, 0.6, 0.88, 1)])
Q(30, 'The graph which shows the variation of the de Broglie wavelength (λ) of a particle and its associated momentum (p) is:', o, figq=fq)
Vs = 'V' + S('s')
Q(31, 'When two monochromatic light of frequency, υ and υ/2 are incident on a photoelectric metal, their stopping potential becomes ' + Vs + '/2 and ' + Vs + ' respectively. The threshold frequency for this metal is:',
  ['(3/2) υ', '2υ', '3υ', '(2/3) υ'])
Q(32, "Let T" + S(1) + " and T" + S(2) + " be the energy of an electron in the first and second excited states of hydrogen atom, respectively. According to the Bohr's model of an atom, the ratio T" + S(1) + ' : T' + S(2) + ' is:',
  ['9 : 4', '1 : 4', '4 : 1', '4 : 9'])
Q(33, 'In the given nuclear reaction, the element X is: ' + nuc(22, 11, 'Na') + ' → X + e' + P('+') + ' + ν',
  [nuc(22, 12, 'Mg'), nuc(22, 11, 'Na'), nuc(22, 10, 'Ne'), nuc(22, 10, 'Ne')], note='Options c and d are printed identically in the source paper; the official key marks d.')
Q(34, 'In half wave rectification, if the input frequency is 60 Hz, then the output frequency would be:', ['120 Hz', '0', '30 Hz', '60 Hz'])
Q(35, '[FIG:q035-00.png] In the given circuits (a), (b) and (c), the potential drop across the two p-n junctions are equal in:',
  ['Both circuits (a) and (c)', 'Circuit (a) only', 'Circuit (b) only', 'Circuit (c) only'], figq={'q035-00.png': (0.065, 0.0, 0.46, 0.69)})
Q(36, 'The area of a rectangular field (in m' + P(2) + ') of length 55.3 m and breadth 25 m after rounding off the value for correct significant digits is:',
  ['14 × 10' + P(2), '138 × 10' + P(1), '1382', '1382.5'])
Q(37, 'A ball is projected with a velocity, 10 ms' + P('–1') + ', at an angle of 60° with the vertical direction. Its speed at the highest point of its trajectory will be:',
  ['10 ms' + P('–1'), 'Zero', '5√3 ms' + P('–1'), '5 ms' + P('–1')])
Q(38, 'Match List-I and List-II' + ML([('Gravitational constant (G)', '[L' + P(2) + 'T' + P('–2') + ']'), ('Gravitational potential Energy', '[M' + P('–1') + 'L' + P(3) + 'T' + P('–2') + ']'),
      ('Gravitational potential', '[LT' + P('–2') + ']'), ('Gravitational Intensity', '[ML' + P(2) + 'T' + P('–2') + ']')], lab='abcd') + 'Choose the correct answer from the options given below:',
  ['(a)-(iv), (b)-(ii), (c)-(i), (d)-(iii)', '(a)-(ii), (b)-(i), (c)-(iv), (d)-(iii)', '(a)-(ii), (b)-(iv), (c)-(i), (d)-(iii)', '(a)-(ii), (b)-(iv), (c)-(iii), (d)-(i)'])
Q(39, 'Given below are two statements: One is labelled as Assertion (A) and the other is labelled as Reason (R)<br>Assertion (A): The stretching of a spring is determined by the shear modulus of the material of the spring<br>Reason (R): A coil spring of copper has more tensile strength than a steel spring of same dimensions.<br>In the light of the above statements, choose the most appropriate answer from the options given below:',
  ['(A) is false but (R) is true', 'Both (A) and (R) are true and (R) is the correct explanation of (A)', 'Both (A) and (R) are true and (R) is not the correct explanation of (A)', '(A) is true but (R) is false'])
Q(40, 'The volume occupied by the molecules contained in 4.5 kg water at STP, if the intermolecular forces vanish away is:',
  ['5.6 m' + P(3), '5.6 × 10' + P(6) + ' m' + P(3), '5.6 × 10' + P(3) + ' m' + P(3), '5.6 × 10' + P('–3') + ' m' + P(3)])
Q(41, 'Two pendulums of length 121 cm and 100 cm start vibrating in phase. At some instant, the two are at their means position in the same phase. The minimum number of vibrations of the shorter pendulum after which the two are again in phase at the means position is:',
  ['8', '11', '9', '10'])
Q(42, 'Two point charges –q and +q are placed at a distance of L, as shown in the figure [FIG:q042-00.png] The magnitude of electric field intensity at a distance R (R &gt;&gt; L) varies as',
  ['1/R' + P(6), '1/R' + P(2), '1/R' + P(3), '1/R' + P(4)], figq={'q042-00.png': (0.22, 0.19, 0.75, 0.42)})
Q(43, 'A capacitor of capacitance C = 900 pF is charged fully by 100 V battery B as shown in figure (a). Then it is disconnected from the battery and connected to another uncharged capacitor of capacitance C = 900 pF as shown in figure (b). The electrostatic energy stored by the system (b) is [FIG:q043-00.png]',
  [x + ' × 10' + P('–6') + ' J' for x in ['1.5', '4.5', '3.25', '2.25']], figpage={'q043-00.png': ('pages/n2022/p23.png', 1000, 1680, 1560, 1945)})
Q(44, 'A wheatstone bridge is used to determine the value of unknown resistance X by adjusting the variable resistance Y as shown in the figure. For the most precise measurement of X, the resistances P and Q: [FIG:q044-00.png]',
  ['do not play any significant role', 'should be approximately equal to 2X', 'should be approximately equal and are small', 'should be very large and unequal'], figq={'q044-00.png': (0.31, 0.25, 0.67, 0.735)})
Q(45, "From Ampere's circuital law for a long straight wire of circular cross section carrying a steady current, the variation of magnetic field in the inside and outside region of the wire is:",
  ['a linearly decreasing function of distance upto the boundary of the wire and then a linearly increasing one for the outside region.', 'uniform and remains constant for both the regions.',
   'a linearly increasing function of distance upto the boundary of the wire and then decreasing outside region.', 'a linearly increasing function of distance r upto the boundary of the wire 1/r dependence for the outside region.'])
def tt(ys, out='C'):
    rows = ''.join('<tr><td>%s</td><td>%s</td><td>%s</td></tr>' % (a, b, y) for (a, b), y in zip(['00', '01', '10', '11'], ys))
    return '<table class="ml tt"><tr><th>A</th><th>B</th><th>%s</th></tr>%s</table>' % (out, rows)
Q(46, "A big circular coil of 100 turns and average radius 10 m is rotating about its horizontal diameter at 2 rad s" + P('–1') + ". If the vertical component of earth's magnetic field at that place is 2 × 10" + P('–5') + ' T and electrical resistance of the coil is 12.56 Ω, then the maximum induced current in the coil will be:',
  ['2 A', '0.25 A', '1.5 A', '1 A'])
n0 = 'ν' + S(0)
Q(47, 'A series LCR circuit with inductance 10 H, capacitance 10 µF, resistance 50 Ω is connected to an ac source of voltage, V = 200 sin(100t) volt. If resonant frequency of the LCR circuit is ' + n0 + ' and the frequency of the ac source is ν, then:',
  ['ν = 100 Hz; ' + n0 + ' = (100/π) Hz', n0 + ' = ν = 50 Hz', n0 + ' = ν = (50/π) Hz', n0 + ' = (50/π) Hz, ν = 50 Hz'])
Q(48, 'Two transparent media A and B are separated by a plane boundary. The speed of light in those media are 1.5 × 10' + P(8) + ' m/s and 2.0 × 10' + P(8) + ' m/s, respectively. The critical angle for a ray of light for these two media is:',
  ['tan' + P('–1') + '(0.750)', 'sin' + P('–1') + '(0.500)', 'sin' + P('–1') + '(0.750)', 'tan' + P('–1') + '(0.500)'])
Q(49, 'A nucleus of mass number 189 splits into two nuclei having mass number 125 and 64. The ratio of radius of two daughter nuclei respectively is:', ['25 : 16', '1 : 1', '4 : 5', '5 : 4'])
Q(50, '[FIG:q050-00.png] The truth table for the given logic circuit is:', [tt('0101'), tt('0110'), tt('1001'), tt('1010')], figq={'q050-00.png': (0.065, 0.0, 1, 0.3)})
