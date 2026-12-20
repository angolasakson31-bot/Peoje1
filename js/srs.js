/* Aralıklı tekrar zamanlayıcısı — FSRS-5 (Free Spaced Repetition Scheduler)
   Kaynak: open-spaced-repetition / Ye ve ark. Her kart için iki sayı tutulur:
   S = kararlılık (hatırlama olasılığının %90'a düşmesi için geçen gün), D = zorluk (1–10). */
window.FSRS = (() => {
  const W = [0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046, 1.54575, 0.1192,
             1.01925, 1.9395, 0.11, 0.29605, 2.2698, 0.2315, 2.9898, 0.51655, 0.6621];
  const DECAY = -0.5, FACTOR = 19 / 81, DAY = 864e5;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const startOfDay = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };

  /* t gün sonra hatırlama olasılığı */
  const R = (t, S) => Math.pow(1 + FACTOR * t / S, DECAY);
  /* hedef hatırlama oranına göre aralık (gün) */
  const interval = (S, r) => clamp(Math.round(S / FACTOR * (Math.pow(r, 1 / DECAY) - 1)), 1, 36500);
  const D0 = g => clamp(W[4] - Math.exp(W[5] * (g - 1)) + 1, 1, 10);
  const nextD = (D, g) => { const d1 = D - W[6] * (g - 3) * (10 - D) / 9; return clamp(W[7] * D0(4) + (1 - W[7]) * d1, 1, 10); };
  const sRecall = (D, S, r, g) => S * (Math.exp(W[8]) * (11 - D) * Math.pow(S, -W[9]) * (Math.exp(W[10] * (1 - r)) - 1) * (g === 2 ? W[15] : 1) * (g === 4 ? W[16] : 1) + 1);
  const sForget = (D, S, r) => Math.min(S, W[11] * Math.pow(D, -W[12]) * (Math.pow(S + 1, W[13]) - 1) * Math.exp(W[14] * (1 - r)));
  const sShort = (S, g) => S * Math.exp(W[17] * (g - 3 + W[18]));

  /* Yeni durumu hesapla. st: önceki durum (yeni kart için null), g: 1 Tekrar, 2 Zor, 3 İyi, 4 Kolay */
  function next(st, g, now, retention = 0.9, fuzz = true) {
    st = st ? Object.assign({}, st) : { reps: 0, lapses: 0 };
    let kind;
    if (!st.reps) { st.s = W[g - 1]; st.d = D0(g); kind = 0; }
    else {
      const elapsed = (now - st.last) / DAY;
      if (elapsed < 0.5) { st.s = sShort(st.s, g); kind = 2; }
      else { const r = R(elapsed, st.s); st.s = g === 1 ? sForget(st.d, st.s, r) : sRecall(st.d, st.s, r, g); kind = st.lf ? 2 : 1; }
      st.d = nextD(st.d, g);
    }
    st.s = clamp(st.s, 0.1, 36500);
    if (g === 1) { if (st.reps) st.lapses++; st.lf = 1; st.due = now + 10 * 60e3; st.ivl = 0; }
    else {
      let days = interval(st.s, retention);
      if (fuzz && days >= 3) { const f = Math.max(1, Math.round(days * 0.05)); days += Math.round((Math.random() * 2 - 1) * f); }
      st.lf = 0; st.ivl = days; st.due = startOfDay(now) + days * DAY;
    }
    st.reps++; st.last = now;
    return { st, kind };
  }
  /* Düğmelerde gösterilecek aralık etiketi */
  function label(st, g, now, retention) {
    if (g === 1) return "10 dk";
    const d = next(st, g, now, retention, false).st.ivl;
    if (d < 30) return d + " g";
    if (d < 365) return Math.round(d / 30 * 10) / 10 + " ay";
    return Math.round(d / 365 * 10) / 10 + " yıl";
  }
  /* Bugünkü hatırlama olasılığı (istatistik için) */
  const retrievability = (st, now) => st && st.reps ? R(Math.max(0, (now - st.last) / DAY), st.s) : 0;
  return { next, label, retrievability, startOfDay, DAY };
})();
