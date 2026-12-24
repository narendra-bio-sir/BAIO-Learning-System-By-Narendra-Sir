/* BAIO · I PUC Mathematics · Chapter 9: Straight Lines — original content for the BAIO app */
window.SUBJECT_APP = {
  id:"pu1-mat-ch9", subject:"Mathematics", cls:'I PUC', ch:9, title:"Straight Lines",
  premiumKey:"pu1match9_premium_unlock", codeKey:"MAT-CH9-PU1-PREMIUM", icon:"📏",
  eyebrow:"I PUC Mathematics · KCET / JEE aligned",
  tabLabels:{"numericals":{"en":"✍️ Solved Examples","kn":"✍️ ಬಿಡಿಸಿದ ಉದಾಹರಣೆಗಳು","hi":"✍️ हल किए उदाहरण"},"neet":{"en":"JEE Main Practice","kn":"JEE Main ಅಭ್ಯಾಸ","hi":"JEE Main अभ्यास"},"formulas":{"en":"🧮 Key Results","kn":"🧮 ಮುಖ್ಯ ಫಲಿತಾಂಶಗಳು","hi":"🧮 मुख्य परिणाम"}},
  intro:"Slope of a line and the angle between two lines, conditions for parallel and perpendicular lines, collinearity of three points, the various forms of the equation of a line (horizontal and vertical, point-slope, two-point, slope-intercept, intercept and normal forms), the general equation of a line and the distance of a point from a line and between parallel lines.",

  notes:[
    {t:"Slope of a line", b:[
      "The <b>inclination</b> θ of a line is the angle it makes with the positive x-axis measured anticlockwise, 0° ≤ θ < 180°.",
      "The <b>slope</b> (gradient) m = tan θ, θ ≠ 90°. The slope of a vertical line is undefined; of the x-axis (horizontal line) it is 0.",
      "Slope of the line through (x<sub>1</sub>, y<sub>1</sub>) and (x<sub>2</sub>, y<sub>2</sub>): m = (y<sub>2</sub> − y<sub>1</sub>)/(x<sub>2</sub> − x<sub>1</sub>).",
      "Positive slope: line rises to the right (acute θ); negative slope: falls to the right (obtuse θ)."]},
    {t:"Parallel, perpendicular and angle between lines", b:[
      "Two non-vertical lines are <b>parallel</b> iff m<sub>1</sub> = m<sub>2</sub>.",
      "Two non-vertical lines are <b>perpendicular</b> iff m<sub>1</sub>m<sub>2</sub> = −1.",
      "Acute angle θ between lines of slopes m<sub>1</sub> and m<sub>2</sub>: tan θ = |(m<sub>2</sub> − m<sub>1</sub>)/(1 + m<sub>1</sub>m<sub>2</sub>)|, 1 + m<sub>1</sub>m<sub>2</sub> ≠ 0.",
      "Three points A, B, C are <b>collinear</b> iff slope AB = slope BC (or the area of triangle ABC is zero)."]},
    {t:"Forms of the equation of a line", b:[
      "Horizontal line at distance b from the x-axis: y = b; vertical line: x = a. The x-axis is y = 0; the y-axis is x = 0.",
      "<b>Point-slope form:</b> y − y<sub>0</sub> = m(x − x<sub>0</sub>).",
      "<b>Two-point form:</b> y − y<sub>1</sub> = [(y<sub>2</sub> − y<sub>1</sub>)/(x<sub>2</sub> − x<sub>1</sub>)](x − x<sub>1</sub>).",
      "<b>Slope-intercept form:</b> y = mx + c (c = y-intercept); y = m(x − d) when the x-intercept is d.",
      "<b>Intercept form:</b> x/a + y/b = 1, with x-intercept a and y-intercept b.",
      "<b>Normal form:</b> x cos ω + y sin ω = p, where p is the length of the perpendicular from the origin and ω the angle it makes with the positive x-axis."]},
    {t:"General equation of a line", b:[
      "Any first-degree equation Ax + By + C = 0 (A, B not both zero) represents a straight line.",
      "Slope = −A/B; x-intercept = −C/A; y-intercept = −C/B.",
      "Normal form: divide by ±√(A<sup>2</sup> + B<sup>2</sup>), choosing the sign that makes p positive.",
      "A line parallel to Ax + By + C = 0 is Ax + By + k = 0; a line perpendicular to it is Bx − Ay + k = 0."]},
    {t:"Distances", b:[
      "Perpendicular distance of (x<sub>1</sub>, y<sub>1</sub>) from Ax + By + C = 0: d = |Ax<sub>1</sub> + By<sub>1</sub> + C|/√(A<sup>2</sup> + B<sup>2</sup>).",
      "Distance between parallel lines Ax + By + C<sub>1</sub> = 0 and Ax + By + C<sub>2</sub> = 0: d = |C<sub>1</sub> − C<sub>2</sub>|/√(A<sup>2</sup> + B<sup>2</sup>).",
      "Distance between two points: √[(x<sub>2</sub> − x<sub>1</sub>)<sup>2</sup> + (y<sub>2</sub> − y<sub>1</sub>)<sup>2</sup>].",
      "Section formula (internal, ratio m : n): ((mx<sub>2</sub> + nx<sub>1</sub>)/(m + n), (my<sub>2</sub> + ny<sub>1</sub>)/(m + n)). Mid-point: ((x<sub>1</sub> + x<sub>2</sub>)/2, (y<sub>1</sub> + y<sub>2</sub>)/2).",
      "Area of a triangle with vertices (x<sub>1</sub>, y<sub>1</sub>), (x<sub>2</sub>, y<sub>2</sub>), (x<sub>3</sub>, y<sub>3</sub>): ½|x<sub>1</sub>(y<sub>2</sub> − y<sub>3</sub>) + x<sub>2</sub>(y<sub>3</sub> − y<sub>1</sub>) + x<sub>3</sub>(y<sub>1</sub> − y<sub>2</sub>)|."]}
  ],

  formulas:[
    ["Slope","m = tan θ = (y<sub>2</sub> − y<sub>1</sub>)/(x<sub>2</sub> − x<sub>1</sub>)",""],
    ["Parallel lines","m<sub>1</sub> = m<sub>2</sub>",""],
    ["Perpendicular lines","m<sub>1</sub>m<sub>2</sub> = −1",""],
    ["Angle between lines","tan θ = |(m<sub>2</sub> − m<sub>1</sub>)/(1 + m<sub>1</sub>m<sub>2</sub>)|",""],
    ["Point-slope form","y − y<sub>0</sub> = m(x − x<sub>0</sub>)",""],
    ["Two-point form","y − y<sub>1</sub> = [(y<sub>2</sub> − y<sub>1</sub>)/(x<sub>2</sub> − x<sub>1</sub>)](x − x<sub>1</sub>)",""],
    ["Slope-intercept form","y = mx + c",""],
    ["Intercept form","x/a + y/b = 1",""],
    ["Normal form","x cos ω + y sin ω = p",""],
    ["General form","Ax + By + C = 0;  m = −A/B",""],
    ["Point to line distance","|Ax<sub>1</sub> + By<sub>1</sub> + C|/√(A<sup>2</sup> + B<sup>2</sup>)",""],
    ["Parallel lines distance","|C<sub>1</sub> − C<sub>2</sub>|/√(A<sup>2</sup> + B<sup>2</sup>)",""],
    ["Section formula","((mx<sub>2</sub> + nx<sub>1</sub>)/(m + n), (my<sub>2</sub> + ny<sub>1</sub>)/(m + n))",""],
    ["Area of triangle","½|x<sub>1</sub>(y<sub>2</sub> − y<sub>3</sub>) + x<sub>2</sub>(y<sub>3</sub> − y<sub>1</sub>) + x<sub>3</sub>(y<sub>1</sub> − y<sub>2</sub>)|",""]
  ],

  numericals:[
    {q:"Find the slope of the line through (3, −2) and (−1, 4).",
     s:["m = (4 − (−2))/(−1 − 3)","= 6/(−4) = −3/2"], a:"−3/2"},
    {q:"Find the angle between the lines with slopes 1/√3 and √3.",
     s:["tan θ = |(√3 − 1/√3)/(1 + 1)| = |(2/√3)/2|","= 1/√3 ⇒ θ = 30°"], a:"30°"},
    {q:"Show that (1, 2), (3, 6) and (5, 10) are collinear.",
     s:["Slope of AB = (6 − 2)/(3 − 1) = 2","Slope of BC = (10 − 6)/(5 − 3) = 2: equal, and B is common"], a:"Collinear"},
    {q:"Find the equation of the line through (−2, 3) with slope −4.",
     s:["y − 3 = −4(x + 2)","y − 3 = −4x − 8"], a:"4x + y + 5 = 0"},
    {q:"Find the equation of the line through (1, −1) and (3, 5).",
     s:["m = (5 + 1)/(3 − 1) = 3","y + 1 = 3(x − 1)"], a:"3x − y − 4 = 0"},
    {q:"Find the equation of the line with intercepts 3 and −2 on the axes.",
     s:["x/3 + y/(−2) = 1","Multiply by 6: 2x − 3y = 6"], a:"2x − 3y − 6 = 0"},
    {q:"Find the equation of the line whose perpendicular from the origin has length 5 and makes 30° with the x-axis.",
     s:["x cos 30° + y sin 30° = 5","(√3/2)x + (1/2)y = 5"], a:"√3x + y = 10"},
    {q:"Find the slope and intercepts of 3x + 4y − 12 = 0.",
     s:["m = −3/4","x-intercept = 12/3 = 4; y-intercept = 12/4 = 3"], a:"−3/4; 4; 3"},
    {q:"Find the distance of (3, −5) from 3x − 4y − 26 = 0.",
     s:["d = |3(3) − 4(−5) − 26|/√(9 + 16)","= |9 + 20 − 26|/5 = 3/5"], a:"3/5"},
    {q:"Find the distance between the parallel lines 3x − 4y + 7 = 0 and 3x − 4y + 5 = 0.",
     s:["d = |7 − 5|/√(9 + 16)","= 2/5"], a:"2/5"},
    {q:"Find the equation of the line through (2, 3) perpendicular to x − 2y + 3 = 0.",
     s:["Perpendicular line: 2x + y + k = 0","Through (2, 3): 4 + 3 + k = 0 ⇒ k = −7"], a:"2x + y − 7 = 0"},
    {q:"Find the area of the triangle with vertices (4, 4), (3, −2) and (−3, 16).",
     s:["½|4(−2 − 16) + 3(16 − 4) + (−3)(4 + 2)|","= ½|−72 + 36 − 18| = ½ × 54 = 27"], a:"27 square units"}
  ],

  mcq:[
    ["The slope of a line making 45° with the positive x-axis is","1|0|√3|−1",0,"tan 45°."],
    ["The slope of the x-axis is","1|undefined|−1|0",3,"Horizontal."],
    ["The slope of a vertical line is","0|1|undefined|−1",2,"tan 90°."],
    ["Two lines are parallel if","m<sub>1</sub>m<sub>2</sub> = −1|m<sub>1</sub> = m<sub>2</sub>|m<sub>1</sub> + m<sub>2</sub> = 0|m<sub>1</sub>m<sub>2</sub> = 1",1,"Equal slopes."],
    ["Two lines are perpendicular if","m<sub>1</sub> = m<sub>2</sub>|m<sub>1</sub>m<sub>2</sub> = −1|m<sub>1</sub>m<sub>2</sub> = 1|m<sub>1</sub> = −m<sub>2</sub>",1,"Negative reciprocals."],
    ["The equation of the y-axis is","x = 0|y = 0|x = y|x + y = 0",0,"All points have x = 0."],
    ["The slope of 2x + 3y + 5 = 0 is","2/3|−3/2|3/2|−2/3",3,"−A/B."],
    ["The y-intercept of y = 3x − 7 is","7|3|−7|−3",2,"c."],
    ["The intercept form of a line is","y = mx + c|ax + by = 0|x/a + y/b = 1|x cos ω + y sin ω = p",2,"Intercepts a and b."],
    ["In the normal form x cos ω + y sin ω = p, p is","the x-intercept|the perpendicular distance from the origin|the slope|the y-intercept",1,"Length of normal."],
    ["The distance of (0, 0) from 3x + 4y = 10 is","2|10|5|10/7",0,"10/5."],
    ["The line through the origin with slope m is","y = m|x = m|y = x + m|y = mx",3,"c = 0."],
    ["The distance between the lines x + y = 1 and x + y = 3 is","2|1|2√2|√2",3,"2/√2."],
    ["A line parallel to 3x − 2y + 1 = 0 is","2x + 3y + 1 = 0|3x + 2y = 0|3x − 2y + 7 = 0|2x − 3y = 0",2,"Same A, B."],
    ["A line perpendicular to 3x − 2y + 1 = 0 is","3x − 2y + 5 = 0|2x + 3y + 5 = 0|3x + 2y = 0|2x − 3y + 1 = 0",1,"Swap and change one sign."],
    ["The mid-point of (2, 4) and (6, 8) is","(4, 6)|(8, 12)|(2, 2)|(3, 6)",0,"Average."],
    ["Three points are collinear if the area of the triangle formed by them is","zero|one|positive|negative",0,"Degenerate triangle."],
    ["The angle between the lines y = x and y = −x is","45°|0°|180°|90°",3,"m<sub>1</sub>m<sub>2</sub> = −1."],
    ["The x-intercept of 4x − 5y = 20 is","−4|4|5|20",2,"Put y = 0."],
    ["The equation of a line parallel to the x-axis at distance 3 above it is","x = 3|y = 3|y = −3|x = −3",1,"Horizontal line."]
  ],

  neet:[
    ["The equation of the line through (1, 2) making equal intercepts on the axes is","x − y = 1|x + y = 3|x + y = 1|2x + y = 4",1,"x/a + y/a = 1."],
    ["The foot of the perpendicular from (0, 0) to 3x + 4y = 25 is","(3, 4)|(4, 3)|(5, 0)|(0, 5)",0,"Along direction (3, 4) at distance 5."],
    ["If the lines 2x + 3y + 1 = 0 and kx + 6y + 5 = 0 are parallel, k is","2|3|−4|4",3,"Ratio 2 : 3 = k : 6."],
    ["If the lines 3x + ky = 1 and 2x − y = 4 are perpendicular, k is","−6|3/2|6|−3/2",2,"m<sub>1</sub>m<sub>2</sub> = (−3/k)(2) = −1."],
    ["The reflection of (1, 2) in the line y = x is","(−1, −2)|(1, −2)|(2, 1)|(−2, −1)",2,"Swap coordinates."],
    ["The points (k, 2 − 2k), (−k + 1, 2k) and (−4 − k, 6 − 2k) are collinear for k =","1 and −1/2|−1 and 1/2|2 only|0 only",1,"Area = 0 gives 2k<sup>2</sup> + k − 1 = 0."],
    ["The distance between 4x + 3y = 11 and 8x + 6y = 15 is","7/10|1/2|7/5|4/5",0,"Write as 8x + 6y = 22: |22 − 15|/10."],
    ["The line x/a + y/b = 1 passes through (2, 3) and the intercepts are equal. Then a is","6|1|3|5",3,"2/a + 3/a = 1."],
    ["The acute angle between 3x − y + 5 = 0 and x − 2y + 4 = 0 is","30°|60°|90°|45°",3,"m = 3 and ½: tan θ = |(½ − 3)/(1 + 3/2)| = 1."],
    ["The equation of the line through the intersection of x + y = 5 and x − y = 1 and parallel to the x-axis is","x = 3|y = 3|y = 2|x = 2",2,"Intersection (3, 2)."],
    ["The area of the triangle formed by x + y = 4 with the axes is","16|8|4|2",1,"½ × 4 × 4."],
    ["The perpendicular distance between the origin and x cos α + y sin α = p is","p|p<sup>2</sup>|1|cos α",0,"Normal form."]
  ],

  kcet:[
    ["The slope of the line through (2, 3) and (4, 7) is","1/2|−2|2|4",2,"4/2."],
    ["The inclination of a line with slope √3 is","30°|60°|45°|90°",1,"tan 60°."],
    ["The equation of the x-axis is","y = 0|x = 0|y = x|y = 1",0,"All points have y = 0."],
    ["The line y = 2x + 3 cuts the y-axis at","(3, 0)|(0, 2)|(−3/2, 0)|(0, 3)",3,"Put x = 0."],
    ["The slope of a line perpendicular to a line of slope 2 is","2|1/2|−2|−1/2",3,"Negative reciprocal."],
    ["The distance of (1, 1) from x + y − 2 = 0 is","1|√2|0|2",2,"Point lies on the line."],
    ["Lines y = 3x + 1 and y = 3x − 4 are","perpendicular|parallel|coincident|intersecting at 45°",1,"Same slope."],
    ["The equation of the line with slope 2 and y-intercept −1 is","y = 2x − 1|y = −x + 2|y = 2x + 1|x = 2y − 1",0,"y = mx + c."],
    ["The distance between (0, 0) and (3, 4) is","5|7|25|1",0,"√(9 + 16)."],
    ["If m<sub>1</sub>m<sub>2</sub> = −1, the lines are","parallel|coincident|inclined at 45°|perpendicular",3,"Condition."],
    ["The x-intercept of the line x/4 + y/5 = 1 is","5|1/4|4|20",2,"Intercept form."],
    ["The general equation of a line is","Ax<sup>2</sup> + By = 0|Ax + By + C = 0|xy = c|x<sup>2</sup> + y<sup>2</sup> = r<sup>2</sup>",1,"First degree."]
  ],

  board:[
    [1,"Find the slope of the line making an inclination of 60° with the x-axis.",["m = tan 60° = √3."]],
    [1,"Write the condition for two lines to be perpendicular.",["The product of their slopes is −1: m<sub>1</sub>m<sub>2</sub> = −1."]],
    [1,"Find the slope of the line 3x − 4y + 10 = 0.",["m = −A/B = 3/4."]],
    [2,"Find the equation of the line passing through (−4, 3) with slope ½.",["y − 3 = ½(x + 4).","2y − 6 = x + 4 ⇒ x − 2y + 10 = 0."]],
    [2,"Find the distance between the parallel lines 15x + 8y − 34 = 0 and 15x + 8y + 31 = 0.",["d = |C<sub>1</sub> − C<sub>2</sub>|/√(A<sup>2</sup> + B<sup>2</sup>) = |−34 − 31|/√(225 + 64).","= 65/17."]],
    [2,"Find the angle between the lines √3x + y = 1 and x + √3y = 1.",["Slopes m<sub>1</sub> = −√3, m<sub>2</sub> = −1/√3.","tan θ = |(m<sub>2</sub> − m<sub>1</sub>)/(1 + m<sub>1</sub>m<sub>2</sub>)| = |(−1/√3 + √3)/2| = 1/√3 ⇒ θ = 30°."]],
    [3,"Reduce √3x + y − 8 = 0 into normal form and find p and ω.",["√(A<sup>2</sup> + B<sup>2</sup>) = √(3 + 1) = 2. Divide: (√3/2)x + (1/2)y = 4.","Compare with x cos ω + y sin ω = p: cos ω = √3/2, sin ω = ½.","ω = 30°, p = 4."]],
    [3,"Find the equation of the line through the point (2, 2) and cutting off intercepts on the axes whose sum is 9.",["Let intercepts be a and 9 − a: x/a + y/(9 − a) = 1 passes through (2, 2).","2/a + 2/(9 − a) = 1 ⇒ 18 = a(9 − a) ⇒ a<sup>2</sup> − 9a + 18 = 0 ⇒ a = 3 or 6.","Lines: x/3 + y/6 = 1 i.e. 2x + y = 6, and x/6 + y/3 = 1 i.e. x + 2y = 6."]],
    [5,"Derive the formula for the perpendicular distance of a point (x<sub>1</sub>, y<sub>1</sub>) from the line Ax + By + C = 0.",["The line meets the x-axis at Q(−C/A, 0) and the y-axis at R(0, −C/B). Let P = (x<sub>1</sub>, y<sub>1</sub>) and PM = d be the perpendicular to QR.","Area of △PQR = ½ × QR × d, so d = 2 × area/QR.","Area = ½|x<sub>1</sub>(0 + C/B) + (−C/A)(−C/B − y<sub>1</sub>) + 0| = ½|C/(AB)| × |Ax<sub>1</sub> + By<sub>1</sub> + C|.","QR = √(C<sup>2</sup>/A<sup>2</sup> + C<sup>2</sup>/B<sup>2</sup>) = |C/(AB)|√(A<sup>2</sup> + B<sup>2</sup>).","d = |Ax<sub>1</sub> + By<sub>1</sub> + C|/√(A<sup>2</sup> + B<sup>2</sup>)."]],
    [5,"Derive the formula for the angle between two lines and deduce the conditions for parallel and perpendicular lines.",["Let lines L<sub>1</sub>, L<sub>2</sub> have inclinations α<sub>1</sub>, α<sub>2</sub> and slopes m<sub>1</sub> = tan α<sub>1</sub>, m<sub>2</sub> = tan α<sub>2</sub>.","The angle between them θ = α<sub>2</sub> − α<sub>1</sub> (or its supplement).","tan θ = tan(α<sub>2</sub> − α<sub>1</sub>) = (m<sub>2</sub> − m<sub>1</sub>)/(1 + m<sub>1</sub>m<sub>2</sub>); the acute angle is given by tan θ = |(m<sub>2</sub> − m<sub>1</sub>)/(1 + m<sub>1</sub>m<sub>2</sub>)|.","Parallel: θ = 0 ⇒ tan θ = 0 ⇒ m<sub>1</sub> = m<sub>2</sub>.","Perpendicular: θ = 90° ⇒ tan θ undefined ⇒ 1 + m<sub>1</sub>m<sub>2</sub> = 0 ⇒ m<sub>1</sub>m<sub>2</sub> = −1."]]
  ]
};
