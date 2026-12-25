/* BAIO · I PUC Physics · Chapter 10: Thermal Properties of Matter — original content for the BAIO app */
window.SUBJECT_APP = {
  id:"pu1-phy-ch10", subject:"Physics", cls:'I PUC', ch:10, title:"Thermal Properties of Matter",
  premiumKey:"pu1phych10_premium_unlock", codeKey:"PHY-CH10-PU1-PREMIUM", icon:"🌡️",
  intro:"Temperature and heat, temperature scales, the ideal-gas equation and absolute temperature, thermal expansion of solids, liquids and gases, specific heat capacity, calorimetry, change of state and latent heat, and heat transfer by conduction, convection and radiation, with Newton’s law of cooling.",

  notes:[
    {t:"Temperature and heat", b:[
      "<b>Temperature</b> is a relative measure of hotness or coldness. <b>Heat</b> is the form of energy transferred between a system and its surroundings because of a temperature difference.",
      "SI unit of heat: joule. SI unit of temperature: kelvin (K). 1 calorie = 4.186 J.",
      "Temperature scales: Celsius (ice point 0 °C, steam point 100 °C) and Fahrenheit (32 °F, 212 °F). t<sub>F</sub> = (9/5)t<sub>C</sub> + 32.",
      "Kelvin (absolute) scale: T = t<sub>C</sub> + 273.15. Absolute zero (0 K = −273.15 °C) is the lowest possible temperature.",
      "Ideal gas equation: PV = μRT. The constant-volume gas thermometer uses P ∝ T to define the absolute scale."]},
    {t:"Thermal expansion", b:[
      "<b>Linear expansion:</b> ΔL/L = α<sub>l</sub>ΔT, α<sub>l</sub> = coefficient of linear expansion (K<sup>−1</sup>).",
      "<b>Area expansion:</b> ΔA/A = α<sub>a</sub>ΔT with α<sub>a</sub> = 2α<sub>l</sub>.",
      "<b>Volume expansion:</b> ΔV/V = α<sub>v</sub>ΔT with α<sub>v</sub> = 3α<sub>l</sub>.",
      "For an ideal gas at constant pressure α<sub>v</sub> = 1/T (at 0 °C it is 1/273 K<sup>−1</sup>), much larger than for solids and liquids.",
      "<b>Anomalous expansion of water:</b> water contracts on heating from 0 °C to 4 °C and has maximum density at 4 °C. So lakes freeze at the top first and aquatic life survives below.",
      "Thermal stress: a rod held rigidly at the ends develops stress Yα<sub>l</sub>ΔT when heated. Gaps are left in railway tracks for this reason."]},
    {t:"Specific heat capacity", b:[
      "<b>Heat capacity</b> S = ΔQ/ΔT (J K<sup>−1</sup>).",
      "<b>Specific heat capacity</b> s = ΔQ/(mΔT), heat needed to raise 1 kg through 1 K (J kg<sup>−1</sup> K<sup>−1</sup>). Water has a very high s = 4186 J kg<sup>−1</sup> K<sup>−1</sup>.",
      "<b>Molar specific heat</b> C = ΔQ/(μΔT). For gases, C<sub>p</sub> (constant pressure) > C<sub>v</sub> (constant volume).",
      "Water’s high specific heat makes it a good coolant in car radiators and a heat store in hot-water bags; it also moderates coastal climates."]},
    {t:"Calorimetry", b:[
      "In an isolated system, <b>heat lost by the hot body = heat gained by the cold body</b> (principle of calorimetry).",
      "Q = msΔT for each body. A calorimeter is usually made of copper or aluminium with a stirrer, kept in an insulating jacket."]},
    {t:"Change of state and latent heat", b:[
      "Melting (solid → liquid) happens at the melting point; boiling (liquid → vapour) at the boiling point; the temperature stays constant during a change of state.",
      "<b>Latent heat</b> L = Q/m: heat per unit mass for a change of state without change in temperature. Latent heat of fusion of ice L<sub>f</sub> = 3.33 × 10<sup>5</sup> J kg<sup>−1</sup>; latent heat of vaporisation of water L<sub>v</sub> = 22.6 × 10<sup>5</sup> J kg<sup>−1</sup>.",
      "The melting point of ice decreases with increase in pressure (<b>regelation</b>); the boiling point increases with pressure (pressure cooker).",
      "<b>Sublimation:</b> solid changes directly into vapour (dry ice, camphor, iodine).",
      "Burns from steam at 100 °C are more severe than from water at 100 °C because steam gives out extra latent heat.",
      "The <b>triple point</b> of water (273.16 K and about 611 Pa, i.e. 0.006 atm) is where solid, liquid and vapour coexist."]},
    {t:"Heat transfer", b:[
      "<b>Conduction:</b> transfer through a material by molecular collisions without bulk movement. Rate H = KA(T<sub>C</sub> − T<sub>D</sub>)/L, K = thermal conductivity (W m<sup>−1</sup> K<sup>−1</sup>). Metals are good conductors; air, wood and wool are poor conductors.",
      "<b>Convection:</b> transfer by actual movement of the fluid. Natural convection is driven by gravity (hot fluid rises); forced convection uses a pump or fan. Sea breeze, land breeze and trade winds are convection effects.",
      "<b>Radiation:</b> transfer by electromagnetic waves; needs no medium. The Sun’s heat reaches us by radiation.",
      "A <b>black body</b> absorbs all radiation falling on it. Stefan–Boltzmann law: energy emitted per second H = eσAT<sup>4</sup>, σ = 5.67 × 10<sup>−8</sup> W m<sup>−2</sup> K<sup>−4</sup>.",
      "<b>Wien’s displacement law:</b> λ<sub>m</sub>T = b = 2.9 × 10<sup>−3</sup> m K. Hotter bodies emit most strongly at shorter wavelengths.",
      "Light-coloured clothes are preferred in summer; the greenhouse effect traps infrared radiation near the Earth."]},
    {t:"Newton’s law of cooling", b:[
      "The rate of loss of heat of a body is directly proportional to the difference between its temperature and the surroundings, provided the difference is small: −dQ/dt = k(T<sub>2</sub> − T<sub>1</sub>).",
      "The rate of fall of temperature dT/dt = −K(T − T<sub>s</sub>). A graph of ln(T − T<sub>s</sub>) against time is a straight line.",
      "A hot body cools faster at first and more slowly as it approaches room temperature."]}
  ],

  formulas:[
    ["Celsius–Fahrenheit","t<sub>F</sub> = (9/5)t<sub>C</sub> + 32",""],
    ["Kelvin","T = t<sub>C</sub> + 273.15",""],
    ["Linear expansion","ΔL = α<sub>l</sub>LΔT",""],
    ["Area and volume expansion","α<sub>a</sub> = 2α<sub>l</sub>;  α<sub>v</sub> = 3α<sub>l</sub>",""],
    ["Ideal gas α<sub>v</sub>","α<sub>v</sub> = 1/T","constant P"],
    ["Thermal stress","σ = Yα<sub>l</sub>ΔT",""],
    ["Heat capacity","S = ΔQ/ΔT",""],
    ["Specific heat","Q = msΔT","J kg<sup>−1</sup> K<sup>−1</sup>"],
    ["Latent heat","Q = mL",""],
    ["Calorimetry","heat lost = heat gained",""],
    ["Conduction","H = KA(T<sub>1</sub> − T<sub>2</sub>)/L","W"],
    ["Stefan–Boltzmann law","H = eσAT<sup>4</sup>","σ = 5.67 × 10<sup>−8</sup> W m<sup>−2</sup> K<sup>−4</sup>"],
    ["Wien’s law","λ<sub>m</sub>T = 2.9 × 10<sup>−3</sup> m K",""],
    ["Newton’s law of cooling","dT/dt = −K(T − T<sub>s</sub>)",""],
    ["Units","1 cal = 4.186 J",""],
    ["Water data","s = 4186 J kg<sup>−1</sup> K<sup>−1</sup>;  L<sub>f</sub> = 3.33 × 10<sup>5</sup>;  L<sub>v</sub> = 22.6 × 10<sup>5</sup> J kg<sup>−1</sup>",""]
  ],

  numericals:[
    {q:"Convert 98.6 °F to Celsius and kelvin.",
     s:["t<sub>C</sub> = (5/9)(98.6 − 32) = 37 °C","T = 37 + 273.15 = 310.15 K"], a:"37 °C; 310 K"},
    {q:"At what temperature do the Celsius and Fahrenheit scales give the same reading?",
     s:["t = (9/5)t + 32","−(4/5)t = 32 ⇒ t = −40"], a:"−40°"},
    {q:"A steel rail 10 m long is laid at 20 °C. Find the gap needed at 50 °C (α = 1.2 × 10<sup>−5</sup> K<sup>−1</sup>).",
     s:["ΔL = αLΔT = 1.2 × 10<sup>−5</sup> × 10 × 30","= 3.6 × 10<sup>−3</sup> m"], a:"3.6 mm"},
    {q:"A copper sphere (α<sub>l</sub> = 1.7 × 10<sup>−5</sup> K<sup>−1</sup>) is heated by 100 K. Find the percentage increase in its volume.",
     s:["α<sub>v</sub> = 3α<sub>l</sub> = 5.1 × 10<sup>−5</sup> K<sup>−1</sup>","ΔV/V = 5.1 × 10<sup>−5</sup> × 100 = 5.1 × 10<sup>−3</sup>"], a:"0.51 %"},
    {q:"How much heat is needed to raise 2 kg of water from 20 °C to 80 °C?",
     s:["Q = msΔT = 2 × 4186 × 60","= 5.02 × 10<sup>5</sup> J"], a:"≈ 502 kJ"},
    {q:"0.2 kg of water at 80 °C is mixed with 0.3 kg of water at 30 °C. Find the final temperature.",
     s:["0.2 × (80 − T) = 0.3 × (T − 30)","16 − 0.2T = 0.3T − 9 ⇒ T = 50 °C"], a:"50 °C"},
    {q:"Find the heat needed to convert 1 kg of ice at 0 °C into steam at 100 °C.",
     s:["Melting: 1 × 3.33 × 10<sup>5</sup> = 3.33 × 10<sup>5</sup> J","Heating: 1 × 4186 × 100 = 4.19 × 10<sup>5</sup> J","Boiling: 22.6 × 10<sup>5</sup> J; total ≈ 30.1 × 10<sup>5</sup> J"], a:"≈ 3.0 × 10<sup>6</sup> J"},
    {q:"A copper rod 1 m long with area 4 × 10<sup>−4</sup> m<sup>2</sup> has its ends at 100 °C and 0 °C. Find the heat current (K = 400 W m<sup>−1</sup> K<sup>−1</sup>).",
     s:["H = KAΔT/L = 400 × 4 × 10<sup>−4</sup> × 100/1","= 16 W"], a:"16 W"},
    {q:"The Sun’s surface emits most strongly at 480 nm. Estimate its surface temperature.",
     s:["T = b/λ<sub>m</sub> = 2.9 × 10<sup>−3</sup>/4.8 × 10<sup>−7</sup>","≈ 6000 K"], a:"≈ 6000 K"},
    {q:"A body cools from 80 °C to 50 °C in 5 minutes in a room at 20 °C. Find the time to cool from 60 °C to 30 °C.",
     s:["Using average temperatures: (80 − 50)/5 = K(65 − 20) ⇒ K = 6/45 per min","(60 − 30)/t = K(45 − 20) = (6/45) × 25","t = 30 × 45/150 = 9 min"], a:"9 minutes"},
    {q:"If the absolute temperature of a black body is doubled, by what factor does the power radiated change?",
     s:["H ∝ T<sup>4</sup>","2<sup>4</sup> = 16"], a:"16 times"}
  ],

  mcq:[
    ["The SI unit of temperature is","kelvin|degree Celsius|degree Fahrenheit|calorie",0,"Base unit."],
    ["Absolute zero on the Celsius scale is","0 °C|−100 °C|273.15 °C|−273.15 °C",3,"0 K."],
    ["The temperature at which Celsius and Fahrenheit readings are equal is","40°|0°|−40°|100°",2,"t = 9t/5 + 32."],
    ["The relation between α<sub>v</sub> and α<sub>l</sub> is","α<sub>v</sub> = 2α<sub>l</sub>|α<sub>v</sub> = 3α<sub>l</sub>|α<sub>v</sub> = α<sub>l</sub>|α<sub>v</sub> = α<sub>l</sub>/3",1,"Three dimensions."],
    ["Water has maximum density at","0 °C|4 °C|100 °C|−4 °C",1,"Anomalous expansion."],
    ["Gaps are left between rails to allow for","thermal expansion|contraction in winter only|rusting|vibration",0,"Avoid thermal stress."],
    ["The SI unit of specific heat capacity is","J K<sup>−1</sup>|J kg<sup>−1</sup>|cal g<sup>−1</sup>|J kg<sup>−1</sup> K<sup>−1</sup>",3,"Q/(mΔT)."],
    ["Water is used as a coolant because it has","low specific heat|low density|high specific heat|high viscosity",2,"Absorbs much heat."],
    ["During melting, the temperature of a substance","increases|decreases|remains constant|fluctuates",2,"Heat goes into latent heat."],
    ["Steam at 100 °C causes more severe burns than water at 100 °C because","steam is hotter|steam has latent heat|water is denser|steam is a gas",1,"Extra 22.6 × 10<sup>5</sup> J kg<sup>−1</sup>."],
    ["The boiling point of water in a pressure cooker is","above 100 °C|below 100 °C|exactly 100 °C|0 °C",0,"Higher pressure raises the boiling point."],
    ["Direct change of a solid into vapour is","evaporation|condensation|fusion|sublimation",3,"Camphor, dry ice."],
    ["Heat transfer that needs no medium is","conduction|convection|all of these|radiation",3,"EM waves."],
    ["Sea breeze is an example of","conduction|radiation|convection|reflection",2,"Air currents."],
    ["The SI unit of thermal conductivity is","W m K|W m<sup>−1</sup> K<sup>−1</sup>|J m<sup>−1</sup>|W K",1,"H = KAΔT/L."],
    ["According to Stefan’s law, energy radiated per second is proportional to","T<sup>4</sup>|T|T<sup>2</sup>|T<sup>3</sup>",0,"H = eσAT<sup>4</sup>."],
    ["Wien’s displacement law is","λ<sub>m</sub>T = constant|λ<sub>m</sub>/T = constant|λ<sub>m</sub>T<sup>4</sup> = constant|λ<sub>m</sub> = T",0,"b = 2.9 × 10<sup>−3</sup> m K."],
    ["A perfect black body","reflects all radiation|transmits all radiation|emits no radiation|absorbs all radiation falling on it",3,"Definition."],
    ["Newton’s law of cooling holds for","large temperature differences|vacuum only|small temperature differences|liquids only",2,"Approximation."],
    ["Light-coloured clothes are preferred in summer because they","absorb more heat|reflect more heat|conduct more heat|radiate more heat",1,"Poor absorbers."]
  ],

  neet:[
    ["A metal rod has α = 2 × 10<sup>−5</sup> K<sup>−1</sup>. The percentage increase in its area when heated by 100 K is","0.2 %|0.4 %|0.6 %|0.1 %",1,"2α × ΔT = 4 × 10<sup>−3</sup>."],
    ["10 g of ice at 0 °C is mixed with 10 g of water at 80 °C. The final temperature is (L<sub>f</sub> = 80 cal g<sup>−1</sup>)","0 °C|40 °C|20 °C|10 °C",0,"Heat available 800 cal just melts the ice."],
    ["Two rods of the same length and area with conductivities K and 2K are joined in series. The equivalent conductivity is","3K/2|3K|K/3|4K/3",3,"2K<sub>1</sub>K<sub>2</sub>/(K<sub>1</sub> + K<sub>2</sub>)."],
    ["The temperature of a black body increases from 27 °C to 327 °C. The ratio of energy emitted per second is","1 : 4|1 : 2|1 : 16|1 : 8",2,"(600/300)<sup>4</sup>."],
    ["The wavelength of maximum emission of a body at 2000 K is λ. At 3000 K it is","3λ/2|λ|2λ/3|4λ/9",2,"λT constant."],
    ["A body cools from 70 °C to 60 °C in 5 min. Taking room temperature 30 °C, the time to cool from 60 °C to 50 °C is about","5 min|7 min|10 min|3.5 min",1,"Average excess 35 °C then 25 °C: t = 5 × 35/25."],
    ["A rod held between rigid supports is heated by ΔT. The thermal stress is","Yα ΔT|YΔT/α|αΔT/Y|Y/(αΔT)",0,"Strain αΔT."],
    ["The coefficient of volume expansion of an ideal gas at constant pressure at 27 °C is","1/273 K<sup>−1</sup>|1/27 K<sup>−1</sup>|300 K<sup>−1</sup>|1/300 K<sup>−1</sup>",3,"α<sub>v</sub> = 1/T."],
    ["The heat required to convert 1 g of water at 100 °C into steam is about","80 cal|100 cal|1 cal|540 cal",3,"L<sub>v</sub> = 540 cal g<sup>−1</sup>."],
    ["Which has the highest specific heat?","iron|copper|water|mercury",2,"4186 J kg<sup>−1</sup> K<sup>−1</sup>."],
    ["If the radius of a black sphere is doubled at the same temperature, its rate of radiation becomes","2 times|4 times|8 times|16 times",1,"H ∝ A ∝ r<sup>2</sup>."],
    ["A pendulum clock with a brass rod runs ___ in summer.","slow|fast|correct|stops",0,"Length increases, period increases."]
  ],

  kcet:[
    ["1 calorie is equal to","1 J|418.6 J|4.186 J|0.24 J",2,"Mechanical equivalent of heat."],
    ["Heat flows from one body to another because of difference in","heat content|temperature|mass|specific heat",1,"Definition of heat transfer."],
    ["Lakes freeze at the top first because of","anomalous expansion of water|high specific heat|low conductivity of air|surface tension",0,"Water at 4 °C sinks."],
    ["Pressure lowers the melting point of ice. This is called","sublimation|evaporation|condensation|regelation",3,"Ice skating, wire through ice block."],
    ["The mode of heat transfer in solids is mainly","convection|radiation|evaporation|conduction",3,"No bulk motion."],
    ["The Sun’s heat reaches the Earth by","conduction|convection|radiation|reflection",2,"Through vacuum."],
    ["The Stefan–Boltzmann constant has the value","2.9 × 10<sup>−3</sup> m K|5.67 × 10<sup>−8</sup> W m<sup>−2</sup> K<sup>−4</sup>|6.67 × 10<sup>−11</sup> N m<sup>2</sup> kg<sup>−2</sup>|8.31 J mol<sup>−1</sup> K<sup>−1</sup>",1,"σ."],
    ["Good absorbers of radiation are","good emitters|bad emitters|good reflectors|transparent",0,"Kirchhoff’s idea."],
    ["The temperature at which ice, water and vapour coexist is the","triple point|boiling point|melting point|critical point",0,"273.16 K."],
    ["Cooking takes longer at high altitudes because","water boils above 100 °C|air is cold|gravity is less|water boils below 100 °C",3,"Lower pressure."],
    ["The latent heat of fusion of ice is about","22.6 × 10<sup>5</sup> J kg<sup>−1</sup>|4186 J kg<sup>−1</sup>|3.33 × 10<sup>5</sup> J kg<sup>−1</sup>|80 J kg<sup>−1</sup>",2,"80 cal g<sup>−1</sup>."],
    ["Greenhouse effect is due to trapping of","ultraviolet radiation|infrared radiation|visible light|X-rays",1,"Re-radiated IR."]
  ],

  board:[
    [1,"Define coefficient of linear expansion.",["The fractional increase in length per unit rise in temperature: α<sub>l</sub> = ΔL/(LΔT)."]],
    [1,"What is latent heat?",["The heat absorbed or released per unit mass of a substance during a change of state at constant temperature."]],
    [1,"State Wien’s displacement law.",["The wavelength at which a black body emits maximum energy is inversely proportional to its absolute temperature: λ<sub>m</sub>T = constant (2.9 × 10<sup>−3</sup> m K)."]],
    [2,"What is anomalous expansion of water? Mention its importance.",["Water contracts when heated from 0 °C to 4 °C and expands above 4 °C, so it is densest at 4 °C.","In winter the top layer of a lake freezes first while water at 4 °C stays below, so aquatic life survives."]],
    [2,"State Newton’s law of cooling.",["The rate of loss of heat of a body is directly proportional to the difference in temperature between the body and its surroundings, provided the difference is small.","−dQ/dt = k(T − T<sub>s</sub>)."]],
    [2,"Why are burns from steam more severe than from boiling water?",["Steam at 100 °C gives out its latent heat of vaporisation (22.6 × 10<sup>5</sup> J kg<sup>−1</sup>) on condensing on the skin.","So it releases much more heat than the same mass of water at 100 °C."]],
    [3,"Show that the coefficient of area expansion is twice the coefficient of linear expansion.",["A square plate of side L becomes L(1 + αΔT) on heating.","New area A′ = L<sup>2</sup>(1 + αΔT)<sup>2</sup> ≈ L<sup>2</sup>(1 + 2αΔT) (neglecting α<sup>2</sup> terms).","ΔA/A = 2αΔT, so α<sub>a</sub> = 2α<sub>l</sub>."]],
    [3,"Explain the three modes of heat transfer with one example each.",["Conduction: transfer through a material by molecular collisions without bulk motion — a metal spoon in hot tea gets hot.","Convection: transfer by actual movement of the heated fluid — sea and land breezes, boiling water.","Radiation: transfer by electromagnetic waves without a medium — heat from the Sun reaching the Earth."]],
    [5,"Describe the change of state of water from ice at −10 °C to steam above 100 °C with the help of a temperature-time graph.",["Heat is supplied at a steady rate. From −10 °C to 0 °C the temperature of ice rises (Q = ms<sub>ice</sub>ΔT).","At 0 °C the temperature stays constant while ice melts: latent heat of fusion is absorbed (flat portion).","From 0 °C to 100 °C water warms up (Q = ms<sub>w</sub>ΔT); the slope is smaller because water has a higher specific heat.","At 100 °C the temperature stays constant while water boils: latent heat of vaporisation (longer flat portion since L<sub>v</sub> > L<sub>f</sub>).","Above 100 °C the steam warms up. The flat portions show that during a change of state heat changes the state, not the temperature."]],
    [5,"Derive the expression for the rate of heat flow through a conductor and define thermal conductivity. State the Stefan–Boltzmann law.",["In the steady state, the heat flowing per second H through a bar is proportional to its cross-section A and the temperature difference (T<sub>C</sub> − T<sub>D</sub>), and inversely proportional to its length L.","H = KA(T<sub>C</sub> − T<sub>D</sub>)/L, where K is the thermal conductivity.","Thermal conductivity is the heat flowing per second through unit area of a unit-length bar with unit temperature difference; SI unit W m<sup>−1</sup> K<sup>−1</sup>.","Metals have high K; wood, glass wool and air have low K.","Stefan–Boltzmann law: the energy emitted per second by a body H = eσAT<sup>4</sup>, with σ = 5.67 × 10<sup>−8</sup> W m<sup>−2</sup> K<sup>−4</sup> and e the emissivity (1 for a black body)."]]
  ]
};
