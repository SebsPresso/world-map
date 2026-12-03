import { readFile, writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'

const assets = new URL('../aesthetics/01-learning/objects-to-inquiry.assets/', import.meta.url)
const input = await readFile(new URL('study-input.json', assets), 'utf8')
const data = JSON.parse(input)
const hash = createHash('sha256').update(input).digest('hex')
const engine = (await readFile(new URL('object-study-engine.mjs', assets), 'utf8'))
  .replace(/^export /gm, '')
const escape = value => String(value).replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
const styles = `
:root{color-scheme:light dark;--paper:light-dark(#f6f2e9,#262b29);--ink:light-dark(#253b36,#e5eee7);--line:light-dark(#a5b5aa,#536a5f);--ground:light-dark(#e8eee8,#17231e);--patch:light-dark(#dbe7d9,#344a3c);--quiet:light-dark(#4d6258,#b5c5ba)}
*{box-sizing:border-box}[hidden]{display:none!important}body{margin:0;background:var(--ground);color:var(--ink);font-family:system-ui,-apple-system,sans-serif;line-height:1.7}main{max-width:1040px;margin:auto;padding:32px 24px 48px}h1{font-size:clamp(25px,4vw,34px);line-height:1.3;margin:0 0 10px}h2{font-size:21px;margin:0 0 8px}h3{font-size:17px;margin:14px 0 8px}p{margin:0 0 16px}.scope,footer{color:var(--quiet);font-size:14px}.tasks{padding-left:24px;margin:20px 0 26px}.variants{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px}.variant{min-width:0}.sheet{background:var(--paper);padding:22px;border-top:3px solid var(--line)}.index{padding-left:22px;color:var(--quiet)}.payload{border-top:1px solid var(--line);margin-top:14px;padding-top:10px}.part{margin:12px 0}.part p{margin:10px 0 18px}.controls{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin:18px 0}.controls label{display:flex;gap:8px;align-items:center;flex-wrap:wrap}button,select{font:inherit;color:var(--ink);background:var(--paper);border:1px solid var(--line);border-radius:4px;min-height:44px;padding:8px 12px;max-width:100%}button{cursor:pointer}button:disabled{opacity:.55;cursor:default}button:focus-visible,select:focus-visible,input:focus-visible{outline:3px solid var(--ink);outline-offset:3px}.part button{width:100%;text-align:left}button[aria-expanded=true]{background:var(--patch)}.status{min-height:28px;margin:12px 0;font-size:14px;color:var(--quiet)}.slots{list-style:none;padding:0;display:flex;gap:8px;flex-wrap:wrap}.slots li{min-width:64px;padding:16px 10px;text-align:center;background:var(--patch)}.slots li.empty{background:transparent;border:1px dashed var(--line);color:var(--quiet)}.archive{border-top:1px solid var(--line);padding-top:8px}.archive ol{padding-left:22px}.record{overflow:auto}.record table{border-collapse:collapse;width:100%;text-align:left}.record th,.record td{padding:10px 8px;border-bottom:1px solid var(--line)}footer{margin-top:28px;border-top:1px solid var(--line);padding-top:14px}@media(max-width:680px){main{padding:24px 18px}.variants{grid-template-columns:1fr;gap:26px}.sheet{padding:18px}.controls{align-items:stretch}.controls label{width:100%}.slots li{min-width:56px;padding:12px 8px}}
`
function document(title, body, script, description) {
  return `<!doctype html>\n<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark"><title>${escape(title)}</title><style>${styles}</style></head><body><main data-input-hash="${hash}"><h1>${escape(title)}</h1><p>${escape(description)}</p><p class="scope">本项目原创教学设定 · 操作仅保留在当前页面</p>${body}<footer>样稿支持比较操作与呈现；真实读者经验、纸本与材料过程另行记录。</footer></main><script type="module">${engine}\n${script}</script></body></html>\n`
}
function tasks(items) {
  return '<ol class="tasks">' + items.map(item => `<li>${escape(item)}</li>`).join('') + '</ol>'
}
function boundaryBody(labeled) {
  const items = data.boundary.items
  return tasks(data.boundary.tasks) + `<div class="variants">
<section class="variant" aria-labelledby="whole-title"><h2 id="whole-title">整体开启</h2><div class="sheet"><p>封面目录</p><ol class="index">${items.map((item, index) => `<li>${escape(labeled ? item.label : `部分${index + 1}`)}</li>`).join('')}</ol><button type="button" id="whole-toggle" aria-expanded="false" aria-controls="whole-content">开启整封邀请</button><div id="whole-content" class="payload" hidden>${items.map(item => `<section><h3>${escape(item.label)}</h3><p>${escape(item.text)}</p></section>`).join('')}</div></div><p id="whole-status" class="status" aria-live="polite"></p></section>
<section class="variant" aria-labelledby="parts-title"><h2 id="parts-title">选择性开启</h2><div class="sheet"><p>可以分别开启，也可以继续看完全部内容。</p>${items.map((item, index) => `<section class="part"><button type="button" data-part="${escape(item.id)}" aria-expanded="false" aria-controls="part-${escape(item.id)}">${escape(labeled ? item.label : `窗口${index + 1}`)}</button><p id="part-${escape(item.id)}" hidden>${escape(item.text)}</p></section>`).join('')}</div><p id="parts-status" class="status" aria-live="polite"></p></section></div>`
}
const boundaryScript = `
const items=${JSON.stringify(data.boundary.items)};
let state=createBoundaryState(items.map(item=>item.id));
const whole=document.getElementById('whole-toggle');
function render(){
 whole.setAttribute('aria-expanded',String(state.wholeOpen));
 whole.textContent=state.wholeOpen?'收起整封邀请':'开启整封邀请';
 document.getElementById('whole-content').hidden=!state.wholeOpen;
 document.getElementById('whole-status').textContent=state.wholeOpen?'全部内容已显露':'全部内容尚未显露';
 for(const button of document.querySelectorAll('[data-part]')){
  const open=state.openParts.includes(button.dataset.part);
  button.setAttribute('aria-expanded',String(open));
  document.getElementById('part-'+button.dataset.part).hidden=!open;
 }
 document.getElementById('parts-status').textContent=state.openParts.length?'已开启：'+items.filter(item=>state.openParts.includes(item.id)).map(item=>item.label).join('、'):'尚未开启任何窗口';
}
whole.addEventListener('click',()=>{state=toggleWholeBoundary(state);render()});
for(const button of document.querySelectorAll('[data-part]')) button.addEventListener('click',()=>{state=toggleBoundaryPart(state,button.dataset.part);render()});
render();
`
const timeBody = tasks(data.time.tasks) + `<p id="time-status" class="status" aria-live="polite"></p>
<div class="controls"><label for="choice">自选一侧本轮移走<select id="choice"></select></label><button type="button" id="advance">双方各移走一条</button><button type="button" id="reset">重置整组</button></div>
<label class="controls"><input type="checkbox" id="show-records" checked>显示移走区和过程记录</label>
<div class="variants">${['ordered','selected'].map((side,index)=>`<section class="variant" aria-labelledby="${side}-title"><h2 id="${side}-title">${index?'自主选择':'按序移走'}</h2><div class="sheet"><h3>留存区</h3><ol id="${side}-remaining" class="slots"></ol><p id="${side}-count" class="scope"></p><section class="archive" data-records><h3>移走区</h3><ol id="${side}-removed"></ol><p id="${side}-empty" class="scope">尚未移走内容</p></section></div></section>`).join('')}</div>
<section data-records><h2 style="margin-top:28px">共同轮次记录</h2><div class="record"><table><thead><tr><th>轮次</th><th>按序移走</th><th>自主选择</th></tr></thead><tbody id="history"></tbody></table></div></section><p class="scope">轮次记录操作顺序；本页没有测量经过时长。收起记录只改变显示，移走内容仍在本页保存。</p>`
const timeScript = `
const items=${JSON.stringify(data.time.items)};
const byId=new Map(items.map(item=>[item.id,item]));
let state=createTimeState(items.map(item=>item.id));
const choice=document.getElementById('choice');
const advance=document.getElementById('advance');
const records=document.getElementById('show-records');
function render(){
 const priorChoice=choice.value;
 choice.replaceChildren(...state.selected.remaining.map(id=>new Option(byId.get(id).label,id)));
 if(state.selected.remaining.includes(priorChoice)) choice.value=priorChoice;
 choice.disabled=advance.disabled=!canAdvanceTime(state);
 document.getElementById('time-status').textContent='已完成 '+state.round+' 轮；双方各移走 '+state.round+' 条'+(canAdvanceTime(state)?'':'；本组已结束');
 for(const side of ['ordered','selected']){
  const current=state[side];
  document.getElementById(side+'-remaining').replaceChildren(...items.map(item=>{
   const node=document.createElement('li');const present=current.remaining.includes(item.id);
   node.textContent=present?item.label:'空位';node.className=present?'':'empty';return node;
  }));
  document.getElementById(side+'-removed').replaceChildren(...current.removed.map(id=>{const node=document.createElement('li');node.textContent=byId.get(id).label;return node}));
  document.getElementById(side+'-empty').hidden=current.removed.length>0;
  document.getElementById(side+'-count').textContent='留存 '+current.remaining.length+' 条 · 移走 '+current.removed.length+' 条';
 }
 document.getElementById('history').replaceChildren(...state.history.map(event=>{
  const row=document.createElement('tr');
  for(const value of [event.round,byId.get(event.orderedId).label,byId.get(event.selectedId).label]){const cell=document.createElement('td');cell.textContent=String(value);row.append(cell)}
  return row;
 }));
 for(const node of document.querySelectorAll('[data-records]')) node.hidden=!records.checked;
}
advance.addEventListener('click',()=>{if(canAdvanceTime(state)){state=advanceTime(state,choice.value);render()}});
document.getElementById('reset').addEventListener('click',()=>{state=resetTimeState(state);render()});
records.addEventListener('change',render);
render();
`
for (const [name, html] of [
  ['boundary-study-v1.htm', document('容纳与边界', boundaryBody(false), boundaryScript, '初稿：用编号提示窗口，比较整体开启与分别开启。')],
  ['boundary-study.htm', document('容纳与边界', boundaryBody(true), boundaryScript, '同一封邀请，比较整体开启与选择性开启。')],
  ['time-study.htm', document('耗损与时间', timeBody, timeScript, '同一组内容、相同移走数量，比较按序移走与自主选择。')]
]) {
  await writeFile(new URL(name, assets), html)
  console.log(`已生成 ${name}`)
}
