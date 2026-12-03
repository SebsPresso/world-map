"""Draw original VI operation schematics as editable SVG and preview PNG."""
from pathlib import Path
from html import escape
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'aesthetics/brand-vi-operation-library.assets'
OUT.mkdir(parents=True, exist_ok=True)
W, H = 1240, 1260
BG, INK, MUTED, TEAL, ORANGE = '#f4f1ea', '#213739', '#667775', '#38766b', '#d58a43'
canvas = Image.new('RGB', (W, H), BG)
draw = ImageDraw.Draw(canvas)
svg = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">']
font_path = '/System/Library/Fonts/Supplemental/Arial Unicode.ttf'


def rect(x, y, w, h, fill='none', stroke=None, sw=1):
    draw.rectangle((x, y, x+w, y+h), fill=None if fill == 'none' else fill, outline=stroke, width=sw)
    svg.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}" stroke="{stroke or "none"}" stroke-width="{sw}"/>')


def line(x1, y1, x2, y2, fill=INK, sw=2):
    draw.line((x1, y1, x2, y2), fill=fill, width=sw)
    svg.append(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{fill}" stroke-width="{sw}"/>')


def text(x, y, value, size=19, fill=INK):
    font = ImageFont.truetype(font_path, size)
    draw.text((x, y), value, font=font, fill=fill)
    svg.append(f'<text x="{x}" y="{y}" dominant-baseline="text-before-edge" font-size="{size}" font-family="Arial Unicode MS, sans-serif" fill="{fill}">{escape(value)}</text>')


def ell(x, y, w, h, fill=TEAL):
    draw.ellipse((x, y, x+w, y+h), fill=fill)
    svg.append(f'<ellipse cx="{x+w/2}" cy="{y+h/2}" rx="{w/2}" ry="{h/2}" fill="{fill}"/>')


def seed(x, y, unit=12, fill=TEAL):
    rect(x, y, unit, unit*3, fill)
    rect(x, y+unit*2, unit*3, unit, fill)


def copylines(x, y, width, count=4, fill=MUTED, step=12):
    for i in range(count):
        line(x, y+i*step, x+width-(18 if i == count-1 else 0), y+i*step, fill, 2)


def panel(col, row, code, title, note):
    x, y = 34+col*610, 112+row*376
    rect(x, y, 586, 354, '#ffffff', '#d8ded8')
    text(x+20, y+16, code, 17, TEAL)
    text(x+72, y+12, title, 25)
    line(x+20, y+52, x+566, y+52, '#d8ded8', 1)
    text(x+20, y+317, note, 17, MUTED)
    return x, y


rect(0, 0, W, H, BG)
text(34, 22, 'VI 操作示意板', 34)
text(34, 69, '原创假设构造：比较动作与分工；案例依据和使用条件见操作卡', 20, MUTED)

x, y = panel(0, 0, 'A1', '一个源形，三种职责', '签名单独保留；构件的裁切、组合许可另写。')
seed(x+26, y+105, 24)
text(x+26, y+198, '源形', 18)
text(x+116, y+135, '→', 28, MUTED)
for i, label in enumerate(['容器', '重复', '分区']):
    px = x+168+i*129
    rect(px, y+86, 110, 146, BG)
    if i == 0:
        seed(px+5, y+94, 29)
        rect(px+41, y+102, 57, 68, '#c4d5cf')
    elif i == 1:
        for a in range(3):
            for b in range(3):
                seed(px+10+a*31, y+101+b*38, 7)
    else:
        seed(px+8, y+98, 25)
        copylines(px+44, y+106, 55, 4)
        copylines(px+14, y+201, 72, 2)
    text(px+26, y+247, label, 18)

x, y = panel(1, 0, 'A2', '共同网格，成员变化', '固定单位与规则；成员名称采用独立排字。')
patterns = [{(0, 0), (0, 1), (0, 2), (0, 3), (1, 3), (2, 3)},
            {(0, 0), (1, 0), (2, 0), (3, 0), (3, 1), (3, 2)},
            {(0, 0), (1, 0), (1, 1), (2, 1), (2, 2), (3, 2)}]
for j, pattern in enumerate(patterns):
    px = x+25+j*181
    for a in range(4):
        for b in range(4):
            rect(px+a*32, y+99+b*32, 29, 29, TEAL if (a, b) in pattern else BG)
    text(px, y+246, f'成员 {j+1:02}', 18)

x, y = panel(0, 1, 'A5', '同一内容，按文字角色配置', '这里示意层级；实际字族在原尺寸样张中比较。')
for j in range(2):
    px = x+24+j*276
    rect(px, y+79, 258, 210, BG)
    text(px+16, y+94, '共享观察', 28 if j == 0 else 36, INK)
    text(px+16, y+145, '标题 / 说明 / 参数', 18)
    copylines(px+16, y+183, 219, 3)
    text(px+16, y+239, '02 / 18 mm / 24 h', 17 if j == 0 else 20, TEAL)

x, y = panel(1, 1, 'A6', '同一色板，改变面积与角色', '大色场、浅底与深底分别配置文字和签名。')
for j, (base, foreground) in enumerate([(TEAL, '#ffffff'), (BG, INK), (INK, BG)]):
    px = x+24+j*181
    rect(px, y+87, 165, 197, base)
    text(px+13, y+103, '共享观察', 23, foreground)
    copylines(px+13, y+163, 137, 5, foreground)
    rect(px+13, y+245, 38, 10, ORANGE)
    text(px+80, y+239, 'INDEX', 13, foreground)

x, y = panel(0, 2, 'E1', '同一资产，三类应用', '保留签名和阅读关系；按任务调整图形分量。')
for j, label in enumerate(['主题传播', '内容说明', '记录字段']):
    px = x+24+j*181
    rect(px, y+82, 165, 194, BG)
    text(px+12, y+91, '共享观察', 23)
    if j == 0:
        seed(px+22, y+134, 33)
    elif j == 1:
        seed(px+12, y+135, 12)
        copylines(px+12, y+187, 138, 5)
    else:
        for n, field in enumerate(['编号', '条件', '观察']):
            text(px+12, y+137+n*32, field, 15)
            line(px+57, y+159+n*32, px+151, y+159+n*32, '#aebcb7', 1)
    seed(px+130, y+250, 5)
    text(px+36, y+290, label, 17)

x, y = panel(1, 2, 'E2', '内容变化，联动文字与版式', '照片、人称、内容区域一起判断；同内容做分支。')
for j in range(2):
    px = x+24+j*276
    rect(px, y+80, 258, 213, BG)
    if j == 0:
        rect(px+14, y+96, 94, 117, '#c4d5cf')
        ell(px+42, y+112, 37, 37)
        ell(px+27, y+153, 68, 53)
        text(px+123, y+101, '我的', 26)
        text(px+123, y+139, '下一步', 26)
        copylines(px+123, y+187, 113, 3)
    else:
        text(px+16, y+101, '你的下一步', 30)
        copylines(px+16, y+161, 219, 5)
    seed(px+217, y+259, 6)

text(34, 1231, '这些图示用于说明操作，不是已采用的品牌方案，也不代表效果验证。', 17, MUTED)
svg.append('</svg>')
(OUT/'operation-board.svg').write_text('\n'.join(svg), encoding='utf-8')
canvas.save(OUT/'operation-board.png')
print(OUT/'operation-board.png')
