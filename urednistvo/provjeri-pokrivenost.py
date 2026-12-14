"""Provjeri odgovaraju li uredničke upute odsjecima u rukopisu."""
import csv
import re
from pathlib import Path

root = Path(__file__).resolve().parents[1]
editorial = root / "urednistvo"
register = (editorial / "izvori.md").read_text(encoding="utf-8")
source_keys = re.findall(r"^\d+\. \*\*([A-Z]+)\*\* ·", register, re.MULTILINE)
if not source_keys or len(source_keys) != len(set(source_keys)):
    raise SystemExit("Registar nema jedinstvene oznake izvora.")

sections = []
for chapter in sorted((root / "poglavlja").glob("*.qmd")):
    for chapter_number, section_number in re.findall(
        r"^## .+\{#tema-(\d+)-(\d+)\}$", chapter.read_text(encoding="utf-8"), re.MULTILINE
    ):
        sections.append(f"{chapter_number}.{section_number}")

with (editorial / "pokrivenost.tsv").open(encoding="utf-8", newline="") as table:
    rows = list(csv.DictReader(table, delimiter="\t"))
if [row["Odsjek"] for row in rows] != sections or len(set(sections)) != len(sections):
    raise SystemExit("Usporedite redoslijed i oznake odsjeka u rukopisu i tablici.")
for row in rows:
    keys = row["Javni izvori (oznake)"].split()
    if not keys or set(keys) - set(source_keys):
        raise SystemExit(f"Nepotpuna ili nepoznata uputa na izvor u odsjeku {row['Odsjek']}.")
    for field in ("Stanje", "Čitatelj već zna", "Zadatak za studenta", "Što još treba razjasniti", "Sljedeći korak"):
        if not (row.get(field) or "").strip():
            raise SystemExit(f"Odsjek {row['Odsjek']}: popunite rubriku „{field}”.")
chapters = {str(int(chapter.stem)) for chapter in (root / "poglavlja").glob("*.qmd")}
with (editorial / "pravni-izvori.tsv").open(encoding="utf-8", newline="") as table:
    legal = list(csv.DictReader(table, delimiter="\t"))
review_states = {"Čeka", "Provjereno", "Treba ispraviti"}
by_section = {row["Odsjek"]: set(row["Javni izvori (oznake)"].split()) for row in rows}
seen = set()
for number, row in enumerate(legal, start=2):
    where = f"Popis pravnih izvora, redak {number}"
    if row["Oznaka"] not in source_keys:
        raise SystemExit(f"{where}: oznaka {row['Oznaka']} nije u registru izvora.")
    for field in ("Vrsta", "Izvor", "Odredba", "Odsjeci", "Što tekst tvrdi"):
        if not (row.get(field) or "").strip():
            raise SystemExit(f"{where}: popunite rubriku „{field}”.")
    unknown = [s for s in row["Odsjeci"].split() if s not in sections and s not in chapters]
    if unknown:
        raise SystemExit(f"{where}: nepoznat odsjek {', '.join(unknown)}.")
    for section in row["Odsjeci"].split():
        if section in by_section and row["Oznaka"] not in by_section[section]:
            raise SystemExit(f"{where}: dopunite oznake izvora u odsjeku {section}.")
    key = row["Izvor"].strip(), row["Odredba"].strip()
    if key in seen:
        raise SystemExit(f"{where}: izvor i odredba već su navedeni.")
    seen.add(key)
    if not re.fullmatch(r"https://[^\s]+", row.get("Poveznica") or ""):
        raise SystemExit(f"{where}: nedostaje valjana poveznica na izvor.")
    state = row["Pravna recenzija"]
    if state not in review_states:
        raise SystemExit(f"{where}: stanje recenzije mora biti {', '.join(sorted(review_states))}.")
    if (state == "Čeka") == bool(row["Datum pravne recenzije"].strip()):
        raise SystemExit(f"{where}: datum pravne recenzije upišite tek kad je recenzija obavljena.")
print(f"Provjereno: {len(rows)} odsjeka, {len(source_keys)} izvora i {len(legal)} pravnih navoda.")
