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
console.log("Provjereno pet interaktivnih računa.");
