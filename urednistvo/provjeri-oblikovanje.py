"""Provjeri podudarnost teksta, podataka za otvaranje, crteža i gotovih izdanja."""
import json
import re
import sys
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
if len(sys.argv) > 1:
    bez_upozorenja(Path(sys.argv[1]))
print(f"Provjereni su omot, {len(dijelovi)} razdjelnika i {len(atlas)} uvodni spis.")
