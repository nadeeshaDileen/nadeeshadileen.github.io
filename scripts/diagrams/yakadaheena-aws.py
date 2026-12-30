"""Yakadaheena AWS architecture (python 'diagrams' + Graphviz neato, pinned positions). Run from this folder."""
import base64, re
from diagrams import Diagram, Edge
from diagrams.aws.compute import Lambda
from diagrams.aws.database import Aurora
from diagrams.aws.engagement import SimpleEmailServiceSes
from diagrams.aws.general import Client, InternetAlt2
from diagrams.aws.integration import Eventbridge, SNS
from diagrams.aws.mobile import Appsync
from diagrams.aws.network import APIGateway, CloudFront
from diagrams.aws.security import Cognito
from diagrams.aws.storage import S3
from diagrams.onprem.vcs import Github

OUT = "../../public/projects/yakadaheena-aws"
G = {"layout": "neato", "overlap": "true", "splines": "false", "outputorder": "edgesfirst",
     "fontsize": "30", "fontname": "Helvetica-Bold", "labelloc": "t", "pad": "0.4", "dpi": "100", "bgcolor": "white"}
F = {"fontsize": "14", "fontname": "Helvetica"}
E = {"color": "#37474f", "penwidth": "1.8"}
DEPLOY = {"color": "#ec7211", "style": "dashed", "penwidth": "2"}

def at(x, y):
    return {"pos": f"{x},{y}!"}

for fmt in ("png", "svg"):
    with Diagram("Yakadaheena on AWS", filename=OUT, outformat=fmt, show=False,
                 graph_attr=G, node_attr=F, edge_attr=E) as d:
        def text(x, y, label, color="#37474f"):
            d.dot.node(f"t{len(d.dot.body)}", label, shape="box", style="filled", color="white",
                       fillcolor="white", fontcolor=color, fontsize="13", width="0", height="0",
                       margin="0.04", **at(x, y))
        admin = Client("Admin panel\nNext.js", **at(0, 10.5))
        web = Client("Public site\nNext.js", **at(0, 6))
        pay = InternetAlt2("PayHere", **at(0, 1.2))
        cog = Cognito("Cognito", **at(4.5, 9.8))
        gql = Appsync("AppSync GraphQL", **at(4.5, 6))
        rest = APIGateway("API Gateway", **at(4.5, 2.4))
        fn = Lambda("Lambda functions", **at(9, 6))
        evb = Eventbridge("EventBridge\nhourly expiry", **at(9, 10.2))
        gh = Github("GitHub Actions\n+ AWS CDK", **at(9, 1.2))
        db = Aurora("Aurora DSQL", **at(14, 10.2))
        s3 = S3("S3\nphotos and video", **at(14, 6.8))
        cf = CloudFront("CloudFront", **at(18, 6.8))
        ses = SimpleEmailServiceSes("SES email", **at(14, 3.8))
        sns = SNS("SNS admin alerts", **at(14, 1.0))
        sms = InternetAlt2("Text.lk SMS", **at(18, 10.2))

        admin >> gql
        web >> cog
        web >> gql
        web >> rest
        web >> pay
        text(-0.65, 3.6, "checkout")
        pay >> rest
        text(2.6, 1.25, "payment notice")
        cog >> Edge(style="dashed") >> fn
        text(7.3, 8.25, "triggers")
        gql >> fn
        rest >> fn
        evb >> fn
        fn >> db
        fn >> s3
        text(12.2, 6.2, "signed URLs")
        s3 >> cf
        fn >> ses
        fn >> sns
        fn >> sms
        gh >> Edge(**DEPLOY) >> fn
        text(9.55, 3.6, "deploy", "#ec7211")

svg = open(OUT + ".svg", encoding="utf-8").read()
svg = re.sub(r'xlink:href="(/[^"]+\.png)"', lambda m: 'xlink:href="data:image/png;base64,' +
             base64.b64encode(open(m.group(1), "rb").read()).decode() + '"', svg)
open(OUT + ".svg", "w", encoding="utf-8").write(svg)
