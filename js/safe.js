/* Veri güvenliği: günde bir otomatik kopya (IndexedDB, son 7 gün) ve kalıcı depolama isteği.
   Not: kopyalar aynı tarayıcıda durur; tarayıcı verisi silinirse onlar da gider. Asıl güvence indirilen yedektir. */
window.SAFE = (() => {
  let dbp = null;
  const db = () => dbp || (dbp = new Promise((res, rej) => {
    const r = indexedDB.open("hs-snap", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("snap");
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  }));
  const tx = (mode, fn) => db().then(d => new Promise((res, rej) => {
    const t = d.transaction("snap", mode), q = fn(t.objectStore("snap"));
    t.oncomplete = () => res(q && q.result); t.onerror = t.onabort = () => rej(t.error);
  }));
  const keys = async () => (await tx("readonly", s => s.getAllKeys())).sort().reverse();
  const get = k => tx("readonly", s => s.get(k));
  async function put(k, json) {
    await tx("readwrite", s => s.put(json, k));
    for (const old of (await keys()).slice(7)) await tx("readwrite", s => s.delete(old));
  }
  /* günün ilk açılışındaki hâli sakla */
  async function daily(k, json) { if (!(await keys()).includes(k)) await put(k, json); }
  function persist() { try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (e) {} }
  return { keys, get, put, daily, persist };
})();
