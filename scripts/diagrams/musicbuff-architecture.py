"""Musicbuff high-level application architecture (layered view).
Hand-placed SVG so every layer is a clean horizontal band. Render with:
  python3 musicbuff-architecture.py && rsvg-convert -w 3400 out.svg -o out.png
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

colors = ["#37474f", "#e65100", "#5e35b1", "#2e7d32", "#8e24aa", "#9e9e9e", "#00838f", "#3949ab"]
add(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" font-family="{FONT}">')
add("<defs>" + "".join(
    f'<marker id="a-{c[1:]}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">'
    f'<path d="M0,0 L10,5 L0,10 z" fill="{c}"/></marker>' for c in colors) + "</defs>")
add(f'<rect width="{W}" height="{H}" fill="#fff"/>')
add(f'<text x="{W/2}" y="38" font-size="28" font-weight="700" text-anchor="middle" fill="#212121">Musicbuff: full application architecture</text>')
add(f'<text x="{W/2}" y="60" font-size="14" text-anchor="middle" fill="#607d8b">Fan site, artist console and serverless media platform on AWS</text>')

# ---- bands
band(30, 80, 1410, 100, "1  People", "#f5f5f5", "#9e9e9e")
band(30, 200, 1410, 160, "2  Frontend: two Next.js apps", "#e3f2fd", "#1e88e5")
band(30, 390, 1410, 150, "3  Integration layer", "#fff3e0", "#fb8c00")
band(30, 570, 1410, 215, "4  Backend: serverless", "#fff8e1", "#f9a825")
band(30, 815, 1410, 170, "5  Data and media", "#e8f5e9", "#43a047")
band(1470, 200, 200, 340, "External", "#eceff1", "#78909c")

# ---- people
box(60, 112, 300, 56, "Guest", ["browse events and artists"])
box(400, 112, 300, 56, "Fan", ["tickets, live and VOD, chat, follow"])
box(740, 112, 330, 56, "Artist", ["create events, broadcast, payouts"])
line([(300, 168), (300, 240)], "#9e9e9e", 2, label="browse", lpos=(290, 194), anchor="end")
line([(550, 168), (550, 188), (350, 188), (350, 240)], "#9e9e9e", 2, label="watch, buy, chat", lpos=(562, 194))
line([(1000, 168), (1000, 240)], "#9e9e9e", 2, label="run events", lpos=(1012, 194))

# ---- frontend
box(60, 240, 320, 90, "Fan site", ["Next.js 15, React 19, Tailwind", "player, cart, checkout, chat"], "#fff", "#1e88e5")
box(420, 240, 320, 90, "Amplify v6 client", ["auth session, GraphQL, chat socket", "Redux, TanStack Query cache"], "#fff", "#1e88e5")
box(780, 240, 320, 90, "Artist console", ["Next.js 15, web broadcast", "events, payouts, Stripe onboarding"], "#fff", "#1e88e5")
line([(380, 285), (420, 285)], "#37474f", 2.2)
line([(780, 285), (740, 285)], "#37474f", 2.2)

# ---- integration
box(60, 430, 320, 90, "Cognito", ["user pool: email sign-in", "identity pool: guest access"], "#fce4ec", "#d81b60")
box(420, 430, 320, 90, "AppSync GraphQL API", ["one contract for both apps", "user and guest access, subscriptions"], "#ffe0b2", "#e65100")
box(780, 430, 320, 90, "WebSocket API", ["API Gateway, fan and artist chat"], "#e8eaf6", "#3949ab")
box(1140, 430, 280, 90, "REST webhook", ["API Gateway, Stripe events only"], "#ede7f6", "#5e35b1")

line([(440, 330), (440, 352), (220, 352), (220, 430)], "#37474f", 2.2, label="sign in, tokens", lpos=(232, 346))
line([(480, 330), (480, 430)], "#e65100", 3.2, label="GraphQL queries and mutations", lpos=(468, 380), lcolor="#e65100", anchor="end")
line([(600, 430), (600, 330)], "#e65100", 2.2, dash="7 5", label="live updates", lpos=(590, 378), lcolor="#e65100", anchor="end")
line([(700, 330), (700, 410), (940, 410), (940, 430)], "#3949ab", 2.2, label="chat (WebSocket)", lpos=(820, 403), lcolor="#3949ab", anchor="middle")

# ---- external
box(1490, 240, 160, 90, "Stripe", ["checkout, subscriptions,", "Connect payouts"], "#fff", "#78909c")
line([(372, 240), (372, 212), (1610, 212), (1610, 240)], "#5e35b1", 2.2, label="embedded checkout", lpos=(1300, 234), lcolor="#5e35b1", anchor="middle")
line([(1650, 300), (1662, 300), (1662, 480), (1420, 480)], "#5e35b1", 2.2, label="payment events", lpos=(1560, 500), lcolor="#5e35b1", anchor="middle")

# ---- backend domains
dx = [50 + i*231 for i in range(6)]
names = [
    (["Users and", "accounts"], ["profiles, follows,", "phone verification"]),
    (["Events and", "streaming"], ["event setup, stream", "lifecycle, VOD"]),
    (["Recommendations", "and search"], ["discovery, trending,", "similar events"]),
    (["Tickets and", "purchases"], ["cart, checkout,", "purchase records"]),
    (["Chat and", "notifications"], ["group and direct chat,", "in-app alerts"]),
    (["Payments and", "payouts"], ["wallets, subscriptions,", "artist revenue share"]),
]
for x, (t, l) in zip(dx, names):
    box(x, 635, 215, 90, t, l, "#fff", "#f9a825")
box(50, 738, 1370, 36, "Cross-cutting: account roles · single data store · structured logging", [], "#fffde7", "#f9a825", dashed=True)
line([(580, 520), (580, 612)], "#e65100", 3.2, arrow=False)
add('<path d="M157.5,612 L1312.5,612" stroke="#e65100" stroke-width="3.2" fill="none"/>')
for x in dx:
    line([(x+107.5, 612), (x+107.5, 635)], "#e65100", 2.4)
add('<text x="600" y="604" font-size="12.5" font-weight="600" fill="#e65100" stroke="#fff" stroke-width="4" paint-order="stroke">one Lambda function group per domain</text>')
line([(1385, 520), (1385, 635)], "#5e35b1", 2.4)
line([(1060, 520), (1060, 552), (1140, 552), (1140, 635)], "#3949ab", 2.4)
line([(250, 520), (250, 635)], "#37474f", 2, dash="6 4", label="sign-up trigger", lpos=(262, 552))

# ---- data
box(60, 855, 270, 90, "DynamoDB", ["single-table design"], "#c8e6c9", "#43a047")
box(350, 855, 320, 90, "Media pipeline", ["MediaLive, MediaPackage, MediaTailor,", "MediaConvert, CloudFront, S3, Axinom DRM"], "#e0f7fa", "#00838f")
box(690, 855, 270, 90, "EventBridge", ["event schedules,", "weekly revenue job"], "#f3e5f5", "#8e24aa")
box(980, 855, 270, 90, "Queues and consumers", ["SQS and SNS FIFO,", "notification fanout"], "#ffe0b2", "#e65100")

line([(300, 785), (300, 855)], "#2e7d32", 2.6, label="read and write", lpos=(312, 806), lcolor="#2e7d32")
line([(450, 785), (450, 855)], "#00838f", 2.6, label="provision, stream, record", lpos=(462, 806), lcolor="#00838f")
line([(830, 785), (830, 855)], "#8e24aa", 2.6, label="schedules", lpos=(842, 806), lcolor="#8e24aa")
line([(960, 900), (980, 900)], "#8e24aa", 2.6)
line([(1115, 785), (1115, 855)], "#37474f", 2.2, label="events", lpos=(1127, 806))
line([(1115, 945), (1115, 968), (200, 968), (200, 945)], "#2e7d32", 2.2, label="save notifications", lpos=(660, 962), lcolor="#2e7d32", anchor="middle")

# ---- legend
lx, ly = 30, 1010
add(f'<rect x="{lx}" y="{ly}" width="1640" height="96" rx="12" fill="#fafafa" stroke="#cfd8dc"/>')
add(f'<text x="{lx+18}" y="{ly+26}" font-size="14" font-weight="700" fill="#263238">How to read it</text>')
items = [("#e65100", None, "GraphQL path: both apps use one AppSync API, with live pushes back (dashed)"),
         ("#5e35b1", None, "Payments: embedded Stripe checkout, results return by signed webhook"),
         ("#3949ab", None, "Real-time chat over a WebSocket API"),
         ("#00838f", None, "Live and VOD media pipeline")]
pos = [(48, 52), (48, 76), (760, 52), (760, 76)]
for (c, d, t), (x, y) in zip(items, pos):
    da = f' stroke-dasharray="{d}"' if d else ""
    add(f'<path d="M{x},{ly+y-4} L{x+34},{ly+y-4}" stroke="{c}" stroke-width="3"{da}/>')
    add(f'<text x="{x+44}" y="{ly+y}" font-size="12.5" fill="#37474f">{esc(t)}</text>')
add("</svg>")
open("../../public/projects/musicbuff-architecture.svg", "w").write("\n".join(o))
print("ok")
