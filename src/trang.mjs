// Trang «BA II Plus trên web»: máy bấm được + hướng dẫn từng phím + góp ý. Không theo dõi; lần gọi mạng duy nhất là khi bấm «Gửi góp ý».
// Chữ người dùng gõ chỉ đi qua textContent / esc(). dung.mjs gộp tệp này vào trang và khoá lại bằng CSP theo mã băm.
import { May, Bai, SECOND, PRIMARY_OF, KEYBOARD, tenPhim, dauTru } from "./may.mjs";

const D = JSON.parse(document.getElementById("du-lieu").textContent);
const $ = (s, r = document) => r.querySelector(s);
/** Safari trên iPhone chỉ phát «click» cho phần tử thường khi chính nó có bộ nghe (CSP cấm thuộc tính onclick) */
const chamDuoc = (goc, s) => { for (const e of goc.querySelectorAll(s)) e.addEventListener("click", () => {}); };
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const chuan = (s) => s.toLowerCase().replace(/đ/g, "d").normalize("NFD").replace(/[̀-ͯ]/g, "");
const kho = {
  get: (k) => { try { return localStorage.getItem("ba2w." + k); } catch { return null; } },
  set: (k, v) => { try { if (v) localStorage.setItem("ba2w." + k, v); else localStorage.removeItem("ba2w." + k); } catch { /* trình duyệt chặn lưu: bỏ qua */ } },
};
const rong = matchMedia("(min-width: 1000px)");
/** Sáng / tối: chưa chọn thì theo máy (CSS lo). Đã chọn thì nhớ trong trình duyệt; đoạn mã ở đầu khung.html áp lại trước khi trang hiện ra */
function doiGiaoDien() { const g = document.documentElement, toi = g.dataset.theme ? g.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches; g.dataset.theme = toi ? "light" : "dark"; kho.set("mau", g.dataset.theme); }

// ---------------------------------------------------------------- phím
const HINH = { "y^x": "yˣ", "e^x": "eˣ" };
const chu = (k) => HINH[k] ?? tenPhim(k);
const THAT = { "+/-": "+|-", "CE/C": "CE|C" };
const TINH = new Set(["+", "-", "×", "÷", "="]);
const phim = (k, lop = "") => `<button type="button" class="k ${lop}${TINH.has(k) ? " tinh" : ""}" data-p="${esc(k)}" aria-label="Phím ${esc(chu(k))}, xem chỗ trên máy">${esc(chu(k))}</button>`;
const haiP = (v) => `<span class="cap">${phim("2nd", "h")}${phim(v, "f")}</span>`;
const khoi = (s) => s.split(" ").map((raw) => {
  const t = THAT[raw] ?? raw.replace(/_/g, " ");
  if (/^[\d.]+$/.test(t)) { const [a, b] = t.split("."); return `<span class="gs">${a.replace(/\B(?=(\d{3})+$)/g, ",")}${b === undefined ? "" : "." + b}</span>`; }
  if (t.startsWith("SET>")) return `${haiP("SET")}<span class="toi">tới khi hiện <b>${esc(t.slice(4))}</b></span>`;
  return PRIMARY_OF[t] !== undefined ? haiP(t) : phim(t);
});
const phims = (s) => khoi(s).join("");
const van = (s) => esc(s).replace(/\[\[([^\]]+)\]\]/g, (_, k) => { const t = k.replace(/&amp;/g, "&"); return t === "2nd" ? phim(t, "h") : phim(t, PRIMARY_OF[t] !== undefined ? "f" : ""); });
const taPhim = (k) => (PRIMARY_OF[k] !== undefined && !KEYBOARD.flat().includes(k)
  ? `<b>${esc(chu(k))}</b>: ${esc(D.phim.ta[k] ?? "")} Bấm <b>2nd</b> rồi bấm phím <b>${esc(chu(PRIMARY_OF[k]))}</b>.`
  : `<b>${esc(chu(k))}</b>: ${esc(D.phim.ta[k] ?? "")}${SECOND[k] ? ` Chữ vàng <b>${esc(chu(SECOND[k]))}</b>: ${esc(D.phim.ta[SECOND[k]] ?? "")}` : ""}`);

// ---------------------------------------------------------------- màn hình 7 thanh
const THANH = { 0: "abcdef", 1: "bc", 2: "abged", 3: "abgcd", 4: "fgbc", 5: "afgcd", 6: "afgedc", 7: "abc", 8: "abcdefg", 9: "abcdfg", "−": "g", "-": "g", E: "afged", r: "eg", o: "cdeg", " ": "" };
const HINH7 = { a: "M3 1h9l-2 3H5z", b: "M13 2v10l-3-1.6V5z", c: "M13 14v10l-3-3v-5.4z", d: "M3 25h9l-2-3H5z", e: "M2 14v10l3-3v-5.4z", f: "M2 2v10l3-1.6V5z", g: "M3 13l2-1.6h5l2 1.6-2 1.6H5z" };
function so7(s) {
  if (![...s].every((c) => c in THANH || c === "." || c === ",")) return null;
  let x = 0, sang = "", mo = "";
  for (const c of s) {
    if (c === "." || c === ",") { sang += `<path transform="translate(${x - 1.5} 0)" d="${c === "." ? "M0 22.4h3v3H0z" : "M0 22.4h3v3l-2 3H0z"}"/>`; x += 3.4; continue; }
    for (const [t, d] of Object.entries(HINH7)) { const p = `<path transform="translate(${x} 0)" d="${d}"/>`; if (THANH[c].includes(t)) sang += p; else mo += p; }
    x += 16;
  }
  return `<svg viewBox="-1 0 ${x + 2} 29" style="aspect-ratio:${x + 2}/29" aria-hidden="true"><g transform="skewX(-4) translate(2 0)" fill="currentColor"><g opacity=".07">${mo}</g>${sang}</g></svg>`;
}

// ---------------------------------------------------------------- máy
const may = new May();
let bai = null, maBai = null, nhacHtml = "", nhacLoi = false, chay = 0, doiMau = null, deDu = false;
const oPhim = {};
$("#phims").innerHTML = KEYBOARD.flat().map((k) => `<button type="button" data-m="${esc(k)}" class="${/^[\d.]$/.test(k) ? "so7 " : ""}${TINH.has(k) ? "tinh " : ""}${k === "2nd" ? "hai " : ""}${k === "=" ? "cao2 " : ""}${["2nd", "CF", "NPV", "IRR", "→"].includes(k) ? "khong " : ""}${k === "ON|OFF" || k === "ENTER" ? "dai" : ""}" aria-label="${esc(chu(k))}${SECOND[k] ? `, chữ vàng ${esc(chu(SECOND[k]))}` : ""}"><small>${esc(SECOND[k] ? chu(SECOND[k]) : "")}</small><span>${esc(chu(k))}</span></button>`).join("");
for (const b of $("#phims").children) oPhim[b.dataset.m] = b;

function veMan() {
  const d = may.man(), n = $("#nhan"), s = $("#so"), gop = `${d.nhan} ${d.chu}`.trim();
  n.textContent = d.nhan;
  const v = d.chu ? so7(d.chu) : null;
  if (v) s.innerHTML = v; else { s.textContent = d.chu; }
  if ($("#doc").textContent !== gop) $("#doc").textContent = gop;
  $("#den").innerHTML = [...may.den()].map((x) => `<span>${esc(x)}</span>`).join("");
  $("#phims").classList.toggle("bat2", may.m.second);
}
function veKe() {
  for (const b of Object.values(oPhim)) b.classList.remove("ke", "chi", "chi2");
  if (bai && !bai.xong) { const k = bai.ke(); if (k !== null) oPhim[k].classList.add("ke"); }
}
const nhac = (html, loi = false) => { nhacHtml = html; nhacLoi = loi; };

function veBai() {
  const o = $("#bai"), h = $("#hieu"), tuDo = !maBai;
  o.className = `bai${bai?.xong ? " xong" : ""}`;
  // đang theo bài: câu nhắc nằm trên thân máy, chỗ cố định, để phím không nhảy dưới ngón tay
  h.innerHTML = !tuDo && nhacHtml ? `<span class="${nhacLoi ? "loi" : ""}">${nhacHtml}</span>` : "<b>BA II Plus</b> bản giả lập";
  if (tuDo) {
    o.innerHTML = `<h2>Bấm tự do</h2><button type="button" class="lien thoat" data-lam="dat">Đặt lại máy</button><p class="nhac${nhacLoi ? " loi" : ""}">${nhacHtml || "Máy đã đặt sẵn 4 số lẻ và P/Y = 1. Chọn một dạng bài ở phần hướng dẫn để được chỉ từng phím."}</p>`;
    return;
  }
  const x = D.dang[maBai], n = x.b.length;
  const dau = `<p class="noi">${esc(D.o[maBai])}</p><h2 title="${esc(x.t)}">${esc(x.t)}</h2><button type="button" class="lien thoat" data-lam="thoat">Thoát bài</button>`;
  if (bai.xong) {
    o.innerHTML = `${dau}<div class="vach"><i style="width:100%"></i></div><p class="kq"><b>Đọc kết quả</b>${van(x.kq)}</p><div class="hang-nut"><button type="button" class="nut nho" data-lam="ke">Bài kế tiếp</button><button type="button" class="nut phu nho" data-lam="lai">Làm lại</button><button type="button" class="nut phu nho" data-gop="${esc(maBai)}">Góp ý</button></div>`;
    return;
  }
  const b = x.b[bai.buoc]; bai.ke();
  o.innerHTML = `${dau}<p class="de${deDu ? " du" : ""}" data-lam="de">${van(x.de)}</p><div class="vach"><i style="width:${Math.round((100 * bai.buoc) / n)}%"></i></div>
    <p class="viec"><span>Bước ${bai.buoc + 1}/${n}.</span> ${van(b[0])}</p>
    <div class="pk">${khoi(b[1]).map((c, i) => `<span class="kh ${i < bai.k ? "qua" : i === bai.k ? "dang" : ""}">${c}</span>`).join("")}</div>
    <div class="hang-nut"><button type="button" class="nut nho" data-lam="ho">Bấm hộ<i> bước này</i></button><button type="button" class="nut phu nho" data-lam="het">Chạy hết</button></div>`;
  chamDuoc(o, ".de");
  const pk = $(".pk", o), dg = $(".dang", o); if (dg && pk.scrollWidth > pk.clientWidth) pk.scrollLeft = dg.offsetLeft - pk.offsetLeft - 40;
}
/** tô bước đang làm ở bản hướng dẫn bên cạnh */
function dongBo() {
  for (const ol of document.querySelectorAll(".buoc")) {
    const dung = ol.dataset.ma === maBai && bai;
    [...ol.children].forEach((li, i) => { li.classList.toggle("qua", !!dung && i < bai.buoc); li.classList.toggle("nay", !!dung && i === bai.buoc); });
  }
}
const ve = () => { veMan(); veBai(); veKe(); dongBo(); };
const nhay = (k) => { const b = oPhim[k]; b.classList.add("bam"); setTimeout(() => b.classList.remove("bam"), 110); };

/** Một phím: của người dùng (tay) hoặc máy tự bấm (ho) */
function bam(k, ho = false) {
  if (!ho) chay++;
  if (bai && !bai.xong) {
    const can = bai.ke(), r = bai.bam(k);
    if (!r.dung) { nhac(`Bài đang chờ phím ${esc(chu(can))}. Bấm tự do thì «Thoát bài».`, true); ve(); return false; }
    nhac("");
    if (r.khop === false) nhac(esc(r.nhac ?? "Màn hình ra khác bài. Bấm «Làm lại» để chạy lại từ đầu."), true);
    else if (r.het) { const b = bai.x.b[bai.buoc - 1]; nhac(`<span class="ok">Đúng:</span> ${esc(`${b[2]} ${dauTru(b[3])}`.trim())}`); }
  } else {
    if (bai) { bai = null; maBai = null; }
    const r = may.bam(k);
    if (r.nhac) nhac(esc(r.nhac), true); else nhac(/^[\d.]$/.test(k) ? "" : taPhim(k));
  }
  ve();
  return true;
}
function moBai(ma, { chuyen = true } = {}) {
  chay++; maBai = ma; deDu = false; bai = new Bai(D.dang[ma], may); nhac("");
  ve(); if (chuyen) xemPhan("may");
}
function thoat() { chay++; bai = null; maBai = null; nhac(""); ve(); }
async function tuBam(den) {
  const luot = ++chay, cham = matchMedia("(prefers-reduced-motion: reduce)").matches ? 25 : 150;
  while (bai && bai.buoc < den && luot === chay) {
    const k = bai.ke(); if (k === null) break;
    nhay(k); if (!bam(k, true) || nhacLoi) break;
    await new Promise((r) => setTimeout(r, cham));
  }
}
const THU_TU = [...D.chung.flatMap((c) => c[2]), ...D.mons.flatMap((m) => m.mods.flatMap((d) => d[2]))];
const LAM = {
  dat: () => { chay++; may.moi(); nhac("Đã đặt lại: 4 số lẻ, P/Y = 1, mọi ô về 0."); ve(); },
  de: () => { deDu = !deDu; veBai(); }, // đề dài bị cắt hai dòng trên điện thoại: chạm để xem đủ
  thoat, lai: () => moBai(maBai), ho: () => tuBam(bai.buoc + 1), het: () => tuBam(bai.x.b.length),
  ke: () => { const i = THU_TU.indexOf(maBai); moBai(THU_TU[(i + 1) % THU_TU.length]); },
};
/** chỉ chỗ một phím trên máy */
function chiPhim(k) {
  nhac(taPhim(k)); xemPhan("may"); ve();
  const that = KEYBOARD.flat().includes(k) ? k : PRIMARY_OF[k];
  oPhim[that].classList.add("chi"); if (that !== k) { oPhim[that].classList.add("chi2"); oPhim["2nd"].classList.add("chi"); }
}

// ---------------------------------------------------------------- bàn phím máy tính
const BAN = { Enter: "=", "=": "=", "+": "+", "-": "-", "*": "×", x: "×", "/": "÷", "^": "y^x", "(": "(", ")": ")", "%": "%", ".": ".", ",": ".", Backspace: "→", Escape: "CE|C", Delete: "CE|C", ArrowUp: "↑", ArrowDown: "↓",
  n: "N", i: "I/Y", p: "PV", m: "PMT", f: "FV", c: "CPT", e: "ENTER", s: "2nd", t: "STO", r: "RCL", l: "LN", a: "+|-", d: "CF", v: "NPV", u: "IRR", q: "x²", w: "√x", h: "1/x" };
for (let i = 0; i < 10; i++) BAN[i] = String(i);
$("#tat").innerHTML = [["0–9 . + − * /", "như trên máy"], ["Enter", "="], ["Phím cách", "bấm phím đang sáng"], ["Backspace", "→"], ["Esc", "CE|C"], ["↑ ↓", "↑ ↓"], ["E", "ENTER"], ["S", "2nd"], ["C", "CPT"], ["N I P M F", "N I/Y PV PMT FV"], ["A", "+/−"], ["^ ( )", "yˣ ( )"], ["D V U", "CF NPV IRR"], ["T R", "STO RCL"], ["Q W H L", "x² √x 1/x LN"]].map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("");
addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing || $("dialog[open]")) return;
  const t = e.target; if (t.closest?.("input, textarea, select")) return;
  if ((e.key === "Enter" || e.key === " ") && t.closest?.("button, a, summary") && !t.closest("#phims")) return;
  if (!rong.matches && document.body.dataset.xem !== "may") return;
  let k = e.key === " " ? (bai && !bai.xong ? bai.ke() : null) : BAN[e.key.length === 1 ? e.key.toLowerCase() : e.key];
  if (!k) return;
  e.preventDefault(); nhay(k); bam(k);
});

// ---------------------------------------------------------------- hướng dẫn
const ten7 = (ma) => ma.replace("/", "-");
const THEO_HASH = Object.assign(Object.create(null), Object.fromEntries(Object.keys(D.dang).map((ma) => [ten7(ma), ma]))); // không thừa hưởng gì: #constructor không phải một bài
const ruot = (ma) => { const x = D.dang[ma]; return `<div class="ruot">
  <p class="de-mau"><small>Đề mẫu</small>${van(x.de)}</p>
  ${x.ct ? `<p class="phu-chu"><b>Công thức:</b> ${esc(x.ct)}</p>` : ""}
  <ol class="buoc" data-ma="${esc(ma)}">${x.b.map(([v, p, l, s], i) => `<li data-i="${i}"><button type="button" class="stt" aria-label="Chạy máy tới hết bước ${i + 1}">${i + 1}</button><div>${van(v)}<div class="hang"><span class="pk">${phims(p)}</span><span class="man-nho">${esc(`${l} ${dauTru(s)}`.trim())}</span></div></div></li>`).join("")}</ol>
  <p class="doc-kq"><small>Đọc kết quả</small>${van(x.kq)}</p>
  ${x.nho ? `<p class="sai"><b>Dễ sai:</b> ${van(x.nho)}</p>` : ""}
  ${x.en ? `<p class="phu-chu"><b>Đề tiếng Anh hay viết:</b> ${esc(x.en)}</p>` : ""}
  <div class="hang-nut"><button type="button" class="nut" data-thu="${esc(ma)}">Bấm thử trên máy này</button><button type="button" class="nut phu" data-gop="${esc(ma)}">Góp ý bài này</button></div></div>`; };
const dang = (ma, o = "") => { const x = D.dang[ma]; return `<details data-ma="${esc(ma)}"><summary><span>${esc(x.t)}${o ? `<span class="o">${esc(o)}</span>` : ""}</span>${x.h ? '<span class="hay">hay gặp</span>' : ""}</summary></details>`; };

function trangDau() {
  return `<section><h2>Đọc ký hiệu</h2><ul class="luat">
    <li><div class="pk">${phim("PV")}${phim("CPT")}</div>Phím xám đậm: bấm đúng phím đó. Chạm vào phím để xem chỗ của nó trên máy.</li>
    <li><div class="pk"><span class="gs">1,000</span><span class="gs">0.05</span></div>Ô viền: gõ từng chữ số, không gõ dấu phẩy.</li>
    <li><div class="pk">${haiP("CLR TVM")}</div>Phím vàng rồi chữ vàng: bấm 2nd, sau đó bấm phím có chữ vàng ấy in phía trên.</li>
    <li><div class="pk"><span class="man-nho" style="margin:0">PV= −953.0746</span></div>Màn hình sau khi bấm xong bước đó. Khác số này thì dừng lại xem bước vừa rồi.</li></ul>
    <p class="mo-nhat" style="margin-top:12px">Chạm vào một bước thì máy chạy tới hết bước đó. Nhãn <span class="hay">hay gặp</span> là dạng nên tập trước.</p></section>
  <section id="dat-may"><h2>Đặt máy một lần</h2><p>Dành cho máy thật của bạn. Máy trên trang này đã đặt sẵn.</p><div class="ds">${D.chung[0][2].map((m) => dang(m)).join("")}</div></section>
  <section id="thoi-quen"><h2>Ba thói quen trước mỗi bài</h2><ul class="luat">
    <li><div class="pk">${haiP("QUIT")}${haiP("CLR TVM")}</div>Bài TVM: xoá năm ô cũ. Mở bảng CF, DATA, ICONV… thì bấm ${haiP("CLR WORK")} ngay khi vào. Số của bài trước còn sót thì kết quả sai mà máy không báo.</li>
    <li><div class="pk"><span class="gs">500</span>${phim("+|-")}</div>Tiền ra khỏi túi là số âm, tiền vào túi là số dương. Gõ số trước, bấm đổi dấu sau.</li>
    <li><div class="pk"><span class="gs">6</span>${phim("I/Y")}</div>Trong ô I/Y gõ 6 cho 6%. Ở phép tính thường gõ 0.06 hoặc 1.06.</li></ul></section>
  <section id="thao-tac"><h2>${D.chung[1][2].length} thao tác gốc</h2><p>Nắm mấy mẫu này là bấm được gần hết các dạng trong mọi môn.</p><div class="ds">${D.chung[1][2].map((m) => dang(m)).join("")}</div></section>
  <section id="bao-loi"><h2>Máy báo Error</h2><p>Bấm ${phim("CE|C")} để xoá báo lỗi rồi sửa.</p><dl class="err">${D.loi.map((l) => `<div><dt>${esc(l[0])}</dt><dd>${esc(l[1])}</dd><dd>${esc(l[2])}</dd></div>`).join("")}</dl></section>
  <section id="phong-thi"><h2>Mang máy vào phòng thi</h2><p>CFA Institute chỉ cho hai dòng máy: TI BA II Plus (kể cả bản Professional) và HP 12C. Xem <a href="https://www.cfainstitute.org/about/governance/policies/cfa-calculator-policy" target="_blank" rel="noopener noreferrer">quy định máy tính</a> trước ngày thi.</p></section>`;
}
function trangMon(m) {
  const trong = m.mods.filter((d) => !d[2].length), co = m.mods.filter((d) => d[2].length), so = (id) => id.replace(/^.*-/, "");
  return `<section><h2>${esc(m.ten)}</h2><p>${new Set(m.mods.flatMap((d) => d[2])).size} dạng bài trong ${co.length} module.</p>
    <div class="mods">${co.map((d) => `<a href="#${d[0]}" aria-label="Tới module ${so(d[0])}">${so(d[0])}</a>`).join("")}</div>
    ${trong.length ? `<p class="mo-nhat" style="margin-top:12px">Không có bài tính: ${trong.map((d) => `module ${so(d[0])} ${esc(d[1])}`).join("; ")}.</p>` : ""}</section>
    ${co.map((d) => `<section id="${d[0]}"><h2><span>${esc(m.ten)} · module ${so(d[0])}</span>${esc(d[1])}</h2><div class="ds">${d[2].map((x) => dang(x)).join("")}</div></section>`).join("")}`;
}
const KHO = Object.entries(D.dang).map(([ma, x]) => ({ ma, o: D.o[ma], s: chuan([x.t, x.en, x.ct, x.de, D.o[ma]].join(" ")), dau: chuan(x.t + " " + x.en) }));
function trangTim(q) {
  const tu = chuan(q).split(/\s+/).filter(Boolean), diem = (k) => tu.filter((t) => k.dau.includes(t)).length;
  const r = KHO.filter((k) => tu.every((t) => k.s.includes(t))).sort((a, b) => diem(b) - diem(a) || (D.dang[b.ma].h || 0) - (D.dang[a.ma].h || 0));
  return `<section><h2>${r.length ? `${r.length} dạng khớp «${esc(q)}»` : `Không có dạng nào khớp «${esc(q)}»`}</h2>${r.length ? "" : `<p>Thử từ ngắn hơn, tiếng Anh hoặc tiếng Việt không dấu đều được: yield, duration, co tuc, ty gia.${D.ch.gopY ? " Thiếu dạng bạn cần thì góp ý." : ""}</p><div class="hang-nut" style="margin-top:12px"><button type="button" class="nut phu" data-gop="" data-loai="thieu">Báo thiếu dạng bài</button></div>`}<div class="ds">${r.slice(0, 60).map((k) => dang(k.ma, k.o)).join("")}</div></section>`;
}

const chinh = $("#chinh"), tim = $("#tim"), nav = $("#nav");
const MON = [{ id: "bat-dau", ten: "Bắt đầu" }, ...D.mons];
$("#gioi").textContent = `Kèm ${D.tong} dạng bài tính CFA Level I. Chọn một bài rồi bấm theo phím đang sáng, không cần có máy thật.`;
nav.innerHTML = MON.map((m) => `<a href="#${m.id}">${esc(m.ten)}</a>`).join("");
let dangXem = null; const cuon = { may: 0, cot: 0 };
function xemPhan(p) {
  if (rong.matches) return;
  const cu = document.body.dataset.xem; if (cu !== p) { cuon[cu] = scrollY; document.body.dataset.xem = p; scrollTo(0, cuon[p]); }
  for (const b of document.querySelectorAll(".duoi [data-xem]")) b.setAttribute("aria-pressed", String(b.dataset.xem === p));
}
function xem(id, dau) {
  const m = D.mons.find((x) => x.id === id);
  if (dangXem !== id) { chinh.innerHTML = m ? trangMon(m) : trangDau(); dangXem = id; }
  for (const a of nav.children) if (a.hash === "#" + id) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  const a = $("[aria-current]", nav); if (a) nav.scrollLeft = a.offsetLeft - 40;
  kho.set("mon", id); if (dau) { if (rong.matches) scrollTo(0, 0); cuon.cot = 0; }
}
function theoHash(lanDau) {
  let h = ""; try { h = decodeURIComponent(location.hash.slice(1)); } catch { /* địa chỉ hỏng: coi như không có */ }
  if (tim.value && !lanDau) { tim.value = ""; dangXem = null; }
  if (h === "gop-y") { xem(kho.get("mon") ?? "bat-dau"); return D.ch.gopY && moGop(""); }
  if (h === "may" || !h) { const n = kho.get("mon"); xem(MON.some((m) => m.id === n) ? n : "bat-dau"); if (h) xemPhan("may"); return; }
  xemPhan("cot");
  if (MON.some((m) => m.id === h)) { xem(h, true); scrollTo(0, 0); return; }
  // một dạng có thể nằm ở nhiều môn: mở đúng module gốc của nó
  const ma = THEO_HASH[h], mod = ma ? ma.split("/")[0] : h, mon = D.mons.find((m) => m.mods.some((d) => d[0] === mod));
  xem(mon ? mon.id : "bat-dau");
  const d = ma ? $(`details[data-ma="${CSS.escape(ma)}"]`) : null;
  if (d) d.open = true;
  (d || document.getElementById(h) || chinh).scrollIntoView();
}
addEventListener("hashchange", () => theoHash(false));
tim.addEventListener("input", () => { clearTimeout(doiMau); doiMau = setTimeout(() => { const q = tim.value.trim(); if (q.length < 2) { if (dangXem === "tim") { dangXem = null; xem(kho.get("mon") ?? "bat-dau", true); } return; } chinh.innerHTML = trangTim(q); dangXem = "tim"; scrollTo(0, 0); for (const a of nav.children) a.removeAttribute("aria-current"); }, 120); });

// ---------------------------------------------------------------- góp ý
const LOAI = [["khac-so", "Máy thật ra số khác"], ["kho-hieu", "Khó hiểu"], ["thieu", "Thiếu dạng bài"], ["loi", "Lỗi của trang"], ["y-khac", "Ý khác"]];
const gop = $("#gop"), nd = $("#gop-nd"); let gopMa = "";
$("#gop-loai").innerHTML = LOAI.map(([v, t], i) => `<label><input type="radio" name="loai" value="${v}"${i ? "" : " checked"}><span>${esc(t)}</span></label>`).join("");
const trangThai = () => { const d = may.man(); return `Kiểu ${may.m.method}, ${may.m.dec} số lẻ, P/Y ${may.m.tvm.PY}. Màn hình: ${`${d.nhan} ${d.chu}`.trim()}. Vừa bấm: ${may.daBam() || "chưa bấm gì"}`; };
const tenBai = (ma) => (D.dang[ma] ? `${D.o[ma]} · ${D.dang[ma].t}` : "");
function soan() {
  const loai = LOAI.find(([v]) => v === $("input[name=loai]:checked", gop).value)[1];
  return { loai, bai: tenBai(gopMa), noi: nd.value.trim(), may: $("#gop-may").checked ? trangThai() : "" };
}
/** Đúng trang chính thì gửi thẳng được; bản tải về máy hay bản chép ở nơi khác thì trỏ về trang chính */
const GUI_DUOC = !!D.ch.gopY && location.href.startsWith(D.ch.trang);
if (!D.ch.gopY) document.body.classList.add("khong-gop"); // bản tự dựng không có nơi nhận góp ý
const LY_DO = { nhieu: "Bạn vừa gửi nhiều góp ý liền nhau. Đợi khoảng 10 phút rồi gửi tiếp, nháp vẫn còn ở đây.", day: "Hôm nay đã nhận đủ số góp ý. Mai bạn gửi lại giúp, nháp vẫn còn ở đây.", dai: "Góp ý dài quá, rút gọn lại rồi gửi.", mang: "Chưa gửi được: máy chủ không trả lời. Kiểm tra mạng rồi bấm gửi lại, nháp vẫn còn ở đây." };
let dangGui = false, daGui = false, maGui = "";
const sinhMa = () => [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, "0")).join("");
const bao = (chu, loai = "") => { const p = $("#gop-bao"); p.className = `gop-bao ${loai}`; p.textContent = chu; };
async function guiGop() {
  const g = soan(); if (dangGui || g.noi.length < 5) return;
  dangGui = nd.readOnly = true; maGui ||= sinhMa(); veGop(); bao("Đang gửi…"); // khoá ô chữ: gõ thêm lúc này thì không kịp gửi mà lại bị xoá
  const huy = new AbortController(), hen = setTimeout(() => huy.abort(), 15000); let ly = "";
  try {
    // text/plain: trình duyệt gửi một lượt, không phải hỏi trước
    const r = await fetch(D.ch.gopY, { method: "POST", mode: "cors", credentials: "omit", referrerPolicy: "no-referrer", headers: { "content-type": "text/plain;charset=UTF-8" }, signal: huy.signal,
      body: JSON.stringify({ id: maGui, loai: $("input[name=loai]:checked", gop).value, bai: gopMa, noi: g.noi, may: g.may, ban: D.ch.ban, trang_web: $("#gop-web").value }) });
    const t = await r.json().catch(() => ({})); if (!r.ok || !t.ok) ly = t.ly_do ?? "mang";
  } catch { ly = "mang"; }
  clearTimeout(hen); dangGui = nd.readOnly = false;
  if (ly) { veGop(); bao(LY_DO[ly] ?? LY_DO.mang, "loi"); $("#gop-chep").hidden = false; return; }
  maGui = ""; daGui = true; nd.value = ""; kho.set("nhap", ""); veGop(); $("#gop-xong").focus();
}
function veGop() {
  const g = soan(), du = g.noi.length >= 5;
  $("#gop-f").classList.toggle("da-gui", daGui); if (daGui) return;
  $("#gop-dem").textContent = `${nd.value.length}/1000`;
  $("#gop-tt").textContent = $("#gop-may").checked ? trangThai() : "";
  const b = $("#gop-bai"); b.hidden = !gopMa; b.replaceChildren();
  if (gopMa) { const s = document.createElement("span"); s.textContent = `Về: ${tenBai(gopMa)}`; const x = document.createElement("button"); x.type = "button"; x.textContent = "Bỏ"; x.dataset.boBai = "1"; b.append(s, x); }
  const n = $("#gop-gui"); n.hidden = !GUI_DUOC; n.disabled = !du || dangGui; n.textContent = dangGui ? "Đang gửi…" : "Gửi góp ý";
  $("#gop-chinh").hidden = GUI_DUOC; $("#gop-chep").hidden = GUI_DUOC; $("#gop-chep").disabled = !du;
  bao(GUI_DUOC ? "" : "Bản này không nằm ở trang chính nên không gửi trực tiếp được. Chép nội dung rồi dán vào ô góp ý ở trang chính.");
}
function moGop(ma, loai) {
  const cu = gopMa; gopMa = ma && D.dang[ma] ? ma : ""; if (gopMa !== cu) maGui = ""; if (loai) $(`input[value="${loai}"]`, gop).checked = true;
  if (!nd.value) nd.value = kho.get("nhap") ?? "";
  daGui = false; veGop(); if (!gop.open) gop.showModal(); gop.scrollTop = 0;
}
gop.addEventListener("input", () => { maGui = ""; kho.set("nhap", nd.value); veGop(); });
gop.addEventListener("click", async (e) => {
  if (e.target === gop) return gop.close();
  if (e.target.closest("[data-bo-bai]")) { gopMa = maGui = ""; return veGop(); }
  if (e.target.id === "gop-nua") { daGui = false; veGop(); return nd.focus(); }
  if (e.target.id === "gop-chep") {
    const g = soan(), chuGop = [`[${g.loai}]`, g.bai && `Bài: ${g.bai}`, g.noi, g.may && `Máy: ${g.may}`].filter(Boolean).join("\n");
    try { await navigator.clipboard.writeText(chuGop); bao("Đã chép nội dung góp ý."); } catch { nd.select(); bao("Trình duyệt không cho chép tự động. Chữ ở ô Nội dung đã được chọn, bạn tự chép."); }
  }
});
$("#gop-f").addEventListener("submit", (e) => { if (e.submitter?.value === "dong") return; e.preventDefault(); if (GUI_DUOC) guiGop(); });

// ---------------------------------------------------------------- chạm
chinh.addEventListener("toggle", (e) => { const d = e.target; if (d.matches?.("details[data-ma]") && d.open && !$(".ruot", d)) { d.insertAdjacentHTML("beforeend", ruot(d.dataset.ma)); chamDuoc(d, ".buoc > li"); dongBo(); } }, true);
document.addEventListener("click", (e) => {
  const c = (s) => e.target.closest(s); let t;
  if (e.detail && !gop.open) c("button, a, summary")?.blur(); // bấm chuột xong thì rời nút: Enter, phím cách kế tiếp là của máy tính, không phải bấm lại nút đó
  if ((t = c("[data-m]"))) return bam(t.dataset.m);
  if ((t = c("[data-p]"))) return chiPhim(t.dataset.p);
  if ((t = c("[data-lam]"))) return LAM[t.dataset.lam]();
  if ((t = c("[data-thu]"))) return moBai(t.dataset.thu);
  if ((t = c("[data-gop]"))) return moGop(t.dataset.gop, t.dataset.loai);
  if (c("[data-mau]")) return doiGiaoDien();
  if ((t = c(".duoi [data-xem]"))) return xemPhan(t.dataset.xem);
  if ((t = c(".buoc > li"))) { const ma = t.parentNode.dataset.ma, n = Number(t.dataset.i) + 1; if (maBai !== ma) moBai(ma, { chuyen: false }); chay++; const ok = bai.toi(n); nhac(ok ? "" : "Màn hình ra khác bài. Bấm «Làm lại».", !ok); ve(); }
});
rong.addEventListener("change", () => xemPhan(document.body.dataset.xem));

theoHash(true);
{ // mở bằng đường dẫn tới một dạng: máy nạp sẵn dạng đó; không thì bài mở đầu
  const ma = THEO_HASH[location.hash.slice(1)];
  moBai(ma ?? "thao-tac/tvm", { chuyen: false });
  if (!location.hash) xemPhan("may");
  nhac(`Bấm phím đang sáng để làm bài ${ma ? "này" : "đầu tiên"}.`); ve();
}
