/* Öğretim motoru: tamamı cihazda çalışan, kurallara dayalı sistem.
   Hiçbir ağ isteği yapmaz; yapay zekâ servisi kullanmaz.
   Arayüzden bağımsızdır, bu yüzden test/ klasöründeki testlerle denetlenir. */
(function (kok) {
  "use strict";
  const GUN = 86400000;
  const ARALIK = [1, 3, 7, 21];          // tekrar aralıkları (gün)
  const SEVIYE = { 1: "Kolay", 2: "Orta", 3: "İleri" };

  // ---- yardımcılar
  function rastgele(tohum) {             // tekrarlanabilir rastgele sayı üreteci
    let a = tohum >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const tam = (r, a, b) => a + Math.floor(r() * (b - a + 1));
  const sec = (r, d) => d[Math.floor(r() * d.length)];
  function karistir(r, d) {
    const k = d.slice();
    for (let i = k.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [k[i], k[j]] = [k[j], k[i]]; }
    return k;
  }

  // ---- öğrenci kaydı
  const bosKayit = () => ({ surum: 1, ad: "", konular: {}, yanlislar: {}, gunler: [], toplam: 0 });
  const bosKonu = () => ({ puan: 0, cevap: 0, dogru: 0, seri: 0, gorulen: [], son: 0, okuma: 0, okundu: false, kart: 0 });
  const konuKaydi = (kayit, id) => kayit.konular[id] || bosKonu();
  function konuAc(kayit, id) { return kayit.konular[id] || (kayit.konular[id] = bosKonu()); }

  /* Kural 1: Seviye. Başarı puanı 0-1 arasındadır ve son cevaplara daha çok önem verir. */
  function seviye(kayit, id) {
    const k = konuKaydi(kayit, id);
    if (k.cevap < 3) return 1;
    return k.puan < 0.5 ? 1 : k.puan < 0.8 ? 2 : 3;
  }
  function durum(kayit, id) {
    const k = konuKaydi(kayit, id);
    if (!k.cevap) return k.okundu ? "okundu" : "yeni";
    if (k.cevap < 4) return "basladi";
    return k.puan >= 0.8 ? "tamam" : k.puan >= 0.5 ? "gelisiyor" : "eksik";
  }

  /* Kural 2: Soru seçimi. Önce tekrar zamanı gelen yanlışlar, sonra seviyeye uygun görülmemiş
     sorular, ardından üretilen sorular. */
  function basIpucu(dogru, digerleri) {             // ipucu tek bir seçeneğe uysun
    const k = m => m.toLocaleLowerCase("tr"), uyan = n => digerleri.some(x => k(x).startsWith(k(dogru.slice(0, n)))), ilk = dogru.length > 5 ? 2 : 1;
    let n = ilk;
    while (n < dogru.length - 1 && (uyan(n) || dogru[n - 1] === " ")) n++;
    return uyan(n) ? "Doğru cevap “" + dogru.slice(0, ilk) + "…” diye başlıyor ve " + dogru.replace(/ /g, "").length + " harfli." : "Doğru cevap “" + dogru.slice(0, n) + "…” diye başlıyor.";
  }
  function kavramSorusu(konu, r) {
    const k = konu.kavram;
    if (!k || k.length < 4) return null;
    const i = Math.floor(r() * k.length), d = k[i];
    const digerleri = karistir(r, k.filter((_, j) => j !== i)).slice(0, 3);
    const ing = konu.ders === "ing";
    return {
      id: konu.id + "-k" + i, konu: konu.id, z: 1, tur: "kavram",
      s: ing ? "“" + d[1] + "” sözcüğünün İngilizcesi hangisidir?" : "Hangi kavram anlatılıyor?\n“" + d[1] + "”",
      d: d[0],
      y: digerleri.map(o => [o[0], ing ? "“" + o[0] + "” sözcüğü “" + o[1] + "” demektir." : o[0] + " başka bir şeydir: " + o[1]]),
      i: [ing ? "Kavram kartlarında bu sözcüğü görmüştün. Seçenekleri tek tek Türkçeye çevirmeyi dene." : "Tanımdaki en önemli sözcüğü bul, sonra seçenekleri onunla karşılaştır.",
        basIpucu(d[0], digerleri.map(o => o[0]))],
      a: ing ? d[0] + ": " + d[1] : d[0] + ": " + d[1]
    };
  }
  function soruHazirla(ham, konu, no) {
    return { id: konu.id + "-" + no, konu: konu.id, tur: "yazili", z: ham.z, s: ham.s, d: ham.d, y: ham.y, i: ham.i, a: ham.a, g: ham.g, sayfa: ham.sayfa };
  }
  const yaziliSorular = konu => konu.sorular.map((s, i) => soruHazirla(s, konu, i));

  function uretilenSoru(konu, sv, r) {
    const kavramVar = konu.kavram && konu.kavram.length >= 4;
    if (konu.uret && !(kavramVar && r() < 0.35)) {
      const u = konu.uret(sv, r, { tam, sec, karistir });
      // Kimlik sorunun kendisinden gelir; aynı soru bir oturumda iki kez sorulmaz.
      return Object.assign({ id: konu.id + "-u:" + u.s + "|" + u.d, konu: konu.id, tur: "uretilen", z: sv }, u);
    }
    return kavramSorusu(konu, r);
  }
  function soruSec(kayit, konu, r, oncekiler) {
    const k = konuKaydi(kayit, konu.id), sv = seviye(kayit, konu.id), gecmis = oncekiler || [];
    const yazili = yaziliSorular(konu).filter(q => !gecmis.includes(q.id));
    const yeni = yazili.filter(q => !k.gorulen.includes(q.id) && q.z <= sv + 1)
      .sort((a, b) => Math.abs(a.z - sv) - Math.abs(b.z - sv));
    const uretilebilir = konu.uret || (konu.kavram && konu.kavram.length >= 4);
    // Her üç sorudan biri üretilen soru olsun; ezberi önler.
    if (uretilebilir && gecmis.length % 3 === 2) return benzersizUret(konu, sv, r, gecmis);
    if (yeni.length) return yeni[0];
    if (uretilebilir && r() < 0.6) return benzersizUret(konu, sv, r, gecmis);
    if (yazili.length) return sec(r, yazili);
    return uretilebilir ? benzersizUret(konu, sv, r, gecmis) : sec(r, yaziliSorular(konu));
  }
  function benzersizUret(konu, sv, r, gecmis) {
    let q;
    for (let i = 0; i < 40; i++) { q = uretilenSoru(konu, sv, r); if (!gecmis.includes(q.id)) break; }
    return q;
  }
  function secenekler(soru, r) {
    return karistir(r, [{ m: String(soru.d), dogru: true }].concat(soru.y.map(y => ({ m: String(y[0]), neden: y[1] }))));
  }

  /* Kural 3: Yanlışa göre geri bildirim. 1. yanlış: seçilen seçeneğe özel açıklama + 1. ipucu.
     2. yanlış: o seçeneğin açıklaması + 2. ipucu. 3. yanlış: çözüm gösterilir. */
  function geriBildirim(soru, secilen, deneme, ipucuGoruldu) {
    if (String(secilen) === String(soru.d)) return { dogru: true, bitti: true, aciklama: soru.a, ipucu: null };
    const y = soru.y.find(v => String(v[0]) === String(secilen));
    const bitti = deneme >= 3;
    return { dogru: false, bitti, aciklama: y ? y[1] : "", ipucu: bitti ? null : soru.i[Math.min(deneme + (ipucuGoruldu ? 1 : 0), soru.i.length) - 1], cozum: bitti ? soru.a : null };
  }

  /* "Yarın" takvim günüdür: akşam yanlış yapılan soru ertesi sabah da tekrar listesinde olur. */
  function gunSonra(simdi, gun) { const d = new Date(simdi); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + gun); return d.getTime(); }

  function anlatimOkundu(kayit, id, simdi) { const k = konuAc(kayit, id); k.okundu = true; k.okuma = simdi; return k; }

  /* Kural 4: Kayıt. İlk denemede doğru = 1, ikinci denemede 0,5, sonrası 0. İpucu istemek 0,25 düşürür. */
  function cevapIsle(kayit, soru, sonuc, simdi) {
    const k = konuAc(kayit, soru.konu);
    const deger = !sonuc.dogru ? 0 : Math.max(0, (sonuc.deneme === 1 ? 1 : sonuc.deneme === 2 ? 0.5 : 0) - (sonuc.ipucu && sonuc.deneme === 1 ? 0.25 : 0));
    const oran = k.cevap < 4 ? 1 / (k.cevap + 1) : 0.25;
    k.puan += (deger - k.puan) * oran;
    k.cevap++; k.son = simdi; kayit.toplam++;
    const ilkte = sonuc.dogru && sonuc.deneme === 1;
    if (ilkte) { k.dogru++; k.seri++; } else k.seri = 0;
    if (soru.tur === "yazili" && !k.gorulen.includes(soru.id)) k.gorulen.push(soru.id);
    if (soru.tur !== "uretilen") {                  // aralıklı tekrar listesi
      const v = kayit.yanlislar[soru.id];
      if (!ilkte) kayit.yanlislar[soru.id] = { konu: soru.konu, adim: 0, zaman: gunSonra(simdi, ARALIK[0]), sayi: (v ? v.sayi : 0) + 1 };
      else if (v && simdi >= v.zaman) {
        v.adim++;
        if (v.adim >= ARALIK.length) delete kayit.yanlislar[soru.id]; else v.zaman = gunSonra(simdi, ARALIK[v.adim]);
      }
    }
    const g = gunAdi(simdi);
    if (!kayit.gunler.includes(g)) { kayit.gunler.push(g); if (kayit.gunler.length > 400) kayit.gunler.shift(); }
    return k;
  }
  function gunAdi(z) { const d = new Date(z); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function gunSerisi(kayit, simdi) {
    let n = 0; const d = new Date(simdi); d.setHours(12, 0, 0, 0);
    if (!kayit.gunler.includes(gunAdi(d))) d.setDate(d.getDate() - 1);
    while (kayit.gunler.includes(gunAdi(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function soruBul(konular, id) {
    const p = id.lastIndexOf("-"), konu = konular.find(k => k.id === id.slice(0, p)), son = id.slice(p + 1);
    if (!konu) return null;
    if (son[0] === "k") {                           // kavram sorusunu yeniden kur
      const i = +son.slice(1); if (!konu.kavram || !konu.kavram[i]) return null;
      let ilk = true; const r = Math.random;
      return kavramSorusu(konu, () => { if (ilk) { ilk = false; return (i + 0.5) / konu.kavram.length; } return r(); });
    }
    return konu.sorular[+son] ? soruHazirla(konu.sorular[+son], konu, +son) : null;
  }
  function tekrarlar(kayit, konular, simdi) {
    return Object.entries(kayit.yanlislar).filter(([, v]) => v.zaman <= simdi).sort((a, b) => a[1].zaman - b[1].zaman)
      .map(([id]) => soruBul(konular, id)).filter(Boolean);
  }

  /* Kural 5: Öneri. Eksik konular öne alınır; eksik konunun dayandığı ön konu da zayıfsa önce o önerilir. */
  function oneriler(kayit, konular, simdi) {
    const liste = [], ekle = o => { if (!liste.some(x => x.konu === o.konu && x.tur === o.tur)) liste.push(o); };
    const bul = id => konular.find(k => k.id === id);
    const t = tekrarlar(kayit, konular, simdi).length;
    if (t) liste.push({ tur: "tekrar", neden: "Daha önce zorlandığın " + t + " sorunun tekrar zamanı geldi." });
    const calisilan = konular.filter(k => konuKaydi(kayit, k.id).cevap >= 2)
      .sort((a, b) => konuKaydi(kayit, a.id).puan - konuKaydi(kayit, b.id).puan);
    for (const k of calisilan) {
      const kk = konuKaydi(kayit, k.id);
      if (kk.puan >= 0.8) {                       // az soruyla yüksek puan: konu henüz öğrenildi sayılmaz
        if (kk.cevap < 4) ekle({ tur: "soru", konu: k.id, neden: "İyi başladın. Birkaç soru daha çözüp konuyu tamamla." });
        continue;
      }
      if (kk.puan < 0.5) {
        const on = (k.on || []).map(bul).find(o => o && konuKaydi(kayit, o.id).puan < 0.6);
        const onk = on && konuKaydi(kayit, on.id);
        if (on && onk.okuma > onk.son) ekle({ tur: "soru", konu: on.id, neden: "Anlatımını okudun. Şimdi kendini dene." });
        else if (on) ekle({ tur: "anlatim", konu: on.id, seviye: 1, neden: "“" + k.ad + "” konusu buna dayanıyor. Önce burayı sağlamlaştıralım." });
        if (kk.okuma > kk.son) ekle({ tur: "soru", konu: k.id, neden: "Anlatıma yeniden baktın. Şimdi sorularla dene." });
        else ekle({ tur: "anlatim", konu: k.id, seviye: 1, neden: "Bu konuda soruların çoğunda zorlandın. Kolay anlatımla yeniden bakalım." });
        ekle({ tur: "kart", konu: k.id, neden: "Kavramları eşleştirmek yanlışlarını azaltır." });
        ekle({ tur: "etkinlik", konu: k.id, neden: "Elinle yaparak öğrenmek bu konuda işe yarar." });
      } else ekle({ tur: "soru", konu: k.id, neden: "Neredeyse oldu. Birkaç soruyla pekiştir." });
    }
    const yarim = konular.find(k => konuKaydi(kayit, k.id).cevap === 1);
    if (yarim) ekle({ tur: "soru", konu: yarim.id, neden: "Bu konuya başlamıştın. Kaldığın yerden sürdür." });
    const okunan = konular.find(k => { const x = konuKaydi(kayit, k.id); return x.okundu && !x.cevap; });
    if (okunan) ekle({ tur: "soru", konu: okunan.id, neden: "Anlatımını okudun. Şimdi kendini dene." });
    const son = konular.filter(k => konuKaydi(kayit, k.id).son).sort((a, b) => konuKaydi(kayit, b.id).son - konuKaydi(kayit, a.id).son)[0];
    const dersler = [...new Set(konular.map(k => k.ders))];
    if (son) { const i = dersler.indexOf(son.ders); dersler.push(...dersler.splice(0, i)); }
    for (const d of dersler) {
      const y = konular.find(k => k.ders === d && durum(kayit, k.id) === "yeni");
      if (y) ekle({ tur: "anlatim", konu: y.id, neden: "Sıradaki yeni konun." });
    }
    return liste;
  }
  function eksikler(kayit, konular) {
    return konular.filter(k => { const x = konuKaydi(kayit, k.id); return x.cevap >= 2 && x.puan < 0.6; })
      .sort((a, b) => konuKaydi(kayit, a.id).puan - konuKaydi(kayit, b.id).puan);
  }
  function kayitOku(metin) {                        // bozuk kayıt uygulamayı durdurmasın
    try {
      const v = JSON.parse(metin), b = bosKayit();
      if (!v || typeof v !== "object" || !v.konular || typeof v.konular !== "object") return b;
      b.ad = typeof v.ad === "string" ? v.ad.slice(0, 30) : "";
      for (const [id, k] of Object.entries(v.konular)) if (k && typeof k === "object") {
        const y = Object.assign(bosKonu(), k);
        if (Number.isFinite(y.puan) && Array.isArray(y.gorulen)) b.konular[id] = y;
      }
      if (v.yanlislar && typeof v.yanlislar === "object") for (const [id, y] of Object.entries(v.yanlislar)) if (y && Number.isFinite(y.zaman) && Number.isFinite(y.adim)) b.yanlislar[id] = y;
      if (Array.isArray(v.gunler)) b.gunler = v.gunler.filter(x => typeof x === "string");
      b.toplam = Number.isFinite(v.toplam) ? v.toplam : 0;
      return b;
    } catch (e) { return bosKayit(); }
  }

  const M = { rastgele, karistir, tam, sec, bosKayit, konuKaydi, konuAc, anlatimOkundu, seviye, durum, kavramSorusu, yaziliSorular, uretilenSoru, soruSec, secenekler,
    geriBildirim, cevapIsle, gunSerisi, soruBul, tekrarlar, oneriler, eksikler, kayitOku, SEVIYE, GUN };
  if (typeof module !== "undefined" && module.exports) module.exports = M; else kok.Motor = M;
})(typeof self !== "undefined" ? self : this);
