# Mjera. Zajedničke boje i tema za slike iz R-a.
#
# Svako poglavlje učitava ovu datoteku u skrivenom bloku postavke-NN:
#   source("../dizajn/slike.R")
# Boje prate mrežno i tiskano izdanje: tinta za osi i tekst, modra,
# oker i crvena kao tri temeljne boje te siva za usporedne serije.
# Pozadina je prozirna, pa slika sjeda na papir oba izdanja, a u tamnoj
# temi stoji na svijetloj ploči.

library(ggplot2)

# Prozirna podloga i u samom PNG-u, ne samo u temi.
knitr::opts_chunk$set(dev.args = list(bg = "transparent"))

tinta       <- "#23262b"
boja_modra  <- "#1f4e8c"
boja_oker   <- "#a9670f"
boja_crvena <- "#b8321f"
boja_siva   <- "#6b7480"
boja_mreza  <- "#dedad2"
boja_zelena <- "#2e6b52"   # samo gdje opis slike kaže zeleno

# Uloge koje poglavlja koriste. Novo poglavlje bira među ovim imenima
# ili temeljnim bojama gore, a ne upisuje svoje heksadecimalne kodove.
boja_ponude     <- boja_modra
boja_potraznje  <- boja_oker
boja_propisa    <- boja_crvena
boja_isticanja  <- boja_crvena
boja_isticanje  <- boja_crvena
boja_granice    <- boja_modra
boja_naglaska   <- boja_oker
boja_proracuna  <- boja_siva
boja_proizvoda  <- boja_modra
boja_troska     <- boja_oker
boja_mreze      <- boja_siva
boja_nominalno  <- boja_oker
boja_realno     <- boja_modra
boja_ea         <- boja_siva
boja_rada       <- boja_modra
boja_eu         <- boja_siva

tema_mjere <- function(legenda = "none", base_size = 11) {
  theme_minimal(base_size = base_size) +
    theme(
      text = element_text(colour = tinta),
      legend.position = legenda,
      legend.title = element_blank(),
      legend.key.width = unit(1.6, "lines"),
      panel.grid.minor = element_blank(),
      panel.grid.major = element_line(colour = boja_mreza, linewidth = 0.3),
      axis.line = element_line(colour = tinta, linewidth = 0.45),
      axis.ticks = element_line(colour = tinta, linewidth = 0.35),
      axis.ticks.length = unit(3, "pt"),
      axis.text = element_text(colour = tinta, size = rel(0.85)),
      axis.title = element_text(colour = "#4c5159", size = rel(0.85)),
      axis.title.x = element_text(margin = margin(t = 7)),
      axis.title.y = element_text(margin = margin(r = 7)),
      strip.text = element_text(colour = tinta, face = "bold", hjust = 0),
      plot.background = element_rect(fill = "transparent", colour = NA),
      panel.background = element_rect(fill = "transparent", colour = NA),
      legend.background = element_rect(fill = "transparent", colour = NA),
      plot.title.position = "plot",
      plot.margin = margin(8, 16, 6, 6)
    )
}

tema_knjige <- function() tema_mjere("none")
