"""Musicbuff AWS-style architecture diagram (python 'diagrams' + Graphviz).

Same approach as colombo-airport-taxi-aws.py: Graphviz 'neato' with hand-pinned node
positions, group boxes / titles / edge labels as plain nodes at fixed coordinates.
All coordinates are in inches; y grows upwards.

Run (from this folder, using a venv that has `diagrams`):
  python musicbuff-aws.py && rsvg-convert -w 3400 musicbuff-aws.svg -o musicbuff-aws.png
"""
from diagrams import Diagram, Edge, Node
from diagrams.aws.network import APIGateway, CloudFront
from diagrams.aws.security import Cognito
from diagrams.aws.mobile import Appsync
from diagrams.aws.compute import Lambda
from diagrams.aws.database import Dynamodb
from diagrams.aws.integration import Eventbridge, SQS
from diagrams.aws.media import ElementalMedialive, ElementalMediapackage, ElementalMediatailor
from diagrams.aws.storage import S3
from diagrams.aws.general import Client, InternetAlt2 as Cloud
from diagrams.onprem.vcs import Github

OUT = "musicbuff-aws"
F = {"fontsize": "14", "fontname": "Helvetica"}
DARK, ORANGE = "#37474f", "#ec7211"
SOLID = {"color": DARK, "penwidth": "1.8"}
SETUP = {"color": ORANGE, "style": "dashed", "penwidth": "2"}

# Grid: six columns, bottom media rows, plus a strip for delivery.
C = [1.4, 6.0, 10.6, 15.2, 19.8, 24.4]
R_TOP, R_MID, R_BOT, R_DRM, R_OPS = 9.4, 6.2, 2.2, -1.2, -4.4
SX = 1.3
NW, NH = 1.4, 1.9

graph_attr = {"layout": "neato", "overlap": "true", "splines": "false",
              "outputorder": "nodesfirst", "fontsize": "34", "fontname": "Helvetica-Bold",
              "labelloc": "t", "pad": "0.3", "dpi": "100", "bgcolor": "white"}


def at(x, y, absolute=False):
    return {"pos": f"{x if absolute else x * SX},{y}!"}


def text(d, x, y, label, color=DARK, size="14", bold=False, absolute=False):
    d.dot.node(f"t{len(d.dot.body)}", label, shape="plaintext", fontcolor=color, fontsize=size,
               fontname="Helvetica-Bold" if bold else "Helvetica", width="0", height="0",
               margin="0", **at(x, y, absolute))


def box(d, title, bg, x0, y0, x1, y1, right=False, dx=0.0):
    d.dot.node(f"b{len(d.dot.body)}", "", shape="box", style="rounded,filled", fillcolor=bg,
               color="#90a4ae", width=str(x1 - x0), height=str(y1 - y0), fixedsize="true",
               **at((x0 + x1) / 2, (y0 + y1) / 2, absolute=True))
    half = len(title) * 0.068
    tx = x1 - 0.15 - half if right else x0 + 0.15 + half + dx
    text(d, tx, y1 - 0.25, title, size="18", bold=True, absolute=True)


def around(*pts, top=0.45, pad=0.3, padx=None):
    padx = pad if padx is None else padx
    xs = [p[0] * SX for p in pts]
    ys = [p[1] for p in pts]
    return (min(xs) - NW / 2 - padx, min(ys) - NH / 2 - pad + 0.1,
            max(xs) + NW / 2 + padx, max(ys) + NH / 2 + top)


def waypoint(d, x, y, absolute=False):
    return Node("", shape="point", width="0.01", height="0.01", fixedsize="true",
                color=DARK, **at(x, y, absolute))


P = {
    "admin": (C[0], R_TOP), "gql": (C[1], R_TOP), "ddb": (C[2], R_TOP),
    "cog": (C[3], R_TOP), "evb": (C[4], R_TOP), "sqs": (C[5], R_TOP),
    "fan": (C[0], R_MID), "ws": (C[1], R_MID), "fn": (C[2], R_MID),
    "http": (C[3], R_MID), "stripe": (C[4], R_MID),
    "cf": (C[0], R_BOT), "tailor": (C[1], R_BOT), "pkg": (C[2], R_BOT), "ml": (C[3], R_BOT),
    "s3": (C[0], R_DRM), "axinom": (C[2], R_DRM),
    "gh": (C[0], R_OPS),
}
CX = (C[0] + C[5]) / 2 * SX
for fmt in ("png", "svg"):
    with Diagram("Musicbuff: live-music streaming and ticketing on AWS", filename=OUT, outformat=fmt,
                 show=False, graph_attr=graph_attr, node_attr=F, edge_attr=SOLID) as d:
        d.dot.node("sp", "", shape="point", style="invis", **at(CX, 10.75, True))
        box(d, "Clients", "#e3f2fd", *around(P["admin"], P["fan"], pad=0.45), right=True)
        box(d, "API layer", "#ede7f6", *around(P["gql"], P["ws"], pad=0.45))
        box(d, "Compute", "#fff8e1", *around(P["fn"], pad=0.65, padx=1.15))
        box(d, "Data", "#e8f5e9", *around(P["ddb"], pad=0.45, padx=0.9))
        box(d, "Identity", "#fce4ec", *around(P["cog"], pad=0.45, padx=0.9))
        box(d, "Eventing and queues", "#f3e5f5", *around(P["evb"], P["sqs"], pad=0.45))
        box(d, "Payments", "#e0f7fa", *around(P["http"], P["stripe"], pad=0.45))
        box(d, "Live streaming, DRM and storage", "#fff3e0",
            *around(P["cf"], P["ml"], P["s3"], P["axinom"], pad=0.45), dx=1.4)
        box(d, "Delivery", "#eceff1", 0.5, R_OPS - 1.15, 33.0, R_OPS + 1.25)
        admin = Client("Artist / admin console\nNext.js 15, static site", **at(*P["admin"]))
        fan = Client("Fan site\nNext.js 15, static site", **at(*P["fan"]))
        gql = Appsync("AppSync GraphQL\nCognito or guest auth", **at(*P["gql"]))
        ws = APIGateway("API Gateway WebSocket\n(live and direct chat)", **at(*P["ws"]))
        fn = Lambda("Lambda functions\n(events, tickets, users,\nchat, payments, media)", **at(*P["fn"]))
        ddb = Dynamodb("DynamoDB\nsingle table", **at(*P["ddb"]))
        cog = Cognito("Cognito user pool\n+ guest identity pool", **at(*P["cog"]))
        evb = Eventbridge("EventBridge\nschedules and rules", **at(*P["evb"]))
        sqs = SQS("SQS FIFO\n(notifications)", **at(*P["sqs"]))
        http = APIGateway("API Gateway HTTP\n(webhooks, DRM keys)", **at(*P["http"]))
        stripe = Cloud("Stripe + Stripe Connect\n(external)", **at(*P["stripe"]))
        cf = CloudFront("CloudFront\n(sites and playback)", **at(*P["cf"]))
        tailor = ElementalMediatailor("MediaTailor", **at(*P["tailor"]))
        pkg = ElementalMediapackage("MediaPackage V2", **at(*P["pkg"]))
        ml = ElementalMedialive("MediaLive\n(live channel)", **at(*P["ml"]))
        s3 = S3("S3\n(sites and media assets)", **at(*P["s3"]))
        axinom = Cloud("Axinom DRM\n(SPEKE, external)", **at(*P["axinom"]))
        gh = Github("GitHub Actions", **at(*P["gh"]))
        # Runtime requests
        admin >> gql;                     text(d, 3.7, 9.7, "GraphQL")
        fan >> gql;                       text(d, 4.1, 7.3, "GraphQL")
        fan >> Edge(dir="both") >> ws;    text(d, 3.7, 6.5, "live chat")
        gql >> fn;                        text(d, 8.0, 8.4, "resolve")
        ws >> fn;                         text(d, 8.3, 6.5, "chat routes")
        fn >> Edge(dir="both") >> ddb;    text(d, 11.55, 7.8, "read / write")
        fn >> cog;                        text(d, 12.9, 8.3, "sign-up\ntriggers")
        evb >> fn;                        text(d, 18.0, 8.1, "scheduled jobs")
        evb >> sqs;                       text(d, 22.1, 9.75, "reminders")
        stripe >> http;                   text(d, 17.5, 6.5, "webhooks")
        http >> fn;                       text(d, 12.9, 6.5, "verify and record")
        wp = waypoint(d, C[3], 4.5)
        fn >> Edge(arrowhead="none") >> wp
        wp >> stripe;                     text(d, 17.9, 4.25, "checkout, subscriptions,\npayouts")
        fn >> ml;                         text(d, 11.4, 3.9, "provision and\nstart channel")
        ml >> pkg;                        text(d, 12.9, 2.5, "live stream")
        pkg >> tailor;                    text(d, 8.3, 2.5, "origin")
        tailor >> cf;                     text(d, 3.7, 2.5, "manifests")
        cf >> fan;                        text(d, 2.1, 4.2, "playback")
        pkg >> Edge(dir="both") >> axinom; text(d, 11.6, 0.5, "SPEKE keys")
        s3 >> cf;                         text(d, 2.1, 0.5, "assets")
        # Deploy
        gh >> Edge(**SETUP) >> s3;        text(d, 2.5, -2.75, "deploy", color=ORANGE)
        text(d, 15.3, R_OPS, "Fan site, admin console and backend ship through GitHub Actions workflows", size="14")
        lx, ly = 28.6, -4.1
        d.dot.node("lg", "", shape="box", style="rounded", color="#90a4ae", width="2.7",
                   height="0.85", fixedsize="true", **at(lx + 1.15, ly - 0.2, True))
        a1, a2 = waypoint(d, lx, ly, True), waypoint(d, lx + 0.7, ly, True)
        b1, b2 = waypoint(d, lx, ly - 0.4, True), waypoint(d, lx + 0.7, ly - 0.4, True)
        a1 >> a2
        b1 >> Edge(**SETUP) >> b2
        text(d, lx + 1.6, ly, "runtime request", size="13", absolute=True)
        text(d, lx + 1.55, ly - 0.4, "deploy / setup", color=ORANGE, size="13", absolute=True)
import base64, re
svg = open(OUT + ".svg", encoding="utf-8").read()
def _embed(m):
    data = base64.b64encode(open(m.group(1), "rb").read()).decode()
    return 'xlink:href="data:image/png;base64,' + data + '"'
svg = re.sub(r'xlink:href="(/[^"]+\.png)"', _embed, svg)
open(OUT + ".svg", "w", encoding="utf-8").write(svg)
