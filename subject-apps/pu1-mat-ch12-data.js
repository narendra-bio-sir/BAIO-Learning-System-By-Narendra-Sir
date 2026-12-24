/* BAIO · I PUC Mathematics · Chapter 12: Limits and Derivatives — original content for the BAIO app */
window.SUBJECT_APP = {
  id:"pu1-mat-ch12", subject:"Mathematics", cls:'I PUC', ch:12, title:"Limits and Derivatives",
  premiumKey:"pu1match12_premium_unlock", codeKey:"MAT-CH12-PU1-PREMIUM", icon:"📉",
  eyebrow:"I PUC Mathematics · KCET / JEE aligned",
  tabLabels:{"numericals":{"en":"✍️ Solved Examples","kn":"✍️ ಬಿಡಿಸಿದ ಉದಾಹರಣೆಗಳು","hi":"✍️ हल किए उदाहरण"},"neet":{"en":"JEE Main Practice","kn":"JEE Main ಅಭ್ಯಾಸ","hi":"JEE Main अभ्यास"},"formulas":{"en":"🧮 Key Results","kn":"🧮 ಮುಖ್ಯ ಫಲಿತಾಂಶಗಳು","hi":"🧮 मुख्य परिणाम"}},
  intro:"An intuitive idea of derivatives, limits of functions, the algebra of limits, standard limits of polynomial, rational and trigonometric functions, the derivative at a point, the derivative from first principles and the rules of differentiation for sums, products and quotients.",

  notes:[
    {t:"Intuitive idea of derivatives", b:[
      "The derivative measures the instantaneous rate of change of one quantity with respect to another, for example velocity as the rate of change of distance with time.",
      "For s = 4.9t<sup>2</sup>, the average velocity over [t, t + h] approaches 9.8t as h → 0: this limiting value is the instantaneous velocity.",
      "Geometrically, the derivative at a point is the slope of the tangent to the curve at that point."]},
    {t:"Limits", b:[
      "lim<sub>x→a</sub> f(x) = l means f(x) gets arbitrarily close to l as x gets close to a (x ≠ a).",
      "Left-hand limit lim<sub>x→a<sup>−</sup></sub> f(x) and right-hand limit lim<sub>x→a<sup>+</sup></sub> f(x). The limit exists iff both exist and are equal.",
      "The limit depends on values near a, not on f(a) itself; f need not even be defined at a.",
      "Example: f(x) = |x|/x has LHL −1 and RHL 1 at 0, so lim<sub>x→0</sub> f(x) does not exist."]},
    {t:"Algebra of limits", b:[
      "If lim f = l and lim g = m (as x → a): lim(f ± g) = l ± m; lim(fg) = lm; lim(f/g) = l/m (m ≠ 0); lim(kf) = kl.",
      "Limits of polynomials: lim<sub>x→a</sub> p(x) = p(a) (direct substitution).",
      "Rational functions: lim p(x)/q(x) = p(a)/q(a) if q(a) ≠ 0. If both are 0 (0/0 form), factorise and cancel (x − a), or rationalise.",
      "<b>Standard limit:</b> lim<sub>x→a</sub> (x<sup>n</sup> − a<sup>n</sup>)/(x − a) = na<sup>n−1</sup>."]},
    {t:"Trigonometric and other limits", b:[
      "lim<sub>x→0</sub> (sin x)/x = 1 (x in radians), proved using the sandwich theorem and areas of a sector.",
      "lim<sub>x→0</sub> (1 − cos x)/x = 0; lim<sub>x→0</sub> (tan x)/x = 1.",
      "lim<sub>x→0</sub> sin(ax)/(bx) = a/b; lim<sub>x→0</sub> sin(ax)/sin(bx) = a/b.",
      "<b>Sandwich theorem:</b> if f(x) ≤ g(x) ≤ h(x) near a and lim f = lim h = l, then lim g = l.",
      "Other useful limits: lim<sub>x→0</sub> (e<sup>x</sup> − 1)/x = 1; lim<sub>x→0</sub> log(1 + x)/x = 1."]},
    {t:"Derivatives", b:[
      "Derivative of f at x = a: f′(a) = lim<sub>h→0</sub> [f(a + h) − f(a)]/h, if the limit exists.",
      "Derivative from <b>first principles</b>: f′(x) = d/dx f(x) = lim<sub>h→0</sub> [f(x + h) − f(x)]/h.",
      "Notations: f′(x), dy/dx, D(f(x)), y′.",
      "d/dx(x<sup>n</sup>) = nx<sup>n−1</sup>; d/dx(c) = 0; d/dx(sin x) = cos x; d/dx(cos x) = −sin x; d/dx(tan x) = sec<sup>2</sup>x."]},
    {t:"Rules of differentiation", b:[
      "Sum/difference rule: (u ± v)′ = u′ ± v′.",
      "Constant multiple: (ku)′ = k u′.",
      "<b>Product rule (Leibnitz):</b> (uv)′ = u′v + uv′.",
      "<b>Quotient rule:</b> (u/v)′ = (u′v − uv′)/v<sup>2</sup>, v ≠ 0.",
      "Derivative of a polynomial a<sub>n</sub>x<sup>n</sup> + … + a<sub>1</sub>x + a<sub>0</sub> is na<sub>n</sub>x<sup>n−1</sup> + … + a<sub>1</sub>.",
      "More results: d/dx(sec x) = sec x tan x; d/dx(cosec x) = −cosec x cot x; d/dx(cot x) = −cosec<sup>2</sup>x."]}
  ],

  formulas:[
    ["Existence of limit","LHL = RHL = l",""],
    ["Standard limit","lim<sub>x→a</sub> (x<sup>n</sup> − a<sup>n</sup>)/(x − a) = na<sup>n−1</sup>",""],
    ["Sine limit","lim<sub>x→0</sub> (sin x)/x = 1","x in radians"],
    ["Cosine limit","lim<sub>x→0</sub> (1 − cos x)/x = 0",""],
    ["Tangent limit","lim<sub>x→0</sub> (tan x)/x = 1",""],
    ["Exponential limit","lim<sub>x→0</sub> (e<sup>x</sup> − 1)/x = 1",""],
    ["First principles","f′(x) = lim<sub>h→0</sub> [f(x + h) − f(x)]/h",""],
    ["Power rule","d/dx(x<sup>n</sup>) = nx<sup>n−1</sup>",""],
    ["Constant","d/dx(c) = 0",""],
    ["Trig derivatives","(sin x)′ = cos x;  (cos x)′ = −sin x;  (tan x)′ = sec<sup>2</sup>x",""],
    ["Other trig derivatives","(sec x)′ = sec x tan x;  (cot x)′ = −cosec<sup>2</sup>x",""],
    ["Product rule","(uv)′ = u′v + uv′",""],
    ["Quotient rule","(u/v)′ = (u′v − uv′)/v<sup>2</sup>",""],
    ["Sum rule","(u ± v)′ = u′ ± v′",""]
  ],

  numericals:[
    {q:"Evaluate lim<sub>x→3</sub> (x<sup>2</sup> + 2x − 1).",
     s:["Polynomial: substitute x = 3","9 + 6 − 1 = 14"], a:"14"},
    {q:"Evaluate lim<sub>x→2</sub> (x<sup>2</sup> − 4)/(x − 2).",
     s:["0/0 form: factor (x − 2)(x + 2)/(x − 2) = x + 2","Limit = 4"], a:"4"},
    {q:"Evaluate lim<sub>x→1</sub> (x<sup>10</sup> − 1)/(x − 1).",
     s:["Standard limit with n = 10, a = 1","na<sup>n−1</sup> = 10"], a:"10"},
    {q:"Evaluate lim<sub>x→0</sub> sin 4x / sin 2x.",
     s:["= lim (sin 4x/4x) × (2x/sin 2x) × 4x/2x","= 1 × 1 × 2"], a:"2"},
    {q:"Evaluate lim<sub>x→0</sub> (√(1 + x) − 1)/x.",
     s:["Rationalise: x/[x(√(1 + x) + 1)]","= 1/(√1 + 1) = 1/2"], a:"1/2"},
    {q:"Evaluate lim<sub>x→0</sub> (1 − cos 2x)/x<sup>2</sup>.",
     s:["1 − cos 2x = 2 sin<sup>2</sup>x","2 (sin x/x)<sup>2</sup> → 2"], a:"2"},
    {q:"Find the derivative of f(x) = x<sup>2</sup> from first principles.",
     s:["[(x + h)<sup>2</sup> − x<sup>2</sup>]/h = (2xh + h<sup>2</sup>)/h = 2x + h","As h → 0: 2x"], a:"2x"},
    {q:"Find the derivative of sin x from first principles.",
     s:["[sin(x + h) − sin x]/h = 2cos(x + h/2) sin(h/2)/h","= cos(x + h/2) × [sin(h/2)/(h/2)] → cos x"], a:"cos x"},
    {q:"Differentiate y = 3x<sup>4</sup> − 5x<sup>2</sup> + 7x − 2.",
     s:["dy/dx = 12x<sup>3</sup> − 10x + 7"], a:"12x<sup>3</sup> − 10x + 7"},
    {q:"Differentiate y = x<sup>2</sup> sin x.",
     s:["Product rule: (x<sup>2</sup>)′ sin x + x<sup>2</sup>(sin x)′"], a:"2x sin x + x<sup>2</sup> cos x"},
    {q:"Differentiate y = (x + 1)/(x − 1).",
     s:["Quotient rule: [(1)(x − 1) − (x + 1)(1)]/(x − 1)<sup>2</sup>","= −2/(x − 1)<sup>2</sup>"], a:"−2/(x − 1)<sup>2</sup>"},
    {q:"Find the derivative of f(x) = x<sup>3</sup> at x = 2 and interpret it.",
     s:["f′(x) = 3x<sup>2</sup>; f′(2) = 12","Slope of the tangent to y = x<sup>3</sup> at (2, 8)"], a:"12"}
  ],

  mcq:[
    ["lim<sub>x→0</sub> (sin x)/x equals","1|0|∞|does not exist",0,"Standard limit."],
    ["lim<sub>x→a</sub> (x<sup>n</sup> − a<sup>n</sup>)/(x − a) equals","a<sup>n</sup>|na<sup>n</sup>|(n − 1)a<sup>n</sup>|na<sup>n−1</sup>",3,"Standard limit."],
    ["The limit of f at a exists if","f(a) is defined|LHL > RHL|LHL = RHL|f is a polynomial only",2,"Both sides agree."],
    ["lim<sub>x→2</sub> (3x + 5) equals","5|11|6|0",1,"Substitute."],
    ["lim<sub>x→0</sub> (1 − cos x)/x equals","1|0|1/2|∞",1,"Standard limit."],
    ["lim<sub>x→0</sub> (tan x)/x equals","1|0|∞|−1",0,"Standard limit."],
    ["d/dx(x<sup>5</sup>) equals","x<sup>4</sup>|5x<sup>5</sup>|4x<sup>5</sup>|5x<sup>4</sup>",3,"Power rule."],
    ["d/dx(constant) equals","1|the constant|0|x",2,"No change."],
    ["d/dx(sin x) equals","−cos x|sin x|cos x|−sin x",2,"Standard."],
    ["d/dx(cos x) equals","sin x|−sin x|cos x|−cos x",1,"Standard."],
    ["d/dx(tan x) equals","sec<sup>2</sup>x|cosec<sup>2</sup>x|sec x tan x|−sec<sup>2</sup>x",0,"Standard."],
    ["The product rule states (uv)′ =","u′v′|u′v − uv′|(u′v − uv′)/v<sup>2</sup>|u′v + uv′",3,"Leibnitz rule."],
    ["The quotient rule states (u/v)′ =","(uv′ − u′v)/v<sup>2</sup>|u′/v′|(u′v + uv′)/v<sup>2</sup>|(u′v − uv′)/v<sup>2</sup>",3,"Standard."],
    ["The derivative of a function at a point gives the","area under the curve|y-intercept|slope of the tangent|length of the curve",2,"Geometric meaning."],
    ["lim<sub>x→0</sub> sin 3x/x equals","1|3|1/3|0",1,"3 × (sin 3x/3x)."],
    ["d/dx(√x) equals","1/(2√x)|2√x|1/√x|√x/2",0,"x<sup>1/2</sup>."],
    ["d/dx(1/x) equals","−1/x<sup>2</sup>|1/x<sup>2</sup>|log x|−1/x",0,"x<sup>−1</sup>."],
    ["d/dx(sec x) equals","sec<sup>2</sup>x|−sec x tan x|tan<sup>2</sup>x|sec x tan x",3,"Standard."],
    ["The derivative of f at x from first principles is","lim<sub>h→0</sub> f(x + h)|f(x + h) − f(x)|lim<sub>h→0</sub> [f(x + h) − f(x)]/h|lim<sub>h→∞</sub> [f(x + h) − f(x)]/h",2,"Definition."],
    ["lim<sub>x→0</sub> |x|/x","is 1|does not exist|is −1|is 0",1,"LHL = −1, RHL = 1."]
  ],

  neet:[
    ["lim<sub>x→0</sub> (e<sup>3x</sup> − 1)/x equals","1|3|1/3|e<sup>3</sup>",1,"3 × (e<sup>3x</sup> − 1)/(3x)."],
    ["lim<sub>x→0</sub> x sin(1/x) equals","0|1|does not exist|∞",0,"Sandwich: −|x| ≤ x sin(1/x) ≤ |x|."],
    ["lim<sub>x→1</sub> (x<sup>15</sup> − 1)/(x<sup>10</sup> − 1) equals","1|2/3|15|3/2",3,"15/10."],
    ["If f(x) = x<sup>100</sup> + x<sup>99</sup> + … + x + 1, then f′(1) equals","100|101|5050|5051",2,"Σk from 1 to 100."],
    ["lim<sub>x→π/2</sub> (1 − sin x)/cos x equals","1|−1|0|∞",2,"Multiply by (1 + sin x): cos x/(1 + sin x) → 0."],
    ["d/dx(x sin x cos x) equals","cos 2x|sin x cos x + x cos 2x|x cos 2x|sin 2x + x",1,"(x/2) sin 2x ⇒ ½ sin 2x + x cos 2x."],
    ["lim<sub>x→0</sub> (tan 2x − x)/(3x − sin x) equals","1/2|1|2|1/3",0,"(2 − 1)/(3 − 1)."],
    ["If y = (1 + 1/x)(x − 1/x), dy/dx at x = 1 is","2|0|3|4",3,"y = x + 1 − 1/x − 1/x<sup>2</sup>; y′ = 1 + 1/x<sup>2</sup> + 2/x<sup>3</sup>."],
    ["lim<sub>x→0</sub> (cos ax − cos bx)/x<sup>2</sup> equals","(a<sup>2</sup> − b<sup>2</sup>)/2|a − b|0|(b<sup>2</sup> − a<sup>2</sup>)/2",3,"Use 1 − cos θ ≈ θ<sup>2</sup>/2."],
    ["d/dx[(sin x + cos x)/(sin x − cos x)] equals","2/(sin x − cos x)<sup>2</sup>|0|−2/(sin x − cos x)<sup>2</sup>|−1",2,"Quotient rule; numerator −(s − c)<sup>2</sup> − (s + c)<sup>2</sup> = −2."],
    ["lim<sub>x→0</sub> log(1 + 2x)/x equals","1|2|1/2|0",1,"2 × log(1 + 2x)/(2x)."],
    ["If f(x) = |x − 2|, then at x = 2","f′(2) does not exist|f′(2) = 0|f′(2) = 1|f′(2) = −1",0,"LHD = −1, RHD = 1."]
  ],

  kcet:[
    ["lim<sub>x→1</sub> (x<sup>2</sup> − 1)/(x − 1) equals","1|0|2|∞",2,"x + 1."],
    ["lim<sub>x→0</sub> sin 5x / 5x equals","5|1|1/5|0",1,"Standard."],
    ["d/dx(x<sup>2</sup> + 3x) equals","2x + 3|x + 3|2x|2x + 3x",0,"Power rule."],
    ["d/dx(5 sin x) equals","cos x|−5 cos x|5 sin x|5 cos x",3,"Constant multiple."],
    ["lim<sub>x→3</sub> x<sup>2</sup> equals","3|6|0|9",3,"Substitute."],
    ["d/dx(x<sup>−3</sup>) equals","3x<sup>−4</sup>|−3x<sup>−2</sup>|−3x<sup>−4</sup>|x<sup>−4</sup>",2,"Power rule."],
    ["lim<sub>x→0</sub> (x<sup>2</sup> + x)/x equals","0|1|2|∞",1,"x + 1."],
    ["d/dx(cot x) equals","−cosec<sup>2</sup>x|cosec<sup>2</sup>x|sec<sup>2</sup>x|−cot x cosec x",0,"Standard."],
    ["The slope of the tangent to y = x<sup>2</sup> at x = 3 is","6|9|3|2",0,"2x."],
    ["d/dx(x sin x) equals","cos x|x cos x|sin x − x cos x|sin x + x cos x",3,"Product rule."],
    ["lim<sub>x→0</sub> sin 2x/sin 3x equals","3/2|1|2/3|0",2,"a/b."],
    ["If f(x) = 2x<sup>3</sup>, then f′(1) is","2|6|3|1",1,"6x<sup>2</sup>."]
  ],

  board:[
    [1,"Evaluate lim<sub>x→0</sub> sin ax / bx.",["= (a/b) × (sin ax/ax) → a/b."]],
    [1,"Find the derivative of x<sup>−4</sup>.",["−4x<sup>−5</sup>."]],
    [1,"State the product rule of differentiation.",["(uv)′ = u′v + uv′."]],
    [2,"Evaluate lim<sub>x→1</sub> (x<sup>4</sup> − 1)/(x − 1).",["Standard limit with n = 4, a = 1.","= 4 × 1<sup>3</sup> = 4."]],
    [2,"Evaluate lim<sub>x→0</sub> (1 − cos x)/x<sup>2</sup>.",["1 − cos x = 2 sin<sup>2</sup>(x/2).","= ½ [sin(x/2)/(x/2)]<sup>2</sup> → ½."]],
    [2,"Differentiate (x<sup>2</sup> + 1)/x with respect to x.",["= x + 1/x.","Derivative = 1 − 1/x<sup>2</sup>."]],
    [3,"Find the derivative of cos x from first principles.",["f′(x) = lim<sub>h→0</sub> [cos(x + h) − cos x]/h.","= lim −2 sin(x + h/2) sin(h/2)/h = lim −sin(x + h/2) × [sin(h/2)/(h/2)].","= −sin x × 1 = −sin x."]],
    [3,"Differentiate (i) x<sup>3</sup> cos x (ii) sin x/(1 + cos x).",["(i) Product rule: 3x<sup>2</sup> cos x − x<sup>3</sup> sin x.","(ii) Quotient rule: [cos x(1 + cos x) + sin<sup>2</sup>x]/(1 + cos x)<sup>2</sup> = (cos x + 1)/(1 + cos x)<sup>2</sup>.","= 1/(1 + cos x)."]],
    [5,"Prove that lim<sub>x→0</sub> (sin x)/x = 1, x in radians.",["Draw a unit circle with centre O; let ∠AOC = x (0 < x < π/2), with AB ⊥ OC at B and the tangent at C meeting OA extended at D.","Area △OAC < area of sector OAC < area △OCD.","½ sin x < ½ x < ½ tan x.","Dividing by ½ sin x (> 0): 1 < x/sin x < 1/cos x, i.e. cos x < (sin x)/x < 1. The same holds for −π/2 < x < 0 since both sides are even.","As x → 0, cos x → 1; by the sandwich theorem lim (sin x)/x = 1."]],
    [5,"Prove that d/dx(x<sup>n</sup>) = nx<sup>n−1</sup> for a positive integer n from first principles, and find the derivative of 2x<sup>3</sup> − 5x<sup>2</sup> + 4.",["f′(x) = lim<sub>h→0</sub> [(x + h)<sup>n</sup> − x<sup>n</sup>]/h.","By the binomial theorem (x + h)<sup>n</sup> = x<sup>n</sup> + nx<sup>n−1</sup>h + <sup>n</sup>C<sub>2</sub>x<sup>n−2</sup>h<sup>2</sup> + … + h<sup>n</sup>.","[(x + h)<sup>n</sup> − x<sup>n</sup>]/h = nx<sup>n−1</sup> + h(<sup>n</sup>C<sub>2</sub>x<sup>n−2</sup> + … + h<sup>n−2</sup>).","As h → 0 the bracketed terms vanish: f′(x) = nx<sup>n−1</sup>.","Hence d/dx(2x<sup>3</sup> − 5x<sup>2</sup> + 4) = 6x<sup>2</sup> − 10x."]]
  ]
};
