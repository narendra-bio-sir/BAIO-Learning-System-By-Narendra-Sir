/* BAIO · I PUC Mathematics · Chapter 13: Statistics — original content for the BAIO app */
window.SUBJECT_APP = {
  id:"pu1-mat-ch13", subject:"Mathematics", cls:'I PUC', ch:13, title:"Statistics",
  premiumKey:"pu1match13_premium_unlock", codeKey:"MAT-CH13-PU1-PREMIUM", icon:"📊",
  eyebrow:"I PUC Mathematics · KCET / JEE aligned",
  tabLabels:{"numericals":{"en":"✍️ Solved Examples","kn":"✍️ ಬಿಡಿಸಿದ ಉದಾಹರಣೆಗಳು","hi":"✍️ हल किए उदाहरण"},"neet":{"en":"JEE Main Practice","kn":"JEE Main ಅಭ್ಯಾಸ","hi":"JEE Main अभ्यास"},"formulas":{"en":"🧮 Key Results","kn":"🧮 ಮುಖ್ಯ ಫಲಿತಾಂಶಗಳು","hi":"🧮 मुख्य परिणाम"}},
  intro:"Measures of dispersion: range and mean deviation about the mean and the median for ungrouped, discrete and continuous frequency distributions, variance and standard deviation, the shortcut (step-deviation) method, and comparing the variability of distributions using the coefficient of variation.",

  notes:[
    {t:"Measures of central tendency (recap)", b:[
      "Mean x̄ = Σx<sub>i</sub>/n (ungrouped) or Σf<sub>i</sub>x<sub>i</sub>/N (frequency distribution), where N = Σf<sub>i</sub>.",
      "Median: the middle value of the arranged data. For a continuous distribution, Median = l + [(N/2 − C)/f] × h.",
      "A central value alone does not show how widely the data are spread; for that we need <b>measures of dispersion</b>."]},
    {t:"Range and mean deviation", b:[
      "<b>Range</b> = maximum value − minimum value. Simple but depends only on the two extreme values.",
      "<b>Mean deviation</b> about a central value a: M.D.(a) = Σ|x<sub>i</sub> − a|/n (ungrouped) or Σf<sub>i</sub>|x<sub>i</sub> − a|/N (grouped).",
      "M.D. is usually found about the mean (x̄) or the median (M).",
      "For continuous classes, x<sub>i</sub> is the class mid-point.",
      "The mean deviation about the median is the least among mean deviations about any point.",
      "Limitations: absolute values make it unsuitable for further algebraic work, and it is less representative for very irregular data."]},
    {t:"Variance and standard deviation", b:[
      "<b>Variance</b> σ<sup>2</sup> = Σ(x<sub>i</sub> − x̄)<sup>2</sup>/n (ungrouped) or Σf<sub>i</sub>(x<sub>i</sub> − x̄)<sup>2</sup>/N.",
      "<b>Standard deviation</b> σ = √variance. It has the same unit as the data.",
      "Alternative form: σ<sup>2</sup> = Σx<sub>i</sub><sup>2</sup>/n − x̄<sup>2</sup>; for a frequency distribution σ = (1/N)√(NΣf<sub>i</sub>x<sub>i</sub><sup>2</sup> − (Σf<sub>i</sub>x<sub>i</sub>)<sup>2</sup>).",
      "Variance of the first n natural numbers = (n<sup>2</sup> − 1)/12.",
      "σ = 0 only when all values are equal."]},
    {t:"Shortcut (step-deviation) method", b:[
      "Choose an assumed mean A and class width h; let y<sub>i</sub> = (x<sub>i</sub> − A)/h.",
      "Then x̄ = A + h × Σf<sub>i</sub>y<sub>i</sub>/N.",
      "σ<sub>x</sub> = h × σ<sub>y</sub>, and σ<sub>x</sub> = (h/N)√(NΣf<sub>i</sub>y<sub>i</sub><sup>2</sup> − (Σf<sub>i</sub>y<sub>i</sub>)<sup>2</sup>).",
      "Effect of change of origin and scale: adding a constant to every value leaves σ unchanged; multiplying every value by k multiplies σ by |k| and variance by k<sup>2</sup>."]},
    {t:"Analysis of frequency distributions", b:[
      "<b>Coefficient of variation</b> C.V. = (σ/x̄) × 100, x̄ ≠ 0.",
      "C.V. compares the variability of series with different units or different means. The series with the greater C.V. is <b>more variable</b> (less consistent); the one with the smaller C.V. is more consistent.",
      "If two series have the same mean, the one with the larger σ is more variable.",
      "Combined/corrected statistics: if a wrong value was used, correct Σx and Σx<sup>2</sup>, then recompute x̄ and σ<sup>2</sup>."]}
  ],

  formulas:[
    ["Range","Max − Min",""],
    ["Mean (grouped)","x̄ = Σf<sub>i</sub>x<sub>i</sub>/N",""],
    ["Median (continuous)","l + [(N/2 − C)/f] × h",""],
    ["M.D. about a (ungrouped)","Σ|x<sub>i</sub> − a|/n",""],
    ["M.D. about a (grouped)","Σf<sub>i</sub>|x<sub>i</sub> − a|/N",""],
    ["Variance (ungrouped)","σ<sup>2</sup> = Σ(x<sub>i</sub> − x̄)<sup>2</sup>/n",""],
    ["Variance (alternative)","σ<sup>2</sup> = Σx<sub>i</sub><sup>2</sup>/n − x̄<sup>2</sup>",""],
    ["Variance (grouped)","σ<sup>2</sup> = Σf<sub>i</sub>(x<sub>i</sub> − x̄)<sup>2</sup>/N",""],
    ["S.D. (grouped)","σ = (1/N)√(NΣf<sub>i</sub>x<sub>i</sub><sup>2</sup> − (Σf<sub>i</sub>x<sub>i</sub>)<sup>2</sup>)",""],
    ["Step deviation","y<sub>i</sub> = (x<sub>i</sub> − A)/h;  x̄ = A + hΣf<sub>i</sub>y<sub>i</sub>/N",""],
    ["S.D. by step deviation","σ<sub>x</sub> = h σ<sub>y</sub>",""],
    ["First n natural numbers","σ<sup>2</sup> = (n<sup>2</sup> − 1)/12",""],
    ["Coefficient of variation","C.V. = (σ/x̄) × 100",""],
    ["Scale change","x → kx ⇒ σ → |k|σ","origin shift leaves σ unchanged"]
  ],

  numericals:[
    {q:"Find the range of 6, 7, 10, 12, 13, 4, 8, 12.",
     s:["Max = 13, Min = 4","Range = 9"], a:"9"},
    {q:"Find the mean deviation about the mean for 6, 7, 10, 12, 13, 4, 8, 12.",
     s:["x̄ = 72/8 = 9","|x<sub>i</sub> − 9|: 3, 2, 1, 3, 4, 5, 1, 3 → sum 22","M.D. = 22/8 = 2.75"], a:"2.75"},
    {q:"Find the mean deviation about the median for 3, 9, 5, 3, 12, 10, 18, 4, 7, 19, 21.",
     s:["Arranged: 3, 3, 4, 5, 7, 9, 10, 12, 18, 19, 21; median = 9","|x<sub>i</sub> − 9|: 6, 6, 5, 4, 2, 0, 1, 3, 9, 10, 12 → sum 58","M.D. = 58/11 ≈ 5.27"], a:"58/11 ≈ 5.27"},
    {q:"Find the variance and standard deviation of 6, 8, 10, 12, 14, 16, 18, 20, 22, 24.",
     s:["x̄ = 150/10 = 15","Σ(x<sub>i</sub> − 15)<sup>2</sup> = 81 + 49 + 25 + 9 + 1 + 1 + 9 + 25 + 49 + 81 = 330","σ<sup>2</sup> = 33; σ = √33 ≈ 5.74"], a:"33; ≈ 5.74"},
    {q:"Find the variance of the first 10 natural numbers.",
     s:["σ<sup>2</sup> = (n<sup>2</sup> − 1)/12 = 99/12"], a:"8.25"},
    {q:"Find the mean and variance of x: 4, 8, 11, 17, 20, 24, 32 with f: 3, 5, 9, 5, 4, 3, 1.",
     s:["N = 30; Σfx = 12 + 40 + 99 + 85 + 80 + 72 + 32 = 420 ⇒ x̄ = 14","Σf(x − 14)<sup>2</sup> = 300 + 180 + 81 + 45 + 144 + 300 + 324 = 1374","σ<sup>2</sup> = 1374/30 = 45.8"], a:"x̄ = 14; σ<sup>2</sup> = 45.8"},
    {q:"The mean and S.D. of 20 observations are 10 and 2. If each observation is multiplied by 3, find the new mean and S.D.",
     s:["Mean × 3 = 30","S.D. × 3 = 6"], a:"30; 6"},
    {q:"The mean and S.D. of 100 observations are 40 and 5.1. Later 50 was found to have been read as 40. Find the correct mean.",
     s:["Σx = 4000; correct Σx = 4000 − 40 + 50 = 4010","Correct mean = 40.1"], a:"40.1"},
    {q:"Two series have means 50 and 48 and S.D.s 10 and 12. Which is more consistent?",
     s:["C.V.<sub>1</sub> = 10/50 × 100 = 20","C.V.<sub>2</sub> = 12/48 × 100 = 25"], a:"Series 1 (lower C.V.)"},
    {q:"Find the coefficient of variation if x̄ = 25 and σ = 4.",
     s:["C.V. = (4/25) × 100"], a:"16"},
    {q:"Using step deviation, find the mean of classes 0–10, 10–20, 20–30, 30–40, 40–50 with f 5, 8, 15, 16, 6.",
     s:["Mid-points 5, 15, 25, 35, 45; A = 25, h = 10: y = −2, −1, 0, 1, 2","Σfy = −10 − 8 + 0 + 16 + 12 = 10; N = 50","x̄ = 25 + 10 × 10/50 = 27"], a:"27"}
  ],

  mcq:[
    ["The range of 3, 8, 1, 12, 6 is","11|12|9|5",0,"12 − 1."],
    ["Standard deviation is the","square of variance|mean of deviations|range divided by 2|positive square root of variance",3,"σ = √σ<sup>2</sup>."],
    ["The mean deviation is least when taken about the","mean|mode|median|largest value",2,"Property of the median."],
    ["If all observations are equal, the standard deviation is","1|0|equal to the mean|undefined",1,"No spread."],
    ["Variance of the first n natural numbers is","(n + 1)/2|(n<sup>2</sup> − 1)/12|n<sup>2</sup>/12|(n<sup>2</sup> + 1)/12",1,"Standard result."],
    ["If each observation is increased by 5, the S.D.","is unchanged|increases by 5|is multiplied by 5|decreases by 5",0,"Change of origin."],
    ["If each observation is multiplied by 2, the variance is","multiplied by 2|unchanged|halved|multiplied by 4",3,"k<sup>2</sup>."],
    ["The coefficient of variation is","(x̄/σ) × 100|σ × x̄|(σ/x̄) × 100|σ<sup>2</sup>/x̄",2,"Definition."],
    ["The series with greater C.V. is","more consistent|more accurate|more variable|symmetrical",2,"Relative spread."],
    ["The unit of standard deviation is","square of the data unit|the same as the data|no unit|percentage",1,"σ has the data’s unit."],
    ["The unit of variance is","the square of the data unit|same as the data|no unit|percentage",0,"σ<sup>2</sup>."],
    ["Mean deviation about the mean of 2, 4, 6 is","2|4|0|4/3",3,"x̄ = 4: (2 + 0 + 2)/3."],
    ["In a continuous distribution, x<sub>i</sub> for each class is taken as the","upper limit|lower limit|frequency|mid-point",3,"Class mark."],
    ["Variance of 2, 4, 6, 8, 10 is","4|6|8|10",2,"x̄ = 6: (16 + 4 + 0 + 4 + 16)/5."],
    ["Which measure depends only on the extreme values?","Variance|Range|Mean deviation|Standard deviation",1,"Max − min."],
    ["σ<sup>2</sup> = Σx<sub>i</sub><sup>2</sup>/n − ___","x̄<sup>2</sup>|x̄|2x̄|n",0,"Alternative form."],
    ["In the step deviation method σ<sub>x</sub> =","h σ<sub>y</sub>|σ<sub>y</sub>/h|σ<sub>y</sub> + h|A + σ<sub>y</sub>",0,"Scale factor h."],
    ["Measures of dispersion tell us about the","central value|frequency|class width|spread of data",3,"Variability."],
    ["If the C.V. is 20 and the mean is 30, the S.D. is","1.5|60|6|0.67",2,"20 × 30/100."],
    ["M.D. about the median for a grouped distribution is","Σf<sub>i</sub>(x<sub>i</sub> − M)/N|Σf<sub>i</sub>∣x<sub>i</sub> − M∣/N|Σ∣x<sub>i</sub> − M∣|Σf<sub>i</sub>(x<sub>i</sub> − M)<sup>2</sup>/N",1,"Definition."]
  ],

  neet:[
    ["The mean of 1, 2, 3, …, n is (n + 1)/2. The S.D. of these numbers is","(n<sup>2</sup> − 1)/12|√((n<sup>2</sup> − 1)/12)|n/12|√(n/12)",1,"Square root of the variance."],
    ["The mean and variance of 5 observations are 4.4 and 8.24. If three are 1, 2, 6, the other two are","9 and 4|8 and 5|7 and 6|10 and 3",0,"x + y = 13, x<sup>2</sup> + y<sup>2</sup> = 97."],
    ["If the variance of x<sub>1</sub>, …, x<sub>n</sub> is σ<sup>2</sup>, then the variance of ax<sub>1</sub> + b, …, ax<sub>n</sub> + b is","aσ<sup>2</sup>|a<sup>2</sup>σ<sup>2</sup> + b|σ<sup>2</sup> + b|a<sup>2</sup>σ<sup>2</sup>",3,"Origin shift does not matter."],
    ["The S.D. of 25 observations is 4. If each is divided by 2, the new S.D. is","4|8|2|1",2,"σ/2."],
    ["The mean deviation from the mean of a, a + d, a + 2d, …, a + 2nd is","n(n + 1)d/2|(n + 1)d/2|n(n + 1)d/(2n + 1)|nd",2,"Symmetric about a + nd."],
    ["The variance of 6, 8, 10, 12, 14 is","4|8|10|2",1,"Deviations ±4, ±2, 0."],
    ["If x̄ = 10 and σ = 2 for a series, the C.V. is","20|5|0.2|2",0,"2/10 × 100."],
    ["The S.D. of the first 50 even natural numbers is approximately","14.43|50|25|28.87",3,"2 × √((2500 − 1)/12)."],
    ["If the mean of 100 observations is 50 and their S.D. is 5, then the sum of squares of all observations is","250000|255000|25250|252500",3,"Σx<sup>2</sup> = N(σ<sup>2</sup> + x̄<sup>2</sup>)."],
    ["For two data sets of 10 values each, variances are 2 and 1 and means 2 and 4. The variance of the combined set is","3/2|11/2|5/2|13/2",2,"Combined mean 3; Σx<sup>2</sup> = 10(6) + 10(17) = 230; 230/20 − 9."],
    ["If σ = 0 for a data set, then","mean = 0|all values are equal|median = 0|range = 1",1,"Zero spread."],
    ["Coefficient of variation of two series are 60% and 70%, S.D.s 21 and 16. Their means are","35 and 22.86|30 and 25|21 and 16|60 and 70",0,"x̄ = σ × 100/C.V."]
  ],

  kcet:[
    ["The range of 10, 20, 15, 5, 25 is","25|15|20|5",2,"25 − 5."],
    ["The mean of 2, 4, 6, 8 is","4|5|6|20",1,"20/4."],
    ["Variance is the ___ of standard deviation.","square|square root|half|double",0,"σ<sup>2</sup>."],
    ["If σ = 3, the variance is","3|√3|6|9",3,"3<sup>2</sup>."],
    ["If the variance is 16, the S.D. is","16|8|256|4",3,"√16."],
    ["M.D. about the mean of 4, 4, 4, 4 is","4|1|0|16",2,"All equal."],
    ["The variance of first 5 natural numbers is","2.5|2|3|5",1,"(25 − 1)/12."],
    ["The more consistent series has the ___ coefficient of variation.","smaller|larger|zero always|negative",0,"Less relative spread."],
    ["If every observation is decreased by 2, the variance","is unchanged|decreases by 2|decreases by 4|is halved",0,"Origin shift."],
    ["The median of 2, 5, 7, 9, 11 is","5|9|6.8|7",3,"Middle value."],
    ["If x̄ = 50 and C.V. = 10, then σ is","10|50|5|500",2,"10 × 50/100."],
    ["The mean deviation about the mean of 1, 3, 5 is","2|4/3|1|3",1,"x̄ = 3: (2 + 0 + 2)/3."]
  ],

  board:[
    [1,"Define range.",["Range = largest observation − smallest observation."]],
    [1,"Write the formula for the coefficient of variation.",["C.V. = (σ/x̄) × 100."]],
    [1,"Find the variance of the data whose standard deviation is 6.",["σ<sup>2</sup> = 36."]],
    [2,"Find the mean deviation about the mean of 4, 7, 8, 9, 10, 12, 13, 17.",["x̄ = 80/8 = 10.","|x<sub>i</sub> − 10|: 6, 3, 2, 1, 0, 2, 3, 7 → sum 24; M.D. = 24/8 = 3."]],
    [2,"Find the variance of 6, 7, 10, 12, 13, 4, 8, 12.",["x̄ = 9; deviations 3, 2, 1, 3, 4, 5, 1, 3 (in absolute value) → squares 9, 4, 1, 9, 16, 25, 1, 9.","Σ = 74; σ<sup>2</sup> = 74/8 = 9.25."]],
    [2,"The mean and S.D. of a set of 10 numbers are 8 and 2. If each number is increased by 3, find the new mean and S.D.",["New mean = 8 + 3 = 11.","S.D. is unchanged by a change of origin: 2."]],
    [3,"Find the mean deviation about the median for x: 3, 6, 9, 12, 13, 15, 21, 22 with f: 3, 4, 5, 2, 4, 5, 4, 3.",["N = 30; cumulative frequencies 3, 7, 12, 14, 18, 23, 27, 30. The 15th and 16th values are 13 ⇒ M = 13.","|x − 13|: 10, 7, 4, 1, 0, 2, 8, 9; f|x − 13|: 30, 28, 20, 2, 0, 10, 32, 27 → Σ = 149.","M.D. = 149/30 ≈ 4.97."]],
    [3,"The mean and variance of 7 observations are 8 and 16. If five of them are 2, 4, 10, 12, 14, find the other two.",["Sum = 56 ⇒ x + y = 56 − 42 = 14.","Σx<sup>2</sup> = 7(16 + 64) = 560; known squares 4 + 16 + 100 + 144 + 196 = 460 ⇒ x<sup>2</sup> + y<sup>2</sup> = 100.","(x + y)<sup>2</sup> = 196 ⇒ 2xy = 96 ⇒ xy = 48 ⇒ x, y = 6 and 8."]],
    [5,"Find the mean, variance and standard deviation by the step deviation method: classes 30–40, 40–50, 50–60, 60–70, 70–80, 80–90, 90–100 with f 3, 7, 12, 15, 8, 3, 2.",["Mid-points 35, 45, 55, 65, 75, 85, 95; A = 65, h = 10 ⇒ y = −3, −2, −1, 0, 1, 2, 3.","fy: −9, −14, −12, 0, 8, 6, 6 → Σfy = −15; fy<sup>2</sup>: 27, 28, 12, 0, 8, 12, 18 → Σfy<sup>2</sup> = 105; N = 50.","x̄ = 65 + 10(−15/50) = 62.","σ<sup>2</sup> = (h<sup>2</sup>/N<sup>2</sup>)[NΣfy<sup>2</sup> − (Σfy)<sup>2</sup>] = (100/2500)(5250 − 225) = 201.","σ = √201 ≈ 14.18."]],
    [5,"The following are the marks of two students A and B in five tests. A: 58, 59, 60, 65, 66; B: 56, 87, 89, 46, 93. Who is more consistent?",["A: x̄ = 308/5 = 61.6; deviations −3.6, −2.6, −1.6, 3.4, 4.4 → squares sum 12.96 + 6.76 + 2.56 + 11.56 + 19.36 = 53.2; σ<sup>2</sup> = 10.64, σ ≈ 3.26.","C.V.(A) = 3.26/61.6 × 100 ≈ 5.3.","B: x̄ = 371/5 = 74.2; deviations −18.2, 12.8, 14.8, −28.2, 18.8 → squares sum 331.24 + 163.84 + 219.04 + 795.24 + 353.44 = 1862.8; σ<sup>2</sup> = 372.56, σ ≈ 19.3.","C.V.(B) = 19.3/74.2 × 100 ≈ 26.0.","A has the smaller C.V., so A is more consistent."]]
  ]
};
