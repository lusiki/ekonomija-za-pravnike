// Mjera, B5. Brojevi u spisima i nazivi na razdjelnicama dijele jedan izvor.
#let atlas = json("dizajn/atlas.json")
#let tinta = rgb("#172b3b")
#let siva = rgb("#4d5c69")
#let crta = rgb("#bcc4c4")
#let modra = rgb("#154a83")
#let ponoc = rgb("#103f70")
#let crvena = rgb("#b8301c")
#let naglasak = rgb("#e54727")
#let papir = rgb("#fcfbf7")
#let zlato = rgb("#f4bb53")
#let ploha = rgb("#eef2f4")
#let geom = "Jost"
#let serif = "Literata"
#let mono = "JetBrains Mono"
#let sifra(n) = if n < 10 { "0" + str(n) } else {str(n)}
#let oznaka(s, boja: siva, vel: 7.7pt) = text(font: geom, size: vel, weight: "medium", tracking: 1.05pt, fill: boja, hyphenate: false, upper(s))
#let kosa(s, vel, boja: modra) = text(font: serif, style: "italic", fill: boja, size: vel, weight: "regular", hyphenate: false, s)
#let naslov(s, vel, boja: tinta) = text(font: geom, size: vel, weight: "regular", fill: boja, hyphenate: false, s)
#let nadpis(s) = block(below: 9pt, sticky: true, oznaka(s, boja: modra))
#let imena-autora = ("Petra Palić", "Luka Šikić")
#set document(title: [$title$], author: imena-autora)
#let potpis(boja: siva, vel: 8.6pt) = text(font: geom, size: vel, fill: boja, hyphenate: false, imena-autora.join("  ·  "))
#let profil(id, ime, zvanje, ustanova, zivotopis, poveznice) = block(
  width: 100%, breakable: false, above: 15pt, below: 19pt,
  stroke: (top: .65pt + modra), inset: (top: 12pt), {
    set par(justify: false, leading: 5.4pt, spacing: 12pt)
    grid(columns: (91pt, 1fr), column-gutter: 17pt, align: horizon,
      image("dizajn/autori/" + id + ".jpg", width: 91pt, alt: ime),
      {
        oznaka(zvanje, boja: crvena, vel: 8.1pt)
        v(6pt)
        naslov(ime, 24pt)
        v(7pt)
        text(font: geom, size: 10.4pt, hyphenate: false, fill: modra, ustanova)
      })
    v(11pt)
    set text(size: 10.5pt, hyphenate: false)
    zivotopis
    v(8pt)
    text(font: geom, size: 10pt, fill: siva, poveznice)
  })
#set text(font: serif, size: 10.5pt, lang: "hr", hyphenate: true, fill: rgb("#25292e"))
#set par(justify: true, leading: 6.35pt, spacing: 10.6pt)
#show figure: set block(above: 17pt, below: 17pt)
#show math.equation.where(block: true): set block(above: 13pt, below: 13pt)
#show math.equation.where(block: true): set text(fill: modra, size: 11pt)
#show list: set block(above: 10pt, below: 10pt)
#show enum: set block(above: 10pt, below: 10pt)
#show link: set text(fill: modra)
#show ref: set text(fill: modra)
#show strong: set text(fill: tinta)

// --- opisi slika i tablica ----------------------------------------------
#show figure.caption: set par(justify: false, leading: 4.4pt)
#show figure.caption: set text(font: geom, size: 9pt, fill: siva)
#show figure.caption: set align(left)
#show figure.caption: it => pad(top: 5pt, bottom: 2pt, {
  text(weight: "medium", fill: modra, [#it.supplement #context it.counter.display(it.numbering)])
  [ #h(3pt) ]
  it.body
})
#show figure.where(kind: "quarto-float-tbl"): set figure.caption(position: top)
#show figure.where(kind: "quarto-float-tbl"): set align(left)

// --- tablice: jaka crta gore i dolje, tanka ispod zaglavlja -----------------
#set table(inset: (x: 5pt, y: 4.5pt), stroke: (x, y) => (top: if y > 1 { 0.35pt + crta } else { none }, bottom: none, left: none, right: none))
#set table.hline(stroke: 0.6pt + tinta)
#show table: it => block(stroke: (top: 0.9pt + modra, bottom: 0.9pt + modra), it)
#show table.cell.where(y: 0): set text(font: geom, weight: "medium", size: 8.8pt, fill: modra)
#show table.cell: set text(size: 9pt, number-type: "lining", number-width: "tabular")
#show table.cell: set par(justify: false, leading: 4.2pt)
#show table.cell: set text(hyphenate: false)

#show raw: set text(font: "JetBrains Mono", ligatures: false, size: 8.5pt)


// Razdjelnice i brze poveznice na poglavlja.
#let part-name = state("dio", [])
#let part-count = counter("dio")
#let appendix-mode = state("dodatak", false)
#let raspored = (
  ("Kako", "biramo", 1, 1),
  ("Cijene, kupci i", "pravila tržišta", 2, 8),
  ("Od kućnog računa", "do gospodarstva", 9, 11),
  ("Posao, plaće", "i cijene", 12, 13),
  ("Novac", "u banci", 14, 15),
  ("Država troši", "i posuđuje", 16, 17),
  ("Trgovina", "preko granice", 18, 20),
  ("Kako živi", "Hrvatska?", 21, 21),
)
// Kad jedan list ostane slobodan, čitatelj prije novog dijela skicira odgovor na prvi spis.
#let priprema = context {
  if calc.odd(here().page()) {
    let n = part-count.get().first()
    let k = sifra(raspored.at(n).at(2))
    let d = atlas.at(k)
    set align(left)
    set par(justify: false)
    nadpis([Prije čitanja   /   Dio #numbering("I", n + 1)])
    v(11pt)
    block(below: 15pt, naslov(d.title, 26pt))
    kosa(d.question, 14pt)
    v(16pt)
    for (i, q) in ("Kako biste odgovorili na temelju onoga što već znate?",
                   "Koji bi podatak ili pravno pravilo mogli promijeniti vaš odgovor?",
                   "Što biste nakon čitanja promijenili u prvom odgovoru?").enumerate() {
      v(12pt)
      grid(columns: (22pt, 1fr), oznaka(sifra(i + 1), boja: crvena), naslov(q, 11pt))
      for j in range(4) {
        v(15pt)
        line(length: 100%, stroke: .4pt + crta)
      }
    }
    v(1fr)
    link(label("poglavlje-" + k), oznaka([Otvori spis #k  →], boja: modra))
    h(1fr)
    potpis()
  }
}
#let part(body) = {
  pagebreak(weak: true)
  {
    set page(header: none, footer: none, background: none, foreground: pad(x: 24mm, y: 22mm, priprema))
    pagebreak(weak: true, to: "even")
  }
  set page(margin: 0pt, header: none, footer: none, fill: ponoc, background: none, foreground: none)
  part-count.step()
  part-name.update(body)
  show heading: it => context {
    let n = part-count.get().first()
    let (a, b, od, do) = raspored.at(n - 1)
    let raspon = if od == do { [Poglavlje #sifra(od)] } else { [Poglavlja   #sifra(od) — #sifra(do)] }
    place(top + left, dy: 35pt, dx: 45pt, oznaka([Dio  #h(4pt) #numbering("I", n)], boja: papir, vel: 9pt))
    place(top + right, dy: 35pt, dx: -45pt, oznaka(raspon, boja: papir, vel: 8.2pt))
    place(top + left, dy: 61pt, dx: 45pt, line(length: 409pt, stroke: 0.6pt + rgb("#89aac4")))
    place(top + left, dy: 60pt, dx: 45pt, rect(width: 28pt, height: 2pt, fill: zlato))
    place(top + left, dy: 89pt, dx: 43pt, naslov(a, 42pt, boja: papir))
    place(top + left, dy: 140pt, dx: 43pt, kosa(b, 39pt, boja: papir))
    place(top + left, dx: 46pt, dy: 216pt, block(width: 300pt, {
      set text(font: geom, size: 10pt, weight: "regular")
      set block(spacing: 0pt)
      set par(justify: false, leading: 4pt, spacing: 0pt)
      for j in range(od, do + 1) {
        let k = sifra(j)
        let cilj = label("poglavlje-" + k)
        let stranica = counter(page).at(cilj).first()
        block(width: 100%, stroke: (bottom: 0.4pt + rgb("#6b91b0")), inset: (y: 5pt), {
          link(cilj, grid(columns: (31pt, 1fr, 34pt), align: (left + horizon, left + horizon, right + horizon),
            text(font: mono, size: 8.5pt, fill: zlato, k),
            naslov(atlas.at(k).title, 12pt, boja: papir),
            text(font: mono, size: 8.5pt, fill: papir, str(stranica))))
        })
      }
    }))
    place(bottom + left, dy: -54pt, image("dizajn/dijelovi/" + sifra(n) + ".svg", width: 100%))
    place(bottom + left, dx: 46pt, dy: -28pt, oznaka([$title$], boja: papir))
    place(bottom + left, dx: 270pt, dy: -28pt, potpis(boja: papir, vel: 9pt))
    place(bottom + right, dx: -46pt, dy: -28pt, oznaka([Dio  #numbering("I", n)], boja: papir))
  }
  heading(level: 1, numbering: none, body)
  pagebreak()
}
#let appendices(label, hide-parent: true, body) = {
  set heading(numbering: "A.1")
  appendix-mode.update(true)
  counter(heading).update(0)
  show heading.where(level: 1, numbering: none): it => []
  body
}


// Žive glave, obodne oznake dijelova i folijacija.
#let glava = context {
  let ova = here().page()
  let h = query(heading.where(level: 1)).filter(el => el.location().page() <= ova)
  if h.len() == 0 { return }
  let zadnji = h.last()
  let n = counter(heading).at(zadnji.location()).first()
  let uvod = zadnji.location().page() == ova
  let broj = if zadnji.numbering == none { [] } else if appendix-mode.at(zadnji.location()) { [Dodatak #numbering("A", n)] } else { [Poglavlje #sifra(n)] }
  let ime = if uvod and zadnji.numbering != none and not appendix-mode.at(zadnji.location()) {
    [Dio #numbering("I", part-count.get().first())  /  #part-name.get()]
  } else if uvod or calc.even(ova) { [$title$] } else { zadnji.body }
  grid(columns: (1fr, auto), column-gutter: 9pt, oznaka(ime, boja: modra, vel: 7.3pt), oznaka(broj, vel: 7.3pt))
  v(6pt)
  place(left, rect(width: 24pt, height: 1.4pt, fill: modra))
  line(length: 100%, stroke: 0.4pt + crta)
}
#let podnozje = context {
  let broj = text(font: geom, size: 9.5pt, fill: tinta, number-type: "lining", counter(page).display())
  let znak = box(width: 5pt, height: 5pt, fill: naglasak, baseline: -1pt)
  let dio = if appendix-mode.get() { [Dodaci] } else { part-name.get() }
  let tip = oznaka(dio, vel: 7.2pt)
  line(length: 100%, stroke: 0.45pt + crta)
  v(6pt)
  if calc.even(here().page()) { [#znak #h(4pt) #broj #h(10pt) #potpis() #h(1fr) #tip] } else { [#tip #h(1fr) #potpis() #h(10pt) #broj #h(4pt) #znak] }
}
#let rub = context {
  let d = if appendix-mode.get() {9} else {part-count.get().first()}
  if d < 1 { return }
  let ton = (crvena, naglasak, modra, rgb("#307272"), rgb("#886331"), rgb("#255a80"), rgb("#913e33"), rgb("#336070"), siva)
  let strana = if calc.odd(here().page()) {right} else {left}
  place(top + strana, dy: (64 + 49*(d - 1))*1pt,
    rect(width: 5pt, height: 38pt, fill: ton.at(d - 1)))
}
#set page(paper: "iso-b5", margin: (inside: 20.5mm, outside: 25.5mm, top: 24mm, bottom: 23mm), fill: papir,
  header: glava, header-ascent: 32%, footer: podnozje, footer-descent: 24%, background: rub)
#set heading(numbering: "1.1")
#let izvori(body) = block(width: 100%, above: 15pt, stroke: (top: .55pt + crta),
  inset: (top: 9pt), {
    set text(font: geom, size: 9.5pt, fill: siva)
    set par(justify: false, leading: 4.7pt)
    body
  })
#let spis(n) = {
  let d = atlas.at(n)
  block(width: 100%, breakable: false, above: 15pt, below: 17pt, {
    set par(justify: false, leading: 3.8pt, spacing: 0pt)
    let tablica = {
      block(width: 100%, inset: (bottom: 8pt), stroke: (bottom: .8pt + modra), oznaka(d.caption, boja: modra, vel: 7.65pt))
      for (i, row) in d.rows.enumerate() {
        let zadnji = i == d.rows.len() - 1
        let boja = if zadnji {crvena} else {tinta}
        block(width: 100%, inset: (y: 6pt), stroke: (top: if zadnji { .6pt + tinta } else if i > 0 { .35pt + crta }), grid(
          columns: (1fr, auto), column-gutter: 4pt, align: (left + horizon, right + horizon),
          naslov(row.at(0), if zadnji {10.3pt} else {9.7pt}, boja: boja),
          text(font: mono, size: if zadnji {9.5pt} else {8.65pt}, weight: if zadnji {"bold"} else {"regular"}, fill: boja, row.at(1))))
      }
    }
    grid(columns: (1fr, 1fr), column-gutter: 20pt, align: horizon,
      image("dizajn/predmeti/" + n + ".svg", width: 100%, alt: d.alt), tablica)
    v(11pt)
    line(length: 100%, stroke: .6pt + crta)
    v(8pt)
    grid(columns: (17pt, 1fr), align: (left + top, left + top),
      move(dy: 3pt, rect(width: 6pt, height: 6pt, fill: naglasak)),
      kosa(d.question, 12.35pt, boja: tinta))
  })
}
#show heading.where(level: 1): it => context {
  pagebreak(weak: true)
  let dodatak = appendix-mode.get()
  set par(justify: false, leading: 6pt)
  if it.numbering != none and not dodatak {
    let n = sifra(counter(heading).get().first())
    let d = atlas.at(n)
    v(3pt)
    nadpis([#text(fill: crvena, [Spis #n]) #h(5pt) / #h(5pt) #d.at("datum", default: part-name.get())])
    v(5pt)
    let vel = if d.title.len() <= 21 { 42pt } else { 32pt }
    let pocetak = d.title.slice(0, d.title.len() - d.accent.len())
    block(width: 100%, below: 20pt, [#naslov(pocetak, vel)#kosa(d.accent, vel * .92)])
  } else {
    if it.numbering != none {
      nadpis([Dodatak #numbering("A", counter(heading).get().first())])
    }
    block(width: 100%, below: 18pt, naslov(it.body, 26pt))
  }
}
// --- odsjeci ----------------------------------------------------------------------
#show heading.where(level: 2): it => block(above: 24pt, below: 11pt, sticky: true, {
  place(top + left, dy: -0.3pt, rect(width: 9mm, height: 1.9pt, fill: modra, stroke: none))
  line(length: 100%, stroke: 0.4pt + crta)
  v(6pt)
  set par(justify: false)
  context text(font: geom, weight: "medium", size: 14.3pt, hyphenate: false, {
    if it.numbering != none {
      text(fill: modra, counter(heading).display(if appendix-mode.get() { "A.1" } else { "1.1" }))
      h(6pt)
    }
    it.body
  })
})
#show heading.where(level: 3): it => block(above: 17pt, below: 8pt, sticky: true, {
  set par(justify: false)
  context text(font: geom, weight: "medium", size: 11pt, hyphenate: false, {
    if it.numbering != none {
      text(fill: siva, counter(heading).display(if appendix-mode.get() { "A.1.1" } else { "1.1.1" }))
      h(5pt)
    }
    it.body
  })
})


// Sudski predmeti imaju vlastito zaglavlje i rub za vrstu izvora.
#let obican(s) = {
  if type(s) == str { s }
  else if s.has("text") { s.text }
  else if s.has("children") { s.children.map(obican).join() }
  else if s.has("body") { obican(s.body) }
  else { " " }
}
#let redpresude(ime, stavci, body) = block(above: 13pt, below: 12pt,
  grid(columns: (81pt, 1fr), gutter: 9pt, align: left + top, {
    oznaka(ime, boja: modra, vel: 7.5pt)
    v(4pt)
    naslov(stavci, 9pt, boja: siva)
  }, body))
#let callout(body: [], title: "", background_color: none, icon: none, icon_color: none, body_background_color: none) = {
  let naslovnica = obican(title).trim()
  let sud = naslovnica.starts-with("Iz sudske prakse")
  let odluka = naslovnica.replace("Iz sudske prakse · ", "")
  block(width: 100%, breakable: odluka != "Statileo protiv Hrvatske", fill: if sud {none} else {ploha},
    stroke: (top: 1.2pt + modra, bottom: if sud {.6pt + crta}),
    inset: (x: if sud {0pt} else {13pt}, top: 12pt, bottom: 12pt),
    above: 17pt, below: 17pt, {
      if sud {
        block(sticky: true, below: 9pt, {
          set par(justify: false, leading: 5pt)
          oznaka([Iz sudske prakse], boja: crvena)
          v(7pt)
          kosa(odluka, 15.3pt, boja: tinta)
        })
      } else if title != "" and title != [] {
        nadpis(title)
      }
      show table: it => if sud { block(width: 100%, fill: ploha, stroke: (left: 2pt + modra), inset: 9pt, it) } else { it }
      show table.cell.where(x: 1): it => if sud { text(font: mono, it) } else { it }
      show table.cell.where(y: 3): it => if sud { text(fill: crvena, weight: "bold", size: 10pt, it) } else { it }
      set text(size: if sud {10.25pt} else {9.75pt})
      set par(leading: 5pt, spacing: 8pt)
      body
  })
}

// Omot. Gravura je vektorska, naslov ostaje pretraživ tekst.
#page(margin: 0pt, header: none, footer: none, background: none, fill: rgb("#f7f2e6"))[
  #place(top + left, dx: 41pt, dy: 31pt, image("dizajn/znak.svg", width: 34pt))
  #place(top + left, dx: 82pt, dy: 38pt, oznaka([Udžbenik], boja: tinta, vel: 8.5pt))
  #place(top + right, dx: -44pt, dy: 38pt, oznaka([Radno izdanje], boja: tinta, vel: 8.5pt))
  #place(top + left, dx: 44pt, dy: 62pt, line(length: 411pt, stroke: 0.6pt + tinta))
  #place(top + left, dx: 40pt, dy: 88pt, text(font: geom, size: 62pt, tracking: -1.7pt, weight: "medium", fill: tinta, [Osnove]))
  #place(top + left, dx: 40pt, dy: 146pt, text(font: geom, size: 62pt, tracking: -1.7pt, weight: "medium", fill: tinta, [ekonomije]))
  #place(top + left, dx: 41pt, dy: 211pt, text(font: serif, style: "italic", size: 55pt, fill: modra, tracking: -1.7pt, [za pravnike]))
  #place(top + left, dx: 45pt, dy: 281pt, naslov([$subtitle$], 15pt))
  #place(top + left, dx: 45pt, dy: 310pt, text(font: geom, size: 15pt, weight: "medium")[
    #link(<petra-palic>, imena-autora.first()) #h(3pt) #text(fill: crvena)[·] #h(3pt) #link(<luka-sikic>, imena-autora.last())
  ])
  #place(top + left, dy: 341pt, image("dizajn/gravura.svg", width: 100%))
]

// Na početku knjige vidi se put kroz dijelove i poglavlja. Odsjeci ostaju
// označeni u tekstu i u knjižnim oznakama PDF-a.
#{
  set page(header: none)
  set par(leading: 7pt, spacing: 2pt)
  show outline.entry: entry => {
    if entry.element.numbering == none and obican(entry.element.body).trim() == "Posao, plaće i cijene" {
      pagebreak()
      block(below: 15pt, naslov([Sadržaj], 26pt))
    }
    v(3.2pt)
    if entry.element.numbering == none {
      v(7pt)
      text(font: geom, weight: "medium", fill: modra, size: 8.8pt, tracking: 1pt, upper(entry))
    } else {
      pad(left: 5mm, entry)
    }
  }
  outline(title: [Sadržaj], depth: 1)
}
