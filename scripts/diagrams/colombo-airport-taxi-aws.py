"""Colombo Airport Taxi AWS-style architecture diagram (python 'diagrams' + Graphviz).

Layout is pinned by hand (Graphviz 'neato' engine with fixed node positions) so the
picture stays wide (about 2:1) and no label sits on a line or a group title.
Group boxes, group titles and edge labels are plain Graphviz nodes placed at
fixed coordinates. All coordinates are in inches; y grows upwards.
"""
from diagrams import Diagram, Edge, Node
from diagrams.aws.network import APIGateway, CloudFront
from diagrams.aws.security import Cognito
from diagrams.aws.mobile import Appsync
from diagrams.aws.compute import Lambda
from diagrams.aws.database import Dynamodb
from diagrams.aws.integration import Eventbridge, SNS
from diagrams.aws.engagement import SES
from diagrams.aws.storage import S3
from diagrams.aws.management import Cloudwatch, Cloudformation
from diagrams.aws.general import Client, InternetAlt2 as Cloud
from diagrams.onprem.vcs import Github

OUT = "colombo-airport-taxi-aws"
F = {"fontsize": "14", "fontname": "Helvetica"}
DARK, ORANGE = "#37474f", "#ec7211"
SOLID = {"color": DARK, "penwidth": "1.8"}
SETUP = {"color": ORANGE, "style": "dashed", "penwidth": "2"}

# Grid: five columns, three rows plus a bottom strip for delivery and ops.
C = [1.4, 6.0, 10.6, 15.2, 19.8]
R_TOP, R_MID, R_BOT, R_OPS = 9.4, 6.2, 2.2, -0.75
SX = 1.3                   # stretch x so the picture is about 2:1
NW, NH = 1.4, 1.9          # diagrams' default node box (icon + caption)

graph_attr = {"layout": "neato", "overlap": "true", "splines": "false",
              "outputorder": "nodesfirst", "fontsize": "34", "fontname": "Helvetica-Bold",
              "labelloc": "t", "pad": "0.3", "dpi": "100", "bgcolor": "white"}


def at(x, y, absolute=False):
    """Pinned position. Layout x values are stretched by SX unless absolute."""
    return {"pos": f"{x if absolute else x * SX},{y}!"}


def text(d, x, y, label, color=DARK, size="14", bold=False, absolute=False):
    d.dot.node(f"t{len(d.dot.body)}", label, shape="plaintext", fontcolor=color, fontsize=size,
               fontname="Helvetica-Bold" if bold else "Helvetica", width="0", height="0",
               margin="0", **at(x, y, absolute))


def box(d, title, bg, x0, y0, x1, y1, right=False):
    """Light group box with a bold title in its top-left (or top-right) corner."""
    d.dot.node(f"b{len(d.dot.body)}", "", shape="box", style="rounded,filled", fillcolor=bg,
               color="#90a4ae", width=str(x1 - x0), height=str(y1 - y0), fixedsize="true",
               **at((x0 + x1) / 2, (y0 + y1) / 2, absolute=True))
    half = len(title) * 0.068
    tx = x1 - 0.15 - half if right else x0 + 0.15 + half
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
    "admin": (C[0], R_TOP), "s3": (C[1], R_TOP), "cog": (C[2], R_TOP),
    "ddb": (C[3], R_TOP), "agg": (C[4], R_TOP),
    "web": (C[0], R_MID), "gql": (C[1], R_MID), "fn": (C[2], R_MID),
    "evt": (C[3], R_MID), "cons": (C[4], R_MID),
    "pay": (C[0], R_BOT), "rest": (C[1], R_BOT), "goo": (C[3], R_BOT), "ses": (C[4], R_BOT),
    "cdk": (8.3, R_OPS),
}
for fmt in ("png", "svg"):
    with Diagram("Colombo Airport Taxi: serverless architecture on AWS", filename=OUT, outformat=fmt,
                 show=False, graph_attr=graph_attr, node_attr=F, edge_attr=SOLID) as d:
        d.dot.node("sp", "", shape="point", style="invis", **at(10.6, 10.75))
        box(d, "Clients", "#e3f2fd", *around(P["admin"], P["web"], pad=0.45), right=True)
        box(d, "Storage and identity", "#fce4ec", *around(P["s3"], P["cog"]))
        box(d, "Data", "#e8f5e9", *around(P["ddb"], P["agg"], padx=0.9))
        box(d, "API", "#ede7f6", *around(P["gql"], P["rest"]))
        box(d, "Compute", "#fff8e1", *around(P["fn"], pad=0.65, padx=1.15))
        box(d, "Eventing", "#f3e5f5", *around(P["evt"], P["cons"], pad=0.45, padx=0.9))
        box(d, "Messaging", "#e0f7fa", *around(P["ses"], pad=0.45, padx=0.9))
        box(d, "Delivery and ops", "#fff3e0", 0.5, R_OPS - 1.15, 27.5, R_OPS + 1.25)
        admin = Client("Admin panel\nNext.js 15 / React", **at(*P["admin"]))
        web = Client("Customer website\nNext.js 16, on Amplify Hosting", **at(*P["web"]))
        s3 = S3("S3 images bucket\n(vehicle photos)", **at(*P["s3"]))
        cog = Cognito("Cognito user pool\n(email, Google) + roles", **at(*P["cog"]))
        ddb = Dynamodb("DynamoDB main table\nsingle table, 5 indexes", **at(*P["ddb"]))
        agg = Dynamodb("DynamoDB aggregation\ntable (dashboard totals)", **at(*P["agg"]))
        gql = Appsync("AppSync GraphQL\nuser / API key", **at(*P["gql"]))
        fn = Lambda("Lambda per domain: users, vehicles,\ngeo pricing, trips, payments,\nsettings, reviews, auth triggers", **at(*P["fn"]))
        evt = Eventbridge("EventBridge rule\n(every 24 hours)", **at(*P["evt"]))
        cons = Lambda("Lambda: stream consumers\n(booking emails, totals)", **at(*P["cons"]))
        pay = Cloud("Stripe and PayPal\n(external)", **at(*P["pay"]))
        rest = APIGateway("API Gateway REST\n(Stripe webhook only)", **at(*P["rest"]))
        goo = Cloud("Google Places reviews\n(external)", **at(*P["goo"]))
        ses = SES("SES email", **at(*P["ses"]))
        cdk = Cloudformation("AWS CDK (IaC)", **at(*P["cdk"]))
        # Runtime requests
        web >> cog;    text(d, 7.4, 7.8, "sign in\n(both apps)")
        admin >> s3;   text(d, 3.7, 9.8, "presigned PUT")
        web >> gql;    text(d, 3.7, 6.45, "GraphQL")
        admin >> gql;  text(d, 2.55, 8.45, "GraphQL")
        web >> pay;    text(d, 1.95, 4.1, "checkout")
        pay >> rest;   text(d, 3.7, 2.45, "notify")
        gql >> fn;     text(d, 8.3, 6.45, "resolve")
        rest >> fn;    text(d, 8.38, 3.55, "webhook")
        cog >> fn;     text(d, 11.5, 7.85, "sign-up\ntriggers")
        fn >> Edge(dir="both") >> ddb
        text(d, 12.62, 8.25, "read / write\n+ stream trigger")
        evt >> fn;     text(d, 12.9, 6.65, "daily reviews\nrefresh")
        fn >> goo;     text(d, 14.3, 4.05, "fetch reviews")
        ddb >> cons;   text(d, 17.9, 8.35, "change stream")
        cons >> agg;   text(d, 20.45, 7.9, "totals")
        cons >> ses;   text(d, 20.55, 4.3, "booking\nemails")
        # Deploy / setup
        cdk >> Edge(**SETUP) >> fn;   text(d, 8.4, 2.3, "provision\nstack", color=ORANGE)
        text(d, 15.3, R_OPS, "Four environments: DEV, SQA, UAT and PRD,\nwith per-environment secrets and config", size="14")
        lx, ly = 23.2, 0.25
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
