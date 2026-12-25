/* BAIO · I PUC Physics · Chapter 12: Kinetic Theory — original content for the BAIO app */
window.SUBJECT_APP = {
  id:"pu1-phy-ch12", subject:"Physics", cls:'I PUC', ch:12, title:"Kinetic Theory",
  premiumKey:"pu1phych12_premium_unlock", codeKey:"PHY-CH12-PU1-PREMIUM", icon:"💨",
  intro:"The molecular nature of matter, behaviour of gases and the ideal-gas laws, the kinetic theory of an ideal gas and the pressure it exerts, the kinetic interpretation of temperature, rms speed, the law of equipartition of energy, specific heat capacities of gases and solids, and the mean free path.",

  notes:[
    {t:"Molecular nature of matter", b:[
      "Matter is made of molecules (or atoms) in constant random motion. In gases they are far apart, and the forces between them are negligible except during collisions.",
      "<b>Avogadro’s hypothesis:</b> equal volumes of all gases at the same temperature and pressure contain the same number of molecules.",
      "One mole contains N<sub>A</sub> = 6.02 × 10<sup>23</sup> particles. At STP (273 K, 1 atm) one mole of any gas occupies 22.4 L."]},
    {t:"Behaviour of gases", b:[
      "An <b>ideal gas</b> obeys PV = μRT = Nk<sub>B</sub>T exactly at all pressures and temperatures; real gases approach it at low pressure and high temperature.",
      "R = 8.314 J mol<sup>−1</sup> K<sup>−1</sup>; Boltzmann constant k<sub>B</sub> = R/N<sub>A</sub> = 1.38 × 10<sup>−23</sup> J K<sup>−1</sup>.",
      "<b>Boyle’s law:</b> PV = constant at constant T. <b>Charles’ law:</b> V/T = constant at constant P.",
      "<b>Dalton’s law of partial pressures:</b> the total pressure of a mixture of non-reacting ideal gases is the sum of their partial pressures: P = P<sub>1</sub> + P<sub>2</sub> + …",
      "Real gases deviate from ideal behaviour because their molecules have finite size and attract one another."]},
    {t:"Kinetic theory of an ideal gas", b:[
      "Assumptions: molecules are point masses in random motion; collisions are elastic; no forces between molecules except during collisions; the time of collision is negligible; Newton’s laws apply.",
      "A molecule hitting a wall with velocity v<sub>x</sub> transfers momentum 2mv<sub>x</sub>.",
      "Pressure exerted by the gas: P = ⅓nm v̄<sup>2</sup> = ⅓ρ v̄<sup>2</sup>, where n is the number of molecules per unit volume and v̄<sup>2</sup> the mean of the squares of the speeds.",
      "PV = ⅔N × (½mv̄<sup>2</sup>) = ⅔E, where E is the total translational kinetic energy."]},
    {t:"Kinetic interpretation of temperature", b:[
      "Comparing PV = ⅔E with PV = Nk<sub>B</sub>T: average kinetic energy per molecule ½mv̄<sup>2</sup> = (3/2)k<sub>B</sub>T.",
      "So the absolute temperature of a gas is a measure of the average kinetic energy of its molecules, and is independent of P, V and the nature of the gas.",
      "Total translational KE of one mole = (3/2)RT.",
      "<b>Root mean square speed:</b> v<sub>rms</sub> = √(v̄<sup>2</sup>) = √(3k<sub>B</sub>T/m) = √(3RT/M) = √(3P/ρ). For nitrogen at 300 K it is about 517 m s<sup>−1</sup>.",
      "At the same temperature lighter molecules move faster: v<sub>rms</sub> ∝ 1/√M."]},
    {t:"Law of equipartition of energy", b:[
      "<b>Degrees of freedom</b> (f): the number of independent ways a molecule can store energy. A monatomic gas has 3 (translation); a rigid diatomic gas has 5 (3 translational + 2 rotational); at high temperature vibration adds 2 more.",
      "<b>Law of equipartition:</b> in thermal equilibrium, each quadratic term in the energy (each translational and rotational degree of freedom) has average energy ½k<sub>B</sub>T; each vibrational mode has k<sub>B</sub>T (kinetic + potential).",
      "Internal energy of one mole: U = (f/2)RT."]},
    {t:"Specific heat capacities", b:[
      "Monatomic gas: U = (3/2)RT ⇒ C<sub>v</sub> = (3/2)R, C<sub>p</sub> = (5/2)R, γ = 5/3.",
      "Rigid diatomic gas: U = (5/2)RT ⇒ C<sub>v</sub> = (5/2)R, C<sub>p</sub> = (7/2)R, γ = 7/5. With vibration: C<sub>v</sub> = (7/2)R, γ = 9/7.",
      "Polyatomic gas (non-linear, rigid): C<sub>v</sub> = 3R, C<sub>p</sub> = 4R, γ = 4/3.",
      "In general γ = 1 + 2/f.",
      "Solids (Dulong and Petit): each atom vibrates in 3 dimensions with energy 3k<sub>B</sub>T, so C = 3R ≈ 25 J mol<sup>−1</sup> K<sup>−1</sup>. Carbon is an exception at room temperature.",
      "Water: C ≈ 9R (each of 3 atoms contributes 3R)."]},
    {t:"Mean free path", b:[
      "The average distance a molecule travels between successive collisions: l = 1/(√2 nπd<sup>2</sup>), where d is the molecular diameter and n the number density.",
      "l decreases with increasing density (pressure) and molecular size. For air at STP it is about 10<sup>−7</sup> m, roughly 500 times the molecular diameter.",
      "This explains why gases diffuse slowly even though molecules move fast: they keep colliding."]}
  ],

  formulas:[
    ["Ideal gas equation","PV = μRT = Nk<sub>B</sub>T",""],
    ["Constants","R = 8.314 J mol<sup>−1</sup> K<sup>−1</sup>;  k<sub>B</sub> = 1.38 × 10<sup>−23</sup> J K<sup>−1</sup>;  N<sub>A</sub> = 6.02 × 10<sup>23</sup>",""],
    ["Dalton’s law","P = P<sub>1</sub> + P<sub>2</sub> + …",""],
    ["Pressure of a gas","P = ⅓nm v̄<sup>2</sup> = ⅓ρ v̄<sup>2</sup>",""],
    ["PV and kinetic energy","PV = ⅔E",""],
    ["Average KE per molecule","½mv̄<sup>2</sup> = (3/2)k<sub>B</sub>T",""],
    ["rms speed","v<sub>rms</sub> = √(3k<sub>B</sub>T/m) = √(3RT/M) = √(3P/ρ)",""],
    ["Energy per degree of freedom","½k<sub>B</sub>T",""],
    ["Internal energy (1 mol)","U = (f/2)RT",""],
    ["Monatomic","C<sub>v</sub> = 3R/2;  C<sub>p</sub> = 5R/2;  γ = 5/3",""],
    ["Diatomic (rigid)","C<sub>v</sub> = 5R/2;  C<sub>p</sub> = 7R/2;  γ = 7/5",""],
    ["General γ","γ = 1 + 2/f",""],
    ["Solids","C = 3R","Dulong–Petit"],
    ["Mean free path","l = 1/(√2 nπd<sup>2</sup>)",""]
  ],

  numericals:[
    {q:"Find the number of molecules in 1 cm<sup>3</sup> of a gas at STP.",
     s:["1 mole occupies 22 400 cm<sup>3</sup> at STP","n = 6.02 × 10<sup>23</sup>/22 400 ≈ 2.69 × 10<sup>19</sup>"], a:"≈ 2.7 × 10<sup>19</sup>"},
    {q:"Find the average kinetic energy of a gas molecule at 27 °C.",
     s:["KE = (3/2)k<sub>B</sub>T = 1.5 × 1.38 × 10<sup>−23</sup> × 300","= 6.21 × 10<sup>−21</sup> J"], a:"6.2 × 10<sup>−21</sup> J"},
    {q:"Find the rms speed of oxygen molecules at 300 K (M = 0.032 kg mol<sup>−1</sup>).",
     s:["v<sub>rms</sub> = √(3RT/M) = √(3 × 8.31 × 300/0.032)","= √(2.34 × 10<sup>5</sup>) ≈ 484 m s<sup>−1</sup>"], a:"≈ 484 m s<sup>−1</sup>"},
    {q:"At what temperature is the rms speed of a gas double its value at 27 °C?",
     s:["v<sub>rms</sub> ∝ √T ⇒ T<sub>2</sub> = 4T<sub>1</sub>","= 4 × 300 = 1200 K"], a:"1200 K (927 °C)"},
    {q:"Compare the rms speeds of hydrogen (M = 2) and oxygen (M = 32) at the same temperature.",
     s:["v<sub>rms</sub> ∝ 1/√M","v<sub>H</sub>/v<sub>O</sub> = √(32/2) = 4"], a:"4 : 1"},
    {q:"The density of a gas is 1.25 kg m<sup>−3</sup> at 10<sup>5</sup> Pa. Find the rms speed of its molecules.",
     s:["v<sub>rms</sub> = √(3P/ρ) = √(3 × 10<sup>5</sup>/1.25)","= √(2.4 × 10<sup>5</sup>) ≈ 490 m s<sup>−1</sup>"], a:"≈ 490 m s<sup>−1</sup>"},
    {q:"A vessel contains 2 mol of O<sub>2</sub> and 3 mol of N<sub>2</sub> at a total pressure of 5 atm. Find the partial pressure of O<sub>2</sub>.",
     s:["Partial pressure ∝ moles","P<sub>O2</sub> = (2/5) × 5 = 2 atm"], a:"2 atm"},
    {q:"Find the total internal energy of 1 mole of a diatomic gas at 300 K (rigid molecules).",
     s:["U = (5/2)RT = 2.5 × 8.31 × 300","≈ 6233 J"], a:"≈ 6.2 kJ"},
    {q:"Find γ for a gas whose molecules have 6 degrees of freedom.",
     s:["γ = 1 + 2/f = 1 + 2/6","= 4/3"], a:"4/3"},
    {q:"Estimate the mean free path of N<sub>2</sub> molecules at STP (d = 3 × 10<sup>−10</sup> m, n = 2.7 × 10<sup>25</sup> m<sup>−3</sup>).",
     s:["l = 1/(√2 nπd<sup>2</sup>) = 1/(1.414 × 2.7 × 10<sup>25</sup> × 3.14 × 9 × 10<sup>−20</sup>)","= 1/(1.08 × 10<sup>7</sup>) ≈ 9.3 × 10<sup>−8</sup> m"], a:"≈ 10<sup>−7</sup> m"}
  ],

  mcq:[
    ["Avogadro’s number is","6.02 × 10<sup>23</sup> mol<sup>−1</sup>|1.38 × 10<sup>−23</sup> mol<sup>−1</sup>|8.31 × 10<sup>23</sup>|6.67 × 10<sup>−11</sup>",0,"N<sub>A</sub>."],
    ["One mole of any gas at STP occupies","11.2 L|1 L|224 L|22.4 L",3,"Molar volume."],
    ["The Boltzmann constant is","RN<sub>A</sub>|N<sub>A</sub>/R|R/N<sub>A</sub>|R<sup>2</sup>",2,"k<sub>B</sub> = 1.38 × 10<sup>−23</sup> J K<sup>−1</sup>."],
    ["Real gases behave like ideal gases at","high pressure and low temperature|low pressure and high temperature|high pressure and high temperature|low pressure and low temperature",1,"Molecules far apart, fast."],
    ["In kinetic theory, collisions between molecules are assumed to be","perfectly inelastic|perfectly elastic|partially elastic|absent",1,"No KE loss."],
    ["The pressure of an ideal gas is P =","⅓ρv̄<sup>2</sup>|½ρv̄<sup>2</sup>|ρv̄<sup>2</sup>|⅔ρv̄",0,"From kinetic theory."],
    ["Average kinetic energy of a gas molecule is proportional to","square of temperature|pressure only|volume only|absolute temperature",3,"(3/2)k<sub>B</sub>T."],
    ["The rms speed of gas molecules is proportional to","T|T<sup>2</sup>|√T|1/T",2,"v<sub>rms</sub> = √(3RT/M)."],
    ["At the same temperature, which has the highest rms speed?","oxygen|nitrogen|hydrogen|carbon dioxide",2,"Lightest molecule."],
    ["The total pressure of a mixture of gases equals the sum of partial pressures. This is","Boyle’s law|Dalton’s law|Charles’ law|Avogadro’s law",1,"Partial pressures."],
    ["Degrees of freedom of a monatomic gas are","3|5|6|7",0,"Translation only."],
    ["Degrees of freedom of a rigid diatomic gas are","3|6|7|5",3,"3 translational + 2 rotational."],
    ["Energy associated with each degree of freedom is","k<sub>B</sub>T|(3/2)k<sub>B</sub>T|2k<sub>B</sub>T|½k<sub>B</sub>T",3,"Equipartition."],
    ["C<sub>v</sub> for a monatomic gas is","5R/2|R|3R/2|3R",2,"U = 3RT/2."],
    ["γ for a monatomic gas is","7/5|5/3|4/3|9/7",1,"C<sub>p</sub>/C<sub>v</sub>."],
    ["Molar specific heat of solids (Dulong–Petit) is about","3R|R|2R|5R/2",0,"Six quadratic terms."],
    ["Mean free path decreases when","pressure increases|temperature increases at constant pressure|molecular size decreases|number density decreases",0,"l ∝ 1/n."],
    ["At absolute zero, according to kinetic theory, the kinetic energy of molecules is","maximum|infinite|equal to the potential energy|zero",3,"T = 0."],
    ["The SI unit of the universal gas constant is","J K<sup>−1</sup>|J mol<sup>−1</sup>|J mol<sup>−1</sup> K<sup>−1</sup>|N m<sup>−2</sup>",2,"R = 8.314."],
    ["PV of an ideal gas equals","its total KE|⅔ of its total translational KE|½ of its KE|3/2 of its KE",1,"PV = ⅔E."]
  ],

  neet:[
    ["The rms speed of a gas at 27 °C is v. At 327 °C it is","2v|√2 v|v/√2|4v",1,"T doubles (300 → 600 K)."],
    ["The ratio of rms speeds of He (M = 4) and O<sub>2</sub> (M = 32) at the same temperature is","2√2 : 1|1 : 2√2|8 : 1|1 : 8",0,"√(32/4)."],
    ["For a gas with f degrees of freedom, C<sub>p</sub>/C<sub>v</sub> is","1 + f/2|2/f|f/2|1 + 2/f",3,"γ = (f + 2)/f."],
    ["The average translational KE of a molecule at T is E. At 2T it is","4E|E/2|2E|√2 E",2,"KE ∝ T."],
    ["If the pressure of a gas is doubled at constant temperature, the mean free path","doubles|is unchanged|halves|becomes four times",2,"n doubles."],
    ["A mixture of 1 mole of a monatomic and 1 mole of a diatomic (rigid) gas has C<sub>v</sub> =","3R/2|2R|5R/2|4R",1,"(3R/2 + 5R/2)/2."],
    ["The temperature at which the average KE of a molecule equals 1 eV is about","7730 K|1160 K|300 K|11600 K",0,"(3/2)k<sub>B</sub>T = 1.6 × 10<sup>−19</sup>."],
    ["If the density of a gas is halved at constant pressure, its rms speed becomes","2 times|half|unchanged|√2 times",3,"v ∝ √(P/ρ)."],
    ["The internal energy of 2 moles of a monatomic gas at T is","3RT/2|5RT|RT|3RT",3,"2 × (3/2)RT."],
    ["Kinetic energy of one mole of an ideal gas at 300 K is about (R = 8.31)","2.5 kJ|1.2 kJ|3.7 kJ|7.5 kJ",2,"(3/2)RT ≈ 3740 J."],
    ["The pressure of a gas is 1 atm and density 1.3 kg m<sup>−3</sup>. The rms speed is about","280 m s<sup>−1</sup>|480 m s<sup>−1</sup>|1000 m s<sup>−1</sup>|50 m s<sup>−1</sup>",1,"√(3 × 1.01 × 10<sup>5</sup>/1.3)."],
    ["At high temperature, a diatomic molecule that vibrates has C<sub>v</sub> =","7R/2|5R/2|3R/2|9R/2",0,"5 quadratic terms + 2 from vibration."]
  ],

  kcet:[
    ["Boyle’s law is obeyed at constant","pressure|volume|temperature|density",2,"PV = constant."],
    ["Charles’ law relates volume and","pressure at constant temperature|absolute temperature at constant pressure|mass|density",1,"V ∝ T."],
    ["Temperature of a gas is a measure of","average kinetic energy of molecules|total potential energy|number of molecules|size of molecules",0,"Kinetic interpretation."],
    ["The value of R is","1.38 J mol<sup>−1</sup> K<sup>−1</sup>|0.0821 J mol<sup>−1</sup> K<sup>−1</sup>|6.02 J mol<sup>−1</sup> K<sup>−1</sup>|8.314 J mol<sup>−1</sup> K<sup>−1</sup>",3,"SI value."],
    ["The law of equipartition of energy was given by","Newton|Boyle|Dalton|Maxwell and Boltzmann",3,"Classical statistics."],
    ["C<sub>p</sub> for a diatomic gas (rigid) is","5R/2|3R/2|7R/2|9R/2",2,"C<sub>v</sub> + R."],
    ["The rms speed of nitrogen at room temperature is of the order of","5 m s<sup>−1</sup>|500 m s<sup>−1</sup>|50 000 m s<sup>−1</sup>|3 × 10<sup>8</sup> m s<sup>−1</sup>",1,"≈ 517 m s<sup>−1</sup>."],
    ["Mean free path is","the average distance between successive collisions|the diameter of a molecule|the distance between walls|the wavelength of a molecule",0,"Definition."],
    ["Gases diffuse slowly though molecules move fast because of","frequent collisions|high density|attraction to walls|gravity",0,"Short mean free path."],
    ["Gas pressure is due to","weight of the gas|attraction between molecules|repulsion between molecules|molecules colliding with the walls",3,"Momentum transfer."],
    ["Degrees of freedom of a non-linear polyatomic (rigid) molecule are","5|3|6|7",2,"3 + 3."],
    ["The ratio C<sub>p</sub>/C<sub>v</sub> is always","less than 1|greater than 1|equal to 1|zero",1,"C<sub>p</sub> = C<sub>v</sub> + R."]
  ],

  board:[
    [1,"State Dalton’s law of partial pressures.",["The total pressure of a mixture of non-reacting ideal gases equals the sum of the partial pressures of the individual gases."]],
    [1,"What is mean free path?",["The average distance travelled by a gas molecule between two successive collisions."]],
    [1,"Define degrees of freedom.",["The number of independent ways in which a molecule can move or store energy."]],
    [2,"State the law of equipartition of energy.",["In thermal equilibrium, the total energy of a molecule is equally distributed among all its modes of energy.","Each translational and rotational degree of freedom has average energy ½k<sub>B</sub>T (each vibrational mode k<sub>B</sub>T)."]],
    [2,"Write the expression for the rms speed of gas molecules and explain the symbols.",["v<sub>rms</sub> = √(3k<sub>B</sub>T/m) = √(3RT/M).","k<sub>B</sub> is Boltzmann constant, T absolute temperature, m mass of a molecule, R gas constant, M molar mass."]],
    [2,"Give the kinetic interpretation of temperature.",["From kinetic theory, the average kinetic energy of a molecule ½mv̄<sup>2</sup> = (3/2)k<sub>B</sub>T.","So the absolute temperature of a gas is proportional to the average kinetic energy of its molecules."]],
    [3,"Write any three postulates of the kinetic theory of gases.",["A gas consists of a very large number of identical molecules that behave as point masses in random motion.","Collisions between molecules and with the walls are perfectly elastic.","There are no forces between molecules except during collisions, and the duration of a collision is negligible."]],
    [3,"Using the law of equipartition, find C<sub>v</sub>, C<sub>p</sub> and γ for a monatomic gas.",["A monatomic molecule has 3 translational degrees of freedom: energy per molecule (3/2)k<sub>B</sub>T; per mole U = (3/2)RT.","C<sub>v</sub> = dU/dT = (3/2)R; C<sub>p</sub> = C<sub>v</sub> + R = (5/2)R.","γ = C<sub>p</sub>/C<sub>v</sub> = 5/3 ≈ 1.67."]],
    [5,"Derive the expression for the pressure exerted by an ideal gas on the basis of kinetic theory.",["Consider a cube of side l containing N molecules of mass m. A molecule with velocity (v<sub>x</sub>, v<sub>y</sub>, v<sub>z</sub>) hits the face normal to x and rebounds: momentum change 2mv<sub>x</sub>.","In time Δt, molecules within distance v<sub>x</sub>Δt hit area A: number = ½nAv<sub>x</sub>Δt (half move towards the wall).","Momentum transferred = ½nAv<sub>x</sub>Δt × 2mv<sub>x</sub> = nmv<sub>x</sub><sup>2</sup>AΔt; pressure P = nm v̄<sub>x</sub><sup>2</sup>.","By symmetry v̄<sub>x</sub><sup>2</sup> = v̄<sub>y</sub><sup>2</sup> = v̄<sub>z</sub><sup>2</sup> = ⅓v̄<sup>2</sup>.","So P = ⅓nm v̄<sup>2</sup> = ⅓ρ v̄<sup>2</sup>, and PV = ⅔E where E is the total translational KE."]],
    [5,"Using the law of equipartition of energy, obtain C<sub>v</sub>, C<sub>p</sub> and γ for diatomic gases, with and without vibration, and for solids.",["A rigid diatomic molecule has 3 translational + 2 rotational degrees of freedom: U = (5/2)RT per mole.","C<sub>v</sub> = (5/2)R, C<sub>p</sub> = (7/2)R, γ = 7/5 = 1.4.","If it also vibrates, the vibrational mode adds k<sub>B</sub>T per molecule: U = (7/2)RT; C<sub>v</sub> = (7/2)R, C<sub>p</sub> = (9/2)R, γ = 9/7.","In a solid each atom vibrates along 3 directions with energy 3k<sub>B</sub>T: U = 3RT per mole.","So C = 3R ≈ 25 J mol<sup>−1</sup> K<sup>−1</sup> (Dulong–Petit law); C<sub>p</sub> ≈ C<sub>v</sub> since solids hardly expand."]]
  ]
};
