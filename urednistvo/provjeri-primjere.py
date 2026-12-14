#!/usr/bin/env python3
"""Provjera brojki u rukopisu i godišnjim serijama. Ne pokreće Quarto ni R."""

import csv
import json
import re
from decimal import Decimal as D, ROUND_HALF_UP
from functools import lru_cache
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "podaci"


def display(value):
    if isinstance(value, (tuple, list)):
        return " | ".join(map(display, value))
    return str(value).replace(".", ",") if isinstance(value, D) else str(value)


def check(where, actual, expected):
    if actual != expected:
        raise SystemExit(f"{where} — zapisano {display(actual)}, očekivano {display(expected)}")


def rounded(x, places=0):
    return D(x).quantize(D(1).scaleb(-places), rounding=ROUND_HALF_UP)


def number(s):
    """Hrvatski zapis broja, uključujući tipografski minus i podebljanje."""
    s = s.strip("* %").replace("−", "-")
    if not re.fullmatch(r"-?(?:\d{1,3}(?:\.\d{3})+|\d+)(?:,\d+)?", s):
        raise SystemExit(f"Neispravan zapis broja u rukopisu: {s!r}")
    return D(s.replace(".", "").replace(",", "."))


@lru_cache(None)
def chapter(n):
    return (ROOT / "poglavlja" / f"{n:02}.qmd").read_text(encoding="utf-8")


def table(n, prefix, count):
    """Nađi jednu tablicu po početku zaglavlja. Vrati retke bez zaglavlja."""
    blocks = re.findall(r"(?m)(?:^\|.*\|[ \t]*\n)+", chapter(n))
    matches = [b for b in blocks if b.startswith("| " + prefix)]
    where = f"{n:02}.qmd · {prefix}"
    check(f"{where} · broj tablica", len(matches), 1)
    rows = [[c.strip() for c in line.strip()[1:-1].split("|")]
            for line in matches[0].splitlines()]
    check(f"{where} · broj redaka", len(rows) - 2, count)
    for i, row in enumerate(rows[2:], 1):
        check(f"{where} · redak {i} · broj stupaca", len(row), len(rows[0]))
    return rows[2:]


def prose(n, name, pattern, expected):
    matches = re.findall(pattern, chapter(n).replace('{,}', ','))
    where = f"{n:02}.qmd · {name}"
    check(f"{where} · broj primjera", len(matches), 1)
    check(where, tuple(map(number, matches[0])), expected)


def choices_and_rents():
    pavilions = table(1, "Paviljon", 6)
    courts = rooms = 0
    for name, a, b, cost in pavilions[:-1]:
        courts += number(a)
        rooms += number(b)
        check(f"01 · {name} · oportunitetni trošak", number(cost), number(b) / number(a))
    check("01 · ukupno sudnica i učionica", tuple(map(number, pavilions[-1][1:3])),
          (courts, rooms))

    for rent, demand, supply, result in table(2, "Mjesečna najamnina", 5):
        offered = number(rent) / 10
        wanted = 120 - offered
        check(f"02 · najamnina {rent} · potražnja i ponuda",
              (number(demand), number(supply)), (wanted, offered))
        gap = wanted - offered
        status = f"manjak {gap}" if gap > 0 else f"višak {-gap}" if gap else "ravnoteža"
        check(f"02 · najamnina {rent}", result, status)

    for name, paid, received, rented, shortage, budget in table(2, "Mjera | Stanar", 6):
        demand = 120 - number(paid) / 10
        supply = number(received) / 10 + (20 if "praznih" in name else 0)
        check(f"02 · {name} · u najmu i manjak", (number(rented), number(shortage)),
              (min(demand, supply), max(0, demand - supply)))
        if name.startswith(("Poticaj", "Porez")):
            wedge = number(received) - number(paid)
            check(f"02 · {name} · razlika cijena", wedge, 100 if "Poticaj" in name else -100)
            kind, amount = budget.split()
            check(f"02 · {name} · proračun", (kind, number(amount)),
                  ("rashod" if wedge > 0 else "prihod", abs(wedge) * number(rented)))


def surplus_and_costs():
    previous = 0
    for glass, total, marginal in table(4, "Čaša vode", 6):
        check(f"04 · {glass} čaša", number(marginal), number(total) - previous)
        previous = number(total)

    for group, values, sign in [("Kupuju", [100, 80, 70, 50], 1),
                                ("Šivaju", [500, 600, 800, 900], -1)]:
        for price, count, parts, total in table(4, f"Cijena (€) | {group}", 3 if sign == 1 else 4):
            gains = [sign * (v - number(price)) for v in values]
            eligible = [g for g in gains if g >= 0]
            check(f"04 · {group} po {price} · broj, probitci, zbroj",
                  (number(count), list(map(number, parts.split("+"))), number(total)),
                  (len(eligible), eligible, sum(eligible)))

    previous = 0
    for i, row in enumerate(table(5, "Radnici ($L$)", 11)):
        workers, output = map(number, row[:2])
        check("05 · broj radnika", workers, i)
        if workers:
            check(f"05 · L={workers} · granični i prosječni proizvod",
                  tuple(map(number, row[2:])), (output - previous, output / workers))
        previous = output

    previous = 0
    for i, row in enumerate(table(5, "Predmeti ($Q$)", 9)):
        q, fixed, variable, total = map(number, row[:4])
        check(f"05 · redak {i} · količina, fiksni i ukupni trošak",
              (q, fixed, total), (i, 2500, fixed + variable))
        if q:
            averages = [rounded(x / q) for x in (fixed, variable, total)]
            check(f"05 · Q={q} · MC, AFC, AVC, ATC", list(map(number, row[4:])),
                  [total - previous, *averages])
        previous = total

    # Tablica 6.2 mjeri razliku za cijelu tisuću kutija. Nagib je 11 − 2Q.
    previous = 0
    for i, row in enumerate(table(6, "Količina (tisuće kutija)", 8), 1):
        revenue = i * (11 - i)
        expected = [i, 11 - i, revenue, revenue - previous]
        if len(row) == 5:
            expected.append(11 - 2 * i)
        check(f"06 · {i}. tisuća kutija · cijena i prihod", list(map(number, row)), expected)
        previous = revenue


def output_and_work():
    bread = table(9, "Faza | Vrijednost prodaje", 5)
    stages = []
    for name, sales, inputs, added in bread[:-1]:
        check(f"09 · {name} · dodana vrijednost", number(added), number(sales) - number(inputs))
        stages.append(tuple(map(number, (sales, inputs, added))))
    check("09 · kruh · ukupno", list(map(number, bread[-1][1:])), list(map(sum, zip(*stages))))

    years = table(9, "Godina | Cijena sira", 3)
    for row in years:
        p, q, price, bikes = map(number, row[1:5])
        nominal = p * q + price * bikes
        real = number(years[0][1]) * q + number(years[0][3]) * bikes
        check(f"09 · {row[0]} godina · nominalni i realni BDP, deflator",
              tuple(map(number, row[5:])), (nominal, real, rounded(100 * nominal / real, 1)))

    for row in table(12, "Radnici | Plaća", 5):
        workers = number(row[0])
        wage = 700 + 10 * workers
        check(f"12 · L={workers} · plaća, trošak i nagibi", tuple(map(number, row[1:])),
              (wage, workers * wage, 700 + 20 * workers, 1900 - 10 * workers))
    people = {k: number(v) for k, v in table(12, "Stanovništvo u dobi 15+", 5)}
    active = people["Zaposleni"] + people["Nezaposleni"]
    total = active + people["Neaktivni"]
    check("12 · radna snaga i stanovništvo", (people["Radna snaga"], people["Ukupno"]),
          (active, total))
    prose(12, "stope nezaposlenosti i aktivnosti",
          r"Stopa nezaposlenosti iznosi .*?= (\d+,\d+).*?stopa aktivnosti .*?= (\d+,\d+)",
          (rounded(100 * people["Nezaposleni"] / active, 1), rounded(100 * active / total, 1)))


def trade():
    printers_table = table(19, "Broj pisača", 3)
    check("19 · mjesta za dopunu", sum(r.count("?") for r in printers_table), 2)
    for printers, a, b in printers_table:
        for country, screens, hours, cost in [("A", a, 2, 4), ("B", b, 6, 8)]:
            if screens != "?":  # Dvije ćelije čitatelj sam popunjava.
                check(f"19 · {country}, pisača {printers} · sati",
                      number(screens) * hours + number(printers) * cost, 48)

    # Po jedan dodatni domaći i jedan manje traženi zaslon po euru carine.
    tariff = 9
    supply, demand = 20 + tariff, 120 - tariff
    imports = demand - supply
    prose(19, "ponuda, potražnja, uvoz i prihod od carine",
          r"Po novoj cijeni domaće tvornice nude (\d+).*?traže (\d+).*?Uvoz pada na (\d+)"
          r".*?od carine dobiti \$(\d+) \\times (\d+) = (\d+)",
          (supply, demand, imports, imports, tariff, imports * tariff))
    lost = D(tariff * (120 - demand)) / 2
    prose(19, "pad potrošačeva probitka",
          r"Ukupni pad potrošačeva probitka iznosi ([\d.,]+) eura.*?i ([\d.,]+) eura"
          r".*?zajedno ([\d.,]+) eura", (demand * tariff, lost, demand * tariff + lost))


INDICATORS = {
    "Realni BDP": "bdp", "BDP po zaposlenome": "produktivnost",
    "BDP po satu": "bdp_po_satu", "Odrađeni sati": "sati_rada",
    "Bruto plaća": "place", "Realna bruto plaća": "realne_place",
    "Inflacija (%)": "inflacija", "Broj zaposlenih": "zaposlenost",
    "Cijene stanova": "stan", "Stan prema plaći": "stan_prema_placi",
    "Dug (% BDP-a)": "dug", "Dugoročna kamata (%)": "kamata",
}
REGIONS = ("HRV", "EA21", "EU27", "USA")


def comparison():
    for year, gdp, _, debt, percent in table(21, "Godina | Nominalni BDP", 2):
        check(f"21 · {year} · dug u BDP-u", number(percent),
              rounded(100 * number(debt) / number(gdp), 1))

    # Usporedba izdanja s istim godištem, čak i kad se u grafu pojavi nova godina.
    title = re.search(r"Presjek za (\d{4})", chapter(21))
    if not title:
        raise SystemExit("21 · nedostaje godina presjeka usporedne tablice")
    year = int(title[1])
    with (DATA / "usporedba.csv").open(encoding="utf-8", newline="") as f:
        columns, *rows = csv.reader(f)
    check("usporedba.csv · oznake", columns[:2], ["godina", "podrucje"])
    check("usporedba.csv · stupci", sorted(columns[2:]), sorted(INDICATORS.values()))

    js = (DATA / "serije.js").read_text(encoding="utf-8")
    series = json.loads(js.split("=", 1)[1].strip().rstrip(";"), parse_float=D)
    check("serije.js · stupci", series["stupci"], columns)
    check("serije.js · broj redaka", len(series["redci"]), len(rows))
    records = {}
    for i, row in enumerate(rows):
        location = f"usporedba.csv · redak {i + 2}"
        check(location, len(row), len(columns))
        try:
            values = [int(row[0]), row[1], *map(D, row[2:])]
        except (ValueError, ArithmeticError):
            raise SystemExit(f"{location} — neispravan broj u retku {row}") from None
        key = tuple(values[:2])
        if key in records or not all(x.is_finite() for x in values[2:]):
            raise SystemExit(f"{location} — ponovljena oznaka ili nevaljan broj za {key}")
        js_row = series["redci"][i]
        check(f"serije.js · {key} · broj stupaca", len(js_row), len(columns))
        for column, js_value, csv_value in zip(columns, js_row, values):
            check(f"serije.js · {key} · {column}", js_value, csv_value)
        records[key] = dict(zip(columns, values))

    last_year = max(year, max((y for y, _ in records), default=year))
    indices = set(INDICATORS.values()) - {"inflacija", "dug", "kamata"}
    for region in REGIONS:
        prices = D(1)
        for y in range(2015, last_year + 1):
            where = f"usporedba.csv · {region} {y}"
            if (y, region) not in records:
                raise SystemExit(f"{where} — nedostaje redak")
            d = records[y, region]
            for index in indices:
                if d[index] <= 0 or (y == 2015 and d[index] != 100):
                    raise SystemExit(f"{where} — neispravan indeks {index} = {d[index]}")
            if d["inflacija"] <= -100:
                raise SystemExit(f"{where} — neispravan faktor rasta cijena")
            if y > 2015:
                prices *= 1 + d["inflacija"] / 100
            # CSV čuva tri decimale. Kod realnih plaća pogreške stopa se kumuliraju.
            ratios = {"produktivnost": 100 * d["bdp"] / d["zaposlenost"],
                      "bdp_po_satu": 100 * d["bdp"] / d["sati_rada"],
                      "stan_prema_placi": 100 * d["stan"] / d["place"],
                      "realne_place": d["place"] / prices}
            for k, expected in ratios.items():
                tolerance = D("0.01") if k == "realne_place" else D("0.002")
                if abs(expected - d[k]) > tolerance:
                    raise SystemExit(f"{where} — {k} = {d[k]}, izračun {expected:.5f}")
    check("usporedba.csv · broj redaka", len(records), (last_year - 2015 + 1) * len(REGIONS))

    snapshot = table(21, "Pokazatelj | HR | EA21 | EU | SAD", len(INDICATORS))
    check("21 · nazivi pokazatelja", sorted(row[0] for row in snapshot), sorted(INDICATORS))
    for label, *cells in snapshot:
        for region, cell in zip(REGIONS, cells):
            value = records[year, region][INDICATORS[label]]
            check(f"21 · {year} · {label} · {region}", number(cell), rounded(value, 1))
    print(f"Provjereno 12 pokazatelja za četiri područja ({year}.), godišnjih redaka {len(records)}.")


if __name__ == "__main__":
    choices_and_rents()
    surplus_and_costs()
    output_and_work()
    trade()
    comparison()
    print("Provjereni računi iz poglavlja 1, 2, 4, 5, 6, 9, 12, 19 i 21.")
