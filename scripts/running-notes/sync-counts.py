"""Copy page counts from BAIO-Media/running-notes/index.json into the ALL table of running-notes.html
(the page refreshes them from index.json at run time; these are the first-paint / offline defaults)."""
import json, re, os
ROOT = os.path.join(os.path.dirname(__file__), '..', '..')
ix = json.load(open(os.path.join(ROOT, '..', 'BAIO-Media', 'running-notes', 'index.json')))
p = os.path.join(ROOT, 'running-notes.html'); s = open(p).read()
i = s.index('var ALL = {'); j = s.index('};', i); blk = s[i:j]
def fix(cls, part):
    n = [0]
    def r(m):
        n[0] += 1
        return m.group(1) + ',' + str(ix.get('pu%d-ch%d' % (cls, n[0]), 0)) + ']'
    return re.sub(r"(\['[^']+'),\d+\]", r, part)
a = blk.index('2: ['); b = blk.index('1: [')
blk = blk[:a] + fix(2, blk[a:b]) + fix(1, blk[b:])
open(p, 'w').write(s[:i] + blk + s[j:])
print('synced', sum(1 for k in ix if ix[k]), 'chapters')
