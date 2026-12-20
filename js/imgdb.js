/* Kart fotoğrafları: IndexedDB'de (localStorage'a sığmaz) */
window.IMG = (() => {
  let dbp = null;
  const db = () => dbp || (dbp = new Promise((res, rej) => {
    const r = indexedDB.open("hs-img", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("img");
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  }));
  const tx = (mode, fn) => db().then(d => new Promise((res, rej) => {
    const t = d.transaction("img", mode), req = fn(t.objectStore("img"));
    t.oncomplete = () => res(req && req.result); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error);
  }));
  const urls = new Map();
  const api = {
    put: (k, blob) => { urls.delete(k); return tx("readwrite", s => s.put(blob, k)); },
    get: k => tx("readonly", s => s.get(k)),
    del: k => { if (urls.has(k)) { URL.revokeObjectURL(urls.get(k)); urls.delete(k); } return tx("readwrite", s => s.delete(k)); },
    keys: () => tx("readonly", s => s.getAllKeys()),
    clear: () => tx("readwrite", s => s.clear()),
    /* görüntülemek için nesne URL'si (önbellekli) */
    url: async k => { if (urls.has(k)) return urls.get(k); const b = await api.get(k); if (!b) return ""; const u = URL.createObjectURL(b); urls.set(k, u); return u; }
  };
  /* Fotoğrafı küçült (yön bilgisini koruyarak) ve JPEG olarak döndür */
  api.resize = async (file, max = 1000) => {
    let src;
    try { src = await createImageBitmap(file, { imageOrientation: "from-image" }); }
    catch (e) { src = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = URL.createObjectURL(file); }); }
    const w = src.width, h = src.height, k = Math.min(1, max / Math.max(w, h));
    const c = document.createElement("canvas"); c.width = Math.round(w * k); c.height = Math.round(h * k);
    const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(src, 0, 0, c.width, c.height);
    return new Promise(res => c.toBlob(b => res(b), "image/jpeg", 0.82));
  };
  api.toDataURL = blob => new Promise(res => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(blob); });
  api.fromDataURL = async d => (await fetch(d)).blob();
  return api;
})();
