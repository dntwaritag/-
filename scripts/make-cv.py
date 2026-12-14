"""Build public/cv.pdf from cv/cv.tex. Needs a LaTeX install (pdflatex). Without one, use overleaf.com."""
import pathlib, shutil, subprocess, sys, tempfile
if not shutil.which("pdflatex"):
    sys.exit("pdflatex not found. Upload cv/cv.tex to overleaf.com, download the PDF and save it as public/cv.pdf.")
with tempfile.TemporaryDirectory() as out:
    for name, paper in (("cv", "letterpaper"), ("cv-a4", "a4paper")):
        subprocess.run(["pdflatex", "-interaction=nonstopmode", "-halt-on-error", f"-jobname={name}", "-output-directory", out,
                        rf"\def\cvpaper{{{paper}}}\input{{cv/cv.tex}}"], check=True, stdout=subprocess.DEVNULL)
        shutil.copy(pathlib.Path(out) / f"{name}.pdf", f"public/{name}.pdf")
print("Wrote public/cv.pdf (US letter) and public/cv-a4.pdf (A4)")
