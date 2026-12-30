"""Yakadaheena layered architecture. Run from this folder, then rsvg-convert -w 3400."""
import html, sys

W, H = 1700, 990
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
add(f'<text x="{W/2}" y="38" font-size="28" font-weight="700" text-anchor="middle" fill="#212121">Yakadaheena: application architecture</text>')
add(f'<text x="{W/2}" y="60" font-size="14" text-anchor="middle" fill="#607d8b">Classifieds marketplace: public site, admin panel and serverless backend on AWS</text>')


band(30, 80, 1410, 100, "1  People", "#f5f5f5", "#9e9e9e")
band(30, 200, 1410, 160, "2  Frontend: two Next.js apps", "#e3f2fd", "#1e88e5")
band(30, 390, 1410, 150, "3  Integration layer", "#fff3e0", "#fb8c00")
band(30, 570, 1410, 120, "4  Backend: AWS Lambda", "#fff8e1", "#f9a825")
band(30, 720, 1410, 150, "5  Data and services", "#e8f5e9", "#43a047")
band(1470, 200, 200, 340, "External", "#eceff1", "#78909c")

box(60, 112, 330, 56, "Visitor", ["browse, search, contact sellers"])
box(430, 112, 330, 56, "Seller or company", ["post, manage and promote listings"])
box(1060, 112, 330, 56, "Administrator", ["moderate listings and users"])

box(60, 240, 700, 90, "Public site: Next.js 15, React, Tailwind CSS", ["browse and filter, listing forms, accounts, promotion checkout", "English, Sinhala and Tamil"], "#fff", "#1e88e5")
box(1060, 240, 330, 90, "Admin panel: Next.js 16", ["Redux Toolkit, Apollo Client"], "#fff", "#1e88e5")
line([(225, 168), (225, 240)], "#9e9e9e", 2)
line([(595, 168), (595, 240)], "#9e9e9e", 2)
line([(1225, 168), (1225, 240)], "#9e9e9e", 2)

box(60, 430, 300, 90, "Cognito", ["phone or email sign-in"], "#fce4ec", "#d81b60")
box(420, 430, 340, 90, "AppSync GraphQL API", ["one API for both apps"], "#ffe0b2", "#e65100")
box(820, 430, 300, 90, "API Gateway", ["contact form, payment notice"], "#ede7f6", "#5e35b1")
line([(210, 330), (210, 430)], "#37474f", 2.2, label="sign in", lpos=(222, 385))
line([(590, 330), (590, 430)], "#e65100", 3, label="queries and mutations", lpos=(602, 385))
line([(1150, 330), (1150, 370), (752, 370), (752, 430)], "#e65100", 2.2)
line([(740, 330), (740, 350), (970, 350), (970, 430)], "#5e35b1", 2.2, label="contact form", lpos=(982, 405))

box(1490, 240, 160, 90, "PayHere", ["payments"], "#fff", "#78909c")
box(1490, 430, 160, 90, "Text.lk", ["SMS"], "#fff", "#78909c")
line([(700, 240), (700, 218), (1455, 218), (1455, 285), (1490, 285)], "#5e35b1", 2.2, label="checkout", lpos=(1280, 214), anchor="middle")
line([(1650, 285), (1662, 285), (1662, 560), (1100, 560), (1100, 520)], "#5e35b1", 2.2, label="verified payment notice", lpos=(1350, 553), anchor="middle")

box(60, 610, 1360, 56, "Lambda functions", ["listings, search, accounts, reviews, favourites, promotions, payments, notifications, moderation, scheduled expiry"], "#fff", "#f9a825")
line([(590, 520), (590, 610)], "#e65100", 3)
line([(970, 520), (970, 610)], "#5e35b1", 2.4)
line([(320, 520), (320, 610)], "#37474f", 2, dash="6 4", label="auth triggers", lpos=(332, 560))

box(60, 760, 310, 90, "Aurora DSQL", ["listings, users, reviews"], "#c8e6c9", "#43a047")
box(420, 760, 310, 90, "S3 and CloudFront", ["listing photos and video"], "#e0f7fa", "#00838f")
box(780, 760, 280, 90, "EventBridge", ["hourly expiry jobs"], "#f3e5f5", "#8e24aa")
box(1110, 760, 300, 90, "SES", ["email"], "#ffe0b2", "#e65100")
line([(215, 666), (215, 760)], "#2e7d32", 2.6, label="read and write", lpos=(227, 710))
line([(575, 666), (575, 760)], "#00838f", 2.6, label="signed upload URLs", lpos=(587, 710))
line([(920, 760), (920, 666)], "#8e24aa", 2.6, label="triggers", lpos=(932, 710))
line([(1260, 666), (1260, 760)], "#e65100", 2.4, label="email", lpos=(1272, 710))
line([(1420, 638), (1570, 638), (1570, 520)], "#37474f", 2.2, label="SMS", lpos=(1510, 630))
add(f'<path d="M60,345 L42,345 L42,800 " fill="none" stroke="none"/>')
add('<text x="30" y="915" font-size="13" fill="#37474f">Photos and video upload from the browser straight to S3 with signed URLs. GitHub Actions and AWS CDK deploy each environment.</text>')
add("</svg>")
open("../../public/projects/yakadaheena-architecture.svg", "w").write("\n".join(o))
