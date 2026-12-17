// Máy TI BA II Plus (bản thường) giả lập: nhận từng phím thật, trả về đúng chữ trên màn hình. Không phụ thuộc gì.
// Viết theo sách hướng dẫn chính thức của TI (bản 2002, 148 trang): nhãn, thứ tự biến, công thức ở phụ lục, mã lỗi.
// Kiểm bằng test/may.mjs (mọi ví dụ có đáp số in trong sách TI).
//
// Hai chế độ tính: «Chn» (bấm tới đâu tính tới đó, mặc định của máy) và «AOS» (nhân chia trước, cộng trừ sau).
// strict = true: ném lỗi khi chuỗi phím có chỗ mà máy thật dễ hiểu sai (quên «=», quên ENTER, quên QUIT…).

/** Phím → chức năng thứ hai (chữ in phía trên phím). */
export const SECOND = {
  CPT: "QUIT", ENTER: "SET", "↑": "DEL", "↓": "INS",
  N: "xP/Y", "I/Y": "P/Y", PV: "AMORT", PMT: "BGN", FV: "CLR TVM",
  "%": "K", "÷": "RAND",
  INV: "HYP", "(": "SIN", ")": "COS", "y^x": "TAN", "×": "x!",
  LN: "e^x", 7: "DATA", 8: "STAT", 9: "BOND", "-": "nPr",
  STO: "ROUND", 4: "DEPR", 5: "Δ%", 6: "BRKEVN", "+": "nCr",
  1: "DATE", 2: "ICONV", 3: "PROFIT", "=": "ANS",
  "CE|C": "CLR WORK", 0: "MEM", ".": "FORMAT", "+|-": "RESET",
};
/** Chức năng thứ hai → phím chính mang nó. */
export const PRIMARY_OF = Object.fromEntries(Object.entries(SECOND).map(([k, v]) => [v, k]));

/** Bàn phím thật, từ trên xuống (5 phím một hàng). */
export const KEYBOARD = [
  ["CPT", "ENTER", "↑", "↓", "ON|OFF"],
  ["2nd", "CF", "NPV", "IRR", "→"],
  ["N", "I/Y", "PV", "PMT", "FV"],
  ["%", "√x", "x²", "1/x", "÷"],
  ["INV", "(", ")", "y^x", "×"],
  ["LN", "7", "8", "9", "-"],
  ["STO", "4", "5", "6", "+"],
  ["RCL", "1", "2", "3", "="],
  ["CE|C", "0", ".", "+|-"],
];
const PRIMARY = new Set(KEYBOARD.flat());

const PREC = { "+": 1, "-": 1, "×": 2, "÷": 2, "y^x": 3, nCr: 4, nPr: 4 };
const TVM_KEYS = { N: "N", "I/Y": "IY", PV: "PV", PMT: "PMT", FV: "FV" };

class CalcError extends Error {}
/** Lỗi máy thật (Error n) */
const machineError = (n, why) => Object.assign(new CalcError(`Error ${n}: ${why}`), { machine: n });
/** Lỗi của người viết chuỗi phím */
const authorError = (why) => new CalcError(`CHUỖI PHÍM SAI: ${why}`);

// ---------------------------------------------------------------- ngày
const isLeap = (y) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
const DIM = (y, m) => [31, isLeap(y) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1];
const serial = (d) => Math.round(Date.UTC(d.y, d.m - 1, d.d) / 86400000);
const fromSerial = (s) => {
  const t = new Date(s * 86400000);
  return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() };
};
/** 6.1296 → 12/06/1996 (kiểu Mỹ MM.DDYY) */
function parseDate(x, eur) {
  const s = Math.round(x * 10000);
  const a = Math.floor(s / 10000), b = Math.floor((s % 10000) / 100), yy = s % 100;
  const y = yy >= 50 ? 1900 + yy : 2000 + yy;
  const m = eur ? b : a, d = eur ? a : b;
  if (m < 1 || m > 12 || d < 1 || d > DIM(y, m) || Math.abs(x * 10000 - s) > 1e-6) throw machineError(6, "ngày không hợp lệ");
  return { y, m, d };
}
const dateNum = (d) => d.m + d.d / 100 + (d.y % 100) / 10000;
const two = (n) => String(n).padStart(2, "0");
const dateText = (d) => `${two(d.m)}-${two(d.d)}-${d.y}`;
function days360(a, b) {
  let d1 = a.d, d2 = b.d;
  if (d1 === 31) d1 = 30;
  if (d2 === 31 && d1 === 30) d2 = 30;
  return (b.y - a.y) * 360 + (b.m - a.m) * 30 + (d2 - d1);
}
const dbd = (a, b, dc) => (dc === "360" ? days360(a, b) : serial(b) - serial(a));
/** Lùi k tháng từ ngày r (giữ quy tắc cuối tháng). */
function backMonths(r, k) {
  const eom = r.d === DIM(r.y, r.m);
  let t = r.y * 12 + (r.m - 1) - k;
  const y = Math.floor(t / 12), m = (t % 12) + 1;
  return { y, m, d: eom ? DIM(y, m) : Math.min(r.d, DIM(y, m)) };
}

// ---------------------------------------------------------------- tìm nghiệm gần 0 nhất
function rootNearZero(f, lo = -0.9999, hi = 1e4) {
  if (Math.abs(f(0)) < 1e-12) return 0;
  const bis = (a, b) => {
    let fa = f(a);
    for (let i = 0; i < 300; i++) {
      const m = (a + b) / 2, fm = f(m);
      if (fm === 0 || Math.abs(b - a) < 1e-16 * Math.max(1, Math.abs(m))) return m;
      if (fa < 0 === fm < 0) { a = m; fa = fm; } else b = m;
    }
    return (a + b) / 2;
  };
  let up = 0, dn = 0, fu = f(0), fd = fu, step = 0.0005;
  while (up < hi || dn > lo) {
    const nu = Math.min(hi, up + step), nd = Math.max(lo, dn - Math.min(step, (dn - lo) / 2 || step));
    if (nu > up) { const v = f(nu); if (Number.isFinite(v) && v < 0 !== fu < 0) return bis(up, nu); up = nu; fu = v; }
    if (nd < dn - 1e-12) { const v = f(nd); if (Number.isFinite(v) && v < 0 !== fd < 0) return bis(nd, dn); dn = nd; fd = v; } else dn = lo;
    if (up > 0.5) step = up * 0.02;
  }
  return null;
}

/** Làm tròn kiểu máy tính (nửa thì lên), không dính sai số nhị phân của toFixed. Trả về chuỗi. */
export function roundText(x, d) {
  const n = Math.round(Math.abs(x) * 10 ** d * (1 + 1e-13) + 1e-9);
  const s = (n / 10 ** d).toFixed(d);
  return (x < 0 && n !== 0 ? "-" : "") + s;
}

const fact = (n) => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };

export class BA2 {
  constructor({ dec = 4, method = "Chn", py = 1, strict = true } = {}) {
    this.strict = strict;
    this.defaults = { py };
    this.factory();
    this.dec = dec;
    this.method = method;
  }

  factory() {
    const D = { y: 1990, m: 12, d: 31 };
    this.dec = 2; this.ang = "DEG"; this.eurDate = false; this.eurSep = false; this.method = "Chn";
    this.mem = Array(10).fill(0);
    this.tvm = { N: 0, IY: 0, PV: 0, PMT: 0, FV: 0, PY: this.defaults.py, CY: this.defaults.py, BGN: false };
    this.am = { P1: 1, P2: 1 };
    this.cf = { C0: 0, list: [], I: 0, NPV: 0, IRR: 0 };
    this.data = []; this.statMode = "LIN"; this.X1 = 0; this.Y1 = 0;
    this.bond = { SDT: { ...D }, CPN: 0, RDT: { ...D }, RV: 100, DC: "ACT", FR: 2, YLD: 0, PRI: 0 };
    this.date = { DT1: { ...D }, DT2: { ...D }, DBD: 0, DC: "ACT" };
    this.ic = { NOM: 0, EFF: 0, CY: this.defaults.py === 12 ? 12 : 1 };
    this.pc = { OLD: 0, NEW: 0, CH: 0, PD: 1 };
    this.pm = { CST: 0, SEL: 0, MAR: 0 };
    this.be = { FC: 0, VC: 0, P: 0, PFT: 0, Q: 0 };
    this.dp = { M: "SL", DBP: 200, LIF: 1, M01: 1, CST: 0, SAL: 0, YR: 1 };
    this.ans = 0;
    this.toStd();
  }

  toStd() {
    this.ws = null; this.i = 0;
    this.frames = [[]]; this.x = 0; this.entry = null; this.fresh = false; this.src = "zero";
    this.label = ""; this.setting = null; this.second = false; this.await = null; this.dateShown = null;
  }

  // -------------------------------------------------------------- hiển thị
  fmt(x, dec = this.dec) {
    if (!Number.isFinite(x)) throw machineError(1, "tràn số");
    const a = Math.abs(x), mu = () => x.toExponential(7).replace(/e\+?/, " "); // số mũ: phần số, một khoảng trắng, số mũ (sách TI tr. 16)
    if (a >= 1e10) return mu();
    const int = a >= 1 ? Math.floor(Math.log10(a) + 1e-12) + 1 : 1;
    let s;
    if (dec >= 9) {
      s = Number(x.toPrecision(10)).toString();
      if (/e/.test(s)) return mu();
      if (a < 1 && s.replace(/[-.]/g, "").length > 10) s = String(Number(x.toFixed(9))); // kể cả số 0 đứng đầu cũng chỉ 10 chữ số
    } else {
      const d = Math.max(0, Math.min(dec, 10 - int));
      s = roundText(x, d);
    }
    if (Math.abs(Number(s)) >= 1e10) return mu(); // làm tròn xong mới thành 11 chữ số
    const [i, f] = s.replace("-", "").split(".");
    return (s.startsWith("-") ? "-" : "") + i.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (f !== undefined ? "." + f : "");
  }
  display() {
    if (this.setting) return { label: this.setting, text: "", num: null };
    if (this.entry !== null) return { label: this.label, text: this.entry.replace(/^(-?\d+)/, (m) => m.replace(/\B(?=(\d{3})+(?!\d))/g, ",")), num: this.x };
    if (this.dateShown) return { label: this.label, text: dateText(this.dateShown), num: this.x };
    return { label: this.label, text: this.fmt(this.x), num: this.x };
  }

  // -------------------------------------------------------------- số học
  get frame() { return this.frames[this.frames.length - 1]; }
  pendingOps() { return this.frames.length > 1 || this.frame.length > 0; }
  apply(a, op, b) {
    switch (op) {
      case "+": return a + b;
      case "-": return a - b;
      case "×": return a * b;
      case "÷": if (b === 0) throw machineError(1, "chia cho 0"); return a / b;
      case "y^x":
        if (a < 0 && !Number.isInteger(b)) {
          const inv = 1 / b, r = Math.round(inv);
          if (Math.abs(inv - r) < 1e-9 && r % 2 !== 0) return -Math.pow(-a, b);
          throw machineError(2, "luỹ thừa lẻ của số âm");
        }
        return Math.pow(a, b);
      case "nCr": case "nPr":
        if (!Number.isInteger(a) || !Number.isInteger(b) || b < 0 || a < b || a > 69) throw machineError(2, `${op} cần hai số nguyên`);
        return Math.round(op === "nCr" ? fact(a) / (fact(b) * fact(a - b)) : fact(a) / fact(a - b));
      default: throw authorError("phép " + op);
    }
  }
  needOperand(k) { if (!this.fresh && this.strict) throw authorError(`bấm ${k} khi chưa có số`); }
  put(v, src = "result") {
    if (!Number.isFinite(v)) throw machineError(1, "tràn số");
    this.x = v; this.entry = null; this.fresh = true; this.src = src; this.dateShown = null;
    if (!this.ws || src !== "stored") this.label = ""; // tính toán trên số của một ô: máy chỉ còn hiện con số
  }
  op(o) {
    this.needOperand(o);
    const f = this.frame;
    if (!this.strict && this.src === "op" && f.length) { this.x = f.pop().v; this.fresh = true; }
    if (this.method === "Chn") { while (f.length) { const t = f.pop(); this.x = this.apply(t.v, t.op, this.x); } }
    else while (f.length && PREC[f[f.length - 1].op] >= PREC[o]) {
      if (o === "y^x" && f[f.length - 1].op === "y^x" && this.strict) throw authorError("hai luỹ thừa liền nhau");
      const t = f.pop(); this.x = this.apply(t.v, t.op, this.x);
    }
    f.push({ v: this.x, op: o });
    this.entry = null; this.fresh = false; this.src = "op"; this.dateShown = null; this.label = "";
  }
  reduceFrame() { const f = this.frame; while (f.length) { const t = f.pop(); this.x = this.apply(t.v, t.op, this.x); } }
  equals() {
    this.needOperand("=");
    if (this.strict && this.frames.length > 1) throw authorError("còn ngoặc chưa đóng khi bấm =");
    while (this.frames.length > 1) { this.reduceFrame(); this.frames.pop(); }
    this.reduceFrame();
    this.put(this.x, "result"); this.ans = this.x;
  }
  digit(k) {
    if (this.entry === null) {
      if (this.strict && this.fresh && (this.pendingOps() || this.src === "paren")) throw authorError(`gõ số «${k}» khi thiếu phép tính`);
      this.entry = k === "." ? "0." : k;
    } else if (k === ".") { if (this.entry.includes(".")) throw authorError("hai dấu chấm"); this.entry += "."; }
    else this.entry = this.entry === "0" ? k : this.entry === "-0" ? "-" + k : this.entry + k;
    if (this.entry.replace(/[-.]/g, "").length > 10) throw authorError("gõ quá 10 chữ số");
    this.x = Number(this.entry); this.fresh = true; this.src = "entry"; this.dateShown = null; this.setting = this.ws ? this.setting : null;
    if (!this.ws) this.label = "";
  }

  // -------------------------------------------------------------- TVM
  perI() { const t = this.tvm; return Math.pow(1 + t.IY / 100 / t.CY, t.CY / t.PY) - 1; }
  tvmCompute(v) {
    const t = this.tvm, k = t.BGN ? 1 : 0;
    const pvOf = (i) => (Math.abs(i) < 1e-14
      ? -(t.FV + t.PMT * t.N)
      : ((t.PMT * (1 + i * k)) / i - t.FV) * Math.pow(1 + i, -t.N) - (t.PMT * (1 + i * k)) / i);
    if (v === "IY") {
      const s = [t.PV, t.PMT * t.N, t.FV].filter((z) => z !== 0);
      if (!s.length || s.every((z) => z > 0) || s.every((z) => z < 0)) throw machineError(5, "PV, PMT, FV cùng dấu nên không có lãi suất nào thoả");
      const r = rootNearZero((i) => pvOf(i) - t.PV);
      if (r === null) throw machineError(5, "không tìm được I/Y");
      const iy = 100 * t.CY * (Math.pow(1 + r, t.PY / t.CY) - 1);
      t.IY = Math.abs(iy) < 1e-11 ? 0 : iy; return t.IY;
    }
    const i = this.perI(), G = 1 + i * k;
    if (v === "PV") t.PV = pvOf(i);
    else if (v === "FV") t.FV = Math.abs(i) < 1e-14 ? -(t.PV + t.PMT * t.N) : (t.PMT * G) / i - Math.pow(1 + i, t.N) * (t.PV + (t.PMT * G) / i);
    else if (v === "PMT") {
      if (!t.N) throw machineError(5, "N = 0");
      t.PMT = Math.abs(i) < 1e-14 ? -(t.PV + t.FV) / t.N : (-i / G) * (t.PV + (t.PV + t.FV) / (Math.pow(1 + i, t.N) - 1));
    } else if (v === "N") {
      if (Math.abs(i) < 1e-14) t.N = -(t.PV + t.FV) / t.PMT;
      else {
        const q = (t.PMT * G - t.FV * i) / (t.PMT * G + t.PV * i);
        if (!(q > 0)) throw machineError(5, "không có N thoả (xem lại dấu của PV, FV)");
        t.N = Math.log(q) / Math.log(1 + i);
      }
    }
    if (t[v] === 0) t[v] = 0;
    return t[v];
  }
  amort() {
    const t = this.tvm, i = this.perI(), { P1, P2 } = this.am;
    if (P2 < P1) throw machineError(2, "P2 nhỏ hơn P1");
    const r = (z) => Number((Math.sign(z) * (Math.round(Math.abs(z) * 10 ** this.dec + 1e-7) / 10 ** this.dec)).toFixed(this.dec));
    const pmt = r(t.PMT); let bal = r(t.PV), b0 = bal;
    for (let m = 1; m <= P2; m++) {
      if (m === P1) b0 = bal;
      const I = t.BGN && m === 1 ? 0 : r(-i * bal);
      bal = r(bal - I + pmt);
    }
    const prn = bal - b0;
    return { BAL: bal, PRN: r(prn), INT: r((P2 - P1 + 1) * pmt - prn) };
  }
  /** CPT ở P1 hay P2: sang khoảng kỳ kế tiếp dài bằng khoảng cũ, 1–12 thành 13–24 (sách TI tr. 35) */
  kyKe() {
    const { P1, P2 } = this.am, n = P2 - P1 + 1;
    if (n < 1) throw machineError(2, "P2 nhỏ hơn P1");
    if (P2 + n > 9999) throw machineError(4, "P2");
    return Object.assign(this.am, { P1: P2 + 1, P2: P2 + n });
  }

  // -------------------------------------------------------------- dòng tiền
  flows() { const a = [this.cf.C0]; for (const g of this.cf.list) for (let j = 0; j < g.F; j++) a.push(g.C); return a; }
  npv(i) { return this.flows().reduce((s, c, t) => s + c / Math.pow(1 + i, t), 0); }
  irr() {
    const a = this.flows().filter((c) => c !== 0);
    if (!a.some((c) => c > 0) || !a.some((c) => c < 0)) throw machineError(5, "dòng tiền không đổi dấu nên không có IRR");
    const r = rootNearZero((i) => this.npv(i));
    if (r === null) throw machineError(7, "không tìm được IRR");
    return r * 100;
  }

  // -------------------------------------------------------------- thống kê
  stats() {
    const m = this.statMode, d = this.data;
    if (!d.length) throw machineError(4, "chưa nhập dữ liệu");
    if (m === "1-V") {
      const n = d.reduce((s, p) => s + p.Y, 0), sx = d.reduce((s, p) => s + p.X * p.Y, 0), sxx = d.reduce((s, p) => s + p.X * p.X * p.Y, 0);
      const dev = d.reduce((s, p) => s + p.Y * (p.X - sx / n) ** 2, 0);
      return { n, mx: sx / n, sX: n > 1 ? Math.sqrt(dev / (n - 1)) : NaN, pX: Math.sqrt(dev / n), sumX: sx, sumXX: sxx };
    }
    const n = d.length, tx = (x) => (m === "Ln" || m === "PWR" ? Math.log(x) : x), ty = (y) => (m === "EXP" || m === "PWR" ? Math.log(y) : y);
    const X = d.map((p) => tx(p.X)), Y = d.map((p) => ty(p.Y)), S = (a) => a.reduce((s, v) => s + v, 0);
    const mx = S(X) / n, my = S(Y) / n, sxx = S(X.map((v) => (v - mx) ** 2)), syy = S(Y.map((v) => (v - my) ** 2)), sxy = S(X.map((v, j) => (v - mx) * (Y[j] - my)));
    const b = sxy / sxx, a = my - b * mx;
    const o = { n, mx, sX: Math.sqrt(sxx / (n - 1)), pX: Math.sqrt(sxx / n), my, sY: Math.sqrt(syy / (n - 1)), pY: Math.sqrt(syy / n), a, b, r: sxy / Math.sqrt(sxx * syy), sumX: S(X), sumXX: S(X.map((v) => v * v)), sumY: S(Y), sumYY: S(Y.map((v) => v * v)), sumXY: S(X.map((v, j) => v * Y[j])) };
    if (m === "EXP") { o.a = Math.exp(a); o.b = Math.exp(b); }
    if (m === "PWR") o.a = Math.exp(a);
    o.fy = (x) => { const y = a + b * tx(x); return m === "EXP" || m === "PWR" ? Math.exp(y) : y; };
    o.fx = (y) => { const x = (ty(y) - a) / b; return m === "Ln" || m === "PWR" ? Math.exp(x) : x; };
    return o;
  }

  // -------------------------------------------------------------- trái phiếu
  bondCtx() {
    const b = this.bond;
    if (serial(b.RDT) <= serial(b.SDT)) throw machineError(6, "ngày đáo hạn không sau ngày thanh toán");
    const step = 12 / b.FR; let k = 0, next = b.RDT, prev = backMonths(b.RDT, step), n = 1;
    while (serial(prev) > serial(b.SDT)) { k += step; next = prev; prev = backMonths(b.RDT, k + step); n++; }
    const E = b.DC === "360" ? 360 / b.FR : serial(next) - serial(prev), A = dbd(prev, b.SDT, b.DC);
    return { N: n, E, A, DSC: b.DC === "360" ? E - A : serial(next) - serial(b.SDT) };
  }
  bondAI() { const { A, E } = this.bondCtx(); return ((this.bond.CPN / this.bond.FR) * A) / E; }
  bondPrice(y) {
    const b = this.bond, { N, E, DSC } = this.bondCtx(), c = b.CPN / b.FR, w = DSC / E, i = y / 100 / b.FR;
    if (N === 1) return (b.RV + c) / (1 + w * i) - this.bondAI();
    let p = b.RV / Math.pow(1 + i, N - 1 + w);
    for (let k = 1; k <= N; k++) p += c / Math.pow(1 + i, k - 1 + w);
    return p - this.bondAI();
  }

  // -------------------------------------------------------------- khấu hao
  depr() {
    const p = this.dp, r = (z) => Math.round(z * 10 ** this.dec + 1e-9) / 10 ** this.dec;
    if (p.SAL > p.CST) throw machineError(2, "giá trị thu hồi lớn hơn nguyên giá");
    const first = (13 - p.M01) / 12, cuoi = 1 + Math.max(0, Math.ceil(p.LIF - first - 1e-9)); // năm cuối: bắt đầu giữa năm thì kéo sang thêm một năm
    const CST = r(p.CST), base = r(CST - r(p.SAL)), tong = (p.LIF * (p.LIF + 1)) / 2; let rbv = CST, rdv = base, dep = 0;
    for (let y = 1; y <= p.YR; y++) {
      const f = y === 1 ? first : 1, db = Math.min((rbv * p.DBP) / (p.LIF * 100), rdv);
      if (y >= cuoi) dep = rdv; // «Last year or more: DEP = RDV» (sách TI tr. 120–121): năm cuối trừ hết phần còn lại, sau đó là 0
      else if (p.M === "SL") dep = (base / p.LIF) * f;
      else if (p.M === "SYD") dep = ((y === 1 ? p.LIF * first : p.LIF + 2 - y - first) * base) / tong;
      else dep = (p.M === "DBX" ? Math.max(db, rdv / (p.LIF - (y === 1 ? 0 : first + y - 2))) : db) * f;
      dep = r(Math.min(dep, rdv)); rbv = r(rbv - dep); rdv = r(rdv - dep);
    }
    return { DEP: dep, RBV: rbv, RDV: rdv };
  }

  // -------------------------------------------------------------- các bảng (worksheet)
  vars() {
    const T = this.tvm, e = (L, o, k, x = {}) => ({ L, kind: "e", get: () => o[k], set: (v) => { o[k] = v; }, ...x });
    const b = (L, o, k, comp, x = {}) => ({ L, kind: "b", get: () => o[k], set: (v) => { o[k] = v; }, comp: () => (o[k] = comp()), ...x });
    const trong = (L, o, k, ok) => ({ set: (v) => { if (!ok(v)) throw machineError(4, L); o[k] = v; } }); // ngoài khoảng cho phép (sách TI tr. 126)
    const r = (L, o, k, ok, x = {}) => e(L, o, k, { ...trong(L, o, k, ok), ...x }), duong = (v) => v > 0, khongAm = (v) => v >= 0;
    const a = (L, get) => ({ L, kind: "a", get });
    switch (this.ws) {
      case "P/Y": return [e("P/Y=", T, "PY", { set: (v) => { if (v <= 0) throw machineError(4, "P/Y"); T.PY = v; T.CY = v; } }), r("C/Y=", T, "CY", duong)];
      case "BGN": return [{ kind: "s", show: () => (T.BGN ? "BGN" : "END"), next: () => { T.BGN = !T.BGN; } }];
      case "AMORT": return [...["P1", "P2"].map((k) => r(`${k}=`, this.am, k, (v) => v >= 1 && v <= 9999, { comp: () => this.kyKe()[k] })), a("BAL=", () => this.amort().BAL), a("PRN=", () => this.amort().PRN), a("INT=", () => this.amort().INT)];
      case "CF": {
        const out = [e("CFo=", this.cf, "C0")], L = this.cf.list;
        for (let j = 0; j <= Math.min(L.length, 23); j++) {
          const nn = two(j + 1);
          out.push({ L: `C${nn}=`, kind: "e", get: () => (L[j] ? L[j].C : 0), set: (v) => { if (L[j]) L[j].C = v; else L[j] = { C: v, F: 1 }; } });
          out.push({ L: `F${nn}=`, kind: "e", get: () => (L[j] ? L[j].F : 0), set: (v) => { if (!L[j]) throw authorError("nhập F khi chưa có C"); if (!(v >= 0.5 && v <= 9999)) throw machineError(4, "F"); L[j].F = v; } });
        }
        return out;
      }
      case "NPV": return [e("I=", this.cf, "I"), { L: "NPV=", kind: "c", get: () => this.cf.NPV, comp: () => (this.cf.NPV = this.npv(this.cf.I / 100)) }];
      case "IRR": return [{ L: "IRR=", kind: "c", get: () => this.cf.IRR, comp: () => (this.cf.IRR = this.irr()) }];
      case "DATA": {
        const out = [], d = this.data;
        for (let j = 0; j <= Math.min(d.length, 49); j++) {
          const nn = two(j + 1);
          out.push({ L: `X${nn}=`, kind: "e", get: () => (d[j] ? d[j].X : 0), set: (v) => { if (d[j]) d[j].X = v; else d[j] = { X: v, Y: 1 }; } });
          out.push({ L: `Y${nn}=`, kind: "e", get: () => (d[j] ? d[j].Y : 0), set: (v) => { if (!d[j]) throw authorError("nhập Y khi chưa có X"); d[j].Y = v; } });
        }
        return out;
      }
      case "STAT": {
        const modes = ["LIN", "Ln", "EXP", "PWR", "1-V"], S = (k) => () => { const v = this.stats()[k]; if (Number.isNaN(v)) throw machineError(1, "n = 1"); return v; };
        const head = [{ kind: "s", show: () => this.statMode, next: () => { this.statMode = modes[(modes.indexOf(this.statMode) + 1) % 5]; } }, a("n=", S("n")), a("x̄=", S("mx")), a("Sx=", S("sX")), a("σx=", S("pX"))];
        if (this.statMode === "1-V") return [...head, a("Σx=", S("sumX")), a("Σx²=", S("sumXX"))];
        return [...head, a("ȳ=", S("my")), a("Sy=", S("sY")), a("σy=", S("pY")), a("a=", S("a")), a("b=", S("b")), a("r=", S("r")),
          { L: "X'=", kind: "b", get: () => this.X1, set: (v) => { this.X1 = v; }, comp: () => (this.X1 = this.stats().fx(this.Y1)) },
          { L: "Y'=", kind: "b", get: () => this.Y1, set: (v) => { this.Y1 = v; }, comp: () => (this.Y1 = this.stats().fy(this.X1)) },
          a("Σx=", S("sumX")), a("Σx²=", S("sumXX")), a("Σy=", S("sumY")), a("Σy²=", S("sumYY")), a("Σxy=", S("sumXY"))];
      }
      case "BOND": {
        const B = this.bond, dt = (L, k) => ({ L, kind: "e", date: () => B[k], get: () => dateNum(B[k]), set: (v) => { B[k] = parseDate(v, this.eurDate); } });
        return [dt("SDT=", "SDT"), r("CPN=", B, "CPN", khongAm), dt("RDT=", "RDT"), r("RV=", B, "RV", khongAm),
          { kind: "s", show: () => B.DC, next: () => { B.DC = B.DC === "ACT" ? "360" : "ACT"; } }, { kind: "s", show: () => `${B.FR}/Y`, next: () => { B.FR = 3 - B.FR; } },
          b("YLD=", B, "YLD", () => rootNearZero((y) => this.bondPrice(y * 100) - B.PRI, -0.99) * 100), b("PRI=", B, "PRI", () => this.bondPrice(B.YLD), trong("PRI=", B, "PRI", duong)), a("AI=", () => this.bondAI())];
      }
      case "DEPR": {
        const p = this.dp, ms = ["SL", "SYD", "DB", "DBX"], isDb = p.M === "DB" || p.M === "DBX";
        return [{ kind: "s", show: () => p.M, next: () => { p.M = ms[(ms.indexOf(p.M) + 1) % 4]; }, ...(isDb ? { L: p.M + "=", get: () => p.DBP, ...trong(p.M + "=", p, "DBP", duong) } : {}) },
          r("LIF=", p, "LIF", duong), r("M01=", p, "M01", (v) => v >= 1 && v < 13), r("CST=", p, "CST", khongAm), r("SAL=", p, "SAL", khongAm), r("YR=", p, "YR", (v) => v > 0 && v <= 9999, { comp: () => (p.YR += 1) }),
          a("DEP=", () => this.depr().DEP), a("RBV=", () => this.depr().RBV), a("RDV=", () => this.depr().RDV)];
      }
      case "Δ%": {
        const p = this.pc, g = () => Math.pow(1 + p.CH / 100, p.PD);
        return [b("OLD=", p, "OLD", () => p.NEW / g()), b("NEW=", p, "NEW", () => p.OLD * g()), b("%CH=", p, "CH", () => (Math.pow(p.NEW / p.OLD, 1 / p.PD) - 1) * 100), b("#PD=", p, "PD", () => Math.log(p.NEW / p.OLD) / Math.log(1 + p.CH / 100))];
      }
      case "ICONV": {
        const p = this.ic;
        return [b("NOM=", p, "NOM", () => 100 * p.CY * (Math.pow(1 + p.EFF / 100, 1 / p.CY) - 1)), b("EFF=", p, "EFF", () => 100 * (Math.pow(1 + p.NOM / 100 / p.CY, p.CY) - 1)), r("C/Y=", p, "CY", duong)];
      }
      case "DATE": {
        const p = this.date, dt = (L, k, comp) => ({ L, kind: "b", date: () => p[k], get: () => dateNum(p[k]), set: (v) => { p[k] = parseDate(v, this.eurDate); }, comp: () => { if (p.DC === "360") throw authorError("360 không tính ngược ra ngày"); const d = fromSerial(comp()); if (!(d.y >= 1950 && d.y <= 2049)) throw machineError(4, "ngày ngoài 1950–2049"); p[k] = d; return dateNum(d); } });
        return [dt("DT1=", "DT1", () => serial(p.DT2) - p.DBD), dt("DT2=", "DT2", () => serial(p.DT1) + p.DBD), b("DBD=", p, "DBD", () => dbd(p.DT1, p.DT2, p.DC)), { kind: "s", show: () => p.DC, next: () => { p.DC = p.DC === "ACT" ? "360" : "ACT"; } }];
      }
      case "PROFIT": { const p = this.pm; return [b("CST=", p, "CST", () => p.SEL * (1 - p.MAR / 100)), b("SEL=", p, "SEL", () => p.CST / (1 - p.MAR / 100)), b("MAR=", p, "MAR", () => ((p.SEL - p.CST) / p.SEL) * 100)]; }
      case "BRKEVN": { const p = this.be; return [b("FC=", p, "FC", () => (p.P - p.VC) * p.Q - p.PFT), b("VC=", p, "VC", () => p.P - (p.FC + p.PFT) / p.Q), b("P=", p, "P", () => (p.FC + p.PFT) / p.Q + p.VC), b("PFT=", p, "PFT", () => (p.P - p.VC) * p.Q - p.FC), b("Q=", p, "Q", () => (p.FC + p.PFT) / (p.P - p.VC))]; }
      case "MEM": return this.mem.map((_, j) => ({ L: `M${j}=`, kind: "e", get: () => this.mem[j], set: (v) => { this.mem[j] = v; } }));
      case "FORMAT": return [r("DEC=", this, "dec", (v) => Number.isInteger(v) && v >= 0 && v <= 9), { kind: "s", show: () => this.ang, next: () => { this.ang = this.ang === "DEG" ? "RAD" : "DEG"; } },
        { kind: "s", show: () => (this.eurDate ? "EUR 31-12-1990" : "US 12-31-1990"), next: () => { this.eurDate = !this.eurDate; } },
        { kind: "s", show: () => (this.eurSep ? "EUR 1.000," : "US 1,000."), next: () => { this.eurSep = !this.eurSep; } },
        { kind: "s", show: () => this.method, next: () => { this.method = this.method === "Chn" ? "AOS" : "Chn"; } }];
      default: return [];
    }
  }
  open(ws) {
    if (this.strict && this.entry !== null) throw authorError(`mở ${ws} khi số vừa gõ chưa được dùng`);
    if (this.strict && this.pendingOps()) throw authorError(`mở ${ws} khi phép tính chưa bấm =`);
    this.ws = ws; this.i = 0; this.show();
  }
  show() {
    const v = this.vars()[this.i]; this.entry = null; this.frames = [[]]; this.dateShown = null; this.src = "ws";
    if (v.kind === "s" && !v.get) { this.setting = v.show(); this.label = ""; this.fresh = false; return; }
    this.setting = null; this.label = v.L; this.x = v.get(); if (v.date) this.dateShown = v.date(); this.fresh = true;
    if (v.kind === "a") this.ans = this.x;
  }
  move(d) {
    if (!this.ws) throw authorError("bấm ↑/↓ khi không ở trong bảng nào");
    if (this.strict && (this.src === "entry" || this.src === "result" || this.pendingOps())) throw authorError(`bấm ${d > 0 ? "↓" : "↑"} khi số vừa gõ chưa ENTER (${this.label}${this.entry ?? this.x})`);
    const n = this.vars().length, t = this.i + d;
    if (["CF", "DATA"].includes(this.ws) && (t < 0 || t >= n)) throw authorError("đi quá đầu / cuối bảng " + this.ws);
    this.i = this.ws === "DEPR" && t === n ? n - 4 : (t + n) % n; this.show(); // khấu hao: ↓ ở RDV về lại YR để xem năm kế (sách TI tr. 83)
  }
  clrWork() {
    const D = { y: 1990, m: 12, d: 31 };
    switch (this.ws) {
      case "P/Y": this.tvm.PY = this.tvm.CY = this.defaults.py; break;
      case "BGN": this.tvm.BGN = false; break;
      case "AMORT": this.am = { P1: 1, P2: 1 }; break;
      case "CF": this.cf = { C0: 0, list: [], I: 0, NPV: 0, IRR: 0 }; break;
      case "NPV": this.cf.I = 0; this.cf.NPV = 0; break;
      case "DATA": this.data = []; this.X1 = this.Y1 = 0; break;
      case "STAT": this.statMode = "LIN"; this.X1 = this.Y1 = 0; break;
      case "BOND": Object.assign(this.bond, { RV: 100, CPN: 0, YLD: 0, PRI: 0 }); break;
      case "DEPR": Object.assign(this.dp, { LIF: 1, M01: 1, YR: 1, CST: 0, SAL: 0 }); break;
      case "Δ%": this.pc = { OLD: 0, NEW: 0, CH: 0, PD: 1 }; break;
      case "ICONV": this.ic.NOM = this.ic.EFF = 0; break;
      case "DATE": this.date.DT1 = { ...D }; this.date.DT2 = { ...D }; this.date.DBD = 0; break;
      case "PROFIT": this.pm = { CST: 0, SEL: 0, MAR: 0 }; break;
      case "BRKEVN": this.be = { FC: 0, VC: 0, P: 0, PFT: 0, Q: 0 }; break;
      case "MEM": this.mem.fill(0); break;
      default: throw authorError("CLR WORK ngoài bảng");
    }
    this.i = 0; this.show();
  }

  // -------------------------------------------------------------- bấm MỘT phím thật
  press(k) {
    if (!PRIMARY.has(k)) throw authorError(`không có phím «${k}» trên máy`);
    if (k === "2nd") { this.second = !this.second; return this; }
    let f = k;
    if (this.second) { this.second = false; f = SECOND[k]; if (!f) throw authorError(`phím ${k} không có chức năng 2nd`); }

    if (this.await) {
      const w = this.await;
      const hop = w.t === "CPT" ? TVM_KEYS[f] : /^\d$/.test(f) || (w.t === "RCL" && TVM_KEYS[f]) || (w.t === "STO" && !w.op && ["+", "-", "×", "÷", "y^x"].includes(f));
      if (!hop && !this.strict) { this.await = null; if (f === "CE|C") return this; return this.lam(f); }
      if (w.t === "CPT") {
        if (!TVM_KEYS[f]) throw authorError("sau CPT phải là N, I/Y, PV, PMT hoặc FV");
        this.await = null; const v = this.tvmCompute(TVM_KEYS[f]); this.put(v, "result"); this.label = f + "="; this.ans = v; return this;
      }
      if (w.t === "RCL" && TVM_KEYS[f]) { this.await = null; this.put(this.tvm[TVM_KEYS[f]], "rcl"); if (!this.ws) this.label = f + "="; return this; }
      if (w.t === "STO" && !w.op && ["+", "-", "×", "÷", "y^x"].includes(f)) { w.op = f; return this; }
      if (!/^\d$/.test(f)) throw authorError(`sau ${w.t} phải là số 0–9`);
      this.await = null;
      if (w.t === "STO") { this.mem[f] = w.op ? this.apply(this.mem[f], w.op, this.x) : this.x; this.entry = null; if (this.src === "entry") this.src = "sto"; }
      else this.put(this.mem[f], "rcl");
      return this;
    }
    return this.lam(f);
  }
  /** Làm chức năng f (đã qua 2nd và phần chờ phím) */
  lam(f) {
    if (/^\d$/.test(f) || f === ".") { this.digit(f); return this; }
    switch (f) {
      case "+|-":
        this.needOperand("+/−");
        if (this.entry !== null) { this.entry = this.entry.startsWith("-") ? this.entry.slice(1) : "-" + this.entry; this.x = Number(this.entry); } else this.x = -this.x;
        return this;
      case "+": case "-": case "×": case "÷": case "y^x": case "nCr": case "nPr": this.op(f); return this;
      case "=": this.equals(); return this;
      case "(":
        if (this.strict && this.fresh && (this.pendingOps() || this.src === "entry")) throw authorError("mở ngoặc khi thiếu phép tính phía trước");
        this.frames.push([]); this.fresh = false; this.entry = null; this.src = "open"; if (!this.ws) this.label = ""; return this;
      case ")":
        if (this.frames.length < 2) throw authorError("đóng ngoặc thừa");
        this.needOperand(")"); this.reduceFrame(); this.frames.pop(); this.put(this.x, "paren"); return this;
      case "%": {
        this.needOperand("%"); const t = this.frame[this.frame.length - 1];
        if (this.strict && this.frame.length > 1) throw authorError("% khi còn nhiều phép tính chờ");
        this.put(t && (t.op === "+" || t.op === "-") ? (t.v * this.x) / 100 : this.x / 100, "unary"); return this;
      }
      case "√x": this.needOperand(f); if (this.x < 0) throw machineError(2, "căn của số âm"); this.put(Math.sqrt(this.x), "unary"); return this;
      case "x²": this.needOperand(f); this.put(this.x * this.x, "unary"); return this;
      case "1/x": this.needOperand(f); if (this.x === 0) throw machineError(1, "1/0"); this.put(1 / this.x, "unary"); return this;
      case "LN": this.needOperand(f); if (!(this.x > 0)) throw machineError(2, "ln của số không dương"); this.put(Math.log(this.x), "unary"); return this;
      case "e^x": this.needOperand(f); this.put(Math.exp(this.x), "unary"); return this;
      case "x!": this.needOperand(f); if (!Number.isInteger(this.x) || this.x < 0 || this.x > 69) throw machineError(2, "giai thừa"); this.put(fact(this.x), "unary"); return this;
      case "ROUND": this.needOperand(f); this.put(Number(this.x.toFixed(this.dec)), "unary"); return this;
      case "ANS":
        if (this.strict && this.entry !== null) throw authorError("ANS khi đang gõ số");
        this.put(this.ans, "rcl"); return this;
      case "STO": this.needOperand("STO"); this.await = { t: "STO" }; return this;
      case "RCL":
        if (this.strict && this.entry !== null) throw authorError("RCL khi số vừa gõ chưa được dùng");
        if (this.strict && this.fresh && this.pendingOps()) throw authorError("RCL khi thiếu phép tính");
        this.await = { t: "RCL" }; return this;
      case "CE|C":
        if (!this.strict && this.ws && this.ws !== "RST") {
          if (this.entry !== null || this.src === "result" || this.src === "unary" || this.src === "rcl" || this.pendingOps()) { this.frames = [[]]; this.entry = null; this.x = 0; this.fresh = false; this.src = "xoa"; this.dateShown = null; this.label = this.label.replace(/=$/, ""); }
          else if (this.src === "xoa") this.show(); else this.toStd();
          return this;
        }
        if (this.entry !== null) { this.entry = null; this.x = 0; this.fresh = false; this.src = "zero"; }
        else { this.frames = [[]]; this.x = 0; this.fresh = false; this.src = "zero"; if (!this.ws) this.label = ""; }
        return this;
      case "→":
        if (this.entry === null) throw authorError("→ khi không gõ số"); this.entry = this.entry.slice(0, -1) || "0"; this.x = Number(this.entry); return this;
      case "QUIT": this.toStd(); return this;
      case "RESET": this.ws = "RST"; this.setting = "RST ?"; this.await = null; return this;
      case "CLR TVM":
        if (this.ws) throw authorError("CLR TVM khi còn ở trong bảng, phải QUIT trước");
        Object.assign(this.tvm, { N: 0, IY: 0, PV: 0, PMT: 0, FV: 0 }); this.toStd(); return this;
      case "xP/Y": this.needOperand(f); this.put(this.x * this.tvm.PY, "unary"); return this;
      case "CPT":
        if (!this.ws) { if (this.strict && (this.entry !== null || this.pendingOps())) throw authorError("CPT khi số vừa gõ chưa cất vào phím nào"); this.await = { t: "CPT" }; return this; }
        {
          const v = this.vars()[this.i]; if (!v.comp) throw authorError(`CPT ở ${v.L ?? this.setting}: ô này không tính được`);
          if (this.strict && this.src === "entry") throw authorError("CPT khi số vừa gõ chưa ENTER");
          const r = v.comp(); this.show(); this.ans = r; this.src = "ws"; return this;
        }
      case "ENTER": {
        if (this.ws === "RST") { const d = this.defaults.py; this.factory(); this.defaults.py = d; this.label = "RST"; return this; }
        if (!this.ws) throw authorError("ENTER ngoài bảng");
        const v = this.vars()[this.i]; if (!v.set) throw authorError(`ENTER ở ${v.L ?? v.show()}: ô này không nhập được`);
        if (this.strict && this.pendingOps()) throw authorError("ENTER khi phép tính chưa bấm =");
        this.needOperand("ENTER"); const val = this.x; v.set(val); this.show(); this.ans = val; return this;
      }
      case "SET": { const v = this.ws && this.vars()[this.i]; if (!v || !v.next) throw authorError("SET ở ô không phải cài đặt"); v.next(); this.show(); return this; }
      case "INS": {
        const j = Math.floor((this.i - 1) / 2);
        if (this.ws === "CF" && this.i >= 1) { this.cf.list.splice(j, 0, { C: 0, F: 1 }); this.show(); return this; }
        if (this.ws === "DATA") { this.data.splice(Math.floor(this.i / 2), 0, { X: 0, Y: 1 }); this.show(); return this; }
        throw authorError("INS ngoài CF / DATA");
      }
      case "DEL": {
        if (this.ws === "CF" && this.i >= 1) { const j = Math.floor((this.i - 1) / 2); this.cf.list.splice(j, 1); this.i = 1 + 2 * j; this.show(); return this; }
        if (this.ws === "DATA") { const j = Math.floor(this.i / 2); this.data.splice(j, 1); this.i = 2 * j; this.show(); return this; }
        throw authorError("DEL ngoài CF / DATA");
      }
      case "↑": this.move(-1); return this;
      case "↓": this.move(1); return this;
      case "CLR WORK": this.clrWork(); return this;
      case "P/Y": case "AMORT": case "BGN": case "DATA": case "STAT": case "BOND": case "DEPR": case "Δ%": case "BRKEVN": case "DATE": case "ICONV": case "PROFIT": case "MEM": case "FORMAT":
      case "CF": case "NPV": case "IRR": this.open(f); return this;
      default:
        if (TVM_KEYS[f]) {
          if (this.strict && this.pendingOps()) throw authorError(`bấm ${f} khi phép tính chưa bấm =`);
          this.needOperand(f); const v = this.x; this.tvm[TVM_KEYS[f]] = v; this.put(v, "stored"); if (!this.ws) this.label = f + "="; return this;
        }
        throw authorError(`phím ${f} chưa hỗ trợ`);
    }
  }
}

/** Đổi chuỗi phím viết tay («2nd CLR_TVM 10 N 3.5 I/Y») thành các KHỐI để vẽ và để bấm.
 *  - số: một khối, bấm từng chữ số;
 *  - tên chức năng thứ hai (CLR_TVM, QUIT, e^x…): tự thêm [2nd];
 *  - «SET>360»: bấm 2nd SET tới khi màn hình hiện 360. */
export function parseKeys(str) {
  const alias = { "+/-": "+|-", "CE/C": "CE|C", "−": "-", "*": "×", "/": "÷", x2: "x²", sqrt: "√x" };
  return str.trim().split(/\s+/).filter(Boolean).map((raw) => {
    const t = alias[raw] ?? raw.replace(/_/g, " ");
    if (/^\d*\.?\d+$/.test(t) || /^\d+\.$/.test(t)) return { t: "num", v: t };
    if (/^SET>/.test(t)) return { t: "until", v: t.slice(4) };
    if (PRIMARY.has(t)) return { t: "key", v: t };
    if (PRIMARY_OF[t] !== undefined) return { t: "2nd", v: t, on: PRIMARY_OF[t] };
    throw authorError(`không hiểu «${raw}»`);
  });
}
/** Bấm các khối lên máy; trả về danh sách phím thật đã bấm. */
export function runBlocks(m, blocks) {
  const keys = []; const hit = (k) => { keys.push(k); m.press(k); };
  for (const b of blocks) {
    if (b.t === "num") for (const c of b.v) hit(c);
    else if (b.t === "key") hit(b.v);
    else if (b.t === "2nd") { hit("2nd"); hit(b.on); }
    else if (b.t === "until") { let n = 0; while (m.display().label.replace(/=$/, "") !== b.v) { if (++n > 12) throw authorError(`SET mãi không ra ${b.v}`); hit("2nd"); hit("ENTER"); } }
  }
  return keys;
}
export const run = (m, str) => { runBlocks(m, parseKeys(str)); return m; };
