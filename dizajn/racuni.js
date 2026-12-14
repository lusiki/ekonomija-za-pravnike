// Isti računi služe prikazu u poglavlju i provjeri graničnih vrijednosti.
(() => {
  const modeli = {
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
  document.querySelectorAll("[data-racun]:empty").forEach(okvir => {
    const id = okvir.dataset.racun, opis = opisi[id];
    if (!opis) return;
    okvir.classList.add("vjezba");
    okvir.setAttribute("role","group");
    okvir.setAttribute("aria-label",opis.naslov);
    dodaj(okvir,"div","Isprobajte sami","vjezba-oznaka");
    dodaj(okvir,"div",opis.naslov,"vjezba-naslov");
    dodaj(okvir,"div",opis.pitanje,"vjezba-pitanje");
    const unos = opis.polja.map(([ime,min,max,step,v,jed],i) => {
      const red = dodaj(okvir,"div",undefined,"vjezba-polje");
      const label = dodaj(red,"label",ime);
      const broj = dodaj(red,"span");
      broj.setAttribute("aria-hidden","true");
      const el = dodaj(red,"input");
      Object.assign(el,{id:id+"-"+i,type:"range",min,max,step,value:v});
      label.htmlFor = el.id;
      el.addEventListener("input", osvjezi);
      return {el,broj,jed,v};
    });
    const rezultat = dodaj(okvir,"div",undefined,"vjezba-ishod");
    rezultat.setAttribute("aria-live","polite");
    rezultat.setAttribute("aria-atomic","true");
    const parovi = dodaj(rezultat,"dl");
    const opisRezultata = dodaj(rezultat,"div");
    const reset = dodaj(okvir,"button","Vrati početne vrijednosti");
    reset.type = "button";
    reset.addEventListener("click",()=>{unos.forEach(({el,v})=>el.value=v); osvjezi();});
    function osvjezi() {
      const podaci = unos.map(({el,broj,jed})=>{
        const vrijednost = Number(el.value);
        broj.textContent = (format(vrijednost) + " " + jed).trim();
        el.setAttribute("aria-valuetext",broj.textContent);
        return vrijednost;
      });
      const racun = modeli[id](...podaci);
      parovi.replaceChildren();
      for (const [naziv,iznos] of opis.ishod(racun)) {
        const red = dodaj(parovi,"div");
        dodaj(red,"dt",naziv);
        dodaj(red,"dd",iznos);
      }
      opisRezultata.textContent = opis.tumaci(racun,podaci);
    }
    osvjezi();
  });
})();
