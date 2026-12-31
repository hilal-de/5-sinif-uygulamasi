/* İçerik dosyalarının ortak başlangıcı. Yeni konu eklemek için README'deki şablona bakın. */
var ICERIK = [];
var DERSLER = {
  mat: { ad: "Matematik", kitaplar: { 1: "Matematik 5 Ders Kitabı, 1. Kitap", 2: "Matematik 5 Ders Kitabı, 2. Kitap" } },
  fen: { ad: "Fen Bilimleri", kitaplar: { 1: "Fen Bilimleri 5 Ders Kitabı, 1. Kitap", 2: "Fen Bilimleri 5 Ders Kitabı, 2. Kitap" } },
  sos: { ad: "Sosyal Bilgiler", kitaplar: { 1: "Sosyal Bilgiler 5 Ders Kitabı, 1. Kitap", 2: "Sosyal Bilgiler 5 Ders Kitabı, 2. Kitap" } },
  ing: { ad: "İngilizce", kitaplar: { 1: "İngilizce 5 Ders Kitabı" } }
};
function konuEkle(k) { ICERIK.push(k); }
/* Soru: zorluk (1-3), soru, doğru cevap, [[yanlış seçenek, neden yanlış] x3], [ipucu 1, ipucu 2], çözüm, şekil */
function S(z, s, d, y, i, a, g) { return { z: z, s: s, d: d, y: y, i: i, a: a, g: g }; }
/* Üretilen sorular için: doğru cevapla veya birbiriyle aynı olan yanlış seçenekleri ayıklar, eksik kalırsa yedekle tamamlar. */
function yanlisSec(d, adaylar, yedek) {
  var gor = {}, y = []; gor[String(d)] = 1;
  adaylar.forEach(function (a) { if (y.length < 3 && a[0] !== null && !gor[String(a[0])]) { gor[String(a[0])] = 1; y.push([String(a[0]), a[1]]); } });
  for (var n = 1; y.length < 3 && n < 60; n++) { var v = yedek(n), n1 = "İşlemi bir kez daha dikkatle yap. Küçük bir hesap hatası olmuş olabilir."; if (Array.isArray(v)) { n1 = v[1]; v = v[0]; } if (v !== null && !gor[String(v)]) { gor[String(v)] = 1; y.push([String(v), n1]); } }
  return y;
}
function bin(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
function okunus(n) {
  if (n === 0) return "sıfır";
  var b = ["", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz"], o = ["", "on", "yirmi", "otuz", "kırk", "elli", "altmış", "yetmiş", "seksen", "doksan"],
    e = ["", "bin", "milyon", "milyar"], p = [], i = 0;
  while (n > 0) {
    var u = n % 1000;
    if (u) { var y = Math.floor(u / 100), t = []; if (y) t.push((y > 1 ? b[y] + " " : "") + "yüz"); if (Math.floor(u / 10) % 10) t.push(o[Math.floor(u / 10) % 10]); if (u % 10 && !(i === 1 && u === 1)) t.push(b[u % 10]); if (e[i]) t.push(e[i]); p.unshift(t.join(" ")); }
    n = Math.floor(n / 1000); i++;
  }
  return p.join(" ");
}
