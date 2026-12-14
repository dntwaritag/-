"""Rebuild public/cv.pdf from content/profile.yaml and featured projects. Needs: pip install reportlab pyyaml"""
import glob, yaml
from xml.sax.saxutils import escape as e
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle as S
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer

p = yaml.safe_load(open("content/profile.yaml"))
h1 = S("h1", fontName="Helvetica-Bold", fontSize=18, leading=22)
h2 = S("h2", fontName="Helvetica-Bold", fontSize=11.5, leading=14, spaceBefore=10, spaceAfter=4, textColor="#1f6f5f")
t = S("t", fontName="Helvetica", fontSize=9.5, leading=12.5)
b = S("b", parent=t, leftIndent=10, bulletIndent=2)

def link(u, label=None): return f'<link href="{e(u)}">{e(label or u.replace("https://", ""))}</link>'

story = [Paragraph(e(p["name"]), h1), Paragraph(e(p["title"]) + ", " + e(p["location"]), t),
         Paragraph(" | ".join([link("mailto:" + p["email"], p["email"]), link(p["github"]), link(p["linkedin"], "LinkedIn")]), t),
         Spacer(1, 6), Paragraph(e(p["statement"]), t), Paragraph("Education", h2)]
for x in p["education"]:
    story.append(Paragraph(f'<b>{e(x["degree"])}</b>, {e(x["school"])}. {e(x["dates"])}', t))
story.append(Paragraph("Experience", h2))
for x in p["experience"]:
    story.append(Paragraph(f'<b>{e(x["role"])}</b>, {e(x["org"])}. {e(x["dates"])}', t))
    story += [Paragraph(e(i), b, bulletText="•") for i in x.get("points", [])]
story.append(Paragraph("Selected projects", h2))
projects = []
for f in glob.glob("content/projects/*.md"):
    if f.split("/")[-1].startswith("_"): continue
    m = yaml.safe_load(open(f).read().split("---")[1])
    if m.get("featured") and not m.get("draft"): projects.append(m)
for m in sorted(projects, key=lambda m: m.get("order", 0)):
    story.append(Paragraph(f'<b>{e(m["title"])}</b>. {e(m["summary"])} {link(m["repo"], "Code") if m.get("repo") else ""}', t))
story.append(Paragraph("Technical expertise", h2))
for k, v in p["skills"].items():
    story.append(Paragraph(f"<b>{e(k)}:</b> {e(', '.join(v))}", t))
story.append(Paragraph("Certifications", h2))
story += [Paragraph(e(c), t) for c in p["certifications"]]
story.append(Paragraph("Leadership and training", h2))
for x in p["leadership"]:
    story.append(Paragraph(f'{e(x["role"])}, {e(x["org"])}. {e(x["dates"])}', t))
story += [Paragraph("Languages", h2), Paragraph(e(", ".join(p["languages"])), t)]
SimpleDocTemplate("public/cv.pdf", pagesize=A4, leftMargin=48, rightMargin=48, topMargin=40, bottomMargin=40,
                  title=p["name"] + " CV", author=p["name"]).build(story)
