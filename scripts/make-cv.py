"""Build public/cv.pdf from cv/cv.tex. Needs a LaTeX install (pdflatex). Without one, use overleaf.com."""
import pathlib, shutil, subprocess, sys, tempfile
if not shutil.which("pdflatex"):
    sys.exit("pdflatex not found. Upload cv/cv.tex to overleaf.com, download the PDF and save it as public/cv.pdf.")
with tempfile.TemporaryDirectory() as out:
    subprocess.run(["pdflatex", "-interaction=nonstopmode", "-halt-on-error", "-output-directory", out, "cv/cv.tex"],
                   check=True, stdout=subprocess.DEVNULL)
    shutil.copy(pathlib.Path(out) / "cv.pdf", "public/cv.pdf")
print("Wrote public/cv.pdf")
