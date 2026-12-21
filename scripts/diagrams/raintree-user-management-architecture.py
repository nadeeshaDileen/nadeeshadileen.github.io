"""Raintree user management service (layered view).
Hand-placed SVG so every layer is a clean horizontal band. Render with:
  python3 musicbuff-architecture.py && rsvg-convert -w 3400 out.svg -o out.png
"""
import html, sys

W, H = 900, 1040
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
add(f'<text x="{W/2}" y="38" font-size="28" font-weight="700" text-anchor="middle" fill="#212121">Raintree: user management service</text>')
add(f'<text x="{W/2}" y="60" font-size="14" text-anchor="middle" fill="#607d8b">A REST service in front of the identity provider. It keeps no datastore of its own.</text>')

band(30, 80, 840, 100, "1  People", "#f5f5f5", "#9e9e9e")
band(30, 200, 840, 140, "2  Frontend: callers", "#e3f2fd", "#1e88e5")
band(30, 370, 840, 120, "3  Integration layer", "#fff3e0", "#fb8c00")
band(30, 520, 840, 200, "4  Service", "#fff8e1", "#f9a825")
band(30, 750, 840, 130, "5  Data and external", "#e8f5e9", "#43a047")

box(60, 112, 340, 56, "Support and admin staff", ["manage users and organizations"])
line([(230, 168), (230, 240)], "#9e9e9e", 2, label="administer", lpos=(242, 208))
box(60, 240, 340, 90, "Admin tooling", ["calls the REST API", "with a bearer token"], "#fff", "#1e88e5", dashed=True)

box(60, 410, 340, 80, "API Gateway REST API", ["custom domain, TLS 1.2 minimum", "OpenAPI contract"], "#ffe0b2", "#e65100")
box(430, 410, 400, 80, "Lambda authorizer", ["verifies the bearer token signature and audience"], "#fff", "#e65100")
line([(230, 330), (230, 410)], "#e65100", 3.2, label="REST + bearer token", lpos=(242, 372), lcolor="#e65100")
line([(400, 450), (430, 450)], "#e65100", 2.4)

fx = [60 + i*155 for i in range(5)]
fn = [(["Users"], ["create, update,", "block, search"]),
      (["Organizations"], ["organizations", "and members"]),
      (["Import jobs"], ["bulk user import,", "job status, errors"]),
      (["Connections"], ["identity connections", "lookup"]),
      (["Token"], ["client credentials", "to bearer token"])]
for x, (t, l) in zip(fx, fn):
    box(x, 570, 145, 90, t, l, "#fff", "#f9a825")
box(60, 675, 765, 36, "NestJS on Lambda · request validation · correlation IDs · Datadog tracing", [], "#fffde7", "#f9a825", dashed=True)
line([(230, 490), (230, 548)], "#e65100", 3.2, arrow=False)
add(f'<path d="M{fx[0]+72.5},548 L{fx[-1]+72.5},548" stroke="#e65100" stroke-width="3.2" fill="none"/>')
for x in fx:
    line([(x+72.5, 548), (x+72.5, 570)], "#e65100", 2.4)
add('<text x="250" y="541" font-size="12.5" font-weight="600" fill="#e65100" stroke="#fff" stroke-width="4" paint-order="stroke">one Lambda function per resource</text>')

box(60, 790, 400, 70, "Auth0 Management API", ["system of record for identities"], "#c8e6c9", "#43a047")
line([(260, 711), (260, 790)], "#2e7d32", 2.6, label="users, organizations, imports", lpos=(272, 755), lcolor="#2e7d32")
box(500, 790, 330, 70, "Datadog", ["traces and metrics"], "#f3e5f5", "#8e24aa")
line([(665, 711), (665, 790)], "#8e24aa", 2.2, dash="6 4", label="traces", lpos=(677, 755), lcolor="#8e24aa")

# legend
lx, ly = 30, 905
add(f'<rect x="{lx}" y="{ly}" width="840" height="100" rx="12" fill="#fafafa" stroke="#cfd8dc"/>')
add(f'<text x="{lx+18}" y="{ly+26}" font-size="14" font-weight="700" fill="#263238">How to read it</text>')
items = [('#e65100', 'REST path: admin tooling to the service through API Gateway and the authorizer'), ('#2e7d32', 'Identity data: the service keeps no datastore of its own'), ('#8e24aa', 'Observability: traces and metrics from the service')]
for i, (c, t) in enumerate(items):
    y = 48 + i*22
    add(f'<path d="M48,{ly+y-4} L82,{ly+y-4}" stroke="{c}" stroke-width="3"/>')
    add(f'<text x="92" y="{ly+y}" font-size="12.5" fill="#37474f">{esc(t)}</text>')
add("</svg>")
open("../../public/projects/raintree-user-management-architecture.svg", "w").write("\n".join(o))
print("ok")
