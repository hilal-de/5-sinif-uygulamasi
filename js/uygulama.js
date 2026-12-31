/* Arayüz. Kararları Motor verir; burası yalnızca gösterir. */
(function () {
  "use strict";
  const M = window.Motor, ANAHTAR = "besinci-sinif-v1", $ = document.getElementById("ekran"), OTURUM = 6;
  let kayit; try { kayit = M.kayitOku(localStorage.getItem(ANAHTAR)); } catch (e) { kayit = M.bosKayit(); }
  let saklanir = true;
  function sakla() { try { localStorage.setItem(ANAHTAR, JSON.stringify(kayit)); } catch (e) { saklanir = false; } }
  const r = Math.random, konu = id => ICERIK.find(k => k.id === id), dersK = d => ICERIK.filter(k => k.ders === d);
  const kac = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const bic = s => kac(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  const ik = d => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>';
  const GERI = ik("M15 5l-7 7 7 7"), SES = ik("M4 10v4h4l5 4V6l-5 4zM17 9a4 4 0 010 6");
  const C = window.Cizim, vakaNo = id => dersK(konu(id).ders).findIndex(k => k.id === id) + 1, vaka = id => DERSLER[konu(id).ders].ad + ", vaka " + vakaNo(id);
  const RUTBE = [[0, "Çırak dedektif"], [3, "Yardımcı dedektif"], [10, "Dedektif"], [22, "Kıdemli dedektif"], [40, "Baş dedektif"], [60, "Usta dedektif"]];
  const cozulen = () => ICERIK.filter(k => M.durum(kayit, k.id) === "tamam").length;
  function rutbe() { const n = cozulen(), i = RUTBE.filter(x => x[0] <= n).length - 1, s = RUTBE[i + 1]; return { ad: RUTBE[i][1], n, sira: i, sonraki: s && s[1], kalan: s && s[0] - n }; }
  const konus = (yuz, sinif, ic) => '<div class="donut ' + sinif + '">' + C.yuz(yuz) + "<div>" + ic + "</div></div>";
  let ses = null;                                 // yalnız cihazda yüklü İngilizce ses kullanılır
  function sesBul() { try { ses = speechSynthesis.getVoices().filter(v => v.localService && /^en/i.test(v.lang)).sort((a, b) => /GB/i.test(b.lang) - /GB/i.test(a.lang))[0] || null; } catch (e) { ses = null; } }
  sesBul(); try { speechSynthesis.addEventListener("voiceschanged", () => { const v = ses; sesBul(); if (!v && ses && scrollY < 5 && /^#\/konu\/i/.test(location.hash)) git(); }); } catch (e) { /* ses desteği yok */ }
  function oku(m) { if (!ses) return; const u = new SpeechSynthesisUtterance(m); u.voice = ses; u.lang = ses.lang; u.rate = 0.85; speechSynthesis.cancel(); speechSynthesis.speak(u); }

  function yaz(html, ders) { $.innerHTML = html; if (ders) $.dataset.ders = ders; else delete $.dataset.ders; }
  function rozet(id) {
    const d = M.durum(kayit, id), p = M.konuKaydi(kayit, id).puan, c = 2 * Math.PI * 12, ad = { yeni: "Yeni vaka", okundu: "Dosyası okundu", basladi: "Soruşturma başladı", eksik: "Tekrar gerekli", gelisiyor: "Çözülmek üzere", tamam: "Vaka çözüldü" }[d];
    return { ad, svg: '<svg class="rozet" viewBox="0 0 30 30" aria-hidden="true"><circle class="z" cx="15" cy="15" r="12"/>' + (d === "yeni" || d === "okundu" ? "" : '<circle class="d" cx="15" cy="15" r="12" transform="rotate(-90 15 15)" stroke-dasharray="' + Math.max(1, c * p).toFixed(1) + " " + c.toFixed(1) + '"/>') + (d === "tamam" ? '<path d="M10 15.5l3.5 3.5 6.5-7"/>' : "") + "</svg>" };
  }
  const yol = o => o.tur === "tekrar" ? "#/tekrar" : o.tur === "soru" ? "#/soru/" + o.konu : o.tur === "kart" ? "#/kart/" + o.konu : "#/konu/" + o.konu + (o.tur === "etkinlik" ? "/etkinlik" : o.seviye ? "/" + o.seviye : "");
  const ISI = { tekrar: "Tekrar et", soru: "Soru çöz", kart: "Kart eşleştir", etkinlik: "Etkinlik yap", anlatim: "Konuyu oku" };
  const baslik = o => o.tur === "tekrar" ? "Tekrar bekleyen sorular" : konu(o.konu).ad, dersi = o => o.konu ? konu(o.konu).ders : "mat";
  const oneriSatir = o => '<li><a class="satir" data-ders="' + dersi(o) + '" href="' + yol(o) + '"><span class="nokta"></span><span><strong>' + kac(baslik(o)) + "</strong><small>" + ISI[o.tur] + ". " + kac(o.neden) + "</small></span></a></li>";

  // ---- ekranlar
  const cilt = (yol, ad, ders, n, acik) => '<a class="cilt" data-ders="' + ders + '" href="' + yol + '"' + (n ? ' aria-label="' + ad + ", " + acik + '"' : "") + "><span>" + ad + "</span>" + (n ? "<i>" + n + "</i>" : "") + "</a>";
  function anaEkran() {
    const o = M.oneriler(kayit, ICERIK, Date.now()), b = o[0], ilk = !kayit.toplam, u = rutbe(), s = new Date().getHours(), t = M.tekrarlar(kayit, ICERIK, Date.now()).length;
    const selam = s < 5 ? "İyi geceler" : s < 12 ? "Günaydın" : s < 18 ? "İyi günler" : "İyi akşamlar";
    yaz('<header class="giris">' + C.sahne() + '<div class="karsila"><p>' + selam + ", " + u.ad.toLocaleLowerCase("tr") + '</p><h1>Baker Street 221B</h1><p class="soz">Her konu çözülecek bir vakadır.</p></div></header>' +
      '<nav class="raf' + (window.Lab ? "" : " dort") + '" aria-label="Dersler">' + Object.keys(DERSLER).map(d => cilt("#/ders/" + d, DERSLER[d].ad, d)).join("") + (window.Lab ? cilt("#/lab", "Laboratuvar", "lab") : "") + "</nav>" +
      '<nav class="raf alt-raf" aria-label="Bölümler">' + cilt("#/tekrar", "Tekrar", "sos", t, t + " soru bekliyor") + cilt("#/bolum/soru", "Soru çöz", "fen") + cilt("#/bolum/kart", "Kartlar", "ing") + cilt("#/bolum/etkinlik", "Etkinlikler", "mat") + cilt("#/gelisim", "Gelişim", "lab") + "</nav>" +
      (b ? '<section class="kagit oneri" data-ders="' + dersi(b) + '"><p class="etiket">' + (b.konu ? vaka(b.konu) : "Tekrar zamanı") + "</p><h2>" + kac(baslik(b)) + "</h2><p>" + kac(ilk ? "İlk vakan hazır. İstersen raftan başka bir kitap da seçebilirsin." : b.neden) + '</p><a class="dugme tam" href="' + yol(b) + '">' + (ilk ? "Vakaya başla" : ISI[b.tur]) + "</a></section>" : '<section class="kagit oneri"><h2>Bütün vakaları çözdün!</h2><p>Tekrar zamanı gelen sorular Tekrar kitabında görünecek.</p></section>') +
      (o.length > 1 && !ilk ? '<h2>Sıradaki izler</h2><ul class="kagit diger">' + o.slice(1, 4).map(oneriSatir).join("") + "</ul>" : ""));
  }
  /* Bütün konulardan soru, kart veya etkinlik seçme ekranı */
  const BOLUM = { soru: ["Soru çöz", "Bir konu seç ya da karışık sorularla kendini dene.", id => "#/soru/" + id], kart: ["Kart eşleştirme", "Kavramları açıklamalarıyla eşleştir.", id => "#/kart/" + id], etkinlik: ["Etkinlikler", "Evde yapabileceğin gözlem ve deneyler.", id => "#/konu/" + id + "/etkinlik"] };
  function bolumEkrani(b) {
    const B = BOLUM[b]; if (!B) return anaEkran();
    yaz('<header class="ust"><a class="geri" href="#/">' + GERI + "Ana sayfa</a><h1>" + B[0] + "</h1><p>" + B[1] + "</p></header>" + (b === "etkinlik" && window.Lab ? '<div class="sira"><a class="dugme" data-ders="lab" href="#/lab">Laboratuvara gir</a></div>' : b === "soru" ? '<div class="sira"><a class="dugme" href="#/karisik">10 karışık soru çöz</a></div>' : "") +
      '<div class="kagit bolum">' + Object.keys(DERSLER).map(d => '<details data-ders="' + d + '"><summary>' + DERSLER[d].ad + "<small>" + dersK(d).length + (b === "etkinlik" ? " etkinlik" : " konu") + "</small></summary><ul>" + dersK(d).map(k => '<li><a class="satir" href="' + B[2](k.id) + '">' + rozet(k.id).svg + "<span><strong>" + kac(b === "etkinlik" ? k.etkinlik.ad : k.ad) + "</strong><small>" + (b === "etkinlik" ? kac(k.ad) : rozet(k.id).ad) + "</small></span></a></li>").join("") + "</ul></details>").join("") + "</div>");
  }
  /* Önce çalışılmış konulardan, yetmezse sıradaki konulardan karışık sorular */
  function karisikSec() {
    const c = M.karistir(r, ICERIK.filter(k => M.durum(kayit, k.id) !== "yeni")), y = Object.keys(DERSLER).map(d => dersK(d).filter(k => M.durum(kayit, k.id) === "yeni").slice(0, 3));
    return c.concat(M.karistir(r, [].concat.apply([], y))).slice(0, 10).map(k => M.soruSec(kayit, k, r, []));
  }
  function dersEkrani(d) {
    if (!DERSLER[d]) return anaEkran();
    let u = "", h = "";
    dersK(d).forEach(k => { if (k.unite !== u) { h += (u ? "</ul>" : "") + "<h2>" + kac(k.unite) + '</h2><ul class="kagit konular">'; u = k.unite; } const z = rozet(k.id); h += '<li><a class="satir" href="#/konu/' + k.id + '">' + z.svg + "<span><strong>" + vakaNo(k.id) + ". " + kac(k.ad) + "</strong><small>" + z.ad + "</small></span></a></li>"; });
    yaz('<header class="ust"><a class="geri" href="#/">' + GERI + "Ana sayfa</a><h1>" + DERSLER[d].ad + "</h1></header>" + h + "</ul>", d);
  }
  function konuEkrani(id, ek) {
    const k = konu(id); if (!k) return anaEkran();
    const etk = ek === "etkinlik", sv = +ek >= 1 && +ek <= 3 ? +ek : M.seviye(kayit, id), an = [0, "kolay", "orta", "ileri"], ing = k.ders === "ing", kk = M.konuKaydi(kayit, id), lab = window.Lab && window.Lab.konu(id);
    const on = (k.on || []).map(konu).filter(o => M.konuKaydi(kayit, o.id).cevap >= 2 && M.konuKaydi(kayit, o.id).puan < 0.6)[0];
    yaz('<header class="ust"><a class="geri" href="#/ders/' + k.ders + '">' + GERI + DERSLER[k.ders].ad + "</a><h1>" + kac(k.ad) + "</h1><p>Vaka " + vakaNo(id) + ": " + rozet(id).ad + "</p></header>" +
      (on ? konus("dusun", "ip", '<h3>Önce bir hatırlatma</h3><p>Bu vaka “' + kac(on.ad) + '” dosyasına dayanıyor ve orada zorlanmıştın. <a href="#/konu/' + on.id + '/1">Kısaca bak</a></p>') : "") + '<div class="kagit">' +
      '<div class="secim" role="group" aria-label="Anlatım düzeyi">' + [1, 2, 3].map(n => '<button data-sv="' + n + '" aria-pressed="' + (n === sv) + '">' + M.SEVIYE[n] + "</button>").join("") + "</div>" +
      '<section class="anlatim" id="anlatim"></section>' +
      '<div class="ornek"><h3>Birlikte çözelim</h3>' + k.ornek.map(o => "<p>" + bic(o[0]) + '</p><button class="dugme ikinci" data-coz>Çözümü göster</button><p hidden><b>Çözüm:</b> ' + bic(o[1]) + "</p>").join("") + "</div>" +
      '<div class="sira"><a class="dugme" href="#/soru/' + id + '">' + (kk.cevap ? "Soru çözmeye devam et" : "Soru çöz") + '</a><a class="dugme ikinci" href="#/kart/' + id + '">Kart eşleştir</a></div></div>' +
      '<div class="kagit"><h2>' + (ing ? "Sözcükler" : "Anahtar kavramlar") + '</h2><dl class="terim">' + k.kavram.map(v => "<div><dt" + (ing ? ' lang="en"' : "") + ">" + kac(v[0]) + "</dt><dd>" + kac(v[1]) + "</dd>" + (ing && ses ? '<button class="dinle" data-oku="' + kac(v[0]) + '" aria-label="' + kac(v[0]) + ' sözcüğünü dinle">' + SES + "</button>" : "") + '<span class="cz"></span></div>').join("") + "</dl></div>" +
      '<section class="kagit" id="etkinlik"><h2>Etkinlik: ' + kac(k.etkinlik.ad) + '</h2><p class="soluk">Gerekenler: ' + kac(k.etkinlik.mal) + '</p><ol class="adim">' + k.etkinlik.adim.map(a => "<li>" + kac(a) + "</li>").join("") + "</ol></section>" +
      (lab ? '<section class="kagit" data-ders="lab"><h2>Laboratuvarda dene</h2><p>' + kac(lab.ad) + (lab.bitti ? " deneyini tamamladın. İstersen yeniden yap." : " deneyini uygulamanın içinde yapabilirsin.") + '</p><div class="sira"><a class="dugme" href="' + lab.yol + '">Deneye gir</a></div></section>' : "") + '<section class="kagit kitapla"><h2>Kitabınla birlikte</h2><p class="soluk">Kitabını aç, izleri sayfa sayfa sür.</p><ol>' + (k.kitapta || []).map(x => "<li><b>Sayfa " + kac(x[0]) + "</b><span>" + kac(x[1]) + "</span></li>").join("") + '</ol></section><p class="kaynak">Kitabında: ' + kac(DERSLER[k.ders].kitaplar[k.kitap]) + ", sayfa " + k.sayfa + ".</p>", k.ders);
    const anlat = n => { document.getElementById("anlatim").innerHTML = k.anlat[an[n]].map(p => "<p>" + bic(p) + "</p>").join("") + window.Sekil(k.g); $.querySelectorAll("[data-sv]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.sv === n)); };
    anlat(sv);
    $.querySelectorAll("[data-sv]").forEach(b => b.onclick = () => anlat(+b.dataset.sv));
    $.querySelectorAll("[data-coz]").forEach(b => b.onclick = () => { b.nextElementSibling.hidden = false; b.remove(); });
    $.querySelectorAll("[data-oku]").forEach(b => b.onclick = () => oku(b.dataset.oku));
    if (!etk) { M.anlatimOkundu(kayit, id, Date.now()); sakla(); }
    if (etk) document.getElementById("etkinlik").scrollIntoView();
  }

  // ---- soru oturumu
  function soruEkrani(id, karisik) {
    const k = konu(id); if (id && !k) return anaEkran();
    const liste = id ? null : karisik || M.tekrarlar(kayit, ICERIK, Date.now()).slice(0, 10), top = id ? OTURUM : liste.length, sonuc = [], gecmis = [];
    const geri = id ? "#/konu/" + id : "#/";
    if (!top) {
      const bek = Object.keys(kayit.yanlislar).length, e = M.eksikler(kayit, ICERIK).slice(0, 6);
      return yaz('<header class="ust"><a class="geri" href="#/">' + GERI + 'Ana sayfa</a><h1>Tekrar</h1></header><div class="kagit bos-d">' + C.yuz("sevinc") + "<h2>Bugün bekleyen soru yok</h2><p>Yanlış yaptığın sorular 1, 3, 7 ve 21 gün sonra burada yeniden karşına çıkar.</p>" + (bek ? '<p style="margin-top:10px"><b>' + bek + " soru</b> önümüzdeki günler için sırada.</p>" : "") + '<div class="sira"><a class="dugme" href="#/karisik">10 karışık soru çöz</a></div></div>' +
        (e.length ? '<h2>Tekrar etmen iyi olacak konular</h2><ul class="kagit diger">' + e.map(k => oneriSatir({ tur: "anlatim", konu: k.id, seviye: 1, neden: "Kolay anlatımdan başla." })).join("") + "</ul>" : ""));
    }
    const bas = id ? M.konuKaydi(kayit, id).puan : 0;
    function sor() {
      const q = id ? M.soruSec(kayit, k, r, gecmis) : liste[sonuc.length], kn = konu(q.konu), sec = M.secenekler(q, r); gecmis.push(q.id);
      const kitapYeri = q.sayfa ? '<p class="soluk kucuk-y">Kitabında benzer bir çalışma: sayfa ' + q.sayfa + "</p>" : "";
      let deneme = 0, ipucu = false, bitti = false;
      yaz('<a class="geri" href="' + geri + '">' + GERI + (id ? kac(k.ad) : "Ana sayfaya dön") + '</a><div class="cubuk" role="img" aria-label="Soru ' + (sonuc.length + 1) + " / " + top + '">' + Array.from({ length: top }, (_, i) => '<i class="' + (sonuc[i] === undefined ? "" : sonuc[i] ? "e" : "s") + '">' + C.iz + "</i>").join("") + "</div>" +
        '<div class="kagit sorgu">' + (id ? "" : '<p class="soluk kucuk-y">' + kac(kn.ad) + "</p>") + '<h1 class="soru" tabindex="-1">' + kac(q.s) + "</h1>" + window.Sekil(q.g) +
        '<div class="secenekler">' + sec.map((s, i) => '<button class="secenek" data-i="' + i + '">' + kac(s.m) + "</button>").join("") + '</div><div id="donut" aria-live="polite"></div><div class="alt-d"><button class="dugme ikinci tam" id="ip">Holmes\'ten ipucu iste</button></div></div>', kn.ders);
      const kutu = document.getElementById("donut"), ip = document.getElementById("ip");
      ip.onclick = () => { ipucu = true; kutu.innerHTML = konus("dusun", "ip", "<h3>İpucu</h3><p>" + bic(q.i[Math.min(deneme, q.i.length - 1)]) + "</p>"); ip.hidden = true; };
      $.querySelectorAll(".secenek").forEach(b => b.onclick = () => {
        if (bitti) return; deneme++;
        const g = M.geriBildirim(q, sec[+b.dataset.i].m, deneme, ipucu);
        b.disabled = true; b.dataset.d = g.dogru ? "d" : "y"; b.insertAdjacentHTML("beforeend", "<em>" + (g.dogru ? "Doğru" : "Yanlış") + "</em>");
        if (!g.dogru && g.bitti) { const d = [...$.querySelectorAll(".secenek")].find(x => sec[+x.dataset.i].dogru); d.dataset.d = "d"; d.insertAdjacentHTML("beforeend", "<em>Doğru cevap</em>"); }
        ip.hidden = true;
        kutu.innerHTML = g.dogru ? konus("sevinc", "iyi", "<h3>" + (deneme === 1 ? "Doğru, harika iz sürdün!" : "Buldun!") + "</h3><p>" + bic(g.aciklama) + "</p>" + kitapYeri)
          : konus("dusun", "", "<h3>" + (g.bitti ? "Birlikte çözelim" : "Bu iz yanlış yöne gidiyor") + "</h3><p>" + bic(g.aciklama) + "</p>" + (g.ipucu ? "<p><b>İpucu:</b> " + bic(g.ipucu) + "</p>" : "<p><b>Çözüm:</b> " + bic(g.cozum) + "</p>" + kitapYeri));
        if (g.bitti) {
          bitti = true; $.querySelectorAll(".secenek").forEach(x => x.disabled = true);
          M.cevapIsle(kayit, q, { dogru: g.dogru, deneme, ipucu }, Date.now()); sakla(); sonuc.push(g.dogru && deneme === 1);
          kutu.insertAdjacentHTML("afterend", '<div class="alt-d"><button class="dugme tam" id="ileri">' + (sonuc.length < top ? "Sonraki soru" : "Sonucu gör") + "</button></div>");
          const il = document.getElementById("ileri"); il.onclick = () => { sonuc.length < top ? sor() : son(); }; il.focus({ preventScroll: true });
        }
        const s = kutu.nextElementSibling.getBoundingClientRect().bottom - (innerHeight - 80); if (s > 0) scrollBy({ top: s, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      });
      scrollTo(0, 0); $.querySelector(".soru").focus({ preventScroll: true });
    }
    function son() {
      const n = sonuc.filter(Boolean).length, sv = id && M.seviye(kayit, id), p = id && M.konuKaydi(kayit, id).puan;
      const o = M.oneriler(kayit, ICERIK, Date.now()).filter(x => x.tur !== "tekrar"), ilgili = o.filter(x => x.konu === id || (k && (k.on || []).includes(x.konu)));
      const l = (ilgili.length ? ilgili : o).slice(0, 3);
      const bitti = id && M.durum(kayit, id) === "tamam", kalan = id || karisik ? 0 : M.tekrarlar(kayit, ICERIK, Date.now()).length;
      yaz('<div class="kagit son-d">' + (bitti ? '<p class="damga">Vaka çözüldü</p>' : C.yuz(n * 2 >= top ? "sevinc" : "dusun")) + "<h1>" + n + " / " + top + " soruyu ilk denemede bildin</h1><p style=\"margin-top:10px\">" + (karisik ? (n === top ? "Kusursuz! " : "Bilemediklerin yarın Tekrar bölümünde karşına çıkacak. ") : !id ? (n === top ? "Hepsini hatırladın! " : "Bilemediklerin yarın yeniden karşına çıkacak. ") + (kalan ? "Bekleyen " + kalan + " soru daha var." : "Bugünlük bekleyen soru kalmadı.") : p >= 0.8 ? bitti ? "Bu konuyu iyi biliyorsun. Sorular artık ileri düzeyde gelecek." : "Çok iyi iz sürüyorsun. Birkaç soru daha çöz, vaka kapansın." : p >= 0.5 ? "İyi gidiyorsun. Birkaç soru daha çözersen vaka çözülecek." : "Bu konuyu biraz daha çalışalım. Aşağıdakiler çözmene yardım edecek.") + "</p>" +
        (id ? '<p class="soluk kucuk-y" style="margin-top:6px">Şu anki düzeyin: ' + M.SEVIYE[sv] + (p > bas + 0.05 && bas ? ", yükseliyor" : "") + "</p>" : "") + "</div>" +
        (l.length ? "<h2>Şimdi hangi ize bakalım?</h2><ul class=\"kagit diger\">" + l.map(oneriSatir).join("") + "</ul>" : "") +
        '<div class="sira">' + (id ? '<button class="dugme" id="yine">6 soru daha çöz</button>' : kalan ? '<button class="dugme" id="yine">Tekrara devam et</button>' : karisik ? '<button class="dugme" id="yine">10 soru daha çöz</button>' : "") + '<a class="dugme ikinci" href="' + (id ? "#/ders/" + k.ders : "#/") + '">' + (id ? "Vakalara dön" : "Ana sayfaya dön") + "</a></div>", k && k.ders);
      if (id || kalan || karisik) document.getElementById("yine").onclick = () => soruEkrani(id, karisik && karisikSec());
      scrollTo(0, 0); $.focus({ preventScroll: true });
    }
    sor();
  }

  // ---- kart eşleştirme
  function kartEkrani(id) {
    const k = konu(id); if (!k) return anaEkran();
    const c = M.karistir(r, k.kavram).slice(0, 4), sol = M.karistir(r, c), sag = M.karistir(r, c); let a = null, b = null, n = 0, hata = 0;
    const kart = (v, i, t) => '<button class="kart" data-t="' + t + '" data-i="' + i + '" aria-pressed="false"' + (t === "a" && k.ders === "ing" ? ' lang="en"' : "") + ">" + kac(v[t === "a" ? 0 : 1]) + "</button>";
    yaz('<a class="geri" href="#/konu/' + id + '">' + GERI + kac(k.ad) + '</a><div class="kagit"><h1>Kartları eşleştir</h1><p class="soluk">Soldan bir ' + (k.ders === "ing" ? "sözcük, sağdan anlamını" : "kavram, sağdan açıklamasını") + ' seç.</p><div class="esle"><div>' + sol.map((v, i) => kart(v, i, "a")).join("") + "</div><div>" + sag.map((v, i) => kart(v, i, "b")).join("") + '</div></div><div id="donut" aria-live="polite"></div></div>', k.ders);
    const kutu = document.getElementById("donut");
    $.querySelectorAll(".kart").forEach(x => x.onclick = () => {
      const t = x.dataset.t, e = t === "a" ? a : b; if (e) e.setAttribute("aria-pressed", "false"); x.setAttribute("aria-pressed", "true"); if (t === "a") { a = x; if (k.ders === "ing") oku(x.textContent); } else b = x;
      if (!a || !b) return;
      const s = sol[+a.dataset.i], g = sag[+b.dataset.i];
      if (s === g) { a.disabled = b.disabled = true; n++; kutu.innerHTML = '<div class="donut iyi"><p><b>' + kac(s[0]) + "</b>: " + kac(s[1]) + "</p></div>"; }
      else { hata++; kutu.innerHTML = '<div class="donut"><p>Bu ikisi eş değil. “' + kac(g[1]) + "” açıklaması <b>" + kac(g[0]) + "</b> için.</p></div>"; }
      a.setAttribute("aria-pressed", "false"); b.setAttribute("aria-pressed", "false"); a = b = null;
      if (n === c.length) { M.konuAc(kayit, id).kart++; sakla(); kutu.innerHTML = '<div class="donut iyi"><h3>' + (hata ? "Bütün kartlar yerinde" : "Kusursuz! Hiç hata yapmadın") + '</h3></div><div class="sira"><button class="dugme" id="yine">Yeni kartlar</button><a class="dugme ikinci" href="#/soru/' + id + '">Soru çöz</a></div>'; document.getElementById("yine").onclick = () => kartEkrani(id); document.getElementById("yine").scrollIntoView({ block: "center" }); }
    });
  }

  function ilerlemeEkrani() {
    const e = M.eksikler(kayit, ICERIK), g = M.gunSerisi(kayit, Date.now()), t = M.tekrarlar(kayit, ICERIK, Date.now()).length;
    const u = rutbe();
    yaz('<section class="kagit kunye">' + C.yuz("bak") + "<div><h1>" + u.ad + "</h1><p>" + (u.sonraki ? u.kalan + " vaka daha çöz, " + u.sonraki.toLocaleLowerCase("tr") + " ol." : "En yüksek rütbedesin!") + '</p><p class="yildiz" role="img" aria-label="Rütbe ' + (u.sira + 1) + " / " + RUTBE.length + '">' + RUTBE.map((_, i) => '<svg viewBox="0 0 24 24"' + (i <= u.sira ? ' class="v"' : "") + '><path d="M12 2l3 6.6 7 .8-5.200 4.800 1.400 7L12 17.700 5.800 21.200l1.400-7L2 9.400l7-.8z"/></svg>').join("") + "</p></div></section>" + (kayit.toplam ? '<div class="sayilar"><p><b>' + kayit.toplam + "</b>soru çözdün</p><p><b>" + ICERIK.filter(k => M.durum(kayit, k.id) === "tamam").length + "</b>vaka çözdün</p><p><b>" + g + "</b>gündür çalışıyorsun</p></div>" : '<p style="margin-top:8px">Henüz soru çözmedin. İlk sorularını çözünce güçlü yanların ve eksik konuların burada görünecek.</p>') +
      (t ? '<div class="sira"><a class="dugme" href="#/tekrar">' + t + " soruyu tekrar et</a></div>" : "") +
      '<div class="kagit"><h2>Derslerin</h2>' + Object.keys(DERSLER).map(d => { const k = dersK(d), n = k.filter(x => M.durum(kayit, x.id) === "tamam").length; return '<div class="olcek" data-ders="' + d + '"><p><span>' + DERSLER[d].ad + "</span><span>" + n + " / " + k.length + '</span></p><div><i style="width:' + n / k.length * 100 + '%"></i></div></div>'; }).join("") + "</div>" +
      (e.length ? '<h2>Tekrar etmen iyi olacak konular</h2><ul class="kagit diger">' + e.slice(0, 6).map(k => oneriSatir({ tur: "anlatim", konu: k.id, seviye: 1, neden: "Kolay anlatımdan başla." })).join("") + "</ul>" : "") +
      '<div class="kagit"><h2>Uygulama hakkında</h2><p>Sherlock Holmes bu uygulamada önceden yazılmış bir karakterdir. Bu uygulama yapay zekâ kullanmaz. Açıklamalar, ipuçları ve öneriler önceden hazırlanmış kurallarla, yalnızca bu cihazda çalışır. Kayıtların hiçbir yere gönderilmez.</p><p style="margin-top:10px">Konu sırası, kavramlar ve soru türleri MEB 5. sınıf ders kitaplarını izler. “Kitabınla birlikte” bölümü kitapta hangi sayfada ne yapacağını gösterir. Anlatım, sorular ve çizimler bu uygulama için yazıldı, kitaptan kopyalanmadı. MEB\'in resmî uygulaması değildir.</p></div>' + (saklanir ? "" : '<div class="donut"><p>Tarayıcın kayıt tutmaya izin vermiyor. Sayfayı kapatınca ilerlemen silinir.</p></div>') +
      (kayit.toplam ? '<div class="sira" id="sil"><button class="dugme ikinci">Kayıtlarımı sil</button></div>' : ""));
    const s = document.querySelector("#sil button"); if (s) s.onclick = () => {
      document.getElementById("sil").innerHTML = '<p style="flex:1 1 100%"><b>Bütün ilerlemen silinsin mi?</b> Bu işlem geri alınamaz.</p><button class="dugme ikinci" id="h">Vazgeç</button><button class="dugme" id="e" style="background:#a8321c">Evet, sil</button>';
      document.getElementById("h").onclick = ilerlemeEkrani; document.getElementById("e").onclick = () => { kayit = M.bosKayit(); sakla(); if (window.Lab) window.Lab.sil(); ilerlemeEkrani(); };
    };
  }

  function git() {
    const p = location.hash.replace(/^#\/?/, "").split("/"), e = p[0];
    try { speechSynthesis.cancel(); } catch (x) { /* ses yok */ }
    scrollTo(0, 0);
    if (e === "ders") dersEkrani(p[1]); else if (e === "konu") konuEkrani(p[1], p[2]); else if (e === "soru") soruEkrani(p[1]); else if (e === "tekrar") soruEkrani(""); else if (e === "kart") kartEkrani(p[1]); else if (e === "karisik") soruEkrani("", karisikSec()); else if (e === "bolum") bolumEkrani(p[1]); else if (e === "lab" && window.Lab) { yaz("", "lab"); window.Lab.goster($, p[1]); } else if (e === "gelisim") ilerlemeEkrani(); else anaEkran();
    const m = [["#/", "Ana sayfa", "M4 11l8-7 8 7v9h-5v-6H9v6H4z"], ["#/tekrar", "Tekrar", "M5 12a7 7 0 0112-5l2 2M19 4v5h-5M19 12a7 7 0 01-12 5l-2-2M5 20v-5h5"], ["#/bolum/soru", "Soru çöz", "M7 3h8l4 4v14H7zM10 11h6M10 15h6"]].concat(window.Lab ? [["#/lab", "Laboratuvar", "M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3M7.5 15h9"]] : [], [["#/gelisim", "Gelişim", "M4 20V11h4v9M10 20V4h4v16M16 20v-6h4v6"]]);
    const etkin = e === "tekrar" || e === "gelisim" || e === "lab" ? "#/" + e : e === "karisik" || e === "bolum" && p[1] === "soru" ? "#/bolum/soru" : "#/";
    document.getElementById("alt").innerHTML = m.map(x => '<a href="' + x[0] + '"' + (x[0] === etkin ? ' aria-current="page"' : "") + ">" + ik(x[2]) + x[1] + "</a>").join("");
  }
  // Aynı adrese giden bağlantı hashchange üretmez; ekranı biz yenileriz. "İçeriğe geç" ise ekran değiştirmez.
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return;
    if (a.classList.contains("atla")) { e.preventDefault(); $.focus(); } else if (a.hash === location.hash || (a.hash === "#/" && !location.hash)) { e.preventDefault(); git(); }
  });
  addEventListener("hashchange", () => { if (yeniSurum) location.reload(); else git(); });
  /* Yeni sürüm inince ekran yenilenir. Soru veya kart çözülüyorsa bir sonraki ekrana geçiş beklenir. */
  let yeniSurum = false; git();
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    const sw = navigator.serviceWorker, eski = !!sw.controller;
    sw.addEventListener("controllerchange", () => { if (!eski || yeniSurum) return; yeniSurum = true; if (!/^#\/(soru|tekrar|kart|karisik|lab\/)/.test(location.hash)) location.reload(); });
    sw.register("sw.js", { updateViaCache: "none" }).then(k => document.addEventListener("visibilitychange", () => { if (!document.hidden) k.update().catch(() => { /* çevrimdışı */ }); })).catch(() => { /* çevrimdışı kopya olmadan da çalışır */ });
  }
})();
