/* BAIO · I PUC Physics · Chapter 13: Oscillations — original content for the BAIO app */
window.SUBJECT_APP = {
  id:"pu1-phy-ch13", subject:"Physics", cls:'I PUC', ch:13, title:"Oscillations",
  premiumKey:"pu1phych13_premium_unlock", codeKey:"PHY-CH13-PU1-PREMIUM", icon:"🕰️",
  intro:"Periodic and oscillatory motion, period and frequency, displacement, simple harmonic motion and its relation to uniform circular motion, velocity and acceleration in SHM, the force law, energy in SHM, the simple pendulum and the oscillations of a spring.",

  notes:[
    {t:"Periodic and oscillatory motion", b:[
      "A motion that repeats itself at regular intervals of time is <b>periodic</b> (motion of the Earth around the Sun, hands of a clock).",
      "A periodic to-and-fro motion about a mean (equilibrium) position is <b>oscillatory</b> or vibratory (a swing, a pendulum, a loaded spring). Every oscillatory motion is periodic, but not every periodic motion is oscillatory.",
      "<b>Period</b> T: the smallest time after which the motion repeats (s). <b>Frequency</b> ν = 1/T: number of oscillations per second (hertz, Hz).",
      "<b>Displacement</b> x(t): the change of the variable from its equilibrium value. It can be represented by sine and cosine functions.",
      "<b>Angular frequency</b> ω = 2π/T = 2πν (rad s<sup>−1</sup>)."]},
    {t:"Simple harmonic motion", b:[
      "SHM is the motion in which displacement varies sinusoidally with time: x(t) = A cos(ωt + φ).",
      "A is the <b>amplitude</b> (maximum displacement); (ωt + φ) is the <b>phase</b>; φ is the <b>phase constant</b> (initial phase) decided by the initial conditions.",
      "SHM is the projection of uniform circular motion on a diameter of the circle (the reference circle). The radius of the circle is A and the angular speed is ω.",
      "Not every periodic motion is simple harmonic: only those with displacement varying as a single sine or cosine are."]},
    {t:"Velocity and acceleration in SHM", b:[
      "Velocity v(t) = dx/dt = −ωA sin(ωt + φ); in terms of x: v = ±ω√(A<sup>2</sup> − x<sup>2</sup>).",
      "Velocity is maximum (ωA) at the mean position and zero at the extreme positions.",
      "Acceleration a(t) = dv/dt = −ω<sup>2</sup>A cos(ωt + φ) = −ω<sup>2</sup>x.",
      "Acceleration is proportional to displacement and directed towards the mean position. It is maximum (ω<sup>2</sup>A) at the extremes and zero at the mean position.",
      "Velocity leads displacement by π/2; acceleration leads displacement by π."]},
    {t:"Force law for SHM", b:[
      "F = ma = −mω<sup>2</sup>x = −kx, where k = mω<sup>2</sup> is the force constant.",
      "SHM is the motion of a particle under a <b>restoring force proportional to the displacement</b> and opposite to it. This is the defining condition (linear SHM).",
      "ω = √(k/m); T = 2π√(m/k).",
      "Since x is a cosine, the differential equation of SHM is d<sup>2</sup>x/dt<sup>2</sup> + ω<sup>2</sup>x = 0."]},
    {t:"Energy in SHM", b:[
      "Kinetic energy K = ½mv<sup>2</sup> = ½k(A<sup>2</sup> − x<sup>2</sup>) = ½kA<sup>2</sup> sin<sup>2</sup>(ωt + φ).",
      "Potential energy U = ½kx<sup>2</sup> = ½kA<sup>2</sup> cos<sup>2</sup>(ωt + φ).",
      "Total energy E = K + U = ½kA<sup>2</sup> = ½mω<sup>2</sup>A<sup>2</sup>, constant (no friction).",
      "At the mean position E is all kinetic; at the extremes it is all potential. K and U each vary with period T/2.",
      "Average KE = average PE = ¼kA<sup>2</sup> over one cycle. K = U at x = A/√2."]},
    {t:"Oscillations of a spring", b:[
      "A mass m attached to a spring of constant k on a smooth surface: restoring force F = −kx, so it executes SHM with T = 2π√(m/k).",
      "T is independent of the amplitude and of g; the same formula applies to a vertical spring.",
      "Springs in series: 1/k = 1/k<sub>1</sub> + 1/k<sub>2</sub>. Springs in parallel: k = k<sub>1</sub> + k<sub>2</sub>.",
      "Cutting a spring into n equal pieces makes each piece n times stiffer."]},
    {t:"The simple pendulum", b:[
      "A point mass (bob) suspended by a light inextensible string from a rigid support, oscillating in a vertical plane.",
      "Restoring torque τ = −mgL sin θ ≈ −mgLθ for small θ, so the motion is simple harmonic (angular SHM).",
      "Time period T = 2π√(L/g), independent of the mass of the bob and (for small angles) the amplitude.",
      "A <b>seconds pendulum</b> has T = 2 s; its length is about 1 m (0.993 m at g = 9.8 m s<sup>−2</sup>).",
      "A pendulum is used to measure g: g = 4π<sup>2</sup>L/T<sup>2</sup>. In a freely falling lift (g<sub>eff</sub> = 0) a pendulum does not oscillate."]}
  ],

  formulas:[
    ["Frequency and period","ν = 1/T;  ω = 2π/T = 2πν",""],
    ["Displacement in SHM","x = A cos(ωt + φ)",""],
    ["Velocity","v = −ωA sin(ωt + φ) = ±ω√(A<sup>2</sup> − x<sup>2</sup>)","v<sub>max</sub> = ωA"],
    ["Acceleration","a = −ω<sup>2</sup>x","a<sub>max</sub> = ω<sup>2</sup>A"],
    ["Force law","F = −kx;  k = mω<sup>2</sup>",""],
    ["Differential equation","d<sup>2</sup>x/dt<sup>2</sup> + ω<sup>2</sup>x = 0",""],
    ["Kinetic energy","K = ½k(A<sup>2</sup> − x<sup>2</sup>)",""],
    ["Potential energy","U = ½kx<sup>2</sup>",""],
    ["Total energy","E = ½kA<sup>2</sup> = ½mω<sup>2</sup>A<sup>2</sup>",""],
    ["Spring–mass system","T = 2π√(m/k)",""],
    ["Springs in series / parallel","1/k = 1/k<sub>1</sub> + 1/k<sub>2</sub>;  k = k<sub>1</sub> + k<sub>2</sub>",""],
    ["Simple pendulum","T = 2π√(L/g)","small θ"],
    ["Seconds pendulum","T = 2 s;  L ≈ 1 m",""],
    ["Measuring g","g = 4π<sup>2</sup>L/T<sup>2</sup>",""]
  ],

  numericals:[
    {q:"A body in SHM has x = 0.05 cos(4πt) m. Find the amplitude, frequency and period.",
     s:["A = 0.05 m; ω = 4π rad s<sup>−1</sup>","ν = ω/2π = 2 Hz; T = 0.5 s"], a:"5 cm; 2 Hz; 0.5 s"},
    {q:"A particle in SHM has amplitude 4 cm and period 2 s. Find its maximum velocity and acceleration.",
     s:["ω = 2π/T = π rad s<sup>−1</sup>","v<sub>max</sub> = ωA = 0.04π ≈ 0.126 m s<sup>−1</sup>","a<sub>max</sub> = ω<sup>2</sup>A = 0.04π<sup>2</sup> ≈ 0.395 m s<sup>−2</sup>"], a:"0.126 m s<sup>−1</sup>; 0.395 m s<sup>−2</sup>"},
    {q:"Find the speed of a particle in SHM (A = 10 cm, ω = 5 rad s<sup>−1</sup>) when it is 6 cm from the mean position.",
     s:["v = ω√(A<sup>2</sup> − x<sup>2</sup>) = 5√(0.01 − 0.0036)","= 5 × 0.08 = 0.4 m s<sup>−1</sup>"], a:"0.4 m s<sup>−1</sup>"},
    {q:"A 0.5 kg mass on a spring of k = 50 N m<sup>−1</sup> oscillates. Find the period.",
     s:["T = 2π√(m/k) = 2π√(0.5/50)","= 2π × 0.1 ≈ 0.628 s"], a:"≈ 0.63 s"},
    {q:"A spring stretches by 10 cm when a 1 kg mass hangs from it. Find the period of oscillation (g = 10 m s<sup>−2</sup>).",
     s:["k = mg/x = 10/0.1 = 100 N m<sup>−1</sup>","T = 2π√(1/100) = 0.2π ≈ 0.628 s"], a:"≈ 0.63 s"},
    {q:"Find the total energy of a 2 kg mass in SHM with amplitude 0.1 m and ω = 10 rad s<sup>−1</sup>.",
     s:["E = ½mω<sup>2</sup>A<sup>2</sup> = ½ × 2 × 100 × 0.01","= 1 J"], a:"1 J"},
    {q:"At what displacement are the kinetic and potential energies equal in SHM of amplitude A?",
     s:["½k(A<sup>2</sup> − x<sup>2</sup>) = ½kx<sup>2</sup>","A<sup>2</sup> = 2x<sup>2</sup> ⇒ x = A/√2"], a:"x = ±A/√2"},
    {q:"Find the length of a seconds pendulum (g = 9.8 m s<sup>−2</sup>).",
     s:["T = 2 s = 2π√(L/g)","L = gT<sup>2</sup>/4π<sup>2</sup> = 9.8 × 4/39.48 ≈ 0.993 m"], a:"≈ 0.99 m"},
    {q:"A pendulum of length 1 m has period 2 s on the Earth. Find its period on the Moon (g<sub>M</sub> = g/6).",
     s:["T ∝ 1/√g","T<sub>M</sub> = 2√6 ≈ 4.9 s"], a:"≈ 4.9 s"},
    {q:"Two springs of 100 N m<sup>−1</sup> and 300 N m<sup>−1</sup> are connected in series with a 3 kg mass. Find the period.",
     s:["k = (100 × 300)/(100 + 300) = 75 N m<sup>−1</sup>","T = 2π√(3/75) = 2π × 0.2 ≈ 1.26 s"], a:"≈ 1.26 s"},
    {q:"The length of a simple pendulum is increased by 44%. Find the percentage change in its period.",
     s:["T ∝ √L ⇒ T′/T = √1.44 = 1.2","Increase = 20 %"], a:"20 % increase"}
  ],

  mcq:[
    ["Every oscillatory motion is","periodic|simple harmonic|circular|non-periodic",0,"Repeats in time."],
    ["The SI unit of frequency is","second|rad s<sup>−1</sup>|metre|hertz",3,"1 Hz = 1 s<sup>−1</sup>."],
    ["In SHM, acceleration is proportional to","velocity|time|displacement and directed towards the mean position|square of displacement",2,"a = −ω<sup>2</sup>x."],
    ["The velocity of a particle in SHM is maximum at","the extreme positions|the mean position|halfway to the extreme|any position",1,"v = ω√(A<sup>2</sup> − x<sup>2</sup>)."],
    ["The acceleration of a particle in SHM is maximum at","the mean position|the extreme positions|x = A/2|x = A/√2",1,"|a| = ω<sup>2</sup>|x|."],
    ["SHM can be regarded as the projection of","uniform circular motion on a diameter|projectile motion|linear motion|random motion",0,"Reference circle."],
    ["The phase difference between displacement and velocity in SHM is","π|zero|2π|π/2",3,"Sine vs cosine."],
    ["The phase difference between displacement and acceleration in SHM is","π/2|zero|π|π/4",2,"a = −ω<sup>2</sup>x."],
    ["The restoring force in SHM is","F = kx|F = −kx<sup>2</sup>|F = −kx|F = k/x",2,"Hooke-type force."],
    ["Total energy of a particle in SHM is proportional to","amplitude|square of the amplitude|square root of amplitude|displacement",1,"E = ½kA<sup>2</sup>."],
    ["At the mean position, the energy of a particle in SHM is","entirely kinetic|entirely potential|half kinetic, half potential|zero",0,"U = 0 at x = 0."],
    ["The period of a spring–mass system is","2π√(k/m)|2π√(mk)|√(m/k)|2π√(m/k)",3,"Standard result."],
    ["The period of a simple pendulum is independent of","its length|g|the place|the mass of the bob",3,"T = 2π√(L/g)."],
    ["The time period of a seconds pendulum is","1 s|0.5 s|2 s|4 s",2,"One second each way."],
    ["The length of a seconds pendulum is about","0.25 m|1 m|2 m|10 m",1,"≈ 0.99 m."],
    ["If the length of a pendulum is made four times, its period","doubles|becomes four times|halves|is unchanged",0,"T ∝ √L."],
    ["In a freely falling lift, a simple pendulum","does not oscillate|oscillates faster|oscillates slower|has period 2 s",0,"g<sub>eff</sub> = 0, T → ∞."],
    ["Two springs of constants k<sub>1</sub> and k<sub>2</sub> in parallel have effective constant","k<sub>1</sub>k<sub>2</sub>/(k<sub>1</sub> + k<sub>2</sub>)|k<sub>1</sub> − k<sub>2</sub>|√(k<sub>1</sub>k<sub>2</sub>)|k<sub>1</sub> + k<sub>2</sub>",3,"Forces add."],
    ["The differential equation of SHM is","dx/dt + ωx = 0|d<sup>2</sup>x/dt<sup>2</sup> − ω<sup>2</sup>x = 0|d<sup>2</sup>x/dt<sup>2</sup> + ω<sup>2</sup>x = 0|dx/dt = ω<sup>2</sup>x",2,"a = −ω<sup>2</sup>x."],
    ["Kinetic energy in SHM varies with a period of","T|T/2|2T|T/4",1,"sin<sup>2</sup> has half the period."]
  ],

  neet:[
    ["A particle in SHM has velocities 3 m s<sup>−1</sup> and 4 m s<sup>−1</sup> at displacements 4 m and 3 m. Its angular frequency is","2 rad s<sup>−1</sup>|1 rad s<sup>−1</sup>|0.5 rad s<sup>−1</sup>|5 rad s<sup>−1</sup>",1,"9 = ω<sup>2</sup>(A<sup>2</sup> − 16), 16 = ω<sup>2</sup>(A<sup>2</sup> − 9) ⇒ ω = 1, A = 5."],
    ["A mass m on a spring has period T. If the mass is made 4m, the period becomes","2T|4T|T/2|T",0,"T ∝ √m."],
    ["A spring of constant k is cut into two equal halves. The spring constant of each half is","k/2|k|4k|2k",3,"k ∝ 1/length."],
    ["When the displacement is half the amplitude, the fraction of total energy that is kinetic is","1/4|1/2|3/4|1",2,"K = ½k(A<sup>2</sup> − A<sup>2</sup>/4)."],
    ["The time taken by a particle in SHM to go from the mean position to half the amplitude is","T/6|T/4|T/12|T/8",2,"sin ωt = ½ ⇒ ωt = π/6."],
    ["A pendulum clock is taken to a hill top. It will","gain time|lose time|keep correct time|stop",1,"g decreases, T increases."],
    ["The maximum velocity and maximum acceleration of a particle in SHM are 10 m s<sup>−1</sup> and 50 m s<sup>−2</sup>. Its amplitude is","2 m|5 m|0.5 m|20 m",0,"A = v<sup>2</sup>/a = 100/50."],
    ["A simple pendulum in a lift accelerating upward with a has period","2π√(L/(g − a))|2π√(L/g)|infinite|2π√(L/(g + a))",3,"g<sub>eff</sub> = g + a."],
    ["The potential energy of a particle in SHM at x = A/2 is ___ of its total energy.","3/4|1/2|1/8|1/4",3,"U ∝ x<sup>2</sup>."],
    ["The equation x = 3 sin ωt + 4 cos ωt represents SHM of amplitude","7|1|5|12",2,"√(3<sup>2</sup> + 4<sup>2</sup>)."],
    ["A body executes SHM of period 0.2π s. Its acceleration at x = 0.05 m is","5 m s<sup>−2</sup> away from it|5 m s<sup>−2</sup> towards the mean position|0.5 m s<sup>−2</sup>|50 m s<sup>−2</sup>",1,"ω = 10, a = 100 × 0.05."],
    ["Which of these is not simple harmonic?","x = A sin ωt + B sin 2ωt|x = A sin ωt|x = A cos ωt|x = A sin ωt + B cos ωt",0,"Two different frequencies give periodic but non-SHM motion."]
  ],

  kcet:[
    ["The motion of a swing is an example of","rotational motion|random motion|oscillatory motion|translational motion only",2,"To and fro."],
    ["Angular frequency ω is related to frequency ν by","ω = ν/2π|ω = 2πν|ω = πν|ω = ν",1,"Definition."],
    ["The displacement equation of SHM is","x = A sin(ωt + φ)|x = At|x = At<sup>2</sup>|x = A e<sup>t</sup>",0,"Sinusoidal."],
    ["In SHM, the maximum velocity is","Aω<sup>2</sup>|A/ω|ω/A|Aω",3,"At the mean position."],
    ["The total energy of a harmonic oscillator is","maximum at the mean position|zero at the extremes|always increasing|constant",3,"No damping."],
    ["The time period of a simple pendulum depends on","mass of the bob|amplitude (for small angles)|length and g|material of the bob",2,"T = 2π√(L/g)."],
    ["If g decreases, the period of a pendulum","decreases|increases|stays the same|becomes zero",1,"T ∝ 1/√g."],
    ["The force constant k has units","N m<sup>−1</sup>|N m|N|J",0,"F = kx."],
    ["Potential energy in SHM is maximum at","the extreme positions|the mean position|x = A/2|x = A/√2",0,"U = ½kx<sup>2</sup>."],
    ["The motion of the hands of a clock is","oscillatory|simple harmonic|random|periodic but not oscillatory",3,"Rotation, no to-and-fro."],
    ["Average kinetic energy over a cycle in SHM is","½kA<sup>2</sup>|kA<sup>2</sup>|¼kA<sup>2</sup>|zero",2,"Half the total energy."],
    ["The period of a mass on a spring on the Moon compared with the Earth is","larger|the same|smaller|zero",1,"Independent of g."]
  ],

  board:[
    [1,"Define simple harmonic motion.",["The periodic motion in which the restoring force (and acceleration) is proportional to the displacement from the mean position and directed towards it: F = −kx."]],
    [1,"What is a seconds pendulum?",["A simple pendulum whose time period is 2 seconds (length ≈ 1 m)."]],
    [1,"Define amplitude of SHM.",["The maximum displacement of the oscillating particle from its mean position."]],
    [2,"Distinguish between periodic and oscillatory motion with examples.",["Periodic: motion that repeats at regular intervals, e.g. the Earth around the Sun, hands of a clock.","Oscillatory: periodic to-and-fro motion about a mean position, e.g. a simple pendulum, a loaded spring. All oscillatory motions are periodic, but not vice versa."]],
    [2,"Write the expressions for velocity and acceleration of a particle in SHM. Where are they maximum?",["v = ±ω√(A<sup>2</sup> − x<sup>2</sup>), maximum (ωA) at the mean position.","a = −ω<sup>2</sup>x, maximum (ω<sup>2</sup>A) at the extreme positions."]],
    [2,"What happens to the period of a simple pendulum if (i) its length is doubled (ii) it is taken to the Moon?",["(i) T ∝ √L, so T increases by √2 times.","(ii) T ∝ 1/√g; g on the Moon is g/6, so T becomes √6 ≈ 2.45 times."]],
    [3,"Show that the total energy of a particle in SHM is constant.",["x = A cos(ωt + φ), v = −ωA sin(ωt + φ), k = mω<sup>2</sup>.","K = ½mv<sup>2</sup> = ½kA<sup>2</sup> sin<sup>2</sup>(ωt + φ); U = ½kx<sup>2</sup> = ½kA<sup>2</sup> cos<sup>2</sup>(ωt + φ).","E = K + U = ½kA<sup>2</sup>(sin<sup>2</sup> + cos<sup>2</sup>) = ½kA<sup>2</sup>, a constant independent of time."]],
    [3,"Derive the expression for the time period of a loaded spring.",["A mass m attached to a spring of constant k is displaced by x; restoring force F = −kx.","By Newton’s law ma = −kx ⇒ a = −(k/m)x, which is the SHM condition a = −ω<sup>2</sup>x.","ω = √(k/m) and T = 2π/ω = 2π√(m/k)."]],
    [5,"Derive the expression for the time period of a simple pendulum.",["A bob of mass m on a string of length L is displaced through a small angle θ.","The weight mg has a component mg sin θ along the arc, which acts as the restoring force; its torque about the support τ = −mgL sin θ.","For small θ, sin θ ≈ θ, so τ = −mgLθ. Moment of inertia of the bob about the support I = mL<sup>2</sup>.","Iα = −mgLθ ⇒ α = −(g/L)θ, which is angular SHM with ω<sup>2</sup> = g/L.","T = 2π√(L/g): independent of the mass of the bob and (for small angles) the amplitude."]],
    [5,"Show that SHM is the projection of uniform circular motion on a diameter, and derive expressions for displacement, velocity and acceleration.",["A particle P moves on a circle of radius A with constant angular speed ω; at time t the radius OP makes angle (ωt + φ) with the x-axis.","The projection on the x-axis: x = A cos(ωt + φ), which is the displacement of SHM.","The velocity of P is ωA along the tangent; its x-component v = −ωA sin(ωt + φ).","The centripetal acceleration ω<sup>2</sup>A points to O; its x-component a = −ω<sup>2</sup>A cos(ωt + φ) = −ω<sup>2</sup>x.","So the projection performs SHM with amplitude A and angular frequency ω."]]
  ]
};
