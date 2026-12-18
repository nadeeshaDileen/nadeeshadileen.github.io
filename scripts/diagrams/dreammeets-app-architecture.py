"""DreamMeets high-level application architecture (layered view).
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
add(f'<text x="{W/2}" y="38" font-size="28" font-weight="700" text-anchor="middle" fill="#212121">DreamMeets: full application architecture</text>')
add(f'<text x="{W/2}" y="60" font-size="14" text-anchor="middle" fill="#607d8b">Frontend, integration layer and serverless backend on AWS</text>')

# ---- bands
band(30, 80, 1410, 100, "1  People", "#f5f5f5", "#9e9e9e")
band(30, 200, 1410, 160, "2  Frontend: Next.js web app", "#e3f2fd", "#1e88e5")
band(30, 390, 1410, 150, "3  Integration layer", "#fff3e0", "#fb8c00")
band(30, 570, 1410, 215, "4  Backend: serverless", "#fff8e1", "#f9a825")
band(30, 815, 1410, 170, "5  Data and async", "#e8f5e9", "#43a047")
band(1470, 200, 200, 340, "External", "#eceff1", "#78909c")

# ---- people
px = [60, 400, 740, 1080]
box(px[0], 112, 300, 56, "Guest", ["browse people, view availability"])
box(px[1], 112, 300, 56, "Fan", ["request, pay, subscribe, review"])
box(px[2], 112, 300, 56, "Dream Person and team", ["slots, approvals, meetups"])
box(px[3], 112, 330, 56, "Platform team", ["verification, request pipeline, settings"])
line([(330, 168), (330, 240)], "#9e9e9e", 2, label="use the web app", lpos=(342, 194))

# ---- frontend (columns A 60-380, B 420-740, C 780-1100)
box(60, 240, 320, 90, "Pages and features", ["App Router, React 19, TypeScript", "Tailwind v4, Radix / shadcn UI"], "#fff", "#1e88e5")
box(420, 240, 320, 90, "Query and mutation hooks", ["TanStack Query cache", "optimistic updates, cache reset on sign-out"], "#fff", "#1e88e5")
box(780, 240, 320, 90, "Amplify v6 client", ["auth session and tokens", "GraphQL calls, real-time subscriptions"], "#fff", "#1e88e5")
line([(380, 285), (420, 285)], "#37474f", 2.2)
line([(740, 285), (780, 285)], "#37474f", 2.2)

# ---- integration
box(60, 430, 320, 90, "S3 upload + CloudFront", ["presigned upload, public image reads"], "#e8f5e9", "#43a047")
box(420, 430, 320, 90, "Cognito", ["user pool: email sign-in, Google, SMS codes", "identity pool: guest access"], "#fce4ec", "#d81b60")
box(780, 430, 320, 90, "AppSync GraphQL API", ["single contract for every client", "auth: signed-in user, guest (IAM), API key"], "#ffe0b2", "#e65100")
box(1140, 430, 280, 90, "REST webhook", ["API Gateway, payment results only"], "#ede7f6", "#5e35b1")

line([(330, 330), (330, 430)], "#37474f", 2.2, label="photo upload", lpos=(342, 385))
line([(840, 330), (840, 352), (580, 352), (580, 430)], "#37474f", 2.2, label="sign in, tokens", lpos=(590, 346))
line([(1000, 330), (1000, 430)], "#e65100", 3.2, label="GraphQL queries and mutations", lpos=(1012, 385), lcolor="#e65100")
line([(900, 430), (900, 330)], "#e65100", 2.2, dash="7 5", label="real-time subscription", lpos=(888, 385), lcolor="#e65100", anchor="end")

# ---- external
box(1490, 240, 160, 90, "PayHere", ["hosted checkout", "payment gateway"], "#fff", "#78909c")
line([(370, 240), (370, 212), (1610, 212), (1610, 240)], "#5e35b1", 2.2, label="checkout form POST", lpos=(1000, 232), lcolor="#5e35b1")
line([(1610, 330), (1610, 475), (1420, 475)], "#5e35b1", 2.2, label="payment result", lpos=(1602, 408), lcolor="#5e35b1", anchor="end")

# ---- backend domains
dx = [50 + i*235 for i in range(6)]
names = [
    (["Profiles and", "organizations"], ["users, Dream People,", "teams and roles"]),
    (["Availability and", "meetup requests"], ["slots, shortlist,", "approval"]),
    (["Subscriptions"], ["free and premium", "plans"]),
    (["Verification and", "platform admin"], ["ID checks, queues,", "settings"]),
    (["Notifications"], ["in-app and", "email alerts"]),
    (["Meetups and", "payments"], ["booking lifecycle,", "payment deadlines"]),
]
for x, (t, l) in zip(dx, names):
    box(x, 635, 215, 90, t, l, "#fff", "#f9a825")
box(50, 738, 1390, 36, "Cross-cutting: role and permission checks · booking state machines · audit trail · domain events", [], "#fffde7", "#f9a825", dashed=True)
# AppSync -> bus -> domains
line([(940, 520), (940, 612)], "#e65100", 3.2, arrow=False)
add('<path d="M157.5,612 L1332.5,612" stroke="#e65100" stroke-width="3.2" fill="none"/>')
for x in dx:
    line([(x+107.5, 612), (x+107.5, 635)], "#e65100", 2.4)
add('<text x="948" y="604" font-size="12.5" font-weight="600" fill="#e65100" stroke="#fff" stroke-width="4" paint-order="stroke">resolved by field name, one Lambda per domain</text>')
# webhook -> payments
line([(1385, 520), (1385, 635)], "#5e35b1", 2.4)
# cognito -> profiles (post-confirmation)
line([(470, 520), (470, 553), (157, 553), (157, 635)], "#37474f", 2, dash="6 4", label="post-confirmation trigger", lpos=(165, 567))

# ---- data
box(60, 855, 320, 90, "DynamoDB", ["single-table design"], "#c8e6c9", "#43a047")
box(420, 855, 320, 90, "EventBridge", ["event bus + one-time schedules"], "#f3e5f5", "#8e24aa")
box(780, 855, 320, 90, "Event consumers and jobs", ["notifications, payment deadlines,", "daily subscription expiry"], "#ffe0b2", "#e65100")
box(1140, 855, 130, 90, "SES", ["email"], "#f8bbd0", "#c2185b")
box(1290, 855, 130, 90, "CloudWatch", ["alarms, SNS,", "Slack alert"], "#f8bbd0", "#c2185b")

line([(330, 785), (330, 855)], "#2e7d32", 2.6, label="read and write", lpos=(342, 826), lcolor="#2e7d32")
line([(580, 785), (580, 855)], "#8e24aa", 2.6, label="domain events, schedules", lpos=(592, 826), lcolor="#8e24aa")
line([(1205, 785), (1205, 855)], "#37474f", 2.2, label="email", lpos=(1215, 826))
line([(740, 900), (780, 900)], "#8e24aa", 2.6)
line([(940, 945), (940, 968), (220, 968), (220, 945)], "#2e7d32", 2.2, label="save notifications", lpos=(580, 962), lcolor="#2e7d32", anchor="middle")
# consumers -> AppSync publish (dashed, around the right edge)
line([(1060, 855), (1060, 835), (1455, 835), (1455, 535), (1060, 535), (1060, 520)], "#e65100", 2.2, dash="7 5",
     label="publish notification", lpos=(1463, 700), lcolor="#e65100", anchor="start")

# ---- legend
lx, ly = 30, 1010
add(f'<rect x="{lx}" y="{ly}" width="1640" height="96" rx="12" fill="#fafafa" stroke="#cfd8dc"/>')
add(f'<text x="{lx+18}" y="{ly+26}" font-size="14" font-weight="700" fill="#263238">How to read it</text>')
items = [("#e65100", None, "GraphQL path: every screen reads and writes through one AppSync API"),
         ("#5e35b1", None, "Payments: browser form to PayHere, result returns by signed webhook"),
         ("#e65100", "7 5", "Real-time path: backend events pushed back to the browser"),
         ("#2e7d32", None, "Data reads and writes"),
         ("#8e24aa", None, "Events and scheduled jobs")]
pos = [(48, 52), (48, 76), (700, 52), (700, 76), (1160, 52)]
for (c, d, t), (x, y) in zip(items, pos):
    da = f' stroke-dasharray="{d}"' if d else ""
    add(f'<path d="M{x},{ly+y-4} L{x+34},{ly+y-4}" stroke="{c}" stroke-width="3"{da}/>')
    add(f'<text x="{x+44}" y="{ly+y}" font-size="12.5" fill="#37474f">{esc(t)}</text>')
add("</svg>")
open("../../public/projects/dreammeets-app-architecture.svg", "w").write("\n".join(o))
print("ok")
