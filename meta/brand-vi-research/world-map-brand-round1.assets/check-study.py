from pathlib import Path
from playwright.sync_api import sync_playwright
import json
D=Path(__file__).resolve().parent;url='http://127.0.0.1:5173/meta/brand-vi-research/world-map-brand-round1.assets/studio.htm'
with sync_playwright() as p:
 b=p.chromium.launch(headless=True);page=b.new_page(viewport={'width':1440,'height':1100},device_scale_factor=1);errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.goto(url);page.wait_for_load_state('networkidle');samples=[]
 for w in [320,390,736,1024,1440,1920]:
  page.set_viewport_size({'width':w,'height':1100})
  row=page.evaluate('''()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,heroes:[...document.querySelectorAll('.route .hero')].map(h=>{let c=h.querySelector('.hero-copy').getBoundingClientRect(),n=h.querySelector('.paths').getBoundingClientRect(),s=h.querySelector('.signature');return {id:h.dataset.design,overlap:Math.max(0,c.bottom-n.top),signatureVisible:getComputedStyle(s).display!=='none'&&s.getBoundingClientRect().height>0,primary:h.querySelector('.start').getAttribute('href'),readingPaths:[...h.querySelectorAll('.paths a')].map(a=>a.getAttribute('href'))}}),textOverflow:[...document.querySelectorAll('.hero-copy,.chapter h3,.reading-content,.note p,.problem-links a')].filter(x=>x.scrollWidth>x.clientWidth+1).map(x=>x.closest('[data-design]')?.dataset.design),fontC:getComputedStyle(document.querySelector('.route .hero.c h2')).fontFamily,cSmallVisible:getComputedStyle(document.querySelector('#route-c .marks-line>div .mark-compact')).display!=='none'})''');samples.append(row)
  assert row['scroll']==w,(w,row['scroll']);assert not row['textOverflow'],row
  assert all(h['signatureVisible'] and h['overlap']==0 for h in row['heroes']),row
  assert 'Songti' in row['fontC'];assert row['cSmallVisible']
  landmarks=page.locator('#route-b .hero').evaluate('''h=>{let p=h.getBoundingClientRect();return [...h.querySelectorAll('[data-landmark],[data-label]')].map(x=>{let q=x.getBoundingClientRect();return {role:x.dataset.landmark||x.dataset.label,visible:q.left>=p.left&&q.right<=p.right&&q.top>=p.top&&q.bottom<=p.bottom}})}''');assert all(x['visible'] for x in landmarks),(w,landmarks);row['landmarks']=landmarks
  for h in row['heroes']:
   assert h['primary']=='#entry-'+h['id'][-1];assert h['readingPaths']==['/aesthetics/','/thought/','/engineering/']
 page.set_viewport_size({'width':1440,'height':1100});page.evaluate('window.scrollTo(0,0)');page.screenshot(path=str(D/'comparison-overview.png'))
 for key in ['a','b','c']:
  # Remove only the study navigation from export; it is not part of the candidate product design.
  page.locator('#route-'+key).screenshot(path=str(D/f'route-{key}.png'),style='.study-nav{visibility:hidden!important}')
  page.locator(f'#route-{key} .hero').screenshot(path=str(D/f'hero-{key}.png'),style='.study-nav{visibility:hidden!important}')
  page.set_viewport_size({'width':390,'height':1000});page.locator(f'#route-{key} .hero').screenshot(path=str(D/f'hero-{key}-390.png'),style='.study-nav{visibility:hidden!important}');page.set_viewport_size({'width':1440,'height':1100})
 # Public entry really resolves to current material.
 destinations=['/aesthetics/','/thought/','/engineering/','/worldview/','/aesthetics/03-applications/brand-vi','/engineering/change-management/','/aesthetics/brand-creative-mechanisms','/aesthetics/00-structures/critique-development']
 responses={u:page.request.get('http://127.0.0.1:5173'+u).status for u in destinations};assert all(v==200 for v in responses.values()),responses
 # Primary action exposes the promised problem choices.
 page.set_viewport_size({'width':390,'height':900});page.locator('#route-b .start').click();assert page.url.endswith('#entry-b');assert page.locator('#entry-b').is_in_viewport() if hasattr(page.locator('#entry-b'),'is_in_viewport') else page.locator('#entry-b').is_visible()
 checks={'status':'screen_checks_passed','viewports':samples,'destinations':responses,'page_errors':errors,'primary_action':'B primary scrolls to actual public problem choices','audience_test_performed':False,'brand_recognition_test_performed':False,'independent_reviewer':False,'scope':'布局、资源、真实目标与实现检查；不推断受众理解或审美胜出'};assert not errors
 (D/'screen-check.json').write_text(json.dumps(checks,ensure_ascii=False,indent=2)+'\n');b.close()
print('Passed 6 widths × 3 candidates; signatures, parallel paths, text bounds, small variant, links, primary action. Screenshots saved.')
