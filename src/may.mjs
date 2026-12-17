// Máy BA II Plus bấm được trên web: bọc máy giả lập ba2.mjs cho người bấm TỰ DO (bấm gì cũng không được hỏng trang).
// Không có DOM ở đây: test/web.mjs chạy thẳng tệp này trong Node.
import { BA2, SECOND, PRIMARY_OF, KEYBOARD, parseKeys } from "./ba2.mjs";
export { SECOND, PRIMARY_OF, KEYBOARD, parseKeys };

/** chức năng máy thật có mà bản này chưa làm */
const CHUA_CO = new Set(["K", "RAND", "HYP", "SIN", "COS", "TAN", "INV"]);
const HINH = { "+|-": "+/−", "-": "−", "CE|C": "CE|C" };
export const tenPhim = (k) => HINH[k] ?? k;
/** dấu trừ của một số âm in thành «−»; gạch trong ngày 06-20-2027 hay chữ 1-V giữ nguyên */
export const dauTru = (s) => s.replace(/^-/, "−");

export class May {
  constructor(o) { this.moi(o); }

  /** daDat: máy đã đặt như phần «Đặt máy một lần» (4 số lẻ, P/Y = 1). Không thì như máy vừa RESET: 2 số lẻ, P/Y = 12. */
  moi({ daDat = true, kieu = "Chn" } = {}) {
    this.m = new BA2({ dec: daDat ? 4 : 2, py: 12, method: kieu, strict: false });
    if (daDat) this.m.tvm.PY = this.m.tvm.CY = 1;
    this.loi = null; this.da = [];
  }

  /** Bấm một phím thật → { ok, nhac }: nhac là câu nhắc khi phím không dùng được (máy giữ nguyên như trước khi bấm). */
  bam(k) {
    if (this.loi) {
      if (k !== "CE|C") return { ok: false, nhac: "Máy đang báo lỗi: bấm CE|C để xoá rồi làm tiếp." };
      this.loi = null; this.ghi(k);
      if (this.m.ws && this.m.ws !== "RST") { try { this.m.show(); return { ok: true }; } catch { /* ô vừa rồi vẫn lỗi: về chế độ thường */ } }
      this.m.toStd(); return { ok: true };
    }
    if (k === "ON|OFF") return { ok: false, nhac: "Máy trên web luôn bật." };
    const f = this.m.second ? SECOND[k] : k;
    if (CHUA_CO.has(f)) { this.m.second = false; return { ok: false, nhac: `Bản web chưa có chức năng ${f}; bài CFA không dùng tới.` }; }
    const cu = structuredClone({ ...this.m });
    try { this.m.press(k); this.m.display(); } catch (e) {
      Object.assign(this.m, cu); this.m.second = false;
      if (!e.machine) { const l = String(e.message).replace(/^CHUỖI PHÍM SAI: /, ""); return { ok: false, nhac: `Lúc này phím đó không dùng được: ${l}.` }; }
      this.loi = e.machine; this.m.await = null; this.ghi(k);
      return { ok: true, loi: e.machine, nhac: `Error ${e.machine}: ${String(e.message).replace(/^Error \d: /, "")}. Bấm CE|C để xoá.` };
    }
    this.ghi(k);
    return { ok: true };
  }
  ghi(k) { this.da.push(k); if (this.da.length > 80) this.da.shift(); }

  /** { nhan, chu, so }: nhãn ô bên trái, chữ trên màn hình, so = có phải một con số không */
  man() {
    if (this.loi) return { nhan: "", chu: `Error ${this.loi}`, so: true };
    const d = this.m.display();
    return d.num === null ? { nhan: d.label, chu: "", so: false } : { nhan: d.label, chu: dauTru(d.text), so: true };
  }
  /** các chữ nhỏ đang sáng phía trên màn hình (sách TI tr. 5) */
  den() {
    const m = this.m, o = new Set();
    if (m.second) o.add("2nd");
    if (m.await) o.add(m.await.t);
    if (m.tvm.BGN) o.add("BGN");
    if (m.ang === "RAD") o.add("RAD");
    if (this.loi) return o;
    if (m.ws === "RST") o.add("ENTER");
    else if (m.ws) {
      const v = m.vars()[m.i];
      o.add("↑↓");
      if (v.comp) o.add("COMPUTE");
      if (v.set) o.add("ENTER");
      if (v.next) o.add("SET");
      if ((m.ws === "CF" && m.i > 0) || m.ws === "DATA") o.add("DEL INS");
    }
    return o;
  }
  /** «8 N 6 I/Y 5000 +/− PV CPT FV»: các phím gần nhất, chữ số gộp lại, 2nd + phím ghi thành tên chức năng */
  daBam(n = 24) {
    const ra = []; let hai = false, so = false;
    for (const k of this.da) {
      if (k === "2nd") { hai = !hai; so = false; continue; }
      if (hai) { ra.push(`[${SECOND[k] ?? k}]`); hai = false; so = false; continue; }
      if (/^[\d.]$/.test(k)) { if (so) ra[ra.length - 1] += k; else ra.push(k); so = true; continue; }
      ra.push(tenPhim(k)); so = false;
    }
    if (hai) ra.push("2nd");
    return ra.slice(-n).join(" ");
  }
}

/** Một dạng bài chạy từng phím trên máy. x.b = [[việc, chuỗi phím, nhãn, chữ, khỏi so?], …] */
export class Bai {
  constructor(x, may) { this.x = x; this.may = may; this.khoi = x.b.map((b) => parseKeys(b[1])); this.lai(); }
  /** về đầu bài, máy sạch (kiểu tính Chn / AOS người dùng đang để thì giữ) */
  lai() { this.may.moi({ daDat: this.x.moi !== 1, kieu: this.may.m.method }); this.buoc = 0; this.vao(); }
  vao() { this.k = 0; this.mo = false; this.hang = []; }
  get xong() { return this.buoc >= this.x.b.length; }
  nhan() { return this.may.man().nhan.replace(/=$/, ""); }
  /** phím thật phải bấm kế tiếp; null khi bước này đã đủ phím (this.k = khối phím đang dở, để tô sáng) */
  ke() {
    if (this.xong) return null;
    const ks = this.khoi[this.buoc];
    for (;;) {
      if (this.hang.length) return this.hang[0];
      if (this.k >= ks.length) return null;
      const n = ks[this.k];
      if (n.t === "until") { if (this.nhan() === n.v) { this.k++; continue; } this.hang = ["2nd", "ENTER"]; continue; }
      if (!this.mo) { this.hang = n.t === "num" ? [...n.v] : n.t === "key" ? [n.v] : ["2nd", n.on]; this.mo = true; continue; }
      this.k++; this.mo = false;
    }
  }
  /** Bấm k. Đúng phím đang chờ thì máy chạy; → { dung, het: bước vừa xong?, khop: màn hình đúng như bài?, nhac } */
  bam(k) {
    if (this.ke() === null || k !== this.ke()) return { dung: false };
    const r = this.may.bam(k);
    if (!r.ok || r.loi) return { dung: true, het: false, khop: false, nhac: r.nhac };
    this.hang.shift();
    if (this.ke() !== null) return { dung: true, het: false };
    const khop = this.dungMan(this.buoc);
    this.buoc++; this.vao();
    return { dung: true, het: true, khop };
  }
  dungMan(i) { const [, , nhan, chu, khoi] = this.x.b[i]; if (khoi) return true; const d = this.may.man(); return d.nhan === nhan && d.chu === dauTru(chu); }
  /** Chạy thẳng tới khi xong n bước; false nếu có bước ra khác bài */
  toi(n) {
    if (n < this.buoc || (n === this.buoc && (this.k || this.mo))) this.lai();
    for (let i = 0; this.buoc < n && i < 3000; i++) { const r = this.bam(this.ke()); if (!r.dung || r.khop === false) return false; }
    return this.buoc === n;
  }
}
