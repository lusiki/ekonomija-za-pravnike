"""Provjeri podudarnost teksta, podataka za otvaranje, crteža i gotovih izdanja."""
import json
import re
import sys
import shutil
import subprocess
import xml.etree.ElementTree as ET
from html import unescape
from pathlib import Path

dizajn = Path("dizajn")
izlaz = Path("_book")
atlas = json.loads((dizajn / "atlas.json").read_text(encoding="utf-8"))
poglavlja = sorted(Path("poglavlja").glob("[0-9][0-9].qmd"))
dijelovi = re.findall(r'^\s+- part: "(.+)"', Path("_quarto.yml").read_text(encoding="utf-8"), re.M)
prijelom = Path("tisak/typst-show.typ").read_text(encoding="utf-8")
raspored = re.findall(r'^  \("([^"]+)", "([^"]+)", (\d+), (\d+)\),', prijelom, re.M)

def provjeri(uvjet, poruka):
    if not uvjet:
        sys.exit(poruka)

def crtez(ime, okvir=None):
    put = dizajn / ime
    svg = ET.parse(put).getroot()
    provjeri(svg.tag.endswith("}svg"), f"{put} nije SVG.")
    if okvir:
        provjeri(svg.get("viewBox") == okvir, f"Provjerite dimenzije crteža {put}.")
    provjeri((izlaz / put).read_bytes() == put.read_bytes(), f"Nedostaje ili se razlikuje {put}.")

def bez_upozorenja(put):
    tekst = put.read_text(encoding="utf-8")
    provjeri("Warning in grid.Call" not in tekst and "font could not be found" not in tekst,
             f"Upozorenje grafičkog uređaja u datoteci {put}.")
    return tekst

provjeri(sorted(atlas) == [p.stem for p in poglavlja], "Ne podudaraju se poglavlja i spisi.")
provjeri(dijelovi == [a + " " + b for a, b, _, _ in raspored], "Provjerite naslove dijelova u prijelomu.")
red = [f"{i:02}" for _, _, od, do in raspored for i in range(int(od), int(do) + 1)]
provjeri(red == sorted(atlas), "Provjerite redoslijed poglavlja na razdjelnicima.")
for ime in ["gravura.svg", "znak.svg"]:
    crtez(ime)
for i in range(1, len(dijelovi) + 1):
    crtez(f"dijelovi/{i:02}.svg", "0 0 500 248")
for p in poglavlja:
    k = p.stem
    d = atlas[k]
    naslov = p.read_text(encoding="utf-8").splitlines()[0]
    provjeri(naslov == f"# {d['title']} {{#poglavlje-{k}}}" and d["title"].endswith(d["accent"]),
             f"{p} i atlas.json imaju različite naslove.")
    ime = f"predmeti/{k}.svg"
    crtez(ime, "0 0 206 155")
    html = unescape(bez_upozorenja((izlaz / p).with_suffix(".html")))
    provjeri(html.count('<figure class="ulaz-spis') == 1 and f'src="../dizajn/{ime}"' in html
             and d["alt"] and d["alt"] in html and d["question"] in html and d["datum"] in html,
             f"Neispravan uvodni spis {k} u mrežnom izdanju.")
    for oznaka, broj in d["rows"]:
        provjeri(f"<dt>{oznaka}</dt><dd>{broj}</dd>" in html, f"Spis {k}, redak {oznaka}.")
# Redoslijed izdanja razlikuje se od redoslijeda na izvornim životopisima.
autori = ["Petra Palić", "Luka Šikić"]
sidra = ["petra-palic", "luka-sikic"]
profili = (izlaz / "autori.html").read_text(encoding="utf-8")
for sidro, ime in zip(sidra, autori):
    portret = dizajn / "autori" / f"{sidro}.jpg"
    provjeri(f'id="{sidro}"' in profili and f'src="{portret}"' in profili
             and (izlaz / portret).read_bytes() == portret.read_bytes(),
             f"Provjerite životopis i portret za ime {ime}.")
provjeri(profili.index('id="petra-palic"') < profili.index('id="luka-sikic"'), "Redoslijed životopisa.")
for stranica in izlaz.rglob("*.html"):
    html = stranica.read_text(encoding="utf-8")
    provjeri(re.findall(r'<meta name="author" content="([^"]+)"', html) == autori,
             f"{stranica} nema oba autora u ispravnom redoslijedu.")
    podnozje = html.partition('class="nav-footer-center"')[2].partition('</div>')[0]
    veze = re.findall(r'<a href="([^"]+)">([^<]+)</a>', podnozje)
    provjeri([ime for _, ime in veze] == autori and all(
        (stranica.parent / veza.split("#")[0]).resolve() == (izlaz / "autori.html").resolve()
        and veza.endswith("#" + sidro) for (veza, _), sidro in zip(veze, sidra)),
        f"Neispravne poveznice na autore u podnožju stranice {stranica}.")
if len(sys.argv) > 1:
    tekst = bez_upozorenja(Path(sys.argv[1]))
    for i, t in enumerate(tekst.split("\f"), 1):
        if t.strip():
            provjeri(0 <= t.find(autori[0]) < t.find(autori[1]), f"Provjerite potpis na stranici {i}.")
    provjeri(all(adresa in tekst for adresa in ("petra.palic@unicath.hr", "luka.sikic@unicath.hr")),
             "Provjerite adrese na stranici o autorima.")
    if alat := shutil.which("pdfinfo"):
        podaci = subprocess.check_output([alat, str(izlaz / "ekonomija-za-pravnike.pdf")], encoding="utf-8")
        provjeri(", ".join(autori) in podaci, "Provjerite imena autora u metapodacima PDF-a.")
print(f"Provjereni su omot, {len(dijelovi)} razdjelnika i {len(atlas)} uvodni spis.")
