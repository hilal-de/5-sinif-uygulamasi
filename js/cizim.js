/* Dedektif temasının özgün çizimleri. Dış görsel kullanılmaz; hepsi satır içi SVG'dir. */
(function () {
  "use strict";
  const svg = (kutu, sinif, ic) => '<svg class="' + sinif + '" viewBox="' + kutu + '" aria-hidden="true">' + ic + "</svg>";
  const P = d => (r, ek) => '<path d="' + d + '" fill="' + r + '"' + (ek || "") + "/>";

  /* Baş: 0-200 genişlik. ifade: "sevinc", "dusun" veya "bak" (büyüteçli) */
  function bas(ifade) {
    const goz = x => '<ellipse cx="' + x + '" cy="112" rx="5" ry="6.5" fill="#2b2320"/><circle cx="' + (x + 1.8) + '" cy="109.5" r="1.8" fill="#fff"/>';
    const gul = x => '<path d="M' + (x - 8) + " 113q8-10 16 0" + '" fill="none" stroke="#2b2320" stroke-width="4" stroke-linecap="round"/>';
    return '<path d="M58 102c-9-3-13 6-9 15 3 8 9 11 14 8zM142 102c9-3 13 6 9 15-3 8-9 11-14 8z" fill="#e0a87f"/>' +
      P("M60 84c-1 34 6 58 20 71 12 11 28 11 40 0 14-13 21-37 20-71z")("#f4cba6") +
      P("M118 84c4 34-2 58-20 79 9 1 16-2 22-8 14-13 21-37 20-71z")("#e5b088") +
      P("M58 84h15c0 10-3 20-8 26-5-5-8-15-7-26zM142 84h-15c0 10 3 20 8 26 5-5 8-15 7-26z")("#3a2a22") +
      (ifade === "sevinc" ? gul(83) + gul(117) : goz(83) + goz(117)) +
      '<path d="' + (ifade === "dusun" ? "M73 101l17-5M110 93l17 3" : "M73 98q9-7 18-1M109 97q9-6 18 1") + '" fill="none" stroke="#3a2a22" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M101 106c3 9 9 17 9 21 0 5-7 6-13 4" fill="#eab78f" stroke="#c2855c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="' + (ifade === "sevinc" ? "M84 139q16 15 32 0z" : ifade === "dusun" ? "M90 142q9 3 20-1" : "M87 140q13 9 26 0") + '" fill="' + (ifade === "sevinc" ? "#8c2b34" : "none") + '" stroke="#8a4a35" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      /* şapka */
      P("M54 82C46 40 70 14 100 14s54 26 46 68z")("#b9853f") + P("M112 15c24 6 40 30 34 67h-26c6-28 4-50-8-67z")("#94652c") +
      '<path d="M76 24c-7 16-9 36-7 56M100 14v66M124 24c7 16 9 36 7 56M57 48c26-9 60-9 86 0M54 66c28-8 64-8 92 0" fill="none" stroke="#7a4f22" stroke-width="2.5" opacity=".6"/>' +
      P("M58 80C50 52 62 30 90 18l6 9C78 40 72 58 76 80zM142 80c8-28-4-50-32-62l-6 9c18 13 24 31 20 53z")("#d29f55") +
      '<path d="M100 20c-9-13-22-12-22-5s13 9 22 5c9-13 22-12 22-5s-13 9-22 5z" fill="#8f2435"/><circle cx="100" cy="19" r="4.5" fill="#b83a4c"/>' +
      P("M46 88c10-19 98-19 108 0-2 8-18 5-54 5s-52 3-54-5z")("#a87434") + P("M46 88c2 8 18 5 54 5s52 3 54-5c-20-7-88-7-108 0z")("#7a4f22");
  }
  const mercek = '<path d="M31 63l25 30" stroke="#5a3417" stroke-width="13" stroke-linecap="round"/><path d="M31 63l25 30" stroke="#8a5528" stroke-width="5" stroke-linecap="round"/><circle cx="0" cy="26" r="42" fill="#d9f0ea" opacity=".96"/>';
  function govde() {
    return P("M8 300c0-62 22-104 66-120h52c44 16 66 58 66 120z")("#94652c") + P("M124 180c46 14 68 58 68 120h-50z")("#7a4f22") +
      P("M22 254c4-44 24-70 56-80h44c32 10 52 36 56 80-28 16-128 16-156 0z")("#b9853f") + P("M122 174c32 10 52 36 56 80-14 8-34 12-58 13z")("#94652c") +
      '<path d="M48 200c-6 18-9 40-8 64M76 178c-6 26-8 60-6 90M124 178c6 26 8 60 6 90M152 200c6 18 9 40 8 64M32 214c40 12 96 12 136 0M24 240c46 13 106 13 152 0" fill="none" stroke="#7a4f22" stroke-width="2.5" opacity=".55"/>' +
      P("M80 150h40v30H80z")("#e5b088") + P("M70 168c16 14 44 14 60 0l6 16c-20 18-52 18-72 0z")("#8f2435") + P("M96 184l22-3 10 44-22 5z")("#b83a4c") +
      P("M72 162l-12 34 30-10zM128 162l12 34-30-10z")("#d29f55");
  }
  /* Büyüteçle bakan dedektif: merceğin içinde gözü büyük görünür */
  const dedektif = '<g>' + govde() + bas("bak") + '<g transform="translate(72 88)">' + mercek +
    '<ellipse cx="2" cy="26" rx="27" ry="21" fill="#fff"/><circle cx="6" cy="27" r="15" fill="#2f7a6a"/><circle cx="6" cy="27" r="8" fill="#1a1512"/><circle cx="11" cy="21" r="4.5" fill="#fff"/><path d="M-26 12q28-24 56 0" fill="none" stroke="#3a2a22" stroke-width="7" stroke-linecap="round"/>' +
    '<circle cx="0" cy="26" r="42" fill="none" stroke="#e0b04a" stroke-width="8"/><path d="M-30 8a35 35 0 0116-15" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9"/></g>' +
    '<path d="M116 178c-4-12 6-20 18-17l16 8c8 6 6 24-4 28-14 5-27-6-30-19z" fill="#f4cba6"/><path d="M122 172l16 7M121 181l15 7" stroke="#c2855c" stroke-width="3" stroke-linecap="round"/><path d="M134 196l22-22 34 44-34 30z" fill="#b9853f"/><path d="M132 194l20-24 8 9-20 24z" fill="#8f2435"/></g>';

  function ev(x, g, y, r, pen) {
    let o = '<path d="M' + x + " 330V" + y + "l" + g / 2 + "-26 " + g / 2 + ' 26V330z" fill="' + r + '"/><path d="M' + (x + g * 0.7) + " " + (y - 6) + "v-26h11v36z" + '" fill="' + r + '"/>';
    (pen || []).forEach(p => { o += '<path d="M' + (x + p[0]) + " " + (y + p[1]) + 'h13v19h-13z" fill="' + (p[2] ? "#ffd876" : "#0c2a2c") + '"/>' + (p[2] ? '<path d="M' + (x + p[0] + 6.5) + " " + (y + p[1]) + 'v19M' + (x + p[0]) + " " + (y + p[1] + 9) + 'h13" stroke="#9a6a1c" stroke-width="1.5"/>' : ""); });
    return o;
  }
  /* Ana ekrandaki sisli Londra gecesi */
  function sahne() {
    return '<svg class="sahne" viewBox="0 0 390 330" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><defs><linearGradient id="gok" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d3338"/><stop offset=".62" stop-color="#2f7470"/><stop offset="1" stop-color="#8fb79a"/></linearGradient><linearGradient id="isik" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe08a" stop-opacity=".75"/><stop offset="1" stop-color="#ffe08a" stop-opacity="0"/></linearGradient></defs>' +
      '<path d="M-1500-200h3400v530h-3400z" fill="url(#gok)"/><g transform="translate(278 -14)"><circle cx="66" cy="66" r="50" fill="#fff3c4" opacity=".16"/><circle cx="66" cy="66" r="34" fill="#fff0bd"/><circle cx="56" cy="58" r="6" fill="#ecd896"/><circle cx="76" cy="76" r="8" fill="#ecd896"/><circle cx="78" cy="54" r="4" fill="#ecd896"/></g>' +
      /* saat kulesi */ '<g transform="translate(-4 84)"><path d="M134 330V122h40v208zM130 122V84h48v38zM132 84l22-52 22 52zM152 34v-16h4v16z" fill="#1f5a5b"/><path d="M130 118h48v6h-48zM130 82h48v5h-48z" fill="#2f7470"/><circle cx="154" cy="103" r="14" fill="#ffe9a6"/><path d="M154 94v9l6 4" fill="none" stroke="#1f4a4b" stroke-width="2.6" stroke-linecap="round"/><path d="M143 138v170M154 138v170M165 138v170" stroke="#2f7470" stroke-width="2.5"/></g>' +
      '<path d="M-1500 214H-300q60-12 120 0t120 0 120 0 120 0 120 0 120 0 120 0 120 0h1210v60h-3400z" fill="#cfe3c9" opacity=".28"/>' +
      ev(-300, 90, 214, "#164648", [[20, 24, 1], [54, 24]]) + ev(-206, 74, 230, "#123c3f", [[16, 20], [44, 20, 1]]) + ev(-128, 92, 206, "#164648", [[20, 30, 1], [58, 30, 1]]) + ev(-34, 72, 222, "#123c3f", [[46, 16, 1], [46, 50]]) + ev(38, 66, 208, "#164648", [[12, 18, 1], [40, 18], [12, 52], [40, 52, 1]]) + ev(178, 70, 216, "#123c3f", [[12, 16], [38, 16, 1]]) + ev(392, 84, 210, "#164648", [[18, 26, 1], [52, 26]]) + ev(478, 80, 228, "#123c3f", [[16, 20, 1], [48, 20, 1]]) + ev(560, 110, 206, "#164648", [[24, 30], [64, 30, 1]]) +
      /* gaz lambası */ '<path d="M4 208L-32 330H64L30 208z" fill="url(#isik)"/><path d="M14 330V204h6v126zM8 330l4-10h10l4 10z" fill="#0a2426"/><path d="M4 176h26l-5 28H9z" fill="#ffe08a"/><path d="M4 176h26l-5 28H9zM17 176v28" fill="none" stroke="#0a2426" stroke-width="3"/><path d="M0 176l17-16 17 16z" fill="#0a2426"/>' +
      '<path d="M-1500 292H-300q70-16 140 0t140 0 140 0 140 0 140 0 140 0 140 0h1220v40h-3400z" fill="#dcebd2" opacity=".22"/><g transform="translate(192 72) scale(.93)">' + dedektif + "</g></svg>";
  }
  const yuz = i => svg("40 0 120 172", "yuz", bas(i || "bak"));
  const DERS = {
    mat: '<circle cx="60" cy="56" r="42" fill="#f3e7c8"/><circle cx="60" cy="56" r="42" fill="none" stroke="#e0b04a" stroke-width="7"/><circle cx="60" cy="56" r="21" fill="#25589a"/><path d="M60 14v18M96 35L80 45M96 77L80 67M60 98V80M24 77l16-10M24 35l16 10" stroke="#a9812c" stroke-width="3"/><path d="M52 56h16M60 48v16" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M81 23l9 9M81 32l9-9M79 86h14M27 54h12M27 60h12" stroke="#7b2030" stroke-width="3.6" stroke-linecap="round"/>',
    fen: '<path d="M46 12h28v6h-4v26l26 44c5 9 0 16-9 16H33c-9 0-14-7-9-16l26-44V18h-4z" fill="#e3f3ee"/><path d="M37 66h46l13 22c5 9 0 16-9 16H33c-9 0-14-7-9-16z" fill="#8fd05a"/><path d="M62 66h21l13 22c5 9 0 16-9 16H70c14-10 10-26-8-38z" fill="#66ab38"/><circle cx="48" cy="84" r="6" fill="#e6ffd0"/><circle cx="66" cy="78" r="4" fill="#e6ffd0"/><circle cx="62" cy="94" r="5" fill="#e6ffd0"/><path d="M44 12h32" stroke="#e0b04a" stroke-width="7" stroke-linecap="round"/>',
    sos: '<path d="M10 26l32-12 34 12 34-12v74l-34 12-34-12-32 12z" fill="#f3e7c8"/><path d="M42 14l34 12v74L42 88z" fill="#dcc995"/><path d="M20 78c12-22 26-6 38-22s18-8 24-14" fill="none" stroke="#7b2030" stroke-width="4" stroke-dasharray="7 7" stroke-linecap="round"/><path d="M88 60C74 42 78 26 90 26s17 16-2 34z" fill="#d8394f"/><circle cx="90" cy="39" r="5" fill="#fff"/><path d="M15 72l10 10M25 72L15 82" stroke="#7b2030" stroke-width="5" stroke-linecap="round"/>',
    ing: '<path d="M10 34h92v62H10z" fill="#f3e7c8"/><path d="M10 34l46 36 46-36z" fill="#dcc995"/><path d="M10 96l36-34M102 96L66 62" stroke="#c3ab70" stroke-width="3"/><circle cx="56" cy="68" r="15" fill="#b83a4c"/><path d="M50 74l6-14 6 14M52 70h8" fill="none" stroke="#ffe3c9" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M80 6h30v36H80z" fill="#fff"/><path d="M85 11h20v26H85z" fill="#6d3a86"/><path d="M91 30l4-12 4 12" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'
  };
  const iz = '<svg viewBox="0 0 20 28" aria-hidden="true"><path d="M10 1c5 0 7 5 6 10-1 4-2 6-2 7H6c0-1-1-3-2-7C3 6 5 1 10 1zM6 20h8c1 4-1 7-4 7s-5-3-4-7z"/></svg>';
  window.Cizim = { bas, sahne, yuz, iz, ders: d => svg("0 0 112 112", "esya", DERS[d]) };
})();
