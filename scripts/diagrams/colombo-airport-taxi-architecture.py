"""Colombo Airport Taxi high-level application architecture (layered view).
Hand-placed SVG so every layer is a clean horizontal band. Render with:
  python3 dreammeets-app-architecture.py && rsvg-convert -w 3400 out.svg -o out.png
"""
import html, sys

W, H = 1700, 1130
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

colors = ["#37474f", "#e65100", "#5e35b1", "#2e7d32", "#8e24aa", "#9e9e9e"]
add(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" font-family="{FONT}">')
add("<defs>" + "".join(
    f'<marker id="a-{c[1:]}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">'
    f'<path d="M0,0 L10,5 L0,10 z" fill="{c}"/></marker>' for c in colors) + "</defs>")
add(f'<rect width="{W}" height="{H}" fill="#fff"/>')
add(f'<text x="{W/2}" y="38" font-size="28" font-weight="700" text-anchor="middle" fill="#212121">Colombo Airport Taxi: full application architecture</text>')
add(f'<text x="{W/2}" y="60" font-size="14" text-anchor="middle" fill="#607d8b">Customer website, admin panel and serverless backend on AWS</text>')

# ---- bands
band(30, 80, 1410, 100, "1  People", "#f5f5f5", "#9e9e9e")
band(30, 200, 1410, 160, "2  Frontend: two Next.js apps", "#e3f2fd", "#1e88e5")
band(30, 390, 1410, 150, "3  Integration layer", "#fff3e0", "#fb8c00")
band(30, 570, 1410, 215, "4  Backend: serverless", "#fff8e1", "#f9a825")
band(30, 815, 1410, 170, "5  Data and async", "#e8f5e9", "#43a047")
band(1470, 200, 200, 340, "External", "#eceff1", "#78909c")

# ---- people
box(60, 112, 300, 56, "Visitor", ["blog, route pages, vehicle search"])
box(400, 112, 300, 56, "Passenger", ["quote, book, pay, receipts"])
box(740, 112, 330, 56, "Admin and Super Admin", ["vehicles, pricing, trips, users"])
line([(330, 168), (330, 240)], "#9e9e9e", 2, label="book online", lpos=(342, 194))
line([(1000, 168), (1000, 240)], "#9e9e9e", 2, label="manage the business", lpos=(1012, 194))

# ---- frontend
box(60, 240, 320, 90, "Customer website", ["Next.js 16, React 19, Tailwind 4", "booking flow, SEO pages, PDF receipts"], "#fff", "#1e88e5")
box(420, 240, 320, 90, "Amplify v6 client", ["auth session and tokens", "GraphQL calls, TanStack Query cache"], "#fff", "#1e88e5")
box(780, 240, 320, 90, "Admin panel", ["Next.js 15, React 18, Recharts", "dashboard, geo pricing, trips, vehicles"], "#fff", "#1e88e5")
line([(380, 285), (420, 285)], "#37474f", 2.2)
line([(780, 285), (740, 285)], "#37474f", 2.2)

# ---- integration
box(60, 430, 320, 90, "Cognito", ["user pool: email and Google sign-in", "roles: user, admin, super admin"], "#fce4ec", "#d81b60")
box(420, 430, 320, 90, "AppSync GraphQL API", ["one typed contract for both apps", "auth: signed-in user or API key"], "#ffe0b2", "#e65100")
box(780, 430, 320, 90, "S3 image upload", ["pre-signed URL, direct from the browser"], "#e8f5e9", "#43a047")
box(1140, 430, 280, 90, "REST webhook", ["API Gateway, payment results only"], "#ede7f6", "#5e35b1")

line([(500, 330), (500, 352), (220, 352), (220, 430)], "#37474f", 2.2, label="sign in, tokens", lpos=(232, 346))
line([(580, 330), (580, 430)], "#e65100", 3.2, label="GraphQL queries and mutations", lpos=(592, 385), lcolor="#e65100")
line([(940, 330), (940, 430)], "#37474f", 2.2, label="vehicle photos", lpos=(952, 385))

# ---- external
box(1490, 240, 160, 90, "Google Maps", ["address search,", "maps, area drawing"], "#fff", "#78909c")
box(1490, 385, 160, 90, "Stripe and PayPal", ["card and PayPal", "checkout"], "#fff", "#78909c")
line([(370, 240), (370, 212), (1660, 212), (1660, 430), (1650, 430)], "#5e35b1", 2.2, label="checkout form", lpos=(640, 232), lcolor="#5e35b1")
line([(1560, 475), (1560, 485), (1420, 485)], "#5e35b1", 2.2, label="payment result", lpos=(1490, 505), lcolor="#5e35b1", anchor="middle")

# ---- backend domains
dx = [50 + i*235 for i in range(6)]
names = [
    (["Users and roles"], ["accounts, admin", "role management"]),
    (["Vehicles", "and images"], ["fleet, photos,", "capacity"]),
    (["Geo areas", "and pricing"], ["map areas, price rules,", "hourly packages"]),
    (["Trips", "and bookings"], ["quotes, one-way,", "return, hourly"]),
    (["Settings", "and reviews"], ["platform settings,", "cached Google reviews"]),
    (["Payments"], ["payment intents,", "webhook handling"]),
]
for x, (t, l) in zip(dx, names):
    box(x, 635, 215, 90, t, l, "#fff", "#f9a825")
box(50, 738, 1390, 36, "Cross-cutting: role-based access · four environments (DEV, SQA, UAT, PRD) · structured logging", [], "#fffde7", "#f9a825", dashed=True)
line([(580, 520), (580, 612)], "#e65100", 3.2, arrow=False)
add('<path d="M157.5,612 L1332.5,612" stroke="#e65100" stroke-width="3.2" fill="none"/>')
for x in dx:
    line([(x+107.5, 612), (x+107.5, 635)], "#e65100", 2.4)
add('<text x="600" y="604" font-size="12.5" font-weight="600" fill="#e65100" stroke="#fff" stroke-width="4" paint-order="stroke">one Lambda function group per domain</text>')
line([(1385, 520), (1385, 635)], "#5e35b1", 2.4)
line([(220, 520), (220, 553), (157, 553), (157, 635)], "#37474f", 2, dash="6 4", label="sign-up triggers", lpos=(235, 548))

# ---- data
box(60, 855, 320, 90, "DynamoDB main table", ["single-table design,", "5 secondary indexes"], "#c8e6c9", "#43a047")
box(420, 855, 320, 90, "Stream consumers", ["booking emails, running totals"], "#ffe0b2", "#e65100")
box(780, 855, 320, 90, "Aggregation table", ["dashboard totals by day,", "driver and vehicle"], "#c8e6c9", "#43a047")
box(1140, 855, 130, 90, "SES", ["email"], "#f8bbd0", "#c2185b")
box(1290, 855, 130, 90, "EventBridge", ["daily reviews", "refresh"], "#f3e5f5", "#8e24aa")

line([(330, 785), (330, 855)], "#2e7d32", 2.6, label="read and write", lpos=(342, 826), lcolor="#2e7d32")
line([(380, 900), (420, 900)], "#8e24aa", 2.6)
add('<text x="400" y="893" font-size="11.5" font-weight="600" fill="#8e24aa" text-anchor="middle" stroke="#fff" stroke-width="4" paint-order="stroke">stream</text>')
line([(740, 900), (780, 900)], "#2e7d32", 2.6)
line([(580, 945), (580, 968), (1205, 968), (1205, 945)], "#37474f", 2.2, label="booking emails", lpos=(890, 962), anchor="middle")

# ---- legend
lx, ly = 30, 1010
add(f'<rect x="{lx}" y="{ly}" width="1640" height="96" rx="12" fill="#fafafa" stroke="#cfd8dc"/>')
add(f'<text x="{lx+18}" y="{ly+26}" font-size="14" font-weight="700" fill="#263238">How to read it</text>')
items = [("#e65100", None, "GraphQL path: both apps read and write through one AppSync API"),
         ("#5e35b1", None, "Payments: browser checkout, result returns by signed webhook"),
         ("#8e24aa", None, "Change stream and scheduled jobs"),
         ("#2e7d32", None, "Data reads and writes")]
pos = [(48, 52), (48, 76), (700, 52), (700, 76)]
for (c, d, t), (x, y) in zip(items, pos):
    da = f' stroke-dasharray="{d}"' if d else ""
    add(f'<path d="M{x},{ly+y-4} L{x+34},{ly+y-4}" stroke="{c}" stroke-width="3"{da}/>')
    add(f'<text x="{x+44}" y="{ly+y}" font-size="12.5" fill="#37474f">{esc(t)}</text>')
add("</svg>")
open("../../public/projects/colombo-airport-taxi-architecture.svg", "w").write("\n".join(o))
print("ok")
