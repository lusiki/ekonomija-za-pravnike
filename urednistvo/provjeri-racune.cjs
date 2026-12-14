// Brojke iz tiskanih vježbi i rubni slučajevi iz mrežnog izdanja.
const assert = require("node:assert/strict");
const { svjetlo, skola, depoziti, kamata, dug } = require("../dizajn/racuni.js");

function blizu(iznos, cilj) {
  assert.ok(Math.abs(iznos - cilj) < 0.005, iznos + " ≠ " + cilj);
}

assert.deepEqual(svjetlo(8, 2), { korist: 21, trosak: 16, neto: 5, najbolje: 2 });
assert.equal(svjetlo(9, 1).neto, svjetlo(9, 2).neto);
assert.equal(svjetlo(14, 0).najbolje, 0);

assert.deepEqual(skola(20000, 50), { prvi: 80000, drugi: 40000, treci: 20000, ukupno: 160000 });
assert.equal(skola(40000, 50).drugi, 30000);
assert.equal(skola(100000, 90).ukupno, 0);
assert.equal(skola(0, 0).ukupno, 100000);

blizu(depoziti(10, 3).ukupno, 2710);
blizu(depoziti(10, 10).ukupno, 6513.22);
blizu(depoziti(7, 2).prirast, 930);
blizu(depoziti(7, 40).granica, 14285.71);
blizu(depoziti(100, 40).pricuve, 1000);

blizu(kamata(8, 3).stopa, 4.85);
blizu(kamata(8, 3).realno, 1048.54);
blizu(kamata(5, 5).stopa, 0);
blizu(kamata(0, -5).realno, 1052.63);

assert.deepEqual(dug(8, 53), { saldo: -3, primarni: -1, novac: 1, dug: 64 });
assert.deepEqual(dug(7, 53), { saldo: -3, primarni: -1, novac: 0, dug: 63 });
for (let izdanje = 0; izdanje <= 12; izdanje++) {
  for (let rashodi = 48; rashodi <= 58; rashodi++) {
    const x = dug(izdanje, rashodi);
    assert.equal(x.dug - 60, x.novac - x.saldo);
  }
}
const m = require("../dizajn/racuni.js");
assert.equal(Object.keys(m).length, 21);
assert.deepEqual(m.paviljoni(2), {sud:8,skola:24,iduci:6});
blizu(m.kruh(2.2,160).e, -2.33);
blizu(m.kruh(2.2,160).prihod, 352);
assert.deepEqual(m.knjige(25), {q:150,vise:750,gubitak:125});
blizu(m.mreza(4,2).prosjek, 3.5);
blizu(m.lijek(4,3).gubitak, 8000);
assert.deepEqual(m.ugljik(50), {ostaje:1,trosak:65,porez:50});
assert.equal(m.ugljik(45).ostaje,2);
blizu(m.obveznica(5,1).cijena,9523.81);
blizu(m.kosarica(6,4).realno,784.91);
assert.deepEqual(m.islm(140,80),{i:6,y:110,ostatak:-1000});
blizu(m.rad(297,18.3).ljudi,54.351);
blizu(m.phillips(2,4,3).inflacija,6);
blizu(m.grad(.48,5.2).prostor,-.02);
blizu(m.dolar(.99,.92).razlika,700);
assert.deepEqual(m.trgovina(3,2),{a:2,b:2});
assert.deepEqual(m.carina(10,115),{namet:900,trosak:99,ostaje:16});
assert.equal(m.euro(4.9,2.6).oba,true);
assert.equal(m.euro(5,1).oba,false);
const fs=require("node:fs"), path=require("node:path");
const widgets=[];
for (let i=1;i<=21;i++) {
  const num=String(i).padStart(2,"0");
  const source=fs.readFileSync(path.join(__dirname,"../poglavlja/"+num+".qmd"),"utf8");
  for (const part of ["Iz sudske prakse","Ekonomist i pravnik","Česta pogreška","Bilješka za klijenta","Ogledni odgovor za odličan","#provjera-"+num]) assert.ok(source.includes(part),num+" "+part);
  for(const item of source.matchAll(/data-racun="([a-z]+)"/g)) widgets.push(item[1]);
  if(i===2)assert.ok(fs.readFileSync(path.join(__dirname,'../materijali/_najamnina.qmd'),'utf8').includes('id="granica"'));
}
assert.deepEqual(widgets.sort(),Object.keys(m).sort());
console.log("Provjereno 21 poglavlje i svi zajednički modeli.");
