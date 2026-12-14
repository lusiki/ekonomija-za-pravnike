// Isti računi služe prikazu u poglavlju i provjeri graničnih vrijednosti.
(() => {
  const modeli = {
    paviljoni(k) {
      return { sud:4*k, skola:30-k*(k+1), iduci:2*(k+1) };
    },
    kruh(p,q) {
      return { prihod:p*q, promjena:p*q-400, e:((q-200)/(q+200))/((p-2)/(p+2)) };
    },
    knjige(p) {
      const q = 10*(40-p);
      return { q, vise:q*(p-20), gubitak:(200-q)*(p-20)/2 };
    },
    mreza(q,n) {
      return { fiksni:6*n, ukupno:6*n+.5*q, prosjek:6*n/q+.5 };
    },
    lijek(q,c) {
      const p=11-q, optimum=(11-c)/2;
      return { p, doprinos:1000*(p-c)*q, gubitak:500*(11-c-q)**2, optimum };
    },
    ugljik(t) {
      const mjere=[20,45,80].filter(c=>c<t), ostaje=3-mjere.length;
      return { ostaje, trosak:mjere.reduce((a,b)=>a+b,0), porez:ostaje*t };
    },
    obveznica(i,n) {
      const cijena=10000/(1+i/100)**n;
      return { cijena, razlika:10000-cijena, jedan:cijena*(1+i/100) };
    },
    kosarica(p,r) {
      const najam=800*(1+r/100);
      return { najam, realno:najam/(1+p/100), posto:100*((1+r/100)/(1+p/100)-1) };
    },
    islm(a,b) {
      const i=(a-b)/10;
      return { i, y:b+5*i, ostatak:5000-1000*i };
    },
    rad(n,u) {
      return { ljudi:n*u/100, posao:n*(1-u/100), udio:n*u/1000 };
    },
    phillips(e,u,s) {
      const jaz=-.5*(u-6);
      return { jaz, inflacija:e+jaz+s, razlika:jaz+s };
    },
    grad(novi,izuzeto) {
      const osnovica=25-izuzeto, iznos=3.5+novi;
      return { osnovica, udio:100*iznos/osnovica, prostor:.2*osnovica-iznos };
    },
    dolar(p,f) {
      return { danas:10000*p, fiksno:10000*f, razlika:10000*(p-f) };
    },
    trgovina(z,t) {
      return { a:4*t-2*z, b:6*z-8*t };
    },
    carina(t,p) {
      const namet=.9*t;
      return { namet:100*namet, trosak:90+namet, ostaje:p-90-namet };
    },
    euro(p,i) {
      return { cijene:4.9-p, kamata:2.6-i, oba:p<=4.9 && i<=2.6 };
    },

    svjetlo(cijena, sati) {
      const korist = [12, 9, 3].slice(0, sati).reduce((a,b) => a+b, 0);
      return { korist, trosak: cijena*sati, neto: korist-cijena*sati,
        najbolje: [12,9,3].filter(x => x > cijena).length };
    },
    skola(uvoz, udio) {
      const prvi = 100000 - uvoz, c = udio/100;
      return { prvi, drugi: prvi*c, treci: prvi*c*c, ukupno: prvi/(1-c) };
    },
    depoziti(stopa, n) {
      const r = stopa/100, granica = 1000/r;
      const ukupno = granica*(1-(1-r)**n);
      return { ukupno, prirast: ukupno-1000, granica, pricuve: ukupno*r };
    },
    kamata(stopa, inflacija) {
      const isplata = 1000*(1+stopa/100), realno = isplata/(1+inflacija/100);
      return { isplata, realno, stopa: (realno-1000)/10, procjena: stopa-inflacija };
    },
    dug(izdanje, rashodi) {
      const saldo = 50-rashodi, novac = saldo+izdanje-4;
      return { saldo, primarni: saldo+2, novac, dug: 60+izdanje-4 };
    }
  };
  if (typeof document === "undefined") {
    if (typeof module !== "undefined") module.exports = modeli;
    return;
  }
  const format = (v, d = 0) => new Intl.NumberFormat("hr-HR", {
    minimumFractionDigits:d, maximumFractionDigits:d, useGrouping:"always"
  }).format(Math.abs(v) < 1e-8 ? 0 : v).replace("-","−");
  const eur = v => format(v,2) + " €";
  const mil = v => format(v) + " mil. €";
  const opisi = {
    paviljoni: {
      naslov:"Još jedan paviljon za sud",
      pitanje:"Školi ostaju paviljoni s najviše učionica. Hoće li treća skupina od četiri sudnice stajati više učionica nego druga?",
      polja:[["Paviljoni za sud",0,5,1,2,""]],
      ishod:x=>[["Sudnice",x.sud],["Učionice",x.skola],["Žrtvovane učionice",30-x.skola]],
      tumaci:x=>x.sud===20?"Sud je zauzeo sve paviljone.":"Još četiri sudnice smanjile bi broj učionica za "+x.iduci+"."
    },
    kruh: {
      naslov:"Poskupljenje i dnevni prihod",
      pitanje:"Polazište je 200 kruhova po 2 €. Koliko komada smijete izgubiti prije nego što prihod počne padati?",
      polja:[["Nova cijena",2.05,3,.05,2.2,"€"],["Nova prodaja",100,200,1,160,"kom."]],
      ishod:x=>[["Prihod",eur(x.prihod)],["Promjena prihoda",eur(x.promjena)],["Lučna elastičnost",format(x.e,2)]],
      tumaci:x=>Math.abs(x.promjena)<1e-6?"Prihod je ostao jednak.":x.promjena<0?"Prodaja pada dovoljno snažno da nadjača poskupljenje. Za dobit trebate još i trošak.":"Veća cijena pokriva pad prodaje. Odvojite prihod od dobiti."
    },
    knjige: {
      naslov:"Tko je odustao od knjige?",
      pitanje:"Cijena polazi od 20 €. Može li iznos koji su kupci platili više pasti dok sve više studenata odustaje?",
      polja:[["Nova cijena",20,40,1,25,"€"]],
      ishod:x=>[["Kupljeno",x.q],["Ukupno preplaćeno",eur(x.vise)],["Izgubljeni probitak onih koji odustaju",eur(x.gubitak)]],
      tumaci:x=>x.q===0?"Nitko ne kupuje. Cijeli početni probitak nestaje.":"Preplaćeni iznos odnosi se na kupljene primjerke. Broj onih kojih više nema na računu iznosi "+(200-x.q)+"."
    },
    mreza: {
      naslov:"Jedna ulica, dvije mreže",
      pitanje:"Svaka mreža stoji šest milijuna eura godišnje, a kubik još 0,50 €. Što će udvostručenje mreže učiniti trošku po kubiku?",
      polja:[["Ukupna isporuka",1,10,.5,4,"mil. m³"],["Broj mreža",1,2,1,1,""]],
      ishod:x=>[["Stalni trošak",mil(x.fiksni)],["Ukupni trošak",eur(x.ukupno*1e6)],["Po kubiku",eur(x.prosjek)]],
      tumaci:(x,[q,n])=>n===1?"Uz istu ukupnu isporuku još jedna mreža dodala bi "+eur(6/q)+" po kubiku.":"Usporedite uštedu na mreži s drugim prednostima, primjerice pouzdanošću isporuke."
    },
    lijek: {
      naslov:"Količina za prodavatelja i za društvo",
      pitanje:"Cijena iznosi 11 umanjeno za broj tisuća kutija. Hoće li prodavatelj odabrati količinu pri kojoj nestaje gubitak blagostanja?",
      polja:[["Prodaja",0,10,.5,4,"tis. kutija"],["Granični trošak",1,7,1,3,"€"]],
      ishod:x=>[["Cijena",eur(x.p)],["Prihod iznad promjenjivog troška",eur(x.doprinos)],["Gubitak blagostanja",eur(x.gubitak)]],
      tumaci:(x,[q,c])=>"Uz jedinstvenu cijenu doprinos pokriću najveći je pri "+format(x.optimum,1)+" tis. kutija. Društveni višak najveći je pri "+format(11-c)+" tis. kutija. "+(q>11-c?"Posljednje kutije stoje više nego što ih kupci vrednuju.":"")
    },
    ugljik: {
      naslov:"Platiti porez ili smanjiti emisiju?",
      pitanje:"Pogon ispušta tri tone. Uklanjanje stoji redom 20, 45 i 80 € po toni. Koliko će tona ostati pri porezu od 50 €?",
      polja:[["Porez po preostaloj toni",0,100,5,50,"€"]],
      ishod:x=>[["Preostale tone",x.ostaje],["Trošak uklanjanja",eur(x.trosak)],["Porez ukupno",eur(x.porez)]],
      tumaci:(x,[t])=>[20,45,80].includes(t)?"Na granici su obje odluke jednako skupe. Prikaz računa da pogon radije plaća porez.":"Pogon uklanja svaku tonu čije je uklanjanje jeftinije od poreza. Ukupno izdvaja "+eur(x.trosak+x.porez)+"."
    },
    obveznica: {
      naslov:"Koliko biste platili za 10.000 €?",
      pitanje:"Nema kupona i isplata je sigurna. Gubi li više na cijeni dulja ili kraća obveznica kad traženi prinos poraste?",
      polja:[["Godišnji prinos",0,12,.25,5,"%"],["Do isplate",1,10,1,1,"god."]],
      ishod:x=>[["Danas",eur(x.cijena)],["Za godinu uz isti prinos",eur(x.jedan)],["Diskont danas",eur(x.razlika)]],
      tumaci:(x,[i,n])=>"Uz prinos viši za jedan postotni bod današnja bi cijena bila niža za "+eur(x.cijena-10000/(1+(i+1)/100)**n)+"."
    },
    kosarica: {
      naslov:"Koliko vrijedi novi iznos zakupnine?",
      pitanje:"Zakupnina je bila 800 €. Koja promjena čuva njezinu kupovnu moć?",
      polja:[["Rast cijena košarice",-5,15,.5,6,"%"],["Promjena zakupnine",-5,15,.5,4,"%"]],
      ishod:x=>[["Novi iznos",eur(x.najam)],["Po starim cijenama",eur(x.realno)],["Realna promjena",format(x.posto,2)+" %"]],
      tumaci:x=>Math.abs(x.posto)<1e-6?"Kupovna moć ostaje ista.":x.posto>0?"Zakupodavac može kupiti veću košaricu.":"Za isti broj košarica zakupodavcu bi trebalo više novca."
    },
    islm: {
      naslov:"Dvije ravnoteže i jedan pogon",
      pitanje:"IS daje Y = A − 5i, a LM daje Y = B + 5i. Hoće li projekt od 100.000 € uz primitak od 105.000 € preživjeti pomak A na 140?",
      polja:[["Početni član IS (A)",100,160,5,120,""],["Početni član LM (B)",60,100,5,80,""]],
      ishod:x=>[["Kamata",format(x.i,1)+" %"],["Proizvodnja",format(x.y,1)+" mil. €"],["Nakon otplate",eur(x.ostatak)]],
      tumaci:x=>x.ostatak===0?"Projekt upravo pokriva otplatu.":"Uz pretpostavku da banka odmah primijeni tu stopu projekt "+(x.ostatak>0?"daje višak.":"ostavlja manjak.")
    },
    rad: {
      naslov:"Tisuću mladih, dva nazivnika",
      pitanje:"Ako se poveća broj aktivnih, može li uz istu stopu nezaposlenosti porasti broj nezaposlenih?",
      polja:[["Aktivni među tisuću mladih",100,1000,1,297,""],["Stopa nezaposlenosti",0,50,.1,18.3,"%"]],
      ishod:x=>[["Nezaposleni, približno",format(Math.round(x.ljudi))],["Zaposleni, približno",format(Math.round(x.ljudi+x.posao)-Math.round(x.ljudi))],["Nezaposleni među svim mladima",format(x.udio,2)+" %"]],
      tumaci:(x,[n])=>"Izvan radne snage ostaje "+(1000-n)+" osoba. Za stopu nezaposlenosti nazivnik je "+n+"."
    },
    phillips: {
      naslov:"Ista nezaposlenost, drukčija inflacija",
      pitanje:"Ravnotežna stopa je 6 %. Koliko se inflacija mijenja ako se šok poveća za tri boda?",
      polja:[["Očekivana inflacija",0,10,.5,2,"%"],["Nezaposlenost",2,12,.5,4,"%"],["Troškovni šok",-4,6,.5,0,"bodova"]],
      ishod:x=>[["Doprinos tržišta rada",format(x.jaz,2)+" bod."],["Inflacija",format(x.inflacija,2)+" %"],["Otklon od očekivanja",format(x.razlika,2)+" bod."]],
      tumaci:(x,[e,u])=>u===6?"Otklon od očekivanja u cijelosti dolazi od šoka.":"Uz zadani nagib svaki dodatni bod nezaposlenosti smanjuje inflaciju za pola boda, dok šok i očekivanja ostaju isti."
    },
    grad: {
      naslov:"Stane li most u proračun?",
      pitanje:"Prihodi su 25 milijuna eura, postojeće obveze 3,5 milijuna. Hoće li smanjenje novog godišnjeg tereta na 480.000 € biti dovoljno za račun uz granicu od 20 %?",
      polja:[["Nova godišnja obveza",0,1.5,.01,.6,"mil. €"],["Isključenja iz osnovice",0,10,.1,5,"mil. €"]],
      ishod:x=>[["Osnovica",eur(x.osnovica*1e6)],["Opterećenje",format(x.udio,2)+" %"],["Preostali prostor",eur(x.prostor*1e6)]],
      tumaci:x=>x.prostor < -1e-8?"Prag je premašen. Provjerite primjenjuje li se iznimka.":"Iznos je unutar praga. Provjerite svrhu, odluku i suglasnost zasebno."
    },
    dolar: {
      naslov:"Zaključati tečaj za 10.000 dolara?",
      pitanje:"Koliko biste platili ako dolar na dan dospijeća stoji manje nego u terminskom ugovoru?",
      polja:[["Tečaj na dospijeću",.75,1.15,.01,.99,"€/USD"],["Dogovoreni tečaj",.75,1.15,.01,.92,"€/USD"]],
      ishod:x=>[["Kupnja na dospijeću",eur(x.danas)],["Terminski ugovor",eur(x.fiksno)],["Ušteda uz ugovor",eur(x.razlika)]],
      tumaci:x=>x.razlika<0?"Za izvjesnost ovdje plaćate više. Promijenite samo tržišni tečaj.":"Unaprijed poznat izdatak ne ovisi o tržišnom tečaju na dan plaćanja. Troškove ugovaranja smo zanemarili."
    },
    trgovina: {
      naslov:"Mogu li obje zemlje uštedjeti sate?",
      pitanje:"Zemlja A daje zaslone, a B pisače. Za zaslon i pisač A treba 2 i 4 sata, B treba 6 i 8. Koji omjer odgovara objema?",
      polja:[["Zasloni iz A",1,12,1,3,""],["Pisači iz B",1,6,1,2,""]],
      ishod:x=>[["Ušteda A",format(x.a)+" h"],["Ušteda B",format(x.b)+" h"]],
      tumaci:x=>x.a>0&&x.b>0?"Obje štede vrijeme. Kolike troškove prijevoza mogu podnijeti?":x.a<0||x.b<0?"Zemlja "+(x.a<0?"A":"B")+" troši više sati nego uz vlastitu proizvodnju.":"Jednoj je zemlji svejedno. Potražite omjer pri kojem obje štede."
    },
    carina: {
      naslov:"Tko snosi carinu?",
      pitanje:"Sto zaslona vrijedi 9.000 €. Ako prodajna cijena poraste za 5 €, je li cijela carina od 10 % prenesena na kupca?",
      polja:[["Ogledna stopa",0,25,1,10,"%"],["Prodajna cijena",95,135,1,110,"€"]],
      ishod:x=>[["Carina za pošiljku",eur(x.namet)],["Trošak po zaslonu",eur(x.trosak)],["Preostaje po zaslonu",eur(x.ostaje)]],
      tumaci:x=>"Prije ostalih troškova razlika za svih sto prodanih zaslona iznosi "+eur(100*x.ostaje)+". Promjena prodaje može promijeniti zaključak."
    },
    euro: {
      naslov:"Dva uvjeta iz ocjene 2022.",
      pitanje:"Referentne vrijednosti držimo na 4,9 % i 2,6 %. Što se događa kad je jedna stopa točno na granici?",
      polja:[["Prosječna inflacija",0,8,.1,4.7,"%"],["Dugoročna kamata",0,6,.1,.8,"%"]],
      ishod:x=>[["Do granice za cijene",format(x.cijene,1)+" bod."],["Do granice za kamate",format(x.kamata,1)+" bod."]],
      tumaci:x=>x.oba?"Obje su stope unutar granice. Preostaju druge provjere iz 20. poglavlja.":"Negativan razmak znači prekoračenje. Bolji rezultat na drugom kriteriju to ne nadoknađuje."
    },

    svjetlo: {
      naslov:"Koliko sati ostaviti svjetlo upaljeno?",
      pitanje:"Promijenite cijenu sata pa pronađite najveću ukupnu neto korist.",
      polja:[["Cijena po satu",1,14,1,8,"€"],["Broj sati",0,3,1,2,""]],
      ishod: x => [["Korist", eur(x.korist)],["Trošak", eur(x.trosak)],["Neto korist", eur(x.neto)]],
      tumaci: (x, [p,n]) => {
        const sljedeci = [12,9,3][n], prethodni = [12,9,3][n-1];
        if (p === sljedeci || p === prethodni) return "Jedan sat vrijedi točno koliko i stoji. I s njim i bez njega neto korist je jednaka.";
        if (n < x.najbolje) return "Još jedan sat povećao bi neto korist za " + eur(sljedeci-p) + ".";
        if (n > x.najbolje) return "Izostavite posljednji sat. Neto korist povećat će se za " + eur(p-prethodni) + ".";
        return "Ovim izborom postižete najveću neto korist. Ostaje pitanje kako raspodijeliti trošak.";
      }
    },
    skola: {
      naslov:"Koliko narudžbi pokreće učionica?",
      pitanje:"Račun grada ostaje 100.000 €. Predvidite što će promijeniti već prvi krug.",
      polja:[["Uvoz u cijeni radova",0,100000,5000,20000,"€"],["Udio dohotka potrošen na domaća dobra",0,90,5,50,"%"]],
      ishod:x=>[["Prvi krug",eur(x.prvi)],["Drugi krug",eur(x.drugi)],["Treći krug",eur(x.treci)],["Svi krugovi zajedno",eur(x.ukupno)]],
      tumaci:(x,[u,c])=> u===100000 ? "Cijeli iznos odlazi na uvoz. Ova narudžba u modelu ne stvara domaći dohodak." :
        "Za svaki euro početne domaće narudžbe uz stalne cijene i slobodne kapacitete ukupno nastaje " + eur(1/(1-c/100)) + " domaće proizvodnje."
    },
    depoziti: {
      naslov:"Gdje završava niz pologa?",
      pitanje:"Počnite s 1.000 €. Svaki kredit ponovno se polaže u cijelosti.",
      polja:[["Udio pričuve",5,100,1,10,"%"],["Broj krugova",1,40,1,10,""]],
      ishod:x=>[["Depoziti ukupno",eur(x.ukupno)],["Iznad prvog pologa",eur(x.prirast)],["Pričuve ukupno",eur(x.pricuve)],["Granični zbroj depozita",eur(x.granica)]],
      tumaci:(x,[r])=>r===100 ? "Cijeli polog ostaje u pričuvi. Nema novog kredita za sljedeći krug." :
        "Do graničnog zbroja preostaje " + eur(x.granica-x.ukupno) + ". Broje se krugovi, a ista banka može sudjelovati više puta."
    },
    kamata: {
      naslov:"Koliko vrijedi isplata za godinu dana?",
      pitanje:"Ulog je 1.000 €. Usporedite točan račun s oduzimanjem inflacije od nominalne stope.",
      polja:[["Nominalna stopa",0,20,1,8,"%"],["Inflacija", -5,25,1,3,"%"]],
      ishod:x=>[["Isplata",eur(x.isplata)],["Po početnim cijenama",eur(x.realno)],["Realna stopa",format(x.stopa,2)+" %"],["Brza procjena",format(x.procjena,2)+" %"]],
      tumaci:(x,[i,p])=> i===p ? "Isplatom možete kupiti upravo onoliko koliko ste mogli na početku." :
        "Kupovna moć " + (i>p ? "raste" : "pada") + " za " + eur(Math.abs(x.realno-1000)) + " po početnim cijenama."
    },
    dug: {
      naslov:"Može li isti manjak pratiti različit dug?",
      pitanje:"Prihodi su 50, kamate 2, početni dug 60, a dospjela glavnica 4 milijuna eura. Mijenjajte po jedan iznos.",
      polja:[["Novo izdanje obveznica",0,12,1,8,"mil. €"],["Rashodi s kamatama",48,58,1,53,"mil. €"]],
      ishod:x=>[["Godišnji saldo",mil(x.saldo)],["Primarni saldo",mil(x.primarni)],["Promjena novca",mil(x.novac)],["Dug 31. prosinca",mil(x.dug)]],
      tumaci:x=> x.novac < 0 ? "Za taj plan treba povući " + mil(-x.novac) + " s računa. Provjerite je li početno stanje dovoljno." :
        x.novac > 0 ? "Na računu ostaje " + mil(x.novac) + " više nego na početku godine. Izdavanje obveznica ne mijenja godišnji saldo." :
        "Početni i završni novčani saldo jednaki su. Promjena duga u ovom primjeru odgovara manjku ili smanjenju duga zbog viška."
    }
  };
  function dodaj(roditelj, oznaka, tekst, klasa) {
    const element = document.createElement(oznaka);
    if (klasa) element.className = klasa;
    if (tekst !== undefined) element.textContent = tekst;
    roditelj.append(element);
    return element;
  }
  // Zajedničko mjerilo obaju redaka ostaje isto pri pomicanju klizača.
  // Prva dva broja određuju krajeve osi, zatim slijede jedinica i broj decimala.
  const usporedbe = {
    paviljoni:x=>[0,30,"",0,["Preostale učionice",x.skola],["Žrtvovane učionice",30-x.skola]],
    kruh:x=>[0,600,"€",2,["Prihod prije promjene",400],["Novi prihod",x.prihod]],
    knjige:x=>[0,200,"",0,["Studenti koji kupuju",x.q],["Studenti koji odustaju",200-x.q]],
    mreza:(x,[q,n])=>[0,12.5,"€/m³",2,["Jedna mreža",modeli.mreza(q,1).prosjek,n===1],["Dvije mreže",modeli.mreza(q,2).prosjek,n===2]],
    lijek:(x,[q])=>[0,10,"tis.",1,["Odabrana prodaja",q],["Prodaja za najveći doprinos pokriću",x.optimum],["Prodaja za najveći društveni višak",2*x.optimum]],
    ugljik:x=>[0,3,"t",0,["Uklonjeno",3-x.ostaje],["Oporezovano",x.ostaje]],
    svjetlo:x=>[0,42,"€",2,["Ukupna korist",x.korist],["Ukupni trošak",x.trosak]],
    obveznica:x=>[0,10000,"€",2,["Današnja cijena",x.cijena],["Isplata na dospijeću",10000]],
    kosarica:x=>[0,1000,"€",2,["Stara zakupnina",800],["Nova po starim cijenama",x.realno]],
    skola:x=>[0,100000,"€",2,["Prvi krug",x.prvi],["Drugi krug",x.drugi],["Treći krug",x.treci]],
    islm:x=>[0,10000,"€",2,["Primitak iznad glavnice",5000],["Kamate",1000*x.i]],
    rad:(x,[n])=>[0,1000,"",0,["Aktivni",n],["Izvan radne snage",1000-n]],
    phillips:(x,[e])=>[-7,18,"%",2,["Očekivana inflacija",e],["Ostvarena inflacija",x.inflacija]],
    depoziti:x=>[0,20000,"€",2,["Zbroj dosad",x.ukupno],["Granični zbroj",x.granica]],
    kamata:x=>[-25,27,"%",2,["Točna realna stopa",x.stopa],["Približna stopa",x.procjena]],
    dug:x=>[0,70,"mil. €",0,["Dug 1. siječnja",60],["Dug 31. prosinca",x.dug]],
    grad:x=>[0,35,"%",2,["Opterećenje",x.udio],["Prag",20]],
    dolar:x=>[0,12000,"€",2,["Po tržišnom tečaju",x.danas],["Po ugovorenom tečaju",x.fiksno]],
    trgovina:x=>[-42,64,"h",0,["Ušteda zemlje A",x.a],["Ušteda zemlje B",x.b]],
    carina:(x,[t,p])=>[-40,25,"€",2,["Promjena cijene za kupca",p-110],["Promjena marže uvoznika",x.ostaje-20]],
    euro:x=>[-3.5,5,"bod.",1,["Inflacija do granice od 4,9 %",x.cijene],["Kamata do granice od 2,6 %",x.kamata]]
  };
  function mjerilo(roditelj, [min,max,jed,d,...retci]) {
    const polozaj = n => (n-min)/(max-min)*100 + "%";
    const prikaz = dodaj(roditelj,"div",undefined,"vjezba-usporedba");
    prikaz.style.setProperty("--nula",polozaj(0));
    const mjere = retci.map(([naziv])=>{
      const red = dodaj(prikaz,"div",undefined,"vjezba-mjera");
      dodaj(red,"span",naziv);
      const iznos = dodaj(red,"span");
      const os = dodaj(red,"div",undefined,"vjezba-os");
      os.setAttribute("aria-hidden","true");
      const crta = dodaj(os,"div");
      return {red,iznos,crta};
    });
    const skala = dodaj(prikaz,"div",undefined,"vjezba-skala");
    skala.setAttribute("aria-hidden","true");
    dodaj(skala,"span",format(min,Number.isInteger(min)?0:1));
    if(min<0) dodaj(skala,"span","0").style.left=polozaj(0);
    dodaj(skala,"span",format(max,Number.isInteger(max)?0:1));
    return ([,,,,...novi])=>novi.forEach(([,v,odabrano],i)=>{
      const {red,iznos,crta}=mjere[i];
      red.classList.toggle("odabrano",Boolean(odabrano));
      iznos.textContent=(format(v,d)+" "+jed).trim();
      crta.style.left=polozaj(Math.min(0,v));
      crta.style.width=100*Math.abs(v)/(max-min)+"%";
      crta.classList.toggle("negativno",v<0);
    });
  }
  document.querySelectorAll("[data-racun]:empty").forEach(okvir => {
    const id = okvir.dataset.racun, opis = opisi[id];
    if (!opis) return;
    okvir.classList.add("vjezba");
    okvir.setAttribute("role","group");
    okvir.setAttribute("aria-label",opis.naslov);
    const raspored = dodaj(okvir,"div",undefined,"vjezba-raspored");
    const lijevo = dodaj(raspored,"div");
    dodaj(lijevo,"div","Isprobajte sami","vjezba-oznaka");
    dodaj(lijevo,"div",opis.naslov,"vjezba-naslov");
    dodaj(lijevo,"div",opis.pitanje,"vjezba-pitanje");
    const uputa=dodaj(lijevo,"div","Prije pomicanja klizača predvidite smjer promjene. Provjerite ga mijenjajući po jedan uvjet.","vjezba-predvidi");
    uputa.id=id+"-uputa";
    const polja = dodaj(lijevo,"div",undefined,"vjezba-unos");
    const unos = opis.polja.map(([ime,min,max,step,v,jed],i) => {
      const red = dodaj(polja,"div",undefined,"vjezba-polje");
      const label = dodaj(red,"label",ime);
      const broj = dodaj(red,"span");
      broj.setAttribute("aria-hidden","true");
      const el = dodaj(red,"input");
      Object.assign(el,{id:id+"-"+i,type:"range",min,max,step,value:v});
      label.htmlFor = el.id;
      if (!i) el.setAttribute("aria-describedby",uputa.id);
      const d=(el.step.split(".")[1]||"").length;
      const skala=dodaj(red,"div",undefined,"vjezba-skala");
      skala.setAttribute("aria-hidden","true");
      dodaj(skala,"span",format(min,d));
      dodaj(skala,"span",format(max,d));
      el.addEventListener("input", osvjezi);
      return {el,broj,jed,v,d};
    });
    const reset = dodaj(lijevo,"button","Vrati početne vrijednosti");
    reset.type = "button";
    reset.addEventListener("click",()=>{unos.forEach(({el,v})=>el.value=v); osvjezi();});
    const rezultat = dodaj(raspored,"div",undefined,"vjezba-ishod");
    rezultat.setAttribute("aria-live","polite");
    rezultat.setAttribute("aria-atomic","true");
    const pocetno=unos.map(x=>x.v);
    const racun=modeli[id](...pocetno);
    const usporedi=mjerilo(rezultat,usporedbe[id](racun,pocetno));
    const parovi = dodaj(rezultat,"dl",undefined,"vjezba-brojevi");
    const iznosi = opis.ishod(racun).map(([naziv])=>{
      const red = dodaj(parovi,"div");
      dodaj(red,"dt",naziv);
      return dodaj(red,"dd");
    });
    const opisRezultata = dodaj(rezultat,"div");
    function osvjezi() {
      const podaci = unos.map(({el,broj,jed,d})=>{
        const vrijednost = Number(el.value);
        broj.textContent = (format(vrijednost,d) + " " + jed).trim();
        el.setAttribute("aria-valuetext",broj.textContent);
        return vrijednost;
      });
      const racun = modeli[id](...podaci);
      usporedi(usporedbe[id](racun,podaci));
      opis.ishod(racun).forEach(([,iznos],i)=>{iznosi[i].textContent=iznos;});
      opisRezultata.textContent = opis.tumaci(racun,podaci);
    }
    osvjezi();
  });
})();
