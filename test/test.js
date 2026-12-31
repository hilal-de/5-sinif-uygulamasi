/* Çalıştırma: node test/test.js */
const fs = require("fs"), vm = require("vm"), path = require("path"), assert = require("assert");
const kok = path.join(__dirname, ".."), c = vm.createContext({});
for (const f of fs.readdirSync(kok + "/icerik").sort()) vm.runInContext(fs.readFileSync(kok + "/icerik/" + f, "utf8"), c, f);
const K = c.ICERIK, D = c.DERSLER, M = require("../js/motor.js"), T = { tam: M.tam, sec: M.sec, karistir: M.karistir };
const hata = []; let uretilen = 0; const h = (k, m) => hata.push(k + ": " + m);
function soruDenet(ad, q) {
  if (/undefined|NaN|null|\bInfinity/.test(JSON.stringify([q.s, q.d, q.y, q.i, q.a]))) h(ad, "bozuk metin " + q.s);
  if (!q.s || !q.d || !q.a) h(ad, "eksik alan");
  if (q.y.length !== 3) h(ad, "3 yanlış seçenek yok: " + q.s);
  const o = [q.d, ...q.y.map(y => String(y[0]))]; if (new Set(o.map(x => String(x).toLocaleLowerCase("tr").trim())).size !== 4) h(ad, "aynı seçenek: " + q.s + " " + o);
  if (q.y.some(y => !y[1] || y[1].length < 10)) h(ad, "açıklamasız yanlış: " + q.s);
  if (!q.i || q.i.length < 2 || q.i.some(i => !i)) h(ad, "ipucu eksik: " + q.s);
  if (q.y.some(y => /^-|-\d/.test(y[0]) && /^-?\d/.test(y[0]))) h(ad, "eksi seçenek: " + q.s);
}
const idler = new Set();
for (const k of K) {
  if (idler.has(k.id)) h(k.id, "yinelenen kimlik"); idler.add(k.id);
  if (!D[k.ders] || !D[k.ders].kitaplar[k.kitap] || !/^\d+-\d+(, \d+-\d+)*$/.test(k.sayfa)) h(k.id, "ders/kitap/sayfa");
  for (const s of ["kolay", "orta", "ileri"]) if (!k.anlat[s] || k.anlat[s].length < 2) h(k.id, "anlatım " + s);
  if (!k.ornek.length || k.kavram.length < 4 || k.etkinlik.adim.length < 3) h(k.id, "örnek/kavram/etkinlik");
  if (new Set(k.kavram.map(v => v[1])).size !== k.kavram.length || new Set(k.kavram.map(v => v[0])).size !== k.kavram.length) h(k.id, "aynı kavram");
  { const A = k.sayfa.split(", ").map(x => x.split("-").map(Number)), ic = n => A.some(a => n >= a[0] && n <= a[1]);
    if (!k.kitapta || k.kitapta.length < 3) h(k.id, "kitapta bölümü eksik");
    for (const x of k.kitapta || []) if (!/^\d+(-\d+)?$/.test(x[0]) || !x[0].split("-").map(Number).every(ic) || x[1].length < 20) h(k.id, "kitapta sayfa " + x[0]);
    for (const s of k.sorular) if (s.sayfa && !ic(s.sayfa)) h(k.id, "soru sayfası " + s.sayfa); }
  if (k.sorular.length < (k.uret ? 2 : 3)) h(k.id, "az soru");
  M.yaziliSorular(k).forEach(q => soruDenet(q.id, q));
  const r = M.rastgele(7); for (let i = 0; i < 40; i++) soruDenet(k.id + "-k", M.kavramSorusu(k, r));
  if (k.uret) for (const z of [1, 2, 3]) for (let i = 0; i < 1500; i++) { soruDenet(k.id + "-u" + z, k.uret(z, r, T)); uretilen++; }
}
for (const k of K) for (const o of k.on || []) if (!idler.has(o)) h(k.id, "ön konu yok " + o);
assert.deepStrictEqual([...new Set(hata)].slice(0, 25), []);

/* Üretilen matematik cevaplarını soru metninden bağımsız olarak yeniden hesapla */
const n = s => (s.match(/\d+/g) || []).map(Number), R = M.rastgele(99); let hesap = 0;
const coz = {
  m2: (s, a) => s.startsWith("Çapı") ? a[0] / 2 : a[0] * 2, m4: (s, a) => (s.includes("tümleri") ? 90 : 180) - a[0], m6: (s, a) => 180 - a[0] - a[1],
  m9: (s, a) => s.startsWith("Çevresi") ? a[0] / 2 - a[1] : 2 * (a[0] + a[1]), m10: (s, a) => s.startsWith("Alanı") ? a[0] / a[1] : a[0] * a[1], m11: (s, a) => (a[0] / 2 - a[1]) * a[1],
  m17: s => eval(s.split(" işlem")[0].replace(/×/g, "*").replace("²", "**2").replace("³", "**3")), m18: (s, a) => a[0] + (a[4] - 1) * (a[1] - a[0]), m8: (s, a) => s.startsWith("Tanesi") ? a[2] - a[0] * a[1] : a[0] * a[1],
  m16: (s, a) => s.startsWith("▢") ? a[1] + a[2] - a[0] : a[1] - a[3], f5: (s, a) => a[0] / a[1] * a[2], f6: (s, a) => s.includes("Ay'") ? a[0] * 10 / 6 : a[0] * 10, s15: (s, a) => s.startsWith("Haftalık") ? a[0] - a[1] - a[2] : a[0] * a[1]
};
for (const id in coz) { const k = K.find(x => x.id === id); for (const z of [1, 2, 3]) for (let i = 0; i < 400; i++) { const q = k.uret(z, R, T); assert.strictEqual(parseInt(q.d), coz[id](q.s, n(q.s)), id + " " + q.s + " " + q.d); hesap++; } }
{ const k = K.find(x => x.id === "m13"); for (const z of [1, 2, 3]) for (let i = 0; i < 400; i++) { const a = n(k.uret(z, R, T).d); assert(a[0] / a[1] > a[2] / a[3]); hesap++; } }
assert.strictEqual(vm.runInContext("okunus(1001015)", c), "bir milyon bin on beş"); assert.strictEqual(vm.runInContext("okunus(12345678)", c), "on iki milyon üç yüz kırk beş bin altı yüz yetmiş sekiz");

/* Öğretim kuralları */
const m13 = K.find(k => k.id === "m13"), q = M.yaziliSorular(m13)[0], G = M.GUN, t0 = new Date(2026, 0, 5, 12).getTime();
let g = M.geriBildirim(q, q.y[0][0], 1); assert(!g.bitti && g.aciklama === q.y[0][1] && g.ipucu === q.i[0]);
g = M.geriBildirim(q, q.y[1][0], 2); assert(!g.bitti && g.aciklama === q.y[1][1] && g.ipucu === q.i[1]);
g = M.geriBildirim(q, q.y[2][0], 3); assert(g.bitti && g.cozum === q.a); assert(M.geriBildirim(q, q.d, 1).dogru);
let ky = M.bosKayit(); assert.strictEqual(M.seviye(ky, "m13"), 1); for (let i = 0; i < 5; i++) M.cevapIsle(ky, q, { dogru: true, deneme: 1 }, t0); assert.strictEqual(M.seviye(ky, "m13"), 3); assert.strictEqual(M.durum(ky, "m13"), "tamam");
ky = M.bosKayit(); for (let i = 0; i < 3; i++) M.cevapIsle(ky, q, { dogru: false, deneme: 3 }, t0);
const o = M.oneriler(ky, K, t0); assert.strictEqual(o[0].konu, "m12", "önce ön konu önerilmeli"); assert(o.some(x => x.tur === "etkinlik" && x.konu === "m13") && o.some(x => x.tur === "kart" && x.konu === "m13"));
assert.strictEqual(M.tekrarlar(ky, K, t0).length, 0); let t = t0; for (const gun of [1, 3, 7, 21]) { t += gun * G; assert.strictEqual(M.tekrarlar(ky, K, t).length, 1, gun + ". gün tekrarı"); M.cevapIsle(ky, q, { dogru: true, deneme: 1 }, t); } assert.strictEqual(Object.keys(ky.yanlislar).length, 0);
assert.deepStrictEqual(M.kayitOku("bozuk{"), M.bosKayit()); assert.strictEqual(M.kayitOku(JSON.stringify(ky)).toplam, ky.toplam);
for (const k of K) { const r = M.rastgele(3), kk = M.bosKayit(), gec = []; for (let i = 0; i < 12; i++) { const s = M.soruSec(kk, k, r, gec); assert(s, k.id); assert(M.secenekler(s, r).filter(x => x.dogru).length === 1); gec.push(s.id); M.cevapIsle(kk, s, { dogru: i % 2 === 0, deneme: i % 2 ? 3 : 1 }, t0); } for (const id in kk.yanlislar) assert(M.soruBul(K, id), id); }

/* Deneme sırasında bulunan hatalar */
assert.strictEqual(M.geriBildirim(q, q.y[0][0], 1, true).ipucu, q.i[1], "istenen ipucu yanlıştan sonra yinelenmemeli");
{ const aksam = new Date(2026, 0, 5, 20).getTime(), sabah = new Date(2026, 0, 6, 8).getTime(), kk = M.bosKayit(); M.cevapIsle(kk, q, { dogru: false, deneme: 3 }, aksam); assert.strictEqual(M.tekrarlar(kk, K, aksam + 36e5).length, 0); assert.strictEqual(M.tekrarlar(kk, K, sabah).length, 1, "akşamki yanlış ertesi sabah tekrar edilmeli"); }
{ const kk = M.bosKayit(); for (let i = 0; i < 3; i++) M.cevapIsle(kk, q, { dogru: true, deneme: 1 }, t0); assert(M.oneriler(kk, K, t0).some(x => x.konu === "m13" && x.tur === "soru"), "yarım kalan konu önerilmeli"); }
{ const kk = M.bosKayit(); M.cevapIsle(kk, q, { dogru: true, deneme: 1 }, t0); assert(M.oneriler(kk, K, t0).some(x => x.konu === "m13" && x.tur === "soru"), "tek soruda bırakılan konu önerilmeli"); }
{ const kk = M.bosKayit(); for (let i = 0; i < 3; i++) M.cevapIsle(kk, q, { dogru: false, deneme: 3 }, t0); M.anlatimOkundu(kk, "m12", t0 + 1); M.anlatimOkundu(kk, "m13", t0 + 1); const x = M.oneriler(kk, K, t0 + 2); assert(x[0].konu === "m12" && x[0].tur === "soru" && x.some(v => v.konu === "m13" && v.tur === "soru"), "okunan anlatım yeniden önerilmemeli"); }
for (const k of K) { const r = M.rastgele(11); for (let t = 0; t < 40; t++) { const kk = M.bosKayit(), gec = []; for (let i = 0; i < 6; i++) { const s = M.soruSec(kk, k, r, gec); assert(!gec.includes(s.id), "oturumda aynı soru: " + s.id); gec.push(s.id); if (s.tur === "kavram" && !s.i[1].includes(" harfli")) { const b = s.i[1].match(/“(.*)…”/)[1].toLocaleLowerCase("tr"); assert(!s.y.some(y => y[0].toLocaleLowerCase("tr").startsWith(b)), s.id + " ipucu iki seçeneğe uyuyor: " + b); } M.cevapIsle(kk, s, { dogru: t % 2 === 0, deneme: 1 }, t0); } } }

{ const css = fs.readFileSync(kok + "/css/stil.css", "utf8"), [yeni, eski] = css.split("@supports not (color:light-dark"); for (const x of yeni.matchAll(/(--[\w-]+):light-dark\(([^,]+),([^)]+)\)/g)) assert(eski.includes(x[1] + ":" + x[2]) && eski.includes(x[1] + ":" + x[3]), "eski telefon rengi eksik: " + x[0]); }

/* Dış bağlantı ve çevrimdışı listesi */
const js = fs.readdirSync(kok + "/js").map(f => "js/" + f), ic = fs.readdirSync(kok + "/icerik").map(f => "icerik/" + f);
for (const f of ["index.html", "sw.js", "css/stil.css", "css/laboratuvar.css", ...js, ...ic]) assert(!/https?:\/\/|XMLHttpRequest|WebSocket|sendBeacon/.test(fs.readFileSync(kok + "/" + f, "utf8")), f + " dış adres içeriyor");
const sw = fs.readFileSync(kok + "/sw.js", "utf8"), html = fs.readFileSync(kok + "/index.html", "utf8");
for (const f of [...js, ...ic]) assert(sw.includes(f) && html.includes(f), f + " listede yok"); for (const f of sw.match(/"[\w/-]+\.\w+"/g)) assert(fs.existsSync(kok + "/" + JSON.parse(f)), f);
/* Laboratuvar: her deney bir Fen konusuna ve o konunun sayfalarına bağlı, bitirilebilir ve çizimi bozuk değil */
vm.runInContext(fs.readFileSync(kok + "/js/laboratuvar-deneyler.js", "utf8"), c);
for (const d of c.DENEYLER) {
  const k = K.find(x => x.id === d.konu), [a, b] = k.sayfa.split("-").map(Number); assert(k.ders === "fen" && String(d.sayfa).split("-").every(x => +x >= a && +x <= b), d.id + " sayfa");
  for (const t of [d.tahmin, d.yorum.sec]) assert(t.length === 3 && t.filter(x => x[1] === 1).length === 1, d.id + " tek doğru olmalı"); assert(d.yorum.sec.every(x => x[1] === 1 || x[1].length > 20) && d.degisken.length === 3, d.id + " açıklama");
  let D1 = [{}]; for (const q of d.kontrol) { const v = Array.isArray(q[2]) ? q[2].map(x => x[0]) : Array.from({ length: (q[2].cok - q[2].en) / q[2].adim + 1 }, (_, i) => q[2].en + i * q[2].adim); assert(v.includes(d.ilk[q[0]]), d.id + " ilk"); D1 = D1.flatMap(x => v.map(y => ({ ...x, [q[0]]: y }))); }
  assert(new Set(D1.map(x => d.olc(x).join("|"))).size >= d.gerek, d.id + " bitirilemez");
  for (const x of D1) for (const t of [0, .5, 1]) assert(!/undefined|NaN|Infinity/.test(d.ciz(x, t) + d.olc(x)) && d.olc(x).length === d.baslik.length, d.id + " çizim " + JSON.stringify(x));
}
console.log("Tamam: " + c.DENEYLER.length + " deney, " + K.length + " konu, " + K.reduce((a, k) => a + k.sorular.length, 0) + " yazılı soru, " + uretilen + " üretilen soru denetlendi, " + hesap + " cevap yeniden hesaplandı.");
