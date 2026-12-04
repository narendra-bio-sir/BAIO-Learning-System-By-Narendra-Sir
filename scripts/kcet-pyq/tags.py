"""Final chapter tag per question = hand fix (fixes.txt) over the keyword guess (chapters.py)."""
import json, re, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from chapters import classify
HERE = os.path.dirname(os.path.abspath(__file__))
PFX = {'phy': '-phy-ch', 'che': '-che-ch', 'mat': '-mat-ch', 'bio': '-ch'}


def load_fixes():
    fx = {}
    for line in open(os.path.join(HERE, 'fixes.txt')):
        line = line.strip()
        if not line or line.startswith('#'): continue
        p, rest = line.split(':', 1)
        for tok in rest.split():
            n, v = tok.split('=')
            fx[(p.strip(), int(n))] = v
    return fx


def expand(subj, v):
    if v == 'D': return 'DROP'
    if v == '?': return '?'
    if v == 'P': return 'neet-che-pr'
    c, n = v.split('.')
    return 'pu' + c + PFX[subj] + n


def tag(paper, q, fx):
    subj = paper[:3].lower()
    if (paper, q['n']) in fx: return expand(subj, fx[(paper, q['n'])])
    b, s, _ = classify(subj, q['q'] + ' ' + q['sol'])
    b2, s2, _ = classify(subj, q['q'])
    return b2 if s2 > 0 else b
