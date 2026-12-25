/* BAIO · I PUC Physics · Chapter 9: Mechanical Properties of Fluids — original content for the BAIO app */
window.SUBJECT_APP = {
  id:"pu1-phy-ch9", subject:"Physics", cls:'I PUC', ch:9, title:"Mechanical Properties of Fluids",
  premiumKey:"pu1phych9_premium_unlock", codeKey:"PHY-CH9-PU1-PREMIUM", icon:"💧",
  intro:"Pressure in fluids and Pascal’s law, variation of pressure with depth, atmospheric and gauge pressure, hydraulic machines, streamline flow and the equation of continuity, Bernoulli’s principle and its applications, viscosity and Stokes’ law, terminal velocity, Reynolds number, surface tension, angle of contact and capillary rise.",

  notes:[
    {t:"Pressure and Pascal’s law", b:[
      "A <b>fluid</b> (liquid or gas) can flow and has no definite shape. It cannot sustain a shear stress at rest.",
      "<b>Pressure</b> P = F/A, the normal force per unit area. SI unit pascal (1 Pa = 1 N m<sup>−2</sup>). It is a scalar.",
      "Other units: 1 atm = 1.013 × 10<sup>5</sup> Pa; 1 bar = 10<sup>5</sup> Pa; 1 torr = 1 mm of Hg = 133 Pa.",
      "<b>Pascal’s law:</b> the pressure in a fluid at rest is the same at all points at the same height; a change in pressure applied to an enclosed fluid is transmitted undiminished to every point of the fluid and the walls of the container.",
      "Density ρ = m/V; for water ρ = 1000 kg m<sup>−3</sup>."]},
    {t:"Variation of pressure with depth", b:[
      "Pressure at depth h in a liquid of density ρ: P = P<sub>a</sub> + ρgh, where P<sub>a</sub> is the atmospheric pressure.",
      "<b>Gauge pressure</b> P − P<sub>a</sub> = ρgh. Pressure depends only on depth, not on the shape of the container (<b>hydrostatic paradox</b>).",
      "Atmospheric pressure is measured with a <b>mercury barometer</b>: a column of about 76 cm of mercury at sea level (P<sub>a</sub> = ρgh).",
      "An open-tube <b>manometer</b> measures gauge pressure from the difference in liquid levels."]},
    {t:"Hydraulic machines", b:[
      "Based on Pascal’s law: F<sub>1</sub>/A<sub>1</sub> = F<sub>2</sub>/A<sub>2</sub>, so F<sub>2</sub> = F<sub>1</sub>A<sub>2</sub>/A<sub>1</sub>. A small force on a small piston produces a large force on a large piston.",
      "Mechanical advantage = A<sub>2</sub>/A<sub>1</sub>. The small piston moves through a larger distance (volume moved is the same), so energy is conserved.",
      "Examples: hydraulic lift, hydraulic press and hydraulic brakes in vehicles."]},
    {t:"Streamline flow and Bernoulli’s principle", b:[
      "<b>Streamline (steady) flow:</b> the velocity of the fluid at each point does not change with time. Streamlines never cross.",
      "<b>Equation of continuity:</b> A<sub>1</sub>v<sub>1</sub> = A<sub>2</sub>v<sub>2</sub> (incompressible fluid) — conservation of mass. The fluid moves faster where the pipe is narrow.",
      "<b>Bernoulli’s principle:</b> along a streamline, P + ½ρv<sup>2</sup> + ρgh = constant (non-viscous, incompressible, steady flow). It is conservation of energy per unit volume.",
      "Where the speed is higher, the pressure is lower.",
      "<b>Torricelli’s law:</b> speed of efflux from a hole at depth h below the open surface v = √(2gh), the same as a freely falling body.",
      "<b>Venturimeter</b> measures flow speed from the pressure difference between the wide and narrow parts.",
      "Other applications: atomiser and spray gun, the lift on an aircraft wing (dynamic lift), the swing of a spinning ball (Magnus effect), and roofs blown off in storms."]},
    {t:"Viscosity", b:[
      "<b>Viscosity</b> is the internal friction between layers of a fluid in relative motion.",
      "Viscous force F = ηA(dv/dx), where η is the <b>coefficient of viscosity</b>. SI unit Pa s (poiseuille); CGS unit poise (1 poise = 0.1 Pa s).",
      "The viscosity of liquids decreases with rise in temperature; that of gases increases.",
      "<b>Stokes’ law:</b> the viscous drag on a small sphere of radius a moving with speed v is F = 6πηav.",
      "<b>Terminal velocity</b> of a sphere falling through a fluid: v<sub>t</sub> = 2a<sup>2</sup>(ρ − σ)g/9η, where ρ is the density of the sphere and σ that of the fluid. Raindrops fall with terminal velocity."]},
    {t:"Reynolds number", b:[
      "Reynolds number R<sub>e</sub> = ρvd/η, a dimensionless number that decides the nature of flow.",
      "R<sub>e</sub> < 1000: streamline (laminar) flow; R<sub>e</sub> > 2000: turbulent flow; between, the flow is unsteady.",
      "The speed above which flow becomes turbulent is the <b>critical speed</b>."]},
    {t:"Surface tension", b:[
      "<b>Surface tension</b> S is the force per unit length acting in the plane of the liquid surface, perpendicular to a line drawn on it. It is also the surface energy per unit area. SI unit N m<sup>−1</sup> or J m<sup>−2</sup>.",
      "It arises because molecules at the surface have extra energy compared with those inside, so the surface tends to have the minimum area. That is why drops and bubbles are spherical.",
      "Surface tension decreases with rise in temperature; it becomes zero at the critical temperature. Detergents and soap reduce it.",
      "Excess pressure inside a liquid drop = 2S/r; inside a soap bubble (two surfaces) = 4S/r; inside an air bubble in a liquid = 2S/r.",
      "<b>Angle of contact</b> θ: the angle between the liquid surface and the solid surface inside the liquid at the point of contact. θ < 90° (water–glass): the liquid wets the solid; θ > 90° (mercury–glass): it does not.",
      "<b>Capillary rise:</b> h = 2S cos θ/(rρg). Water rises in a glass capillary; mercury is depressed. Examples: oil rising in a lamp wick, water rising in plants, blotting paper."]}
  ],

  formulas:[
    ["Pressure","P = F/A","Pa"],
    ["Pressure at depth","P = P<sub>a</sub> + ρgh",""],
    ["Gauge pressure","P − P<sub>a</sub> = ρgh",""],
    ["Hydraulic lift","F<sub>2</sub> = F<sub>1</sub>A<sub>2</sub>/A<sub>1</sub>",""],
    ["Equation of continuity","A<sub>1</sub>v<sub>1</sub> = A<sub>2</sub>v<sub>2</sub>",""],
    ["Bernoulli’s equation","P + ½ρv<sup>2</sup> + ρgh = constant",""],
    ["Torricelli’s law","v = √(2gh)",""],
    ["Viscous force","F = ηA dv/dx","η in Pa s"],
    ["Stokes’ law","F = 6πηav",""],
    ["Terminal velocity","v<sub>t</sub> = 2a<sup>2</sup>(ρ − σ)g/9η",""],
    ["Reynolds number","R<sub>e</sub> = ρvd/η","dimensionless"],
    ["Surface tension","S = F/l = surface energy/area","N m<sup>−1</sup>"],
    ["Excess pressure","drop 2S/r;  soap bubble 4S/r",""],
    ["Capillary rise","h = 2S cos θ/(rρg)",""],
    ["Units","1 atm = 1.013 × 10<sup>5</sup> Pa;  1 poise = 0.1 Pa s",""]
  ],

  numericals:[
    {q:"Find the pressure at a depth of 10 m in water (P<sub>a</sub> = 1.01 × 10<sup>5</sup> Pa, g = 10 m s<sup>−2</sup>).",
     s:["P = P<sub>a</sub> + ρgh = 1.01 × 10<sup>5</sup> + 1000 × 10 × 10","= 2.01 × 10<sup>5</sup> Pa"], a:"≈ 2 atm"},
    {q:"Find the height of a water column equivalent to 1 atm (1.013 × 10<sup>5</sup> Pa, g = 9.8 m s<sup>−2</sup>).",
     s:["h = P/ρg = 1.013 × 10<sup>5</sup>/(1000 × 9.8)","≈ 10.3 m"], a:"≈ 10.3 m"},
    {q:"The pistons of a hydraulic lift have diameters 2 cm and 20 cm. What force on the small piston lifts a 2000 kg car? (g = 10 m s<sup>−2</sup>)",
     s:["A<sub>2</sub>/A<sub>1</sub> = (20/2)<sup>2</sup> = 100","F<sub>1</sub> = 20000/100 = 200 N"], a:"200 N"},
    {q:"Water flows at 2 m s<sup>−1</sup> in a pipe of cross-section 4 cm<sup>2</sup>. Find its speed where the area is 1 cm<sup>2</sup>.",
     s:["A<sub>1</sub>v<sub>1</sub> = A<sub>2</sub>v<sub>2</sub>","v<sub>2</sub> = 4 × 2/1 = 8 m s<sup>−1</sup>"], a:"8 m s<sup>−1</sup>"},
    {q:"Find the speed of efflux of water from a hole 5 m below the surface (g = 10 m s<sup>−2</sup>).",
     s:["v = √(2gh) = √(2 × 10 × 5)","= 10 m s<sup>−1</sup>"], a:"10 m s<sup>−1</sup>"},
    {q:"Air flows over the top of a wing at 70 m s<sup>−1</sup> and under it at 63 m s<sup>−1</sup>. Find the pressure difference (ρ<sub>air</sub> = 1.3 kg m<sup>−3</sup>).",
     s:["ΔP = ½ρ(v<sub>1</sub><sup>2</sup> − v<sub>2</sub><sup>2</sup>) = ½ × 1.3 × (4900 − 3969)","= ½ × 1.3 × 931 ≈ 605 Pa"], a:"≈ 605 Pa"},
    {q:"Find the terminal velocity of a steel ball of radius 1 mm in glycerine (ρ = 7800, σ = 1300 kg m<sup>−3</sup>, η = 0.9 Pa s, g = 10 m s<sup>−2</sup>).",
     s:["v<sub>t</sub> = 2a<sup>2</sup>(ρ − σ)g/9η = 2 × 10<sup>−6</sup> × 6500 × 10/(9 × 0.9)","= 0.13/8.1 ≈ 1.6 × 10<sup>−2</sup> m s<sup>−1</sup>"], a:"≈ 1.6 cm s<sup>−1</sup>"},
    {q:"Find the excess pressure inside a soap bubble of radius 2 cm (S = 0.03 N m<sup>−1</sup>).",
     s:["ΔP = 4S/r = 4 × 0.03/0.02","= 6 Pa"], a:"6 Pa"},
    {q:"How high does water rise in a glass capillary of radius 0.5 mm? (S = 0.07 N m<sup>−1</sup>, θ = 0°, g = 10 m s<sup>−2</sup>)",
     s:["h = 2S cos θ/(rρg) = 2 × 0.07/(5 × 10<sup>−4</sup> × 1000 × 10)","= 0.14/5 = 0.028 m"], a:"2.8 cm"},
    {q:"Find the work done in blowing a soap bubble of radius 5 cm (S = 0.04 N m<sup>−1</sup>).",
     s:["A bubble has two surfaces: ΔA = 2 × 4πr<sup>2</sup> = 8π × 0.0025","W = SΔA = 0.04 × 0.0628 ≈ 2.5 × 10<sup>−3</sup> J"], a:"≈ 2.5 mJ"},
    {q:"Water (η = 10<sup>−3</sup> Pa s) flows at 0.2 m s<sup>−1</sup> in a pipe of diameter 1 cm. Find the Reynolds number and the type of flow.",
     s:["R<sub>e</sub> = ρvd/η = 1000 × 0.2 × 0.01/10<sup>−3</sup>","= 2000 → at the limit of turbulence"], a:"2000 (onset of turbulence)"}
  ],

  mcq:[
    ["The SI unit of pressure is","pascal|newton|joule|watt",0,"1 Pa = 1 N m<sup>−2</sup>."],
    ["Pressure is a","vector quantity|tensor of rank two always|dimensionless quantity|scalar quantity",3,"It has no direction."],
    ["Pascal’s law is the principle of","the barometer only|the venturimeter|the hydraulic lift|the thermometer",2,"Pressure transmitted undiminished."],
    ["Pressure at a depth h in a liquid depends on","shape of the container|depth and density of the liquid|area of the base|volume of liquid",1,"P = P<sub>a</sub> + ρgh."],
    ["1 atm is approximately","10<sup>3</sup> Pa|1.013 × 10<sup>5</sup> Pa|76 Pa|1 Pa",1,"Sea-level pressure."],
    ["The equation of continuity is based on conservation of","mass|energy|momentum|charge",0,"Av = constant."],
    ["Bernoulli’s theorem is based on conservation of","mass|momentum|angular momentum|energy",3,"Energy per unit volume."],
    ["When a fluid speeds up in a narrow pipe, its pressure","increases|remains the same|decreases|becomes infinite",2,"Bernoulli."],
    ["A venturimeter is used to measure","density|viscosity|the rate of flow of a liquid|surface tension",2,"From pressure difference."],
    ["The speed of efflux from a hole at depth h is","2gh|√(2gh)|√(gh)|gh/2",1,"Torricelli’s law."],
    ["The SI unit of coefficient of viscosity is","Pa s|N m|poise|N m<sup>−1</sup>",0,"Poise is CGS."],
    ["The viscosity of a liquid with rise in temperature","increases|remains constant|first increases then decreases|decreases",3,"Molecular cohesion weakens."],
    ["Stokes’ law gives the viscous force as","6πηa<sup>2</sup>v|πηav|6ηav|6πηav",3,"For a small sphere."],
    ["Raindrops fall with constant speed because","there is no gravity|air pushes them up|of terminal velocity|they lose mass",2,"Drag balances weight minus buoyancy."],
    ["Flow is streamline when the Reynolds number is","greater than 2000|less than 1000|exactly 3000|infinite",1,"Low R<sub>e</sub>."],
    ["Surface tension has units","N m<sup>−1</sup>|N m|N m<sup>−2</sup>|J",0,"Force per length."],
    ["Drops of liquid are spherical because of","surface tension|viscosity|gravity|density",0,"Minimum surface area."],
    ["Excess pressure inside a soap bubble of radius r is","2S/r|S/r|8S/r|4S/r",3,"Two surfaces."],
    ["Mercury in a glass capillary","rises|stays at the same level|is depressed|boils",2,"θ > 90°."],
    ["Surface tension of a liquid with rise in temperature","increases|decreases|remains constant|becomes infinite",1,"Zero at the critical temperature."]
  ],

  neet:[
    ["The pistons of a hydraulic press have radii in the ratio 1 : 10. A force of 10 N on the small piston produces a force of","100 N|1000 N|10 N|10000 N",1,"A ratio = 100."],
    ["Water flows through a pipe whose radius halves. The speed becomes","4 times|2 times|half|one-fourth",0,"v ∝ 1/r<sup>2</sup>."],
    ["The terminal velocity of a sphere is proportional to","its radius|1/radius|the cube of its radius|the square of its radius",3,"v<sub>t</sub> ∝ a<sup>2</sup>."],
    ["Eight equal raindrops, each falling with terminal speed v, combine into one drop. Its terminal speed is","2v|8v|4v|v",2,"Radius doubles; v ∝ r<sup>2</sup>."],
    ["The work done to increase the radius of a soap bubble from r to 2r is","12πr<sup>2</sup>S|8πr<sup>2</sup>S|24πr<sup>2</sup>S|4πr<sup>2</sup>S",2,"2 × 4π(4r<sup>2</sup> − r<sup>2</sup>)S."],
    ["If the radius of a capillary is doubled, the height of rise","doubles|halves|is unchanged|becomes four times",1,"h ∝ 1/r."],
    ["The excess pressure inside a liquid drop of radius 1 mm (S = 0.072 N m<sup>−1</sup>) is","144 Pa|72 Pa|288 Pa|36 Pa",0,"2S/r."],
    ["A tank has a hole at depth 20 m below the surface. The speed of water flowing out is (g = 10 m s<sup>−2</sup>)","10 m s<sup>−1</sup>|40 m s<sup>−1</sup>|200 m s<sup>−1</sup>|20 m s<sup>−1</sup>",3,"√(400)."],
    ["A small sphere falls through a viscous liquid. Its acceleration","increases continuously|remains g|is always zero|decreases to zero",3,"It reaches terminal velocity."],
    ["The gauge pressure at the bottom of a 2 m deep pool (g = 10 m s<sup>−2</sup>) is","2 × 10<sup>5</sup> Pa|1.2 × 10<sup>5</sup> Pa|2 × 10<sup>4</sup> Pa|2 × 10<sup>3</sup> Pa",2,"ρgh."],
    ["The dimensional formula of coefficient of viscosity is","[MLT<sup>−1</sup>]|[ML<sup>−1</sup>T<sup>−1</sup>]|[ML<sup>−2</sup>T<sup>−2</sup>]|[ML<sup>2</sup>T<sup>−1</sup>]",1,"F = ηA dv/dx."],
    ["The lift on an aircraft wing is explained by","Bernoulli’s principle|Pascal’s law|Archimedes’ principle|Stokes’ law",0,"Faster air above, lower pressure."]
  ],

  kcet:[
    ["Hydraulic brakes work on","Bernoulli’s principle|Stokes’ law|Pascal’s law|Hooke’s law",2,"Pressure transmission."],
    ["Atmospheric pressure is measured with a","manometer|barometer|venturimeter|hydrometer",1,"Mercury column."],
    ["The height of mercury column at sea level is about","76 cm|10 m|1 m|7.6 cm",0,"1 atm."],
    ["Streamlines","always cross|form closed loops in pipes|are always circular|never cross each other",3,"Unique velocity at each point."],
    ["Roofs are blown off during storms because","the pressure inside falls|air is heavy|of viscosity|the pressure above the roof falls",3,"Fast wind, low pressure above."],
    ["1 poise equals","10 Pa s|1 Pa s|0.1 Pa s|100 Pa s",2,"CGS to SI."],
    ["Viscosity of gases with rise in temperature","decreases|increases|remains constant|becomes zero",1,"Molecular momentum transfer increases."],
    ["Reynolds number is","dimensionless|measured in Pa s|measured in m s<sup>−1</sup>|measured in N",0,"ρvd/η."],
    ["Detergents clean clothes because they","reduce surface tension|increase surface tension|increase viscosity|increase density",0,"Better wetting."],
    ["Water rises in a capillary because the angle of contact is","obtuse|90°|180°|acute",3,"cos θ > 0."],
    ["Oil rises in the wick of a lamp due to","viscosity|gravity|capillary action|pressure",2,"Surface tension."],
    ["Surface tension is numerically equal to","force per unit area|surface energy per unit area|energy per unit volume|pressure",1,"S = W/ΔA."]
  ],

  board:[
    [1,"State Pascal’s law.",["A change in pressure applied to an enclosed fluid at rest is transmitted undiminished to every point of the fluid and to the walls of the container."]],
    [1,"What is terminal velocity?",["The constant maximum velocity attained by a body falling through a viscous fluid, when the net force on it becomes zero."]],
    [1,"Define angle of contact.",["The angle between the tangent to the liquid surface and the solid surface inside the liquid at the point of contact."]],
    [2,"State and explain the equation of continuity.",["For steady flow of an incompressible fluid, the mass flowing per second is the same at every cross-section: A<sub>1</sub>v<sub>1</sub> = A<sub>2</sub>v<sub>2</sub>.","So the fluid flows faster where the tube is narrow. It follows from conservation of mass."]],
    [2,"Define viscosity and coefficient of viscosity. Write the SI unit.",["Viscosity is the internal friction between layers of a fluid in relative motion.","η is the viscous force per unit area per unit velocity gradient: F = ηA dv/dx; SI unit Pa s (N s m<sup>−2</sup>)."]],
    [2,"Why are drops and bubbles spherical?",["Surface tension makes the liquid surface behave like a stretched membrane that tends to have the minimum area.","For a given volume a sphere has the least surface area."]],
    [3,"State Stokes’ law and obtain the expression for terminal velocity.",["Stokes’ law: viscous drag on a sphere of radius a moving with speed v in a fluid of viscosity η is F = 6πηav.","At terminal velocity, weight = buoyancy + drag: (4/3)πa<sup>3</sup>ρg = (4/3)πa<sup>3</sup>σg + 6πηav<sub>t</sub>.","v<sub>t</sub> = 2a<sup>2</sup>(ρ − σ)g/9η."]],
    [3,"Explain the working of a hydraulic lift.",["Two pistons of areas A<sub>1</sub> (small) and A<sub>2</sub> (large) are connected by a tube filled with liquid.","A force F<sub>1</sub> on the small piston creates pressure F<sub>1</sub>/A<sub>1</sub>, transmitted undiminished (Pascal’s law).","Force on the large piston F<sub>2</sub> = F<sub>1</sub>A<sub>2</sub>/A<sub>1</sub> — much larger, so heavy loads like cars can be lifted."]],
    [5,"State and prove Bernoulli’s theorem.",["Statement: for streamline flow of a non-viscous, incompressible fluid, P + ½ρv<sup>2</sup> + ρgh is constant along a streamline.","Consider fluid between sections B (area A<sub>1</sub>, pressure P<sub>1</sub>, speed v<sub>1</sub>, height h<sub>1</sub>) and C (A<sub>2</sub>, P<sub>2</sub>, v<sub>2</sub>, h<sub>2</sub>). In time Δt a volume ΔV = A<sub>1</sub>v<sub>1</sub>Δt = A<sub>2</sub>v<sub>2</sub>Δt passes.","Net work done by pressure forces: W = (P<sub>1</sub> − P<sub>2</sub>)ΔV.","Change in KE = ½ρΔV(v<sub>2</sub><sup>2</sup> − v<sub>1</sub><sup>2</sup>); change in PE = ρgΔV(h<sub>2</sub> − h<sub>1</sub>).","By the work-energy theorem: (P<sub>1</sub> − P<sub>2</sub>) = ½ρ(v<sub>2</sub><sup>2</sup> − v<sub>1</sub><sup>2</sup>) + ρg(h<sub>2</sub> − h<sub>1</sub>) ⇒ P + ½ρv<sup>2</sup> + ρgh = constant."]],
    [5,"Derive the expression for the height of capillary rise.",["A capillary of radius r dips in a liquid of surface tension S and angle of contact θ; the meniscus is concave with radius R = r/cos θ.","The pressure just below the meniscus is less than atmospheric by 2S/R = 2S cos θ/r.","Liquid rises until the hydrostatic pressure of the column balances this: hρg = 2S cos θ/r.","h = 2S cos θ/(rρg).","So h ∝ 1/r: the narrower the tube, the higher the rise; for θ > 90° (mercury) h is negative (depression)."]]
  ]
};
