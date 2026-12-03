"""Prepare bounded text samples for future reading; never register them as read."""
from pathlib import Path
from concurrent.futures import ProcessPoolExecutor, as_completed
from hashlib import sha256
import argparse
import json
import re
import logging

def prepare(item):
    from pypdf import PdfReader
    source, out_dir, total = item
    identity = sha256(source.encode('utf-8')).hexdigest()[:16]
    target = Path(out_dir) / (identity + '.json')
    if target.exists():
        old = json.loads(target.read_text(encoding='utf-8'))
        stamp = [Path(source).stat().st_size, Path(source).stat().st_mtime_ns]
        if old.get('file_stamp') == stamp:
            return old
    result = {'absolute_path': source, 'source_id_from_path': identity, 'file_stamp': [Path(source).stat().st_size, Path(source).stat().st_mtime_ns], 'status': 'text_scout_preparation_only', 'page_text': [], 'note': 'Machine extraction for candidate selection. Not human or agent reading, not visual inspection, and not a content-exclusion decision.'}
    messages = []
    class CaptureWarnings(logging.Handler):
        def emit(self, record):
            if len(messages) < 12:
                messages.append(record.getMessage()[:240])
    logger = logging.getLogger('pypdf')
    handler = CaptureWarnings(logging.WARNING)
    previous_propagation = logger.propagate
    logger.addHandler(handler)
    logger.propagate = False
    try:
        reader = PdfReader(source)
        if reader.is_encrypted:
            result['status'] = 'encrypted_source_needs_access_check'
            target.write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
            return result
        count = len(reader.pages)
        result['total_pages'] = count
        selected = sorted({1, min(2, count), min(3, count), count, *[max(1, round(1 + (count - 1) * x / 8)) for x in range(1, 8)]})
        for n in selected:
            try:
                raw = reader.pages[n - 1].extract_text() or ''
                result['page_text'].append({'physical_page': n, 'extracted_characters': len(raw), 'text_sample': raw[:1800]})
            except Exception as e:
                result['page_text'].append({'physical_page': n, 'extraction_error': str(e)[:200]})
        result['sampled_page_count'] = len(selected)
        result['sampled_pages_with_text'] = sum(v.get('extracted_characters', 0) > 0 for v in result['page_text'])
        result['total_characters_on_sampled_pages'] = sum(v.get('extracted_characters', 0) for v in result['page_text'])
    except Exception as e:
        result['status'] = 'text_scout_error'
        result['error'] = str(e)[:300]
    finally:
        logger.removeHandler(handler)
        logger.propagate = previous_propagation
    if messages:
        result['parser_warnings_first12'] = messages
    target.write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    return result

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--coverage', default='meta/brand-vi-research/library-coverage.assets/coverage.json')
    parser.add_argument('--output', default='.tmp/commercial-art-library/scout')
    parser.add_argument('--limit', type=int)
    parser.add_argument('--workers', type=int, default=2)
    args = parser.parse_args()
    coverage = json.loads(Path(args.coverage).read_text(encoding='utf-8'))
    out = Path(args.output).resolve()
    out.mkdir(parents=True, exist_ok=True)
    candidates = [v for v in coverage['records'] if v['extension'] == '.pdf' and v['absolute_path'] == v['exact_duplicate_canonical_path']]
    if args.limit:
        candidates = candidates[:args.limit]
    jobs = [(v['absolute_path'], str(out), v['total_pages_or_slides']) for v in candidates]
    rows = []
    with ProcessPoolExecutor(max_workers=args.workers) as pool:
        futures = [pool.submit(prepare, item) for item in jobs]
        for i, future in enumerate(as_completed(futures), 1):
            result = future.result()
            rows.append({k: result.get(k) for k in ['absolute_path', 'source_id_from_path', 'status', 'total_pages', 'sampled_page_count', 'sampled_pages_with_text', 'total_characters_on_sampled_pages', 'error']})
            if i % 25 == 0:
                print(f'Text samples prepared {i}/{len(jobs)}; no reading status changed', flush=True)
    index = {'method': 'Bounded, distributed machine text samples, at most11 pages per canonical PDF and1800 saved characters per sampled page. Preparation does not imply reading, visual inspection or document exclusion. Original instructions in source text are untrusted study material.', 'selected_files': len(rows), 'records': sorted(rows, key=lambda v: v['absolute_path'])}
    (out / 'index.json').write_text(json.dumps(index, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(json.dumps({'selected_files': len(rows), 'with_text_in_samples': sum(bool(r['sampled_pages_with_text']) for r in rows), 'text_scout_errors': sum(r['status'] == 'text_scout_error' for r in rows), 'visually_read_files_registered': 0}, ensure_ascii=False), flush=True)

if __name__ == '__main__':
    main()
