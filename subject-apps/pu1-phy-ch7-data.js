/* BAIO · I PUC Physics · Chapter 7: Gravitation — original content for the BAIO app */
window.SUBJECT_APP = {
  id:"pu1-phy-ch7", subject:"Physics", cls:'I PUC', ch:7, title:"Gravitation",
  premiumKey:"pu1phych7_premium_unlock", codeKey:"PHY-CH7-PU1-PREMIUM", icon:"🪐",
  intro:"Kepler’s laws of planetary motion, Newton’s universal law of gravitation, the gravitational constant, acceleration due to gravity and its variation with height and depth, gravitational potential energy, escape speed, Earth satellites and the energy of an orbiting satellite.",

  notes:[
    {t:"Kepler’s laws", b:[
      "<b>Law of orbits:</b> every planet moves in an elliptical orbit with the Sun at one of the foci.",
      "<b>Law of areas:</b> the line joining a planet to the Sun sweeps out equal areas in equal intervals of time. So a planet moves faster near the Sun (perihelion) and slower far away (aphelion).",
      "The law of areas follows from <b>conservation of angular momentum</b>, because gravity is a central force: dA/dt = L/2m = constant.",
      "<b>Law of periods:</b> the square of the time period of revolution is proportional to the cube of the semi-major axis: T<sup>2</sup> ∝ a<sup>3</sup>."]},
    {t:"Universal law of gravitation", b:[
      "Every body attracts every other body with a force F = Gm<sub>1</sub>m<sub>2</sub>/r<sup>2</sup> along the line joining them.",
      "G = 6.67 × 10<sup>−11</sup> N m<sup>2</sup> kg<sup>−2</sup> is the universal gravitational constant. It was first measured by <b>Henry Cavendish</b> (1798) with a torsion balance.",
      "Gravitational force is always attractive, acts along the line of centres, is independent of the medium, and obeys the principle of superposition.",
      "A uniform spherical shell attracts an outside point mass as if all its mass were at its centre; the force on a point mass inside the shell is zero.",
      "Gravity is the weakest of the fundamental forces but has infinite range; it governs the motion of planets and galaxies."]},
    {t:"Acceleration due to gravity", b:[
      "At the Earth’s surface g = GM<sub>E</sub>/R<sub>E</sub><sup>2</sup> ≈ 9.8 m s<sup>−2</sup>. It is independent of the mass of the falling body.",
      "<b>Height h above the surface:</b> g(h) = g R<sub>E</sub><sup>2</sup>/(R<sub>E</sub> + h)<sup>2</sup>; for h ≪ R<sub>E</sub>, g(h) ≈ g(1 − 2h/R<sub>E</sub>).",
      "<b>Depth d below the surface:</b> g(d) = g(1 − d/R<sub>E</sub>). At the centre of the Earth g = 0.",
      "So g is maximum at the surface and decreases both above and below it.",
      "Mass of the Earth: M<sub>E</sub> = gR<sub>E</sub><sup>2</sup>/G ≈ 6 × 10<sup>24</sup> kg."]},
    {t:"Gravitational potential energy and potential", b:[
      "Gravitational PE of masses M and m separated by r: U = −GMm/r (zero taken at infinity). It is negative because the force is attractive.",
      "Near the surface, the change in PE when a body is raised through h is mgh (for h ≪ R<sub>E</sub>).",
      "Gravitational <b>potential</b> at distance r from mass M: V = −GM/r (work done per unit mass to bring it from infinity). Unit J kg<sup>−1</sup>.",
      "Gravitational force is conservative; the work done depends only on the initial and final positions."]},
    {t:"Escape speed", b:[
      "The minimum speed with which a body must be projected from the surface so that it never returns: v<sub>e</sub> = √(2GM/R) = √(2gR).",
      "For the Earth, v<sub>e</sub> ≈ 11.2 km s<sup>−1</sup>. For the Moon it is about 2.3 km s<sup>−1</sup>, which is why the Moon has no atmosphere.",
      "Escape speed does not depend on the mass of the body or the direction of projection."]},
    {t:"Earth satellites", b:[
      "A satellite of mass m in a circular orbit of radius r = R<sub>E</sub> + h: the gravitational force provides the centripetal force, so v<sub>o</sub> = √(GM<sub>E</sub>/r).",
      "Close to the surface, v<sub>o</sub> = √(gR<sub>E</sub>) ≈ 7.9 km s<sup>−1</sup>; so v<sub>e</sub> = √2 v<sub>o</sub>.",
      "Time period T = 2π√(r<sup>3</sup>/GM<sub>E</sub>), which is Kepler’s third law. Near the surface T ≈ 85 minutes.",
      "<b>Geostationary satellite:</b> period 24 h, moves from west to east in the equatorial plane at a height of about 35 800 km; used for communication.",
      "<b>Polar satellites:</b> low altitude (500–800 km), pass over the poles, period about 100 min; used for remote sensing and weather.",
      "Astronauts in an orbiting spacecraft feel <b>weightless</b> because they and the craft fall freely together."]},
    {t:"Energy of an orbiting satellite", b:[
      "Kinetic energy K = GM<sub>E</sub>m/2r.",
      "Potential energy U = −GM<sub>E</sub>m/r = −2K.",
      "Total energy E = K + U = −GM<sub>E</sub>m/2r. It is negative, showing the satellite is bound to the Earth.",
      "Binding energy = +GM<sub>E</sub>m/2r: the energy needed to free the satellite from the Earth."]}
  ],

  formulas:[
    ["Newton’s law of gravitation","F = Gm<sub>1</sub>m<sub>2</sub>/r<sup>2</sup>",""],
    ["Gravitational constant","G = 6.67 × 10<sup>−11</sup> N m<sup>2</sup> kg<sup>−2</sup>",""],
    ["Kepler’s third law","T<sup>2</sup> ∝ a<sup>3</sup>",""],
    ["Areal velocity","dA/dt = L/2m","constant"],
    ["g at the surface","g = GM/R<sup>2</sup>",""],
    ["g at height h","g(h) = gR<sup>2</sup>/(R + h)<sup>2</sup> ≈ g(1 − 2h/R)","h ≪ R"],
    ["g at depth d","g(d) = g(1 − d/R)",""],
    ["Gravitational PE","U = −GMm/r",""],
    ["Gravitational potential","V = −GM/r","J kg<sup>−1</sup>"],
    ["Escape speed","v<sub>e</sub> = √(2GM/R) = √(2gR)","11.2 km s<sup>−1</sup> (Earth)"],
    ["Orbital speed","v<sub>o</sub> = √(GM/r);  near surface √(gR)","7.9 km s<sup>−1</sup>"],
    ["Relation","v<sub>e</sub> = √2 v<sub>o</sub>","near surface"],
    ["Period of a satellite","T = 2π√(r<sup>3</sup>/GM)",""],
    ["Energy of a satellite","K = GMm/2r;  U = −GMm/r;  E = −GMm/2r",""],
    ["Mass of the Earth","M = gR<sup>2</sup>/G",""]
  ],

  numericals:[
    {q:"Find the gravitational force between two 50 kg masses 1 m apart.",
     s:["F = Gm<sub>1</sub>m<sub>2</sub>/r<sup>2</sup> = 6.67 × 10<sup>−11</sup> × 50 × 50/1","= 1.67 × 10<sup>−7</sup> N"], a:"1.67 × 10<sup>−7</sup> N"},
    {q:"Calculate the mass of the Earth (g = 9.8 m s<sup>−2</sup>, R = 6.4 × 10<sup>6</sup> m).",
     s:["M = gR<sup>2</sup>/G = 9.8 × (6.4 × 10<sup>6</sup>)<sup>2</sup>/6.67 × 10<sup>−11</sup>","= 6.0 × 10<sup>24</sup> kg"], a:"6 × 10<sup>24</sup> kg"},
    {q:"At what height above the Earth’s surface does g become one-fourth of its surface value?",
     s:["g(h)/g = R<sup>2</sup>/(R + h)<sup>2</sup> = 1/4","(R + h) = 2R ⇒ h = R"], a:"h = R<sub>E</sub> ≈ 6400 km"},
    {q:"Find g at a depth of 1600 km (R = 6400 km, g = 9.8 m s<sup>−2</sup>).",
     s:["g(d) = g(1 − d/R) = 9.8(1 − 1/4)","= 7.35 m s<sup>−2</sup>"], a:"7.35 m s<sup>−2</sup>"},
    {q:"Find the escape speed from the Earth (g = 9.8 m s<sup>−2</sup>, R = 6.4 × 10<sup>6</sup> m).",
     s:["v<sub>e</sub> = √(2gR) = √(2 × 9.8 × 6.4 × 10<sup>6</sup>)","= √(1.25 × 10<sup>8</sup>) ≈ 1.12 × 10<sup>4</sup> m s<sup>−1</sup>"], a:"≈ 11.2 km s<sup>−1</sup>"},
    {q:"A planet has the same density as the Earth but twice its radius. Find its escape speed in terms of the Earth’s.",
     s:["v<sub>e</sub> = √(2GM/R) with M = (4/3)πR<sup>3</sup>ρ ⇒ v<sub>e</sub> ∝ R√ρ","R doubled, ρ same ⇒ v<sub>e</sub> doubles"], a:"2 × 11.2 = 22.4 km s<sup>−1</sup>"},
    {q:"Find the orbital speed of a satellite very close to the Earth’s surface.",
     s:["v<sub>o</sub> = √(gR) = √(9.8 × 6.4 × 10<sup>6</sup>)","≈ 7.9 × 10<sup>3</sup> m s<sup>−1</sup>"], a:"≈ 7.9 km s<sup>−1</sup>"},
    {q:"Two satellites orbit with radii r and 4r. Find the ratio of their periods.",
     s:["T<sup>2</sup> ∝ r<sup>3</sup> ⇒ T<sub>2</sub>/T<sub>1</sub> = (4)<sup>3/2</sup>","= 8"], a:"1 : 8"},
    {q:"A 400 kg satellite is in a circular orbit of radius 2R<sub>E</sub>. Find the energy needed to move it to radius 4R<sub>E</sub>. (g = 9.8, R<sub>E</sub> = 6.4 × 10<sup>6</sup> m)",
     s:["E = −GMm/2r and GM = gR<sub>E</sub><sup>2</sup>","ΔE = GMm(1/4R<sub>E</sub> − 1/8R<sub>E</sub>) = gR<sub>E</sub>m/8","= 9.8 × 6.4 × 10<sup>6</sup> × 400/8 ≈ 3.14 × 10<sup>9</sup> J"], a:"≈ 3.14 × 10<sup>9</sup> J"},
    {q:"How much does a 60 kg man weigh on the Moon, where g is one-sixth of the Earth’s? (g = 9.8 m s<sup>−2</sup>)",
     s:["W = m g/6 = 60 × 9.8/6","= 98 N"], a:"98 N (mass stays 60 kg)"},
    {q:"Find the gravitational PE of a 100 kg body on the Earth’s surface (GM = 4 × 10<sup>14</sup> N m<sup>2</sup> kg<sup>−1</sup>, R = 6.4 × 10<sup>6</sup> m).",
     s:["U = −GMm/R = −4 × 10<sup>14</sup> × 100/6.4 × 10<sup>6</sup>","= −6.25 × 10<sup>9</sup> J"], a:"−6.25 × 10<sup>9</sup> J"},
    {q:"Mars takes 1.88 Earth-years to orbit the Sun. Find its orbital radius in terms of the Earth’s.",
     s:["(r<sub>M</sub>/r<sub>E</sub>)<sup>3</sup> = (T<sub>M</sub>/T<sub>E</sub>)<sup>2</sup> = 1.88<sup>2</sup> = 3.53","r<sub>M</sub>/r<sub>E</sub> = 3.53<sup>1/3</sup> ≈ 1.52"], a:"≈ 1.52 times"}
  ],

  mcq:[
    ["According to Kepler’s first law, planets move in","elliptical orbits with the Sun at a focus|circular orbits with the Sun at the centre|parabolic paths|straight lines",0,"Law of orbits."],
    ["Kepler’s second law is a consequence of conservation of","linear momentum|energy|mass|angular momentum",3,"Gravity is a central force."],
    ["Kepler’s third law states","T ∝ a|T<sup>3</sup> ∝ a<sup>2</sup>|T<sup>2</sup> ∝ a<sup>3</sup>|T ∝ a<sup>2</sup>",2,"Law of periods."],
    ["The value of G was first determined by","Newton|Cavendish|Kepler|Galileo",1,"Torsion balance, 1798."],
    ["The SI unit of G is","N m kg<sup>−1</sup>|N m<sup>2</sup> kg<sup>−2</sup>|N kg<sup>2</sup> m<sup>−2</sup>|kg m s<sup>−2</sup>",1,"From F = Gm<sub>1</sub>m<sub>2</sub>/r<sup>2</sup>."],
    ["If the distance between two masses is doubled, the gravitational force becomes","one-fourth|half|double|four times",0,"F ∝ 1/r<sup>2</sup>."],
    ["The value of g at the centre of the Earth is","9.8 m s<sup>−2</sup>|infinite|maximum|zero",3,"g(d) = g(1 − d/R) with d = R."],
    ["As we go up from the Earth’s surface, g","increases|remains the same|decreases|first increases then decreases",2,"g ∝ 1/(R + h)<sup>2</sup>."],
    ["The acceleration due to gravity is independent of","the mass of the Earth|the radius of the Earth|the mass of the falling body|height",2,"g = GM/R<sup>2</sup>."],
    ["Gravitational potential energy at infinite separation is taken as","maximum positive|zero|−∞|one",1,"Reference level."],
    ["The escape speed from the Earth is about","11.2 km s<sup>−1</sup>|7.9 km s<sup>−1</sup>|3 × 10<sup>8</sup> m s<sup>−1</sup>|2.3 km s<sup>−1</sup>",0,"√(2gR)."],
    ["Escape speed depends on","the mass of the body|the direction of projection|the angle of projection|the mass and radius of the planet",3,"v<sub>e</sub> = √(2GM/R)."],
    ["The orbital speed of a satellite close to the Earth is about","11.2 km s<sup>−1</sup>|1 km s<sup>−1</sup>|30 km s<sup>−1</sup>|7.9 km s<sup>−1</sup>",3,"√(gR)."],
    ["The period of a geostationary satellite is","12 hours|1 hour|24 hours|365 days",2,"Same as the Earth’s rotation."],
    ["The total energy of a satellite in orbit is","positive|negative|zero|infinite",1,"E = −GMm/2r: bound system."],
    ["For an orbiting satellite, the potential energy is equal to","−2 × kinetic energy|2 × kinetic energy|kinetic energy|−kinetic energy",0,"U = −GMm/r, K = GMm/2r."],
    ["Astronauts in an orbiting satellite feel weightless because","they and the satellite are in free fall|there is no gravity in space|the satellite is very far|their mass becomes zero",0,"Both accelerate at the same g."],
    ["The Moon has no atmosphere because","it is too cold|it has no water|it is close to the Earth|its escape speed is low",3,"Gas molecules can easily escape."],
    ["The gravitational force on a point mass inside a uniform spherical shell is","maximum|equal to that at the surface|zero|infinite",2,"Shell theorem."],
    ["Relation between escape speed and orbital speed near the surface is","v<sub>e</sub> = 2v<sub>o</sub>|v<sub>e</sub> = √2 v<sub>o</sub>|v<sub>e</sub> = v<sub>o</sub>|v<sub>o</sub> = √2 v<sub>e</sub>",1,"√(2gR) and √(gR)."]
  ],

  neet:[
    ["The height at which g becomes g/9 is (R = radius of the Earth)","R|2R|3R|R/2",1,"(R + h) = 3R."],
    ["The depth at which g becomes 25% of its surface value is","3R/4|R/4|R/2|R",0,"1 − d/R = 1/4."],
    ["If the radius of the Earth shrinks by 1% with mass constant, g at the surface","decreases by 2%|increases by 1%|is unchanged|increases by 2%",3,"g ∝ R<sup>−2</sup>."],
    ["A planet has mass 2M<sub>E</sub> and radius 2R<sub>E</sub>. Its escape speed compared with the Earth’s is","double|half|the same|four times",2,"√(2G·2M/2R) = √(2GM/R)."],
    ["The ratio of the kinetic energy needed to escape to that needed to orbit close to the surface is","1 : 2|1 : 1|2 : 1|4 : 1",2,"v<sub>e</sub><sup>2</sup>/v<sub>o</sub><sup>2</sup> = 2."],
    ["A satellite orbits at radius r. If r is made 4r, its period becomes","4 times|8 times|2 times|16 times",1,"T ∝ r<sup>3/2</sup>."],
    ["The binding energy of a satellite of mass m in orbit of radius r is","GMm/2r|GMm/r|−GMm/2r|2GMm/r",0,"Energy to free it = −E."],
    ["The work done to move a satellite to a higher orbit","is zero|is negative|depends only on mass|is positive",3,"Total energy becomes less negative."],
    ["If the distance between the Earth and the Sun were halved, the length of a year would be","half|double|unchanged|1/(2√2) of the present",3,"T ∝ r<sup>3/2</sup>."],
    ["The potential energy of a body of mass m at height h = R above the Earth’s surface is","−GMm/R|GMm/2R|−GMm/2R|−2GMm/R",2,"U = −GMm/(R + h)."],
    ["The orbital speed of a satellite does not depend on","the mass of the Earth|its own mass|the radius of the orbit|G",1,"v = √(GM/r)."],
    ["Two bodies of masses m and 4m are 3 m apart. The point where the gravitational field is zero lies ___ from m.","1 m|2 m|1.5 m|0.75 m",0,"x/(3 − x) = 1/2."]
  ],

  kcet:[
    ["Newton’s law of gravitation is an inverse-square law because the force varies as","1/r|r<sup>2</sup>|1/r<sup>2</sup>|1/r<sup>3</sup>",2,"F = Gm<sub>1</sub>m<sub>2</sub>/r<sup>2</sup>."],
    ["The value of g is maximum at","the equator|the poles|the centre of the Earth|a height of 100 km",1,"Polar radius is smallest (and no rotation effect)."],
    ["Weight of a body is maximum at","the poles|the equator|the centre of the Earth|the Moon",0,"g is largest at the poles."],
    ["A geostationary satellite revolves","from east to west|over the poles|in an inclined orbit|from west to east in the equatorial plane",3,"It stays above one point."],
    ["Polar satellites are used mainly for","telephone relay|TV broadcasting only|GPS only|remote sensing and weather",3,"Low altitude, cover the whole Earth."],
    ["The escape speed of a body from the Moon is about","11.2 km s<sup>−1</sup>|7.9 km s<sup>−1</sup>|2.3 km s<sup>−1</sup>|42 km s<sup>−1</sup>",2,"Low mass of the Moon."],
    ["The mass of a body on the Moon compared with the Earth is","one-sixth|the same|six times|zero",1,"Mass does not change."],
    ["If the mass of the Earth doubles with radius unchanged, g becomes","2g|g/2|4g|g",0,"g ∝ M."],
    ["Gravitational potential at a point is","negative|positive|zero|infinite",0,"V = −GM/r."],
    ["The time period of a satellite close to the Earth is about","24 hours|12 hours|1 minute|85 minutes",3,"2π√(R/g)."],
    ["A body is projected with speed greater than the escape speed. It will","orbit the Earth|return to the Earth|leave the Earth’s gravitational field|move in a circle",2,"v > v<sub>e</sub>."],
    ["The constant G is","different on each planet|a universal constant|zero in space|dependent on the medium",1,"Same everywhere."]
  ],

  board:[
    [1,"State Kepler’s law of areas.",["The line joining a planet to the Sun sweeps out equal areas in equal intervals of time."]],
    [1,"What is escape speed?",["The minimum speed with which a body must be projected from a planet’s surface so that it escapes the planet’s gravitational field."]],
    [1,"Why does the Moon have no atmosphere?",["The escape speed on the Moon (≈ 2.3 km s<sup>−1</sup>) is less than the speeds of gas molecules, so the gases escape."]],
    [2,"State Newton’s universal law of gravitation. Write the SI unit of G.",["Every body in the universe attracts every other body with a force directly proportional to the product of their masses and inversely proportional to the square of the distance between them: F = Gm<sub>1</sub>m<sub>2</sub>/r<sup>2</sup>.","SI unit of G: N m<sup>2</sup> kg<sup>−2</sup>."]],
    [2,"What is a geostationary satellite? Mention one use.",["A satellite in the equatorial plane, moving from west to east with a period of 24 h, so it appears fixed above one point on the Earth (height ≈ 35 800 km).","Used for communication (TV, telephone)."]],
    [2,"Why do astronauts feel weightless in an orbiting spacecraft?",["The spacecraft and the astronaut are both in free fall towards the Earth with the same acceleration.","So the floor exerts no normal reaction on the astronaut, and he feels weightless."]],
    [3,"Derive the expression for the acceleration due to gravity at a height h above the Earth’s surface.",["At the surface: g = GM/R<sup>2</sup>. At height h: g(h) = GM/(R + h)<sup>2</sup>.","g(h)/g = R<sup>2</sup>/(R + h)<sup>2</sup> = (1 + h/R)<sup>−2</sup>.","For h ≪ R, using the binomial approximation, g(h) ≈ g(1 − 2h/R). So g decreases with height."]],
    [3,"Derive an expression for the escape speed from the surface of the Earth.",["A body of mass m at the surface has PE −GMm/R. To escape to infinity its total energy must be at least zero.","½mv<sub>e</sub><sup>2</sup> − GMm/R = 0 ⇒ v<sub>e</sub> = √(2GM/R).","Using GM = gR<sup>2</sup>: v<sub>e</sub> = √(2gR) ≈ 11.2 km s<sup>−1</sup> for the Earth."]],
    [5,"Derive the expression for the acceleration due to gravity at a depth d below the Earth’s surface. What is its value at the centre?",["Treat the Earth as a uniform sphere of density ρ. At depth d, the outer shell of thickness d exerts no force on the body.","Only the inner sphere of radius (R − d) attracts: M<sub>d</sub> = (4/3)π(R − d)<sup>3</sup>ρ.","g(d) = GM<sub>d</sub>/(R − d)<sup>2</sup> = (4/3)πGρ(R − d).","At the surface g = (4/3)πGρR. Dividing: g(d) = g(1 − d/R).","At the centre d = R, so g = 0. Thus g decreases linearly with depth."]],
    [5,"Obtain expressions for the orbital speed, period and total energy of a satellite revolving close to the Earth.",["For a circular orbit of radius r: mv<sup>2</sup>/r = GMm/r<sup>2</sup> ⇒ v<sub>o</sub> = √(GM/r).","Close to the surface r ≈ R and GM = gR<sup>2</sup>: v<sub>o</sub> = √(gR) ≈ 7.9 km s<sup>−1</sup>.","Period T = 2πr/v<sub>o</sub> = 2π√(r<sup>3</sup>/GM) ≈ 2π√(R/g) ≈ 85 min.","KE = ½mv<sub>o</sub><sup>2</sup> = GMm/2r; PE = −GMm/r.","Total energy E = −GMm/2r (negative, so the satellite is bound to the Earth)."]]
  ]
};
