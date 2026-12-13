/* Mejor sin pastillas · service worker. Al publicar una versión nueva, cambiar VERSION. Nunca toca los datos guardados (localStorage). */
const VERSION = "msp-2026-12-13-1";
const FILES = ["./", "./index.html", "./habitos/", "./habitos/index.html", "./futuro/", "./futuro/index.html", "./registros/", "./registros/index.html", "./composicion/", "./composicion/index.html", "./valores/", "./valores/index.html", "./puente/", "./puente/index.html", "./consolas/", "./consolas/index.html", "./batallas/", "./batallas/index.html", "./entrenamiento/", "./entrenamiento/index.html", "./fuerza/", "./fuerza/index.html", "./cardio/", "./cardio/index.html", "./planilla/", "./planilla/index.html", "./presion/", "./presion/index.html", "./examenes/", "./examenes/index.html", "./comidas/", "./comidas/index.html", "./alertas/", "./alertas/index.html", "./alertas/push.js", "./dictado.js", "./manifest.webmanifest",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* Red primero (para recibir siempre la última versión); si no hay conexión, la copia guardada. */
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    /* Mismo origen: sin caché HTTP del navegador, para que una versión publicada llegue enseguida (iPhone guardaba la anterior unos minutos). */
    (new URL(e.request.url).origin === self.location.origin
      ? fetch(new Request(e.request.url, { cache: "no-cache", credentials: "same-origin" }))
      : fetch(e.request)).then(r => {
      const copy = r.clone();
      caches.open(VERSION).then(c => c.put(e.request, copy)).catch(() => {});
      return r;
    }).catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match("./")))
  );
});

/* Notificaciones push del servidor de alertas */
self.addEventListener("push", e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.title || "Mejor Sin Pastillas", {
    body: d.body || "", icon: "icons/icon-192.png", badge: "icons/icon-192.png", tag: d.tag || "msp", data: { url: d.url || "./" }
  }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || "./", self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(cs => {
    for (const c of cs) { if ("navigate" in c) return c.focus().then(w => (w || c).navigate(url)).catch(() => self.clients.openWindow(url)); }
    return self.clients.openWindow(url);
  }));
});
