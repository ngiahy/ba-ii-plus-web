// Chạy MỌI chuỗi phím trong bai/ trên máy giả lập và đối chiếu đáp số với công thức viết riêng.
// Mỗi dạng bài chạy 4 lượt: kiểu Chn và AOS, máy sạch và máy «bẩn» (mọi bảng, ô nhớ còn số của bài trước).
// Dùng chung cho dung.mjs (dựng trang) và test/bai.mjs.
import { BA2, parseKeys, runBlocks, roundText, PRIMARY_OF, KEYBOARD } from "./ba2.mjs";

// ---- công thức đối chiếu: viết độc lập với ba2.mjs (đóng, hoặc chia đôi khoảng)
const bisect = (f, a, b) => { let fa = f(a); for (let i = 0; i < 400; i++) { const m = (a + b) / 2, fm = f(m); if ((fa < 0) === (fm < 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
const sum = (a) => a.reduce((s, v) => s + v, 0), mean = (a) => sum(a) / a.length;
export const H = {
  npv: (r, c) => sum(c.map((v, t) => v / (1 + r) ** t)),
  irr: (c) => bisect((r) => H.npv(r, c), -0.9, 5),
  pvb: (c, f, r, n) => { let p = f / (1 + r) ** n; for (let k = 1; k <= n; k++) p += c / (1 + r) ** k; return p; },
  ytm: (p, c, f, n) => bisect((r) => H.pvb(c, f, r, n) - p, -0.5, 2),
  sd: (a) => Math.sqrt(sum(a.map((v) => (v - mean(a)) ** 2)) / (a.length - 1)),
  cov: (x, y) => sum(x.map((v, i) => (v - mean(x)) * (y[i] - mean(y)))) / (x.length - 1),
  lin: (x, y) => { const b = H.cov(x, y) / H.sd(x) ** 2; return { b, a: mean(y) - b * mean(x), r: H.cov(x, y) / (H.sd(x) * H.sd(y)) }; },
  bond360: (c, y, f, A, N) => H.pvb(c / f, 100, y / 100 / f, N) * (1 + y / 100 / f) ** (A / 180),
};
export const evalJs = (src) => Function(...Object.keys(H), `"use strict"; return (${src});`)(...Object.values(H));

/** {n}, {n|2}, {n|%2}, {n|a2}, {=biểu thức|2} → chữ */
export function fillText(str, shown) {
  return str.replace(/\{(=?)([^{}|]+)(?:\|(a?)(%?)(\d))?\}/g, (_, eq, ref, abs, pct, d) => {
    let v;
    if (eq) v = evalJs(ref); else { const s = shown[Number(ref) - 1]; if (!s) throw new Error(`chữ trỏ bước ${ref} không có`); if (d === undefined) return s.text; v = s.num; }
    if (typeof v !== "number" || !Number.isFinite(v)) throw new Error(`«{${eq}${ref}}» không ra số`);
    if (abs) v = Math.abs(v);
    if (pct) v *= 100;
    const t = roundText(v, Number(d)), neg = t.startsWith("-");
    const [i, f] = t.replace("-", "").split(".");
    return (neg ? "−" : "") + i.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (f ? "." + f : "") + (pct ? "%" : "");
  });
}

const VALID = new Set([...KEYBOARD.flat(), ...Object.keys(PRIMARY_OF)]);
export function checkKeyMarks(str) {
  for (const m of str.matchAll(/\[\[([^\]]+)\]\]/g)) if (!VALID.has(m[1])) throw new Error(`[[${m[1]}]] không phải phím`);
  if (/[{}]/.test(str)) throw new Error("còn dấu { } chưa thay: " + str);
}

/** Làm bẩn máy như sau một buổi học: bảng nào cũng còn số cũ. P/Y = 1, END, DEC 4 giữ nguyên (điều kiện đã nêu ở phần đặt máy). */
function dirty(m) {
  const t = "7 N 3.3 I/Y 123 PV 45 PMT 678 FV CF 55 ENTER ↓ 66 +/- ENTER ↓ 4 ENTER ↓ 77 ENTER ↓ 2 ENTER ↓ 88 ENTER ↓ ↓ 99 ENTER ↓ 9 ENTER ↓ 11 ENTER NPV 13 ENTER " +
    "DATA 1 ENTER ↓ 9 ENTER ↓ 2 ENTER ↓ 8 ENTER ↓ 3 ENTER ↓ 7 ENTER ↓ 4 ENTER ↓ 6 ENTER ↓ 5 ENTER ↓ 5 ENTER ↓ 6 ENTER ↓ 4 ENTER ↓ 7 ENTER ↓ 3 ENTER STAT SET>PWR BOND 1.0526 ENTER ↓ 9 ENTER ↓ 2.0640 ENTER ↓ 103 ENTER ↓ SET>ACT ↓ SET>1/Y " +
    "DATE 2.0320 ENTER ↓ 4.0521 ENTER ↓ ↓ SET>360 ICONV 9 ENTER ↓ 8 ENTER ↓ 12 ENTER Δ% 3 ENTER ↓ 4 ENTER ↓ 5 ENTER ↓ 6 ENTER BRKEVN 5 ENTER ↓ 4 ENTER ↓ 3 ENTER ↓ 2 ENTER ↓ 1 ENTER " +
    "DEPR SET>DB ↓ 7 ENTER ↓ 4 ENTER ↓ 999 ENTER ↓ 99 ENTER ↓ 3 ENTER PROFIT 1 ENTER ↓ 2 ENTER MEM 1.1 ENTER ↓ 2.2 ENTER ↓ 3.3 ENTER ↓ 4.4 ENTER ↓ 5.5 ENTER ↓ 6.6 ENTER AMORT 5 ENTER ↓ 9 ENTER";
  runBlocks(m, parseKeys(t));
}
const OPENERS = new Set(["CF", "DATA", "BOND", "ICONV", "DATE", "Δ%", "BRKEVN", "DEPR", "PROFIT", "QUIT", "FORMAT", "P/Y", "BGN", "AMORT", "MEM"]);

/** Chạy một dạng bài; trả về các bước đã có màn hình, hoặc ném lỗi có tên.
 *  Phần tử thứ 4 của một bước = chữ hiện thay màn hình (chỗ máy còn giữ số cũ, mỗi người một khác). */
export function runItem(it, where) {
  const fail = (s) => { throw new Error(`${where}: ${s}`); };
  const runs = [];
  for (const method of ["Chn", "AOS"]) for (const isDirty of [false, true]) {
    const m = new BA2({ dec: it.goc === "moi" ? 2 : 4, py: it.goc === "moi" && isDirty ? 12 : 1, method });
    if (isDirty && it.goc !== "moi") dirty(m);
    const first = parseKeys(it.b[0][1])[0];
    if (isDirty && !OPENERS.has(first.v)) runBlocks(m, parseKeys("QUIT"));
    const steps = it.b.map(([viec, phim, ck, hien], i) => {
      let blocks, keys;
      try { blocks = parseKeys(phim); keys = runBlocks(m, blocks); } catch (e) { fail(`bước ${i + 1} «${phim}» (${method}${isDirty ? ", máy bẩn" : ""}): ${e.message}`); }
      const d = m.display();
      if (ck !== undefined) {
        const [src, tol] = ck.split("~"), want = evalJs(src), eps = tol ? Number(tol) : 1e-8 * Math.max(1, Math.abs(want));
        if (!(Math.abs(d.num - want) <= eps)) fail(`bước ${i + 1} «${phim}» (${method}${isDirty ? ", máy bẩn" : ""}): máy ra ${d.num}, công thức ra ${want}`);
      }
      return { viec, blocks, keys, label: hien !== undefined ? "" : d.label, text: hien ?? d.text, num: d.num, kiem: ck !== undefined };
    });
    if (it.goc !== "moi" || !isDirty) {
      if (m.tvm.BGN) fail("để máy ở BGN sau khi xong");
      if (m.tvm.PY !== 1 || m.tvm.CY !== 1) fail("để P/Y khác 1 sau khi xong");
      if (m.dec !== 4) fail("để số lẻ khác 4 sau khi xong");
      if (m.pendingOps()) fail("còn phép tính dở sau bước cuối");
    }
    runs.push({ name: `${method}${isDirty ? " bẩn" : ""}`, steps });
  }
  const sig = (r) => r.steps.map((s) => `${s.label}${s.text}`).join(" | ");
  if (it.goc !== "moi" && !it.khac) for (const r of runs.slice(1)) if (sig(r) !== sig(runs[0])) fail(`màn hình khác nhau giữa «${runs[0].name}» và «${r.name}»:\n   ${sig(runs[0])}\n   ${sig(r)}`);
  const steps = runs[0].steps;
  if (it.goc !== "moi" && !it.khac && !steps.some((s) => s.kiem)) fail("chưa có công thức đối chiếu nào");
  const text = {};
  for (const f of ["t", "en", "ct", "de", "kq", "nho"]) { try { text[f] = fillText(it[f] ?? "", steps); checkKeyMarks(text[f]); } catch (e) { fail(`${f}: ${e.message}`); } }
  for (const s of steps) { try { s.viec = fillText(s.viec, steps); checkKeyMarks(s.viec); } catch (e) { fail(`tên bước: ${e.message}`); } }
  return { ...text, k: it.k, hay: it.hay ? 1 : 0, steps };
}

/** Chạy cả bộ; trả về { mon, loi } */
export function runAll(mons) {
  const loi = [], byKey = new Map();
  for (const mon of mons) for (const mod of mon.modules) {
    const seen = new Set();
    for (const it of mod.dang) {
      if (it.lk) continue;
      if (!it.k || seen.has(it.k)) loi.push(`${mod.id}: mã «${it.k}» thiếu hoặc trùng`);
      seen.add(it.k);
      try { byKey.set(`${mod.id}/${it.k}`, runItem(it, `${mod.id}/${it.k}`)); } catch (e) { loi.push(e.message); }
    }
  }
  const out = mons.map((mon) => ({ ...mon, modules: mon.modules.map((mod) => ({ ...mod, dang: mod.dang.map((it) => {
    if (!it.lk) return byKey.get(`${mod.id}/${it.k}`);
    const r = byKey.get(it.lk); if (!r) { loi.push(`${mod.id}: trỏ «${it.lk}» không có`); return null; }
    return { ...r, lk: it.lk, ...(it.hay !== undefined ? { hay: it.hay } : {}) };
  }).filter(Boolean) })) }));
  return { mons: out, loi };
}
