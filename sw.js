/* Çevrimdışı çalışma + tekrar hatırlatmaları */
const C = "hafiza-sarayi-v9";
const FILES = ["./", "index.html", "css/style.css", "js/data.js", "js/decks.js", "js/decks-en.js", "js/srs.js", "js/imgdb.js", "js/safe.js", "js/cards.js", "js/english.js", "js/blurt.js", "js/coach.js", "js/walkanim.js", "js/rooms.js", "js/app.js", "icon.svg", "manifest.webmanifest",
  "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C && k !== "hs-meta").map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match("index.html"))));
});

/* Bildirime dokununca siteyi aç / öne getir */
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || "./#/", self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
    for (const c of list) { if (c.url.startsWith(self.registration.scope) && "focus" in c) { c.navigate(url).catch(() => {}); return c.focus(); } }
    return self.clients.openWindow(url);
  }));
});

/* Arka planda periyodik kontrol (destekleyen tarayıcılarda, ana ekrana eklenmiş uygulamada) */
self.addEventListener("periodicsync", e => {
  if (e.tag !== "hs-due") return;
  e.waitUntil((async () => {
    const cache = await caches.open("hs-meta");
    const r = await cache.match("meta.json"); if (!r) return;
    const m = await r.json(); const now = Date.now();
    const due = (m.dues || []).filter(t => t <= now).length;
    if (self.navigator && "setAppBadge" in self.navigator) { try { due ? await self.navigator.setAppBadge(due) : await self.navigator.clearAppBadge(); } catch (err) {} }
    if (!m.notify || !due || (m.last && now - m.last < 20 * 36e5)) return;
    await self.registration.showNotification("Tekrar zamanı 🏛️", { body: due + " tekrar seni bekliyor. Hatırlamak için dokun.", icon: "icons/icon-192.png", badge: "icons/icon-192.png", tag: "hs-due", data: { url: "./#/" } });
    m.last = now; await cache.put("meta.json", new Response(JSON.stringify(m), { headers: { "Content-Type": "application/json" } }));
  })());
});
