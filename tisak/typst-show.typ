// =====================================================================
//  Mjera. Tiskano izdanje (B5).
//
//  Tekst je klasičan: Literata, obostrano poravnanje s hrvatskim
//  rastavljanjem riječi, živa glava u razmaknutim verzalima. Otvaranja
//  poglavlja i dijelova su moderna: Jost, tamni kvadrat s brojem,
//  crveni kvadratić i tanki crtež ponude, potražnje i vage.
//  Boje su iste kao u mrežnom izdanju i u slikama iz R-a (dizajn/slike.R).
// =====================================================================

#let tinta  = rgb("#23262b")
#let siva   = rgb("#575c64")
#let crta   = rgb("#cfcbc2")
#let modra  = rgb("#1f4e8c")
#let crvena = rgb("#b8321f")
#let oker   = rgb("#d39a22")
#let ploha  = rgb("#f5f3ee")
#let geom   = "Jost"
#let serif  = "Literata"

#set document(title: [$title$])
#set text(font: serif, size: 10.5pt, lang: "hr", hyphenate: true, fill: tinta)
// Odlomci su poravnati na obje strane, uz hrvatsko rastavljanje riječi.
// Prored i razmak između odlomaka daju tekstu zraka, a slike, tablice i
// okviri dobivaju veći razmak od teksta oko sebe.
#set par(justify: true, leading: 5.6pt, spacing: 10pt)
#show figure: set block(above: 18pt, below: 18pt)
#show math.equation.where(block: true): set block(above: 12pt, below: 12pt)
#show list: set block(above: 10pt, below: 10pt)
#show enum: set block(above: 10pt, below: 10pt)
#show link: set text(fill: modra)
#show ref: set text(fill: modra)
#show strong: set text(fill: rgb("#121417"))

// --- opisi slika i tablica ----------------------------------------------
#show figure.caption: set par(justify: false, leading: 4.4pt)
#show figure.caption: set text(font: geom, size: 8.5pt, fill: siva)
#show figure.caption: set align(left)
#show figure.caption: it => pad(top: 5pt, bottom: 2pt, {
  text(weight: "medium", fill: tinta, [#it.supplement #context it.counter.display(it.numbering)])
  [ #h(3pt) ]
  it.body
})
#show figure.where(kind: "quarto-float-tbl"): set figure.caption(position: top)
#show figure.where(kind: "quarto-float-tbl"): set align(left)

// --- tablice: jaka crta gore i dolje, tanka ispod zaglavlja -----------------
#set table(inset: (x: 5pt, y: 4.5pt), stroke: (x, y) => (top: if y > 1 { 0.35pt + crta } else { none }, bottom: none, left: none, right: none))
#set table.hline(stroke: 0.6pt + tinta)
#show table: it => block(stroke: (top: 1.1pt + tinta, bottom: 1.1pt + tinta), it)
#show table.cell.where(y: 0): set text(font: geom, weight: "medium", size: 8.5pt)
#show table.cell: set text(size: 9pt, number-type: "lining", number-width: "tabular")
#show table.cell: set par(justify: false, leading: 4.2pt)
#show table.cell: set text(hyphenate: false)

#show raw: set text(font: "JetBrains Mono", ligatures: false, size: 8.5pt)

// --- dijelovi ---------------------------------------------------------------------
#let part-name = state("dio", [])
#let part-count = counter("dio")
#let appendix-mode = state("dodatak", false)
#let kvadrat(sadrzaj, velicina: 13mm, slova: 18pt) = box(width: velicina, height: velicina, fill: tinta, {
  place(top + right, dx: 2.2mm, dy: -2.2mm, rect(width: 3.6mm, height: 3.6mm, fill: crvena, stroke: none))
  align(center + horizon, text(font: geom, size: slova, fill: white, number-type: "lining", sadrzaj))
})
#let part(body) = {
  part-count.step()
  part-name.update(body)
  pagebreak(weak: true)
  set page(header: none, footer: none)
  v(14mm)
  {
    show heading: it => {
      context kvadrat(part-count.display("I"), velicina: 17mm, slova: 21pt)
      v(9mm)
      text(font: geom, size: 8pt, tracking: 2pt, fill: siva, [DIO])
      v(2mm)
      block(par(justify: false, leading: 9pt, text(font: geom, size: 30pt, weight: "regular", hyphenate: false, it.body)))
    }
    heading(level: 1, numbering: none, body)
  }
  v(5mm)
  line(length: 100%, stroke: 0.5pt + tinta)
  place(bottom + right, dy: -6mm, image("dizajn/motiv.svg", width: 92mm))
  pagebreak()
}
#let appendices(label, hide-parent: true, body) = {
  set heading(numbering: "A.1")
  appendix-mode.update(true)
  counter(heading).update(0)
  show heading.where(level: 1, numbering: none): it => []
  body
}

// --- stranica: živa glava i broj stranice ------------------------------------
#let glava = context {
  let ova = here().page()
  if query(heading.where(level: 1)).any(h => h.location().page() == ova) { return }
  let prije = query(heading.where(level: 1).before(here()))
  if prije.len() == 0 { return }
  let zadnji = prije.last()
  let stil = (font: serif, size: 7.5pt, tracking: 1.4pt, fill: siva)
  if calc.even(ova) {
    align(left, text(..stil, upper([$title$])))
  } else {
    let broj = if zadnji.numbering != none { counter(heading).at(zadnji.location()).first() } else { none }
    let oznaka = if broj == none { [] } else if appendix-mode.at(zadnji.location()) { [#numbering("A", broj) #h(4pt)] } else { [#broj #h(4pt)] }
    align(right, text(..stil, upper([#oznaka#zadnji.body])))
  }
}
#let podnozje = context {
  let ova = here().page()
  let broj = text(font: geom, size: 8pt, fill: tinta, number-type: "lining", counter(page).display())
  let znak = box(width: 4pt, height: 4pt, fill: crvena, baseline: -1.5pt)
  if calc.even(ova) { align(left, [#broj #h(5pt) #znak]) } else { align(right, [#znak #h(5pt) #broj]) }
}
#set page(paper: "iso-b5", margin: (inside: 22mm, outside: 31mm, top: 24mm, bottom: 23mm),
  header: glava, header-ascent: 40%, footer: podnozje)

#set heading(numbering: "1.1")

// --- otvaranje poglavlja ---------------------------------------------------------
#show heading.where(level: 1): it => context {
  pagebreak(weak: true)
  let dodatak = appendix-mode.get()
  if it.numbering != none {
    let n = counter(heading).get().first()
    let oznaka = if dodatak { numbering("A", n) } else if n < 10 { "0" + str(n) } else { str(n) }
    let natpis = if dodatak { [Dodatak #oznaka] } else { [Poglavlje #n #h(3pt) · #h(3pt) #part-name.get()] }
    v(4mm)
    block(width: 100%, {
      place(top + right, dx: 4mm, dy: -4mm, image("dizajn/motiv.svg", width: 46mm))
      kvadrat(oznaka)
      v(6mm)
      block(width: 64%, par(justify: false, leading: 4pt, text(font: geom, size: 7.5pt, tracking: 1.6pt, fill: siva, hyphenate: false, upper(natpis))))
    })
    v(5mm)
  } else {
    v(4mm)
  }
  block(width: 86%, par(justify: false, leading: 5pt, text(font: geom, weight: "regular", size: 25pt, hyphenate: false, it.body)))
  v(4mm)
  line(length: 100%, stroke: 0.5pt + crta)
  v(6mm)
}

// --- odsjeci ----------------------------------------------------------------------
#show heading.where(level: 2): it => block(above: 24pt, below: 11pt, sticky: true, {
  place(top + left, dy: -0.3pt, rect(width: 9mm, height: 2.4pt, fill: tinta, stroke: none))
  line(length: 100%, stroke: 0.4pt + crta)
  v(6pt)
  set par(justify: false)
  context text(font: geom, weight: "medium", size: 13.5pt, hyphenate: false, {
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

// --- okviri: predmeti iz prakse i formule -------------------------------------
// Zamjenjuje Quartov okvir. Okvir se smije prelomiti preko stranice.
#let callout(body: [], title: "", background_color: none, icon: none, icon_color: none, body_background_color: none) = {
  block(width: 100%, breakable: true, fill: ploha, stroke: (top: 1.4pt + modra), inset: (x: 5mm, top: 4.2mm, bottom: 4.6mm), above: 16pt, below: 16pt, {
    if title != "" and title != [] {
      block(below: 7pt, sticky: true, text(font: geom, weight: "medium", size: 7.5pt, tracking: 1.2pt, fill: modra, upper(title)))
    }
    set text(size: 9.5pt)
    set par(leading: 5pt, spacing: 8pt)
    body
  })
}

// --- naslovnica ----------------------------------------------------------------------
#page(margin: 0mm, header: none, footer: none, fill: rgb("#f4f1ea"))[
  #place(top + left, dx: 18mm, dy: 20mm, {
    box(width: 3.2mm, height: 3.2mm, fill: crvena)
    h(3mm)
    text(font: geom, size: 8.5pt, tracking: 2pt, fill: tinta, [UDŽBENIK #h(4pt) · #h(4pt) RADNO IZDANJE])
  })
  #place(top + left, dx: 18mm, dy: 44mm, block(width: 135mm)[
    #set par(justify: false, leading: 3pt)
    #text(font: geom, size: 40pt, fill: tinta, hyphenate: false, [$title$])
    #v(8mm)
    #text(font: serif, style: "italic", size: 15pt, fill: siva, [$subtitle$])
  ])
  #place(bottom + right, dx: -14mm, dy: -30mm, image("dizajn/motiv-naslovnica.svg", width: 128mm))
  #place(bottom + left, rect(width: 100%, height: 9mm, fill: tinta, stroke: none))
  #place(bottom + left, dx: 18mm, dy: -9mm, rect(width: 9mm, height: 9mm, fill: crvena, stroke: none))
]

// Na početku knjige vidi se put kroz dijelove i poglavlja. Odsjeci ostaju
// označeni u tekstu i u knjižnim oznakama PDF-a.
#{
  set page(header: none)
  show outline.entry: entry => {
    if entry.element.numbering == none {
      v(7pt)
      text(font: geom, weight: "medium", size: 8.5pt, tracking: 1pt, upper(entry))
    } else {
      pad(left: 5mm, entry)
    }
  }
  outline(title: [Sadržaj], depth: 1)
}
