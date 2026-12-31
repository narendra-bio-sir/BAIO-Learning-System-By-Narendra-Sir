# I PUC Physics Ch 2 Motion in a Straight Line: Special Edition notes, keyed by NCERT page number.
JOIN = {22: 21, 24: 23, 25: 23, 26: 23}
SEC = {21: 'Example 2.7 · Summary', 23: 'Points to Ponder · Exercises'}
NOTES = {
 13: [{'h': 'Kinematics', 'c': 't', 'b': ['Motion along a straight line: <b>rectilinear motion</b>', 'Kinematics: describes motion without its causes', 'Objects treated as <b>point objects</b> (size ≪ distance moved)']},
      {'h': 'Recall (Class IX)', 'c': 'p', 'b': ['Position, path length, displacement', 'Average velocity = Δx/Δt; average speed = total path / total time']}],
 14: [{'h': '2.2 Instantaneous velocity', 'c': 't', 'fx': [['Velocity', 'v = lim<sub>Δt→0</sub> Δx/Δt = dx/dt']], 'b': ['Slope of the tangent to the x–t graph at that instant (Fig 2.1)', 'Table 2.1: x = 0.08t<sup>3</sup>; as Δt → 0, Δx/Δt → 3.84 m s<sup>−1</sup> at t = 4 s']},
      {'h': 'Two ways to find it', 'c': 'p', 'b': ['<b>Graphically</b>: tangent slope', '<b>Numerically</b>: shrink Δt and watch the limit']}],
 15: [{'h': 'Example 2.1', 'c': 't', 'b': ['x = a + bt<sup>2</sup>, a = 8.5 m, b = 2.5 m s<sup>−2</sup>', 'v = dx/dt = 2bt: v(0) = 0, v(2 s) = <b>10 m s<sup>−1</sup></b>', 'Average velocity between 2 s and 4 s = <b>15 m s<sup>−1</sup></b>']},
      {'h': 'Instantaneous speed', 'c': 'p', 'b': ['Speed = magnitude of velocity', 'Over a finite interval, average speed ≥ |average velocity|']},
      {'h': '2.3 Acceleration', 'c': 'o', 'fx': [['Average', 'a = Δv/Δt'], ['Instantaneous', 'a = dv/dt = d<sup>2</sup>x/dt<sup>2</sup>']], 'b': ['Galileo: rate of change of velocity with <b>time</b> (not distance) is constant in free fall', 'SI unit m s<sup>−2</sup>']}],
 16: [{'h': 'Velocity–time graphs (Fig 2.3)', 'c': 't', 'tb': [['(a)', 'positive direction, positive acceleration'], ['(b)', 'positive direction, negative acceleration'], ['(c)', 'negative direction, negative acceleration'], ['(d)', 'negative acceleration; direction reverses at t<sub>1</sub>']]},
      {'h': 'Graph facts', 'c': 'p', 'b': ['Slope of v–t graph = acceleration', 'x–t graph for constant a is a parabola (Fig 2.2)', 'Acceleration can be non-zero when v = 0 (top of a throw)'], 'tip': 'Speeding up: a along v. Slowing down: a opposite to v'}],
 17: [{'h': 'Area under v–t graph (Fig 2.4)', 'c': 't', 'b': ['Area = <b>displacement</b>', 'Uniform motion: area = uT']},
      {'h': '2.4 Kinematic equations', 'c': 'p', 'b': ['Valid for <b>constant acceleration only</b>', 'From the v–t straight line of slope a (Fig 2.5)'], 'fx': [['First', 'v = v<sub>0</sub> + at'], ['Area of trapezium', 'x = ½(v + v<sub>0</sub>)t']]}],
 18: [{'h': 'The three equations', 'c': 't', 'fx': [['v', 'v = v<sub>0</sub> + at'], ['x', 'x = v<sub>0</sub>t + ½at<sup>2</sup>'], ['v<sup>2</sup>', 'v<sup>2</sup> = v<sub>0</sub><sup>2</sup> + 2ax']], 'b': ['If initial position is x<sub>0</sub>, replace x by x − x<sub>0</sub>']},
      {'h': 'Example 2.2', 'c': 'p', 'b': ['Same equations by calculus: a = dv/dt, then v = dx/dt, integrate']},
      {'h': 'Example 2.3', 'c': 'o', 'b': ['Ball thrown up at 20 m s<sup>−1</sup> from a 25 m building (g = 10)', 'Max height above ground = 25 + 20 = <b>45 m</b>', 'Time to reach ground = <b>5 s</b>']}],
 19: [{'h': 'Example 2.3: two methods', 'c': 't', 'b': ['First method: up (t<sub>1</sub> = 2 s) + down 45 m (t<sub>2</sub> = 3 s)', 'Second method: whole path with y = −25 m, solve quadratic → t = 5 s'], 'tip': 'Choose one origin and sign convention for the whole path'},
      {'h': 'Example 2.4: free fall', 'c': 'p', 'b': ['Released from rest: a = −g = −9.8 m s<sup>−2</sup>', 'v = −gt, y = −½gt<sup>2</sup>, v<sup>2</sup> = −2gy'], 'tip': 'Neglect air resistance'}],
 20: [{'h': 'Free-fall graphs (Fig 2.7)', 'c': 't', 'tb': [['a–t', 'horizontal line at −g'], ['v–t', 'straight line, negative slope'], ['y–t', 'parabola']]},
      {'h': 'Example 2.5: Galileo’s law of odd numbers', 'c': 'p', 'b': ['Distances in equal successive intervals from rest are in the ratio <b>1 : 3 : 5 : 7 …</b>', 'Table 2.2: positions ∝ 1, 4, 9, 16 …']},
      {'h': 'Example 2.6: stopping distance', 'c': 'o', 'fx': [['d<sub>s</sub>', 'v<sub>0</sub><sup>2</sup>/2a']], 'b': ['Doubling speed → stopping distance × 4']}],
 21: [{'h': 'Example 2.7: reaction time', 'c': 't', 'b': ['Ruler dropped, caught after falling d = 21.0 cm', 't = √(2d/g) ≈ <b>0.2 s</b> (Fig 2.8)']},
      {'h': 'Summary', 'c': 'p', 'ck': ['Average velocity Δx/Δt; instantaneous v = dx/dt (slope of x–t)', 'Average acceleration Δv/Δt; instantaneous a = dv/dt (slope of v–t)', 'Area under v–t = displacement', 'Three kinematic equations for constant a']}],
 23: [{'h': 'Points to ponder', 'c': 't', 'b': ['Choose origin and positive direction first, then assign signs', 'Sign of acceleration alone does not tell speeding up or slowing down', 'At the top of a throw: v = 0, a = −g', 'x–t graph never shows two positions at one time; no negative time or path length']},
      {'h': 'Exercises: focus', 'c': 'p', 'ck': ['Point-object cases (2.1)', 'x–t graphs of two children (2.2)', 'Ball dropped 90 m, loses 1/10 speed each bounce (2.8)', 'Distance vs displacement, speed vs velocity (2.9)', 'Situations for graphs; signs in SHM x–t plot (2.15, 2.16)']},
      {'h': 'Quick checks', 'c': 'o', 'qa': [['Ball thrown up: acceleration at the highest point?', 'g, downward (9.8 m s<sup>−2</sup>)'], ['Area under a–t graph gives?', 'Change in velocity'], ['From rest, distance in 2nd second : 1st second?', '3 : 1']]}],
}
