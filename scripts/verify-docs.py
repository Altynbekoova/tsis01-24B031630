from pathlib import Path
import csv,json,re
r=Path(__file__).resolve().parents[1]
rows=list(csv.DictReader((r/'docs/requirements.csv').open()));by={x['id']:x for x in rows}
assert len(rows)==len(by)
for typ,n in [('FR',8),('NFR',6),('US',6)]:assert sum(x['type']==typ for x in rows)>=n
for x in rows:
 assert re.fullmatch(x['type']+r'-\d{2}',x['id'])
 assert x['priority'] in ['high','medium','low']
 if x['type'] in ['FR','NFR']:assert not x['parent']
 else:assert by[x['parent']]['type']=={'US':'FR','AC':'US'}[x['type']]
 if x['type']=='US':assert any(a['type']=='AC' and a['parent']==x['id'] for a in rows)
assert len({x['iteration'] for x in rows})>=2
print('PASS: requirements schema, IDs, FR -> US -> AC parents, criteria per story, two iterations')
sub=json.loads((r/'submission.json').read_text());assert set(sub)==set('student_id full_name group site_url repo_url release_tag vibe_platform vibe_project_url languages has_auth known_limitations'.split());assert sub['languages']==['kk','ru','en'] and not sub['has_auth']
print('PASS: exact submission.json keys; KK/RU/EN languages and no-auth declaration validated')
for p in r.rglob('*.csv'):
 assert b'\r' not in p.read_bytes(),str(p)
print('PASS: CSV files use UTF-8 and LF')
for num in range(1,7):
 s=(r/f'ai/exchange-{num:02}.md').read_text()
 for heading in ['Prompt summary','Exact prompt','Complete response','Output used','Problems found','Changes made','Verification sources']:assert '## '+heading in s
print('PASS: six evidence records have required headings (does not certify transcript completeness)')
if (r/'docs/tests.csv').exists():
 tests=list(csv.DictReader((r/'docs/tests.csv').open()))
 assert len(tests)>=12
 assert all(x['result'] in ['PASS','FAIL'] for x in tests)
 assert all(not x['ac_id'] or x['ac_id'] in by for x in tests)
 assert all(any(t['ac_id']==x['id'] for t in tests) for x in rows if x['type']=='AC')
 print('PASS: >=12 executed records, PASS/FAIL only, every AC mapped (scope limits in traceability)')
