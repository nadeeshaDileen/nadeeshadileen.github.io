"""Raintree user management service AWS-style architecture diagram (python 'diagrams' + Graphviz).

Scope: the user management service only. Same approach as musicbuff-aws.py:
Graphviz 'neato' with hand-pinned node positions, group box / title / edge labels as plain nodes
at fixed coordinates. All coordinates are in inches; y grows upwards.

Run (from this folder, using a venv that has `diagrams`):
  python raintree-user-management-aws.py && rsvg-convert -w 3400 raintree-user-management-aws.svg -o raintree-user-management-aws.png
"""
from diagrams import Diagram, Edge, Node
from diagrams.aws.network import APIGateway
from diagrams.aws.compute import Lambda
from diagrams.aws.management import Cloudformation
from diagrams.aws.general import Client, InternetAlt2 as Cloud
from diagrams.onprem.monitoring import Datadog

OUT = "raintree-user-management-aws"
F = {"fontsize": "14", "fontname": "Helvetica"}
DARK, ORANGE = "#37474f", "#ec7211"
SOLID = {"color": DARK, "penwidth": "1.8"}
SETUP = {"color": ORANGE, "style": "dashed", "penwidth": "2"}

C = [1.4, 6.0, 10.6, 15.2, 19.8]
R_UMS, R_LOW = 6.0, 2.6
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
    "admin": (C[0], R_UMS), "gw": (C[1], R_UMS), "fn": (C[2], R_UMS), "auth0": (C[4], R_UMS),
    "cdk2": (C[0], R_LOW), "authz": (C[1], R_LOW), "dd": (C[3], R_LOW),
}
CX = (C[0] + C[4]) / 2 * SX
for fmt in ("png", "svg"):
    with Diagram("Raintree: user management service on AWS", filename=OUT,
                 outformat=fmt, show=False, graph_attr=graph_attr, node_attr=F, edge_attr=SOLID) as d:
        d.dot.node("sp", "", shape="point", style="invis", **at(CX, 7.8, True))
        box(d, "User management service", "#fff8e1", *around(*P.values(), pad=0.45))
        admin = Client("Admin tooling\n(REST callers)", **at(*P["admin"]))
        gw = APIGateway("API Gateway (REST)\ncustom domain, TLS 1.2+", **at(*P["gw"]))
        fn = Lambda("NestJS on Lambda\none function per resource", **at(*P["fn"]))
        auth0 = Cloud("Auth0 Management API\n(external, identity store)", **at(*P["auth0"]))
        cdk2 = Cloudformation("AWS CDK stack", **at(*P["cdk2"]))
        authz = Lambda("Lambda token authorizer\n(verifies bearer JWT)", **at(*P["authz"]))
        dd = Datadog("Datadog\ninstrumentation", **at(*P["dd"]))
        admin >> gw;                       text(d, 3.7, 6.35, "HTTPS")
        gw >> fn;                          text(d, 8.3, 6.35, "route by resource")
        fn >> auth0;                       text(d, 15.2, 6.35, "Management API")
        gw >> authz;                       text(d, 6.9, 4.4, "authorize")
        fn >> Edge(style="dashed", color=DARK, penwidth="1.8") >> dd; text(d, 14.3, 4.7, "traces and metrics")
        cdk2 >> Edge(**SETUP) >> gw;       text(d, 2.7, 4.3, "provisions", color=ORANGE)
        lx, ly = 20.5, 0.2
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
