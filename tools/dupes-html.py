import re, sys, pathlib, collections
from html.parser import HTMLParser
SKIP = {"nav","header","footer","script","style","noscript","svg","form"}
class Main(HTMLParser):
    def __init__(s): super().__init__(); s.d=0; s.out=[]
    def handle_starttag(s,t,a): s.d += t in SKIP
    def handle_endtag(s,t): s.d -= t in SKIP and s.d>0
    def handle_data(s,x):
        if not s.d: s.out.append(x)
def words(p):
    m=Main(); m.feed(p.read_text(encoding="utf-8"))
    return re.findall(r"[a-z0-9$%']+", " ".join(m.out).lower())
N = int(sys.argv[2]) if len(sys.argv)>2 else 6
pages = {str(p): words(p) for p in pathlib.Path(sys.argv[1]).rglob("*.html")}
where = collections.defaultdict(set)
for f,w in pages.items():
    for i in range(len(w)-N+1): where[" ".join(w[i:i+N])].add(f)
for f,w in sorted(pages.items()):
    runs, i = [], 0
    while i <= len(w)-N:
        if len(where[" ".join(w[i:i+N])])>1:
            j=i
            while j+1<=len(w)-N and len(where[" ".join(w[j+1:j+1+N])])>1: j+=1
            runs.append((" ".join(w[i:j+N]), where[" ".join(w[i:i+N])]-{f})); i=j+N
        else: i+=1
    dup = sum(len(r[0].split()) for r in runs)
    print(f"\n{f}: {dup}/{len(w)} words ({100*dup//max(len(w),1)}%) shared")
    for t,o in sorted(runs,key=lambda r:-len(r[0])): print(f"  [{len(t.split())}w, also in {len(o)}] {t[:120]}")
