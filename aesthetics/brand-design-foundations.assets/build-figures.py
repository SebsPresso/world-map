from pathlib import Path
from html import escape
D=Path(__file__).resolve().parent
def text(x,y,s,size=20,color='#332b28',weight=400):return f'<text x="{x}" y="{y}" font-size="{size}" fill="{color}" font-weight="{weight}">{escape(s)}</text>'
def svg(name,title,desc,body,h=600):
 (D/name).write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 {h}" role="img" aria-labelledby="title desc"><title id="title">{escape(title)}</title><desc id="desc">{escape(desc)}</desc><rect width="960" height="{h}" rx="12" fill="#f4eee5"/><g font-family="PingFang SC,Microsoft YaHei,sans-serif">{body}</g></svg>')
b=text(36,48,'先看空白与重心，再改参数',28,weight=600)+text(36,83,'教学比较：右侧是另一种候选，不预定哪组更好。',18,'#70635c')
for x,title in [(36,'同样的外框间距'),(504,'按轮廓重配间距')]:
 b+=text(x,132,title,22)
 dx=0 if x==36 else -10
 tri=0 if x==36 else -30
 b+=f'<path d="M{x+10} 174H{x+420} M{x+10} 300H{x+420}" stroke="#c9b5a4" stroke-dasharray="5 5"/><rect x="{x+26}" y="190" width="100" height="100" fill="#332b28"/><circle cx="{x+216+dx}" cy="240" r="50" fill="#332b28"/><path d="M{x+356+tri} 190L{x+406+tri} 290H{x+306+tri}Z" fill="#bd4c2e"/>'
 b+=text(x,337,'比较方形、圆形、斜边之间的留白。',18)
b+=text(36,408,'局部调整以后，还要回完整组合检查',23,weight=500)
b+=f'<rect x="52" y="455" width="52" height="52" fill="none" stroke="#332b28" stroke-width="4"/><rect x="64" y="467" width="52" height="52" fill="none" stroke="#332b28" stroke-width="4"/>'+text(142,501,'World Map.',44)+text(504,481,'看：图形与字标是否成组',20)+text(504,516,'再看：名称、重心与周围内容',20)
svg('optical-spacing.svg','几何间距与轮廓留白的比较','两组方形、圆形、三角形保持外形，改变间隔；下方将叠层标记放回字标组合，提醒检查局部调整后的整体。',b)
b=text(36,48,'相同构件，怎样改变观看的节奏',28,weight=600)+text(36,82,'三稿共同使用标题、色场、线条和说明；比较整组配置。',18,'#70635c')
for i,title in enumerate(['强度接近','分出主次','减少到单一焦点']):
 x=36+i*312;b+=text(x,132,title,22)
 b+=f'<rect x="{x}" y="161" width="276" height="324" fill="#fffaf3" stroke="#c9b5a4"/>'
 if i==0:
  b+=f'<rect x="{x+15}" y="181" width="246" height="80" fill="#bd4c2e"/><path d="M{x+15} 288H{x+261} M{x+15} 302H{x+261}" stroke="#332b28" stroke-width="7"/>'+text(x+15,354,'建立自己的理解',26,weight=600)
  for y in [382,400,418,436]:b+=f'<path d="M{x+15} {y}H{x+255}" stroke="#332b28" stroke-width="6"/>'
 elif i==1:
  b+=text(x+20,225,'建立自己的',28)+text(x+20,264,'理解。',28)+f'<rect x="{x+158}" y="297" width="98" height="143" fill="#bd4c2e"/><path d="M{x+18} 315H{x+136} M{x+18} 337H{x+126} M{x+18} 359H{x+136}" stroke="#70635c" stroke-width="3"/>'
 else:
  b+=text(x+20,225,'建立自己的',28)+text(x+20,264,'理解。',28)+f'<rect x="{x+20}" y="297" width="60" height="5" fill="#bd4c2e"/><path d="M{x+20} 359H{x+234} M{x+20} 379H{x+222} M{x+20} 399H{x+234}" stroke="#70635c" stroke-width="3"/>'
 b+=text(x,527,['多个重音同时争抢','文字与色场分区配合','表达减弱，阅读更突出'][i],18)
b+=text(36,575,'任务决定取舍：传播、主题表达与连续阅读可以采用不同强度。',19)
svg('composition-critique.svg','同构件三种表达密度','三张教学版式从多个重音竞争，到分配主次，再到减少图形。不同任务可选择不同表达强度，没有通用审美排名。',b)
b=text(36,48,'先辨认关系，再决定名称与签名',28,weight=600)+text(36,82,'以下均为教学关系，不是对现有项目新增品牌的决定。',18,'#70635c')
for i,(title,line1,line2,note) in enumerate([
 ('内容栏目','World Map','美学 / 思想 / 工程','一个来源，三个内容入口'),
 ('有独立承诺的项目','项目名称','由 World Map 发起','项目在前，来源提供背书'),
 ('共同开展的活动','World Map × 合作方','共同活动名称','平等合作，另说明执行责任')]):
 y=130+i*145;b+=text(36,y,title,22,weight=500)+text(36,y+36,note,18,'#70635c')
 b+=f'<rect x="420" y="{y-30}" width="500" height="113" fill="#fffaf3" stroke="#c9b5a4"/>'+text(442,y+8,line1,27)+text(442,y+48,line2,20,'#70635c')
svg('brand-relationships.svg','栏目、背书项目和合作活动的签名差别','三组关系对应不同的名称优先级和署名，说明组织图、内容分类和对外品牌关系需要分别决定。',b)
print('Built three editable SVG teaching figures.')
