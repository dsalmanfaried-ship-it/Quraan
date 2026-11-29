// غيّر رقم الإصدار عند نشر تحديث كبير ليُمسح الكاش القديم
const V = "tilawati-v10";
const SHELL = ["./", "index.html", "styles.css", "app.js", "manifest.webmanifest",
  "icon.svg", "icon-192.png", "icon-512.png", "quran-data.js"];

self.addEventListener("install", e => {
  // كل ملف يُحفظ لوحده: لو ملف ناقص ما يفشلش تثبيت الـ service worker كله
  e.waitUntil(caches.open(V)
    .then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {}))))
    .then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET") return;
  const same = u.origin === location.origin;
  const fonts = /(^|\.)(googleapis|gstatic)\.com$/.test(u.hostname);
  if (!same && !fonts) return; // الصوت وغيره يروح مباشرة للشبكة

  if (same) {
    // ملفات التطبيق: الشبكة أولًا (عشان التحديثات تظهر فورًا)، والكاش لو مفيش إنترنت
    e.respondWith(
      fetch(r.url, { cache: "no-cache" })
        .then(x => {
          if (x.ok) { const y = x.clone(); caches.open(V).then(c => c.put(r, y)); }
          return x;
        })
        .catch(() => caches.match(r, { ignoreSearch: true })
          .then(hit => hit || (r.mode === "navigate" ? caches.match("index.html") : undefined)
            || new Response("", { status: 504 })))
    );
    return;
  }
  // الخطوط: من الكاش فورًا وتتحدّث في الخلفية
  e.respondWith(caches.open(V).then(c => c.match(r).then(hit => {
    const net = fetch(r).then(x => { if (x.ok || x.type === "opaque") c.put(r, x.clone()); return x; }).catch(() => hit);
    return hit || net;
  })));
});
