# II PUC Maths Ch 12 Linear Programming: Special Edition notes, keyed by NCERT page number.
JOIN = {405: 404}
SEC = {403: 'Exercise 12.1', 404: 'Exercise 12.1 · Summary'}
NOTES = {
 394: [{'h': 'Optimisation problems', 'c': 't', 'b': ['Maximise profit or minimise cost / resources', 'Linear programming: a special, important class of optimisation problems']},
       {'h': 'Furniture dealer problem', 'c': 'p', 'b': ['₹50,000 to invest, space for at most 60 pieces', 'Table ₹2500 (profit ₹250); chair ₹500 (profit ₹75)']}],
 395: [{'h': 'Trying strategies', 'c': 't', 'tb': [['Only tables (20)', 'profit ₹5000'], ['Only chairs (60, space limit)', 'profit ₹4500'], ['10 tables + 50 chairs', 'profit ₹6250']]},
       {'h': 'Formulation', 'c': 'p', 'b': ['x tables, y chairs; x ≥ 0, y ≥ 0 (non-negative)', 'Investment: 2500x + 500y ≤ 50000 → 5x + y ≤ 100', 'Storage: x + y ≤ 60']}],
 396: [{'h': 'LPP', 'c': 't', 'fx': [['Model', 'Max Z = 250x + 75y; 5x + y ≤ 100, x + y ≤ 60, x, y ≥ 0']], 'b': ['LPP: optimal value of a linear function subject to linear constraints and non-negative variables', 'Linear: all relations linear; programming: planning a course of action']},
       {'h': 'Terms', 'c': 'p', 'tb': [['Objective function', 'Z = ax + by to be maximised/minimised'], ['Decision variables', 'x, y (non-negative)'], ['Constraints', 'linear inequalities on x, y']]}],
 397: [{'h': 'Graphical method', 'c': 't', 'b': ['Graph each constraint as a half-plane', 'Feasible region: common region of all constraints (including x, y ≥ 0)', 'Points inside: feasible solutions; outside: infeasible']}],
 398: [{'h': 'Fundamental theorems', 'c': 't', 'b': ['Theorem 1: optimal value (if any) occurs at a corner point of the feasible region', 'Theorem 2: bounded region ⇒ both max and min exist, at corner points', 'Unbounded region: max/min may not exist'], 'tb': [['Optimal solution', 'feasible point giving max/min Z']]}],
 399: [{'h': 'Corner point method', 'c': 't', 'ck': ['Draw the feasible region and find corner points', 'Evaluate Z at each corner: largest M, smallest m', 'Bounded: M = max, m = min', 'Unbounded: M is max only if ax + by > M has no common point with the region (similarly m with ax + by < m)']},
       {'h': 'Dealer result', 'c': 'p', 'b': ['Max profit ₹6250 at (10, 50): 10 tables, 50 chairs']}],
 400: [{'h': 'Example 1', 'c': 't', 'tb': [['(0, 0)', '0'], ['(30, 0)', '120 (maximum)'], ['(20, 30)', '110'], ['(0, 50)', '50']], 'b': ['Max Z = 4x + y; x + y ≤ 50, 3x + y ≤ 90']}],
 401: [{'h': 'Examples 2–3', 'c': 't', 'b': ['Min Z = 200x + 500y: corners (0, 5), (4, 3), (0, 6) → min 2300 at (4, 3)', 'Z = 3x + 9y: min 60 at (5, 5); max 180 at both (15, 15) and (0, 20)'], 'tip': 'Two corners with the same optimum ⇒ every point on the segment joining them is optimal'}],
 402: [{'h': 'Example 4: unbounded region', 'c': 't', 'tb': [['(0, 5)', '100'], ['(0, 3)', '60'], ['(1, 0)', '−50'], ['(6, 0)', '−300 (smallest)']], 'b': ['Z = −50x + 20y']}],
 403: [{'h': 'Example 4 result', 'c': 't', 'b': ['Half-plane −5x + 2y < −30 meets the region → no minimum']},
       {'h': 'Example 5: infeasible', 'c': 'o', 'b': ['x + y ≥ 8 and 3x + 5y ≤ 15 have no common point', 'No feasible region ⇒ no feasible solution']},
       {'h': 'General features', 'c': 'p', 'ck': ['Feasible region is always convex', 'Optimum occurs at a corner point']}],
 404: [{'h': 'Exercise 12.1 answers', 'c': 'o', 'tb': [['Q1', 'max 16 at (0, 4)'], ['Q2', 'min −12 at (4, 0)'], ['Q3', 'max 235/19 at (20/19, 45/19)'], ['Q4', 'min 7 at (3/2, 1/2)'], ['Q5', 'max 18 at (4, 3)'], ['Q6', 'min 6 on segment (6, 0)–(0, 3)'], ['Q7', 'min 300 at (60, 0); max 600 on segment (120, 0)–(60, 30)'], ['Q8', 'min 100 on segment (0, 50)–(20, 40); max 400 at (0, 200)'], ['Q9', 'no maximum (unbounded)'], ['Q10', 'no feasible region']]},
       {'h': 'Summary', 'c': 't', 'ck': ['Objective function, constraints, non-negative decision variables', 'Feasible region; corner point method', 'Bounded: max and min exist; unbounded: check half-planes']},
       {'h': 'Historical note', 'c': 'b', 'b': ['LPP grew during World War II planning', 'First LPP (1941), the transportation problem: Kantorovich and Hitchcock', 'Stigler (1945): diet problem; Dantzig (1947): simplex method', 'Nobel prize in economics 1975: Kantorovich and Koopmans']}],
}
