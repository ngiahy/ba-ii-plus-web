// Kiểm nội dung các dạng bài:
//   A. mọi chuỗi phím chạy đúng ở Chn / AOS, máy sạch / máy còn số cũ, khớp công thức viết riêng (src/kiem.mjs)
//   B. số module từng môn theo đề cương CFA Level I 2027 (Ethics không có bài tính)
//   C, D. đột biến: sửa MỘT con số hay MỘT phép tính của từng bước thì phải đỏ (đo xem công thức có thật sự canh bước đó)
//   F. số trong ĐỀ là chữ gõ tay (đáp số thì lấy từ máy giả lập): số nào cũng phải có trong phím bấm hoặc công thức
//   node test/bai.mjs [--chi-tiet]
import { chung, mons } from "../src/bai/index.mjs";
import { runAll, runItem } from "../src/kiem.mjs";

const chiTiet = process.argv.includes("--chi-tiet");
let bad = 0;
const ok = (ten, dk, them = "") => { if (!dk) bad++; console.log(`${dk ? "  ok " : "  ĐỎ "} ${ten}${them ? " · " + them : ""}`); };

// A
const tat = [{ id: "chung", modules: chung }, ...mons];
const r = runAll(tat);
const goc = tat.flatMap((m) => m.modules.flatMap((d) => d.dang.filter((x) => !x.lk).map((x) => ({ d, x }))));
const so = r.mons.reduce((s, m) => s + m.modules.reduce((t, d) => t + d.dang.length, 0), 0);
for (const l of r.loi) console.log("     ", l);
ok(`A. ${goc.length} dạng bài (tính cả chỗ dùng lại: ${so}), mỗi dạng chạy 4 lượt`, r.loi.length === 0, `${r.loi.length} lỗi`);

// B
const SO_MOD = { quant: 11, econ: 8, fsa: 12, corp: 7, equity: 12, fixed: 19, deriv: 10, alts: 7, port: 6 };
ok("B. đủ 9 môn, đủ module, đánh số liền nhau", JSON.stringify(Object.keys(SO_MOD)) === JSON.stringify(mons.map((m) => m.id)) && mons.every((m) => m.modules.length === SO_MOD[m.id] && m.modules.every((d, i) => d.id === `${m.id}-${i + 1}`)));
console.log("      module không có bài tính:", mons.flatMap((m) => m.modules.filter((d) => !d.dang.length).map((d) => d.id)).join(", "));

// C
let tong = 0, song = [];
const songY = []; // bước nhập số mà sửa đi vẫn xanh
for (const { d, x } of goc) {
  if (x.goc === "moi" || x.khac) continue;
  x.b.forEach(([, phim], i) => {
    const t = phim.split(/\s+/);
    t.forEach((tok, j) => {
      if (!/^\d*\.?\d+$/.test(tok) || /^(STO|RCL|\+|-|×|÷|y\^x)$/.test(t[j - 1] ?? "") && /STO|RCL/.test(t[j - 1] + (t[j - 2] ?? ""))) return;
      const b = x.b.map((s) => [...s]); const t2 = [...t];
      t2[j] = String(Number((Number(tok) * 1.01 + (Number(tok) === 0 ? 0.01 : 0)).toPrecision(8)));
      if (t2[j].replace(".", "").length > 10) return;
      b[i][1] = t2.join(" "); tong++;
      let do_ = false; try { runItem({ ...x, b }, "dot-bien"); } catch { do_ = true; }
      if (!do_) songY.push(`${d.id}/${x.k} bước ${i + 1} «${phim}»: ${tok} → ${t2[j]}`);
    });
  });
}
song = songY;
ok(`C. đột biến ${tong} con số đã gõ, mỗi lần một số`, song.length === 0, `${song.length} lần vẫn xanh`);
for (const s of song.slice(0, chiTiet ? 999 : 12)) console.log("      sống:", s);
// D. đột biến phép tính: đổi + thành −, × thành ÷ và ngược lại
{
  const doi = { "+": "-", "-": "+", "×": "÷", "÷": "×" }; let n = 0; const s = [];
  for (const { d, x } of goc) {
    if (x.goc === "moi" || x.khac) continue;
    x.b.forEach(([, phim], i) => { const t = phim.split(/\s+/); t.forEach((tok, j) => {
      if (!doi[tok] || ["STO", "RCL"].includes(t[j - 1])) return;
      const b = x.b.map((q) => [...q]), t2 = [...t]; t2[j] = doi[tok]; b[i][1] = t2.join(" "); n++;
      let do_ = false; try { runItem({ ...x, b }, "dot-bien"); } catch { do_ = true; }
      if (!do_) s.push(`${d.id}/${x.k} bước ${i + 1} «${phim}» đổi ${tok} thành ${doi[tok]}`);
    }); });
  }
  ok(`D. đột biến ${n} phép tính`, s.length === 0, `${s.length} lần vẫn xanh`);
  for (const q of s.slice(0, chiTiet ? 999 : 12)) console.log("      sống:", q);
}
// E. bỏ lệnh xoá bảng (CLR TVM, CLR WORK): lượt «máy bẩn» phải đỏ, trừ dạng nhập đủ mọi ô
{
  let n = 0, s = [];
  for (const { d, x } of goc) {
    if (x.goc === "moi" || x.khac) continue;
    x.b.forEach(([, phim], i) => { for (const lenh of ["CLR_TVM", "CLR_WORK"]) {
      const t = phim.split(/\s+/); const j = t.indexOf(lenh); if (j < 0) continue;
      const b = x.b.map((q) => [...q]); t.splice(j, 1); b[i][1] = t.join(" "); n++;
      let do_ = false; try { runItem({ ...x, b }, "dot-bien"); } catch { do_ = true; }
      if (!do_) s.push(`${d.id}/${x.k} bước ${i + 1}`);
    } });
  }
  console.log(`      E. bỏ lệnh xoá ở ${n} chỗ: ${n - s.length} chỗ đỏ ngay, ${s.length} chỗ không cần (nhập đủ ô): ${s.join(", ")}`);
}
// F. số đổi ra %, nửa năm, bps thì vẫn tính là có. Số không cần gõ («năm 3», ngày tháng, n trước khi trừ 1…) phải nằm trong bảng này
const NGOAI = {
  "dat-may/aos": "3 2 4 20 11", "thao-tac/bond": "15 2030 20 2027 30", "thao-tac/date": "12 3 2027 30 8 2027",
  "quant-3/mwr": "0 66 2 70", "quant-3/twr": "70", "quant-4/npv": "2", "quant-4/gop": "5", "quant-4/fx": "1 1", "quant-5/mad": "8 12 15", "quant-5/semi": "5", "quant-5/pct": "10 9", "quant-7/chi": "25", "quant-7/t-r": "29", "quant-9/var": "5", "quant-9/hvar": "13 14", "quant-9/mc": "6", "quant-10/f": "22",
  "fsa-2/waso": "1 4 1", "fsa-2/split": "1 4 1 7 1", "fsa-2/pct-comp": "2 1", "fsa-2/von-hoa": "1", "fsa-3/intan": "3", "fsa-6/lcm": "76", "fsa-9/dtl": "5",
  "corp-2/lev": "1", "corp-4/trade": "10 40 10 40", "corp-5/npv": "4", "corp-5/nhom": "8", "corp-5/tre": "3 6",
  "equity-3/adv": "60", "equity-4/split": "1", "equity-6/tre": "5", "equity-6/pn": "3", "equity-7/norm": "5", "equity-10/op": "10", "equity-12/apt": "1",
  "fixed-1/cy": "100", "fixed-6/semi": "7", "fixed-6/ytm": "6", "fixed-7/gey": "30", "fixed-7/z": "3 3.6", "fixed-8/dm": "60", "fixed-9/semi": "6 3 3.6 6 6", "fixed-10/horizon": "10", "fixed-11/money": "5", "fixed-13/krd": "2 5 1.6 10 2 10", "fixed-18/tranche": "300", "fixed-19/wac": "1", "fixed-19/recourse": "8",
  "deriv-2/margin": "1200", "deriv-4/f0": "9", "deriv-4/carry": "6", "deriv-4/fx": "6", "deriv-5/fra": "10", "deriv-5/fxv": "3", "deriv-6/bpv": "3", "deriv-7/settle": "6 6", "deriv-9/pcfp": "1", "deriv-10/rn": "60 45 52 52", "deriv-10/h": "0",
  "alts-2/fee-net": "6", "alts-2/moic": "3", "alts-2/pe-fee": "120", "alts-5/carry": "6", "port-1/cov-nguoc": "50 50", "port-1/moi": "9",
};
{
  const tachSo = (s) => [...s.replace(/\{[^}]*\}/g, "").replace(/(\d),(?=\d{3}(?!\d))/g, "$1").matchAll(/\d*\.?\d+/g)].map((m) => m[0]);
  const la = (x, de = x.de ?? "") => {
    const co = tachSo(x.b.map((b) => `${b[1].replace(/_/g, " ")} ${b[2] ?? ""}`).join(" ")).map(Number);
    return tachSo(de).filter((s) => { const v = Number(s); return ![v, v / 100, v * 100, 1 + v / 100, 1 - v / 100, v / 2, v * 2, v / 200, v / 1e4].some((z) => co.some((t) => Math.abs(t - z) <= 1e-9 * Math.max(1, Math.abs(z)))); }).join(" ");
  };
  const lech = goc.filter(({ d, x }) => la(x) !== (NGOAI[`${d.id}/${x.k}`] ?? "")).map(({ d, x }) => `${d.id}/${x.k}: ${la(x) || "bảng NGOAI ghi thừa"}`);
  ok("F. số trong đề đều có trong phím bấm hoặc công thức (số chỉ để kể thì ghi vào bảng NGOAI)", lech.length === 0, lech.slice(0, 8).join(" | "));
  // sửa lần lượt từng con số trong đề: lần nào cũng phải lộ ra
  let n = 0; const s = [];
  for (const { d, x } of goc) { const de = (x.de ?? "").replace(/\{[^}]*\}/g, ""); for (const m of de.matchAll(/\d[\d,]*(?:\.\d+)?/g)) { n++; const moi = `${de.slice(0, m.index)}${(Number(m[0].replace(/,/g, "")) + 0.37).toFixed(4)}${de.slice(m.index + m[0].length)}`; if (la(x, moi) === (NGOAI[`${d.id}/${x.k}`] ?? "")) s.push(`${d.id}/${x.k}: ${m[0]}`); } }
  ok(`F2. sửa ${n} con số trong đề, mỗi lần một số`, n > 800 && s.length === 0, `${s.length} lần không lộ: ${s.slice(0, 6).join(" | ")}`);
}
console.log(`nội dung: ${bad ? `ĐỎ, ${bad} mục` : "XANH"}`);
process.exit(bad ? 1 : 0);
