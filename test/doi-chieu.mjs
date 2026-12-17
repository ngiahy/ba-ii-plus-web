// Đối chiếu TỪNG ô tính được của máy giả lập với một cách tính khác hẳn: đi từng kỳ, chiết khấu từng khoản, đếm từng ngày.
//   node test/doi-chieu.mjs
// Sách TI chỉ in vài chục ví dụ (test/may.mjs). Tệp này canh những chỗ sách không in đáp số: trả đầu kỳ, lãi suất 0, lãi suất âm,
// P/Y khác C/Y, trái phiếu đếm ngày ACT, bốn kiểu hồi quy, khấu hao năm cuối…
import { BA2, run } from "../src/ba2.mjs";

let ok = 0, bad = 0;
const T = (ten, can, ra, sai = 1e-7) => {
  if (typeof can === "number" ? Math.abs(ra - can) <= sai * Math.max(1, Math.abs(can)) : can === ra) { ok++; return; }
  bad++; if (bad <= 60) console.log(`  ĐỎ  ${ten}: cần «${can}», máy ra «${ra}»`);
};
const may = (o) => new BA2({ dec: 9, py: 1, ...o });
/** bấm chuỗi phím, trả về số đang hiện (đủ chữ số bên trong máy), hoặc «Error n» */
const bam = (m, phim) => { try { run(m, phim); return m.display().num; } catch (e) { return e.machine ? `Error ${e.machine}` : e.message; } };
/** gõ số v: nhiều nhất 10 chữ số, số âm thêm +/− */
const g = (v) => { const a = Math.abs(v), nguyen = Math.max(1, Math.floor(Math.log10(a || 1)) + 1); return `${Number(a.toFixed(10 - nguyen))}${v < 0 ? " +/-" : ""}`; };
/** trong bảng đang mở: bấm ↓ tới ô có nhãn này rồi đọc số */
const o = (m, nhan) => { for (let i = 0; i < 40; i++) { if (m.display().label === nhan + "=") return m.display().num; const r = bam(m, "↓"); if (typeof r === "string") return r; } return `không có ô ${nhan}`; };
const tong = (a) => a.reduce((s, v) => s + v, 0);

// ---- 1. TVM. Đi từng kỳ: số dư đầu là PV; trả đầu kỳ thì cộng PMT TRƯỚC khi tính lãi, trả cuối kỳ thì SAU; hết N kỳ cộng FV phải về 0
const moiKy = (IY, PY, CY) => Math.exp((CY / PY) * Math.log1p(IY / 100 / CY)) - 1;
const duCuoi = ({ N, IY, PV, PMT, dau, PY, CY }) => { const i = moiKy(IY, PY, CY); let s = PV; for (let k = 0; k < N; k++) s = dau ? (s + PMT) * (1 + i) : s * (1 + i) + PMT; return s; };
{
  const phim = { N: "N", IY: "I/Y", PV: "PV", PMT: "PMT", FV: "FV" };
  for (const dau of [false, true]) for (const [PY, CY] of [[1, 1], [12, 12], [12, 2], [2, 12]]) for (const IY of [7.25, 0, -2.5]) for (const [N, PMT] of [[1, 120], [7, 60], [24, 15.5]]) {
    const de = { N, IY, PV: -1000, PMT, dau, PY, CY }; de.FV = -duCuoi(de);
    for (const v of Object.keys(phim)) {
      const nhap = Object.keys(phim).filter((k) => k !== v).map((k) => `${g(de[k])} ${phim[k]}`).join(" ");
      T(`TVM ${dau ? "đầu" : "cuối"} kỳ, P/Y ${PY}, C/Y ${CY}, I/Y ${IY}, N ${N}: CPT ${phim[v]}`, de[v], bam(may(), `P/Y ${PY} ENTER ↓ ${CY} ENTER QUIT ${dau ? "BGN SET>BGN QUIT " : ""}${nhap} CPT ${phim[v]}`), 1e-6);
    }
  }
  T("đổi P/Y thì C/Y đổi theo", 4, bam(may(), "P/Y 4 ENTER ↓"));
  T("xP/Y nhân với P/Y đang để", 360, bam(may({ py: 12 }), "30 xP/Y"));
}

// ---- 2. AMORT. Đi từng kỳ, tiền lãi mỗi kỳ làm tròn theo số lẻ đang để (sách TI tr. 117)
const lam = (x, d) => (Math.sign(x) * Math.round(Math.abs(x) * 10 ** d + 1e-7)) / 10 ** d;
for (const [PV, IY, N, PY, CY] of [[120000, 9.125, 360, 12, 12], [60000, 13, 240, 12, 2], [-5000, 6, 10, 1, 1], [25000, 0, 48, 12, 12]]) for (const dec of [2, 4]) for (const [P1, P2] of [[1, 1], [1, 9], [4, 8], [N, N]]) {
  const i = moiKy(IY, PY, CY), pmt = lam(i ? (-PV * i) / (1 - (1 + i) ** -N) : -PV / N, dec), du = [PV];
  for (let k = 1; k <= P2; k++) du.push(lam(du[k - 1] + lam(i * du[k - 1], dec) + pmt, dec));
  const goc = du[P2] - du[P1 - 1], m = may({ dec }), ten = `AMORT vay ${PV}, lãi ${IY}, ${dec} số lẻ, kỳ ${P1}–${P2}`;
  bam(m, `P/Y ${PY} ENTER ↓ ${CY} ENTER QUIT ${N} N ${g(IY)} I/Y ${g(PV)} PV CPT PMT AMORT ${P1} ENTER ↓ ${P2} ENTER`);
  T(`${ten}: BAL`, du[P2], o(m, "BAL"), 1e-9); T(`${ten}: PRN`, goc, o(m, "PRN"), 1e-9); T(`${ten}: INT`, (P2 - P1 + 1) * pmt - goc, o(m, "INT"), 1e-9);
}
{ // CPT ở P1 hoặc P2: sang khoảng kế tiếp dài bằng khoảng cũ (sách TI tr. 35)
  for (const o1 of ["", "↓ "]) { const m = may(); bam(m, `AMORT 1 ENTER ↓ 12 ENTER AMORT ${o1}CPT`); T(`AMORT CPT ở ${o1 ? "P2" : "P1"}: P1`, 13, o(m, "P1")); T(`AMORT CPT ở ${o1 ? "P2" : "P1"}: P2`, 24, o(m, "P2")); }
  T("AMORT CPT ở P1 khi đã sát trần", "Error 4", bam(may(), "AMORT 5000 ENTER ↓ 9999 ENTER AMORT CPT"));
  T("AMORT P2 nhỏ hơn P1", "Error 2", bam(may(), "AMORT 5 ENTER ↓ 3 ENTER ↓"));
  // Trả đầu kỳ: sách TI không nói máy tách gốc / lãi thế nào. Ở đây khoản trả ngay lúc vay chưa có lãi, và trả đủ N kỳ thì hết nợ.
  const m = may({ dec: 4 }); bam(m, "BGN SET>BGN QUIT 12 N 6 I/Y 10000 PV CPT PMT AMORT 1 ENTER ↓ 1 ENTER"); T("AMORT trả đầu kỳ: lần trả đầu chưa có lãi", 0, o(m, "INT"));
  bam(m, "AMORT 1 ENTER ↓ 12 ENTER"); T("AMORT trả đầu kỳ: hết kỳ cuối thì hết nợ", true, Math.abs(o(m, "BAL")) < 0.005);
}

// ---- 3. Dòng tiền
const npv = (r, c) => c.reduceRight((s, v) => s / (1 + r) + v, 0); // cộng dồn từ kỳ cuối về
for (const [ten, c0, nhom] of [["thường", -1000, [[300, 2], [0, 3], [-50, 1], [400, 4]]], ["thua lỗ, IRR âm", -1000, [[300, 3]]], ["số lẻ", -512.25, [[99.5, 1], [120.75, 2], [400, 1]]]]) {
  const c = [c0, ...nhom.flatMap(([v, f]) => Array(f).fill(v))], nhap = `CF CLR_WORK ${g(c0)} ENTER ${nhom.map(([v, f]) => `↓ ${g(v)} ENTER ↓ ${f} ENTER`).join(" ")}`;
  for (const r of [8.5, 0, -3]) T(`NPV ${ten}, I = ${r}`, npv(r / 100, c), bam(may(), `${nhap} NPV ${g(r)} ENTER ↓ CPT`));
  const irr = bam(may(), `${nhap} IRR CPT`); T(`IRR ${ten}: NPV ở đúng lãi suất đó bằng 0`, 0, npv(irr / 100, c), 1e-6); if (ten.includes("âm")) T("IRR âm ra số âm", true, irr < 0);
}
T("IRR có nhiều nghiệm: lấy nghiệm gần 0 nhất (sách TI tr. 130)", 10, bam(may(), "CF CLR_WORK 1000 +/- ENTER ↓ 2500 ENTER ↓ ↓ 1540 +/- ENTER IRR CPT"), 1e-7); // −1000 + 2500/1,1 − 1540/1,1² = 0; nghiệm kia là 40 %

// ---- 4. Thống kê: công thức tổng thô ở phụ lục sách TI tr. 122, trên số đã đổi sang ln khi kiểu hồi quy cần
{
  const X = [1.5, 2, 3.25, 4, 6.5, 8], Y = [2.1, 2.9, 4.2, 5.8, 8.1, 12.6], n = X.length, ln = Math.log, y1 = (v) => v;
  const nhap = "DATA CLR_WORK " + X.map((x, j) => `${j ? "↓ " : ""}${x} ENTER ↓ ${Y[j]} ENTER`).join(" ");
  for (const [kieu, fx, fy] of [["LIN", y1, y1], ["Ln", ln, y1], ["EXP", y1, ln], ["PWR", ln, ln]]) {
    const x = X.map(fx), y = Y.map(fy), sx = tong(x), sy = tong(y), sxx = tong(x.map((v) => v * v)), syy = tong(y.map((v) => v * v)), sxy = tong(x.map((v, j) => v * y[j]));
    const b = (n * sxy - sy * sx) / (n * sxx - sx * sx), a = (sy - b * sx) / n, px = Math.sqrt(sxx / n - (sx / n) ** 2), py = Math.sqrt(syy / n - (sy / n) ** 2), mau = Math.sqrt(n / (n - 1));
    const m = may(); bam(m, `${nhap} STAT SET>${kieu}`);
    for (const [nhan, can] of [["n", n], ["x̄", sx / n], ["Sx", px * mau], ["σx", px], ["ȳ", sy / n], ["Sy", py * mau], ["σy", py], ["a", fy === ln ? Math.exp(a) : a], ["b", kieu === "EXP" ? Math.exp(b) : b], ["r", (b * px) / py]]) T(`${kieu} ${nhan}`, can, o(m, nhan), 1e-8);
    o(m, "X'"); bam(m, "5 ENTER ↓"); T(`${kieu} Y' ở X' = 5`, { LIN: a + b * 5, Ln: a + b * ln(5), EXP: Math.exp(a + b * 5), PWR: Math.exp(a) * 5 ** b }[kieu], bam(m, "CPT"), 1e-8);
    bam(m, "7 ENTER ↑"); const x7 = bam(m, "CPT"); T(`${kieu} X' ở Y' = 7: thay ngược lại ra 7`, 7, { LIN: a + b * x7, Ln: a + b * ln(x7), EXP: Math.exp(a + b * x7), PWR: Math.exp(a) * x7 ** b }[kieu], 1e-8);
    for (const [nhan, can] of [["Σx", sx], ["Σx²", sxx], ["Σy", sy], ["Σy²", syy], ["Σxy", sxy]]) T(`${kieu} ${nhan}`, can, o(m, nhan), 1e-8);
  }
  // một biến có tần số: trải ra thành từng số rồi tính theo định nghĩa
  const L = [[4, 3], [7.5, 1], [9, 5]], s = L.flatMap(([v, f]) => Array(f).fill(v)), tb = tong(s) / s.length, ss = tong(s.map((v) => (v - tb) ** 2)), m = may();
  bam(m, "DATA CLR_WORK " + L.map(([v, f], j) => `${j ? "↓ " : ""}${v} ENTER ↓ ${f} ENTER`).join(" ") + " STAT SET>1-V");
  for (const [nhan, can] of [["n", 9], ["x̄", tb], ["Sx", Math.sqrt(ss / 8)], ["σx", Math.sqrt(ss / 9)], ["Σx", tong(s)], ["Σx²", tong(s.map((v) => v * v))]]) T(`1-V ${nhan}`, can, o(m, nhan), 1e-9);
  T("mọi X giống nhau (sách TI tr. 125)", "Error 1", o((() => { const q = may(); bam(q, "DATA CLR_WORK 3 ENTER ↓ 1 ENTER ↓ 3 ENTER ↓ 2 ENTER STAT SET>LIN"); return q; })(), "b"));
}

// ---- 5. Trái phiếu. Số ngày đã trôi qua (A), số ngày của kỳ (E), số kỳ còn lại (n) đếm tay trên lịch; rồi chiết khấu từng khoản
const gia = ({ cpn, rv = 100, f, A, E, n }, y) => {
  const c = cpn / f, i = y / 100 / f, w = (E - A) / E, lai = (c * A) / E;
  if (n === 1) return (rv + c) / (1 + w * i) - lai; // còn một kỳ: lãi đơn (sách TI tr. 118)
  let p = 0; for (let k = 0; k < n; k++) p += (c + (k === n - 1 ? rv : 0)) / (1 + i) ** (k + w); return p - lai;
};
for (const [ten, x] of [
  ["ACT, nửa năm", { sdt: "3.2027", rdt: "9.1531", dc: "ACT", cpn: 5, f: 2, A: 5, E: 184, n: 9 }],
  ["360, nửa năm", { sdt: "3.2027", rdt: "9.1531", dc: "360", cpn: 5, f: 2, A: 5, E: 180, n: 9 }],
  ["ACT, một năm", { sdt: "3.2027", rdt: "9.1531", dc: "ACT", cpn: 5, f: 1, A: 186, E: 365, n: 5 }],
  ["360, một năm", { sdt: "3.2027", rdt: "9.1531", dc: "360", cpn: 5, f: 1, A: 185, E: 360, n: 5 }],
  ["còn dưới một kỳ", { sdt: "6.0127", rdt: "9.1527", dc: "ACT", cpn: 5, f: 2, A: 78, E: 184, n: 1 }],
  ["đáo hạn cuối tháng", { sdt: "12.1026", rdt: "8.3130", dc: "ACT", cpn: 4.25, f: 2, A: 101, E: 181, n: 8 }],
  ["bị gọi lại ở 102", { sdt: "3.2027", rdt: "9.1529", dc: "ACT", cpn: 6, rv: 102, f: 2, A: 5, E: 184, n: 5 }],
]) for (const y of [6, 2.5]) {
  const nhap = (them) => `BOND ${x.sdt} ENTER ↓ ${x.cpn} ENTER ↓ ${x.rdt} ENTER ↓ ${x.rv ?? 100} ENTER ↓ SET>${x.dc} ↓ SET>${x.f}/Y ↓ ${them}`, can = gia(x, y);
  const m = may(); T(`trái phiếu ${ten}: giá ở ${y} %`, can, bam(m, nhap(`${y} ENTER ↓ CPT`)), 1e-9); T(`trái phiếu ${ten}: lãi dồn tích`, ((x.cpn / x.f) * x.A) / x.E, o(m, "AI"), 1e-9);
  T(`trái phiếu ${ten}: YLD từ giá`, y, bam(may(), nhap(`↓ ${g(can)} ENTER ↑ CPT`)), 1e-6);
}
// hai ví dụ có đáp số trong trang trợ giúp của Excel (hàm PRICE, YIELD): 30/360, nửa năm
T("PRICE của Excel", 94.63436, bam(may(), "BOND 2.1508 ENTER ↓ 5.75 ENTER ↓ 11.1517 ENTER ↓ 100 ENTER ↓ SET>360 ↓ SET>2/Y ↓ 6.5 ENTER ↓ CPT"), 1e-7);
T("YIELD của Excel", 6.5, bam(may(), "BOND 2.1508 ENTER ↓ 5.75 ENTER ↓ 11.1516 ENTER ↓ 100 ENTER ↓ SET>360 ↓ SET>2/Y ↓ ↓ 95.04287 ENTER ↑ CPT"), 1e-6);

// ---- 6. Khấu hao
const khauHao = (M, db, { CST, SAL = 0, LIF, M01 = 1 }, nam, dec = 2) => {
  const m = may({ dec }), ra = [];
  bam(m, `DEPR SET>${M} ${db ? `${db} ENTER ` : ""}↓ ${LIF} ENTER ↓ ${M01} ENTER ↓ ${CST} ENTER ↓ ${SAL} ENTER`);
  for (let y = 1; y <= nam; y++) { bam(m, `DEPR ↓ ↓ ↓ ↓ ↓ ${y} ENTER`); ra.push({ DEP: o(m, "DEP"), RBV: o(m, "RBV"), RDV: o(m, "RDV") }); }
  return ra;
};
{ // SL, SYD: cộng từng phần 1/48 năm của đời tài sản (4 phần là một tháng)
  const tung = (x, matDo) => { const { CST, SAL = 0, LIF, M01 = 1 } = x, dau = Math.round((13 - M01) * 4), ra = []; let t = 0; for (let y = 1; t < LIF * 48; y++) { const het = Math.min(dau + (y - 1) * 48, LIF * 48); let d = 0; for (; t < het; t++) d += (matDo(Math.floor(t / 48), LIF) * (CST - SAL)) / 48; ra.push(d); } return ra; };
  for (const x of [{ CST: 50000, SAL: 5000, LIF: 5 }, { CST: 50000, SAL: 5000, LIF: 5, M01: 4 }, { CST: 9999.99, LIF: 7, M01: 5.5 }, { CST: 12000, SAL: 1000, LIF: 3, M01: 12.75 }]) for (const [M, matDo] of [["SL", (_, n) => 1 / n], ["SYD", (k, n) => (n - k) / ((n * (n + 1)) / 2)]]) {
    const can = tung(x, matDo), ra = khauHao(M, 0, x, can.length + 2); can.forEach((d, j) => T(`${M} ${JSON.stringify(x)} năm ${j + 1}`, true, Math.abs(ra[j].DEP - d) < 0.0051 * (j + 2)));
    T(`${M} ${JSON.stringify(x)}: năm cuối trừ hết, hai năm sau là 0`, "0 0 0", [ra[can.length - 1].RDV, ra[can.length].DEP, ra[can.length + 1].DEP].join(" ")); T(`${M} ${JSON.stringify(x)}: giá trị còn lại đúng bằng giá trị thu hồi`, x.SAL ?? 0, ra.at(-1).RBV); T(`${M} ${JSON.stringify(x)}: cộng lại đủ`, x.CST - (x.SAL ?? 0), tong(ra.map((r) => r.DEP)), 1e-9);
  }
}
// DB: «If computing last year, DEP = RDV» (sách TI tr. 121)
T("DB 200, đời 5 năm, 1,000: năm cuối trừ hết", "400 240 144 86.4 129.6 0", khauHao("DB", 200, { CST: 1000, LIF: 5 }, 6).map((r) => r.DEP).join(" "));
T("DB 200, có giá trị thu hồi (bảng DDB trong trợ giúp Excel)", "480 384 307.2 245.76 196.61 157.29 125.83 100.66 80.53 22.12 0", khauHao("DB", 200, { CST: 2400, SAL: 300, LIF: 10 }, 11).map((r) => r.DEP).join(" "));
T("DB năm đầu: mức cả năm vượt phần còn phải khấu hao thì lấy RDV × phần năm", "50 50 0", khauHao("DB", 200, { CST: 1000, SAL: 900, LIF: 5, M01: 7 }, 3).map((r) => r.DEP).join(" "));
// DBX: bảng MACRS của sở thuế Mỹ (Publication 946, bảng A-1: 200 DB chuyển sang đường thẳng, năm đầu tính nửa năm), làm tròn 0,01 %
for (const [LIF, db, bang] of [[3, 200, [33.33, 44.45, 14.81, 7.41]], [5, 200, [20, 32, 19.2, 11.52, 11.52, 5.76]], [7, 200, [14.29, 24.49, 17.49, 12.49, 8.93, 8.92, 8.93, 4.46]], [10, 200, [10, 18, 14.4, 11.52, 9.22, 7.37, 6.55, 6.55, 6.56, 6.55, 3.28]], [15, 150, [5, 9.5, 8.55, 7.7, 6.93, 6.23, 5.9, 5.9, 5.91, 5.9, 5.91, 5.9, 5.91, 5.9, 5.91, 2.95]]]) {
  const ra = khauHao("DBX", db, { CST: 100, LIF, M01: 7 }, LIF + 2, 4); bang.forEach((p, j) => T(`DBX ${db}, đời ${LIF} năm, năm ${j + 1}`, true, Math.abs(ra[j].DEP - p) < 0.0101)); T(`DBX đời ${LIF} năm: trừ hết, năm sau là 0`, "0 0", `${ra[LIF].RDV} ${ra[LIF + 1].DEP}`);
}
T("DEPR: thu hồi lớn hơn nguyên giá (sách TI tr. 125)", "Error 2", bam(may(), "DEPR ↓ 5 ENTER ↓ ↓ 100 ENTER ↓ 200 ENTER ↓ ↓"));
T("DEPR: CPT ở YR sang năm kế", 2, bam(may(), "DEPR ↓ ↓ ↓ ↓ ↓ CPT"));

// ---- 7. Các bảng còn lại: cho mọi ô trừ một, tính ô đó, so với bộ số đã khớp sẵn
const bang = (ten, mo, bo, trong = [], cho = {}) => { // trong: ô chỉ để nhập; cho: cách mở bảng riêng
  const k = Object.keys(bo);
  for (const v of k.filter((x) => !trong.includes(x))) { const m = may(); bam(m, `${mo} CLR_WORK`); for (const x of k) if (x !== v) { o(m, x); bam(m, `${g(bo[x])} ENTER`); } o(m, v); T(`${ten}: CPT ${v}`, bo[v], bam(m, "CPT"), cho[v] ?? 1e-7); }
};
bang("Δ% một kỳ", "Δ%", { OLD: 80, NEW: 92, "%CH": 15, "#PD": 1 }, ["#PD"]);
{ let v = 250; for (let k = 0; k < 6; k++) v *= 1.07; bang("Δ% 6 kỳ", "Δ%", { OLD: 250, NEW: v, "%CH": 7, "#PD": 6 }); let x = 250; for (let k = 0; k < 4; k++) x *= 0.95; bang("Δ% giảm 4 kỳ", "Δ%", { OLD: 250, NEW: x, "%CH": -5, "#PD": 4 }); }
for (const [nom, cy] of [[8, 4], [12, 12], [6.5, 365], [9, 1]]) { let v = 1; for (let k = 0; k < cy; k++) v *= 1 + nom / 100 / cy; bang(`ICONV ${nom} %, ${cy} lần một năm`, "ICONV", { NOM: nom, EFF: (v - 1) * 100, "C/Y": cy }, ["C/Y"]); }
bang("PROFIT", "PROFIT", { CST: 150, SEL: 200, MAR: 25 });
bang("BRKEVN có lãi", "BRKEVN", { FC: 5000, VC: 12, P: 20, PFT: 3000, Q: 1000 });

// ---- 8. Ngày: đếm bằng lịch của JavaScript; kiểu 360 đếm tay theo luật ở tr. 124
{
  const go = (d) => { const [y, m, n] = d.split("-").map(Number); return `${m}.${String(n).padStart(2, "0")}${String(y % 100).padStart(2, "0")}`; }, chu = (d) => `${d.slice(5)}-${d.slice(0, 4)}`;
  for (const [a, b] of [["2027-01-31", "2027-03-01"], ["2028-02-28", "2028-03-01"], ["1999-12-31", "2000-01-01"], ["1950-01-01", "2049-12-31"], ["2027-06-20", "2030-09-15"]]) {
    const so = Math.round((Date.parse(b) - Date.parse(a)) / 864e5), m = may(); T(`DATE ${a} → ${b}: DBD`, so, bam(m, `DATE CLR_WORK ${go(a)} ENTER ↓ ${go(b)} ENTER ↓ ↓ SET>ACT ↑ CPT`));
    const t = may(); bam(t, `DATE CLR_WORK ${go(a)} ENTER ↓ ↓ ${so} ENTER ↑ CPT`); T(`DATE ${a} + ${so} ngày: DT2`, `DT2= ${chu(b)}`, `${t.display().label} ${t.display().text}`);
    const s = may(); bam(s, `DATE CLR_WORK ↓ ${go(b)} ENTER ↓ ${so} ENTER ↑ ↑ CPT`); T(`DATE ${b} − ${so} ngày: DT1`, `DT1= ${chu(a)}`, `${s.display().label} ${s.display().text}`);
  }
  for (const [a, b, can] of [["1.3127", "3.3127", 60], ["1.1527", "3.3127", 76], ["1.3027", "3.3127", 60], ["2.2827", "3.3127", 33], ["12.3126", "1.0127", 1], ["6.2027", "9.1530", 1165]]) T(`DATE 360 ${a} → ${b}`, can, bam(may(), `DATE CLR_WORK ${a} ENTER ↓ ${b} ENTER ↓ ↓ SET>360 ↑ CPT`));
  for (const [d, can] of [["6.2027", "DT1= 06-20-2027"], ["1.0150", "DT1= 01-01-1950"], ["12.3149", "DT1= 12-31-2049"], ["2.2928", "DT1= 02-29-2028"], ["2.2927", "Error 6"], ["4.3127", "Error 6"], ["13.0127", "Error 6"], ["6.0027", "Error 6"], ["1.012027", "Error 6"]]) { const m = may(), r = bam(m, `DATE ${d} ENTER`); T(`ngày gõ ${d}`, can, typeof r === "string" ? r : `${m.display().label} ${m.display().text}`); }
  T("ngày đáo hạn không sau ngày mua (sách TI tr. 126)", "Error 6", bam(may(), "BOND 6.2027 ENTER ↓ 5 ENTER ↓ 6.2027 ENTER ↓ ↓ ↓ ↓ 5 ENTER ↓ CPT"));
}

// ---- 9. Số học, ô nhớ
for (const [phim, can] of [["8 +/- y^x 3 1/x =", -2], ["32 +/- y^x 5 1/x =", -2], ["4 +/- y^x 2 =", 16], ["2 +/- y^x 3 =", -8], ["4 +/- y^x 0.5 =", "Error 2"], ["2 y^x 10 +/- =", 1 / 1024], ["4 +/- √x", "Error 2"], ["0 1/x", "Error 1"], ["0 LN", "Error 2"], ["70 x!", "Error 2"], ["2.5 x!", "Error 2"], ["0 x!", 1],
  ["5 nCr 6 =", "Error 2"], ["10 nCr 3 =", 120], ["10 nPr 3 =", 720], ["200 + 10 % =", 220], ["200 - 10 % =", 180], ["200 × 10 % =", 20], ["200 ÷ 10 % =", 2000], ["2 e^x LN", 2], ["7 x² √x", 7], ["1 ÷ 3 = ROUND × 3 =", 0.9999]]) T(`«${phim}»`, can, bam(may({ dec: 4 }), phim), 1e-9);
for (const [p, can] of [["+", 23], ["-", 17], ["×", 60], ["÷", 20 / 3], ["y^x", 8000]]) T(`STO ${p}`, can, bam(may(), `20 STO 7 3 STO ${p} 7 RCL 7`));
T("mười ô nhớ riêng nhau", "0 11 22 33 44 55 66 77 88 99", (() => { const m = may(); for (let j = 0; j < 10; j++) bam(m, `${j * 11} STO ${j}`); return [...Array(10).keys()].map((j) => bam(m, `RCL ${j}`)).join(" "); })());
T("bảng MEM sửa được ô nhớ", 5, bam(may(), "MEM ↓ ↓ 5 ENTER QUIT RCL 2"));

// ---- 10. Sửa số đang gõ, gọi số cũ, chèn và xoá dòng
const man = (m) => { const d = m.display(); return `${d.label} ${d.text}`.trim(); };
const M = (ten, can, phim, o2) => { const m = may({ dec: 2, ...o2 }), r = bam(m, phim); T(`${ten} «${phim}»`, can, /^Error|SAI/.test(String(r)) ? r : man(m)); };
M("→ xoá chữ số cuối rồi tính tiếp", "4.00", "12 → + 3 ="); M("→ xoá tới hết còn 0", "0", "12 → →"); M("→ xoá cả dấu chấm", "1", "1.5 → →"); M("→ rồi gõ tiếp", "13", "12 → 3"); M("→ khi số âm", "-1", "12 +/- →");
M("RCL PV", "PV= 250.00", "250 PV 7 N RCL PV"); M("RCL N giữa phép tính", "14.00", "7 N 2 × RCL N ="); M("ANS sau CPT", "133.10", "3 N 10 I/Y 100 +/- PV CPT FV QUIT ANS");
M("ANS sau một ô tính sẵn của bảng", "15.00", "DATA CLR_WORK 10 ENTER ↓ 1 ENTER ↓ 20 ENTER ↓ 2 ENTER STAT ↓ ↓ QUIT ANS"); M("CE|C xoá số đang gõ, giữ phép tính", "8.00", "5 + 9 CE|C 3 ="); M("đổi dấu hai lần", "5", "5 +/- +/-");
{
  const ba = "DATA CLR_WORK 1 ENTER ↓ 10 ENTER ↓ 2 ENTER ↓ 20 ENTER ↓ 3 ENTER ↓ 30 ENTER", doc = (m, mo, nhan) => { bam(m, mo); return nhan.map((n) => o(m, n)).join(" "); };
  let m = may(); bam(m, `${ba} DATA ↓ ↓ DEL`); T("DATA xoá dòng 2: dòng 3 dồn lên", "1 10 3 30 0", doc(m, "DATA", ["X01", "Y01", "X02", "Y02", "X03"]));
  m = may(); bam(m, `${ba} DATA ↓ ↓ INS 9 ENTER ↓ 90 ENTER`); T("DATA chèn trước dòng 2", "1 10 9 90 2 20 3 30", doc(m, "DATA", ["X01", "Y01", "X02", "Y02", "X03", "Y03", "X04", "Y04"]));
  const dong = "CF CLR_WORK 1 ENTER ↓ 10 ENTER ↓ 2 ENTER ↓ 20 ENTER ↓ 3 ENTER";
  m = may(); bam(m, `${dong} CF ↓ DEL`); T("CF xoá dòng 1: dòng 2 dồn lên", "1 20 3 0", doc(m, "CF", ["CFo", "C01", "F01", "C02"]));
  m = may(); bam(m, `${dong} CF ↓ ↓ ↓ INS 15 ENTER`); T("CF chèn trước dòng 2", "1 10 2 15 1 20 3", doc(m, "CF", ["CFo", "C01", "F01", "C02", "F02", "C03", "F03"]));
}

// ---- 11. Xoá bảng và RESET: đọc lại từng ô (lời sách TI tr. 29, 60, 74, 82, 89, 101–112)
{
  const ban = "P/Y 12 ENTER ↓ 4 ENTER BGN SET>BGN QUIT 5 N 6 I/Y 7 PV 8 PMT 9 FV AMORT 3 ENTER ↓ 4 ENTER CF 1 ENTER ↓ 2 ENTER ↓ 3 ENTER NPV 9 ENTER DATA 1 ENTER ↓ 2 ENTER ↓ 3 ENTER ↓ 5 ENTER STAT SET>PWR BOND 1.0127 ENTER ↓ 5 ENTER ↓ 1.0130 ENTER ↓ 101 ENTER ↓ SET>360 ↓ SET>1/Y ↓ 4 ENTER ↓ 99 ENTER " +
    "DEPR SET>DB 150 ENTER ↓ 7 ENTER ↓ 4 ENTER ↓ 900 ENTER ↓ 90 ENTER ↓ 3 ENTER Δ% 5 ENTER ↓ 6 ENTER ↓ 7 ENTER ↓ 8 ENTER ICONV 5 ENTER ↓ 6 ENTER ↓ 4 ENTER DATE 1.0127 ENTER ↓ 2.0127 ENTER ↓ 31 ENTER ↓ SET>360 PROFIT 1 ENTER ↓ 2 ENTER ↓ 3 ENTER BRKEVN 1 ENTER ↓ 2 ENTER ↓ 3 ENTER ↓ 4 ENTER ↓ 5 ENTER MEM 7 ENTER ↓ 8 ENTER QUIT";
  const het = (m, mo, n) => { bam(m, mo); const ra = []; for (let i = 0; i < n; i++) { const d = m.display(); ra.push(`${d.label}${d.text}`); bam(m, "↓"); } return ra.join(" "); };
  const SAU = [["P/Y", 2, "P/Y=12.00 C/Y=12.00"], ["BGN", 1, "END"], ["AMORT", 2, "P1=1.00 P2=1.00"], ["CF", 2, "CFo=0.00 C01=0.00"], ["NPV", 2, "I=0.00 NPV=0.00"], ["IRR", 1, "IRR=0.00"], ["DATA", 2, "X01=0.00 Y01=0.00"],
    ["DEPR", 6, "DB= 150.00 LIF=1.00 M01=1.00 CST=0.00 SAL=0.00 YR=1.00", "SL LIF=1.00 M01=1.00 CST=0.00 SAL=0.00 YR=1.00"], ["BOND", 8, "SDT=01-01-2027 CPN=0.00 RDT=01-01-2030 RV=100.00 360 1/Y YLD=0.00 PRI=0.00", "SDT=12-31-1990 CPN=0.00 RDT=12-31-1990 RV=100.00 ACT 2/Y YLD=0.00 PRI=0.00"],
    ["Δ%", 4, "OLD=0.00 NEW=0.00 %CH=0.00 #PD=1.00"], ["ICONV", 3, "NOM=0.00 EFF=0.00 C/Y=4.00", "NOM=0.00 EFF=0.00 C/Y=12.00"], ["DATE", 4, "DT1=12-31-1990 DT2=12-31-1990 DBD=0.00 360", "DT1=12-31-1990 DT2=12-31-1990 DBD=0.00 ACT"], ["PROFIT", 3, "CST=0.00 SEL=0.00 MAR=0.00"], ["BRKEVN", 5, "FC=0.00 VC=0.00 P=0.00 PFT=0.00 Q=0.00"], ["MEM", 2, "M0=0.00 M1=0.00"]];
  const xoa = may({ dec: 2, py: 12 }), dat = may({ dec: 2, py: 12 }), khong = (s) => s.replace(/= /g, "="); bam(xoa, ban); bam(dat, ban + " RESET ENTER");
  for (const [b, n, w, rs] of SAU) { bam(xoa, b === "IRR" ? "IRR" : `${b} CLR_WORK`); T(`CLR WORK ${b}`, khong(w), het(xoa, b, n)); T(`RESET ${b}`, khong(rs ?? w), het(dat, b, n)); }
  const c = may({ dec: 2, py: 12 }); bam(c, ban + " CF CLR_WORK"); T("CLR WORK ở CF xoá luôn I, NPV, IRR (sách TI tr. 60)", "I=0.00 NPV=0.00 IRR=0.00", `${het(c, "NPV", 2)} ${het(c, "IRR", 1)}`);
  const s = may({ dec: 2 }); bam(s, "DATA CLR_WORK 1 ENTER ↓ 2 ENTER ↓ 3 ENTER ↓ 5 ENTER STAT SET>LIN"); o(s, "X'"); bam(s, "4 ENTER ↓ CPT STAT CLR_WORK"); T("CLR WORK STAT: X' và Y' về 0, số liệu còn", "0 0 2", `${o(s, "X'")} ${o(s, "Y'")} ${o(s, "n")}`);
  const t = may({ dec: 2, py: 12 }); bam(t, ban + " QUIT CLR_TVM"); T("CLR TVM: năm số về 0, P/Y, C/Y và BGN giữ nguyên", "0 0 0 0 0 12 4 BGN", `${["N", "I/Y", "PV", "PMT", "FV"].map((k) => bam(t, `RCL ${k}`)).join(" ")} ${het(t, "P/Y", 2).replace(/[^\d. ]/g, "").split(" ").map(Number).join(" ")} ${het(t, "BGN", 1)}`);
  T("RESET: năm số TVM về 0", "0 0 0 0 0", (() => { bam(dat, "QUIT"); return ["N", "I/Y", "PV", "PMT", "FV"].map((k) => bam(dat, `RCL ${k}`)).join(" "); })());
}

// ---- 12. Cách hiện số: nhiều nhất 10 chữ số; quá cỡ thì phần số, một khoảng trắng, số mũ (sách TI tr. 16)
for (const [can, phim, dec] of [["1,234,567,890.00".slice(0, 13), "1234567890 + 0 =", 4], ["12,345,678.91", "12345678.91 + 0 =", 4], ["123,456.7891", "123456.7891 + 0 =", 4], ["1.5241579 18", "1234567890 x²", 4], ["1.7112245 98", "69 x!", 2], ["-1.0000000 10", "100000 x² +/-", 2], ["0.0000", "1 ÷ 99999 ÷ 99999 =", 4], ["1.0000200 -10", "1 ÷ 99999 ÷ 99999 =", 9], ["1.0000000 10", "9999999999 + 0.9 =", 2], ["0.333333333", "1 ÷ 3 =", 9], ["2.5", "5 ÷ 2 =", 9], ["1", "1 ÷ 3 × 3 =", 9], ["2.35", "2.345 + 0 =", 2], ["-2.35", "2.345 +/- + 0 =", 2], ["1.01", "1.005 + 0 =", 2], ["0.00", "0.001 +/- + 0 =", 2]])
  T(`hiện số «${phim}», DEC = ${dec}`, can, man((() => { const m = may({ dec }); bam(m, phim); return m; })()));
T("số trong máy vẫn đủ lẻ dù màn hình làm tròn", 10, bam(may({ dec: 0 }), "10 ÷ 3 = × 3 ="), 1e-12);

console.log(`đối chiếu công thức: ${bad ? "ĐỎ" : "XANH"}, ${ok} đúng, ${bad} sai`);
process.exit(bad ? 1 : 0);
