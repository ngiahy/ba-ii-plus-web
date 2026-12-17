// Soát trang đã dựng: chỉ chạy đúng mã của mình, chỉ gọi mạng tới nơi nhận góp ý, không nạp gì từ ngoài.
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { dungTrang, soatCauHinh } from "../dung.mjs";
import ch from "../cau-hinh.mjs";

let ok = 0, bad = 0;
const T = (ten, dk, them = "") => { if (dk) ok++; else { bad++; console.log(`  ĐỎ  ${ten}${them ? ` · ${them}` : ""}`); } };
const { html, D } = dungTrang();
const csp = html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)?.[1] ?? "";
const [dau = "", js = ""] = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]), sha = (s) => `'sha256-${createHash("sha256").update(s).digest("base64")}'`; // đoạn ngắn ở đầu trang, rồi mã chính
/** viết tay, cố ý không lấy từ dung.mjs: nới bất kỳ chỗ nào trong CSP là đỏ */
const CSP = (gopY) => `default-src 'none'; script-src ${sha(dau)} ${sha(js)}; style-src 'unsafe-inline'; img-src 'self' data:; connect-src ${gopY ? new URL(gopY).origin : "'none'"}; base-uri 'none'; form-action 'none'`;
T("1. CSP đứng trước mọi thẻ khác có thể chạy", html.indexOf("Content-Security-Policy") > 0 && html.indexOf("Content-Security-Policy") < html.indexOf("<style") && html.indexOf("Content-Security-Policy") < html.indexOf("<script"));
T("2. CSP chỉ cho chạy đúng hai đoạn mã này", js.length > 10000 && csp.includes(`script-src ${sha(dau)} ${sha(js)};`) && !/script-src[^;]*unsafe/.test(csp), csp);
T("2b. đoạn mã đầu trang chỉ áp giao diện đã chọn, đứng trước thân trang", dau === 'try{const m=localStorage.getItem("ba2w.mau");if(m==="light"||m==="dark")document.documentElement.dataset.theme=m}catch{}' && html.indexOf(dau) < html.indexOf("<body"), dau.slice(0, 200));
T("2c. khai trang có đủ hai giao diện, để trình duyệt trong app khác khỏi tự nhuộm tối", html.includes('<meta name="color-scheme" content="light dark">') && html.indexOf('name="color-scheme"') < html.indexOf("<style"));
{ const css = html.match(/<style>([\s\S]*?)<\/style>/)[1], [, may, nut] = css.match(/@media ?\(prefers-color-scheme: ?dark\)\{:root:not\(\[data-theme="?light"?\]\)\{([^{}]*)\}\}:root\[data-theme="?dark"?\]\{([^{}]*)\}/) ?? [];
  T("2d. tối theo máy và tối do bấm nút khai y hệt nhau, không chỗ nào khác có luật riêng", may?.length > 200 && may === nut && (css.match(/prefers-color-scheme/g) ?? []).length === 1 && (css.match(/data-theme/g) ?? []).length === 2, `${may?.length} ${nut?.length}`); }
T("3. CSP đúng từng chữ: chặn hết, chỉ mở đường tới nơi nhận góp ý", csp === CSP(ch.gopY), csp);
T("4. không có thuộc tính sự kiện trong HTML (CSP sẽ chặn)", !/<[a-z][^>]*\son[a-z]+=/i.test(html.replace(/<script[\s\S]*?<\/script>/g, "")) && !/\sonclick=/.test(js));
for (const [ten, r] of [["nạp tệp từ ngoài", /<(script|img|iframe|source|video|audio|object|embed)\b[^>]*\bsrc=/i], ["url( ) ngoài data:", /url\((?!["']?data:)/], ["XMLHttpRequest", /XMLHttpRequest/], ["sendBeacon", /sendBeacon/], ["WebSocket", /WebSocket|EventSource/], ["cookie", /document\.cookie/], ["eval", /\beval\(|new Function/], ["mã theo dõi", /google-analytics|gtag|googletagmanager|hotjar|clarity\.ms/i]]) { const m = html.match(r); T(`5. không có ${ten}`, !m, m?.[0].slice(0, 60)); }
{ const the = (r) => [...html.matchAll(r)].map((m) => m[0]), link = [...html.matchAll(/<link\b[^>]*\brel="([^"]*)"/gi)].map((m) => m[1]).join(), moi = the(/<a\b[^>]*target="_blank"[^>]*>/g);
  T("5b. thẻ link chỉ có địa chỉ gốc và hai biểu tượng", link === "canonical,icon,apple-touch-icon" && the(/<link\b/gi).length === 3, link);
  T("5c. không tự chuyển sang trang khác, không nạp css từ ngoài, không đổi địa chỉ gốc", the(/http-equiv/gi).length === 1 && !/@import/i.test(html) && !/<base\b/i.test(html));
  T("5d. không cho trang khác biết bạn đang xem gì", html.includes('<meta name="referrer" content="no-referrer">'));
  T("5e. mở tab mới thì trang kia không điều khiển lại được trang này", moi.length >= 4 && moi.every((x) => /rel="noopener( noreferrer)?"/.test(x)), moi.find((x) => !/noopener/.test(x))); }
T("6. đúng một chỗ gọi mạng", (js.match(/\bfetch\(/g) ?? []).length === 1);
T("7. dữ liệu nhúng không đóng được thẻ script", (html.match(/<\/script>/g) ?? []).length === 3 && (html.match(/<script\b/g) ?? []).length === 3);
T("8. có lời báo không liên kết với TI và CFA Institute", /not affiliated with, sponsored by or approved by Texas Instruments or CFA Institute/.test(html));
T("9. đủ dạng bài", D.tong > 300 && Object.keys(D.dang).length > D.tong, String(D.tong));
T("10. địa chỉ trong trang đúng cấu hình", html.includes(`<link rel="canonical" href="${ch.trang}">`) && html.includes(`href="${ch.kho}"`) && !/%[A-Z]{3,}%/.test(html));
const nem = (o) => { try { soatCauHinh({ ...ch, ...o }); return false; } catch { return true; } };
T("11. cấu hình http bị từ chối", nem({ gopY: "http://x.example/a" }) && nem({ trang: "http://x.example/" }) && nem({ trang: "https://x.example" }) && !nem({ gopY: "" }));
const chan = (gopY) => { const h = dungTrang({ cauHinh: { ...ch, gopY } }).html; return { csp: h.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)[1], chu: h.match(/<footer>([\s\S]*?)<\/footer>/)[1], sot: /<!--/.test(h) }; };
const co = chan("https://x.example/api/gop-y"), khong = chan("");
T("12. có nơi nhận: nói rõ gửi gì, đặt ở đâu", co.csp === CSP("https://x.example/api/gop-y") && /khi bạn bấm «Gửi góp ý»/.test(co.chu) && /Cloudflare/.test(co.chu) && /giao diện bạn chọn/.test(co.chu) && !/không gửi dữ liệu nào đi/.test(co.chu) && !co.sot, co.chu);
T("13. không có nơi nhận: không gọi mạng và nói đúng như vậy", khong.csp === CSP("") && /không gửi dữ liệu nào đi/.test(khong.chu) && /giao diện bạn chọn/.test(khong.chu) && !/góp ý|Cloudflare/i.test(khong.chu) && !khong.sot, khong.chu);
{ // đúng lệnh mà GitHub chạy trước khi đăng: đủ trang, ảnh khi dán link, biểu tượng khi thêm vào màn hình chính
  const O = (p) => fileURLToPath(new URL(p, import.meta.url)); fs.rmSync(O("../dist"), { recursive: true, force: true }); execFileSync(process.execPath, [O("../dung.mjs")], { stdio: "ignore" });
  const ten = fs.readdirSync(O("../dist")).sort().join(), co = (t) => { const b = fs.readFileSync(O(`../dist/${t}`)); return `${b.readUInt32BE(16)}x${b.readUInt32BE(20)}`; };
  T("14. npm run build ra đúng ba tệp, trang giống bản vừa soát, ảnh đúng cỡ", ten === "bia.png,bieu-tuong.png,index.html" && fs.readFileSync(O("../dist/index.html"), "utf8") === html && co("bia.png") === "1200x630" && co("bieu-tuong.png") === "180x180", ten);
  const so = [...fs.readFileSync(O("../README.md"), "utf8").matchAll(/(\d+) (?:dạng bài|CFA Level I calculation)/g)].map((m) => Number(m[1])); T("15. số dạng bài ghi trong README đúng bằng số trong trang", so.length >= 3 && so.every((x) => x === D.tong), `${so} / ${D.tong}`);
}
console.log(`trang: ${bad ? "ĐỎ" : "XANH"}, ${ok} đúng, ${bad} sai`);
process.exit(bad ? 1 : 0);
