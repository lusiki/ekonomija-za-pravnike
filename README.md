# Osnove ekonomije za pravnike

[Izv. prof. dr. sc. Petra Palić](https://lusiki.github.io/ekonomija-za-pravnike/autori.html#petra-palic) i [doc. dr. sc. Luka Šikić](https://lusiki.github.io/ekonomija-za-pravnike/autori.html#luka-sikic)

Hrvatsko katoličko sveučilište

Knjigu čitajte u [mrežnom izdanju](https://lusiki.github.io/ekonomija-za-pravnike/). To je glavno izdanje i obnavlja se pri svakoj promjeni na grani main. Isti tekst možete preuzeti kao [PDF za tisak](https://lusiki.github.io/ekonomija-za-pravnike/ekonomija-za-pravnike.pdf), a gumb za preuzimanje nalazi se i uz naslov knjige na svakoj stranici mrežnog izdanja. Najnoviji PDF priložen je i [radnom izdanju na GitHubu](https://github.com/lusiki/ekonomija-za-pravnike/releases/tag/radno-izdanje).

Radno izdanje obuhvaća osam dijelova, 21 poglavlje, 62 odsjeka i šest dodataka. Svako poglavlje završava zadatkom za spis. [Karta po granama prava](https://lusiki.github.io/ekonomija-za-pravnike/pravo-i-ekonomija.html) vodi do konkretnih pitanja. U mrežnom izdanju možete mijenjati pretpostavke u 22 računa i pregledati dvanaest godišnjih nizova za četiri gospodarstva. Svako poglavlje donosi tri stupnjevana računska zadatka, ogledni ispitni odgovor te bilješku za klijenta. U dodacima su rječnik, povezani pravni izvori, literatura i predmetno kazalo. U mapi [ucenje](ucenje) nalazi se osam vježbi i mentorska uputa. Stupanj stručne i pravne provjere prati se zasebno.

Za prvo ili sljedeće predavanje otvorite [postupak obrade s primjerom za 2.2](urednistvo/obrada-predavanja.md), [tablicu pokrivenosti](urednistvo/pokrivenost.tsv), [registar izvora uz izvornu literaturu](urednistvo/izvori.md), [popis pravnih izvora](urednistvo/pravni-izvori.tsv) i [uputu za pisanje poglavlja](urednistvo/stil.md).

## Godišnji nizovi uz 21. poglavlje

[Usporedba](https://lusiki.github.io/ekonomija-za-pravnike/poglavlja/21.html#usporedba) prikazuje podatke za Hrvatsku, europodručje s 21 članicom, EU s 27 članica i SAD. Uz svaki podatak čitajte opis obuhvata u knjizi. Za tiskane zadatke koristite [presjek preuzet 14. prosinca 2026.](podaci/usporedba.csv). U njemu je razdoblje od 2015. do 2025.

Pri objavi i tromjesečno u siječnju, travnju, srpnju i listopadu GitHub Actions pokušava osvježiti mrežni grafikon i CSV. Uzima zajedničke godine za sva četiri područja. Ako se promijeni oblik izvora ili preuzimanje ne uspije, u izdanju ostaje datirani presjek iz repozitorija, a u zapisniku upozorenje. Za provjeru novog izdanja pokrenite `python3 urednistvo/obnovi-podatke.py --out /tmp/usporedba-knjige`. Potrebni su Python 3 i curl. Prije promjene tiskanih tablica pregledajte revizije, definicije i nastavne primjere.

[Urednički pregled izvora i pitanja za recenzente](urednistvo/provjera-izvora.md) razdvaja usporedbe s dostupnim aktima od budućih stručnih potvrda.

## Rad nakon predavanja

1. Snimku, prijepis s vremenskim oznakama i bilješke s ploče pohranite izvan javnog repozitorija. U radnoj tablici koristite interne oznake bez osobnih podataka.
2. U [tablici pokrivenosti](urednistvo/pokrivenost.tsv) pridružite dijelove predavanja odsjecima. Pročitajte tri susjedna stupca o predznanju, zadatku i otvorenom pitanju te ih uskladite s prijepisom. Jedno predavanje može pripadati različitim poglavljima. Ako je tema izostala, označite treba li autorsku dopunu, izvor ili dodatno predavanje.
3. U pripadnom dokumentu u mapi poglavlja razvijte mehanizam kroz pitanje budućeg pravnika. Uvedite intuiciju prije formule i protumačite svaki graf. Za brojke navedite izvor i razdoblje, a za propis nadležnost, službeni izvor i datum provjere.
4. Nakon stručne i autorske provjere unesite ispravke i ažurirajte stanje u tablici. Za učenje uz AI odaberite samo javni nastavni tekst. Primjer u ucenje/najamnina.md zajednički je izvor za knjigu i mentorsku vježbu.
5. Nakon promjene modela usporedite prikaz u pregledniku s tablicom i statičkim grafom u PDF-u. Pri granici od 400 eura model treba dati manjak od 40 stanova, a pri granici od 800 eura manjak od nula stanova.

## Izgradnja

Instalirajte Quarto 1.9.38, R i pakete navedene u [postupku izgradnje](.github/workflows/pages.yml). Pokrenite `python3 urednistvo/provjeri-pokrivenost.py`, `python3 urednistvo/provjeri-primjere.py` i `node urednistvo/provjeri-racune.cjs`. Druga provjera ponovno računa primjere iz devet poglavlja i uspoređuje tablicu za 2025. s godišnjim serijama u CSV-u i mrežnom prikazu. Pri preimenovanju stupaca provjerite može li pronaći tablice. Za uređivanje koristite `quarto preview --to html`. Naredba `quarto render --to all` izgrađuje mrežno izdanje i B5 PDF u mapi _book. Push na main pokreće izgradnju i objavu na GitHub Pages. Konačnu naslovnicu s hrptom pripremite nakon utvrđivanja tiskare i broja stranica.

## Oblikovanje

Izgled knjige zove se Mjera i nalazi se u mapi `dizajn` i u datoteci `tisak/typst-show.typ`. Mrežno izdanje ima dva izgleda koje čitatelj bira u bočnom izborniku, moderni i klasični, a oba imaju svijetlu i tamnu temu. Boje i pisma zadani su u `dizajn/_tokens.scss`, pravila u `dizajn/_mjera.scss`, a otvaranje poglavlja i prekidač izdanja u `dizajn/otvaranje.html`. Slike iz R-a uzimaju boje i temu iz `dizajn/slike.R`. Izgled se može otvoriti i izravno, dodavanjem `?izdanje=klasicno` ili `?izdanje=moderno` adresi stranice.

Uvodni račun, pitanje, datum i opis crteža svakog poglavlja uređuju se na jednom mjestu u `dizajn/atlas.json`. Datoteka `dizajn/atlas.lua` umeće ih iza prvog odlomka. Crteži predmeta nalaze se u `dizajn/predmeti`, a ilustracije dijelova knjige u `dizajn/dijelovi`. Brojevi u nazivima datoteka prate redoslijed u knjizi. Nakon izmjene naslova ili rasporeda usporedite `_quarto.yml`, atlas i raspored u prijelomu. Nakon izgradnje pokrenite `python3 urednistvo/provjeri-oblikovanje.py`.

U PDF-u odaberite prikaz dviju stranica s izdvojenom naslovnicom. Na lijevoj stranici svakog novog dijela nalazi se slikovni sadržaj s poveznicama, a na desnoj prvi spis. Na mreži tipka *Povećaj prikaz* otvara pokus za predavanje. Tipkom Escape vraćate se u poglavlje sa sačuvanim vrijednostima.

## Urednički uzor

Iz [knjige Statistika](https://github.com/lusiki/statistika-knjiga/tree/e240baee664772257895ccd388672d65e25c3911) preuzeta su načela zajedničkog izvora za web i tisak, formata B5, statičkog para uz interaktivnu sliku, provjere empirijskih tvrdnji i zasebnog materijala za učenje uz AI. Ovaj projekt za PDF koristi Typst dostupan uz Quarto.
