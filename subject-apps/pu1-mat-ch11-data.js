/* BAIO · I PUC Mathematics · Chapter 11: Introduction to Three Dimensional Geometry — original content for the BAIO app */
window.SUBJECT_APP = {
  id:"pu1-mat-ch11", subject:"Mathematics", cls:'I PUC', ch:11, title:"Introduction to Three Dimensional Geometry",
  premiumKey:"pu1match11_premium_unlock", codeKey:"MAT-CH11-PU1-PREMIUM", icon:"🧊",
  eyebrow:"I PUC Mathematics · KCET / JEE aligned",
  tabLabels:{"numericals":{"en":"✍️ Solved Examples","kn":"✍️ ಬಿಡಿಸಿದ ಉದಾಹರಣೆಗಳು","hi":"✍️ हल किए उदाहरण"},"neet":{"en":"JEE Main Practice","kn":"JEE Main ಅಭ್ಯಾಸ","hi":"JEE Main अभ्यास"},"formulas":{"en":"🧮 Key Results","kn":"🧮 ಮುಖ್ಯ ಫಲಿತಾಂಶಗಳು","hi":"🧮 मुख्य परिणाम"}},
  intro:"Coordinate axes and coordinate planes in space, the coordinates of a point, the eight octants, the distance between two points and the section formula in three dimensions.",

  notes:[
    {t:"Coordinate axes and planes", b:[
      "Three mutually perpendicular lines through a point O (the origin) are the <b>x-axis</b>, <b>y-axis</b> and <b>z-axis</b>, forming a right-handed system.",
      "The axes taken in pairs determine three <b>coordinate planes</b>: the XY-plane (z = 0), the YZ-plane (x = 0) and the ZX-plane (y = 0).",
      "These three planes divide space into eight parts called <b>octants</b>, named XOYZ, X′OYZ, X′OY′Z, XOY′Z, XOYZ′, X′OYZ′, X′OY′Z′ and XOY′Z′."]},
    {t:"Coordinates of a point", b:[
      "Through a point P drop perpendiculars to the three coordinate planes; the perpendicular distances, with sign, give its coordinates (x, y, z).",
      "x is the distance of P from the YZ-plane, y from the ZX-plane and z from the XY-plane.",
      "The origin is (0, 0, 0). A point on the x-axis is (x, 0, 0); on the y-axis (0, y, 0); on the z-axis (0, 0, z).",
      "A point in the XY-plane is (x, y, 0); in the YZ-plane (0, y, z); in the ZX-plane (x, 0, z)."]},
    {t:"Octants and signs", b:[
      "Octant I (+, +, +); II (−, +, +); III (−, −, +); IV (+, −, +).",
      "Octant V (+, +, −); VI (−, +, −); VII (−, −, −); VIII (+, −, −).",
      "Example: (−3, 1, 2) lies in octant II; (2, −4, −5) lies in octant VIII."]},
    {t:"Distance between two points", b:[
      "PQ = √[(x<sub>2</sub> − x<sub>1</sub>)<sup>2</sup> + (y<sub>2</sub> − y<sub>1</sub>)<sup>2</sup> + (z<sub>2</sub> − z<sub>1</sub>)<sup>2</sup>].",
      "Distance of P(x, y, z) from the origin: √(x<sup>2</sup> + y<sup>2</sup> + z<sup>2</sup>).",
      "Distance of P from the x-axis: √(y<sup>2</sup> + z<sup>2</sup>); from the y-axis: √(z<sup>2</sup> + x<sup>2</sup>); from the z-axis: √(x<sup>2</sup> + y<sup>2</sup>).",
      "Three points A, B, C are collinear if AB + BC = AC (for B between A and C).",
      "Use distances to test whether points form an isosceles, equilateral or right-angled triangle, or a parallelogram."]},
    {t:"Section formula", b:[
      "Point R dividing PQ internally in the ratio m : n: R = ((mx<sub>2</sub> + nx<sub>1</sub>)/(m + n), (my<sub>2</sub> + ny<sub>1</sub>)/(m + n), (mz<sub>2</sub> + nz<sub>1</sub>)/(m + n)).",
      "Externally: R = ((mx<sub>2</sub> − nx<sub>1</sub>)/(m − n), (my<sub>2</sub> − ny<sub>1</sub>)/(m − n), (mz<sub>2</sub> − nz<sub>1</sub>)/(m − n)).",
      "Mid-point: ((x<sub>1</sub> + x<sub>2</sub>)/2, (y<sub>1</sub> + y<sub>2</sub>)/2, (z<sub>1</sub> + z<sub>2</sub>)/2).",
      "Ratio k : 1 form: R = ((kx<sub>2</sub> + x<sub>1</sub>)/(k + 1), …); a point on a coordinate plane gives the value of k.",
      "Centroid of a triangle with vertices A, B, C: ((x<sub>1</sub> + x<sub>2</sub> + x<sub>3</sub>)/3, (y<sub>1</sub> + y<sub>2</sub> + y<sub>3</sub>)/3, (z<sub>1</sub> + z<sub>2</sub> + z<sub>3</sub>)/3)."]}
  ],

  formulas:[
    ["XY-plane","z = 0",""],
    ["YZ-plane","x = 0",""],
    ["ZX-plane","y = 0",""],
    ["Point on x-axis","(x, 0, 0)",""],
    ["Distance formula","√[(x<sub>2</sub> − x<sub>1</sub>)<sup>2</sup> + (y<sub>2</sub> − y<sub>1</sub>)<sup>2</sup> + (z<sub>2</sub> − z<sub>1</sub>)<sup>2</sup>]",""],
    ["Distance from origin","√(x<sup>2</sup> + y<sup>2</sup> + z<sup>2</sup>)",""],
    ["Distance from x-axis","√(y<sup>2</sup> + z<sup>2</sup>)",""],
    ["Internal division","((mx<sub>2</sub> + nx<sub>1</sub>)/(m + n), …)",""],
    ["External division","((mx<sub>2</sub> − nx<sub>1</sub>)/(m − n), …)",""],
    ["Mid-point","((x<sub>1</sub> + x<sub>2</sub>)/2, (y<sub>1</sub> + y<sub>2</sub>)/2, (z<sub>1</sub> + z<sub>2</sub>)/2)",""],
    ["Centroid","((Σx)/3, (Σy)/3, (Σz)/3)",""],
    ["Octants","2<sup>3</sup> = 8","sign patterns of (x, y, z)"]
  ],

  numericals:[
    {q:"Name the octants in which (−2, 4, −7) and (3, −1, 5) lie.",
     s:["(−, +, −) → octant VI (X′OYZ′)","(+, −, +) → octant IV (XOY′Z)"], a:"VI; IV"},
    {q:"Find the distance between (2, 3, 5) and (4, 3, 1).",
     s:["√[(4 − 2)<sup>2</sup> + 0 + (1 − 5)<sup>2</sup>]","= √(4 + 16) = √20"], a:"2√5"},
    {q:"Find the distance of (−3, 4, 12) from the origin.",
     s:["√(9 + 16 + 144) = √169"], a:"13"},
    {q:"Show that (−2, 3, 5), (1, 2, 3) and (7, 0, −1) are collinear.",
     s:["AB = √(9 + 1 + 4) = √14; BC = √(36 + 4 + 16) = 2√14","AC = √(81 + 9 + 36) = 3√14 = AB + BC"], a:"Collinear"},
    {q:"Verify that (0, 7, −10), (1, 6, −6) and (4, 9, −6) form an isosceles triangle.",
     s:["AB = √(1 + 1 + 16) = √18; BC = √(9 + 9 + 0) = √18","AC = √(16 + 4 + 16) = 6. AB = BC"], a:"Isosceles"},
    {q:"Find the point dividing the join of (1, −2, 3) and (3, 4, −5) internally in the ratio 2 : 3.",
     s:["x = (2 × 3 + 3 × 1)/5 = 9/5; y = (8 − 6)/5 = 2/5","z = (−10 + 9)/5 = −1/5"], a:"(9/5, 2/5, −1/5)"},
    {q:"Find the point dividing the join of (−2, 3, 5) and (1, −4, 6) externally in the ratio 2 : 3.",
     s:["x = (2 × 1 − 3 × (−2))/(2 − 3) = 8/(−1) = −8","y = (−8 − 9)/(−1) = 17; z = (12 − 15)/(−1) = 3"], a:"(−8, 17, 3)"},
    {q:"Find the ratio in which the YZ-plane divides the join of (−2, 4, 7) and (3, −5, 8).",
     s:["Ratio k : 1: x = (3k − 2)/(k + 1) = 0","k = 2/3 ⇒ ratio 2 : 3 (internally)"], a:"2 : 3"},
    {q:"Find the centroid of the triangle with vertices (1, 2, 3), (−1, 0, 4) and (3, 1, 2).",
     s:["x = (1 − 1 + 3)/3 = 1; y = (2 + 0 + 1)/3 = 1","z = (3 + 4 + 2)/3 = 3"], a:"(1, 1, 3)"},
    {q:"Find the distance of the point (3, 4, 5) from the x-axis.",
     s:["√(y<sup>2</sup> + z<sup>2</sup>) = √(16 + 25)"], a:"√41"},
    {q:"Find the equation of the set of points P such that PA = PB, where A(3, 4, −5) and B(−2, 1, 4).",
     s:["(x − 3)<sup>2</sup> + (y − 4)<sup>2</sup> + (z + 5)<sup>2</sup> = (x + 2)<sup>2</sup> + (y − 1)<sup>2</sup> + (z − 4)<sup>2</sup>","−6x − 8y + 10z + 50 = 4x − 2y − 8z + 21"], a:"10x + 6y − 18z − 29 = 0"}
  ],

  mcq:[
    ["The number of octants in space is","8|4|6|3",0,"2<sup>3</sup>."],
    ["The equation of the XY-plane is","x = 0|y = 0|x + y = 0|z = 0",3,"Every point has z = 0."],
    ["The coordinates of a point on the y-axis are of the form","(x, 0, 0)|(0, 0, z)|(0, y, 0)|(x, y, 0)",2,"x = z = 0."],
    ["The point (−3, −2, 4) lies in octant","II|III|IV|VII",1,"(−, −, +)."],
    ["The point (2, 3, −5) lies in octant","I|V|IV|VIII",1,"(+, +, −)."],
    ["The distance of (1, 2, 2) from the origin is","3|5|9|√5",0,"√9."],
    ["The distance between (0, 0, 0) and (3, 4, 0) is","7|25|√7|5",3,"√25."],
    ["The x-coordinate of a point is its distance from the","XY-plane|ZX-plane|YZ-plane|origin",2,"Perpendicular to x-axis."],
    ["The point (4, 0, 0) lies on the","y-axis|z-axis|x-axis|YZ-plane",2,"y = z = 0."],
    ["A point in the ZX-plane has","x = 0|y = 0|z = 0|x = z",1,"ZX-plane."],
    ["The mid-point of (2, 4, 6) and (4, 6, 8) is","(3, 5, 7)|(6, 10, 14)|(1, 1, 1)|(2, 2, 2)",0,"Average."],
    ["The centroid of a triangle divides each median in the ratio","1 : 2|1 : 1|3 : 1|2 : 1",3,"From the vertex."],
    ["The distance of (a, b, c) from the z-axis is","√(b<sup>2</sup> + c<sup>2</sup>)|c<sup>2</sup>|√(a<sup>2</sup> + c<sup>2</sup>)|√(a<sup>2</sup> + b<sup>2</sup>)",3,"Ignore z."],
    ["The perpendicular distance of (3, −4, 5) from the XY-plane is","3|4|5|√50",2,"|z|."],
    ["The image of (2, 3, 4) in the XY-plane is","(−2, −3, 4)|(2, 3, −4)|(2, −3, 4)|(−2, 3, 4)",1,"Change sign of z."],
    ["The coordinate axes in 3D are","mutually perpendicular|parallel|coincident|inclined at 60°",0,"Rectangular system."],
    ["The point (0, 0, 0) is called the","origin|centroid|octant|vertex",0,"Common point of axes."],
    ["The distance between (1, 1, 1) and (2, 2, 2) is","3|1|√2|√3",3,"√(1 + 1 + 1)."],
    ["If the centroid of a triangle is at the origin and two vertices are (1, 2, 3) and (−1, 0, 2), the third vertex is","(0, 2, 5)|(1, 1, 1)|(0, −2, −5)|(0, 0, 0)",2,"Sum of coordinates zero."],
    ["The plane x = 0 is the","XY-plane|YZ-plane|ZX-plane|plane x = y",1,"All points have x = 0."]
  ],

  neet:[
    ["The ratio in which the XY-plane divides the join of (1, 2, 3) and (4, 2, 1) is","3 : 1 internally|3 : 1 externally|1 : 3 internally|1 : 3 externally",1,"(k + 3)/(k + 1) = 0 ⇒ k = −3."],
    ["The locus of a point equidistant from (1, 2, 3) and (3, 2, −1) is","x − 2z = 0|x + 2z = 0|x − z = 0|2x − z = 0",0,"Expand and simplify: 4x − 8z = 0."],
    ["The vertices of a triangle are (0, 0, 6), (0, 4, 0), (6, 0, 0). The centroid is","(2, 2, 2)|(3, 2, 3)|(6, 4, 6)|(2, 4/3, 2)",3,"Average."],
    ["The points (1, 2, 3), (−1, −2, −1), (2, 3, 2), (4, 7, 6) form a","rhombus|square|parallelogram|rectangle",2,"Opposite sides equal, diagonals unequal."],
    ["The length of the median from A of triangle A(0, 0, 6), B(0, 4, 0), C(6, 0, 0) is","5|6|7|√41",2,"Mid-point of BC (3, 2, 0): √(9 + 4 + 36)."],
    ["If P(x, y, z) is at distance 5 from the origin and lies on the z-axis, P is","(±5, 0, 0)|(0, 0, ±5)|(0, ±5, 0)|(5, 5, 5)",1,"x = y = 0."],
    ["The distance between the points (a, 0, 0) and (0, a, 0) is","a√2|2a|a|a/√2",0,"√(a<sup>2</sup> + a<sup>2</sup>)."],
    ["The locus of a point whose sum of distances from (4, 0, 0) and (−4, 0, 0) is 10 is","25x<sup>2</sup> + 9y<sup>2</sup> + 9z<sup>2</sup> = 225|x<sup>2</sup> + y<sup>2</sup> + z<sup>2</sup> = 25|9x<sup>2</sup> − 25y<sup>2</sup> = 225|9x<sup>2</sup> + 25y<sup>2</sup> + 25z<sup>2</sup> = 225",3,"Ellipsoid with a = 5, c = 4, b<sup>2</sup> = 9."],
    ["If A(1, 2, 3), B(3, 2, 1) and C(2, a, 2) are collinear, then a is","1|3|0|2",3,"C is the mid-point."],
    ["The point dividing (1, 2, 3) and (3, 4, 5) in the ratio 1 : 1 is","(4, 6, 8)|(1, 1, 1)|(2, 3, 4)|(3, 4, 5)",2,"Mid-point."],
    ["The foot of the perpendicular from (3, 4, 5) on the YZ-plane is","(3, 0, 5)|(0, 4, 5)|(3, 4, 0)|(0, 0, 5)",1,"Set x = 0."],
    ["A(3, 2, 0), B(5, 3, 2), C(−9, 6, −3) form a triangle. AD bisects angle A meeting BC at D. D divides BC in the ratio","3 : 16|16 : 3|1 : 1|3 : 13",0,"AB : AC = 3 : 16."]
  ],

  kcet:[
    ["The point (0, 3, 0) lies on the","x-axis|z-axis|y-axis|XY-plane only",2,"x = z = 0."],
    ["The octant with all coordinates negative is","III|VII|VI|VIII",1,"X′OY′Z′."],
    ["The distance of (6, 8, 0) from the origin is","10|14|100|√14",0,"√100."],
    ["The distance between (2, −1, 3) and (−2, 1, 3) is","4|√5|2√3|2√5",3,"√(16 + 4) = √20 = 2√5."],
    ["The mid-point of (−1, 2, 3) and (3, 4, 5) is","(2, 6, 8)|(2, 2, 2)|(1, 1, 1)|(1, 3, 4)",3,"Average."],
    ["The YZ-plane is given by","y = 0|z = 0|x = 0|y = z",2,"Standard."],
    ["The coordinates of the foot of the perpendicular from (2, 3, 4) on the x-axis are","(0, 3, 4)|(2, 0, 0)|(2, 3, 0)|(0, 0, 4)",1,"Keep x only."],
    ["The number of coordinate planes is","3|2|4|8",0,"XY, YZ, ZX."],
    ["The point (−1, −1, −1) lies in","octant VII|octant I|octant III|the origin",0,"All negative."],
    ["The distance of (3, 4, 5) from the YZ-plane is","4|5|√50|3",3,"|x|."],
    ["The centroid of the triangle with vertices (3, 0, 0), (0, 3, 0), (0, 0, 3) is","(3, 3, 3)|(0, 0, 0)|(1, 1, 1)|(1, 0, 1)",2,"Average."],
    ["If P divides AB internally in the ratio 1 : 1, P is the","centroid|mid-point|origin|end point",1,"Equal parts."]
  ],

  board:[
    [1,"Name the octant in which the point (−4, 2, −5) lies.",["Signs (−, +, −): octant VI, X′OYZ′."]],
    [1,"Find the distance of the point (−3, 4, 0) from the origin.",["√(9 + 16 + 0) = 5."]],
    [1,"Write the coordinates of a general point on the ZX-plane.",["(x, 0, z)."]],
    [2,"Find the distance between the points P(1, −3, 4) and Q(−4, 1, 2).",["PQ = √[(−5)<sup>2</sup> + 4<sup>2</sup> + (−2)<sup>2</sup>].","= √(25 + 16 + 4) = √45 = 3√5."]],
    [2,"Find the coordinates of the point dividing the join of (−1, 2, 1) and (2, 3, 4) in the ratio 2 : 1 internally.",["x = (4 − 1)/3 = 1; y = (6 + 2)/3 = 8/3; z = (8 + 1)/3 = 3.","Point (1, 8/3, 3)."]],
    [2,"Show that the points (0, 0, 0), (2, 2, 0) and (2, 0, 2) are the vertices of an equilateral triangle.",["OA = √8, OB = √8.","AB = √(0 + 4 + 4) = √8. All sides equal ⇒ equilateral."]],
    [3,"Show that the points A(−1, 2, 1), B(1, −2, 5), C(4, −7, 8) and D(2, −3, 4) are vertices of a parallelogram.",["AB = √(4 + 16 + 16) = 6; CD = √(4 + 16 + 16) = 6.","BC = √(9 + 25 + 9) = √43; DA = √(9 + 25 + 9) = √43.","Opposite sides equal; AC = √(25 + 81 + 49) = √155, BD = √(1 + 1 + 1) = √3 are unequal diagonals, so ABCD is a parallelogram (not a rectangle)."]],
    [3,"Find the ratio in which the line joining (2, 4, 5) and (3, 5, −4) is divided by the XY-plane, and the point of division.",["Let the ratio be k : 1: z = (−4k + 5)/(k + 1) = 0 ⇒ k = 5/4.","Ratio 5 : 4 internally.","Point: x = (15 + 8)/9 = 23/9, y = (25 + 16)/9 = 41/9, z = 0 ⇒ (23/9, 41/9, 0)."]],
    [5,"Derive the distance formula between two points P(x<sub>1</sub>, y<sub>1</sub>, z<sub>1</sub>) and Q(x<sub>2</sub>, y<sub>2</sub>, z<sub>2</sub>) in space.",["Through P and Q draw planes parallel to the coordinate planes to form a cuboid with PQ as a diagonal.","The edges are PA = |x<sub>2</sub> − x<sub>1</sub>|, AN = |y<sub>2</sub> − y<sub>1</sub>|, NQ = |z<sub>2</sub> − z<sub>1</sub>|.","In right triangle PAN, PN<sup>2</sup> = PA<sup>2</sup> + AN<sup>2</sup>.","In right triangle PNQ (∠PNQ = 90°), PQ<sup>2</sup> = PN<sup>2</sup> + NQ<sup>2</sup> = PA<sup>2</sup> + AN<sup>2</sup> + NQ<sup>2</sup>.","PQ = √[(x<sub>2</sub> − x<sub>1</sub>)<sup>2</sup> + (y<sub>2</sub> − y<sub>1</sub>)<sup>2</sup> + (z<sub>2</sub> − z<sub>1</sub>)<sup>2</sup>]."]],
    [5,"Derive the section formula for the point dividing the join of two points internally in the ratio m : n.",["Let R(x, y, z) divide PQ with P(x<sub>1</sub>, y<sub>1</sub>, z<sub>1</sub>), Q(x<sub>2</sub>, y<sub>2</sub>, z<sub>2</sub>) so that PR : RQ = m : n.","Draw PL, QM, RN perpendicular to the XY-plane; L, M, N lie on the line where the plane through PL and QM meets the XY-plane.","Through R draw ST parallel to LM, meeting LP extended at S and MQ at T. Triangles SPR and TQR are similar.","So m/n = PR/QR = SP/QT = (z − z<sub>1</sub>)/(z<sub>2</sub> − z) ⇒ z = (mz<sub>2</sub> + nz<sub>1</sub>)/(m + n).","Similarly with perpendiculars to the other planes: x = (mx<sub>2</sub> + nx<sub>1</sub>)/(m + n), y = (my<sub>2</sub> + ny<sub>1</sub>)/(m + n)."]]
  ]
};
