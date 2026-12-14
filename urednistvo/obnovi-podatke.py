"""Annual series for chapter 21. Requires Python 3 and curl. No forecast columns."""
import argparse
import csv
from datetime import date
import json
from pathlib import Path
import math
import subprocess
import tempfile
import zipfile

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--cache", type=Path, help="Local directory of downloaded input files")
parser.add_argument("--out", type=Path, default=ROOT / "podaci")
args = parser.parse_args()
tmp = tempfile.TemporaryDirectory()
source = args.cache or Path(tmp.name)
eurostat = "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/"
urls = {
    "hpi.json": eurostat + "prc_hpi_a?lang=en&sinceTimePeriod=2010",
    "wages.json": eurostat + "nama_10_gdp?lang=en&na_item=D11&unit=CP_MNAC&sinceTimePeriod=2014&geo=HR&geo=EU27_2020&geo=EA21&geo=US",
    "usa.txt": "https://www.fhfa.gov/hpi/download/quarterly_datasets/hpi_po_us_and_census.txt",
    "pay.csv": "https://fred.stlouisfed.org/graph/fredgraph.csv?id=A034RC1A027NBEA"
}
for number in (1, 2, 6, 13, 18):
    name = f"ameco{number}.zip"
    urls[name] = "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/" + name
if not args.cache:
    for name, url in urls.items():
        subprocess.run(["curl", "-fsSL", "--retry", "2", "--max-time", "90",
                        "-o", str(source / name), url], check=True)

locations = {"HRV": "HR", "EA21": "EA21", "EU27": "EU27_2020", "USA": "US"}
table = {}
for name in urls:
    if name.endswith(".zip"):
        with zipfile.ZipFile(source / name) as z:
            lines = z.read(z.namelist()[0]).decode("cp1252", "replace").splitlines()
            for row in csv.DictReader(lines, delimiter=";"):
                if row["CODE"].split(".")[0] in locations:
                    table[row["CODE"]] = row
houses = json.loads((source / "hpi.json").read_text())
pay = json.loads((source / "wages.json").read_text())
with (source / "pay.csv").open() as f:
    us_pay = {int(r["observation_date"][:4]): float(r["A034RC1A027NBEA"]) for r in csv.DictReader(f)}
with (source / "usa.txt").open() as f:
    us_home = {(int(r["year"]), int(r["qtr"])): float(r["index_po_not_seasonally_adjusted"])
               for r in csv.DictReader(f, delimiter="\t") if r["division"] == "USA"}


def estat(dataset, **codes):
    index = 0
    for key, n in zip(dataset["id"], dataset["size"]):
        index = index * n + dataset["dimension"][key]["category"]["index"][codes[key]]
    return float(dataset["value"][str(index)])


def values(country, year):
    def series(code, y=year):
        return float(table[country + "." + code][str(y)])

    def output(y):
        return series("1.1.0.0.OVGD", y)

    def jobs(y):
        return series("1.0.0.0.NETD", y)

    def earnings(y):
        total = us_pay[y] if country == "USA" else estat(
            pay, freq="A", unit="CP_MNAC", na_item="D11", geo=locations[country], time=str(y))
        return total / series("1.0.0.0.NWTD", y)

    def housing(y):
        if country == "USA":
            return sum(us_home[y, q] for q in range(1, 5)) / 4
        return estat(houses, freq="A", purchase="TOTAL", unit="I15_A_AVG",
                     geo=locations[country], time=str(y))

    cpi = "3.0.0.0.ZCPIN" if country == "USA" else "1.0.0.0.ZCPIH"
    gdp = 100 * output(year) / output(2015)
    emp = 100 * jobs(year) / jobs(2015)
    hours = 100 * series("1.0.0.0.NLHT") / series("1.0.0.0.NLHT", 2015)
    wage = 100 * earnings(year) / earnings(2015)
    cost = 100 * housing(year) / housing(2015)
    return [gdp, gdp / emp * 100, wage, 100 * (series(cpi) / series(cpi, year-1) - 1),
            emp, 100 * cost / wage, series("1.0.319.0.UDGG"), series("1.1.0.0.ILN"),
            cost, wage * series(cpi, 2015) / series(cpi), gdp * 100 / hours, hours]


columns = ["godina", "podrucje", "bdp", "produktivnost", "place", "inflacija",
           "zaposlenost", "stan_prema_placi", "dug", "kamata", "stan", "realne_place", "bdp_po_satu", "sati_rada"]
rows = []
# Allow time for the spring AMECO update. Do not copy current-year forecasts.
now = date.today()
last_year = max(2025, now.year - (1 if now.month >= 7 else 2))
for year in range(2015, last_year + 1):
    try:
        block = [[year, place] + [round(x, 3) for x in values(place, year)] for place in locations]
    except (ValueError, KeyError) as error:
        if year <= 2025:
            raise
        print("Incomplete year", year, str(error))
        break
    for row in block:
        # Validate both productivity denominators independently on rounded output.
        for quantity, ratio in [(6, 3), (13, 12), (4, 7)]:
            target = row[10] if ratio == 7 else row[2]
            assert abs(row[quantity] * row[ratio] / 100 - target) < .01, row
        assert all(math.isfinite(x) and abs(x) < 1000 for x in row[2:]), row
        for i in [2, 3, 4, 6, 7, 10, 11, 12, 13]:
            assert row[i] > 0 and (year != 2015 or row[i] == 100), row
            if rows:
                assert .55 < row[i] / rows[-4 + list(locations).index(row[1])][i] < 1.65, row
    rows.extend(block)
assert len(rows) >= 44
args.out.mkdir(parents=True, exist_ok=True)
with (args.out / "usporedba.csv").open("w") as f:
    writer = csv.writer(f, lineterminator="\n")
    writer.writerows([columns] + rows)
payload = {"datum": date.today().strftime("%d. %m. %Y."), "stupci": columns, "redci": rows}
(args.out / "serije.js").write_text("window.serije = " + json.dumps(payload) + ";\n")
print("Annual series", rows[0][0], rows[-1][0], len(rows))
