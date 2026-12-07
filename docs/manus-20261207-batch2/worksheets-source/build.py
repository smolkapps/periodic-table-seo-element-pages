"""Offline Typst build. Unchanged content.json remains the editable source."""
from pathlib import Path
import subprocess, json, tempfile, sys
from pypdf import PdfReader, PdfWriter
HERE=Path(__file__).resolve().parent
OUT=(Path(sys.argv[1]).resolve() if len(sys.argv)>1 else HERE/'build')
units=json.loads((HERE/'content.json').read_text())['units']; count=len(units)*3
for paper,label in [('a4','A4'),('us-letter','US-Letter')]:
 dest=OUT/label;dest.mkdir(parents=True,exist_ok=True);rr={}
 for mode in ('students','keys'):
  path=dest/(mode+'.pdf');cmd=['typst','compile','--input','paper='+paper,'--input','mode='+mode,str(HERE/'main.typ'),str(path)];run=subprocess.run(cmd,capture_output=True,text=True);assert run.returncode==0 and not run.stderr.strip(),run.stderr;pdf=rr[mode]=PdfReader(path);assert len(pdf.pages)==count,(label,mode,len(pdf.pages));
  for i,p in enumerate(pdf.pages):
   unit=units[i//3];code=unit['levels'][i%3]['code'];pid='U'+str(unit['number'])+'-'+code;t=p.extract_text();assert pid in t and ('ANSWER KEY' in t)==(mode=='keys'),(pid,mode);assert 'SUPPLIED DATA AND RULES' in t
 for j,u in enumerate(units):
  wr=PdfWriter()
  for mode in ('students','keys'):
   for p in rr[mode].pages[3*j:3*j+3]:wr.add_page(p)
  with (dest/f'U{u["number"]}-{label}.pdf').open('wb') as out:wr.write(out)
 print(f'{label}: {count} student pages + {count} key pages; {len(units)} unit packs.')
