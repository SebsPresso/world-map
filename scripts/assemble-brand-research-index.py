"""Preserve declared actual-reading scopes in a durable research source index.

Plan JSON: {date, round, topics: [{topic, evidence, report, round_role}]}.
This validates paths and page bounds, not whether somebody actually viewed them.
"""
from pathlib import Path
import argparse
import json
import re
from datetime import date

parser = argparse.ArgumentParser()
parser.add_argument('--plan', required=True)
parser.add_argument('--output', required=True)
args = parser.parse_args()
plan = json.loads(Path(args.plan).read_text(encoding='utf-8-sig'))
result = {'schema_version': 1, 'date': plan.get('date', date.today().isoformat()), 'round': plan['round'], 'completion_status': 'stage_results_library_in_progress', 'method': 'Preserves explicit agent/root actual visual scope declarations. Preparation, source extraction, and validation are not visual reading. Contact-sheet and enlarged scopes remain distinct. Publication of these records does not prove full-document reading or independent outcomes.', 'reports': [], 'local_sources': [], 'web_sources': [], 'topic_evidence': {}}

def page_numbers(value):
    if isinstance(value, int) and not isinstance(value, bool):
        yield value
    elif isinstance(value, list):
        for entry in value:
            yield from page_numbers(entry)
    elif isinstance(value, dict):
        for key, entry in value.items():
            # Inspection metadata may share the scope object with page lists.
            # Pixel dimensions and rendering resolution are not page indexes.
            if key.endswith(('_px', '_dpi')):
                continue
            yield from page_numbers(entry)

seen = set()
for topic in plan['topics']:
    report = Path(topic['report'])
    assert report.is_file(), f'Missing report: {report}'
    evidence = json.loads(Path(topic['evidence']).read_text(encoding='utf-8-sig'))
    report_path = report.as_posix()
    result['reports'].append(report_path)
    for source in evidence.get('local_sources', []):
        path = Path(source['absolute_path']).resolve()
        assert path.is_file(), path
        assert str(path) not in seen, f'Same original source in two topics: {path}'
        seen.add(str(path))
        total = source['total_pages']
        actual = list(page_numbers(source.get('visually_checked_pages', [])))
        assert actual and all(1 <= n <= total for n in actual), path
        source['absolute_path'] = str(path)
        source['report'] = report_path
        source['round_role'] = topic.get('round_role', 'new_source_sample')
        result['local_sources'].append(source)
    result['web_sources'].extend(evidence.get('web_sources', []))
    result['topic_evidence'][topic['topic']] = {k: v for k, v in evidence.items() if k not in {'local_sources', 'web_sources'}}
    for url in re.findall(r'\]\((https?://[^)]+)\)', report.read_text(encoding='utf-8')):
        if not any((v == url if isinstance(v, str) else v.get('url') == url) for v in result['web_sources']):
            result['web_sources'].append({'url':url, 'report':report_path, 'scope':'Citation text only unless separate pixel/continuous-media inspection is explicitly registered', 'pixels_checked':False})

for entry in plan.get('audits', []):
    assert Path(entry['report']).is_file(), entry
    evidence = json.loads(Path(entry['evidence']).read_text(encoding='utf-8-sig'))
    result.setdefault('independent_audits', []).append({'report':entry['report'], 'evidence':evidence})
urls = set(v if isinstance(v,str) else v.get('url') for v in result['web_sources']) - {None}
result['totals'] = {'local_source_files':len(result['local_sources']), 'new_source_files':sum(v['round_role']=='new_source_sample' for v in result['local_sources']), 'recovered_and_rechecked_files':sum(v['round_role']=='recovered_and_root_rechecked' for v in result['local_sources']), 'unique_cited_web_urls':len(urls)}
out = Path(args.output)
out.parent.mkdir(parents=True,exist_ok=True)
out.write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print(json.dumps(result['totals'],ensure_ascii=False))
