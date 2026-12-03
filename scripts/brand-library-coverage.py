"""Inventory source files and register evidence, without treating extraction as reading.

Run from the repository root. Raw documents and processing caches remain outside
the published research assets. Exact duplicate groups use complete SHA-256 hashes.
"""
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor, as_completed
from collections import defaultdict, Counter
import argparse
import hashlib
import json
import re
import shutil
import subprocess
import zipfile
from datetime import date

parser = argparse.ArgumentParser()
parser.add_argument('--library', required=True)
parser.add_argument('--output', default='meta/brand-vi-research/library-coverage.assets/coverage.json')
parser.add_argument('--cache', default='.tmp/commercial-art-library/metadata.json')
parser.add_argument('--date', default=date.today().isoformat())
args = parser.parse_args()
library = Path(args.library).resolve()
repo = Path.cwd()
out = repo / args.output
cache_path = repo / args.cache
assert library.is_dir(), f'Missing library: {library}'
paths = sorted(p for p in library.rglob('*') if p.is_file() and p.suffix.lower() in {'.pdf', '.ppt', '.pptx'})
assert paths, 'No supported sources found'
old = json.loads(out.read_text(encoding='utf-8')) if out.exists() else {}
prior = {v['absolute_path']: v for v in old.get('records', [])}
cache = json.loads(cache_path.read_text(encoding='utf-8')) if cache_path.exists() else {}
pdfinfo = shutil.which('pdfinfo')
assert pdfinfo, 'pdfinfo is required for source metadata inspection'

def rank(p):
    n = re.search(r'【必看(\d+)】', p.name)
    return (0, int(n.group(1)), p.name) if n else (1, 0, p.name)

def inspect(p):
    key = str(p)
    stat = p.stat()
    stamp = [stat.st_size, stat.st_mtime_ns]
    if key in cache and cache[key].get('file_stamp') == stamp and cache[key].get('metadata_query_version') == 2:
        return key, cache[key]
    item = {'file_stamp': stamp, 'extension': p.suffix.lower(), 'byte_size': stat.st_size, 'metadata_query_version': 2}
    try:
        if p.suffix.lower() == '.pdf':
            r = subprocess.run([pdfinfo, '-isodates', str(p)], capture_output=True, timeout=25)
            if r.returncode:
                raise RuntimeError(r.stderr.decode('utf-8', errors='replace')[:250])
            fields = {}
            for line in r.stdout.decode('utf-8', errors='replace').splitlines():
                k, sep, value = line.partition(':')
                if sep:
                    fields[k.strip()] = value.strip()
            item['total_pages_or_slides'] = int(fields.get('Pages', '0'))
            item['file_metadata'] = {k: fields[k] for k in ['Title', 'Author', 'Creator', 'Producer', 'CreationDate', 'ModDate', 'Encrypted', 'Page size'] if k in fields}
            item['metadata_status'] = 'inspected_not_read'
        elif p.suffix.lower() == '.pptx':
            with zipfile.ZipFile(p) as z:
                item['total_pages_or_slides'] = len([n for n in z.namelist() if re.fullmatch(r'ppt/slides/slide\d+\.xml', n)])
                item['metadata_status'] = 'package_structure_inspected_not_read'
        else:
            item['metadata_status'] = 'legacy_presentation_needs_supported_reader'
    except Exception as e:
        item['metadata_status'] = 'metadata_access_error'
        item['metadata_error'] = str(e)[:300]
    return key, item

with ThreadPoolExecutor(max_workers=4) as pool:
    futures = [pool.submit(inspect, p) for p in paths]
    for i, f in enumerate(as_completed(futures), 1):
        k, v = f.result()
        cache[k] = v
        if i % 100 == 0:
            print(f'Metadata {i}/{len(paths)}', flush=True)
cache_path.parent.mkdir(parents=True, exist_ok=True)
cache_path.write_text(json.dumps(cache, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')

by_size = defaultdict(list)
for p in paths:
    by_size[p.stat().st_size].append(p)
hash_candidates = [p for group in by_size.values() if len(group) > 1 for p in group]
def hash_file(p):
    item = cache[str(p)]
    if 'sha256' not in item:
        h = hashlib.sha256()
        with p.open('rb') as stream:
            for chunk in iter(lambda: stream.read(2**20), b''):
                h.update(chunk)
        item['sha256'] = h.hexdigest()
    return str(p), item['sha256']
hashes = {}
with ThreadPoolExecutor(max_workers=3) as pool:
    for i, (key, digest) in enumerate(pool.map(hash_file, hash_candidates), 1):
        hashes[key] = digest
        if i % 100 == 0:
            print(f'Full-file duplicate hashes {i}/{len(hash_candidates)}', flush=True)
cache_path.write_text(json.dumps(cache, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
by_hash = defaultdict(list)
for p in paths:
    if str(p) in hashes:
        by_hash[hashes[str(p)]].append(p)
canonical = {}
duplicates = []
for digest, group in by_hash.items():
    if len(group) < 2:
        continue
    chosen = min(group, key=rank)
    for p in group:
        canonical[str(p)] = str(chosen)
    duplicates.append({'sha256': digest, 'canonical_path': str(chosen), 'member_paths': [str(p) for p in sorted(group, key=rank)]})

checks = defaultdict(list)
references = defaultdict(set)
for rel in ['broad-scan.assets/source-manifest.json', 'deep-investigation.assets/source-manifest.json', 'round2-investigation.assets/source-manifest.json']:
    file = repo / 'meta/brand-vi-research' / rel
    if not file.exists():
        continue
    data = json.loads(file.read_text(encoding='utf-8'))
    for v in data.get('records', []) + data.get('local_page_check_records', []):
        key = v.get('absolute_path')
        if not key:
            continue
        references[key].add(str(file.relative_to(repo)).replace('\\', '/'))
        pages = v.get('root_agent_visual_checks', []) or v.get('root_agent_single_page_visual_checks', []) or v.get('second_round_agent_reported_visual_checks', [])
        if pages:
            checks[key].append({'original_source_absolute_path': key, 'report_or_index': str(file.relative_to(repo)).replace('\\', '/'), 'pages_or_slides': pages, 'method': 'explicit visual checks registered by the source index'})

scope_files = sorted((repo / '.tmp').glob('commercial-art-round*/**/evidence.json'))
scope_files.extend(sorted((repo / 'meta/brand-vi-research').glob('round*-investigation.assets/source-manifest.json')))
registered = repo / 'meta/brand-vi-research/library-coverage.assets/registered-visual-scopes.json'
if registered.exists():
    scope_files.append(registered)
for file in scope_files:
    data = json.loads(file.read_text(encoding='utf-8-sig'))
    for v in data.get('local_sources', []):
        key = str(Path(v['absolute_path']).resolve())
        if '.tmp' not in file.relative_to(repo).parts:
            references[key].add(str(file.relative_to(repo)).replace('\\', '/'))
        pages = v.get('visually_checked_pages', [])
        if pages:
            check = {'original_source_absolute_path': key, 'report_or_index': v.get('report', data.get('report', str(file.relative_to(repo)).replace('\\', '/'))), 'pages_or_slides': pages, 'method': v.get('inspection_method', 'agent-declared actual visual inspection'), 'findings': v.get('findings', []), 'source_identity': v.get('source_identity', '')}
            for field in ['content_screening', 'unresolved', 'root_followup_visual_checks', 'root_followup_findings']:
                if field in v:
                    check[field] = v[field]
            checks[key].append(check)

# Temporary evidence and its durable publication can register the same check.
for key, values in checks.items():
    unique = {json.dumps(v, ensure_ascii=False, sort_keys=True): v for v in values}
    checks[key] = list(unique.values())

records = []
for p in paths:
    key = str(p)
    item = cache[key]
    can = canonical.get(key, key)
    own = checks.get(key, [])
    inherited = [q for member in canonical if canonical[member] == can for q in checks.get(member, [])] if can in canonical else own
    prev = prior.get(key, {})
    # Explicit human/agent decisions survive refresh; names alone never exclude.
    decision = prev.get('content_decision')
    if decision:
        status = decision['status']
    elif own or (key == can and inherited):
        status = 'representative_visual_sample_registered'
    elif key != can and inherited:
        status = 'exact_duplicate_of_visually_sampled_source'
    elif references.get(key):
        status = 'existing_report_needs_visual_scope_registration'
    elif key != can:
        status = 'exact_duplicate_waiting_for_canonical_review'
    else:
        status = 'awaiting_content_and_visual_review'
    record = {'file': p.name, 'relative_library_path': str(p.relative_to(library)).replace('\\', '/'), 'absolute_path': key, 'byte_size': item['byte_size'], 'extension': item['extension'], 'total_pages_or_slides': item.get('total_pages_or_slides'), 'metadata_status': item['metadata_status'], 'file_metadata': item.get('file_metadata', {}), 'exact_duplicate_canonical_path': can, 'full_file_sha256': item.get('sha256'), 'review_status': status, 'visual_checks': own, 'equivalent_exact_duplicate_visual_checks': inherited if inherited != own else [], 'existing_source_indexes': sorted(references.get(key, []))}
    if 'metadata_error' in item:
        record['metadata_error'] = item['metadata_error']
    if decision:
        record['content_decision'] = decision
    records.append(record)

summary = {'source_files': len(records), 'by_extension': dict(Counter(v['extension'] for v in records)), 'exact_duplicate_groups': len(duplicates), 'exact_duplicate_alias_files': sum(len(v['member_paths']) - 1 for v in duplicates), 'independent_byte_distinct_files': len(records) - sum(len(v['member_paths']) - 1 for v in duplicates), 'by_review_status': dict(Counter(v['review_status'] for v in records)), 'known_total_pdf_pages': sum(v['total_pages_or_slides'] or 0 for v in records if v['extension'] == '.pdf'), 'metadata_errors': sum(v['metadata_status'] == 'metadata_access_error' for v in records)}
result = {'schema_version': 1, 'date': args.date, 'library': str(library), 'completion_status': 'in_progress', 'method': 'All supported source files inventoried. Same-size candidate files grouped only after complete SHA-256 comparison. Metadata, extraction and prepared imagery do not count as reading. Explicit actual visual checks are registered separately; representative-page review does not mean full-document reading. Names alone never establish official identity or exclude content. Distinct byte streams can still contain substantial duplicated content; that requires later content inspection.', 'totals': summary, 'records': records, 'exact_duplicate_groups': duplicates}
assert len({r['absolute_path'] for r in records}) == len(records)
assert all(Path(r['absolute_path']).is_file() for r in records)
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print(json.dumps(summary, ensure_ascii=False), flush=True)
