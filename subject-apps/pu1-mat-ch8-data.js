/* BAIO · I PUC Mathematics · Chapter 8: Sequences and Series — original content for the BAIO app */
window.SUBJECT_APP = {
  id:"pu1-mat-ch8", subject:"Mathematics", cls:'I PUC', ch:8, title:"Sequences and Series",
  premiumKey:"pu1match8_premium_unlock", codeKey:"MAT-CH8-PU1-PREMIUM", icon:"📈",
  eyebrow:"I PUC Mathematics · KCET / JEE aligned",
  tabLabels:{"numericals":{"en":"✍️ Solved Examples","kn":"✍️ ಬಿಡಿಸಿದ ಉದಾಹರಣೆಗಳು","hi":"✍️ हल किए उदाहरण"},"neet":{"en":"JEE Main Practice","kn":"JEE Main ಅಭ್ಯಾಸ","hi":"JEE Main अभ्यास"},"formulas":{"en":"🧮 Key Results","kn":"🧮 ಮುಖ್ಯ ಫಲಿತಾಂಶಗಳು","hi":"🧮 मुख्य परिणाम"}},
  intro:"Sequences and series, arithmetic progression (revision), arithmetic mean, geometric progression — general term, sum of n terms and of an infinite GP, geometric mean, the relation AM ≥ GM, and the sums of the first n natural numbers, their squares and cubes.",

  notes:[
    {t:"Sequences and series", b:[
      "A <b>sequence</b> is an ordered list of numbers a<sub>1</sub>, a<sub>2</sub>, a<sub>3</sub>, … ; a<sub>n</sub> is its n-th (general) term. A sequence can be finite or infinite.",
      "A sequence can be described by a formula for a<sub>n</sub> (e.g. a<sub>n</sub> = 2n + 1) or by a recurrence (Fibonacci: a<sub>1</sub> = a<sub>2</sub> = 1, a<sub>n</sub> = a<sub>n−1</sub> + a<sub>n−2</sub>).",
      "A <b>series</b> is the sum of the terms of a sequence: a<sub>1</sub> + a<sub>2</sub> + … , written Σa<sub>k</sub>.",
      "A sequence whose terms follow a definite pattern is called a <b>progression</b>."]},
    {t:"Arithmetic progression", b:[
      "An AP has a constant difference d between consecutive terms: a, a + d, a + 2d, …",
      "General term a<sub>n</sub> = a + (n − 1)d. The n-th term from the end of an AP with last term l is l − (n − 1)d.",
      "Sum of n terms S<sub>n</sub> = (n/2)[2a + (n − 1)d] = (n/2)(a + l).",
      "Three numbers in AP can be taken as a − d, a, a + d.",
      "Adding, subtracting, multiplying or dividing every term by a constant keeps an AP an AP.",
      "<b>Arithmetic mean</b> of a and b: A = (a + b)/2. Inserting n AMs between a and b: d = (b − a)/(n + 1)."]},
    {t:"Geometric progression", b:[
      "A GP has a constant ratio r between consecutive terms: a, ar, ar<sup>2</sup>, …",
      "General term a<sub>n</sub> = ar<sup>n−1</sup>.",
      "Sum of n terms: S<sub>n</sub> = a(r<sup>n</sup> − 1)/(r − 1) if r > 1, or a(1 − r<sup>n</sup>)/(1 − r) if r < 1; S<sub>n</sub> = na if r = 1.",
      "Three numbers in GP can be taken as a/r, a, ar.",
      "<b>Sum of an infinite GP</b> with |r| < 1: S<sub>∞</sub> = a/(1 − r). Example: 1 + ½ + ¼ + … = 2.",
      "A recurring decimal is an infinite GP: 0.333… = 3/10 + 3/100 + … = 1/3."]},
    {t:"Geometric mean and AM–GM", b:[
      "<b>Geometric mean</b> of two positive numbers a and b: G = √(ab).",
      "Inserting n GMs between a and b: r = (b/a)<sup>1/(n+1)</sup>.",
      "For positive a and b: <b>A ≥ G</b>, i.e. (a + b)/2 ≥ √(ab), with equality only when a = b.",
      "Proof: A − G = (√a − √b)<sup>2</sup>/2 ≥ 0.",
      "If A and G are given, a and b are the roots of x<sup>2</sup> − 2Ax + G<sup>2</sup> = 0: a, b = A ± √(A<sup>2</sup> − G<sup>2</sup>)."]},
    {t:"Sums of special series", b:[
      "Σk = 1 + 2 + … + n = n(n + 1)/2.",
      "Σk<sup>2</sup> = 1<sup>2</sup> + 2<sup>2</sup> + … + n<sup>2</sup> = n(n + 1)(2n + 1)/6.",
      "Σk<sup>3</sup> = 1<sup>3</sup> + 2<sup>3</sup> + … + n<sup>3</sup> = [n(n + 1)/2]<sup>2</sup> = (Σk)<sup>2</sup>.",
      "To sum a series whose n-th term is a polynomial in n, write a<sub>n</sub> and use these formulas: S<sub>n</sub> = Σa<sub>k</sub>.",
      "Example: 1 × 2 + 2 × 3 + … to n terms: a<sub>k</sub> = k<sup>2</sup> + k ⇒ S<sub>n</sub> = n(n + 1)(n + 2)/3."]}
  ],

  formulas:[
    ["AP general term","a<sub>n</sub> = a + (n − 1)d",""],
    ["AP sum","S<sub>n</sub> = (n/2)[2a + (n − 1)d] = (n/2)(a + l)",""],
    ["Arithmetic mean","A = (a + b)/2",""],
    ["n AMs between a and b","d = (b − a)/(n + 1)",""],
    ["GP general term","a<sub>n</sub> = ar<sup>n−1</sup>",""],
    ["GP sum","S<sub>n</sub> = a(r<sup>n</sup> − 1)/(r − 1)","r ≠ 1"],
    ["Infinite GP","S<sub>∞</sub> = a/(1 − r)","|r| < 1"],
    ["Geometric mean","G = √(ab)","a, b > 0"],
    ["n GMs between a and b","r = (b/a)<sup>1/(n+1)</sup>",""],
    ["AM–GM inequality","(a + b)/2 ≥ √(ab)","equality iff a = b"],
    ["Numbers from A and G","a, b = A ± √(A<sup>2</sup> − G<sup>2</sup>)",""],
    ["Σk","n(n + 1)/2",""],
    ["Σk<sup>2</sup>","n(n + 1)(2n + 1)/6",""],
    ["Σk<sup>3</sup>","[n(n + 1)/2]<sup>2</sup>",""]
  ],

  numericals:[
    {q:"Find the 20th term of the AP 3, 7, 11, …",
     s:["a = 3, d = 4","a<sub>20</sub> = 3 + 19 × 4 = 79"], a:"79"},
    {q:"Find the sum of the first 25 terms of the AP 2, 5, 8, …",
     s:["S<sub>25</sub> = (25/2)[2 × 2 + 24 × 3]","= (25/2)(76) = 950"], a:"950"},
    {q:"Insert 3 arithmetic means between 3 and 19.",
     s:["d = (19 − 3)/(3 + 1) = 4","AMs: 7, 11, 15"], a:"7, 11, 15"},
    {q:"Find the 8th term of the GP 5, 10, 20, …",
     s:["a = 5, r = 2","a<sub>8</sub> = 5 × 2<sup>7</sup> = 640"], a:"640"},
    {q:"Which term of the GP 2, 2√2, 4, … is 128?",
     s:["a = 2, r = √2","2(√2)<sup>n−1</sup> = 128 ⇒ (√2)<sup>n−1</sup> = 64 = (√2)<sup>12</sup> ⇒ n = 13"], a:"13th term"},
    {q:"Find the sum of the first 7 terms of the GP 1, 3, 9, …",
     s:["S<sub>7</sub> = (3<sup>7</sup> − 1)/(3 − 1)","= 2186/2 = 1093"], a:"1093"},
    {q:"Find the sum to infinity of 6 + 2 + 2/3 + …",
     s:["a = 6, r = 1/3","S<sub>∞</sub> = 6/(1 − 1/3) = 9"], a:"9"},
    {q:"Express 0.272727… as a fraction.",
     s:["= 27/100 + 27/10000 + … , a = 27/100, r = 1/100","S = (27/100)/(99/100) = 27/99 = 3/11"], a:"3/11"},
    {q:"Insert two geometric means between 1 and 27.",
     s:["r = (27/1)<sup>1/3</sup> = 3","GMs: 3, 9"], a:"3, 9"},
    {q:"The AM and GM of two positive numbers are 10 and 8. Find the numbers.",
     s:["a + b = 20, ab = 64","x<sup>2</sup> − 20x + 64 = 0 ⇒ x = 16, 4"], a:"16 and 4"},
    {q:"Find the sum of the squares of the first 10 natural numbers.",
     s:["Σk<sup>2</sup> = 10 × 11 × 21/6","= 385"], a:"385"},
    {q:"Find the sum to n terms of 1 × 2 + 2 × 3 + 3 × 4 + …",
     s:["a<sub>k</sub> = k(k + 1) = k<sup>2</sup> + k","S<sub>n</sub> = n(n + 1)(2n + 1)/6 + n(n + 1)/2 = n(n + 1)(2n + 4)/6"], a:"n(n + 1)(n + 2)/3"}
  ],

  mcq:[
    ["The n-th term of an AP is","a + (n − 1)d|a + nd|ar<sup>n−1</sup>|a(n − 1)d",0,"Standard."],
    ["The common difference of the AP 10, 7, 4, … is","3|7|−7|−3",3,"7 − 10."],
    ["The sum of the first n natural numbers is","n<sup>2</sup>|n(n − 1)/2|n(n + 1)/2|n(n + 1)",2,"Gauss."],
    ["The arithmetic mean of 4 and 16 is","8|10|12|20",1,"(4 + 16)/2."],
    ["The geometric mean of 4 and 16 is","10|8|12|64",1,"√64."],
    ["The n-th term of a GP is","ar<sup>n−1</sup>|ar<sup>n</sup>|a + (n − 1)r|a r/n",0,"Standard."],
    ["The common ratio of the GP 3, −6, 12, … is","2|−3|3|−2",3,"−6/3."],
    ["The sum of an infinite GP with first term a and ratio r (|r| < 1) is","a/(r − 1)|a(1 − r)|a/(1 − r)|ar/(1 − r)",2,"Limit of S<sub>n</sub>."],
    ["1 + 1/2 + 1/4 + 1/8 + … equals","1|∞|2|3/2",2,"a/(1 − r) = 1/(1/2)."],
    ["For positive numbers, the relation between A and G is","A < G|A ≥ G|A = G always|A ≤ G",1,"AM–GM inequality."],
    ["Σk<sup>3</sup> for k = 1 to n equals","[n(n + 1)/2]<sup>2</sup>|n(n + 1)(2n + 1)/6|n<sup>2</sup>(n + 1)/2|n<sup>3</sup>",0,"Square of Σk."],
    ["Σk<sup>2</sup> for k = 1 to n equals","n(n + 1)/2|[n(n + 1)/2]<sup>2</sup>|n<sup>2</sup>(n + 1)|n(n + 1)(2n + 1)/6",3,"Standard."],
    ["The sum of the first 10 odd natural numbers is","55|110|90|100",3,"n<sup>2</sup>."],
    ["Three numbers in AP are best taken as","a, a + d, a + 2d|a/d, a, ad|a − d, a, a + d|a, 2a, 3a",2,"Sum becomes 3a."],
    ["Three numbers in GP are best taken as","a, ar, ar<sup>2</sup> only|a/r, a, ar|a − r, a, a + r|a, a/r, a/r<sup>2</sup> only",1,"Product becomes a<sup>3</sup>."],
    ["0.777… as a fraction is","7/9|7/10|77/100|7/99",0,"a = 0.7, r = 0.1."],
    ["If each term of a GP is multiplied by k, the new sequence is","a GP with the same ratio|an AP|not a progression|a GP with ratio kr",0,"Ratio unchanged."],
    ["The sum of first n terms of a GP with r = 1 is","a|n|0|na",3,"All terms equal a."],
    ["The 10th term of the sequence a<sub>n</sub> = n<sup>2</sup> − 1 is","100|81|99|101",2,"100 − 1."],
    ["The Fibonacci sequence is defined by a<sub>n</sub> =","2a<sub>n−1</sub>|a<sub>n−1</sub> + a<sub>n−2</sub>|a<sub>n−1</sub> × a<sub>n−2</sub>|a<sub>n−1</sub> + 1",1,"With a<sub>1</sub> = a<sub>2</sub> = 1."]
  ],

  neet:[
    ["If the p-th, q-th and r-th terms of a GP are a, b, c, then a<sup>q−r</sup> b<sup>r−p</sup> c<sup>p−q</sup> equals","0|1|abc|pqr",1,"Standard result."],
    ["The sum of the series 1 + 3 + 5 + … + 99 is","2500|2450|5000|2550",0,"50 terms: 50<sup>2</sup>."],
    ["If a, b, c are in GP, then log a, log b, log c are in","GP|HP|none|AP",3,"2 log b = log a + log c."],
    ["The sum 1<sup>3</sup> + 2<sup>3</sup> + … + 10<sup>3</sup> is","385|55|3025|3355",2,"55<sup>2</sup>."],
    ["The minimum value of x + 1/x for x > 0 is","1|0|2|4",2,"AM ≥ GM."],
    ["The sum of infinite GP is 20 and the first term is 5. The common ratio is","1/4|3/4|1/2|2/3",1,"5/(1 − r) = 20."],
    ["The number of terms of the AP 7, 13, 19, … needed to give sum 224 is","8|17|9|12",0,"S<sub>n</sub> = 3n<sup>2</sup> + 4n = 224 ⇒ n = 8."],
    ["The sum to n terms of 0.9 + 0.99 + 0.999 + … is","n + (1/9)(1 − 10<sup>−n</sup>)|n − 1|9n/10|n − (1/9)(1 − 10<sup>−n</sup>)",3,"Write each term as 1 − 10<sup>−k</sup>."],
    ["If the AM of two numbers is twice their GM, the ratio of the numbers is","1 : 2|3 : 1|4 : 1|(2 + √3) : (2 − √3)",3,"a/b from A = 2G."],
    ["The sum Σ<sub>k=1</sub><sup>n</sup> (2k − 1) equals","n(n + 1)|2n<sup>2</sup>|n<sup>2</sup>|n<sup>2</sup> − 1",2,"Sum of odd numbers."],
    ["If the 3rd and 6th terms of a GP are 4 and 32, its first term is","2|1|1/2|4",1,"r<sup>3</sup> = 8, a = 4/r<sup>2</sup>."],
    ["The value of 2<sup>1/2</sup> × 4<sup>1/4</sup> × 8<sup>1/8</sup> × … to ∞ is","4|2|8|∞",0,"Exponent Σn/2<sup>n</sup> = 2."]
  ],

  kcet:[
    ["The 15th term of the AP 2, 5, 8, … is","47|45|44|41",2,"2 + 14 × 3."],
    ["The sum of the first 20 natural numbers is","200|210|420|190",1,"20 × 21/2."],
    ["The next term of the GP 2, 6, 18, … is","54|36|72|24",0,"×3."],
    ["The sum to infinity of 1 − 1/2 + 1/4 − 1/8 + … is","2|1/2|3/2|2/3",3,"a/(1 − r) with r = −1/2."],
    ["If 4, x, 16 are in GP, x is","10|12|6|8",3,"√64."],
    ["If 3, y, 11 are in AP, y is","8|6|7|14",2,"(3 + 11)/2."],
    ["The sum of first 5 terms of 1, 2, 4, … is","32|31|15|63",1,"2<sup>5</sup> − 1."],
    ["The sum of the cubes of the first 3 natural numbers is","36|14|9|27",0,"1 + 8 + 27."],
    ["In an AP, if a = 5 and d = 0, the sequence is","constant|increasing|decreasing|a GP with r = 0",0,"All terms 5."],
    ["The common ratio of 1, 1/3, 1/9, … is","3|−1/3|1/9|1/3",3,"Divide."],
    ["If A and G are the AM and GM of two equal positive numbers, then","A > G|A < G|A = G|A = 2G",2,"Equality case."],
    ["The sum of the squares of the first 5 natural numbers is","15|55|225|50",1,"5 × 6 × 11/6."]
  ],

  board:[
    [1,"Find the 10th term of the GP 5, 25, 125, …",["a<sub>10</sub> = 5 × 5<sup>9</sup> = 5<sup>10</sup>."]],
    [1,"Write the formula for the sum of an infinite GP.",["S<sub>∞</sub> = a/(1 − r), |r| < 1."]],
    [1,"Find the geometric mean of 2 and 8.",["G = √(2 × 8) = 4."]],
    [2,"Find the sum of the first 10 terms of the GP 1, 2, 4, …",["S<sub>10</sub> = (2<sup>10</sup> − 1)/(2 − 1).","= 1023."]],
    [2,"Insert 6 numbers between 3 and 24 so that the sequence is an AP.",["8 terms in all: 24 = 3 + 7d ⇒ d = 3.","Numbers: 6, 9, 12, 15, 18, 21."]],
    [2,"The sum of an infinite GP is 3 and its first term is 2. Find the common ratio.",["2/(1 − r) = 3 ⇒ 1 − r = 2/3.","r = 1/3."]],
    [3,"If AM and GM of two positive numbers a and b are 10 and 8, find the numbers.",["a + b = 20 and ab = 64.","They are roots of x<sup>2</sup> − 20x + 64 = 0 ⇒ (x − 16)(x − 4) = 0.","a = 16, b = 4."]],
    [3,"Find the sum to n terms of the series 5 + 55 + 555 + …",["S<sub>n</sub> = (5/9)[9 + 99 + 999 + …] = (5/9)[(10 − 1) + (100 − 1) + …].","= (5/9)[(10 + 100 + … + 10<sup>n</sup>) − n] = (5/9)[10(10<sup>n</sup> − 1)/9 − n].","S<sub>n</sub> = (50/81)(10<sup>n</sup> − 1) − 5n/9."]],
    [5,"Prove that AM ≥ GM for two positive numbers. If A and G are the AM and GM of two positive numbers, show that the numbers are A ± √((A + G)(A − G)).",["Let a, b > 0: A = (a + b)/2, G = √(ab).","A − G = (a + b − 2√(ab))/2 = (√a − √b)<sup>2</sup>/2 ≥ 0 ⇒ A ≥ G, with equality iff a = b.","a + b = 2A and ab = G<sup>2</sup>, so a and b are roots of x<sup>2</sup> − 2Ax + G<sup>2</sup> = 0.","x = [2A ± √(4A<sup>2</sup> − 4G<sup>2</sup>)]/2 = A ± √(A<sup>2</sup> − G<sup>2</sup>).","= A ± √((A + G)(A − G))."]],
    [5,"Find the sum to n terms of the series whose n-th term is n(n + 1)(n + 4).",["a<sub>k</sub> = k(k + 1)(k + 4) = k<sup>3</sup> + 5k<sup>2</sup> + 4k.","S<sub>n</sub> = Σk<sup>3</sup> + 5Σk<sup>2</sup> + 4Σk.","= n<sup>2</sup>(n + 1)<sup>2</sup>/4 + 5n(n + 1)(2n + 1)/6 + 2n(n + 1).","= [n(n + 1)/12][3n(n + 1) + 10(2n + 1) + 24].","S<sub>n</sub> = n(n + 1)(3n<sup>2</sup> + 23n + 34)/12."]]
  ]
};
