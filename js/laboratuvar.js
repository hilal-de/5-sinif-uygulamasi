/* Laboratuvar ekranları: tahmin et, dene, yorumla, sonucu oku. Kayıt bu cihazda kalır. */
(function () {
  "use strict";
  const D = window.DENEYLER, ANAHTAR = "besinci-sinif-lab-v1", konu = id => ICERIK.find(k => k.id === id);
  const kac = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])), bic = s => kac(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  const GERI = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
  let kayit = {}, hareket = 0, $ = document.getElementById("ekran");
  try { const k = JSON.parse(localStorage.getItem(ANAHTAR)); if (k && typeof k === "object" && !Array.isArray(k)) kayit = k; } catch (e) { /* kayıt yok ya da bozuk */ }
  const sakla = () => { try { localStorage.setItem(ANAHTAR, JSON.stringify(kayit)); } catch (e) { /* saklanamıyor */ } };
  const bitti = id => !!kayit[id], sayfa = s => "sayfa " + s, kitap = d => DERSLER.fen.kitaplar[konu(d.konu).kitap];
  const cizim = (d, s, t, ek) => '<svg class="lab-svg" viewBox="0 0 340 230" ' + (ek || 'aria-hidden="true"') + ">" + d.ciz(s, t || 0) + "</svg>";

  function liste() {
    $.dataset.ders = "lab";
    const uniteler = [...new Set(D.map(d => konu(d.konu).unite))], n = D.filter(d => bitti(d.id)).length;
    $.innerHTML = '<div class="ust"><a class="geri" href="#/">' + GERI + 'Ana sayfa</a><h1>Laboratuvar</h1><p class="soluk">' + (n ? n + " / " + D.length + " deney tamam" : D.length + " deney: tahmin et, dene, kanıtını deftere yaz") + "</p></div>" +
      uniteler.map(u => '<h2 class="lab-unite">' + kac(u) + '</h2><div class="lab-raf">' + D.filter(d => konu(d.konu).unite === u).map(d => '<a class="kagit lab-kart" href="#/lab/' + d.id + '">' + cizim(d, d.ilk) + "<strong>" + kac(d.ad) + "</strong><small>" + (bitti(d.id) ? "✓ Deney tamam" : kac(konu(d.konu).ad)) + "</small></a>").join("") + "</div>").join("");
  }

  function deney(d) {
    $.dataset.ders = "lab";
    const s = Object.assign({}, d.ilk), k = konu(d.konu); let defter = [], son = null, tahmin = -1, mesgul = false;
    const yazi = (c, v) => c[2].yaz ? c[2].yaz(v) : v + " " + c[2].birim;
    $.innerHTML = '<div class="ust"><a class="geri" href="#/lab">' + GERI + "Laboratuvar</a><h1>" + kac(d.ad) + '</h1><p class="soluk">' + kac(k.ad) + "</p></div>" +
      '<section class="kagit"><div id="lab-c"></div><p class="soluk kucuk-y"><b>Masada:</b> ' + kac(d.malzeme) + '</p><div id="lab-1"><h2>1. Tahmin et</h2><p class="lab-soru">' + kac(d.soru) + '</p><div class="secenekler">' + d.tahmin.map((t, i) => '<button class="secenek" data-t="' + i + '">' + kac(t[0]) + "</button>").join("") + '</div></div><div id="lab-2"></div></section><div id="lab-3"></div><div id="lab-4"></div>';
    const el = i => document.getElementById(i), git = e => { e.setAttribute("tabindex", "-1"); e.focus({ preventScroll: true }); e.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }); };
    const ciz = t => { const c = el("lab-c"); if (c) c.innerHTML = cizim(d, s, t, 'role="img" aria-label="' + kac(d.ad + ". " + d.malzeme) + '"'); };
    ciz(0);
    $.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { tahmin = +b.dataset.t; el("lab-1").innerHTML = '<p class="lab-tahmin"><b>Tahminin:</b> ' + kac(d.tahmin[tahmin][0]) + "</p>"; dene(); });

    function dene() {
      el("lab-2").innerHTML = '<h2 id="lab-b2">2. Dene</h2>' + d.kontrol.map((c, i) => Array.isArray(c[2])
        ? '<fieldset class="lab-k"><legend>' + kac(c[1]) + '</legend><div class="lab-sec">' + c[2].map((o, j) => '<button type="button" data-k="' + i + '" data-o="' + j + '" aria-pressed="' + (s[c[0]] === o[0]) + '">' + kac(o[1]) + "</button>").join("") + "</div></fieldset>"
        : '<div class="lab-k"><label for="lab-r' + i + '">' + kac(c[1]) + ': <output id="lab-o' + i + '">' + kac(yazi(c, s[c[0]])) + '</output></label><input type="range" id="lab-r' + i + '" data-r="' + i + '" min="' + c[2].en + '" max="' + c[2].cok + '" step="' + c[2].adim + '" value="' + s[c[0]] + '" aria-valuetext="' + kac(yazi(c, s[c[0]])) + '"></div>').join("") +
        '<div class="sira"><button class="dugme" id="lab-yap">' + kac(d.eylem || "Ölçümü deftere yaz") + '</button></div><div class="lab-defter"><h3>Deney defteri</h3><div id="lab-t"></div><p id="lab-n" class="soluk" role="status"></p></div>';
      $.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { if (mesgul) return; const c = d.kontrol[b.dataset.k]; s[c[0]] = c[2][b.dataset.o][0]; $.querySelectorAll('[data-k="' + b.dataset.k + '"]').forEach(x => x.setAttribute("aria-pressed", x === b)); ciz(0); });
      $.querySelectorAll("[data-r]").forEach(r => r.oninput = () => { const c = d.kontrol[r.dataset.r], y = yazi(c, +r.value); s[c[0]] = +r.value; el("lab-o" + r.dataset.r).textContent = y; r.setAttribute("aria-valuetext", y); ciz(0); });
      el("lab-yap").onclick = () => { if (mesgul) return; if (d.eylem) oynat(yaz); else yaz(); };
      tablo(""); el("lab-b2").setAttribute("tabindex", "-1"); el("lab-b2").focus({ preventScroll: true }); el("lab-c").scrollIntoView({ block: "start" });
    }
    function oynat(sonra) {
      if (matchMedia("(prefers-reduced-motion:reduce)").matches) { ciz(1); sonra(); return; }
      mesgul = true; const b = el("lab-yap"); b.disabled = true; el("lab-c").scrollIntoView({ block: "nearest" });
      const sure = typeof d.sure === "function" ? d.sure(s) : d.sure; let bas = 0;
      const kare = z => { if (!b.isConnected) return; bas = bas || z; const t = Math.min(1, (z - bas) / sure); ciz(t); if (t < 1) hareket = requestAnimationFrame(kare); else { mesgul = false; b.disabled = false; sonra(); } };
      cancelAnimationFrame(hareket); hareket = requestAnimationFrame(kare);
    }
    function yaz() {
      const o = d.olc(s), a = o.join("|"); let not = "";
      if (defter.some(x => x.join("|") === a)) not = "Bu ölçüm defterinde zaten var. Başka bir şey dene."; else { defter.push(o); not = d.uyari ? d.uyari(son, s) : ""; }
      son = Object.assign({}, s); tablo(not);
      if (defter.length === d.gerek && !el("lab-3").innerHTML) yorumla();
    }
    function tablo(not) {
      const kalan = d.gerek - defter.length;
      el("lab-t").innerHTML = defter.length ? "<table><thead><tr>" + d.baslik.map(b => '<th scope="col">' + kac(b) + "</th>").join("") + "</tr></thead><tbody>" + defter.map(x => "<tr>" + x.map(y => "<td>" + kac(y) + "</td>").join("") + "</tr>").join("") + "</tbody></table>" : "";
      el("lab-n").textContent = not + (not ? " " : "") + (kalan > 0 ? (defter.length ? "Yorum yapmak için " + kalan + " farklı ölçüm daha gerekli." : "Defterin boş. Yorum yapmak için " + kalan + " farklı ölçüm gerekli.") : "Kanıtın yeterli. İstersen denemeye devam et ya da aşağıda yorumla.");
    }
    function yorumla() {
      el("lab-3").innerHTML = '<section class="kagit"><h2>3. Yorumla</h2><p class="lab-soru">' + kac(d.yorum.s) + '</p><div class="secenekler">' + d.yorum.sec.map((x, i) => '<button class="secenek" data-y="' + i + '">' + kac(x[0]) + '</button>').join("") + '</div><div id="lab-g" role="status"></div></section>';
      $.querySelectorAll("[data-y]").forEach(b => b.onclick = () => {
        const x = d.yorum.sec[b.dataset.y]; b.disabled = true;
        if (x[1] === 1) { b.dataset.d = "d"; $.querySelectorAll("[data-y]").forEach(z => z.disabled = true); el("lab-g").innerHTML = ""; bitir(); }
        else { b.dataset.d = "y"; el("lab-g").innerHTML = '<div class="donut"><div><b>Kanıta yeniden bak.</b> ' + kac(x[1]) + "</div></div>"; }
      });
    }
    function bitir() {
      const dogru = d.tahmin[tahmin][1] === 1, g = D.find(x => !bitti(x.id) && x.id !== d.id);
      kayit[d.id] = { n: ((kayit[d.id] || {}).n || 0) + 1, t: dogru }; sakla();
      el("lab-4").innerHTML = '<section class="kagit"><h2 id="lab-b4">4. Sonuç</h2><div class="donut iyi"><div>' + (dogru ? "<b>Tahminin doğru çıktı.</b> Artık elinde kanıtı da var." : "<b>Tahminin tutmadı, deney sana doğrusunu gösterdi.</b> Doğrusu: " + kac(d.tahmin.find(t => t[1])[0]) + ". Bilim böyle ilerler.") + '</div></div><div class="anlatim">' + d.sonuc.map(p => "<p>" + bic(p) + "</p>").join("") + "</div>" +
        '<h3>Değişkenler</h3><dl class="lab-d">' + ["Değiştirdiğin", "Ölçtüğün", "Aynı tuttuğun"].map((b, i) => "<dt>" + b + "</dt><dd>" + kac(d.degisken[i]) + "</dd>").join("") + "</dl>" +
        (d.ev ? '<div class="ornek"><h3>Evde dene</h3><p>' + kac(d.ev) + "</p><p><b>Önce bir yetişkine haber ver ve onunla birlikte yap.</b></p></div>" : "") +
        '<p class="kaynak">Kitabında: ' + kac(kitap(d)) + ", " + sayfa(d.sayfa) + ". Ölçümler basitleştirilmiş bir modelden hesaplanır; sınıfta senin ölçümün biraz farklı çıkabilir.</p>" +
        '<div class="sira">' + (g ? '<a class="dugme" href="#/lab/' + g.id + '">Sıradaki deney</a>' : '<a class="dugme" href="#/lab">Bütün deneyler</a>') + '<a class="dugme ikinci" href="#/soru/' + d.konu + '">Bu konudan soru çöz</a></div></section>';
      git(el("lab-b4"));
    }
  }
  window.Lab = {
    goster: (kok, id) => { $ = kok; cancelAnimationFrame(hareket); const d = D.find(x => x.id === id); if (d) deney(d); else liste(); },
    konu: id => { const u = D.filter(d => d.konu === id), d = u.find(x => !bitti(x.id)) || u[0]; return d ? { ad: d.ad, yol: "#/lab/" + d.id, bitti: bitti(d.id) } : null; },
    durum: () => ({ biten: D.filter(d => bitti(d.id)).length, toplam: D.length }),
    sil: () => { kayit = {}; sakla(); }
  };
})();
