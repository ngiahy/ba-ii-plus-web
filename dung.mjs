// Dựng trang thành MỘT tệp: dist/index.html (mở thẳng từ đĩa cũng chạy, không cần mạng).
//   node dung.mjs
// Chính sách nội dung (CSP) trong trang: chỉ chạy đúng đoạn mã này (theo mã băm), chỉ được gọi mạng tới nơi nhận góp ý.
import fs from "node:fs";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { duLieu } from "./src/du-lieu.mjs";
import cauHinhGoc from "./cau-hinh.mjs";

const O = (p) => fileURLToPath(new URL(p, import.meta.url));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export function soatCauHinh(c) {
  const https = (u, duoi) => { const x = new URL(u); if (x.protocol !== "https:" && !["localhost", "127.0.0.1"].includes(x.hostname)) throw new Error(`cau-hinh.mjs: ${u} phải là https`); if (duoi && !u.endsWith(duoi)) throw new Error(`cau-hinh.mjs: ${u} phải kết thúc bằng ${duoi}`); };
  https(c.kho); https(c.trang, "/"); if (c.gopY) https(c.gopY);
  return { kho: c.kho, trang: c.trang, gopY: c.gopY ?? "" };
}

export function dungTrang({ cauHinh = cauHinhGoc, esbuild = createRequire(import.meta.url)("esbuild") } = {}) {
  const ban = JSON.parse(fs.readFileSync(O("./package.json"), "utf8")).version;
  const ch = { ...soatCauHinh(cauHinh), ban }, D = { ...duLieu(), ch };
  const js = esbuild.buildSync({ entryPoints: [O("./src/trang.mjs")], bundle: true, minify: true, format: "iife", target: "es2021", charset: "utf8", legalComments: "none", write: false }).outputFiles[0].text.trim();
  const css = esbuild.transformSync(fs.readFileSync(O("./src/trang.css"), "utf8"), { loader: "css", minify: true, charset: "utf8" }).code.trim();
  if (/<\/script/i.test(js) || /<\/style/i.test(css)) throw new Error("mã có thẻ đóng script / style");
  let html = fs.readFileSync(O("./src/khung.html"), "utf8");
  const bam = (s) => `'sha256-${createHash("sha256").update(s).digest("base64")}'`, dau = html.match(/<script>(.+?)<\/script>/)[1]; // đoạn ngắn trong <head>
  const csp = ["default-src 'none'", `script-src ${bam(dau)} ${bam(js)}`, "style-src 'unsafe-inline'", "img-src 'self' data:", `connect-src ${ch.gopY ? new URL(ch.gopY).origin : "'none'"}`, "base-uri 'none'", "form-action 'none'"].join("; ");
  for (const [cho, chu] of [["%CSP%", esc(csp)], ["/*CSS*/", css], ["/*JS*/", js], ["/*DATA*/", JSON.stringify(D).replace(/</g, "\\u003c")]]) {
    if (html.split(cho).length !== 2) throw new Error(`khung.html phải có đúng một chỗ ${cho}`);
    html = html.replace(cho, () => chu);
  }
  html = html.replace(/<!--CO-GOP-->(.*?)<!--KHONG-GOP-->(.*?)<!--HET-->/gs, (_, co, khong) => (ch.gopY ? co : khong)); // lời riêng tư theo đúng cấu hình
  html = html.replaceAll("%TRANG%", esc(ch.trang)).replaceAll("%KHO%", esc(ch.kho)).replaceAll("%TONG%", String(D.tong));
  return { html, D };
}

if (process.argv[1] && fs.realpathSync(fileURLToPath(import.meta.url)) === fs.realpathSync(process.argv[1])) {
  const { html, D } = dungTrang();
  fs.mkdirSync(O("./dist"), { recursive: true });
  fs.writeFileSync(O("./dist/index.html"), html);
  for (const t of ["bia.png", "bieu-tuong.png"]) fs.copyFileSync(O(`./anh/${t}`), O(`./dist/${t}`)); // ảnh khi dán link, biểu tượng khi thêm vào màn hình chính
  console.log(`dist/index.html: ${D.tong} dạng bài, ${(Buffer.byteLength(html) / 1024).toFixed(0)} KB`);
}
