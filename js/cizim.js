/* Baker Street 221B: özgün çizimler. Dış görsel kullanılmaz; hepsi satır içi SVG'dir. */
(function () {
  "use strict";
  /* Holmes'un profilden gölgesi: sola bakar, avcı şapkası ve pelerinli palto. Kutu 0 0 220 300. */
  const BAS = "M66 82C64 50 82 27 112 24C146 21 172 44 171 78L190 92C183 98 172 98 162 94C160 108 157 118 151 127C150 139 151 148 155 156L112 174C110 168 106 164 98 164C88 166 78 166 74 160C71 156 73 151 72 147C67 145 66 142 69 139C65 137 64 134 67 131C68 127 66 125 62 124C55 123 50 121 52 117C57 110 65 103 67 95C67 92 67 90 68 88C56 91 44 91 36 88C42 79 53 76 66 82Z";
  const FIYONK = "M112 25C104 12 92 11 91 18C91 25 103 28 112 25C121 12 134 10 135 17C136 25 122 28 112 25Z";
  const PALTO = "M108 160C116 148 146 142 158 150C170 158 186 166 196 184C212 212 220 270 222 380H28C32 270 46 214 68 192C80 180 98 176 108 160Z";
  const SAPKACIZ = "M66 82C98 92 140 90 171 78M112 24C104 44 102 66 104 88M88 34C82 50 80 68 82 86M138 30C144 46 146 64 143 86M118 88C122 104 132 112 144 108C150 100 152 92 150 84";
  const PALTOCIZ = "M108 166C100 196 98 214 104 236M158 152C166 180 166 210 158 240M52 216C90 250 164 254 206 206M104 236L104 380";
  const holmes = (dolu, cizgi) => '<path d="' + PALTO + '" fill="' + dolu + '"/><path d="' + BAS + '" fill="' + dolu + '"/><path d="' + FIYONK + '" fill="' + dolu + '"/><path d="' + SAPKACIZ + PALTOCIZ + '" fill="none" stroke="' + cizgi + '" stroke-width="2" stroke-linecap="round"/>';

  /* Raftaki eski kitaplar: hep aynı sırayla çizilir */
  const RENK = ["#27463c", "#5a2c35", "#26375c", "#5c4526", "#43305a", "#23525a", "#6b3026"];
  function raflar(x0, x1) {
    let o = "", t = 7; const s = () => (t = (t * 73 + 41) % 997) / 997;
    o += '<path d="M' + x0 + " -200H" + x1 + "V420H" + x0 + 'z" fill="#17100d"/>';
    for (let y = -60; y < 420; y += 82) {
      let x = x0 + 3;
      while (x < x1 - 12) { const g = 11 + Math.floor(s() * 9), h = 46 + Math.floor(s() * 20), r = RENK[Math.floor(s() * 7)]; if (s() > 0.1) o += '<path d="M' + x + " " + (y - h) + "h" + g + "v" + h + "h-" + g + 'z" fill="' + r + '"/><path d="M' + x + " " + (y - h + 7) + "h" + g + "M" + x + " " + (y - 8) + "h" + g + '" stroke="#b8954f" stroke-width="1.6" opacity=".7"/><path d="M' + (x + 1.5) + " " + (y - h) + "v" + h + '" stroke="#fff" stroke-width="2" opacity=".07"/>'; x += g + 1.5; }
      o += '<path d="M' + x0 + " " + y + "H" + x1 + "v7H" + x0 + 'z" fill="#4a3020"/><path d="M' + x0 + " " + (y + 7) + "H" + x1 + "v3H" + x0 + 'z" fill="#000" opacity=".4"/>';
    }
    return o;
  }
  function yildizlar() { let o = "", t = 5; const s = () => (t = (t * 89 + 53) % 1009) / 1009; for (let i = 0; i < 46; i++) o += '<circle cx="' + (62 + s() * 266).toFixed(0) + '" cy="' + (s() * 220).toFixed(0) + '" r="' + (0.5 + s() * 0.9).toFixed(1) + '" opacity="' + (0.4 + s() * 0.6).toFixed(1) + '"/>'; return '<g fill="#fff6d8">' + o + "</g>"; }
  const pencere = (x, y) => '<path d="M' + x + " " + y + 'h4v7h-4z"/>';

  /* Ana ekran: gece, Baker Street'teki oda, pencerede Holmes */
  function sahne() {
    return '<svg class="sahne" viewBox="0 0 390 400" preserveAspectRatio="xMidYMin meet" aria-hidden="true"><defs>' +
      '<linearGradient id="gok" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14204a"/><stop offset=".6" stop-color="#2b4275"/><stop offset="1" stop-color="#6b7a94"/></linearGradient>' +
      '<radialGradient id="hale"><stop offset="0" stop-color="#fff0c0" stop-opacity=".5"/><stop offset="1" stop-color="#fff0c0" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="alev"><stop offset="0" stop-color="#ffc766" stop-opacity=".65"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>' +
      '<clipPath id="cam"><path d="M58 420V140A137 137 0 01332 140V420z"/></clipPath></defs>' +
      raflar(-1000, 40) + raflar(350, 1390) +
      '<path d="M40 420V140A155 155 0 01350 140V420z" fill="#3a2417"/><path d="M40 140V-200H350V140A155 155 0 0040 140z" fill="#17100d"/>' +
      '<g clip-path="url(#cam)"><path d="M50-10h290v440H50z" fill="url(#gok)"/>' + yildizlar() +
      '<circle cx="236" cy="104" r="100" fill="url(#hale)"/><circle cx="236" cy="104" r="42" fill="#fbf0cd"/><path d="M222 88a9 8 0 110 .1M250 122a11 9 0 110 .1M258 88a5 5 0 110 .1" fill="#e6d6a4" opacity=".8"/>' +
      /* Londra çatıları ve saat kulesi */
      '<path d="M50 420V262h16v-14h7v14h14l14-16 14 16h10v24h12v-20h6v-9h6v9h18l16-14 16 14h14v-22h8v22h22l12-12 12 12h16v-24h7v24h40v150z" fill="#1a2747"/>' +
      '<path d="M108 420V176h30v244zM105 176v-34h36v34zM107 142l16-40 16 40zM121.5 104V88h3v16z" fill="#131d38"/><circle cx="123" cy="159" r="11.5" fill="#ffe3a0"/><path d="M123 152v7l5 3" stroke="#131d38" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<path d="M50 420V300h30v-12h8v12h30l12-12 12 12h42v-18h9v18h36l14-12 14 12h30v-14h8v14h50v120z" fill="#0e162c"/>' +
      '<g fill="#ffcf73">' + pencere(66, 312) + pencere(76, 312) + pencere(100, 320) + pencere(150, 314) + pencere(160, 314) + pencere(212, 318) + pencere(74, 332) + pencere(176, 330) + "</g>" +
      '<path d="M40 292q40-14 80 0t80 0 80 0 80 0v44H40z" fill="#c9d3e0" opacity=".13"/></g>' +
      /* pencere çıtaları */
      '<path d="M58 420V140A137 137 0 01332 140V420" fill="none" stroke="#c39a4e" stroke-width="2.5"/><path d="M195 3V420M58 140H332M58 262H332" stroke="#2a1a11" stroke-width="7"/><path d="M198 3V420M58 144H332M58 266H332" stroke="#c39a4e" stroke-width="1" opacity=".5"/>' +
      /* kadife perdeler */
      '<path d="M22 420V-200H92C98 40 84 150 52 226C44 290 48 360 54 420z" fill="#4c1a25"/><path d="M36-200C44 60 36 200 34 420M58-200C66 60 56 170 42 260M78-200C82 40 74 130 54 200" fill="none" stroke="#7d3040" stroke-width="4" opacity=".55"/><path d="M36 232q14 12 26-10" stroke="#c9a050" stroke-width="5" fill="none"/>' +
      '<path d="M368 420V-200H298C292 40 306 150 338 226C346 290 342 360 336 420z" fill="#4c1a25"/><path d="M354-200C346 60 354 200 356 420M332-200C324 60 334 170 348 260M312-200C308 40 316 130 336 200" fill="none" stroke="#7d3040" stroke-width="4" opacity=".55"/><path d="M354 232q-14 12-26-10" stroke="#c9a050" stroke-width="5" fill="none"/>' +
      /* gölgesi */
      '<g transform="translate(142 58) scale(.92)">' + holmes("#0a0f1d", "#3d4a6b") + "</g>" +
      /* gaz lambası */
      '<circle cx="34" cy="262" r="92" fill="url(#alev)"/><path d="M28 300v-20h12v20zM18 316q0-16 16-16t16 16zM14 322h40v-6H14z" fill="#b48a3f"/><path d="M26 280c-8-12-4-22-1-40h18c3 18 7 28-1 40z" fill="#ffe9b8" opacity=".85"/><path d="M34 274c-6-6-3-13 0-21 3 8 6 15 0 21z" fill="#ff9f3a"/></svg>';
  }
  /* Madalyon: aynı profil, altın çerçevede */
  const yuz = i => '<svg class="yuz" viewBox="0 0 120 150" aria-hidden="true"><ellipse cx="60" cy="75" rx="56" ry="71" fill="' + (i === "sevinc" ? "#1f5a44" : i === "dusun" ? "#5c2530" : "#1c2a4c") + '"/><clipPath id="oval"><ellipse cx="60" cy="75" rx="50" ry="65"/></clipPath><g clip-path="url(#oval)"><g transform="translate(-13 9) scale(.66)">' + holmes("#f3e6c4", i === "sevinc" ? "#1f5a44" : i === "dusun" ? "#5c2530" : "#1c2a4c") + '</g></g><ellipse cx="60" cy="75" rx="56" ry="71" fill="none" stroke="#c39a4e" stroke-width="5"/><ellipse cx="60" cy="75" rx="50" ry="65" fill="none" stroke="#e9cf8d" stroke-width="1.5"/></svg>';
  const iz = '<svg viewBox="0 0 20 28" aria-hidden="true"><path d="M10 1c5 0 7 5 6 10-1 4-2 6-2 7H6c0-1-1-3-2-7C3 6 5 1 10 1zM6 20h8c1 4-1 7-4 7s-5-3-4-7z"/></svg>';
  window.Cizim = { sahne, yuz, iz, holmes };
})();
