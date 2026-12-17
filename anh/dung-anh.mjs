// Chụp lại ảnh từ chính trang: ảnh bìa khi dán link (bia.png), biểu tượng màn hình chính (bieu-tuong.png), hai ảnh của README.
//   npm i --no-save playwright && npx playwright install chromium
//   node anh/dung-anh.mjs
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { dungTrang } from "../dung.mjs";

const pw = createRequire(import.meta.url)(process.env.PLAYWRIGHT ?? "playwright"), O = (t) => fileURLToPath(new URL(t, import.meta.url));
const { html, D } = dungTrang(), tam = fs.mkdtempSync(path.join(os.tmpdir(), "ba2-anh-")), trang = path.join(tam, "index.html");
fs.writeFileSync(trang, html);
const br = await pw.chromium.launch();
const mo = async (w, h, o = {}) => { const p = await (await br.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: o.net ?? 2, reducedMotion: "reduce", hasTouch: !!o.cham, isMobile: !!o.cham })).newPage(); await p.goto(pathToFileURL(trang).href + (o.neo ?? "")); await p.waitForTimeout(300); return p; };
const bam = async (p, n) => { for (let i = 0; i < n && (await p.$(".phims .ke")); i++) await p.click(".phims .ke"); };

// README: PC đang làm dở bài trái phiếu, bên phải là hướng dẫn của đúng bài đó
{ const p = await mo(1280, 800, { net: 1.5, neo: "#fixed-6-semi" }); await p.click('[data-thu="fixed-6/semi"]'); await bam(p, 17); await p.mouse.move(0, 0); await p.waitForTimeout(400); await p.screenshot({ path: O("pc.png") }); }
// README: điện thoại
{ const p = await mo(390, 760, { cham: 1 }); await bam(p, 9); await p.waitForTimeout(400); await p.screenshot({ path: O("dien-thoai.png") }); }

// ảnh bìa 1200 × 630: thân máy thật của trang + vài chữ
const p = await mo(1280, 900); await p.click('[data-lam="thoat"]'); await p.keyboard.type("sf8n6i5000apcf"); await p.mouse.move(0, 0); await p.waitForTimeout(300);
const may = (await p.locator(".than").screenshot({ omitBackground: true })).toString("base64");
const ve = async (w, h, net, than, ten) => { const q = await (await br.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: net })).newPage(); await q.setContent(`<!DOCTYPE html><meta charset="utf-8"><style>*{margin:0;box-sizing:border-box}body{font-family:"Segoe UI",system-ui,sans-serif;width:${w}px;height:${h}px;overflow:hidden}</style>${than}`); await q.waitForTimeout(200); await q.screenshot({ path: O(ten) }); };
await ve(1200, 630, 1, `<div style="background:#cbd5bb;width:1200px;height:630px;position:relative;color:#171c0e">
  <div style="position:absolute;left:72px;top:118px;width:600px"><h1 style="font-size:68px;line-height:1.08;letter-spacing:-.02em;font-weight:750">BA II Plus,<br>bấm ngay trên web</h1>
  <p style="font-size:28px;line-height:1.5;margin-top:26px">${D.tong} dạng bài tính CFA Level I, chỉ từng phím.<br>Miễn phí, không cần đăng nhập.</p></div>
  <img src="data:image/png;base64,${may}" style="position:absolute;right:76px;top:44px;width:372px;border-radius:19px;box-shadow:0 18px 34px rgba(23,28,14,.35)"></div>`, "bia.png");
await ve(180, 180, 1, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="180" height="180"><rect width="32" height="32" fill="#24272b"/><rect x="6" y="6" width="20" height="7" rx="1.6" fill="#bfcbaf"/><rect x="6" y="16.5" width="9" height="9.5" rx="2.2" fill="#ffc62f"/><rect x="17" y="16.5" width="9" height="9.5" rx="2.2" fill="#565c66"/></svg>`, "bieu-tuong.png");
await br.close(); fs.rmSync(tam, { recursive: true, force: true });
for (const t of ["pc.png", "dien-thoai.png", "bia.png", "bieu-tuong.png"]) console.log(t, (fs.statSync(O(t)).size / 1024).toFixed(0), "KB");
