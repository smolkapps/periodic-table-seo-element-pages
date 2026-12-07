"""Run from any directory with Python 3. No network access or third-party packages."""
from pathlib import Path
import ast, operator as op, math, json, hashlib, re, sys
from fractions import Fraction
from collections import Counter
ROOT=Path(__file__).resolve().parents[1]; HERE=ROOT/'qa'
def load(p):return json.loads(p.read_text())
def digest(t):return hashlib.sha256(t.encode()).hexdigest()
def atoms(formula):
 tokens=re.findall(r'[A-Z][a-z]?|\d+|[()]',formula);assert ''.join(tokens)==formula
 stack=[Counter()];i=0
 while i<len(tokens):
  t=tokens[i];i+=1
  if t=='(':stack.append(Counter());continue
  if t==')':v=stack.pop()
  else:assert t[0].isupper();v=Counter({t:1})
  k=1
  if i<len(tokens) and tokens[i].isdigit():k=int(tokens[i]);i+=1
  stack[-1].update({x:n*k for x,n in v.items()})
 assert len(stack)==1;return stack[0]
def form(s,el):return atoms(s)[el]
def types(s):return len(atoms(s))
def total(s):return sum(atoms(s).values())
def bal(left,right):
 def inventory(terms):
  v=Counter()
  for count,f in terms:
   for e,m in atoms(f).items():v[e]+=m*count
  return v
 return int(inventory(left)==inventory(right))
ops={ast.Add:op.add,ast.Sub:op.sub,ast.Mult:op.mul,ast.Div:op.truediv,ast.FloorDiv:op.floordiv,ast.Mod:op.mod,ast.Pow:op.pow,ast.USub:op.neg,ast.UAdd:op.pos};func={'min':min,'max':max,'round':round,'lcm':math.lcm,'gcd':math.gcd,'form':form,'types':types,'total':total,'balance':bal,'abs':abs,'int':int,'len':len}
def ev(t):
 if isinstance(t,ast.Expression):return ev(t.body)
 if isinstance(t,ast.Constant) and isinstance(t.value,(float,int,str)):return t.value
 if isinstance(t,(ast.Tuple,ast.List)):return [ev(k) for k in t.elts]
 if isinstance(t,ast.BinOp) and type(t.op) in ops:return ops[type(t.op)](ev(t.left),ev(t.right))
 if isinstance(t,ast.UnaryOp) and type(t.op) in ops:return ops[type(t.op)](ev(t.operand))
 if isinstance(t,ast.Call) and isinstance(t.func,ast.Name) and t.func.id in func and not t.keywords:return func[t.func.id](*map(ev,t.args))
 raise ValueError('Unsupported expression: '+ast.dump(t))
def evaluate(s):return ev(ast.parse(s,mode='eval'))
def main():
 cases=load(HERE/'numeric-cases.json');maps=load(HERE/'numeric-bindings.json');sheets=load(ROOT/'worksheets-source/content.json');quiz=load(ROOT/'quiz-batch-2.json');targets={};kinds=Counter();log=['ElementaLearn batch 2 | offline numeric check','Evaluated expressions are compared with delivered text. Each binding also guards the complete prompt/context plus answer against unnoticed edits.','Units are printed in the corresponding item. Model inputs are stipulated, not experimental measurements.',''];
 for u in sheets['units']:
  for l in u['levels']:
   for j,q in enumerate(l['questions']):targets[f'U{u["number"]}-{l["code"]}.{j+1}']=(l['data']+'\n'+q['prompt'],q['answer'])
 for p in (ROOT/'articles').glob('*.md'):targets['A'+p.name[:2]]=('',p.read_text())
 for q in quiz:targets[q['id']]=(q['question'],q['options'][q['answer_index']]);
 for id,sha in maps.items():
  assert digest('\n'.join(targets[id]))==sha, 'Bound item changed; review and update evidence: '+id
 for c in cases:
  loc=c['location'];text=targets[loc][1];value=evaluate(c['expression']);exp=c['printed'];goal=float(Fraction(exp));assert math.isclose(value,goal,rel_tol=2e-12,abs_tol=0.0),(loc,value,exp)
  if 'token' in c:assert c['token']==text,(loc,c['token'],text)
  else:assert exp in text,(loc,exp,'not in delivered text')
  key='quiz' if loc.startswith('ELQ') else ('worksheet' if loc.startswith('U') else 'article');kinds[key]+=1;log.append(f'PASS {loc:10} | {c["expression"]} = {exp}'+(f' | keyed: {text}' if 'token' in c else ''))
 log+=['',f'PASS: {len(cases)} recalculations. '+', '.join(f'{k}: {v}' for k,v in sorted(kinds.items()))+'.',f'Content bindings: {len(maps)}. Qualitative explanations and empirical reference facts are source-checked, not arithmetic outputs.','No ground-state configurations or tabulated radius/ionization-energy rankings are claimed as calculated answers in batch 2. Counts, masses, ratios, state changes and model comparisons are tested wherever assigned.'];out='\n'.join(log)+'\n';(ROOT/'numeric-check.txt').write_text(out);print(log[-3]);print(log[-2]);
if __name__=='__main__':main()
