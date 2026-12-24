/* BAIO · I PUC Physics · Chapter 8: Mechanical Properties of Solids — original content for the BAIO app */
window.SUBJECT_APP = {
  id:"pu1-phy-ch8", subject:"Physics", cls:'I PUC', ch:8, title:"Mechanical Properties of Solids",
  premiumKey:"pu1phych8_premium_unlock", codeKey:"PHY-CH8-PU1-PREMIUM", icon:"🧱",
  intro:"Elasticity and plasticity, stress and strain, Hooke’s law, the stress-strain curve, Young’s modulus, shear modulus and bulk modulus, Poisson’s ratio, elastic potential energy and the applications of elastic behaviour of materials.",

  notes:[
    {t:"Elasticity and plasticity", b:[
      "A solid has a definite shape and size. When a force (load) deforms it, it may regain its shape when the force is removed.",
      "<b>Elasticity:</b> the property of a body by which it regains its original size and shape when the deforming force is removed. Example: a steel wire within limits, rubber.",
      "<b>Plasticity:</b> the property by which a body does not regain its original shape after the force is removed. Example: putty, mud, wet clay.",
      "No body is perfectly elastic or perfectly plastic. Quartz fibre comes close to perfectly elastic; putty close to perfectly plastic.",
      "When a body is deformed, internal restoring forces develop that oppose the deformation."]},
    {t:"Stress and strain", b:[
      "<b>Stress</b> = restoring force per unit area = F/A. SI unit N m<sup>−2</sup> or pascal (Pa). Dimension [ML<sup>−1</sup>T<sup>−2</sup>].",
      "<b>Longitudinal (tensile or compressive) stress:</b> force normal to the cross-section; changes the length.",
      "<b>Shearing (tangential) stress:</b> force parallel to the surface; changes the shape.",
      "<b>Hydraulic (volume) stress:</b> uniform pressure on all sides; changes the volume.",
      "<b>Strain</b> = change in dimension/original dimension. It has no units. Longitudinal strain = ΔL/L; shearing strain = Δx/L = tan θ ≈ θ; volume strain = ΔV/V."]},
    {t:"Hooke’s law and the stress-strain curve", b:[
      "<b>Hooke’s law:</b> within the elastic limit, stress is directly proportional to strain. Stress = k × strain, where k is the modulus of elasticity.",
      "On the stress-strain curve: OA is linear (Hooke’s law holds) up to the <b>proportional limit</b>; up to B (the <b>yield point</b> or elastic limit) the body still regains its shape.",
      "Beyond B, strain increases rapidly and the body shows plastic behaviour: it does not return to its original length (permanent set).",
      "D is the point of <b>ultimate tensile strength</b>; beyond it the wire thins and breaks at E (the <b>fracture point</b>).",
      "<b>Ductile</b> materials (copper, aluminium) have a large gap between D and E and can be drawn into wires. <b>Brittle</b> materials (glass, cast iron) break soon after the elastic limit.",
      "<b>Elastomers</b> such as rubber and the aorta can be stretched to large strains, but do not obey Hooke’s law over most of the range."]},
    {t:"Moduli of elasticity", b:[
      "<b>Young’s modulus</b> Y = longitudinal stress/longitudinal strain = (F/A)/(ΔL/L) = FL/AΔL.",
      "Steel has a higher Young’s modulus than rubber or copper: it needs a larger force for the same strain, so steel is <b>more elastic</b>.",
      "<b>Shear modulus</b> (modulus of rigidity) G = shearing stress/shearing strain = F/(Aθ). G is usually about Y/3.",
      "<b>Bulk modulus</b> B = −p/(ΔV/V). The negative sign makes B positive because volume decreases when pressure increases.",
      "<b>Compressibility</b> k = 1/B. Gases have the smallest B (most compressible), then liquids; solids are the least compressible.",
      "Solids have all three moduli. Liquids and gases have only a bulk modulus because they cannot support a shear stress."]},
    {t:"Poisson’s ratio and elastic energy", b:[
      "When a wire is stretched, its length increases and its diameter decreases. Lateral strain = Δd/d.",
      "<b>Poisson’s ratio</b> σ = lateral strain/longitudinal strain. It has no units. For steel σ ≈ 0.28–0.30.",
      "Work done in stretching a wire is stored as <b>elastic potential energy</b>: U = ½ × stress × strain × volume = ½F ΔL.",
      "Energy per unit volume u = ½ × stress × strain = ½Y(strain)<sup>2</sup>."]},
    {t:"Applications of elastic behaviour", b:[
      "Cranes use thick steel ropes: the radius is chosen so that the stress stays well below the elastic limit (with a safety factor).",
      "Ropes are made of many thin wires braided together for flexibility and strength.",
      "Beams in bridges and buildings: sag δ = WL<sup>3</sup>/(4bd<sup>3</sup>Y) for a beam loaded at the centre. Increasing the depth d reduces bending most, so beams have an <b>I-shaped</b> cross-section.",
      "The maximum height of a mountain on the Earth (about 10 km) is limited by the elastic limit of rocks at its base.",
      "Pillars with distributed (rounded) ends support more load than flat-ended ones."]}
  ],

  formulas:[
    ["Stress","σ = F/A","Pa (N m<sup>−2</sup>)"],
    ["Longitudinal strain","ΔL/L","no unit"],
    ["Shearing strain","Δx/L = tan θ ≈ θ",""],
    ["Volume strain","ΔV/V",""],
    ["Hooke’s law","stress = modulus × strain","within elastic limit"],
    ["Young’s modulus","Y = FL/(AΔL)",""],
    ["Extension of a wire","ΔL = FL/(AY) = 4FL/(πd<sup>2</sup>Y)",""],
    ["Shear modulus","G = F/(Aθ)",""],
    ["Bulk modulus","B = −p/(ΔV/V)",""],
    ["Compressibility","k = 1/B",""],
    ["Poisson’s ratio","σ = (Δd/d)/(ΔL/L)","no unit"],
    ["Elastic PE","U = ½FΔL = ½ × stress × strain × volume",""],
    ["Energy density","u = ½ × stress × strain",""],
    ["Sag of a beam","δ = WL<sup>3</sup>/(4bd<sup>3</sup>Y)","centre load"]
  ],

  numericals:[
    {q:"A steel wire of length 4 m and cross-section 2 × 10<sup>−6</sup> m<sup>2</sup> is stretched by a 200 N force. Find the extension (Y = 2 × 10<sup>11</sup> Pa).",
     s:["ΔL = FL/(AY) = 200 × 4/(2 × 10<sup>−6</sup> × 2 × 10<sup>11</sup>)","= 800/(4 × 10<sup>5</sup>) = 2 × 10<sup>−3</sup> m"], a:"2 mm"},
    {q:"A 100 kg load hangs from a wire of radius 1 mm. Find the stress (g = 10 m s<sup>−2</sup>).",
     s:["A = πr<sup>2</sup> = 3.14 × 10<sup>−6</sup> m<sup>2</sup>","Stress = 1000/3.14 × 10<sup>−6</sup> ≈ 3.18 × 10<sup>8</sup> Pa"], a:"≈ 3.2 × 10<sup>8</sup> N m<sup>−2</sup>"},
    {q:"A wire 2 m long stretches by 1 mm under a stress of 10<sup>8</sup> Pa. Find Young’s modulus.",
     s:["Strain = 10<sup>−3</sup>/2 = 5 × 10<sup>−4</sup>","Y = 10<sup>8</sup>/5 × 10<sup>−4</sup> = 2 × 10<sup>11</sup> Pa"], a:"2 × 10<sup>11</sup> Pa"},
    {q:"Two wires of the same material have lengths in the ratio 1 : 2 and diameters 2 : 1. Under equal loads, find the ratio of extensions.",
     s:["ΔL ∝ L/d<sup>2</sup>","ΔL<sub>1</sub>/ΔL<sub>2</sub> = (1/4)/(2/1) = 1/8"], a:"1 : 8"},
    {q:"A cube of side 10 cm has a tangential force of 1000 N on its top face; the face shifts by 0.01 cm. Find the shear modulus.",
     s:["Stress = 1000/0.01 = 10<sup>5</sup> Pa","Strain = 0.01/10 = 10<sup>−3</sup>","G = 10<sup>5</sup>/10<sup>−3</sup> = 10<sup>8</sup> Pa"], a:"10<sup>8</sup> Pa"},
    {q:"Water (B = 2.2 × 10<sup>9</sup> Pa) is compressed by a pressure of 1.1 × 10<sup>7</sup> Pa. Find the fractional decrease in volume.",
     s:["ΔV/V = p/B = 1.1 × 10<sup>7</sup>/2.2 × 10<sup>9</sup>","= 5 × 10<sup>−3</sup>"], a:"0.5 %"},
    {q:"A wire stretches by 2 mm under a 40 N load. Find the elastic energy stored.",
     s:["U = ½FΔL = ½ × 40 × 2 × 10<sup>−3</sup>","= 0.04 J"], a:"0.04 J"},
    {q:"A copper wire of diameter 2 mm is stretched; its length increases by 0.5 % and Poisson’s ratio is 0.3. Find the change in diameter.",
     s:["Lateral strain = σ × longitudinal strain = 0.3 × 0.005 = 0.0015","Δd = 0.0015 × 2 mm = 0.003 mm (decrease)"], a:"0.003 mm decrease"},
    {q:"A steel rope must hold a 10<sup>4</sup> kg load. The yield strength is 3 × 10<sup>8</sup> Pa. Find the minimum radius (g = 10 m s<sup>−2</sup>, no safety factor).",
     s:["A = F/σ<sub>y</sub> = 10<sup>5</sup>/3 × 10<sup>8</sup> = 3.33 × 10<sup>−4</sup> m<sup>2</sup>","r = √(A/π) ≈ 1.03 × 10<sup>−2</sup> m"], a:"≈ 1 cm"},
    {q:"Find the energy per unit volume in a wire under stress 2 × 10<sup>8</sup> Pa with strain 10<sup>−3</sup>.",
     s:["u = ½ × stress × strain","= ½ × 2 × 10<sup>8</sup> × 10<sup>−3</sup> = 10<sup>5</sup> J m<sup>−3</sup>"], a:"10<sup>5</sup> J m<sup>−3</sup>"}
  ],

  mcq:[
    ["The property by which a body regains its shape after the deforming force is removed is","elasticity|plasticity|ductility|brittleness",0,"Definition."],
    ["Which is nearly a perfectly plastic body?","quartz|steel|rubber|putty",3,"Putty does not regain its shape."],
    ["The SI unit of stress is","N m|N|N m<sup>−2</sup>|no unit",2,"Force per unit area."],
    ["Strain has","units of force|no units|units of length|units of pressure",1,"Ratio of two lengths."],
    ["Hooke’s law is valid","beyond the yield point|within the elastic limit|at the fracture point|for all stresses",1,"Stress ∝ strain only in the linear region."],
    ["Young’s modulus is defined for","solids only|liquids only|gases only|solids, liquids and gases",0,"Needs longitudinal stress; fluids cannot hold shape."],
    ["Which material is more elastic?","rubber|copper|glass|steel",3,"Larger Y: more force for the same strain."],
    ["Bulk modulus of a perfectly rigid body is","zero|one|infinite|negative",2,"No change in volume."],
    ["The reciprocal of bulk modulus is","rigidity|Young’s modulus|compressibility|Poisson’s ratio",2,"k = 1/B."],
    ["Shearing strain changes the","volume of a body|shape of a body|mass of a body|length only",1,"Tangential force."],
    ["Poisson’s ratio is the ratio of","lateral strain to longitudinal strain|longitudinal strain to lateral strain|stress to strain|volume strain to shear strain",0,"Definition."],
    ["Elastic energy stored per unit volume is","stress × strain|stress/strain|½ × stress/strain|½ × stress × strain",3,"u = ½σε."],
    ["Materials that can be drawn into thin wires are called","brittle|elastomers|plastic|ductile",3,"Large plastic range."],
    ["Glass is an example of a","ductile material|elastomer|brittle material|plastic material",2,"Breaks soon after the elastic limit."],
    ["The aorta and rubber are examples of","brittle materials|elastomers|ductile metals|rigid bodies",1,"Large strains, non-linear."],
    ["Liquids possess only","bulk modulus|Young’s modulus|shear modulus|all three moduli",0,"They cannot sustain shear."],
    ["Beams are given an I-shaped cross-section to","reduce bending and save material|increase weight|look attractive|increase sag",0,"Sag ∝ 1/d<sup>3</sup>."],
    ["The dimensional formula of Young’s modulus is","[MLT<sup>−2</sup>]|[ML<sup>2</sup>T<sup>−2</sup>]|[M<sup>0</sup>L<sup>0</sup>T<sup>0</sup>]|[ML<sup>−1</sup>T<sup>−2</sup>]",3,"Same as pressure."],
    ["Which has the smallest bulk modulus?","water|steel|air|glass",2,"Gases are most compressible."],
    ["The point beyond which a wire does not regain its original length is the","fracture point|elastic limit (yield point)|proportional limit only|origin",1,"Plastic region starts."]
  ],

  neet:[
    ["A wire extends by 1 mm under a load. A wire of the same material, double the length and half the radius, under the same load extends by","4 mm|8 mm|2 mm|0.5 mm",1,"ΔL ∝ L/r<sup>2</sup> = 2 × 4."],
    ["When a wire is stretched by a load F to extension l, the work done is","½Fl|Fl|2Fl|Fl/4",0,"Average force F/2."],
    ["The ratio of stress to strain is maximum for a material that is","most plastic|most ductile|most brittle|most elastic",3,"Larger modulus."],
    ["A rubber cord 10 m long is stretched by 2 cm. The longitudinal strain is","2 × 10<sup>−2</sup>|0.2|2 × 10<sup>−3</sup>|5 × 10<sup>−3</sup>",2,"0.02/10."],
    ["If the length of a wire is doubled and the area is unchanged, its Young’s modulus","doubles|halves|remains unchanged|becomes four times",2,"Y is a material property."],
    ["A force applied to a wire stores energy U. If the force is doubled (within limits), the energy stored is","2U|4U|U|U/2",1,"U ∝ F<sup>2</sup>."],
    ["For a perfectly rigid body, Young’s modulus is","infinite|zero|one|between 0 and 1",0,"No strain for any stress."],
    ["The compressibility of water is 5 × 10<sup>−10</sup> Pa<sup>−1</sup>. Its bulk modulus is","5 × 10<sup>9</sup> Pa|2 × 10<sup>10</sup> Pa|5 × 10<sup>−10</sup> Pa|2 × 10<sup>9</sup> Pa",3,"B = 1/k."],
    ["Two wires A and B of the same material have radii in the ratio 1 : 2 and carry the same load. The ratio of stresses on A and B is","1 : 4|2 : 1|1 : 2|4 : 1",3,"Stress ∝ 1/r<sup>2</sup>."],
    ["The energy density in a stretched wire with Young’s modulus Y and strain ε is","Yε<sup>2</sup>|½Yε|½Yε<sup>2</sup>|Yε",2,"u = ½ × Yε × ε."],
    ["A cube is subjected to a uniform pressure on all faces. The strain produced is","shear strain|volume strain|longitudinal strain|lateral strain",1,"Hydraulic stress."],
    ["The theoretical limits of Poisson’s ratio for isotropic materials are","−1 to 0.5|0 to 1|1 to 2|−0.5 to 0.5",0,"Practical values lie between 0 and 0.5."]
  ],

  kcet:[
    ["Stress has the same dimensions as","force|energy|pressure|momentum",2,"Force per area."],
    ["The slope of the stress-strain graph in the linear region gives","Poisson’s ratio|Young’s modulus|strain energy|compressibility",1,"Y = stress/strain."],
    ["Modulus of rigidity is the ratio of","shearing stress to shearing strain|longitudinal stress to strain|pressure to volume strain|lateral to longitudinal strain",0,"G = F/(Aθ)."],
    ["Which is the most elastic?","rubber|clay|putty|steel",3,"Highest Y."],
    ["Breaking stress of a wire depends on","its length|its radius|the load|the material of the wire",3,"A material property."],
    ["A crane rope is made of many thin wires to","reduce cost only|look attractive|increase flexibility and strength|reduce elasticity",2,"Braided wires."],
    ["The unit of Young’s modulus is the same as that of","strain|stress|force|energy",1,"Strain is dimensionless."],
    ["The negative sign in the formula for bulk modulus indicates","volume decreases when pressure increases|volume increases with pressure|B is negative|pressure is negative",0,"Keeps B positive."],
    ["Gases have","only bulk modulus|only Young’s modulus|only rigidity modulus|all three moduli",0,"No definite shape."],
    ["Strain energy is stored in a stretched wire in the form of","kinetic energy|heat|chemical energy|elastic potential energy",3,"Work done is stored."],
    ["The maximum height of a mountain on the Earth is limited by","air pressure|temperature|the elastic limit of rocks at its base|rotation of the Earth",2,"About 10 km."],
    ["Shearing stress acts","normal to the surface|parallel to the surface|equally in all directions|along the length only",1,"Tangential force."]
  ],

  board:[
    [1,"Define elasticity.",["The property of a body by which it regains its original size and shape when the deforming force is removed."]],
    [1,"State Hooke’s law.",["Within the elastic limit, stress is directly proportional to strain."]],
    [1,"Define Poisson’s ratio.",["The ratio of lateral strain to longitudinal strain within the elastic limit."]],
    [2,"Define stress and strain. Write the SI unit of stress.",["Stress: the restoring force per unit area, F/A; SI unit N m<sup>−2</sup> (pascal).","Strain: the ratio of change in dimension to the original dimension; it has no unit."]],
    [2,"Steel is more elastic than rubber. Explain.",["For the same stress, steel shows a much smaller strain than rubber.","So Young’s modulus of steel is much larger; a material with greater modulus is said to be more elastic."]],
    [2,"Distinguish between ductile and brittle materials with examples.",["Ductile: large plastic deformation between the elastic limit and fracture; can be drawn into wires. Example: copper, aluminium.","Brittle: break soon after the elastic limit with little plastic deformation. Example: glass, cast iron."]],
    [3,"Define Young’s modulus, shear modulus and bulk modulus.",["Young’s modulus Y = longitudinal stress/longitudinal strain = FL/(AΔL).","Shear modulus G = shearing stress/shearing strain = F/(Aθ).","Bulk modulus B = hydraulic stress/volume strain = −p/(ΔV/V)."]],
    [3,"Derive the expression for the elastic potential energy stored in a stretched wire.",["A wire of length L, area A is stretched by x; restoring force F = YAx/L.","Work for further extension dx: dW = (YAx/L)dx. Total W = ∫<sub>0</sub><sup>l</sup>(YA/L)x dx = ½YAl<sup>2</sup>/L.","W = ½ × (YAl/L) × l = ½Fl = ½ × stress × strain × volume. This is stored as elastic PE."]],
    [5,"Draw the stress-strain curve for a metal wire and explain its important points.",["Region OA: straight line; stress ∝ strain (Hooke’s law); A is the proportional limit.","Up to B (yield point or elastic limit) the wire regains its length when the load is removed.","Beyond B, strain increases rapidly for a small increase in stress; on unloading there is a permanent set (plastic deformation).","D: ultimate tensile strength, the maximum stress the wire can bear.","Beyond D the wire thins (necking) and breaks at E, the fracture point. If D and E are far apart the material is ductile; if close, brittle."]],
    [5,"Explain any three applications of the elastic behaviour of materials.",["Cranes: the steel rope’s radius is chosen so that the stress under maximum load stays below the elastic limit, with a safety factor; ropes are made of many braided thin wires for flexibility.","Beams: sag δ = WL<sup>3</sup>/(4bd<sup>3</sup>Y); increasing the depth d reduces bending most, so I-section girders are used, saving material without loss of strength.","Mountains: the stress at the base due to the weight of the mountain must be less than the elastic limit of the rock, which limits the height of mountains on the Earth to about 10 km.","Pillars with rounded ends carry more load than flat-ended pillars."]]
  ]
};
