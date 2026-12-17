// Kiểm máy BA II Plus giả lập bằng CHÍNH các ví dụ có đáp số in trong sách hướng dẫn của TI (bản 2002).
//   node test/may.mjs
// Sách TI dùng mặc định DEC = 2, P/Y = 12 nên máy ở đây mở với đúng hai giá trị đó.
import { BA2, run } from "../src/ba2.mjs";

let ok = 0, bad = 0;
const T = (name, want, got) => {
  if (want === got) { ok++; return; }
  bad++; console.log(`  ĐỎ  ${name}: sách TI «${want}», máy giả lập «${got}»`);
};
const mk = (o = {}) => new BA2({ dec: 2, py: 12, ...o });
const show = (m) => { const d = m.display(); return (d.label + " " + d.text).trim(); };
/** chạy chuỗi, so màn hình */
const C = (page, want, keys, o) => {
  let got; const m = mk(o);
  try { run(m, keys); got = show(m); } catch (e) { got = e.message; }
  T(`tr.${page} «${keys}»`, want, got); return m;
};

// ---- số học (tr. 13–20)
C(13, "10.00", "6 + 4 =");
C(13, "2.00", "6 - 4 =");
C(13, "24.00", "6 × 4 =");
C(13, "1.50", "6 ÷ 4 =");
C(13, "3.95", "3 y^x 1.25 =");
C(13, "56.00", "7 × ( 3 + 5 ) =");
C(13, "18.12", "453 × 4 % =");
C(13, "56.00", "14 ÷ 25 % =");
C(13, "34.86", "498 + 7 %");
C(13, "532.86", "498 + 7 % =");
C(13, "7.00", "69.99 - 10 %");
C(13, "62.99", "69.99 - 10 % =");
C(13, "39.69", "6.3 x²");
C(13, "2,598,960.00", "52 nCr 5 =");
C(13, "336.00", "8 nPr 3 =");
C(14, "3.94", "15.5 √x");
C(14, "0.31", "3.2 1/x");
C(14, "120.00", "5 x!");
C(14, "5.32", "203.45 LN");
C(14, "2.00", "0.69315 e^x");
C(14, "0.67", "2 ÷ 3 = ROUND");
C(10, "20.00", "3 + 2 × 4 =", { method: "Chn" });
C(10, "11.00", "3 + 2 × 4 =", { method: "AOS" });
C(16, "3,000.00", "3 × 10 y^x 3 =", { method: "AOS" });
C(12, "3,703.68", "3 × 1234.86 → → 56 =");
C(20, "16.00", "3 + 1 = 2 y^x ANS =");
C(43, "843.33", "110 ÷ 15 % = + 110 =");

// ---- TVM (tr. 36–56)
C(36, "I/Y= 8.50", "30 xP/Y N 75000 PV 576.69 +/- PMT CPT I/Y");
C(37, "PMT= -576.69", "30 xP/Y N 8.5 I/Y 75000 PV CPT PMT");
C(37, "PMT= -1,732.71", "30 xP/Y N 8.5 I/Y 75000 PV CPT PMT P/Y 4 ENTER QUIT 30 xP/Y N CPT PMT");
C(38, "FV= 13,266.49", "P/Y 1 ENTER QUIT 20 N 5 I/Y 5000 +/- PV CPT FV");
C(39, "PV= -3,768.89", "P/Y 1 ENTER QUIT 20 N 5 I/Y 10000 FV CPT PV");
C(41, "PV= 122,891.34", "P/Y 1 ENTER QUIT 10 N 10 I/Y 20000 +/- PMT CPT PV");
C(41, "PV= 135,180.48", "P/Y 1 ENTER QUIT 10 N 10 I/Y 20000 +/- PMT CPT PV BGN SET>BGN QUIT CPT PV");
C(47, "PV= 138,779.22", "P/Y 1 ENTER BGN SET>BGN QUIT 5 N 15 I/Y 36000 +/- PMT CPT PV");
C(45, "171.23", "P/Y 1 ENTER QUIT 10 I/Y 5000 +/- FV 1 N CPT PV STO 1 7000 +/- FV 2 N CPT PV STO + 1 8000 +/- FV 3 N CPT PV STO + 1 10000 +/- FV 4 N CPT PV STO + 1 RCL 1 - 23000 =");
C(50, "I/Y= 12.37", "P/Y 2 ENTER QUIT 13 N 852.5 +/- PV 9 % ÷ 2 × 1000 = PMT 1000 FV CPT I/Y");
C(50, "EFF= 12.75", "P/Y 2 ENTER QUIT 13 N 852.5 +/- PV 45 PMT 1000 FV CPT I/Y STO 1 ICONV CLR_WORK RCL 1 ENTER ↓ ↓ 2 ENTER ↑ CPT");
C(53, "PMT= -143.92", "P/Y ↓ 4 ENTER BGN SET>BGN QUIT 10 xP/Y N 7 I/Y 25000 FV CPT PMT"); // trả đầu tháng, ghép lãi theo quý
C(51, "FV= 111,438.31", "BGN SET>BGN QUIT 20 xP/Y N 7.5 I/Y 200 +/- PMT CPT FV");
// ---- AMORT (tr. 54–56)
{
  const pre = "30 xP/Y N 9.125 I/Y 120000 PV CPT PMT AMORT ↓ 9 ENTER";
  C(54, "PMT= -976.36", "30 xP/Y N 9.125 I/Y 120000 PV CPT PMT");
  C(55, "BAL= 119,407.46", pre + " ↓");
  C(55, "PRN= -592.54", pre + " ↓ ↓");
  C(55, "INT= -8,194.70", pre + " ↓ ↓ ↓");
  C(55, "BAL= 118,551.85", pre + " ↓ ↓ ↓ ↓ 10 ENTER ↓ 21 ENTER ↓");
  C(55, "PRN= -855.61", pre + " ↓ ↓ ↓ ↓ 10 ENTER ↓ 21 ENTER ↓ ↓");
  C(55, "INT= -10,860.71", pre + " ↓ ↓ ↓ ↓ 10 ENTER ↓ 21 ENTER ↓ ↓ ↓");
  const nam3 = pre + " ↓ ↓ ↓ ↓ 10 ENTER ↓ 21 ENTER ↓ ↓ ↓ ↓ CPT"; // CPT ở P1: sang 12 kỳ kế tiếp
  C(55, "P1= 22.00", nam3); C(55, "P2= 33.00", nam3 + " ↓"); C(55, "BAL= 117,614.86", nam3 + " ↓ ↓"); C(55, "PRN= -936.99", nam3 + " ↓ ↓ ↓"); C(55, "INT= -10,779.33", nam3 + " ↓ ↓ ↓ ↓");
  C(56, "BAL= 79,190.83", "30 xP/Y N 10 I/Y 82000 PV CPT PMT AMORT ↓ 60 ENTER ↓");
  C(56, "INT= -40,367.43", "30 xP/Y N 10 I/Y 82000 PV CPT PMT AMORT ↓ 60 ENTER ↓ ↓ ↓");
  const canada = "P/Y ↓ 2 ENTER QUIT 20 xP/Y N 13 I/Y 60000 PV CPT PMT"; // trả hằng tháng, ghép lãi nửa năm
  C(57, "PMT= -688.52", canada); C(57, "BAL= 55,389.85", canada + " AMORT ↓ 5 xP/Y ENTER ↓");
}
// ---- CF (tr. 67–69)
{
  const a = "CF 7000 +/- ENTER ↓ 3000 ENTER ↓ ↓ 5000 ENTER ↓ 4 ENTER ↓ 4000 ENTER ↓";
  C(67, "F03= 1.00", a);
  const b = a + " ↑ DEL ↑ ↑ INS 4000 ENTER ↓";
  C(68, "C03= 0.00", a + " ↑ DEL");
  C(68, "F02= 1.00", b);
  C(68, "F03= 4.00", b + " ↓ ↓");
  C(69, "NPV= 7,266.44", b + " ↓ ↓ NPV 20 ENTER ↓ CPT");
  C(69, "IRR= 52.71", b + " IRR CPT");
}
{ // tiền thuê theo mùa, trả đầu tháng (tr. 70–72): NPV cất vào ô nhớ rồi đổi ra khoản trả đều
  const a = "CF ↓ ↓ 3 ENTER ↓ 5000 +/- ENTER ↓ 8 ENTER ↓ ↓ 3 ENTER ↓ 6000 +/- ENTER ↓ 9 ENTER ↓ ↓ 2 ENTER ↓ 7000 +/- ENTER ↓ 10 ENTER NPV 10 ÷ 12 = ENTER ↓ CPT";
  C(71, "NPV= -138,088.44", a.replace("CF ↓ ↓ 3 ENTER", "CF ↓ 0 ENTER ↓ 3 ENTER").replace("8 ENTER ↓ ↓ 3 ENTER", "8 ENTER ↓ 0 ENTER ↓ 3 ENTER").replace("9 ENTER ↓ ↓ 2 ENTER", "9 ENTER ↓ 0 ENTER ↓ 2 ENTER"));
  C(72, "PMT= -4,418.90", "BGN SET>BGN QUIT 138088.44 PV 10 I/Y 36 N CPT PMT");
}
// ---- BOND (tr. 79)
{
  const a = "BOND 6.1296 ENTER ↓ 7 ENTER ↓ 12.3197 ENTER ↓ ↓ SET>360 ↓ SET>2/Y ↓ 8 ENTER ↓ CPT";
  C(79, "SDT= 06-12-1996", "BOND 6.1296 ENTER");
  C(79, "PRI= 98.56", a);
  C(79, "AI= 3.15", a + " ↓");
}
// ---- STAT (tr. 95–98)
{
  const a = "DATA CLR_WORK 63 ENTER ↓ ↓ 69 ENTER ↓ 2 ENTER ↓ 71 ENTER ↓ ↓ 74 ENTER ↓ 3 ENTER ↓ 72 ENTER ↓ ↓ 66 ENTER ↓ ↓ 76 ENTER ↓ STAT CLR_WORK SET SET SET SET";
  C(96, "n= 10.00", a + " ↓");
  C(96, "x̄= 70.80", a + " ↓ ↓");
  C(96, "Sx= 4.08", a + " ↓ ↓ ↓");
  const b = "DATA CLR_WORK 7 ENTER ↓ 99000 ENTER ↓ 12 ENTER ↓ 152000 ENTER ↓ 4 ENTER ↓ 81000 ENTER ↓ 5 ENTER ↓ 98000 ENTER ↓ 11 ENTER ↓ 145000 ENTER ↓ 9 ENTER ↓ 112000 ENTER STAT CLR_WORK ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓";
  C(98, "a= 47,115.38", b);
  C(98, "b= 8,423.08", b + " ↓");
  C(98, "r= 0.96", b + " ↓ ↓");
  C(98, "Y'= 131,346.15", b + " ↓ ↓ ↓ 10 ENTER ↓ CPT");
  C(98, "X'= 8.06", b + " ↓ ↓ ↓ 10 ENTER ↓ CPT 115000 ENTER ↑ CPT");
}
// ---- các bảng khác (tr. 102–111)
C(102, "%CH= 6.38", "Δ% CLR_WORK 658 ENTER ↓ 700 ENTER ↓ CPT");
C(102, "NEW= 611.94", "Δ% CLR_WORK 658 ENTER ↓ 700 ENTER ↓ CPT 7 +/- ENTER ↑ CPT");
C(102, "%CH= 8.45", "Δ% CLR_WORK 500 ENTER ↓ 750 ENTER ↓ ↓ 5 ENTER ↑ CPT");
C(103, "%CH= 25.00", "Δ% CLR_WORK 100 ENTER ↓ 125 ENTER ↓ CPT");
C(105, "EFF= 15.87", "ICONV CLR_WORK 15 ENTER ↓ ↓ 4 ENTER ↑ CPT");
C(107, "DBD= 57.00", "DATE CLR_WORK 1.0496 ENTER ↓ 3.0196 ENTER ↓ ↓ SET>ACT ↑ CPT");
C(109, "CST= 100.00", "PROFIT CLR_WORK ↓ 125 ENTER ↓ 20 ENTER ↑ ↑ CPT");
C(111, "Q= 600.00", "BRKEVN CLR_WORK 3000 ENTER ↓ 15 ENTER ↓ 20 ENTER ↓ ↓ CPT");
// ---- DEPR (tr. 85–86)
{
  const a = "RESET ENTER DEPR SET SET SET ↓ 7 ENTER ↓ 5.5 ENTER ↓ 100000 ENTER ↓ ↓ ↓", b = "RESET ENTER DEPR ↓ 31.5 ENTER ↓ 3.5 ENTER ↓ 1000000 ENTER ↓ ↓ ↓", nam2 = " ↓ ↓ ↓ CPT ↓";
  C(85, "DBX= 200.00", "RESET ENTER DEPR SET SET SET");
  C(85, "DEP= 17,857.14", a); C(85, "RBV= 82,142.86", a + " ↓"); C(85, "RDV= 82,142.86", a + " ↓ ↓"); C(85, "YR= 2.00", a + " ↓ ↓ ↓ CPT");
  C(85, "DEP= 23,469.39", a + nam2); C(85, "RBV= 58,673.47", a + nam2 + " ↓"); C(85, "RDV= 58,673.47", a + nam2 + " ↓ ↓");
  C(86, "DEP= 25,132.28", b); C(86, "RBV= 974,867.72", b + " ↓"); C(86, "DEP= 31,746.03", b + nam2); C(86, "RDV= 943,121.69", b + nam2 + " ↓ ↓");
}
// ---- cài đặt (tr. 7–10)
C(7, "DEC= 4.0000", "FORMAT 4 ENTER");
C(10, "AOS", "FORMAT ↓ ↓ ↓ ↓ SET>AOS");
C(3, "RST 0.00", "RESET ENTER");
// ---- mã lỗi (tr. 125–126)
const E = (page, n, keys) => { let got = "không báo lỗi"; try { run(mk(), keys); } catch (e) { got = e.machine ? `Error ${e.machine}` : e.message; } T(`tr.${page} lỗi «${keys}»`, `Error ${n}`, got); };
E(126, 5, "P/Y 1 ENTER QUIT 10 N 1000 PV 2000 FV CPT I/Y"); // quên dấu âm
E(126, 5, "CF CLR_WORK 100 ENTER ↓ 200 ENTER IRR CPT");
E(125, 1, "5 ÷ 0 =");
E(125, 2, "5 +/- LN");
E(126, 6, "BOND 13.0196 ENTER");
// Error 4: số nhập ngoài khoảng cho phép
for (const k of ["AMORT 0 ENTER", "AMORT ↓ 10000 ENTER", "P/Y 0 ENTER", "P/Y ↓ 0 ENTER", "CF ↓ 5 ENTER ↓ 10000 ENTER", "BOND ↓ 1 +/- ENTER", "BOND ↓ ↓ ↓ 1 +/- ENTER", "BOND ↓ ↓ ↓ ↓ ↓ ↓ ↓ 0 ENTER",
  "DATE ↓ ↓ 40000 ENTER ↑ CPT", "DATE ↓ ↓ 9999999999 ENTER ↑ CPT", "DEPR SET SET 0 ENTER", "DEPR ↓ 0 ENTER", "DEPR ↓ ↓ 0 ENTER", "DEPR ↓ ↓ 13 ENTER", "DEPR ↓ ↓ ↓ 1 +/- ENTER", "DEPR ↓ ↓ ↓ ↓ 1 +/- ENTER",
  "DEPR ↓ ↓ ↓ ↓ ↓ 0 ENTER", "ICONV ↓ ↓ 0 ENTER", "FORMAT 10 ENTER", "FORMAT 1 +/- ENTER"]) E(126, 4, k);
// vừa trong khoảng thì nhận, và không có số nào làm máy đứng lâu
C(126, "P2= 9,999.00", "AMORT ↓ 9999 ENTER"); C(126, "M01= 12.50", "DEPR ↓ ↓ 12.5 ENTER"); C(126, "DEC= 9", "FORMAT 9 ENTER"); C(126, "DT2= 12-31-2049", "DATE ↓ ↓ 21550 ENTER ↑ CPT");
{ const t0 = performance.now(); C(54, "BAL= 0.00", "AMORT ↓ 9999 ENTER ↓"); C(112, "DEP= 0.00", "DEPR ↓ 5 ENTER ↓ ↓ 100 ENTER ↓ ↓ 9999 ENTER ↓"); const ms = performance.now() - t0; T("số lớn nhất cho phép vẫn ra ngay", true, ms < 500); }

// ---- strict phải bắt được chuỗi viết sai (ca âm)
const S = (why, keys) => { let got = "lọt"; try { run(mk(), keys); } catch (e) { got = /CHUỖI PHÍM SAI/.test(e.message) ? "bắt" : e.message; } T(`strict ${why} «${keys}»`, "bắt", got); };
S("quên = trước I/Y", "6 ÷ 2 I/Y");
S("quên ENTER trong CF", "CF 100 ↓");
S("quên QUIT trước CPT", "P/Y 1 ENTER CPT PV");
S("CLR TVM trong bảng", "CF CLR_TVM");
S("gõ số sau ngoặc", "( 3 + 5 ) 7");
S("đóng ngoặc thừa", "3 + 5 )");
S("nhân rồi mở ngoặc thiếu phép", "7 ( 3 + 5 ) =");
S("phím lạ", "FOO");

console.log(`máy giả lập: ${bad ? "ĐỎ" : "XANH"}, ${ok} đúng, ${bad} sai (mốc: ví dụ có đáp số in trong sách hướng dẫn của TI)`);
process.exit(bad ? 1 : 0);
