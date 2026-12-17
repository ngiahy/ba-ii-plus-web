// Máy bấm được trên web (src/may.mjs): mọi dạng bài chạy từng phím ra đúng như trang hướng dẫn, và bấm
// tự do (bấm sai, bấm bừa) không làm hỏng máy.
//   node test/web.mjs
import { May, Bai, KEYBOARD, SECOND } from "../src/may.mjs";
import { duLieu } from "../src/du-lieu.mjs";

let ok = 0, bad = 0;
const T = (ten, want, got) => { if (want === got) ok++; else { bad++; console.log(`  ĐỎ  ${ten}: cần «${want}», ra «${got}»`); } };
const man = (m) => { const d = m.man(); return `${d.nhan} ${d.chu}`.trim(); };
const bam = (m, s) => { let r; for (const k of s.split(" ")) for (const c of /^[\d.]+$/.test(k) ? k : [k]) r = m.bam(c); return r; };

// ---- A. mọi dạng bài, từng phím, cả hai kiểu tính
const D = duLieu();
let buoc = 0, phim = 0;
for (const kieu of ["Chn", "AOS"]) for (const [ma, x] of Object.entries(D.dang)) {
  const m = new May({ kieu }), b = new Bai(x, m); let hong = "";
  for (let i = 0; !b.xong && i < 3000 && !hong; i++) { const k = b.ke(); if (k === null) { hong = `bước ${b.buoc + 1} không có phím nào`; break; } const r = b.bam(k); phim++; if (r.khop === false || !r.dung) hong = `bước ${b.buoc + (r.het ? 0 : 1)}: ${r.nhac ?? "màn hình ra " + man(m)}`; if (r.het) buoc++; }
  T(`A ${kieu} ${ma}`, "", hong || (b.xong ? "" : "không chạy hết"));
  // chạy thẳng tới hết, rồi lùi về giữa bài
  if (!hong) { const n = x.b.length; T(`A2 ${ma} chạy thẳng`, true, b.toi(n)); T(`A3 ${ma} lùi về bước 1`, true, b.toi(1) && b.buoc === 1); }
}
console.log(`  A. ${Object.keys(D.dang).length} dạng × 2 kiểu: ${buoc} bước, ${phim} phím`);
{ // phím sai không làm bài trôi
  const m = new May(), b = new Bai(D.dang["thao-tac/tvm"], m), k = b.ke();
  T("A4 phím sai bị bỏ qua", false, b.bam("7").dung); T("A4b vẫn chờ đúng phím cũ", k, b.ke());
}

// ---- B. bấm tự do
const F = (ten, want, keys, kieu) => { const m = new May({ kieu }); bam(m, keys); T(`B ${ten} «${keys}»`, want, man(m)); return m; };
F("máy đã đặt sẵn: 4 số lẻ", "0.0000", "2nd CPT");
F("cộng", "15.0000", "7 + 8 =");
F("đổi ý phép tính", "15.0000", "5 + × 3 =");
F("đổi ý phép tính, AOS", "−1.0000", "2 + 3 × - 6 =", "AOS");
F("Chn", "20.0000", "3 + 2 × 4 ="); F("AOS", "11.0000", "3 + 2 × 4 =", "AOS");
F("quên đóng ngoặc", "56.0000", "7 × ( 3 + 5 =");
F("STO rồi đổi ý", "0.0000", "5 STO CE|C CE|C");
F("CPT rồi gõ số", "7", "CPT 7");
F("bậc 11 chữ số: chữ thứ 11 bị bỏ", "1,234,567,890", "12345678901");
F("hai dấu chấm: dấu sau bị bỏ", "1.25", "1 . . 25");
F("TVM", "FV= 7,969.2404", "8 N 6 I/Y 5000 +|- PV CPT FV");
F("CE|C trong bảng: bỏ số đang gõ", "CFo 0.0000", "CF 12 CE|C");
F("CE|C lần hai: số cũ của ô", "CFo= 9.0000", "CF 9 ENTER 12 CE|C CE|C");
F("CE|C lần ba: ra khỏi bảng", "0.0000", "CF 9 ENTER 12 CE|C CE|C CE|C");
F("RESET về mặc định của máy", "RST 0.00", "2nd +|- ENTER");
F("RESET xong P/Y = 12", "P/Y= 12.00", "2nd +|- ENTER 2nd I/Y");
// ---- C. lỗi của máy
{ const m = new May(); let r = bam(m, "5 ÷ 0 ="); T("C1 chia cho 0", "Error 1", man(m)); T("C1b có lời giải thích", true, /Error 1: .+CE\|C/.test(r.nhac)); r = m.bam("7"); T("C2 khoá phím tới khi xoá lỗi", false, r.ok); T("C2b vẫn báo lỗi", "Error 1", man(m)); m.bam("CE|C"); T("C3 xoá lỗi", "0.0000", man(m)); bam(m, "2 + 3 ="); T("C4 dùng tiếp được", "5.0000", man(m)); }
{ const m = new May(); bam(m, "10 N 1000 PV 2000 FV CPT I/Y"); T("C5 quên dấu âm", "Error 5", man(m)); m.bam("CE|C"); bam(m, "1000 +|- PV CPT I/Y"); T("C6 sửa dấu rồi tính lại, số cũ còn", "I/Y= 7.1773", man(m)); }
{ const m = new May(); bam(m, "2nd 8 ↓"); T("C7 STAT chưa có số liệu", "Error 4", man(m)); m.bam("CE|C"); T("C8 về lại ô cũ trong bảng", "LIN", man(m)); }
// ---- D. đèn báo
const den = (keys) => { const m = new May(); bam(m, keys); return [...m.den()].sort().join(" "); };
T("D1 2nd", "2nd", den("2nd")); T("D2 tắt 2nd", "", den("2nd 2nd")); T("D3 CF dòng đầu", "ENTER ↑↓", den("CF")); T("D4 CF dòng sau", "DEL INS ENTER ↑↓", den("CF 5 ENTER ↓"));
T("D5 NPV", "COMPUTE ↑↓", den("NPV ↓")); T("D6 trả đầu kỳ", "BGN", den("2nd PMT 2nd ENTER 2nd CPT")); T("D7 chờ số sau STO", "STO", den("5 STO")); T("D8 YLD nhập hoặc tính", "COMPUTE ENTER ↑↓", den("2nd 9 ↓ ↓ ↓ ↓ ↓ ↓"));
// ---- E. phím đã bấm
{ const m = new May(); bam(m, "2nd FV 8 N 6 I/Y 5000 +|- PV CPT FV"); T("E1 chép lại phím", "[CLR TVM] 8 N 6 I/Y 5000 +/− PV CPT FV", m.daBam()); }
// ---- F. bấm bừa: 400 lượt × 300 phím, không bao giờ ném lỗi, màn hình luôn đọc được, phím bị từ chối thì máy giữ nguyên
{
  let hat = 20261217; const rnd = () => ((hat = (hat * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
  const P = KEYBOARD.flat(); let nem = 0, doi = 0, dem = 0, kyla = 0;
  for (let v = 0; v < 400; v++) {
    const m = new May({ kieu: v % 2 ? "AOS" : "Chn", daDat: v % 3 !== 0 });
    for (let i = 0; i < 300; i++) {
      const k = P[Math.floor(rnd() * P.length)]; dem++;
      const truoc = JSON.stringify([m.man(), { ...m.m, second: false }]), hai = m.m.second;
      let r; try { r = m.bam(k); const d = m.man(); m.den(); m.daBam(); if (/NaN|undefined|Infinity/.test(d.nhan + d.chu)) { kyla++; if (kyla < 4) console.log("  lạ:", m.daBam(40), "→", d); } } catch (e) { nem++; if (nem < 4) console.log("  ném:", m.daBam(40), k, e.message); break; }
      if (!r.ok && JSON.stringify([m.man(), { ...m.m, second: false }]) !== truoc) { doi++; if (doi < 4) console.log("  đổi trạng thái:", m.daBam(30), hai ? "2nd" : "", k, r.nhac); }
    }
  }
  T("F1 không lượt nào ném lỗi", 0, nem); T("F2 phím bị từ chối thì máy không đổi", 0, doi); T("F3 màn hình không có NaN", 0, kyla); console.log(`  F. ${dem} phím bấm bừa`);
}
console.log(`máy trên web: ${bad ? "ĐỎ" : "XANH"}, ${ok} đúng, ${bad} sai`);
process.exit(bad ? 1 : 0);
