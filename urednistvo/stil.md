# Kako pisati novo poglavlje

Ova uputa opisuje zajednički predložak za 21 poglavlje radnog izdanja. Postupak preuzimanja građe iz predavanja opisan je u [obradi predavanja](obrada-predavanja.md), a ovdje je ono što mora vrijediti za gotov tekst. Kad se uputa i napisano poglavlje razilaze, prednost ima uputa, a razliku valja ispraviti u poglavlju.

## Pravila koja već vrijede

Tekst se piše izravno na hrvatskom, za studenta prve godine prava. Prijepis predavanja služi kao građa i nikada se ne lijepi u poglavlje, ni dijelom ni prepričan rečenicu po rečenicu. Snimke, prijepisi, bilješke s predavanja i radne tablice s privatnim oznakama ostaju izvan javnog repozitorija. U tekstu nema imena studenata ni drugih osobnih podataka iz nastave.

Pravo se navodi iz primarnog izvora, s člankom, stavkom i točkom te poveznicom na službeni ili pročišćeni tekst. Novinski članak ili sažetak može privremeno poslužiti samo uz napomenu u registru izvora da ga treba zamijeniti. Svaka nova odredba upisuje se u [popis pravnih izvora](pravni-izvori.tsv) sa stanjem pravne recenzije „Čeka”. Datum pravne recenzije upisuje se tek kad ju je recenzent doista obavio.

Slike se izrađuju u R-u, s paketom ggplot2, iz koda u samom poglavlju. Iznosi su u eurima. Stvarni podaci uzimaju se u najnovijoj dostupnoj inačici, a uz svaku seriju stoje izvor, šifra serije, jedinica i datum preuzimanja. Zamišljeni brojevi biraju se tako da se mogu izračunati napamet i u izvorima poglavlja izrijekom se kaže da su zamišljeni.

Tekst teče u odlomcima. Nabrajanje u natuknicama koristi se samo u dodacima i uputama, nikada u nastavnom tekstu poglavlja. Tablica je dopuštena kad čitatelj iz nje nešto računa.

## Predložak poglavlja

**Naslov.** Kratko pitanje ili prizor koji čitatelj može zamisliti, primjerice „Sudnica ili škola?” ili „Ista cijena na dvije benzinske postaje”. Stručni naziv teme ostaje u stupcu „Tema” tablice pokrivenosti.

**Uvodni spis.** Prvi odlomak počinje danom i datumom iz vremenske crte niže i stavlja osobu pred odluku. Do kraja uvoda ta osoba ili netko tko joj pomaže postavlja dva pitanja, jedno na koje odgovara propis i jedno na koje propis ne može odgovoriti. Uvod završava rečenicom koja kaže koji će ekonomski alat poglavlje izgraditi i kojim redom.

**Što već znate.** Odlomak s tim naslovom imenuje pojmove iz prethodnih poglavlja koje ovo poglavlje koristi, s brojem poglavlja i osobom uz koju su uvedeni. Izostaje samo u 1. poglavlju.

**Postavke za slike.** Odmah nakon uvoda stoji skriveni blok `postavke-NN` koji učitava zajedničke boje i temu naredbom `source("../dizajn/slike.R")`. Ondje su `tinta`, temeljne boje `boja_modra`, `boja_oker`, `boja_crvena` i `boja_siva`, imena uloga poput `boja_ponude` i `boja_propisa` te funkcija `tema_knjige()`. Poglavlje koje treba legendu ispod slike dodaje redak `tema_knjige <- function() tema_mjere("bottom")`. Boje se ne upisuju heksadecimalnim kodom u poglavlje, da bi slike pratile izgled knjige. Svaka slika ima oznaku `fig-…`, opis ispod slike koji sam za sebe kaže što se vidi i koji je zaključak, opis za čitače zaslona u `fig-alt` te `dev: png` i `dpi: 200`.

**Odsjeci.** Naslov odsjeka je pitanje ili kratka rečenica za čitatelja, a sidro `{#tema-N-M}` veže ga uz redak tablice pokrivenosti. Odsjek ide od osobe iz spisa preko mehanizma običnim jezikom do slike ili formule i natrag do osobe. Unutar odsjeka koriste se podnaslovi u istom retku, podebljani i sa završnom točkom. **Riješeni primjer.** pokazuje račun do kraja, **Provjerite.** postavlja jedno ili dva kratka pitanja, a **Zadatak.** traži nešto više. Formula za one koji žele više ide u sklopivi okvir `callout-note`. Stvarni predmet stoji u okviru `callout-note` s naslovom „Iz sudske prakse · …” ili „Iz prakse AZTN-a · …”, u odsjeku na koji se odnosi, jedan po poglavlju. Okvir prepričava činjenice, navodi što je sud ili tijelo odlučilo s točkama odluke, u posljednjem odlomku čita odluku jezikom odsjeka i završava navodom izvora u kurzivu, s datumom autorske provjere. Svaki takav predmet upisuje se i u popis pravnih izvora. Vježba koju dijele knjiga i asistent stoji u mapi `ucenje` i uključuje se naredbom `include`.

**Bilješka za spis.** Svako poglavlje završava odsjekom `## Bilješka za spis {.unnumbered}`. To je pravnički zadatak vezan uz uvodni spis, u tri odlomka s podebljanim naslovima.

- **Za koga i do kada.** Primatelj je osoba iz uvodnog spisa ili netko tko je zastupa. Rok se uklapa u vremensku crtu, a opseg je najviše jedna stranica.
- **Što bilješka mora sadržavati.** Tri odlomka bilješke, uvijek istim redom. Prvi daje ekonomski odgovor s računom iz poglavlja. Drugi navodi pravni okvir s člancima. Treći odvaja ono što se tvrdi na temelju modela od onoga što se tvrdi na temelju propisa i imenuje podatak koji nedostaje.
- **Odakle crpite pravo.** Odredbe iz poglavlja na koje se bilješka oslanja, s člancima, i uputa na Dodatak D. Ovdje se ne uvodi ni jedan propis koji se ne spominje u tekstu poglavlja.

**Što još ne znamo.** Odlomak imenuje pretpostavku koju je poglavlje zadržalo, postavlja pitanje koje iz nje slijedi i kaže kojom osobom i kojim prizorom počinje iduće poglavlje.

**Izvori za ovo poglavlje.** Udžbenici iz nastavnog plana s brojevima poglavlja, popis zamišljenih brojeva i osoba, izvori i datumi preuzimanja podataka, datum autorske provjere pravnih navoda i odredbe koje pravni recenzent tek treba potvrditi.

## Osobe, mjesta i vremenska crta

Knjiga se može čitati kao jedan dugi spis. Osobe se vraćaju, a radnja većine poglavlja pada u prosinac 2026. Novo poglavlje treba se uklopiti u tu crtu ili izrijekom označiti promjenu vremena.

| Kada | Poglavlje | Osobe i mjesto | Kamo se vraća |
|---|---|---|---|
| četvrtak, 4. prosinca 2025. | 8 | ulagačica odlučuje kako uložiti 9.500 eura | isplata godinu poslije u 9. poglavlju |
| utorak, 27. listopada 2026. | 6 | vozač koji fotografira dvije benzinske postaje na istom raskrižju s cijenom od 1,69 eura, istražiteljica AZTN-a | ista uredba o gorivu spominje se u 2.2 |
| četvrtak, 3. prosinca 2026. | 1 | pravnica u gradskoj upravi, pročelnica pravne službe, stara vojarna s pet paviljona, škola u dvije smjene, općinski sud, Ministarstvo pravosuđa | isti grad u 5., 10., 11., 16. i 17. poglavlju |
| petak, 4. prosinca 2026. | 9 | ulagačica kojoj je dospjela obveznica od 10.000 eura i koja odvjetničkom uredu iznajmljuje prostor za 800 eura mjesečno | ista ulagačica bira u 8. poglavlju |
| subota, 5. prosinca 2026. | 2 | Ana, mlada pravnica koja u Zagrebu traži stan za 400 eura, vijećnica koja predlaže granicu najamnine | ista krivulja potražnje za stanovima vraća se u 3. i 4. poglavlju |
| ponedjeljak, 7. prosinca 2026. | 3 | dvije pekarnice, A i B, na trgu grada od šezdesetak tisuća stanovnika, Marta, Filip i treći kupac iz supermarketa, istražiteljica AZTN-a | Marta i Filip u 4. poglavlju, Studenac/Pemo u 6.5 |
| utorak, 8. prosinca 2026. | 4 | Petra, studentica prve godine, i rabljeni udžbenik rimskog prava za 20 eura | knjižara i udžbenik u 4.3 i 4.4 |
| početak prosinca 2026., rok u petak | 12 | pogon za preradu voća s 300 radnika u gradu od dvanaest tisuća stanovnika, pravnica sindikata, kolektivni ugovor koji istječe 31. prosinca | isti kolektivni ugovor u 13. poglavlju |
| ponedjeljak, 7. prosinca 2026. | 10 | grad naručuje dogradnju škole za 100.000 eura | ulaganje i javni radovi u 11. i 16. poglavlju |
| utorak, 8. prosinca 2026. | 11 i 13 | dobavljačica prozora razmatra otvaranje pogona, sindikat pregovara o plaćama | dva odvojena spisa iz 10. i 12. poglavlja |
| srijeda i četvrtak, 9. i 10. prosinca 2026. | 14 i 15 | knjižara plaća tiskaru novcem od kredita, obje provjeravaju kamate na ranije kredite | knjižara iz 4. poglavlja |
| četvrtak, 10. prosinca 2026. | 7 | stanarke nasuprot tvornici, čađa i rasvjeta na trgu | vanjski učinci i financiranje filtra u 8. poglavlju |
| petak i ponedjeljak, 11. i 14. prosinca 2026. | 16 i 17 | most do škole za četiri milijuna eura | od manjka do suglasnosti za zaduživanje |
| od utorka do petka, 15. do 18. prosinca 2026. | 18 do 21 | uvoznik stotinu zaslona | račun u dolarima, carina, euro i izvještaj vlasnicima |
| nekoliko tjedana nakon 3. prosinca | 5 | isti grad, pročelnica i vijećnica, privatno poduzeće koje nudi drugi vodovod, odvjetnički ured iz primjera troškova | |

Putovi slučajeva kroz poglavlja opisani su u tablici „Slučajevi kojima se vrijedi vratiti” u [obradi predavanja](obrada-predavanja.md).

Čitatelju se obraća u drugom licu množine. Osobe u spisu imaju ime samo kad se vraćaju, a ostale se zovu prema ulozi, pročelnica, vijećnica, istražiteljica. Osoba koja se vraća zadržava ime, ulogu i rod.

## Nazivi i zapis

Jednom uveden stručni naziv koristi se dosljedno u cijeloj knjizi. Engleski izraz dodaje se u zagradi i kurzivom samo pri prvoj pojavi.

Za *consumer surplus* i *producer surplus* glavni su nazivi potrošačev i proizvođačev probitak, a višak se spominje samo kao usporedni naziv. Pojam *deadweight loss* je mrtvi teret. Za *relevant market* koristi se mjerodavno tržište, za *diversion ratio* omjer preusmjeravanja, za *critical loss* kritični gubitak, a za *SSNIP* test hipotetskog monopolista. Za stan se plaća najamnina, a za poslovni prostor zakupnina. Indeks potrošačkih cijena DZS-a je IPC, a harmonizirani indeks HIPC. Prodavatelj koji cijenu prihvaća je *price taker*, a onaj koji je bira *price maker*. Za kratice troškova koriste se $MC$, $ATC$, $AVC$ i $MR$ u matematičkom zapisu.

Brojevi se pišu s decimalnim zarezom i točkom za tisuće, primjerice 1.130 eura i 12,9 %, s razmakom prije znaka postotka. Razlika dviju stopa zove se postotni bod. Datum se piše riječima, 5. prosinca 2026. U tekstu se piše eura, a znak € samo u slikama i opisima slika.

## Navođenje propisa i presuda

Pri prvom spominjanju u poglavlju propis se navodi punim nazivom, a kratica u zagradi uvodi se samo ako se poslije koristi, primjerice Zakon o zaštiti tržišnog natjecanja (ZZTN). U tekstu se članak piše riječima i rednim brojem, članak 7., članak 9. stavak 2. ili članak 3. točka 21. Skraćeni oblik čl. 7. koristi se samo u registru izvora i u popisu pravnih izvora.

Poveznica stoji iza rečenice koju podupire. Tekst poveznice je puni naziv akta i glasilo, s godinom ispisanom u četiri znamenke, primjerice Zakon o zaštiti potrošača, NN 19/2022 i 59/2023. Kad poveznica vodi na pročišćeni tekst, umjesto glasila piše pročišćeni tekst. Članci se u tekstu poveznice navode samo kad ih rečenica ispred nje ne imenuje. Presuda Suda Europske unije navodi se nazivom predmeta u kurzivu i brojem, *Wood Pulp* (C-89/85), uz točku presude kad se preuzima određena tvrdnja. Ugovor o funkcioniranju Europske unije u tekstu se zove UFEU.

Kad se propis prepričava prema starijem ili neslužbenom tekstu, to se kaže u izvorima poglavlja, uz odredbe koje treba usporediti s važećim tekstom.

## Popis pravnih izvora

[Popis pravnih izvora](pravni-izvori.tsv) ima jedan redak za svaku odredbu ili presudu iz teksta. Oznaka upućuje na [registar izvora](izvori.md), a odsjeci na sidra u rukopisu. Broj poglavlja bez odsjeka označava uvodni spis tog poglavlja. Rubrika „Pravna recenzija” prima vrijednosti „Čeka”, „Provjereno” i „Treba ispraviti”. Iz popisa se pri izgradnji knjige sastavlja Dodatak D.

Kad novo poglavlje navede odredbu, dodajte redak. Kad pravni recenzent provjeri navod, upišite stanje, datum i po potrebi napomenu, a tekst poglavlja uskladite s nalazom. Za poveznicu na početak poglavlja dodajte sidro naslovu i poveznici, npr. `08.qmd#poglavlje-08`. Za popis pravnih izvora koristite `../dodaci/D.qmd#pravni-izvori`. Tako se u PDF-u otvara stranica knjige. Nakon prijeloma provjera kodiranja uz pomoć alata `pdfinfo` traži i zaostale poveznice na lokalne datoteke rukopisa.

Naredba `python3 urednistvo/provjeri-pokrivenost.py` provjerava jesu li oznake poznate, postoje li navedeni odsjeci i je li datum upisan samo uz obavljenu recenziju.

## Karta prava

Stranica [od grane prava do ekonomskog alata](../pravo-i-ekonomija.qmd) na početku knjige navodi za svaku granu prava odsjeke i alate koji joj služe i povezuje ih sa spisom. Kad promijenite primjer ili odredbu, provjerite upućuje li karta i dalje na pravo mjesto.
