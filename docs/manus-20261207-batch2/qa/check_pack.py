"""Usage: python3 qa/check_pack.py [path/to/batch-one/quiz.json]. Local and read-only."""
from pathlib import Path
import re,json,sys,unicodedata,itertools,collections,math,hashlib,csv
from difflib import SequenceMatcher
R=Path(__file__).resolve().parents[1]
def load(p):return json.loads(p.read_text())
def normalized(s):
 s=unicodedata.normalize('NFKC',s).casefold().replace('−','-');return ' '.join(re.findall(r'[a-z0-9]+|[+\-]',s))
def grams(s):
 s=' '+s+' ';return {s[i:i+3] for i in range(len(s)-2)}
def jacc(a,b):return len(a&b)/max(1,len(a|b))
def main():
 q=load(R/'quiz-batch-2.json');p=Path(sys.argv[1]) if len(sys.argv)>1 else None
 o=load(p) if p else load(R/'qa/wave1-stems.json');assert len(q)==len(o)==300
 required={'id','topic','difficulty','question','options','answer_index','explanation','verification_notes','sources'};srcs={'title','url','accessed_date','access_status'};verify={'method','reasoning_check','scope','checked_date','checks_passed','correct_answer_text'}
 if p:assert set(o[0])==required and set(o[0]['sources'][0])==srcs
 source_urls={v['url'] for v in csv.DictReader((R/'sources.csv').open())}
 for i,v in enumerate(q,301):
  assert set(v)==required and set(v['verification_notes'])==verify and v['id']==f'ELQ-{i}'
  a=v['answer_index'];opts=v['options'];assert type(a) is int and 0<=a<4 and len(opts)==len(set(map(str.casefold,opts)))==4;assert v['verification_notes']['correct_answer_text']==opts[a];assert all(f'{chr(65+j)} ({s}):' in v['verification_notes']['reasoning_check'] for j,s in enumerate(opts) if j!=a)
  assert v['sources'] and all(set(src)==srcs and src['url'] in source_urls and re.fullmatch(r'\d{4}-\d{2}-\d{2}',src['accessed_date']) for src in v['sources'])
 assert collections.Counter(v['difficulty'] for v in q)=={'beginner':100,'intermediate':100,'challenge':100};assert not {v['id'] for v in q}&{v['id'] for v in o}
 both=o+q;norm=[normalized(x['question']) for x in both];g=[grams(s) for s in norm];w=[set(s.split()) for s in norm];exact=collections.Counter();flags=[];maxchar={};maxword={};counts=collections.Counter()
 for j in range(300,600):
  for i in range(j):
   part='across' if i<300 else 'within wave 2';counts[part]+=1;exact[part]+=norm[i]==norm[j];ch=jacc(g[i],g[j]);wo=jacc(w[i],w[j]);pair=(both[i]['id'],both[j]['id']);
   if part not in maxchar or ch>maxchar[part][0]:maxchar[part]=(ch,pair)
   if part not in maxword or wo>maxword[part][0]:maxword[part]=(wo,pair)
   if ch>=0.52 or wo>=0.57:flags.append({'scope':part,'ids':pair,'char3_Jaccard':round(ch,4),'word_Jaccard':round(wo,4),'sequence_ratio':round(SequenceMatcher(None,norm[i],norm[j],autojunk=False).ratio(),4)})
 assert sum(exact.values())==0,exact
 assert len(list((R/'articles').glob('*.md')))==20;wordcounts={}
 for pth in (R/'articles').glob('*.md'):
  text=pth.read_text();body=text.split('## Continue with a partner')[0];body=re.sub(r'\[\d+\]','',body);body=re.sub(r'^#+[^\n]*','',body,flags=re.M);n=len(body.split());wordcounts[pth.stem]=n;assert 900<=n<=1400,(pth,n);defs=re.findall(r'^\[(\d+)\]: (\S+) "(.+)"',text,re.M);uses=set(re.findall(r'\[(\d+)\]',text.split('## References')[0]));assert uses=={d[0] for d in defs} and all(d[1] in source_urls and 'Accessed 2026-12-06' in d[2] for d in defs);assert re.search(r'\(https://elementalearn.com/element/[a-z]+/\)',text);assert 'unit-guide.md#u' in text
 c=load(R/'worksheets-source/content.json');assert [u['number'] for u in c['units']]==list(range(21,31));assert all([l['code'] for l in u['levels']]==['F','A','C'] and all(len(l['questions'])==3 and all(z['answer'] for z in l['questions']) for l in u['levels']) for u in c['units']);
 for pth in list((R/'articles').glob('*.md'))+[R/'quiz-batch-2.json',R/'worksheets-source/content.json']:
  t=pth.read_text();assert chr(0x2014) not in t and chr(45)*2 not in t,pth
 out=dict(questions=len(q),comparison_counts=dict(counts),exact_matches=dict(exact),max_char=maxchar,max_word=maxword,flagged_pairs=flags,article_body_words=dict(sorted(wordcounts.items())),worksheet_units=10,worksheet_versions=30,worksheet_tasks=90);(R/'qa/pack-results.json').write_text(json.dumps(out,indent=2)+'\n');print('PASS | 300 quiz records; 20 articles; 30 student sheets.');print('Similarity flags for editorial review:',len(flags),'; article body words:',min(wordcounts.values()),max(wordcounts.values()));
if __name__=='__main__':main()
