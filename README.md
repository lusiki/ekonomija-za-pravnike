# Osnove ekonomije za pravnike

Knjigu čitajte u [mrežnom izdanju](https://lusiki.github.io/ekonomija-za-pravnike/). To je glavno izdanje i obnavlja se pri svakoj promjeni na grani main. Isti tekst možete preuzeti kao [PDF za tisak](https://lusiki.github.io/ekonomija-za-pravnike/ekonomija-za-pravnike.pdf), a gumb za preuzimanje nalazi se i uz naslov knjige na svakoj stranici mrežnog izdanja. Najnoviji PDF priložen je i [radnom izdanju na GitHubu](https://github.com/lusiki/ekonomija-za-pravnike/releases/tag/radno-izdanje).

Knjiga prati autorov nacrt u osam dijelova, 21 poglavlju i tri dodatka. Poglavlja 2 i 6 napisana su u cijelosti kao ogledna poglavlja iz predavanja. Ogledni nastavni materijal razvijen je i za mjerodavno tržište (3.2) i kamate (15.1 i 15.3). Svaki odsjek ima naslov za čitatelja i kratak uvod ili zadatak. Izvorni stručni naziv nastavne teme i dalje je u tablici pokrivenosti. Stupanj obrade prati se po odsjeku.

Za prvo ili sljedeće predavanje otvorite [postupak obrade s primjerom za 2.2](urednistvo/obrada-predavanja.md), [tablicu pokrivenosti](urednistvo/pokrivenost.tsv), [registar izvora uz izvornu literaturu](urednistvo/izvori.md), [popis pravnih izvora](urednistvo/pravni-izvori.tsv) i [uputu za pisanje poglavlja](urednistvo/stil.md).

## Rad nakon predavanja

1. Snimku, prijepis s vremenskim oznakama i bilješke s ploče pohranite izvan javnog repozitorija. U radnoj tablici koristite interne oznake bez osobnih podataka.
2. U [tablici pokrivenosti](urednistvo/pokrivenost.tsv) pridružite dijelove predavanja odsjecima. Pročitajte tri susjedna stupca o predznanju, zadatku i otvorenom pitanju te ih uskladite s prijepisom. Jedno predavanje može pripadati različitim poglavljima. Ako je tema izostala, označite treba li autorsku dopunu, izvor ili dodatno predavanje.
3. U pripadnom dokumentu u mapi poglavlja razvijte mehanizam kroz pitanje budućeg pravnika. Uvedite intuiciju prije formule i protumačite svaki graf. Za brojke navedite izvor i razdoblje, a za propis nadležnost, službeni izvor i datum provjere.
4. Nakon stručne i autorske provjere zamijenite natuknice gotovim tekstom i ažurirajte stanje u tablici. Za učenje uz AI odaberite samo javni nastavni tekst. Primjer u ucenje/najamnina.md zajednički je izvor za knjigu i mentorsku vježbu.
5. Nakon promjene modela usporedite prikaz u pregledniku s tablicom i statičkim grafom u PDF-u. Pri granici od 400 eura model treba dati manjak od 40 stanova, a pri granici od 800 eura manjak od nula stanova.

## Izgradnja

Instalirajte Quarto 1.9.38. Za uređivanje koristite `quarto preview --to html`. Naredba `quarto render --to all` izgrađuje mrežno izdanje i B5 PDF u mapi _book. Push na main pokreće izgradnju i objavu na GitHub Pages. Konačnu naslovnicu s hrptom pripremite nakon utvrđivanja tiskare i broja stranica.

## Oblikovanje

Izgled knjige zove se Mjera i nalazi se u mapi `dizajn` i u datoteci `tisak/typst-show.typ`. Mrežno izdanje ima dva izgleda koje čitatelj bira u bočnom izborniku, moderni i klasični, a oba imaju svijetlu i tamnu temu. Boje i pisma zadani su u `dizajn/_tokens.scss`, pravila u `dizajn/_mjera.scss`, a otvaranje poglavlja i prekidač izdanja u `dizajn/otvaranje.html`. Slike iz R-a uzimaju boje i temu iz `dizajn/slike.R`. Novo poglavlje ne treba ništa od toga dirati. Izgled se može otvoriti i izravno, dodavanjem `?izdanje=klasicno` ili `?izdanje=moderno` adresi stranice.

## Urednički uzor

Iz [knjige Statistika](https://github.com/lusiki/statistika-knjiga/tree/e240baee664772257895ccd388672d65e25c3911) preuzeta su načela zajedničkog izvora za web i tisak, formata B5, statičkog para uz interaktivnu sliku, provjere empirijskih tvrdnji i zasebnog materijala za učenje uz AI. Ovaj projekt za PDF koristi Typst dostupan uz Quarto.
