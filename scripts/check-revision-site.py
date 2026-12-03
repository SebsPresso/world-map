"""Exercise the real public reading path; run against the VitePress dev/preview server."""
from pathlib import Path
import argparse, hashlib, json
from urllib.parse import unquote
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument('--url', default='http://127.0.0.1:5173')
parser.add_argument('--output', default='meta/brand-vi-research/world-map-c-live.assets')
args = parser.parse_args()
out = Path(args.output)
out.mkdir(parents=True, exist_ok=True)
root = Path(__file__).resolve().parents[1]
paths = ['/', '/aesthetics/', '/thought/', '/engineering/', '/aesthetics/brand-creative-mechanisms', '/engineering/change-management']
with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={'width':1440,'height':1000})
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.goto(args.url + '/')
    page.wait_for_load_state('networkidle')
    assert page.locator('[data-brand-home]').count() == 1, 'C must become the actual homepage, beyond the isolated study'
    page.get_by_role('link', name='从一个问题开始', exact=False).click()
    assert page.url.endswith('#questions')
    question = page.locator('#questions .revision-question-grid a').first
    question.click()
    page.wait_for_url('**/aesthetics/03-applications/brand-vi')
    page.locator('.vp-doc h1').wait_for(state='visible')
    page.wait_for_load_state('networkidle')
    assert '/aesthetics/03-applications/brand-vi' in page.url, 'Public question must enter real content'
    assert page.locator('main h1').count() == 1
    samples = []
    for width in [320,390,768,1024,1440,1920]:
        page.set_viewport_size({'width':width,'height':1000})
        for path in paths:
            response = page.goto(args.url + path)
            page.wait_for_load_state('networkidle')
            assert response and response.status == 200, path
            assert not page.title().startswith('404'), path
            assert page.locator('main h1').count() == 1, ('one document title',path)
            assert page.locator('.revision-signature').is_visible(), ('identity',width,path)
            state = page.evaluate('''()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,
              text:[...document.querySelectorAll('.revision-home h1,.revision-home p,.revision-home h3,.vp-doc h1,.revision-context')].filter(e=>e.scrollWidth>e.clientWidth+2).map(e=>e.textContent.slice(0,45)),
              background:getComputedStyle(document.documentElement).getPropertyValue('--vp-c-bg').trim()})''')
            assert state['scroll'] <= width+1, (width,path,state)
            assert not state['text'], (width,path,state)
            if path != '/':
                assert page.locator('.revision-context').is_visible()
                assert page.locator('.vp-doc h1').is_visible()
            if path in ['/aesthetics/','/thought/','/engineering/']:
                assert page.locator('[data-topic-figure]').count() == 1
            samples.append({'width':width,'path':path,**state})
            if width in [390,1440]:
                key=path.strip('/').replace('/','-') or 'home'
                page.screenshot(path=str(out/f'{key}-{width}.png'), full_page=(path=='/'))
    # Unrelated maintenance pages must not acquire brand-research parentage.
    for hub in ['git-workflow', 'writing-style', 'evolution-log']:
        page.goto(args.url + f'/meta/{hub}/')
        page.wait_for_load_state('networkidle')
        assert page.locator('.revision-context a').nth(1).get_attribute('href') == f'/meta/{hub}/'
    # The maintained case record is a real page, not the dev server's 200 fallback.
    page.goto(args.url + '/meta/brand-vi-research/world-map-c-live')
    page.wait_for_load_state('networkidle')
    assert not page.title().startswith('404')
    assert '持续修订' in page.locator('.vp-doc h1').inner_text()
    # Client-side routing must update context without reloading, and browser Back must work.
    page.set_viewport_size({'width':1440,'height':1000})
    page.goto(args.url + '/')
    page.wait_for_load_state('networkidle')
    page.locator('.revision-home .revision-routes').get_by_role('link',name='美学',exact=False).click()
    page.wait_for_url('**/aesthetics/')
    page.locator('[data-topic-figure]').wait_for(state='visible')
    assert '美学' in page.locator('.revision-context').inner_text()
    page.go_back()
    page.locator('[data-brand-home]').wait_for(state='visible')
    assert page.locator('[data-brand-home]').is_visible()
    # Respect the existing dark-mode preference; continuous reading must adapt too.
    page.get_by_role('switch', name='Appearance', exact=True).click()
    page.wait_for_function("document.documentElement.classList.contains('dark')")
    dark = page.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--vp-c-bg').trim()")
    assert dark != '#f4eee5', ('dark palette',dark)
    page.screenshot(path=str(out/'home-dark-1440.png'))
    page.goto(args.url+'/engineering/change-management')
    page.wait_for_load_state('networkidle')
    assert page.locator('html.dark').count()==1, 'Appearance selection must persist during reading'
    assert page.locator('.vp-doc pre').count()>0, 'Engineering reading must retain working code examples'
    assert page.locator('.vp-doc table').count()>0, 'Dense tables must remain available'
    page.screenshot(path=str(out/'engineering-reading-dark-1440.png'))
    page.set_viewport_size({'width':390,'height':900})
    page.goto(args.url+'/aesthetics/brand-creative-mechanisms')
    page.wait_for_load_state('networkidle')
    page.locator('.revision-provenance summary').click()
    assert page.locator('.revision-provenance').get_attribute('open') is not None
    assert '灵感地图' in page.locator('.revision-provenance').inner_text()
    page.get_by_role('button', name='On this page', exact=True).click()
    outline_link = page.locator('.VPLocalNavOutlineDropdown .outline-link').first
    outline_target = outline_link.get_attribute('href')
    outline_link.click()
    assert unquote(page.url).endswith(unquote(outline_target))
    page.locator('.VPNavBarHamburger').click()
    page.locator('.VPNavScreen').get_by_role('link',name='思想',exact=True).click()
    page.wait_for_url('**/thought/')
    page.locator('[data-topic-figure]').wait_for(state='visible')
    assert '思想' in page.locator('.revision-context').inner_text()
    assert not errors, errors
    browser.close()
manifest=json.loads((out/'preservation.json').read_text())
for name,digest in manifest['previous_round_files'].items():
    assert hashlib.sha256((root/name).read_bytes()).hexdigest()==digest, ('previous candidate changed',name)
(out/'screen-check.json').write_text(json.dumps({'date':'2026-10-16','status':'passed','samples':samples,'page_errors':errors,'public_path':'home → question → existing brand VI article; domain → topic → reading; browser Back','native_controls':['mobile navigation','mobile outline anchor','provenance disclosure','appearance switch and cross-page persistence'],'previous_round':'all files unchanged','scope':'browser implementation checks; no independent reader study'},ensure_ascii=False,indent=2)+'\n')
print(f'Passed {len(samples)} page/width combinations, reading path, SPA navigation, dark mode, and first-round preservation.')
