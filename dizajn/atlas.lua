-- Isti podaci za uvod u spis u mrežnom izdanju i u prijelomu za tisak.
local function html(s)
  return s:gsub("&", "&amp;"):gsub("<", "&lt;"):gsub(">", "&gt;"):gsub('"', "&quot;")
end

local function spis(n)
  if FORMAT == "typst" then
    return pandoc.RawBlock("typst", '#spis("' .. n .. '")')
  end
  if not quarto.doc.is_format("html") then return nil end
  local f = assert(io.open(quarto.project.directory .. "/dizajn/atlas.json", "r"))
  local a = quarto.json.decode(f:read("*a"))[n]
  f:close()
  local lines = {}
  for _, row in ipairs(a.rows) do
    table.insert(lines, "<div><dt>" .. html(row[1]) .. "</dt><dd>" .. html(row[2]) .. "</dd></div>")
  end
  local content = [[<figure class="ulaz-spis" data-naglasak="%s" data-datum="%s">
  <img src="../dizajn/predmeti/%s.svg" width="206" height="155" alt="%s">
  <figcaption><div>%s</div><dl>%s</dl></figcaption>
  <p>%s</p></figure>]]
  return pandoc.RawBlock("html", content:format(html(a.accent),html(a.datum or ""),n,html(a.alt),
    html(a.caption),table.concat(lines),html(a.question)))
end

-- Odlomci i kontakti na stranici o autorima imaju jedan izvor u autori.qmd.
local function profil(div)
  local id, a = div.identifier, div.attributes
  local pocetak, kraj = div.content[1], div.content[#div.content]
  if FORMAT == "typst" then
    local uvod = '#profil("' .. id .. '", "' .. a.ime .. '", "' .. a.zvanje .. '")['
    local red = {pandoc.RawBlock("typst", uvod), pocetak, pandoc.RawBlock("typst", "][")}
    for i = 2, #div.content - 1 do table.insert(red, div.content[i]) end
    table.insert(red, pandoc.RawBlock("typst", "]["))
    table.insert(red, kraj)
    table.insert(red, pandoc.RawBlock("typst", "] <" .. id .. ">"))
    return red
  end
  if quarto.doc.is_format("html") then
    local uvod = [[<img class="portret" src="dizajn/autori/%s.jpg" alt="%s">
      <div class="autor-zvanje">%s</div>
      <h2 class="autor-ime">%s</h2>]]
    div.content:insert(1, pandoc.RawBlock("html", uvod:format(html(id),html(a.ime),html(a.zvanje),html(a.ime))))
    div.attributes.ime, div.attributes.zvanje = nil, nil
  end
  return div
end

-- Čekamo prvi odlomak nakon naslova. Slika se ne umeće u sadržaj ili sažetak.
function Pandoc(doc)
  -- Quarto prenosi naslov pojedinačne HTML stranice u metapodatke.
  local chapter
  if quarto.doc.is_format("html") then
    doc.meta["author-meta"] = pandoc.MetaList({ "Petra Palić", "Luka Šikić" })
    chapter = quarto.doc.input_file:match("(%d%d)%.qmd$")
  end
  return doc:walk({
    traverse = "topdown",
    Div = function(div)
      if div.classes:includes("profil-autora") then return profil(div), false end
      if not div.classes:includes("red-presude") then return end
      local a = div.attributes
      local label = a.oznaka
      local refs = a.odlomci and "Odl. " .. a.odlomci or ""
      if FORMAT == "typst" then
        local start = '#redpresude([' .. label .. '], [' .. refs .. '])['
        return { pandoc.RawBlock("typst", start), div.content[1], pandoc.RawBlock("typst", "]") }, false
      end
      local title = pandoc.Plain({pandoc.Str(label)})
      local info = pandoc.Div({title, pandoc.Para({pandoc.Str(refs)})}, pandoc.Attr("", {"oznaka-presude"}))
      div.content:insert(1, info)
      return div, false
    end,
    Table = function(t)
      if FORMAT == "typst" and pandoc.utils.stringify(t):match("^Siječanj 1998%.") then
        t.colspecs = {{pandoc.AlignLeft, 0.75}, {pandoc.AlignRight, 0.25}}
        return t
      end
    end,
    Header = function(h)
      if h.level == 1 then chapter = h.identifier:match("^poglavlje%-(%d%d)$") end
    end,
    Para = function(p)
      if pandoc.utils.stringify(p):match("^Izvori za ovo poglavlje%.") then
        if FORMAT == "typst" then
          return { pandoc.RawBlock("typst", "#izvori["), p, pandoc.RawBlock("typst", "]") }, false
        end
        return pandoc.Div({ p }, pandoc.Attr("", {"izvori-spisa"})), false
      end
      if not chapter then return end
      local n = chapter
      chapter = nil
      local intro = spis(n)
      if intro then return { p, intro }, false end
    end
  })
end
