/* BAIO · I PUC Physics · Chapter 14: Waves — original content for the BAIO app */
window.SUBJECT_APP = {
  id:"pu1-phy-ch14", subject:"Physics", cls:'I PUC', ch:14, title:"Waves",
  premiumKey:"pu1phych14_premium_unlock", codeKey:"PHY-CH14-PU1-PREMIUM", icon:"🌊",
  intro:"Transverse and longitudinal waves, displacement relation for a progressive wave, amplitude, wavelength, frequency and wave number, speed of a travelling wave on a string and of sound in a medium (Newton’s formula and Laplace’s correction), the principle of superposition, reflection of waves, standing waves and normal modes in strings and pipes, and beats.",

  notes:[
    {t:"Waves and their types", b:[
      "A <b>wave</b> is a disturbance that travels through a medium (or space), carrying energy and momentum without the transport of matter.",
      "<b>Mechanical waves</b> need a material medium (sound, waves on a string). <b>Electromagnetic waves</b> need no medium (light, radio waves). Matter waves are associated with moving particles.",
      "<b>Transverse waves:</b> particles of the medium oscillate perpendicular to the direction of propagation (waves on a string). They form crests and troughs and can travel only in solids (and on liquid surfaces).",
      "<b>Longitudinal waves:</b> particles oscillate along the direction of propagation (sound in air). They form compressions and rarefactions and can travel in solids, liquids and gases."]},
    {t:"Displacement relation for a progressive wave", b:[
      "A sinusoidal wave travelling along +x: y(x, t) = a sin(kx − ωt + φ). For −x: y = a sin(kx + ωt + φ).",
      "<b>Amplitude</b> a: maximum displacement. <b>Wavelength</b> λ: distance between two consecutive crests (or compressions), i.e. the length over which the wave repeats.",
      "<b>Angular wave number</b> k = 2π/λ (rad m<sup>−1</sup>). <b>Angular frequency</b> ω = 2π/T = 2πν.",
      "Wave speed v = λ/T = νλ = ω/k.",
      "Phase difference between two points Δx apart: Δφ = (2π/λ)Δx."]},
    {t:"Speed of waves", b:[
      "Transverse wave on a stretched string: v = √(T/μ), where T is the tension and μ the mass per unit length. It depends on the properties of the medium, not on the frequency.",
      "Longitudinal (sound) wave: v = √(B/ρ) in a fluid (B = bulk modulus); v = √(Y/ρ) in a solid rod. Sound travels fastest in solids and slowest in gases.",
      "<b>Newton’s formula</b> for sound in a gas assumed isothermal changes: v = √(P/ρ) ≈ 280 m s<sup>−1</sup> in air at STP, about 15% too low.",
      "<b>Laplace’s correction:</b> compressions and rarefactions are adiabatic (too fast for heat exchange), so B = γP and v = √(γP/ρ) ≈ 331 m s<sup>−1</sup> in air at STP, agreeing with experiment.",
      "Speed of sound in a gas is independent of pressure (at constant T), increases with temperature (v ∝ √T) and with humidity (moist air is less dense)."]},
    {t:"Superposition and reflection", b:[
      "<b>Principle of superposition:</b> when two or more waves overlap, the resultant displacement is the algebraic sum of the individual displacements: y = y<sub>1</sub> + y<sub>2</sub> + …",
      "Two waves of the same frequency and amplitude a with phase difference φ give a wave of amplitude 2a cos(φ/2): maximum 2a (constructive, φ = 0) and zero (destructive, φ = π).",
      "At a <b>rigid boundary</b> a wave is reflected with a phase change of π (a crest returns as a trough). At an <b>open (free) boundary</b> it is reflected without phase change."]},
    {t:"Standing waves and normal modes", b:[
      "Superposition of two identical waves travelling in opposite directions gives a <b>stationary (standing) wave</b>: y = 2a sin kx cos ωt. The pattern does not travel; energy is not transported.",
      "<b>Nodes</b> are points of zero amplitude (sin kx = 0, x = nλ/2); <b>antinodes</b> are points of maximum amplitude 2a (x = (n + ½)λ/2). Adjacent node and antinode are λ/4 apart; adjacent nodes λ/2 apart.",
      "<b>String fixed at both ends</b> (length L): nodes at both ends; λ<sub>n</sub> = 2L/n, ν<sub>n</sub> = nv/2L, n = 1, 2, 3, … The lowest is the <b>fundamental</b> (first harmonic); all harmonics are present.",
      "<b>Pipe closed at one end</b>: node at the closed end, antinode at the open end; ν = (2n − 1)v/4L — only <b>odd harmonics</b> (ν, 3ν, 5ν, …).",
      "<b>Pipe open at both ends</b>: antinodes at both ends; ν = nv/2L — all harmonics.",
      "The frequencies of a system’s natural standing waves are its <b>normal modes</b>."]},
    {t:"Beats", b:[
      "When two sound waves of slightly different frequencies ν<sub>1</sub> and ν<sub>2</sub> travel together, the loudness rises and falls periodically. This is <b>beats</b>.",
      "Beat frequency ν<sub>beat</sub> = |ν<sub>1</sub> − ν<sub>2</sub>|.",
      "Musicians tune instruments by sounding them with a standard frequency and adjusting until the beats disappear.",
      "Loading a tuning fork with wax lowers its frequency; filing its prongs raises it."]}
  ],

  formulas:[
    ["Progressive wave","y = a sin(kx − ωt + φ)",""],
    ["Wave number and angular frequency","k = 2π/λ;  ω = 2πν",""],
    ["Wave speed","v = νλ = ω/k = λ/T",""],
    ["Phase difference","Δφ = (2π/λ)Δx",""],
    ["Wave on a string","v = √(T/μ)",""],
    ["Sound in a fluid / solid","v = √(B/ρ);  v = √(Y/ρ)",""],
    ["Newton’s formula","v = √(P/ρ)","isothermal"],
    ["Laplace’s correction","v = √(γP/ρ)","adiabatic"],
    ["Temperature dependence","v ∝ √T",""],
    ["Standing wave","y = 2a sin kx cos ωt",""],
    ["String fixed at both ends","ν<sub>n</sub> = nv/2L","all harmonics"],
    ["Closed pipe","ν = (2n − 1)v/4L","odd harmonics"],
    ["Open pipe","ν<sub>n</sub> = nv/2L","all harmonics"],
    ["Beats","ν<sub>beat</sub> = |ν<sub>1</sub> − ν<sub>2</sub>|",""]
  ],

  numericals:[
    {q:"A wave is given by y = 0.02 sin(20x − 400t) (SI). Find the amplitude, wavelength, frequency and speed.",
     s:["a = 0.02 m; k = 20 ⇒ λ = 2π/20 ≈ 0.314 m","ω = 400 ⇒ ν = 400/2π ≈ 63.7 Hz","v = ω/k = 400/20 = 20 m s<sup>−1</sup>"], a:"2 cm; 0.314 m; 63.7 Hz; 20 m s<sup>−1</sup>"},
    {q:"Sound of frequency 512 Hz travels at 340 m s<sup>−1</sup>. Find its wavelength.",
     s:["λ = v/ν = 340/512","≈ 0.66 m"], a:"≈ 0.66 m"},
    {q:"A string of mass 2.5 kg and length 20 m is under a tension of 200 N. Find the speed of a transverse wave on it.",
     s:["μ = 2.5/20 = 0.125 kg m<sup>−1</sup>","v = √(T/μ) = √(200/0.125) = √1600 = 40 m s<sup>−1</sup>"], a:"40 m s<sup>−1</sup>"},
    {q:"Find the speed of sound in air at STP using Newton’s formula and with Laplace’s correction (P = 1.01 × 10<sup>5</sup> Pa, ρ = 1.29 kg m<sup>−3</sup>, γ = 1.4).",
     s:["Newton: v = √(P/ρ) = √(7.83 × 10<sup>4</sup>) ≈ 280 m s<sup>−1</sup>","Laplace: v = √(γP/ρ) = 280 × √1.4 ≈ 331 m s<sup>−1</sup>"], a:"280 m s<sup>−1</sup>; 331 m s<sup>−1</sup>"},
    {q:"The speed of sound in air is 332 m s<sup>−1</sup> at 0 °C. Find it at 91 °C.",
     s:["v ∝ √T: v = 332√(364/273)","= 332 × 1.155 ≈ 383 m s<sup>−1</sup>"], a:"≈ 383 m s<sup>−1</sup>"},
    {q:"Two points on a wave of wavelength 2 m are 0.5 m apart. Find their phase difference.",
     s:["Δφ = (2π/λ)Δx = (2π/2) × 0.5","= π/2"], a:"π/2"},
    {q:"A string 1 m long fixed at both ends has wave speed 200 m s<sup>−1</sup>. Find its fundamental and next two harmonics.",
     s:["ν<sub>1</sub> = v/2L = 200/2 = 100 Hz","ν<sub>2</sub> = 200 Hz, ν<sub>3</sub> = 300 Hz"], a:"100, 200, 300 Hz"},
    {q:"A pipe 20 cm long is closed at one end. Find its fundamental frequency and the next overtone (v = 340 m s<sup>−1</sup>).",
     s:["ν<sub>1</sub> = v/4L = 340/0.8 = 425 Hz","Next: 3ν<sub>1</sub> = 1275 Hz"], a:"425 Hz; 1275 Hz"},
    {q:"Find the fundamental frequency of the same 20 cm pipe if it is open at both ends.",
     s:["ν = v/2L = 340/0.4","= 850 Hz"], a:"850 Hz"},
    {q:"A tuning fork A of 256 Hz gives 4 beats per second with fork B. When B is loaded with wax the beats increase. Find the frequency of B.",
     s:["ν<sub>B</sub> = 256 ± 4 = 260 or 252 Hz","Loading lowers ν<sub>B</sub>; beats increase only if ν<sub>B</sub> moves away from 256, so ν<sub>B</sub> = 252 Hz"], a:"252 Hz"},
    {q:"The distance between two consecutive nodes of a standing wave is 25 cm and the frequency is 680 Hz. Find the wave speed.",
     s:["λ/2 = 0.25 m ⇒ λ = 0.5 m","v = νλ = 680 × 0.5 = 340 m s<sup>−1</sup>"], a:"340 m s<sup>−1</sup>"}
  ],

  mcq:[
    ["A wave transports","energy without transporting matter|matter without energy|both matter and energy|neither",0,"Particles oscillate in place."],
    ["Sound waves in air are","transverse|electromagnetic|non-mechanical|longitudinal",3,"Compressions and rarefactions."],
    ["Transverse waves cannot travel through","solids|stretched strings|gases|the surface of water",2,"No shear in gases."],
    ["The relation between speed, frequency and wavelength is","v = ν/λ|v = νλ|v = λ/ν|v = ν + λ",1,"Fundamental wave relation."],
    ["Angular wave number k is","λ/2π|2π/λ|2πλ|1/λ",1,"Definition."],
    ["The speed of a transverse wave on a string is","√(T/μ)|√(μ/T)|Tμ|T/μ",0,"Tension over linear density."],
    ["Newton’s formula for the speed of sound assumed the process to be","adiabatic|isobaric|isochoric|isothermal",3,"Corrected by Laplace."],
    ["Laplace’s formula for the speed of sound in a gas is","√(P/ρ)|√(ρ/γP)|√(γP/ρ)|γP/ρ",2,"Adiabatic."],
    ["The speed of sound in a gas, at constant temperature, with increase in pressure","increases|decreases|remains the same|becomes zero",2,"P/ρ is constant."],
    ["Sound travels fastest in","water|steel|air|vacuum",1,"Largest elasticity/density ratio."],
    ["The speed of sound in air increases with","temperature and humidity|pressure|density|loudness",0,"v ∝ √T; moist air is lighter."],
    ["When a wave is reflected from a rigid boundary, the phase change is","zero|π/2|2π|π",3,"Crest becomes trough."],
    ["In a stationary wave, the distance between two adjacent nodes is","λ|λ/4|2λ|λ/2",3,"Node to node."],
    ["The distance between a node and the adjacent antinode is","λ/2|λ|λ/4|2λ",2,"Half of λ/2."],
    ["Stationary waves","transport energy|do not transport energy|travel at speed v|have no nodes",1,"Pattern is fixed."],
    ["A pipe closed at one end produces","only odd harmonics|only even harmonics|all harmonics|no harmonics",0,"Node at closed end."],
    ["A pipe open at both ends produces","all harmonics|only odd harmonics|only even harmonics|only the fundamental",0,"Antinodes at both ends."],
    ["The fundamental frequency of a string fixed at both ends is","v/4L|2v/L|v/L|v/2L",3,"λ = 2L."],
    ["Beat frequency equals","their sum|their product|the difference of the two frequencies|their average",2,"|ν<sub>1</sub> − ν<sub>2</sub>|."],
    ["Loading a tuning fork with wax","increases its frequency|decreases its frequency|does not change it|doubles it",1,"More mass, slower vibration."]
  ],

  neet:[
    ["The tension in a string is increased four times. The speed of a transverse wave on it becomes","4 times|2 times|half|16 times",1,"v ∝ √T."],
    ["The equation y = 5 sin(2πt − 0.1πx) has wavelength","20 units|10 units|5 units|0.2 units",0,"k = 0.1π ⇒ λ = 2π/k."],
    ["A closed pipe and an open pipe of the same length: the ratio of their fundamental frequencies is","2 : 1|1 : 4|1 : 1|1 : 2",3,"v/4L : v/2L."],
    ["The temperature at which the speed of sound in air is double that at 27 °C is","54 °C|327 °C|927 °C|1200 °C",2,"T = 4 × 300 = 1200 K."],
    ["An open pipe has a fundamental of 300 Hz. If one end is closed, the fundamental becomes","300 Hz|600 Hz|150 Hz|75 Hz",2,"Halves."],
    ["Two sources of 400 Hz and 404 Hz sound together. The time between two successive maxima of loudness is","4 s|0.25 s|0.5 s|2 s",1,"4 beats per second."],
    ["In a standing wave on a string of length L fixed at both ends, the third harmonic has","4 nodes and 3 antinodes|3 nodes and 3 antinodes|3 nodes and 4 antinodes|2 nodes and 3 antinodes",0,"Including the ends."],
    ["The speed of sound in hydrogen compared with oxygen at the same temperature is","1/4|16 times|2 times|4 times",3,"v ∝ 1/√M."],
    ["Two waves of equal amplitude a and phase difference π/2 superpose. The resultant amplitude is","2a|a|zero|√2 a",3,"2a cos(π/4)."],
    ["A string vibrates in its fundamental at 200 Hz. If its length is halved at the same tension, the fundamental becomes","100 Hz|200 Hz|400 Hz|800 Hz",2,"ν ∝ 1/L."],
    ["The second overtone of a closed pipe is the","third harmonic|fifth harmonic|second harmonic|fourth harmonic",1,"ν, 3ν, 5ν."],
    ["The phase difference between two points separated by λ/4 on a progressive wave is","π/2|π|π/4|2π",0,"2π/λ × λ/4."]
  ],

  kcet:[
    ["Light waves are","mechanical and longitudinal|mechanical and transverse|electromagnetic and transverse|longitudinal",2,"Need no medium."],
    ["Compressions and rarefactions are formed in","transverse waves|longitudinal waves|electromagnetic waves|standing waves only",1,"Pressure variations."],
    ["The SI unit of wavelength is","metre|hertz|m s<sup>−1</sup>|rad",0,"A length."],
    ["The speed of sound in air at 0 °C is about","280 m s<sup>−1</sup>|1500 m s<sup>−1</sup>|3 × 10<sup>8</sup> m s<sup>−1</sup>|331 m s<sup>−1</sup>",3,"Laplace value."],
    ["The principle of superposition states that the resultant displacement is the","product of displacements|largest displacement|average displacement|algebraic sum of individual displacements",3,"y = y<sub>1</sub> + y<sub>2</sub>."],
    ["Points of zero amplitude in a standing wave are","antinodes|crests|nodes|troughs",2,"Destructive interference always."],
    ["Musical instruments are tuned using","reflection|beats|refraction|diffraction",1,"Beats vanish when matched."],
    ["The fundamental frequency of a closed pipe of length L is","v/4L|v/2L|v/L|2v/L",0,"λ = 4L."],
    ["The frequency of a vibrating string increases when its","tension increases|length increases|mass per unit length increases|amplitude increases",0,"ν = (1/2L)√(T/μ)."],
    ["Sound cannot travel through","water|steel|air|vacuum",3,"Mechanical wave."],
    ["The speed of a wave depends on","the amplitude|the source frequency only|the properties of the medium|the loudness",2,"Elasticity and inertia."],
    ["Filing the prongs of a tuning fork","decreases its frequency|increases its frequency|does not change it|stops it vibrating",1,"Less mass."]
  ],

  board:[
    [1,"Distinguish between transverse and longitudinal waves.",["In transverse waves particles oscillate perpendicular to the direction of propagation; in longitudinal waves they oscillate along it."]],
    [1,"What are beats?",["The periodic rise and fall in loudness heard when two sound waves of slightly different frequencies superpose."]],
    [1,"State the principle of superposition of waves.",["When two or more waves overlap, the resultant displacement at any point is the algebraic sum of the displacements due to the individual waves."]],
    [2,"Write the expression for a progressive wave and explain the terms.",["y(x, t) = a sin(kx − ωt + φ).","a is the amplitude, k = 2π/λ the angular wave number, ω = 2πν the angular frequency and φ the initial phase; the wave moves along +x with speed v = ω/k."]],
    [2,"What are nodes and antinodes? Write the distance between two consecutive nodes.",["Nodes: points in a stationary wave where the amplitude is always zero; antinodes: points of maximum amplitude.","Distance between consecutive nodes = λ/2."]],
    [2,"Explain the effect of temperature and pressure on the speed of sound in a gas.",["Pressure: at constant temperature P/ρ stays constant, so the speed is independent of pressure.","Temperature: v = √(γRT/M) ∝ √T, so speed increases with temperature."]],
    [3,"Explain Newton’s formula for the speed of sound and Laplace’s correction.",["Newton assumed the compressions and rarefactions in air are isothermal, so B = P and v = √(P/ρ) ≈ 280 m s<sup>−1</sup> at STP, about 15% less than the measured value.","Laplace pointed out that the changes are very fast and air is a poor conductor, so they are adiabatic: PV<sup>γ</sup> = constant ⇒ B = γP.","v = √(γP/ρ) = 280 × √1.4 ≈ 331 m s<sup>−1</sup>, in agreement with experiment."]],
    [3,"Show that only odd harmonics are present in a pipe closed at one end.",["A closed pipe has a node at the closed end and an antinode at the open end.","So the length L must be an odd number of quarter wavelengths: L = (2n − 1)λ/4.","ν = v/λ = (2n − 1)v/4L, giving ν<sub>1</sub>, 3ν<sub>1</sub>, 5ν<sub>1</sub>, … — only odd harmonics."]],
    [5,"Discuss the formation of stationary waves on a string fixed at both ends and obtain the frequencies of its normal modes.",["A wave y<sub>1</sub> = a sin(kx − ωt) and its reflection y<sub>2</sub> = a sin(kx + ωt) superpose.","y = y<sub>1</sub> + y<sub>2</sub> = 2a sin kx cos ωt: every point oscillates with amplitude 2a sin kx; the pattern does not move.","Nodes where sin kx = 0: x = nλ/2. Antinodes where |sin kx| = 1: x = (n + ½)λ/2.","For a string of length L fixed at both ends, both ends are nodes: L = nλ/2 ⇒ λ<sub>n</sub> = 2L/n.","ν<sub>n</sub> = nv/2L = (n/2L)√(T/μ), n = 1, 2, 3, …; the fundamental is v/2L and all harmonics are present."]],
    [5,"Explain the formation of beats and show that the beat frequency equals the difference of the two frequencies.",["Two waves of equal amplitude and slightly different frequencies ν<sub>1</sub>, ν<sub>2</sub> reach a point: s<sub>1</sub> = a cos 2πν<sub>1</sub>t, s<sub>2</sub> = a cos 2πν<sub>2</sub>t.","Resultant s = 2a cos π(ν<sub>1</sub> − ν<sub>2</sub>)t × cos π(ν<sub>1</sub> + ν<sub>2</sub>)t.","This is a wave of average frequency (ν<sub>1</sub> + ν<sub>2</sub>)/2 whose amplitude 2a cos π(ν<sub>1</sub> − ν<sub>2</sub>)t varies slowly.","The amplitude (loudness) is maximum when cos π(ν<sub>1</sub> − ν<sub>2</sub>)t = ±1, which happens |ν<sub>1</sub> − ν<sub>2</sub>| times per second.","So beat frequency = |ν<sub>1</sub> − ν<sub>2</sub>|. Used in tuning musical instruments."]]
  ]
};
