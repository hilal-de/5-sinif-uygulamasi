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
  const RESIM = {
    mat: '<svg viewBox="0 0 112 112" aria-hidden="true"><path d="M14 80L50 18l36 62z" fill="#8fa8ff"/><circle cx="80" cy="40" r="24" fill="#ffd35c"/><path d="M66 62h30v30H66z" fill="#fff"/></svg>',
    fen: '<svg viewBox="0 0 112 112" aria-hidden="true"><circle cx="66" cy="46" r="34" fill="#ffd35c"/><circle cx="82" cy="36" r="30" fill="#0b7a53"/><circle cx="34" cy="26" r="5" fill="#fff"/><circle cx="96" cy="72" r="9" fill="#8ff0c8"/><circle cx="22" cy="60" r="3" fill="#fff"/></svg>',
    sos: '<svg viewBox="0 0 112 112" aria-hidden="true"><path d="M16 84V50h10v-9h9v9h12V28h9V16h16v12h9v22h12v-9h9v9h6v34z" fill="#ffc9a8"/><path d="M56 84V66a9 9 0 0118 0v18z" fill="#bf4110"/><path d="M16 84h92v6H16z" fill="#ffd35c"/></svg>',
    ing: '<svg viewBox="0 0 112 112" aria-hidden="true"><path d="M20 20h56a12 12 0 0112 12v18a12 12 0 01-12 12H48L32 76V62H20A12 12 0 018 50V32a12 12 0 0112-12z" fill="#f3b8fb"/><path d="M62 46h38v28h-6v13L80 74H62z" fill="#ffd35c"/><path d="M26 34h42M26 46h26" stroke="#8a2a97" stroke-width="6" stroke-linecap="round"/></svg>'
  };
  let ses = null;                                 // yalnız cihazda yüklü İngilizce ses kullanılır
  function sesBul() { try { ses = speechSynthesis.getVoices().filter(v => v.localService && /^en/i.test(v.lang)).sort((a, b) => /GB/i.test(b.lang) - /GB/i.test(a.lang))[0] || null; } catch (e) { ses = null; } }
  sesBul(); try { speechSynthesis.addEventListener("voiceschanged", sesBul); } catch (e) { /* ses desteği yok */ }
  function oku(m) { if (!ses) return; const u = new SpeechSynthesisUtterance(m); u.voice = ses; u.lang = ses.lang; u.rate = 0.85; speechSynthesis.cancel(); speechSynthesis.speak(u); }

  function yaz(html, ders) { $.innerHTML = html; if (ders) $.dataset.ders = ders; else delete $.dataset.ders; }
  function rozet(id) {
    const d = M.durum(kayit, id), p = M.konuKaydi(kayit, id).puan, c = 2 * Math.PI * 12, ad = { yeni: "Başlanmadı", okundu: "Anlatım okundu", basladi: "Başlandı", eksik: "Tekrar gerekli", gelisiyor: "Gelişiyor", tamam: "Öğrenildi" }[d];
    return { ad, svg: '<svg class="rozet" viewBox="0 0 30 30" aria-hidden="true"><circle class="z" cx="15" cy="15" r="12"/>' + (d === "yeni" || d === "okundu" ? "" : '<circle class="d" cx="15" cy="15" r="12" transform="rotate(-90 15 15)" stroke-dasharray="' + Math.max(1, c * p).toFixed(1) + " " + c.toFixed(1) + '"/>') + (d === "tamam" ? '<path d="M10 15.5l3.5 3.5 6.5-7"/>' : "") + "</svg>" };
  }
  const yol = o => o.tur === "tekrar" ? "#/tekrar" : o.tur === "soru" ? "#/soru/" + o.konu : o.tur === "kart" ? "#/kart/" + o.konu : "#/konu/" + o.konu + (o.tur === "etkinlik" ? "/etkinlik" : o.seviye ? "/" + o.seviye : "");
  const ISI = { tekrar: "Tekrar zamanı", soru: "Soru çöz", kart: "Kart eşleştir", etkinlik: "Etkinlik yap", anlatim: "Konuyu öğren" };
  const baslik = o => o.tur === "tekrar" ? "Tekrar soruları" : konu(o.konu).ad, dersi = o => o.konu ? konu(o.konu).ders : "mat";
  const oneriSatir = o => '<li><a class="satir" data-ders="' + dersi(o) + '" href="' + yol(o) + '"><span class="nokta"></span><span><strong>' + kac(baslik(o)) + "</strong><small>" + ISI[o.tur] + ". " + kac(o.neden) + "</small></span></a></li>";

  // ---- ekranlar
  function anaEkran() {
    const o = M.oneriler(kayit, ICERIK, Date.now()), b = o[0], ilk = !kayit.toplam;
    yaz("<h1>" + (ilk ? "Merhaba! Nereden başlayalım?" : "Bugün ne çalışalım?") + "</h1>" +
      (b ? '<section class="oneri" data-ders="' + dersi(b) + '"><p class="etiket">' + (ilk ? "Buradan başlayabilirsin" : "Sana önerim: " + ISI[b.tur].toLocaleLowerCase("tr")) + "</p><h2>" + kac(baslik(b)) + "</h2><p>" + kac(ilk ? "İstersen aşağıdan başka bir ders de seçebilirsin." : b.neden) + '</p><a class="dugme" href="' + yol(b) + '">Başla</a></section>' : '<section class="oneri"><h2>Bütün konuları öğrendin!</h2><p>Tekrar zamanı gelen sorular burada görünecek.</p></section>') +
      '<h2>Dersler</h2><div class="dersler">' + Object.keys(DERSLER).map(d => { const k = dersK(d), t = k.filter(x => M.durum(kayit, x.id) === "tamam").length; return '<a class="ders" data-ders="' + d + '" href="#/ders/' + d + '">' + RESIM[d] + "<strong>" + DERSLER[d].ad + "</strong><small>" + (t ? t + " / " + k.length + " öğrenildi" : k.length + " konu") + "</small></a>"; }).join("") + "</div>" +
      (o.length > 1 && !ilk ? '<h2>Sonra bunlara bak</h2><ul class="diger">' + o.slice(1, 4).map(oneriSatir).join("") + "</ul>" : ""));
  }
  function dersEkrani(d) {
    if (!DERSLER[d]) return anaEkran();
    let u = "", h = "";
    dersK(d).forEach(k => { if (k.unite !== u) { h += (u ? "</ul>" : "") + "<h2>" + kac(k.unite) + '</h2><ul class="konular">'; u = k.unite; } const z = rozet(k.id); h += '<li><a class="satir" href="#/konu/' + k.id + '">' + z.svg + "<span><strong>" + kac(k.ad) + "</strong><small>" + z.ad + "</small></span></a></li>"; });
    yaz('<header class="ust"><a class="geri" href="#/">' + GERI + "Dersler</a><h1>" + DERSLER[d].ad + "</h1></header>" + h + "</ul>", d);
  }
  function konuEkrani(id, ek) {
    const k = konu(id); if (!k) return anaEkran();
    const etk = ek === "etkinlik", sv = +ek >= 1 && +ek <= 3 ? +ek : M.seviye(kayit, id), an = [0, "kolay", "orta", "ileri"], ing = k.ders === "ing", kk = M.konuKaydi(kayit, id);
    const on = (k.on || []).map(konu).filter(o => M.konuKaydi(kayit, o.id).cevap >= 2 && M.konuKaydi(kayit, o.id).puan < 0.6)[0];
    yaz('<header class="ust"><a class="geri" href="#/ders/' + k.ders + '">' + GERI + DERSLER[k.ders].ad + "</a><h1>" + kac(k.ad) + "</h1><p>" + rozet(id).ad + "</p></header>" +
      (on ? '<div class="donut ip"><h3>Önce bir hatırlatma</h3><p>Bu konu “' + kac(on.ad) + '” konusuna dayanıyor ve orada zorlanmıştın. <a href="#/konu/' + on.id + '/1">Kısaca bak</a></p></div>' : "") +
      '<div class="secim" role="group" aria-label="Anlatım düzeyi">' + [1, 2, 3].map(n => '<button data-sv="' + n + '" aria-pressed="' + (n === sv) + '">' + M.SEVIYE[n] + "</button>").join("") + "</div>" +
      '<section class="anlatim" id="anlatim"></section>' +
      '<div class="ornek"><h3>Örnek</h3>' + k.ornek.map(o => "<p>" + bic(o[0]) + '</p><button class="dugme ikinci" data-coz>Çözümü göster</button><p hidden><b>Çözüm:</b> ' + bic(o[1]) + "</p>").join("") + "</div>" +
      '<div class="sira"><a class="dugme" href="#/soru/' + id + '">' + (kk.cevap ? "Soru çözmeye devam et" : "Kendini dene") + '</a><a class="dugme ikinci" href="#/kart/' + id + '">Kart eşleştir</a></div>' +
      "<h2>" + (ing ? "Sözcükler" : "Kavramlar") + '</h2><dl class="terim">' + k.kavram.map(v => "<div><dt" + (ing ? ' lang="en"' : "") + ">" + kac(v[0]) + "</dt><dd>" + kac(v[1]) + "</dd>" + (ing && ses ? '<button class="dinle" data-oku="' + kac(v[0]) + '" aria-label="' + kac(v[0]) + ' sözcüğünü dinle">' + SES + "</button>" : "") + '<span class="cz"></span></div>').join("") + "</dl>" +
      '<section id="etkinlik"><h2>Etkinlik: ' + kac(k.etkinlik.ad) + '</h2><p class="soluk">Gerekenler: ' + kac(k.etkinlik.mal) + '</p><ol class="adim">' + k.etkinlik.adim.map(a => "<li>" + kac(a) + "</li>").join("") + "</ol></section>" +
      '<p class="kaynak">Kitabında: ' + kac(DERSLER[k.ders].kitaplar[k.kitap]) + ", sayfa " + k.sayfa + ".</p>", k.ders);
    const anlat = n => { document.getElementById("anlatim").innerHTML = k.anlat[an[n]].map(p => "<p>" + bic(p) + "</p>").join("") + window.Sekil(k.g); $.querySelectorAll("[data-sv]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.sv === n)); };
    anlat(sv);
    $.querySelectorAll("[data-sv]").forEach(b => b.onclick = () => anlat(+b.dataset.sv));
    $.querySelectorAll("[data-coz]").forEach(b => b.onclick = () => { b.nextElementSibling.hidden = false; b.remove(); });
    $.querySelectorAll("[data-oku]").forEach(b => b.onclick = () => oku(b.dataset.oku));
    if (!kk.okundu) { M.konuAc(kayit, id).okundu = true; sakla(); }
    if (etk) document.getElementById("etkinlik").scrollIntoView();
  }

  // ---- soru oturumu
  function soruEkrani(id) {
    const k = konu(id); if (id && !k) return anaEkran();
    const liste = id ? null : M.tekrarlar(kayit, ICERIK, Date.now()).slice(0, 10), top = id ? OTURUM : liste.length, sonuc = [], gecmis = [];
    const geri = id ? "#/konu/" + id : "#/";
    if (!top) return yaz('<a class="geri" href="#/">' + GERI + 'Ana ekran</a><h1>Tekrar edilecek soru yok</h1><p class="soluk" style="margin-top:8px">Yanlış yaptığın sorular 1, 3, 7 ve 21 gün sonra burada yeniden karşına çıkar.</p><div class="sira"><a class="dugme" href="#/">Yeni bir konu seç</a></div>');
    const bas = id ? M.konuKaydi(kayit, id).puan : 0;
    function sor() {
      const q = id ? M.soruSec(kayit, k, r, gecmis) : liste[sonuc.length], kn = konu(q.konu), sec = M.secenekler(q, r); gecmis.push(q.id);
      let deneme = 0, ipucu = false, bitti = false;
      yaz('<a class="geri" href="' + geri + '">' + GERI + (id ? kac(k.ad) : "Tekrardan çık") + '</a><div class="cubuk" role="img" aria-label="Soru ' + (sonuc.length + 1) + " / " + top + '">' + Array.from({ length: top }, (_, i) => '<i class="' + (sonuc[i] === undefined ? "" : sonuc[i] ? "e" : "s") + '"></i>').join("") + "</div>" +
        (id ? "" : '<p class="soluk kucuk-y">' + kac(kn.ad) + "</p>") + '<h1 class="soru" tabindex="-1">' + kac(q.s) + "</h1>" + window.Sekil(q.g) +
        '<div class="secenekler">' + sec.map((s, i) => '<button class="secenek" data-i="' + i + '">' + kac(s.m) + "</button>").join("") + '</div><div id="donut" aria-live="polite"></div><div class="alt-d"><button class="dugme ikinci tam" id="ip">İpucu iste</button></div>', kn.ders);
      const kutu = document.getElementById("donut"), ip = document.getElementById("ip");
      ip.onclick = () => { ipucu = true; kutu.innerHTML = '<div class="donut ip"><h3>İpucu</h3><p>' + bic(q.i[Math.min(deneme, q.i.length - 1)]) + "</p></div>"; ip.hidden = true; };
      $.querySelectorAll(".secenek").forEach(b => b.onclick = () => {
        if (bitti) return; deneme++;
        const g = M.geriBildirim(q, sec[+b.dataset.i].m, deneme);
        b.disabled = true; b.dataset.d = g.dogru ? "d" : "y"; b.insertAdjacentHTML("beforeend", "<em>" + (g.dogru ? "Doğru" : "Yanlış") + "</em>");
        if (!g.dogru && g.bitti) { const d = [...$.querySelectorAll(".secenek")].find(x => sec[+x.dataset.i].dogru); d.dataset.d = "d"; d.insertAdjacentHTML("beforeend", "<em>Doğru cevap</em>"); }
        ip.hidden = true;
        kutu.innerHTML = g.dogru ? '<div class="donut iyi"><h3>' + (deneme === 1 ? "Doğru!" : "Buldun!") + "</h3><p>" + bic(g.aciklama) + "</p></div>"
          : '<div class="donut"><h3>' + (g.bitti ? "Birlikte bakalım" : "Bu değil") + "</h3><p>" + bic(g.aciklama) + "</p>" + (g.ipucu ? "<p><b>İpucu:</b> " + bic(g.ipucu) + "</p>" : "<p><b>Çözüm:</b> " + bic(g.cozum) + "</p>") + "</div>";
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
      yaz("<h1>" + n + " / " + top + " soruyu ilk denemede bildin</h1><p style=\"margin-top:10px\">" + (!id ? "Bilemediklerin yarın yeniden karşına çıkacak." : p >= 0.8 ? "Bu konuyu iyi biliyorsun. Sorular artık ileri düzeyde gelecek." : p >= 0.5 ? "İyi gidiyorsun. Birkaç soru daha çözersen konu oturacak." : "Bu konuda biraz daha çalışmaya ihtiyacın var. Aşağıdakiler sana yardım edecek.") + "</p>" +
        (id ? '<p class="soluk kucuk-y" style="margin-top:6px">Şu anki düzeyin: ' + M.SEVIYE[sv] + (p > bas + 0.05 && bas ? ", yükseliyor" : "") + "</p>" : "") +
        (l.length ? "<h2>Şimdi ne yapmalısın?</h2><ul class=\"diger\">" + l.map(oneriSatir).join("") + "</ul>" : "") +
        '<div class="sira">' + (id ? '<button class="dugme" id="yine">6 soru daha çöz</button>' : "") + '<a class="dugme ikinci" href="' + (id ? "#/ders/" + k.ders : "#/") + '">' + (id ? "Konulara dön" : "Ana ekran") + "</a></div>", k && k.ders);
      if (id) document.getElementById("yine").onclick = () => soruEkrani(id);
      scrollTo(0, 0); $.focus({ preventScroll: true });
    }
    sor();
  }

  // ---- kart eşleştirme
  function kartEkrani(id) {
    const k = konu(id); if (!k) return anaEkran();
    const c = M.karistir(r, k.kavram).slice(0, 4), sol = M.karistir(r, c), sag = M.karistir(r, c); let a = null, b = null, n = 0, hata = 0;
    const kart = (v, i, t) => '<button class="kart" data-t="' + t + '" data-i="' + i + '" aria-pressed="false"' + (t === "a" && k.ders === "ing" ? ' lang="en"' : "") + ">" + kac(v[t === "a" ? 0 : 1]) + "</button>";
    yaz('<a class="geri" href="#/konu/' + id + '">' + GERI + kac(k.ad) + '</a><h1>Eşini bul</h1><p class="soluk">Soldan bir ' + (k.ders === "ing" ? "sözcük, sağdan anlamını" : "kavram, sağdan açıklamasını") + ' seç.</p><div class="esle"><div>' + sol.map((v, i) => kart(v, i, "a")).join("") + "</div><div>" + sag.map((v, i) => kart(v, i, "b")).join("") + '</div></div><div id="donut" aria-live="polite"></div>', k.ders);
    const kutu = document.getElementById("donut");
    $.querySelectorAll(".kart").forEach(x => x.onclick = () => {
      const t = x.dataset.t, e = t === "a" ? a : b; if (e) e.setAttribute("aria-pressed", "false"); x.setAttribute("aria-pressed", "true"); if (t === "a") { a = x; if (k.ders === "ing") oku(x.textContent); } else b = x;
      if (!a || !b) return;
      const s = sol[+a.dataset.i], g = sag[+b.dataset.i];
      if (s === g) { a.disabled = b.disabled = true; n++; kutu.innerHTML = '<div class="donut iyi"><p><b>' + kac(s[0]) + "</b>: " + kac(s[1]) + "</p></div>"; }
      else { hata++; kutu.innerHTML = '<div class="donut"><p>Bu ikisi eş değil. “' + kac(g[1]) + "” açıklaması <b>" + kac(g[0]) + "</b> için.</p></div>"; }
      a.setAttribute("aria-pressed", "false"); b.setAttribute("aria-pressed", "false"); a = b = null;
      if (n === c.length) { M.konuAc(kayit, id).kart++; sakla(); kutu.innerHTML = '<div class="donut iyi"><h3>' + (hata ? "Hepsini eşleştirdin" : "Hiç hata yapmadın!") + '</h3></div><div class="sira"><button class="dugme" id="yine">Yeni kartlar</button><a class="dugme ikinci" href="#/soru/' + id + '">Soru çöz</a></div>'; document.getElementById("yine").onclick = () => kartEkrani(id); document.getElementById("yine").scrollIntoView({ block: "center" }); }
    });
  }

  function ilerlemeEkrani() {
    const e = M.eksikler(kayit, ICERIK), g = M.gunSerisi(kayit, Date.now()), t = M.tekrarlar(kayit, ICERIK, Date.now()).length;
    yaz("<h1>Gelişimim</h1>" + (kayit.toplam ? '<div class="sayilar"><p><b>' + kayit.toplam + "</b>soru çözdün</p><p><b>" + ICERIK.filter(k => M.durum(kayit, k.id) === "tamam").length + "</b>konu öğrendin</p><p><b>" + g + "</b>gündür çalışıyorsun</p></div>" : '<p style="margin-top:8px">Henüz soru çözmedin. İlk sorularını çözünce güçlü ve eksik konuların burada görünecek.</p>') +
      (t ? '<div class="sira"><a class="dugme" href="#/tekrar">' + t + " soruyu tekrar et</a></div>" : "") +
      "<h2>Dersler</h2>" + Object.keys(DERSLER).map(d => { const k = dersK(d), n = k.filter(x => M.durum(kayit, x.id) === "tamam").length; return '<div class="olcek" data-ders="' + d + '"><p><span>' + DERSLER[d].ad + "</span><span>" + n + " / " + k.length + '</span></p><div><i style="width:' + n / k.length * 100 + '%"></i></div></div>'; }).join("") +
      (e.length ? '<h2>Üzerinde durulacak konular</h2><ul class="diger">' + e.slice(0, 6).map(k => oneriSatir({ tur: "anlatim", konu: k.id, seviye: 1, neden: "Kolay anlatımdan başla." })).join("") + "</ul>" : "") +
      '<h2>Uygulama hakkında</h2><p>Bu uygulama yapay zekâ kullanmaz. Açıklamalar, ipuçları ve öneriler önceden hazırlanmış kurallarla, yalnızca bu cihazda çalışır. Kayıtların hiçbir yere gönderilmez.</p><p style="margin-top:10px">Konu sırası MEB 5. sınıf ders kitaplarını izler; anlatım ve sorular özgündür. Her konunun altında kitaptaki sayfası yazar. MEB\'in resmî uygulaması değildir.</p>' + (saklanir ? "" : '<div class="donut"><p>Tarayıcın kayıt tutmaya izin vermiyor. Sayfayı kapatınca ilerlemen silinir.</p></div>') +
      (kayit.toplam ? '<div class="sira" id="sil"><button class="dugme ikinci">Kayıtlarımı sil</button></div>' : ""));
    const s = document.querySelector("#sil button"); if (s) s.onclick = () => {
      document.getElementById("sil").innerHTML = '<p style="flex:1 1 100%"><b>Bütün ilerlemen silinsin mi?</b> Bu işlem geri alınamaz.</p><button class="dugme ikinci" id="h">Vazgeç</button><button class="dugme" id="e" style="background:#a8321c">Evet, sil</button>';
      document.getElementById("h").onclick = ilerlemeEkrani; document.getElementById("e").onclick = () => { kayit = M.bosKayit(); sakla(); ilerlemeEkrani(); };
    };
  }

  function git() {
    const p = location.hash.replace(/^#\/?/, "").split("/"), e = p[0];
    try { speechSynthesis.cancel(); } catch (x) { /* ses yok */ }
    scrollTo(0, 0);
    if (e === "ders") dersEkrani(p[1]); else if (e === "konu") konuEkrani(p[1], p[2]); else if (e === "soru") soruEkrani(p[1]); else if (e === "tekrar") soruEkrani(""); else if (e === "kart") kartEkrani(p[1]); else if (e === "gelisim") ilerlemeEkrani(); else anaEkran();
    const m = [["#/", "Ana ekran", "M4 11l8-7 8 7v9h-5v-6H9v6H4z"], ["#/tekrar", "Tekrar", "M20 11a8 8 0 10-2 6M20 4v7h-7"], ["#/gelisim", "Gelişimim", "M5 20v-6M12 20V9M19 20V4"]];
    document.getElementById("alt").innerHTML = m.map(x => '<a href="' + x[0] + '"' + ((e === "tekrar" ? 1 : e === "gelisim" ? 2 : 0) === m.indexOf(x) ? ' aria-current="page"' : "") + ">" + ik(x[2]) + x[1] + "</a>").join("");
  }
  addEventListener("hashchange", git); git();
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => { /* çevrimdışı kopya olmadan da çalışır */ });
})();
