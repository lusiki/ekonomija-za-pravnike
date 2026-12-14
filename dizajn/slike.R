# Mjera. Zajedničke boje i tipografija za mrežno i tiskano izdanje.
library(ggplot2)

# Figure ostaju prozirne na papiru i na svijetloj ploči tamne teme.
knitr::opts_chunk$set(dev.args = list(bg = "transparent"))
pismo_slike <- "sans"
pismo_broja <- "mono"
fontovi <- "../dizajn/fontovi"
if (requireNamespace("ragg", quietly = TRUE) &&
    requireNamespace("systemfonts", quietly = TRUE) && dir.exists(fontovi)) {
  pismo_slike <- "MjeraJost"
  pismo_broja <- "MjeraMono"
  systemfonts::register_font(pismo_slike, file.path(fontovi, "Jost-Regular.ttf"),
    bold = file.path(fontovi, "Jost-Medium.ttf"), italic = file.path(fontovi, "Jost-Italic.ttf"))
  systemfonts::register_font(pismo_broja, file.path(fontovi, "JetBrainsMono-Regular.ttf"),
    bold = file.path(fontovi, "JetBrainsMono-Bold.ttf"))
  knitr::opts_hooks$set(dev = function(options) {
    if (identical(options$dev, "png")) options$dev <- "ragg_png"
    options
  })
}
update_geom_defaults("text", list(family = pismo_slike))

tinta       <- "#152433"
boja_modra  <- "#154A83"
boja_oker   <- "#935807"
boja_crvena <- "#B8301C"
boja_siva   <- "#4D5C69"
boja_mreza  <- "#BBC2C1"
boja_zelena <- "#256247"

broj_osi <- function(x) {
  sub("-", "−", format(x, big.mark = ".", decimal.mark = ",", trim = TRUE, scientific = FALSE))
}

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
  theme_minimal(base_size = base_size, base_family = pismo_slike) +
    theme(
      text = element_text(colour = tinta),
      legend.position = legenda,
      legend.title = element_blank(),
      legend.key.width = unit(1.7, "lines"),
      legend.key.height = unit(1, "lines"),
      legend.text = element_text(size = 10, colour = tinta),
      legend.margin = margin(0, 0, 0, 0),
      legend.box.spacing = unit(6, "pt"),
      panel.grid.minor = element_blank(),
      panel.grid.major.x = element_blank(),
      panel.grid.major.y = element_line(colour = boja_mreza, linewidth = 0.21),
      axis.line.y = element_line(colour = boja_siva, linewidth = 0.32),
      axis.line.x = element_line(colour = boja_siva, linewidth = 0.32),
      axis.ticks.x = element_line(colour = boja_siva, linewidth = 0.27),
      axis.ticks.length = unit(3, "pt"),
      axis.text = element_text(family = pismo_broja, colour = boja_siva, size = 9.2),
      axis.text.y = element_text(margin = margin(r = 5)),
      axis.text.x = element_text(margin = margin(t = 4)),
      axis.title = element_text(colour = boja_siva, size = 10, face = "bold"),
      axis.title.x = element_text(hjust = 1, margin = margin(t = 7)),
      strip.text = element_text(colour = tinta, size = 10.7, face = "bold", hjust = 0,
                                margin = margin(b = 8, t = 3)),
      plot.title = element_text(colour = boja_siva, face = "bold", size = 10, hjust = 0,
                                margin = margin(b = 9)),
      plot.background = element_rect(fill = "transparent", colour = NA),
      panel.background = element_rect(fill = "transparent", colour = NA),
      legend.background = element_rect(fill = "transparent", colour = NA),
      plot.title.position = "panel",
      plot.margin = margin(5, 14, 6, 5)
    )
}

tema_knjige <- function() tema_mjere("none")

vodoravne_oznake <- function() {
  theme(panel.grid.major.y = element_blank(),
        panel.grid.major.x = element_line(colour = boja_mreza, linewidth = 0.21),
        axis.text.y = element_text(family = pismo_slike, size = 10.3, colour = tinta))
}
