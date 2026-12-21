"""Raintree component library AWS-style architecture diagram (python 'diagrams' + Graphviz).

Scope: the @raintreeinc/raintree-ui component library only. Same approach as musicbuff-aws.py:
Graphviz 'neato' with hand-pinned node positions, group box / title / edge labels as plain nodes
at fixed coordinates. All coordinates are in inches; y grows upwards.

Run (from this folder, using a venv that has `diagrams`):
  python raintree-component-library-aws.py && rsvg-convert -w 3400 raintree-component-library-aws.svg -o raintree-component-library-aws.png
"""
from diagrams import Diagram, Edge, Node
from diagrams.aws.devtools import Codeartifact
from diagrams.aws.management import Cloudformation
from diagrams.aws.storage import S3
from diagrams.aws.general import Client, InternetAlt2 as Cloud
from diagrams.onprem.vcs import Github

OUT = "raintree-component-library-aws"
F = {"fontsize": "14", "fontname": "Helvetica"}
DARK, ORANGE = "#37474f", "#ec7211"
SOLID = {"color": DARK, "penwidth": "1.8"}
SETUP = {"color": ORANGE, "style": "dashed", "penwidth": "2"}

C = [1.4, 6.0, 10.6, 15.2, 19.8]
R_LIB, R_SB = 8.2, 4.9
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
    "gh": (C[0], R_LIB), "ca": (C[2], R_LIB), "apps": (C[4], R_LIB),
    "cdk": (C[0], R_SB), "sb": (C[2], R_SB), "devs": (C[4], R_SB),
}
CX = (C[0] + C[4]) / 2 * SX
for fmt in ("png", "svg"):
    with Diagram("Raintree: UI component library on AWS", filename=OUT,
                 outformat=fmt, show=False, graph_attr=graph_attr, node_attr=F, edge_attr=SOLID) as d:
        d.dot.node("sp", "", shape="point", style="invis", **at(CX, 10.1, True))
        box(d, "Component library: @raintreeinc/raintree-ui", "#e3f2fd", *around(*P.values(), pad=0.45))
        gh = Github("GitHub Actions\nreusable publish workflow", **at(*P["gh"]))
        ca = Codeartifact("CodeArtifact\nprivate npm registry", **at(*P["ca"]))
        apps = Client("Consuming apps\n(npm dependency)", **at(*P["apps"]))
        cdk = Cloudformation("AWS CDK\n(registry and Storybook)", **at(*P["cdk"]))
        sb = S3("S3\nStorybook static site", **at(*P["sb"]))
        devs = Client("Developers and designers\n(browse components)", **at(*P["devs"]))
        gh >> ca;                          text(d, 8.2, 8.5, "npm publish")
        ca >> apps;                        text(d, 15.2, 8.5, "npm install")
        gh >> Edge(**SETUP) >> cdk;        text(d, 2.6, 6.5, "build and\ndeploy", color=ORANGE)
        cdk >> Edge(**SETUP) >> sb;        text(d, 8.2, 5.2, "deploy", color=ORANGE)
        cdk >> Edge(**SETUP) >> ca;        text(d, 8.2, 6.9, "provisions registry", color=ORANGE)
        sb >> devs;                        text(d, 15.2, 5.2, "view")
        lx, ly = 20.5, 2.0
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
