// Gộp nội dung bai/ thành dữ liệu của trang. Mọi chuỗi phím chạy lại trên máy giả lập (kiem.mjs) trước: một dạng sai là dừng.
import { chung, mons, loi } from "./bai/index.mjs";
import { taPhim, moiPhim } from "./bai/ban-phim.mjs";
import { runAll } from "./kiem.mjs";
import { KEYBOARD, SECOND } from "./ba2.mjs";

const soMod = (id) => id.replace(/^.*-/, "");

export function duLieu() {
  const tat = [{ id: "chung", ten: "Bắt đầu", modules: chung }, ...mons];
  const r = runAll(tat);
  if (r.loi.length) throw new Error(`chuỗi phím sai:\n${r.loi.join("\n")}`);

  const goc = new Map(), dang = {}, o = {};
  for (const m of tat) for (const d of m.modules) for (const it of d.dang) if (!it.lk) goc.set(`${d.id}/${it.k}`, { it, m, d });
  for (const m of r.mons) for (const d of m.modules) for (const x of d.dang) {
    if (x.lk) continue;
    const ma = `${d.id}/${x.k}`, g = goc.get(ma);
    dang[ma] = {
      t: x.t, ...(x.en ? { en: x.en } : {}), ...(x.ct ? { ct: x.ct } : {}), de: x.de, kq: x.kq, ...(x.nho ? { nho: x.nho } : {}), ...(x.hay ? { h: 1 } : {}),
      ...(g.it.goc === "moi" ? { moi: 1 } : {}),
      // phần tử thứ 5 = 1: số trên màn hình mỗi máy một khác nên không so (vd kiểu Chn / AOS)
      b: x.steps.map((s, i) => [s.viec, g.it.b[i][1], s.label, s.text, ...(g.it.b[i][3] !== undefined || g.it.khac ? [1] : [])]),
    };
    o[ma] = g.m.id === "chung" ? d.ten : `${g.m.ten} · module ${soMod(d.id)} · ${d.ten}`;
  }
  for (const k of [...KEYBOARD.flat(), ...Object.values(SECOND)]) if (!taPhim[k]) throw new Error(`chưa tả phím ${k}`);
  return {
    tong: goc.size - chung[0].dang.length - chung[1].dang.length,
    phim: { ta: taPhim, moi: moiPhim },
    loi,
    chung: chung.map((d) => [d.id, d.ten, d.dang.map((it) => `${d.id}/${it.k}`)]),
    mons: mons.map((m) => ({ id: m.id, ten: m.ten, mods: m.modules.map((d) => [d.id, d.ten, d.dang.map((it) => it.lk ?? `${d.id}/${it.k}`)]) })),
    dang, o,
  };
}
