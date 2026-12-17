// Nơi nhận góp ý: chạy chính hàm máy chủ trên SQLite trong bộ nhớ (node:sqlite) thay cho D1.
import fs from "node:fs";
import * as mayChu from "../gop-y/functions/api/gop-y.js";
import { d1 } from "./d1-gia.mjs";

let ok = 0, bad = 0;
const T = (ten, want, got) => { if (JSON.stringify(want) === JSON.stringify(got)) ok++; else { bad++; console.log(`  ĐỎ  ${ten}: cần ${JSON.stringify(want)}, ra ${JSON.stringify(got)}`); } };
const GOC = "https://ngiahy.github.io", { GIOI_HAN, gotChu, nguoi, onRequest, soat } = mayChu;
T("0. có hàm đúng tên Cloudflare gọi", "function", typeof onRequest);
let so = 0;
const mau = (o = {}) => ({ id: `thu-${String(++so).padStart(16, "0")}`, loai: "y-khac", bai: "fixed-6/semi", noi: "Máy rất tiện, xin thêm chế độ tối.", may: "Kiểu Chn", ban: "1.0", ...o });
const gui = async (k, than, o = {}) => {
  const cach = o.cach ?? "POST";
  const r = await onRequest({
    request: new Request("https://x.pages.dev/api/gop-y", { method: cach, headers: { ...(o.goc === null ? {} : { origin: o.goc ?? GOC }), "cf-connecting-ip": o.ip ?? "203.0.113.7", ...(o.dau ?? {}) }, ...(cach === "POST" ? { body: typeof than === "string" ? than : JSON.stringify(than) } : {}) }),
    env: { DB: k.DB, GOC: o.env ?? GOC }, gio: o.gio ?? Date.UTC(2026, 11, 17, 8, 0, 0),
  });
  return { ma: r.status, than: r.status === 204 ? null : await r.json(), dau: r.headers };
};
const dong = (k) => k.db.prepare("SELECT * FROM gop_y ORDER BY luc, id").all();

// ---- nhận và lưu
{
  const k = d1(), m = mau(), r = await gui(k, m), d = dong(k);
  T("1. nhận", [201, { ok: true }], [r.ma, r.than]);
  T("1b. lưu đúng một dòng, đúng chữ, giờ máy chủ", [1, m.noi, m.bai, m.loai, "2026-12-17T08:00:00.000Z"], [d.length, d[0].noi, d[0].bai, d[0].loai, d[0].luc]);
  T("1c. cho đúng trang gọi", GOC, r.dau.get("access-control-allow-origin")); T("1d. không cho lưu đệm", "no-store", r.dau.get("cache-control")); T("1e. không đặt cookie", null, r.dau.get("set-cookie"));
  const truoc = k.ghi.n; let r2; for (let i = 0; i < 30; i++) r2 = await gui(k, m);
  T("2. gửi lại cùng mã 30 lần: vẫn một dòng, vẫn báo đã nhận, không ghi thêm, không tính vào nhịp", [1, 201, truoc], [dong(k).length, r2.ma, k.ghi.n]);
}
// ---- không giữ địa chỉ IP
{
  const k = d1(); await gui(k, mau(), { ip: "198.51.100.23" });
  const bang = (t) => k.db.prepare(`SELECT * FROM ${t}`).all(), khoaNgay = () => bang("nhip").map((x) => x.khoa).filter((x) => x.startsWith("n|"));
  T("3. không chỗ nào trong cơ sở dữ liệu có địa chỉ IP", false, JSON.stringify([bang("gop_y"), bang("nhip"), bang("muoi")]).includes("198.51.100"));
  const [a] = khoaNgay(); await gui(k, mau(), { ip: "198.51.100.23", gio: Date.UTC(2026, 11, 20) }); const b = khoaNgay();
  T("3b. ngày khác: mã băm khác, dấu cũ đã xoá", [1, false], [b.length, b[0].split("|")[1] === a.split("|")[1]]);
  T("3c. chuỗi trộn cũ đã xoá", 1, bang("muoi").length); T("3d. góp ý cũ còn nguyên", 2, dong(k).length);
}
// ---- nhịp gửi
{
  const k = d1(); let r; for (let i = 0; i < GIOI_HAN.moi10Phut; i++) r = await gui(k, mau());
  T("4. đủ số lượt trong 10 phút vẫn nhận", 201, r.ma);
  const truoc = k.ghi.n; r = await gui(k, mau());
  T("4b. quá nhịp: từ chối, nói lý do, trang gọi đọc được", [429, "nhieu", GOC], [r.ma, r.than.ly_do, r.dau.get("access-control-allow-origin")]); T("4c. bị từ chối thì không ghi gì vào cơ sở dữ liệu", truoc, k.ghi.n);
  T("4d. người khác vẫn gửi được", 201, (await gui(k, mau(), { ip: "203.0.113.8" })).ma); T("4e. 10 phút sau gửi lại được", 201, (await gui(k, mau(), { gio: Date.UTC(2026, 11, 17, 8, 11) })).ma);
}
{ // các lượt cùng lúc đều đếm xong rồi mới ghi, như máy chủ thật
  const k = d1({ tre: 20 }), r = await Promise.all(Array.from({ length: 40 }, () => gui(k, mau())));
  T("4f. 40 lượt gửi cùng lúc: nhận đúng bằng trần, lưu đúng bằng số đã báo nhận", [GIOI_HAN.moi10Phut, GIOI_HAN.moi10Phut], [dong(k).length, r.filter((x) => x.ma === 201).length]);
  T("4g. các lượt kia được báo đúng lý do", true, r.every((x) => x.ma === 201 || x.than.ly_do === "nhieu"));
  const k2 = d1({ tre: 20 }), m = mau(), r2 = await Promise.all(Array.from({ length: 5 }, () => gui(k2, m)));
  T("4h. bấm gửi dồn cùng một góp ý: một dòng, lượt nào cũng báo đã nhận", [1, true], [dong(k2).length, r2.every((x) => x.ma === 201)]);
  const k3 = d1({ tre: 20 }), r3 = await Promise.all(Array.from({ length: GIOI_HAN.caNgay + 60 }, (_, i) => gui(k3, mau(), { ip: `10.1.${i >> 8}.${i & 255}` })));
  T("4i. cả đám đông cùng lúc: không vượt trần cả ngày", [GIOI_HAN.caNgay, GIOI_HAN.caNgay, 60], [dong(k3).length, r3.filter((x) => x.ma === 201).length, r3.filter((x) => x.than.ly_do === "day").length]);
}
{ // một người dội cùng lúc nhiều hơn cả trần của một ngày: chỉ tính phần trong nhịp của họ, người khác vẫn gửi được
  const k = d1({ tre: 20 }); await Promise.all(Array.from({ length: GIOI_HAN.caNgay + 100 }, () => gui(k, mau())));
  const rieng = dong(k).length, khac = await gui(k, mau(), { ip: "198.51.100.9" });
  T("4k. một người gửi dồn không khoá được phần của người khác", [GIOI_HAN.moi10Phut, 201, GIOI_HAN.moi10Phut + 1], [rieng, khac.ma, dong(k).length]);
}
{ const k = d1(); let n = 0; for (let i = 0; i < 40; i++) n += (await gui(k, mau(), { gio: Date.UTC(2026, 11, 17, 0, 11 * i) })).ma === 201; T("5. một người một ngày", GIOI_HAN.moiNgay, n); }
{
  const k = d1(); let n = 0; for (let i = 0; i < GIOI_HAN.caNgay + 20; i++) n += (await gui(k, mau(), { ip: `10.${i >> 8}.${i & 255}.1` })).ma === 201;
  T("6. cả ngày có trần", GIOI_HAN.caNgay, n); const truoc = k.ghi.n, r = await gui(k, mau(), { ip: "10.9.9.9" });
  T("6b. chạm trần: từ chối và không ghi", [429, "day", truoc], [r.ma, r.than.ly_do, k.ghi.n]);
}
{ // đổi địa chỉ IPv6 trong cùng khối /64 không né được nhịp; khai độ dài lớn thì dừng ngay, không khai thì dừng khi đọc quá trần
  const k = d1(); let n = 0; for (let i = 0; i < 12; i++) n += (await gui(k, mau(), { ip: `2001:db8:7:9::${(i + 1).toString(16)}` })).ma === 201; T("5b. đổi địa chỉ trong cùng khối IPv6 vẫn tính là một người", GIOI_HAN.moi10Phut, n);
  const r = await gui(k, mau(), { ip: "198.51.100.9", dau: { "content-length": String(GIOI_HAN.than + 1) } }); T("5c. tự khai thân dài quá trần: từ chối trước khi đọc", [413, "dai"], [r.ma, r.than.ly_do]);
  let doc = 0; const dong2 = new ReadableStream({ pull(c) { doc += 1024; if (doc > 1 << 20) c.close(); else c.enqueue(new Uint8Array(1024).fill(120)); } });
  const t = await onRequest({ request: new Request("https://x.pages.dev/api/gop-y", { method: "POST", headers: { origin: GOC, "cf-connecting-ip": "198.51.100.9" }, body: dong2, duplex: "half" }), env: { DB: k.DB, GOC } });
  T("5d. thân gửi nhỏ giọt không khai độ dài: dừng ở trần, không đọc tiếp", [413, true], [t.status, doc <= GIOI_HAN.than + 4096]);
}
T("7. IPv6 cùng khối /64 là một người", true, nguoi("2001:db8:1:2:aaaa::1") === nguoi("2001:0db8:0001:0002:ffff:1:2:3")); T("7b. khác khối là người khác", false, nguoi("2001:db8:1:2::1") === nguoi("2001:db8:1:3::1")); T("7c. IPv4 giữ nguyên", "203.0.113.7", nguoi("203.0.113.7"));
// ---- từ chối
{
  const k = d1();
  for (const [ten, than, o, ma, ly] of [
    ["trang lạ", mau(), { goc: "https://evil.example" }, 403, "nguon"], ["không rõ nguồn", mau(), { goc: null }, 403, "nguon"], ["tên miền gần giống", mau(), { goc: "https://ngiahy.github.io.evil.example" }, 403, "nguon"], ["nguồn null (mở từ đĩa)", mau(), { goc: "null" }, 403, "nguon"],
    ["GET", null, { cach: "GET" }, 405, "cach"], ["không phải JSON", "xin chào", {}, 400, "dang"], ["JSON là mảng", [], {}, 400, "noi-dung"], ["null", "null", {}, 400, "noi-dung"], ["thiếu nội dung", mau({ noi: "   " }), {}, 400, "noi-dung"], ["nội dung không phải chữ", mau({ noi: { a: 1 } }), {}, 400, "noi-dung"], ["loại lạ", mau({ loai: "admin" }), {}, 400, "noi-dung"], ["loại là mảng", mau({ loai: ["loi"] }), {}, 400, "noi-dung"], ["mã hỏng", mau({ id: "x" }), {}, 400, "noi-dung"], ["mã là mảng", mau({ id: ["thu-0000000000000000"] }), {}, 400, "noi-dung"], ["mã có ký tự lạ", mau({ id: "'; DROP TABLE gop_y; --" }), {}, 400, "noi-dung"], ["quá dài", "x".repeat(GIOI_HAN.than + 1), {}, 413, "dai"],
  ]) { const r = await gui(k, than, o); T(`8. ${ten}`, [ma, ly], [r.ma, r.than.ly_do]); T(`8. ${ten}: ${ma === 403 ? "không mở cho trang đó đọc" : "trang gọi đọc được lý do"}`, ma === 403 ? null : GOC, r.dau.get("access-control-allow-origin")); }
  T("8b. không lượt nào ở trên để lại dòng, cũng không ghi gì", [0, 0], [dong(k).length, k.ghi.n]); T("8c. không cấu hình trang nào thì không nhận ai", 403, (await gui(k, mau(), { env: "" })).ma);
  const r = await gui(k, null, { cach: "OPTIONS" }); T("9. trình duyệt hỏi trước (OPTIONS)", [204, "POST"], [r.ma, r.dau.get("access-control-allow-methods")]);
  const bay = await gui(k, mau({ trang_web: "http://spam.example" })); T("10. ô bẫy: máy điền thì nhận cho xong mà không lưu", [201, 0], [bay.ma, dong(k).length]);
}
// ---- chữ được lưu nguyên, không thành lệnh
{
  const k = d1(), doc = "'); DROP TABLE gop_y;-- <script>alert(1)</script>\nđúng là PV = −953,07?"; await gui(k, mau({ noi: doc, bai: "../../x", may: "a\nb", ban: "<b>" })); const d = dong(k)[0];
  T("11. chữ lạ lưu nguyên văn, bảng còn", doc, d.noi); T("11b. mã bài, phiên bản sai dạng thì bỏ trống; trạng thái máy một dòng", ["", "", "a b"], [d.bai, d.ban, d.may]);
  const an = (...m) => m.map((x) => String.fromCodePoint(x)).join(""); // ký tự không thấy được: viết bằng số cho rõ
  T("12. bỏ ký tự điều khiển, ký tự đảo chiều chữ, chữ ẩn; giữ xuống dòng", "ab c\nd\ne f", gotChu(`a${an(0, 0x1b, 0x9b)}b${an(0x202e)}\tc\r\nd${an(0x2028)}e${an(0x200b, 0xfeff, 0xe0041, 0xe0042)} ${an(0xd800)}f`, 99));
  T("12b. tiếng Việt, emoji, dấu trừ dài giữ nguyên", "Tỷ suất −5,2 % 👍 ổn", gotChu("Tỷ suất −5,2 % 👍 ổn", 99));
  T("12c. cắt ở trần", GIOI_HAN.noi, soat(mau({ noi: "x".repeat(5000) })).noi.length); T("12d. cắt không làm đôi một emoji", "x".repeat(9), gotChu("x".repeat(9) + "👍", 10));
}
{
  const cu = console.error, so = []; console.error = (...a) => so.push(a.map(String).join(" "));
  const r = await gui({ DB: { prepare: () => { throw new Error("D1 hỏng: bí mật"); } } }, mau({ noi: "chuyện riêng của người gửi" }), { ip: "198.51.100.77" }); console.error = cu;
  T("13. cơ sở dữ liệu hỏng: báo chung chung, không lộ chi tiết, trang gọi đọc được", [503, { ok: false, ly_do: "may-chu" }, GOC], [r.ma, r.than, r.dau.get("access-control-allow-origin")]);
  T("13b. nhật ký máy chủ có lỗi để sửa, không có lời người gửi, không có địa chỉ IP", [1, true, false], [so.length, /D1 hỏng/.test(so[0]), /chuyện riêng|198\.51/.test(so.join())]);
}
{ // người thật viết dài hết cỡ: lưu trọn, không bị cắt, không bị chê dài (mỗi chữ «ệ» là 3 byte)
  const k = d1(), noi = "ệ".repeat(GIOI_HAN.noi), tt = "ệ".repeat(GIOI_HAN.may), r = await gui(k, mau({ noi, may: tt })), d = dong(k)[0];
  T("14. viết hết cỡ bằng chữ có dấu: nhận và lưu đủ", [201, 1000, true, true], [r.ma, d?.noi.length, d?.noi === noi, d?.may === tt]);
  const khung = fs.readFileSync(new URL("../src/khung.html", import.meta.url), "utf8"), ma = fs.readFileSync(new URL("../src/trang.mjs", import.meta.url), "utf8");
  T("14b. ô chữ trên trang cho gõ đúng bằng mức máy chủ lưu, số đếm cũng vậy", [String(GIOI_HAN.noi), true], [/id="gop-nd"[^>]*maxlength="(\d+)"/.exec(khung)?.[1], ma.includes(`.length}/${GIOI_HAN.noi}`)]);
}
console.log(`góp ý: ${bad ? "ĐỎ" : "XANH"}, ${ok} đúng, ${bad} sai`);
process.exit(bad ? 1 : 0);
