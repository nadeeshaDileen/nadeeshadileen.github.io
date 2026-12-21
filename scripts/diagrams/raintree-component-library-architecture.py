"""Raintree component library (layered view).
Hand-placed SVG so every layer is a clean horizontal band. Render with:
  python3 musicbuff-architecture.py && rsvg-convert -w 3400 out.svg -o out.png
"""
import html, sys

W, H = 1300, 1030
FONT = "Helvetica, Arial, sans-serif"
o = []

def add(s): o.append(s)

def esc(t): return html.escape(t, quote=False)

def band(x, y, w, h, title, fill, stroke):
    add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="14" fill="{fill}" stroke="{stroke}" stroke-width="1.6"/>')
    add(f'<text x="{x+18}" y="{y+26}" font-size="16" font-weight="700" fill="#263238">{esc(title)}</text>')

def box(x, y, w, h, title, lines=(), fill="#fff", stroke="#455a64", dashed=False):
    d = ' stroke-dasharray="6 4"' if dashed else ""
    add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="10" fill="{fill}" stroke="{stroke}" stroke-width="1.6"{d}/>')
    n = len(title) if isinstance(title, (list, tuple)) else 1
    tl = title if isinstance(title, (list, tuple)) else [title]
    total = len(tl) + len(lines)
    lh = 18
    y0 = y + h/2 - (total*lh)/2 + 13
    for i, t in enumerate(tl):
        add(f'<text x="{x+w/2}" y="{y0+i*lh}" font-size="14.5" font-weight="700" text-anchor="middle" fill="#212121">{esc(t)}</text>')
    for j, t in enumerate(lines):
        add(f'<text x="{x+w/2}" y="{y0+(len(tl)+j)*lh}" font-size="12" text-anchor="middle" fill="#455a64">{esc(t)}</text>')

def line(pts, color="#37474f", w=2.2, dash=None, arrow=True, label=None, lpos=None, lcolor=None, anchor="start"):
    d = "M" + " L".join(f"{x},{y}" for x, y in pts)
    da = f' stroke-dasharray="{dash}"' if dash else ""
    m = f' marker-end="url(#a-{color[1:]})"' if arrow else ""
    add(f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{w}"{da}{m} stroke-linejoin="round"/>')
    if label:
        lx, ly = lpos
        t = esc(label)
        add(f'<text x="{lx}" y="{ly}" font-size="12.5" font-weight="600" fill="{lcolor or color}" text-anchor="{anchor}" '
            f'stroke="#fff" stroke-width="4" paint-order="stroke">{t}</text>')

colors = ["#37474f", "#e65100", "#5e35b1", "#2e7d32", "#8e24aa", "#9e9e9e", "#00838f", "#3949ab"]
add(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" font-family="{FONT}">')
add("<defs>" + "".join(
    f'<marker id="a-{c[1:]}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">'
    f'<path d="M0,0 L10,5 L0,10 z" fill="{c}"/></marker>' for c in colors) + "</defs>")
add(f'<rect width="{W}" height="{H}" fill="#fff"/>')
add(f'<text x="{W/2}" y="38" font-size="28" font-weight="700" text-anchor="middle" fill="#212121">Raintree: UI component library</text>')
add(f'<text x="{W/2}" y="60" font-size="14" text-anchor="middle" fill="#607d8b">Built and published by CI to a private npm registry, installed by apps, documented in Storybook.</text>')

band(30, 80, 1240, 100, "1  People", "#f5f5f5", "#9e9e9e")
band(30, 200, 1240, 140, "2  Frontend: consumers", "#e3f2fd", "#1e88e5")
band(30, 370, 1240, 120, "3  Registry", "#fff3e0", "#fb8c00")
band(30, 520, 1240, 200, "4  Build and publish", "#fff8e1", "#f9a825")
band(30, 750, 1240, 130, "5  Hosting", "#e8f5e9", "#43a047")

box(60, 112, 340, 56, "Frontend engineers", ["build apps with the shared UI kit"])
line([(270, 168), (270, 240)], "#9e9e9e", 2, label="build screens", lpos=(282, 208))

box(60, 240, 400, 90, "Consuming apps", ["React apps that install the library", "as a normal npm dependency"], "#fff", "#1e88e5")
box(490, 240, 60, 90, "", [], "#fff", "#1e88e5", dashed=True)
box(570, 240, 60, 90, "", [], "#fff", "#1e88e5", dashed=True)

box(60, 410, 700, 80, "Private npm registry", ["AWS CodeArtifact, created by CDK per environment"], "#ede7f6", "#5e35b1")
for x in (260, 520, 600):
    line([(x, 410), (x, 330)], "#5e35b1", 2.4)
add('<text x="282" y="392" font-size="12.5" font-weight="600" fill="#5e35b1" stroke="#fff" stroke-width="4" paint-order="stroke">npm install</text>')
box(840, 410, 380, 80, "AWS CDK", ["infrastructure as code: registry", "and Storybook hosting"], "#ffe0b2", "#e65100")
line([(840, 450), (760, 450)], "#e65100", 2.4, dash="6 4", label="provisions", lpos=(800, 438), anchor="middle")

box(60, 570, 340, 110, "Component library", ["about 90 components, TypeScript", "Material UI theme, Rollup build", "unit tests with Jest"], "#fff", "#f9a825")
box(440, 570, 320, 110, "Publish pipeline", ["reusable CI workflow:", "lint, test, build, then publish", "one package version per release"], "#fff", "#f9a825")
line([(400, 625), (440, 625)], "#37474f", 2.4)
line([(600, 570), (600, 490)], "#5e35b1", 2.8, label="npm publish", lpos=(612, 540), lcolor="#5e35b1")

box(60, 790, 400, 70, "Storybook", ["component docs, static site on S3"], "#e0f7fa", "#00838f")
line([(230, 680), (230, 790)], "#00838f", 2.6, label="build and deploy docs", lpos=(242, 740), lcolor="#00838f")
line([(1030, 490), (1030, 790)], "#e65100", 2.2, dash="6 4", arrow=False)
box(840, 790, 380, 70, "S3 bucket", ["hosting for the Storybook site"], "#e0f7fa", "#00838f")
line([(460, 825), (840, 825)], "#00838f", 2.2, label="served from", lpos=(650, 815), anchor="middle")

# legend
lx, ly = 30, 905
add(f'<rect x="{lx}" y="{ly}" width="1240" height="100" rx="12" fill="#fafafa" stroke="#cfd8dc"/>')
add(f'<text x="{lx+18}" y="{ly+26}" font-size="14" font-weight="700" fill="#263238">How to read it</text>')
items = [('#5e35b1', 'Library path: built, published to the private registry, installed by apps'), ('#00838f', 'Documentation: Storybook built from the library and hosted as a static site'), ('#e65100', 'Dashed: infrastructure provisioned by CDK')]
for i, (c, t) in enumerate(items):
    y = 48 + i*22
    add(f'<path d="M48,{ly+y-4} L82,{ly+y-4}" stroke="{c}" stroke-width="3"/>')
    add(f'<text x="92" y="{ly+y}" font-size="12.5" fill="#37474f">{esc(t)}</text>')
add("</svg>")
open("../../public/projects/raintree-component-library-architecture.svg", "w").write("\n".join(o))
print("ok")
