/* Uygulamayı internetsiz açabilmek için dosyaları cihazda saklar. Dosya değişince SURUM'u artırın. */
const SURUM = "besinci-sinif-5";
const DOSYALAR = ["./", "css/stil.css", "css/laboratuvar.css", "js/laboratuvar-deneyler.js", "js/laboratuvar.js", "js/motor.js", "js/sekil.js", "js/cizim.js", "js/uygulama.js", "yazi/baslik.woff2", "yazi/baslik-ek.woff2", "yazi/egik.woff2", "yazi/egik-ek.woff2", "yazi/metin.woff2", "yazi/metin-ek.woff2", "yazi/kalin.woff2", "yazi/kalin-ek.woff2", "icerik/00-temel.js", "icerik/10-matematik.js", "icerik/20-fen.js", "icerik/30-sosyal.js", "icerik/40-ingilizce.js", "icerik/50-kitapla.js", "manifest.webmanifest", "ikon/ikon.svg", "ikon/ikon-180.png", "ikon/ikon-192.png", "ikon/ikon-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(SURUM).then(c => c.addAll(DOSYALAR.map(d => new Request(d, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("besinci-sinif-") && x !== SURUM).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(y => y || fetch(e.request)));
});
