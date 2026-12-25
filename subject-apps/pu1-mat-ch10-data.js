/* BAIO · I PUC Mathematics · Chapter 10: Conic Sections — original content for the BAIO app */
window.SUBJECT_APP = {
  id:"pu1-mat-ch10", subject:"Mathematics", cls:'I PUC', ch:10, title:"Conic Sections",
  premiumKey:"pu1match10_premium_unlock", codeKey:"MAT-CH10-PU1-PREMIUM", icon:"🥚",
  eyebrow:"I PUC Mathematics · KCET / JEE aligned",
  tabLabels:{"numericals":{"en":"✍️ Solved Examples","kn":"✍️ ಬಿಡಿಸಿದ ಉದಾಹರಣೆಗಳು","hi":"✍️ हल किए उदाहरण"},"neet":{"en":"JEE Main Practice","kn":"JEE Main ಅಭ್ಯಾಸ","hi":"JEE Main अभ्यास"},"formulas":{"en":"🧮 Key Results","kn":"🧮 ಮುಖ್ಯ ಫಲಿತಾಂಶಗಳು","hi":"🧮 मुख्य परिणाम"}},
  intro:"Sections of a cone, and the standard equations and properties of the circle, parabola, ellipse and hyperbola: centre and radius, focus and directrix, axes, vertices, eccentricity and latus rectum.",

  notes:[
    {t:"Sections of a cone", b:[
      "A double-napped right circular cone is cut by a plane. If the plane makes angle β with the vertical axis and the cone’s semi-vertical angle is α:",
      "β = 90° → <b>circle</b>; α < β < 90° → <b>ellipse</b>; β = α → <b>parabola</b>; 0 ≤ β < α → <b>hyperbola</b>.",
      "If the plane passes through the vertex, degenerate conics result: a point, a straight line or a pair of intersecting lines.",
      "A conic can be defined as the locus of a point whose distance from a fixed point (focus) bears a constant ratio e (eccentricity) to its distance from a fixed line (directrix): e = 0 circle, e < 1 ellipse, e = 1 parabola, e > 1 hyperbola."]},
    {t:"Circle", b:[
      "A circle is the set of points in a plane equidistant (radius r) from a fixed point (centre).",
      "Centre (h, k), radius r: (x − h)<sup>2</sup> + (y − k)<sup>2</sup> = r<sup>2</sup>. Centre at origin: x<sup>2</sup> + y<sup>2</sup> = r<sup>2</sup>.",
      "General form: x<sup>2</sup> + y<sup>2</sup> + 2gx + 2fy + c = 0, centre (−g, −f), radius √(g<sup>2</sup> + f<sup>2</sup> − c).",
      "It is a real circle if g<sup>2</sup> + f<sup>2</sup> − c > 0, a point circle if = 0, and imaginary if < 0."]},
    {t:"Parabola", b:[
      "A parabola is the set of points equidistant from a fixed point (focus) and a fixed line (directrix).",
      "Standard forms (a > 0): y<sup>2</sup> = 4ax (opens right, focus (a, 0), directrix x = −a); y<sup>2</sup> = −4ax (opens left); x<sup>2</sup> = 4ay (opens up, focus (0, a), directrix y = −a); x<sup>2</sup> = −4ay (opens down).",
      "Vertex at the origin; the axis of symmetry passes through the focus perpendicular to the directrix.",
      "<b>Latus rectum:</b> the chord through the focus perpendicular to the axis; length 4a. Ends of LR of y<sup>2</sup> = 4ax: (a, ±2a).",
      "Applications: reflectors of headlights and dish antennas, paths of projectiles, cables of suspension bridges."]},
    {t:"Ellipse", b:[
      "An ellipse is the set of points the sum of whose distances from two fixed points (foci) is constant (= 2a).",
      "Standard form x<sup>2</sup>/a<sup>2</sup> + y<sup>2</sup>/b<sup>2</sup> = 1 (a > b): major axis along x (length 2a), minor axis along y (length 2b), centre (0, 0).",
      "c<sup>2</sup> = a<sup>2</sup> − b<sup>2</sup>; foci (±c, 0); vertices (±a, 0).",
      "Eccentricity e = c/a, 0 < e < 1. As e → 0 the ellipse becomes a circle.",
      "Latus rectum length = 2b<sup>2</sup>/a.",
      "If the major axis is along the y-axis: x<sup>2</sup>/b<sup>2</sup> + y<sup>2</sup>/a<sup>2</sup> = 1, foci (0, ±c).",
      "The orbits of planets are ellipses with the Sun at one focus."]},
    {t:"Hyperbola", b:[
      "A hyperbola is the set of points the difference of whose distances from two fixed points (foci) is constant (= 2a).",
      "Standard form x<sup>2</sup>/a<sup>2</sup> − y<sup>2</sup>/b<sup>2</sup> = 1: transverse axis along x (length 2a), conjugate axis along y (length 2b).",
      "c<sup>2</sup> = a<sup>2</sup> + b<sup>2</sup>; foci (±c, 0); vertices (±a, 0).",
      "Eccentricity e = c/a > 1. Latus rectum length = 2b<sup>2</sup>/a.",
      "y<sup>2</sup>/a<sup>2</sup> − x<sup>2</sup>/b<sup>2</sup> = 1 has its transverse axis along the y-axis, foci (0, ±c).",
      "A hyperbola with a = b is called <b>rectangular</b> (equilateral); e = √2."]}
  ],

  formulas:[
    ["Circle","(x − h)<sup>2</sup> + (y − k)<sup>2</sup> = r<sup>2</sup>",""],
    ["General circle","x<sup>2</sup> + y<sup>2</sup> + 2gx + 2fy + c = 0","centre (−g, −f)"],
    ["Radius (general)","r = √(g<sup>2</sup> + f<sup>2</sup> − c)",""],
    ["Parabola y<sup>2</sup> = 4ax","focus (a, 0);  directrix x = −a",""],
    ["Parabola x<sup>2</sup> = 4ay","focus (0, a);  directrix y = −a",""],
    ["Latus rectum (parabola)","4a",""],
    ["Ellipse","x<sup>2</sup>/a<sup>2</sup> + y<sup>2</sup>/b<sup>2</sup> = 1;  c<sup>2</sup> = a<sup>2</sup> − b<sup>2</sup>","a > b"],
    ["Ellipse eccentricity","e = c/a < 1",""],
    ["Hyperbola","x<sup>2</sup>/a<sup>2</sup> − y<sup>2</sup>/b<sup>2</sup> = 1;  c<sup>2</sup> = a<sup>2</sup> + b<sup>2</sup>",""],
    ["Hyperbola eccentricity","e = c/a > 1",""],
    ["Latus rectum (ellipse, hyperbola)","2b<sup>2</sup>/a",""],
    ["Foci","(±c, 0) for horizontal major / transverse axis",""],
    ["Eccentricity of conics","circle 0;  ellipse < 1;  parabola 1;  hyperbola > 1",""]
  ],

  numericals:[
    {q:"Find the equation of the circle with centre (−2, 3) and radius 4.",
     s:["(x + 2)<sup>2</sup> + (y − 3)<sup>2</sup> = 16","x<sup>2</sup> + y<sup>2</sup> + 4x − 6y + 4 + 9 − 16 = 0"], a:"x<sup>2</sup> + y<sup>2</sup> + 4x − 6y − 3 = 0"},
    {q:"Find the centre and radius of x<sup>2</sup> + y<sup>2</sup> − 4x − 8y − 45 = 0.",
     s:["2g = −4, 2f = −8 ⇒ centre (2, 4)","r = √(4 + 16 + 45) = √65"], a:"(2, 4); √65"},
    {q:"Find the equation of the circle passing through (0, 0), (5, 0) and (0, 3).",
     s:["The angle at (0, 0) is 90°, so (5, 0) and (0, 3) are ends of a diameter","(x − 5)(x − 0) + (y − 0)(y − 3) = 0"], a:"x<sup>2</sup> + y<sup>2</sup> − 5x − 3y = 0"},
    {q:"Find the focus, directrix and latus rectum of y<sup>2</sup> = 12x.",
     s:["4a = 12 ⇒ a = 3","Focus (3, 0); directrix x = −3; LR = 12"], a:"(3, 0); x = −3; 12"},
    {q:"Find the focus and directrix of x<sup>2</sup> = −16y.",
     s:["4a = 16 ⇒ a = 4; opens downward","Focus (0, −4); directrix y = 4"], a:"(0, −4); y = 4"},
    {q:"Find the equation of the parabola with focus (6, 0) and directrix x = −6.",
     s:["Vertex at origin, a = 6, opens right","y<sup>2</sup> = 4 × 6 × x"], a:"y<sup>2</sup> = 24x"},
    {q:"Find the foci, vertices, eccentricity and latus rectum of x<sup>2</sup>/36 + y<sup>2</sup>/16 = 1.",
     s:["a = 6, b = 4, c = √(36 − 16) = 2√5","Foci (±2√5, 0); vertices (±6, 0); e = √5/3","LR = 2b<sup>2</sup>/a = 32/6 = 16/3"], a:"e = √5/3; LR = 16/3"},
    {q:"Find the equation of the ellipse with vertices (±13, 0) and foci (±5, 0).",
     s:["a = 13, c = 5 ⇒ b<sup>2</sup> = 169 − 25 = 144"], a:"x<sup>2</sup>/169 + y<sup>2</sup>/144 = 1"},
    {q:"Find the foci, eccentricity and latus rectum of x<sup>2</sup>/16 − y<sup>2</sup>/9 = 1.",
     s:["a = 4, b = 3, c = √(16 + 9) = 5","Foci (±5, 0); e = 5/4; LR = 2 × 9/4 = 9/2"], a:"(±5, 0); 5/4; 9/2"},
    {q:"Find the equation of the hyperbola with foci (0, ±12) and latus rectum 36.",
     s:["Transverse axis along y: c = 12, 2b<sup>2</sup>/a = 36 ⇒ b<sup>2</sup> = 18a","a<sup>2</sup> + 18a = 144 ⇒ a = 6, b<sup>2</sup> = 108"], a:"y<sup>2</sup>/36 − x<sup>2</sup>/108 = 1"},
    {q:"Find the eccentricity of the ellipse whose latus rectum is half its major axis.",
     s:["2b<sup>2</sup>/a = a ⇒ b<sup>2</sup> = a<sup>2</sup>/2","e<sup>2</sup> = 1 − b<sup>2</sup>/a<sup>2</sup> = 1/2"], a:"e = 1/√2"}
  ],

  mcq:[
    ["A section of a cone by a plane perpendicular to its axis is a","circle|parabola|ellipse|hyperbola",0,"β = 90°."],
    ["When the cutting plane is parallel to a generator of the cone, the section is a","circle|ellipse|hyperbola|parabola",3,"β = α."],
    ["The eccentricity of a parabola is","0|less than 1|1|greater than 1",2,"e = 1."],
    ["The eccentricity of a circle is","1|0|∞|between 0 and 1",1,"Limiting ellipse."],
    ["The centre of x<sup>2</sup> + y<sup>2</sup> − 6x + 4y − 12 = 0 is","(−3, 2)|(3, −2)|(6, −4)|(−6, 4)",1,"(−g, −f)."],
    ["The radius of x<sup>2</sup> + y<sup>2</sup> = 49 is","7|49|√7|14",0,"r<sup>2</sup> = 49."],
    ["The focus of y<sup>2</sup> = 8x is","(8, 0)|(0, 2)|(4, 0)|(2, 0)",3,"4a = 8."],
    ["The directrix of y<sup>2</sup> = 4ax is","x = a|y = −a|x = −a|y = a",2,"Standard."],
    ["The length of the latus rectum of y<sup>2</sup> = 4ax is","2a|a|4a|8a",2,"Standard."],
    ["The parabola x<sup>2</sup> = −4ay opens","upward|downward|right|left",1,"Negative y."],
    ["For the ellipse x<sup>2</sup>/a<sup>2</sup> + y<sup>2</sup>/b<sup>2</sup> = 1 (a > b), c<sup>2</sup> equals","a<sup>2</sup> − b<sup>2</sup>|a<sup>2</sup> + b<sup>2</sup>|b<sup>2</sup> − a<sup>2</sup>|ab",0,"Foci inside."],
    ["The eccentricity of an ellipse is","equal to 1|greater than 1|zero always|less than 1",3,"0 < e < 1."],
    ["The length of the major axis of x<sup>2</sup>/25 + y<sup>2</sup>/9 = 1 is","5|6|3|10",3,"2a."],
    ["For the hyperbola x<sup>2</sup>/a<sup>2</sup> − y<sup>2</sup>/b<sup>2</sup> = 1, c<sup>2</sup> equals","a<sup>2</sup> − b<sup>2</sup>|b<sup>2</sup> − a<sup>2</sup>|a<sup>2</sup> + b<sup>2</sup>|ab",2,"Foci outside vertices."],
    ["The eccentricity of a hyperbola is","less than 1|greater than 1|equal to 1|zero",1,"e = c/a, c > a."],
    ["The latus rectum of an ellipse has length","2b<sup>2</sup>/a|2a<sup>2</sup>/b|4a|b<sup>2</sup>/a",0,"Standard."],
    ["The eccentricity of a rectangular hyperbola is","√2|1|2|1/√2",0,"a = b."],
    ["An ellipse is the locus of points whose ___ of distances from two foci is constant.","difference|product|ratio|sum",3,"= 2a."],
    ["A hyperbola is the locus of points whose ___ of distances from two foci is constant.","sum|product|difference|ratio",2,"= 2a."],
    ["The vertices of x<sup>2</sup>/9 − y<sup>2</sup>/16 = 1 are","(0, ±3)|(±3, 0)|(±4, 0)|(±5, 0)",1,"a = 3."]
  ],

  neet:[
    ["The equation of the circle with centre (1, 2) passing through (4, 6) is","(x − 1)<sup>2</sup> + (y − 2)<sup>2</sup> = 5|(x − 1)<sup>2</sup> + (y − 2)<sup>2</sup> = 25|(x + 1)<sup>2</sup> + (y + 2)<sup>2</sup> = 25|x<sup>2</sup> + y<sup>2</sup> = 25",1,"r = √(9 + 16)."],
    ["The eccentricity of 9x<sup>2</sup> + 25y<sup>2</sup> = 225 is","4/5|3/5|5/4|9/25",0,"a = 5, b = 3, c = 4."],
    ["The foci of 16x<sup>2</sup> − 9y<sup>2</sup> = 144 are","(0, ±5)|(±√7, 0)|(±4, 0)|(±5, 0)",3,"a<sup>2</sup> = 9, b<sup>2</sup> = 16."],
    ["The point on y<sup>2</sup> = 12x whose distance from the focus is 6 is","(6, ±6√2)|(1, ±2√3)|(3, ±6)|(12, ±12)",2,"Distance = x + a = 6 ⇒ x = 3."],
    ["The length of the latus rectum of 4x<sup>2</sup> + 9y<sup>2</sup> = 36 is","4/3|16/3|8/3|3",2,"a = 3, b = 2: 2b<sup>2</sup>/a."],
    ["If the eccentricity of a hyperbola is √2, it is","a circle|rectangular|a parabola|degenerate",1,"a = b."],
    ["The circle x<sup>2</sup> + y<sup>2</sup> − 2x − 4y + 5 = 0 is a","point circle|real circle|imaginary circle|pair of lines",0,"g<sup>2</sup> + f<sup>2</sup> − c = 0."],
    ["The equation of the ellipse with foci (±4, 0) and e = 2/3 is","x<sup>2</sup>/20 + y<sup>2</sup>/36 = 1|x<sup>2</sup>/16 + y<sup>2</sup>/12 = 1|x<sup>2</sup>/36 + y<sup>2</sup>/16 = 1|x<sup>2</sup>/36 + y<sup>2</sup>/20 = 1",3,"a = c/e = 6, b<sup>2</sup> = 36 − 16."],
    ["The parabola with vertex at origin, axis along x and passing through (2, 3) is","y<sup>2</sup> = 9x|9y<sup>2</sup> = 2x|y<sup>2</sup> = 3x|2y<sup>2</sup> = 9x",3,"9 = 4a × 2."],
    ["For the hyperbola x<sup>2</sup>/cos<sup>2</sup>α − y<sup>2</sup>/sin<sup>2</sup>α = 1, which remains constant as α varies?","the vertices|the eccentricity|the foci|the directrices",2,"c<sup>2</sup> = cos<sup>2</sup>α + sin<sup>2</sup>α = 1."],
    ["The distance between the foci of x<sup>2</sup>/25 + y<sup>2</sup>/16 = 1 is","8|6|10|3",1,"2c = 2 × 3."],
    ["The centre of the circle with ends of diameter (2, −3) and (−4, 5) is","(−1, 1)|(1, −1)|(−2, 2)|(3, −4)",0,"Mid-point."]
  ],

  kcet:[
    ["The equation of a circle with centre at the origin and radius 5 is","x<sup>2</sup> + y<sup>2</sup> = 5|x + y = 5|x<sup>2</sup> + y<sup>2</sup> = 25|x<sup>2</sup> − y<sup>2</sup> = 25",2,"Standard."],
    ["The focus of x<sup>2</sup> = 4y is","(1, 0)|(0, 1)|(0, 4)|(4, 0)",1,"a = 1."],
    ["The axis of the parabola y<sup>2</sup> = 4ax is the","x-axis|y-axis|line y = x|line x = a",0,"Symmetric about y = 0."],
    ["The length of the minor axis of x<sup>2</sup>/16 + y<sup>2</sup>/9 = 1 is","8|3|4|6",3,"2b."],
    ["The foci of x<sup>2</sup>/25 + y<sup>2</sup>/9 = 1 are","(±5, 0)|(±3, 0)|(0, ±4)|(±4, 0)",3,"c = 4."],
    ["The conic with e = 0.5 is","a parabola|a hyperbola|an ellipse|a pair of lines",2,"e < 1."],
    ["The latus rectum of x<sup>2</sup> = 12y has length","3|12|6|4",1,"4a."],
    ["The transverse axis of x<sup>2</sup>/9 − y<sup>2</sup>/4 = 1 has length","6|4|9|3",0,"2a."],
    ["Planetary orbits are","ellipses|parabolas|hyperbolas|straight lines",0,"Kepler’s first law."],
    ["A satellite dish has the shape of a","sphere|hyperboloid|cylinder|paraboloid",3,"Focuses parallel rays."],
    ["The radius of x<sup>2</sup> + y<sup>2</sup> + 2x − 4y − 4 = 0 is","9|√5|3|2",2,"√(1 + 4 + 4)."],
    ["The directrix of x<sup>2</sup> = 8y is","y = 2|y = −2|x = −2|x = 2",1,"a = 2."]
  ],

  board:[
    [1,"Find the centre and radius of (x + 5)<sup>2</sup> + (y − 3)<sup>2</sup> = 36.",["Centre (−5, 3), radius 6."]],
    [1,"Find the focus of the parabola y<sup>2</sup> = 10x.",["4a = 10 ⇒ a = 5/2; focus (5/2, 0)."]],
    [1,"Write the eccentricity of the hyperbola x<sup>2</sup>/a<sup>2</sup> − y<sup>2</sup>/b<sup>2</sup> = 1.",["e = √(a<sup>2</sup> + b<sup>2</sup>)/a = √(1 + b<sup>2</sup>/a<sup>2</sup>)."]],
    [2,"Find the equation of the circle with centre (2, 2) passing through (4, 5).",["r<sup>2</sup> = (4 − 2)<sup>2</sup> + (5 − 2)<sup>2</sup> = 13.","(x − 2)<sup>2</sup> + (y − 2)<sup>2</sup> = 13, i.e. x<sup>2</sup> + y<sup>2</sup> − 4x − 4y − 5 = 0."]],
    [2,"Find the coordinates of the focus, axis, directrix and latus rectum of x<sup>2</sup> = −9y.",["4a = 9 ⇒ a = 9/4; opens downward.","Focus (0, −9/4); axis: y-axis; directrix y = 9/4; LR = 9."]],
    [2,"Find the equation of the parabola with vertex (0, 0), axis along the y-axis and passing through (5, 2).",["x<sup>2</sup> = 4ay: 25 = 8a ⇒ a = 25/8.","x<sup>2</sup> = (25/2)y, i.e. 2x<sup>2</sup> = 25y."]],
    [3,"Find the coordinates of the foci and vertices, the eccentricity and the latus rectum of the ellipse x<sup>2</sup>/49 + y<sup>2</sup>/36 = 1.",["a = 7, b = 6, c = √(49 − 36) = √13.","Foci (±√13, 0), vertices (±7, 0).","e = √13/7; LR = 2b<sup>2</sup>/a = 72/7."]],
    [3,"Find the equation of the hyperbola with foci (±5, 0) and vertices (±3, 0).",["Transverse axis along x: a = 3, c = 5.","b<sup>2</sup> = c<sup>2</sup> − a<sup>2</sup> = 16.","x<sup>2</sup>/9 − y<sup>2</sup>/16 = 1."]],
    [5,"Derive the standard equation of the ellipse x<sup>2</sup>/a<sup>2</sup> + y<sup>2</sup>/b<sup>2</sup> = 1.",["Let the foci be F<sub>1</sub>(−c, 0), F<sub>2</sub>(c, 0) and P(x, y) a point with PF<sub>1</sub> + PF<sub>2</sub> = 2a (a > c).","√((x + c)<sup>2</sup> + y<sup>2</sup>) = 2a − √((x − c)<sup>2</sup> + y<sup>2</sup>). Squaring: (x + c)<sup>2</sup> + y<sup>2</sup> = 4a<sup>2</sup> − 4a√((x − c)<sup>2</sup> + y<sup>2</sup>) + (x − c)<sup>2</sup> + y<sup>2</sup>.","⇒ a√((x − c)<sup>2</sup> + y<sup>2</sup>) = a<sup>2</sup> − cx. Squaring again: a<sup>2</sup>(x<sup>2</sup> − 2cx + c<sup>2</sup> + y<sup>2</sup>) = a<sup>4</sup> − 2a<sup>2</sup>cx + c<sup>2</sup>x<sup>2</sup>.","⇒ (a<sup>2</sup> − c<sup>2</sup>)x<sup>2</sup> + a<sup>2</sup>y<sup>2</sup> = a<sup>2</sup>(a<sup>2</sup> − c<sup>2</sup>). Put b<sup>2</sup> = a<sup>2</sup> − c<sup>2</sup>.","b<sup>2</sup>x<sup>2</sup> + a<sup>2</sup>y<sup>2</sup> = a<sup>2</sup>b<sup>2</sup> ⇒ x<sup>2</sup>/a<sup>2</sup> + y<sup>2</sup>/b<sup>2</sup> = 1."]],
    [5,"Derive the standard equation of the parabola y<sup>2</sup> = 4ax.",["Let the focus be S(a, 0) and the directrix x = −a. Take P(x, y) on the parabola and draw PM perpendicular to the directrix.","By definition PS = PM.","√((x − a)<sup>2</sup> + y<sup>2</sup>) = |x + a|.","Squaring: x<sup>2</sup> − 2ax + a<sup>2</sup> + y<sup>2</sup> = x<sup>2</sup> + 2ax + a<sup>2</sup>.","y<sup>2</sup> = 4ax. Conversely every point on y<sup>2</sup> = 4ax satisfies PS = PM."]]
  ]
};
