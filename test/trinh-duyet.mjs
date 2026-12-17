// Chạy trang thật trên WebKit (cỡ iPhone, cảm ứng) và Chromium (PC), gửi góp ý thật tới hàm máy chủ chạy trên SQLite trong bộ nhớ.
//   npm i --no-save playwright && npx playwright install webkit chromium
//   node test/trinh-duyet.mjs [--nhanh] [--anh <thư mục>]        (--nhanh: bỏ lượt chạy đủ mọi bài)
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL, fileURLToPath } from "node:url";
import os from "node:os";
import { dungTrang } from "../dung.mjs";
import { nhan, GIOI_HAN } from "../gop-y/functions/api/gop-y.js";
import { d1 } from "./d1-gia.mjs";

const pw = createRequire(import.meta.url)(process.env.PLAYWRIGHT ?? "playwright");
const nhanh = process.argv.includes("--nhanh"), iAnh = process.argv.indexOf("--anh"), ANH = iAnh > 0 ? process.argv[iAnh + 1] : null;
if (ANH) fs.mkdirSync(ANH, { recursive: true });
let bad = 0, n = 0;
const ok = (ten, dk, them = "") => { n++; if (!dk) { bad++; console.log("  ĐỎ  " + ten + (them ? " · " + them : "")); } else if (process.argv.includes("--v")) console.log("  ok  " + ten); };
const CHO = 25000; // chờ một lượt gửi: dài hơn 15 giây, lúc trang tự bỏ cuộc và báo mất mạng
const MON = ["bat-dau", "quant", "econ", "fsa", "corp", "equity", "fixed", "deriv", "alts", "port"];

// ---- máy chủ trang + nơi nhận góp ý (hai cổng: khác nguồn như thật)
const { db, DB } = d1(), GIO = Date.now(); // đồng hồ của nơi nhận đứng yên: loạt gửi dồn dập không rơi vào lúc sang khung 10 phút mới
let tha = () => {}, hong = "", ip = "203.0.113.1", luotGui = 0, dauGui = {};
const nghe = (f) => new Promise((r) => { const s = http.createServer(f); s.listen(0, "127.0.0.1", () => r(s)); });
let html = "";
const sTrang = await nghe((q, r) => { if (q.url.split("?")[0] === "/ba-ii-plus-web/") { r.writeHead(200, { "content-type": "text/html; charset=utf-8" }); r.end(html); } else { r.writeHead(404); r.end("khong co"); } });
const NGUON = `http://127.0.0.1:${sTrang.address().port}`, TRANG = `${NGUON}/ba-ii-plus-web/`;
const sGop = await nghe(async (q, r) => {
  luotGui++; dauGui = q.headers; const than = []; for await (const c of q) than.push(c);
  if (hong === "dut") return q.socket.destroy();
  if (hong === "cham") await new Promise((x) => { tha = x; }); // máy chủ trả lời chậm: giữ tới khi bài thử cho đi
  const t = await nhan({ request: new Request(`http://127.0.0.1${q.url}`, { method: q.method, headers: { ...q.headers, "cf-connecting-ip": ip }, ...(q.method === "POST" ? { body: Buffer.concat(than) } : {}) }), env: { DB, GOC: NGUON }, gio: GIO });
  r.writeHead(t.status, Object.fromEntries(t.headers)); const b = Buffer.from(await t.arrayBuffer());
  if (hong === "dut-sau") return q.socket.destroy(); // máy chủ đã lưu nhưng câu trả lời không tới nơi
  r.end(b);
});
const GOPY = `http://127.0.0.1:${sGop.address().port}/api/gop-y`;
const dung = dungTrang({ cauHinh: { kho: "https://github.com/ngiahy/ba-ii-plus-web", trang: TRANG, gopY: GOPY } }); html = dung.html; const D = dung.D;
const dong = () => db.prepare("SELECT * FROM gop_y ORDER BY rowid").all();

const may = async (kieu, w, h, o = {}) => {
  const br = await pw[kieu].launch(); const ctx = await br.newContext({ viewport: { width: w, height: h }, colorScheme: o.toi ? "dark" : "light", hasTouch: !!o.cham, isMobile: !!o.cham && kieu === "chromium", deviceScaleFactor: 2 });
  const p = await ctx.newPage(), loi = [], mang = [];
  p.on("pageerror", (e) => loi.push(String(e))); p.on("console", (m) => { if (m.type() === "error") loi.push(m.text()); });
  ctx.on("request", (r) => { const u = r.url(); if (!u.startsWith(TRANG) && !u.startsWith("data:") && !u.startsWith("about:") && !u.startsWith("file:")) mang.push(`${r.method()} ${u}`); });
  return { br, ctx, p, loi, mang, tag: `${kieu}-${w}x${h}${o.toi ? "-tối" : ""}`, cham: (s) => (o.cham ? p.tap(s) : p.click(s)), chup: async (t) => { if (ANH) await p.screenshot({ path: path.join(ANH, `${kieu}-${w}${o.toi ? "-toi" : ""}-${t}.png`) }); } };
};
const man = (p) => p.evaluate(() => document.querySelector("#doc").textContent);
const tran = (p) => p.evaluate(() => { const W = document.documentElement.clientWidth, x = []; for (const e of document.querySelectorAll("body *")) { if (e.closest("#nav, .bai .pk, .an, .bay, dialog:not([open])")) continue; const b = e.getBoundingClientRect(); if (b.width && b.height && (b.right > W + 0.6 || b.left < -0.6)) x.push(`${e.tagName}.${e.className} ${Math.round(b.left)}..${Math.round(b.right)}`); } return { sw: document.documentElement.scrollWidth, W, x: x.slice(0, 4) }; });
const bao = (p) => p.textContent("#gop-bao");
/** giao diện đang hiện và nút đổi sáng / tối đang thấy */
const mau = (p) => p.evaluate(() => {
  const n = [...document.querySelectorAll("[data-mau]")].filter((e) => e.getBoundingClientRect().width), b = n[0]?.getBoundingClientRect() ?? {};
  const chu = [...(n[0]?.children ?? [])].filter((e) => getComputedStyle(e).display !== "none").map((e) => e.textContent).join("|"), s = getComputedStyle(document.documentElement); let nho = null; try { nho = localStorage.getItem("ba2w.mau"); } catch { /* bị chặn */ }
  return { nut: n.length, chu, toi: s.colorScheme === "dark", nen: getComputedStyle(document.body).backgroundColor, nho, gon: b.left >= 0 && b.right <= innerWidth + 0.5 && b.top >= 0 && b.bottom <= innerHeight + 0.5 && b.height >= 43.5 && b.height < 50 && [n[0], ...document.querySelectorAll(".duoi button")].every((e) => e.scrollWidth <= e.clientWidth) };
});
const dungMau = (g, toi) => g.nut === 1 && g.toi === toi && (toi ? /^☀️ Giao diện sáng$/i : /^🌙 Giao diện tối$/i).test(g.chu);

// ---- nút sáng / tối: chưa bấm thì theo máy; bấm rồi thì nhớ, dù máy đặt ngược lại
for (const [kieu, w, h, o] of [["webkit", 393, 745, { cham: 1, toi: 1 }], ["webkit", 375, 667, { cham: 1 }], ["chromium", 1280, 800, { toi: 1 }]]) {
  const m = await may(kieu, w, h, o), { p, tag, cham } = m, toi = !!o.toi, NUT = "[data-mau]:visible", dat = (t) => p.emulateMedia({ colorScheme: t ? "dark" : "light" });
  const bai = () => p.evaluate(() => [document.querySelector("#doc").textContent, document.querySelector("#bai").textContent, document.querySelector(".phims .ke")?.dataset.m].join("|")), cho = () => p.evaluate(() => [...document.querySelectorAll(".duoi button")].map((e) => Math.round(e.getBoundingClientRect().left * 10)).join());
  await p.goto(TRANG); await p.waitForTimeout(200); const g0 = await mau(p); await dat(!toi); const g1 = await mau(p); await dat(toi);
  ok(`${tag} S1. chưa bấm nút: theo máy, máy đổi thì trang và chữ trên nút đổi theo ngay`, dungMau(g0, toi) && dungMau(g1, !toi) && g0.nen !== g1.nen && g1.nho === null, JSON.stringify([g0, g1]));
  for (let i = 0; i < 3; i++) await cham(".phims .ke"); const bai0 = await bai(), cho0 = await cho(); await cham(NUT); const g2 = await mau(p);
  ok(`${tag} S2. bấm nút: đổi ngay, bài đang làm dở còn nguyên`, dungMau(g2, !toi) && g2.nen === g1.nen && g2.nho === (toi ? "light" : "dark") && (await bai()) === bai0, JSON.stringify(g2)); if (o.cham) ok(`${tag} S2b. các nút dưới đáy không nhích chỗ`, (await cho()) === cho0, `${cho0} → ${await cho()}`); await m.chup("8-doi-mau");
  await p.reload(); await p.waitForTimeout(200); const g3 = await mau(p); ok(`${tag} S3. mở lại trang: giữ giao diện đã chọn dù máy đặt ngược lại`, dungMau(g3, !toi) && g3.nen === g1.nen, JSON.stringify(g3));
  { const cu = html; html = cu.replace(/<script>(?!try)[\s\S]*?<\/script>/, ""); await p.reload(); const som = await p.evaluate(() => ({ toi: getComputedStyle(document.documentElement).colorScheme === "dark", maChinh: document.querySelector("#phims").children.length })); html = cu;
    ok(`${tag} S4. giao diện đã chọn có ngay từ đầu, không đợi mã chính (không nháy màu cũ)`, som.toi === !toi && som.maChinh === 0, JSON.stringify(som)); }
  await p.reload(); await p.waitForTimeout(200); await cham(NUT); const g4 = await mau(p); await dat(!toi); const g5 = await mau(p); await dat(toi); ok(`${tag} S5. bấm lần nữa: về giao diện đầu và giữ luôn, máy đổi cũng không đổi theo`, dungMau(g4, toi) && dungMau(g5, toi) && g4.nen === g0.nen && g4.nho === (toi ? "dark" : "light"), JSON.stringify([g4, g5]));
  if (o.cham) {
    await p.tap('.duoi [data-xem="cot"]'); await p.evaluate(() => scrollTo(0, 500)); await p.waitForTimeout(150); const y = await p.evaluate(() => scrollY); await p.tap(NUT); const g = await mau(p), y2 = await p.evaluate(() => scrollY);
    ok(`${tag} S5b. đang đọc hướng dẫn mà đổi màu: đứng nguyên chỗ đang đọc`, dungMau(g, !toi) && y > 300 && y2 === y, `${y} → ${y2} ${JSON.stringify(g)}`);
  }
  if (!o.cham) {
    await p.click('[data-lam="thoat"]'); await p.click(NUT); const a = await mau(p); await p.keyboard.type("12*4"); await p.keyboard.press("Enter"); const b = await mau(p);
    ok(`${tag} S6. bấm chuột vào nút rồi gõ phép tính: Enter là dấu bằng, không đổi màu thêm lần nữa`, (await man(p)) === "48.0000" && a.toi === b.toi, `${await man(p)} ${a.toi} ${b.toi}`);
    await p.focus(NUT); await p.keyboard.press("Enter"); ok(`${tag} S7. chỉ dùng bàn phím: Enter trên nút thì đổi, con trỏ còn ở nút`, (await mau(p)).toi === !b.toi && (await p.evaluate(() => document.activeElement.matches("[data-mau]"))) && (await man(p)) === "48.0000");
  }
  ok(`${tag} S8. không lỗi, không gọi ra ngoài`, !m.loi.length && !m.mang.length, m.loi.concat(m.mang).slice(0, 3).join(" | ")); await m.br.close();
}
{ // màu do bấm nút phải giống hệt màu theo máy (hai chỗ khai trong trang.css)
  const m = await may("chromium", 1280, 800), { p } = m, bo = async (may, chon) => { await p.emulateMedia({ colorScheme: may }); return p.evaluate((chon) => { const g = document.documentElement; if (chon) g.dataset.theme = chon; else delete g.dataset.theme; const s = getComputedStyle(g), ten = [...document.styleSheets[0].cssRules].filter((r) => r.selectorText === ":root").flatMap((r) => [...r.style].filter((x) => x.startsWith("--"))); return [s.colorScheme, ...ten.map((t) => `${t}:${s.getPropertyValue(t).trim()}`)]; }, chon); };
  await p.goto(TRANG); const toi = await bo("dark", ""), toiNut = await bo("light", "dark"), sang = await bo("light", ""), sangNut = await bo("dark", "light"), lech = (a, b) => a.filter((x, i) => x !== b[i]).join(" ");
  ok("giao diện tối do bấm nút giống hệt tối theo máy, sáng cũng vậy", toi.length > 20 && toi[0] === "dark" && /light/.test(sang[0]) && !/dark/.test(sang[0]) && !lech(toi, toiNut) && !lech(sang, sangNut) && lech(toi, sang), `${lech(toi, toiNut)} / ${lech(sang, sangNut)}`); await m.br.close(); }
for (const [kieu, ten, o, css] of [["chromium", "máy bật tương phản cao", { forcedColors: "active" }, ""], ["chromium", "tiện ích ép trang tối", {}, "html{color-scheme:dark !important}"], ["webkit", "tiện ích ép trang tối", {}, "html{color-scheme:dark !important}"]]) {
  const m = await may(kieu, 1280, 800), { p } = m, chon = () => p.evaluate(() => [document.documentElement.dataset.theme, localStorage.getItem("ba2w.mau")].join()); await p.emulateMedia(o); await p.goto(TRANG); if (css) await p.addStyleTag({ content: css });
  await p.click("[data-mau]:visible"); const a = await chon(); await p.click("[data-mau]:visible"); const b = await chon(); ok(`${kieu}: ${ten} thì nút vẫn đổi qua lại được`, a === "dark,dark" && b === "light,light", `${a} / ${b}`); await m.br.close(); }
{ // trình duyệt tự nhuộm tối trang web: đã chọn sáng thì phải sáng thật. Đối chứng: bỏ «only» là bị nhuộm
  const m = await may("chromium", 393, 745, { cham: 1, toi: 1 }), { p } = m, cdp = await m.ctx.newCDPSession(p), goc = () => p.screenshot({ clip: { x: 2, y: 2, width: 4, height: 4 } }); await p.goto(TRANG); await p.tap("[data-mau]:visible"); const that = await goc();
  await cdp.send("Emulation.setAutoDarkModeOverride", { enabled: true }); await p.reload(); const ep = await goc(); await p.evaluate(() => { document.documentElement.style.colorScheme = "light"; }); const doiChung = await goc();
  ok("trình duyệt tự nhuộm tối: đã chọn sáng thì vẫn sáng thật", that.equals(ep) && !that.equals(doiChung), `${that.equals(ep)} ${that.equals(doiChung)}`); await m.br.close(); }
for (const w of [214, 250, 320, 375]) { // 214–250: iPhone phóng trang 150–175 %
  const m = await may("webkit", w, 560, { cham: 1, toi: 1 }), { p } = m; await p.goto(TRANG);
  const chu = await p.evaluate(() => [...document.querySelectorAll(".duoi button")].map((b) => { const q = [], t = document.createTreeWalker(b, NodeFilter.SHOW_TEXT), r = b.getBoundingClientRect(); while (t.nextNode()) if (t.currentNode.textContent.trim() && !t.currentNode.parentNode.closest(".an")) { const g = document.createRange(); g.selectNodeContents(t.currentNode); q.push(...g.getClientRects()); } return { l: Math.min(...q.map((x) => x.left)), r: Math.max(...q.map((x) => x.right)), dong: new Set(q.map((x) => Math.round(x.top / 8))).size, trong: Math.min(...q.map((x) => x.top)) >= r.top && Math.max(...q.map((x) => x.bottom)) <= r.bottom }; }));
  const khe = Math.min(...chu.slice(1).map((x, i) => x.l - chu[i].r)); ok(`webkit khung ${w}: chữ các nút dưới đáy không đè nhau${w >= 320 ? ", mỗi nút một dòng" : ""}`, chu.length === 4 && khe >= 4 && chu.every((x) => x.trong && x.l >= 0 && x.r <= w && (w < 320 || x.dong === 1)), JSON.stringify([khe, chu])); await m.br.close(); }
for (const kieu of ["chromium", "webkit"]) { // PC: bấm chuột vào nút nào xong thì phím gõ tiếp là của máy tính, không phải bấm lại nút đó
  const m = await may(kieu, 1280, 800), { p } = m, dongBai = p.locator("main details[data-ma] > summary"), mo = p.locator("main details[data-ma][open]"), go = async () => { await p.keyboard.type("12*4"); await p.keyboard.press("Enter"); return man(p); };
  await p.goto(TRANG); await p.click('[data-lam="thoat"]'); await dongBai.nth(1).click(); const a = await go(); ok(`${kieu}: bấm chuột mở một dòng bài rồi gõ phép tính: Enter là dấu bằng, dòng đó vẫn mở`, a === "48.0000" && (await mo.count()) === 1, `${a} ${await mo.count()}`);
  await mo.locator("[data-thu]").first().click(); const v0 = await p.textContent(".viec"); for (let i = 0; i < 4; i++) await p.keyboard.press("Space"); const v1 = await p.textContent(".viec"); ok(`${kieu}: bấm chuột «Bấm thử trên máy này» rồi phím cách: đi tiếp theo phím sáng, không về đầu bài`, v0.startsWith("Bước 1/") && v1.startsWith("Bước 2/"), `${v0} → ${v1}`);
  await p.goto(TRANG); await p.click('[data-lam="thoat"]'); await p.click(".mo-nut [data-gop]"); const hop = await p.evaluate(() => document.querySelector("#gop").open); await p.click("#gop .dong-x"); await p.waitForFunction(() => !document.activeElement.closest("dialog"), null, { timeout: 3000 }).catch(() => {}); const b = await go(); ok(`${kieu}: đóng hộp góp ý rồi gõ phép tính: Enter là dấu bằng, hộp không mở lại`, hop && b === "48.0000" && !(await p.evaluate(() => document.querySelector("#gop").open)), `${hop} ${b}`);
  await dongBai.nth(2).focus(); await p.keyboard.press("Enter"); ok(`${kieu}: chỉ dùng bàn phím: Enter mở dòng bài, con trỏ còn ở đó`, (await mo.count()) === 1 && (await p.evaluate(() => document.activeElement.tagName)) === "SUMMARY" && !m.loi.length, `${await mo.count()} ${m.loi.join()}`); await m.br.close(); }
for (const kieu of ["webkit", "chromium"]) { // trình duyệt chặn lưu, hoặc chỗ lưu bị sửa bậy
  let m = await may(kieu, 375, 667, { cham: 1 }), p = m.p; await p.addInitScript(() => Object.defineProperty(window, "localStorage", { configurable: true, get() { throw new Error("bị chặn"); } })); await p.goto(TRANG); await p.waitForTimeout(200);
  const chan = await p.evaluate(() => { try { void window.localStorage; return false; } catch { return true; } }); await p.tap("[data-mau]:visible"); const g = await mau(p); ok(`${kieu}: trình duyệt chặn lưu thì nút vẫn đổi được, trang không lỗi`, chan && dungMau(g, true) && !m.loi.length, `${chan} ${JSON.stringify(g)} ${m.loi.join()}`); await m.br.close();
  m = await may(kieu, 375, 667, { cham: 1 }); p = m.p; await p.goto(TRANG); await p.evaluate(() => localStorage.setItem("ba2w.mau", '"><b>x')); await p.reload(); await p.waitForTimeout(200); const h = await p.evaluate(() => document.documentElement.hasAttribute("data-theme")); ok(`${kieu}: giao diện lưu bị sửa bậy thì coi như chưa chọn`, !h && dungMau(await mau(p), false) && !m.loi.length, `${h} ${m.loi.join()}`); await m.br.close(); }

let nguoiThu = 10;
for (const [kieu, w, h, o] of [["webkit", 375, 667, { cham: 1 }], ["webkit", 393, 745, { cham: 1, toi: 1 }], ["webkit", 320, 568, { cham: 1, toi: 1 }], ["chromium", 1280, 800, {}], ["chromium", 1100, 760, { toi: 1 }], ["chromium", 1600, 900, {}], ["webkit", 1440, 820, {}]]) {
  ip = `203.0.113.${nguoiThu++}`; hong = "";
  const m = await may(kieu, w, h, o), { p, tag, cham } = m, hep = w < 1000;
  await m.ctx.addCookies([{ name: "rieng", value: "1", url: NGUON }]);
  await p.goto(TRANG); await p.waitForTimeout(250); await m.chup("1-dau");
  ok(`${tag} 1. mở ra có bài đầu tiên, phím 2nd đang sáng`, (await p.textContent("#bai h2")).includes("Năm phím TVM") && (await p.getAttribute(".phims .ke", "data-m")) === "2nd");
  const k = await p.evaluate(() => { const d = document.querySelector(".duoi").getBoundingClientRect(), day = d.height ? d.top : innerHeight; const c = [...document.querySelectorAll(".phims button > span")].map((e) => e.getBoundingClientRect()); return { day, duoi: Math.max(...c.map((b) => b.bottom)), be: Math.min(...c.map((b) => Math.min(b.width, b.height))), lech: new Set(c.map((b) => Math.round(b.width))).size }; });
  ok(`${tag} 2. cả bàn phím nằm gọn trong một màn`, h < 600 ? true : k.duoi <= k.day + 0.5, JSON.stringify(k)); ok(`${tag} 2b. phím không bé hơn 22 px, cột đều nhau`, k.be >= 21.5 && k.lech <= 2, JSON.stringify(k));
  const g = await mau(p); ok(`${tag} 2c. đúng một nút sáng / tối, ghi giao diện sẽ đổi sang, nằm gọn trong màn`, dungMau(g, !!o.toi) && g.gon && g.nho === null, JSON.stringify(g));
  for (let i = 0; i < 40 && (await p.$(".phims .ke")); i++) await cham(".phims .ke");
  ok(`${tag} 3. bấm hết bài đầu theo phím sáng: FV 7,969.2404, có lời đọc kết quả`, (await man(p)) === "FV= 7,969.2404" && (await p.textContent(".kq")).includes("7,969.24"), await man(p)); await m.chup("2-xong");
  await cham('[data-lam="ke"]'); ok(`${tag} 4. bài kế tiếp`, (await p.textContent("#bai h2")).includes("Bảng dòng tiền"));
  const truoc = await man(p); await cham('[data-m="7"]'); ok(`${tag} 5. bấm sai phím: máy đứng yên, có lời nhắc`, (await man(p)) === truoc && /đang chờ phím CF/.test(await p.textContent("#hieu")), await p.textContent("#hieu"));
  const lech = await p.evaluate(() => {
    const y = () => document.querySelector('[data-m="5"]').getBoundingClientRect().top, kq = { max: 0, ma: "", bai: 0 };
    for (let i = 0; i < 45; i++) { const y0 = y(); kq.bai++; for (let j = 0; j < 400 && document.querySelector(".phims .ke"); j++) { const d = Math.abs(y() - y0); if (d > kq.max) { kq.max = d; kq.ma = document.querySelector("#bai h2").textContent + " · " + document.querySelector(".viec").textContent; } document.querySelector(".phims .ke").click(); } document.querySelector('[data-lam="ke"]').click(); }
    return kq;
  });
  ok(`${tag} 6. qua từng bước của ${lech.bai} bài, phím không nhảy chỗ dưới ngón tay`, lech.max < 0.6, `${lech.max}px ở ${lech.ma}`);
  await cham('[data-lam="thoat"]'); for (const c of ["5", "÷", "0", "="]) await cham(`[data-m="${c}"]`);
  ok(`${tag} 7. chia cho 0: Error 1 và cách gỡ`, (await man(p)) === "Error 1" && /CE\|C/.test(await p.textContent("#bai .nhac")));
  await cham('[data-m="CE|C"]'); for (const c of ["2", "+", "3", "="]) await cham(`[data-m="${c}"]`); ok(`${tag} 8. xoá lỗi rồi tính tiếp`, (await man(p)) === "5.0000", await man(p));
  await cham('[data-m="2nd"]'); await cham('[data-m="INV"]'); ok(`${tag} 9. phím chưa có: nói rõ, không hỏng máy`, /chưa có chức năng HYP/.test(await p.textContent("#bai .nhac")) && (await man(p)) === "5.0000");
  let r = await tran(p); ok(`${tag} 10. phần máy tính không tràn ngang`, r.sw <= r.W && !r.x.length, JSON.stringify(r));
  if (hep) await cham('.duoi [data-xem="cot"]');
  for (const mon of MON) {
    await p.evaluate((x) => { location.hash = x; }, mon); await p.waitForTimeout(40);
    const so = await p.evaluate(() => { const d = [...document.querySelectorAll("main details")]; d.forEach((x) => { x.open = true; }); return d.length; });
    await p.waitForFunction((so) => document.querySelectorAll("main .ruot").length >= so, so, { timeout: CHO }).catch(() => {});
    const s = await p.evaluate(() => ({ ruot: document.querySelectorAll("main .ruot").length, man: [...document.querySelectorAll(".man-nho")].filter((e) => !e.textContent.trim()).length, ngoac: /\[\[|undefined|NaN|\{\d/.test(document.querySelector("main").textContent) }));
    ok(`${tag} 11. ${mon}: ${so} dạng đều mở được`, so > 0 && s.ruot === so && !s.man && !s.ngoac && (await p.getAttribute("#nav [aria-current]", "href")) === "#" + mon, JSON.stringify(s));
    r = await tran(p); ok(`${tag} 12. ${mon}: không tràn ngang`, r.sw <= r.W && !r.x.length, JSON.stringify(r));
  }
  await p.evaluate(() => { location.hash = "fixed-6-giua-ky"; }); await p.waitForTimeout(150);
  ok(`${tag} 13. đường dẫn thẳng tới một dạng: đúng môn, đã mở`, (await p.getAttribute("#nav [aria-current]", "href")) === "#fixed" && (await p.evaluate(() => document.querySelector('details[data-ma="fixed-6/giua-ky"]').open))); await m.chup("4-dang");
  await cham('[data-thu="fixed-6/giua-ky"]'); await p.waitForTimeout(60);
  ok(`${tag} 14. «Bấm thử trên máy này» nạp đúng bài${hep ? " và chuyển sang máy" : ""}`, /giữa/.test(await p.textContent("#bai h2")) && (!hep || (await p.getAttribute("body", "data-xem")) === "may")); await m.chup("5-thu");
  if (w <= 375) { const cao = () => p.evaluate(() => document.querySelector("#bai .de").scrollHeight - document.querySelector("#bai .de").clientHeight); const bi = await cao(); await cham("#bai .de"); ok(`${tag} 14b. đề dài bị cắt: chạm vào thì hiện đủ`, w > 320 || (bi > 4 && (await cao()) <= 1), `${bi} → ${await cao()}`); await cham("#bai .de"); }
  const viec = await p.textContent(".viec"); await cham('[data-lam="ho"]'); await p.waitForFunction((v) => document.querySelector(".viec")?.textContent !== v, viec, { timeout: CHO }).catch(() => {}); ok(`${tag} 15. «Bấm hộ» chạy hết một bước`, (await p.textContent(".viec")).startsWith("Bước 2/"), await p.textContent(".viec"));
  if (hep) { await cham('.duoi [data-xem="cot"]'); await p.waitForTimeout(60); ok(`${tag} 16. quay lại hướng dẫn: đúng chỗ cũ, bước đang làm sáng`, (await p.evaluate(() => scrollY)) > 50 && (await p.evaluate(() => document.querySelector('.buoc[data-ma="fixed-6/giua-ky"] li:nth-child(2)').classList.contains("nay"))));
    await p.tap('.buoc[data-ma="fixed-6/giua-ky"] li:nth-child(4) .man-nho'); ok(`${tag} 16b. chạm vào chỗ bất kỳ của một bước cũng nhận`, await p.evaluate(() => document.querySelector('.buoc[data-ma="fixed-6/giua-ky"] li:nth-child(5)').classList.contains("nay"))); }
  else {
    await p.click('.buoc[data-ma="fixed-6/giua-ky"] li:nth-child(5) .stt'); const want = await p.textContent('.buoc[data-ma="fixed-6/giua-ky"] li:nth-child(5) .man-nho'); ok(`${tag} 16. chạm bước 5: máy chạy tới hết bước 5`, (await man(p)) === want.trim(), `${await man(p)} / ${want}`);
    await p.click('[data-lam="thoat"]'); await p.keyboard.type("12*4="); ok(`${tag} 17. gõ bàn phím: 12 × 4 =`, (await man(p)) === "48.0000", await man(p));
    await p.keyboard.press("Escape"); await p.keyboard.type("sf8n6i5000apcf"); ok(`${tag} 18. gõ cả bài TVM bằng bàn phím`, (await man(p)) === "FV= 7,969.2404", await man(p));
    await p.focus("#tim"); await p.keyboard.type("5"); ok(`${tag} 19. gõ trong ô tìm không chạm tới máy`, (await man(p)) === "FV= 7,969.2404"); await p.fill("#tim", ""); await p.waitForTimeout(200); await p.evaluate(() => document.activeElement.blur());
  }
  if (hep && (await p.getAttribute("body", "data-xem")) !== "cot") await cham('.duoi [data-xem="cot"]');
  for (const [q, can] of [["forward rate", "fixed-9/ifr"], ["co tuc uu dai", "equity-6/pref"], ["wacc", "corp-6/wacc"]]) { await p.fill("#tim", q); await p.waitForFunction((q) => document.querySelector("main h2")?.textContent.includes(`«${q}»`), q, { timeout: 5000 }).catch(() => {}); const ds = await p.evaluate(() => [...document.querySelectorAll("main details")].map((d) => d.dataset.ma)); ok(`${tag} 20. tìm «${q}» ra ${can}`, ds.includes(can), ds.slice(0, 5).join()); }
  await p.evaluate(() => { window.lot = 0; }); await p.fill("#tim", '<img src=x onerror="lot=1">zz'); await p.waitForFunction(() => document.querySelector("main h2")?.textContent.includes("<img"), null, { timeout: 5000 }).catch(() => {}); ok(`${tag} 21. chữ lạ trong ô tìm chỉ là chữ`, (await p.evaluate(() => window.lot === 0 && !document.querySelector("main img"))) && (await p.textContent("main h2")).includes("<img src=x"));

  // ---- góp ý
  ok(`${tag} 22. tới đây trang chưa gọi ra ngoài lần nào`, !m.mang.length, m.mang.slice(0, 3).join());
  await cham('main [data-gop][data-loai="thieu"]'); ok(`${tag} 23. không tìm thấy: góp ý mở ra, chọn sẵn «Thiếu dạng bài», nút gửi còn mờ`, await p.evaluate(() => document.querySelector("#gop").open && document.querySelector('input[value="thieu"]').checked && document.querySelector("#gop-gui").disabled));
  const bay = await p.evaluate(() => { const b = document.querySelector("#gop-web"), c = b.getBoundingClientRect(); return { tab: b.tabIndex, phai: c.right }; }); ok(`${tag} 23b. ô bẫy nằm ngoài màn hình, không vào được bằng phím Tab`, bay.tab === -1 && bay.phai < 0, JSON.stringify(bay));
  const doc = `<img src=x onerror="lot=2"> & "ký tự" lạ, ${tag}`; await p.fill("#gop-nd", doc); await m.chup("6-gop");
  r = await p.evaluate(() => { const d = document.querySelector("#gop"), b = d.getBoundingClientRect(); return { l: b.left, r: innerWidth - b.right, t: b.top, b: innerHeight - b.bottom, sw: d.scrollWidth - d.clientWidth }; }); ok(`${tag} 24. hộp góp ý nằm gọn trong màn`, r.l >= -0.5 && r.r >= -0.5 && r.t >= -0.5 && r.b >= -0.5 && r.sw <= 0, JSON.stringify(r));
  if (hep) { const b = await p.evaluate(() => { document.querySelector("#gop").scrollTop = 0; const b = document.querySelector("#gop-gui").getBoundingClientRect(); return { t: b.top, b: innerHeight - b.bottom }; }); ok(`${tag} 24b. nút gửi thấy được ngay, không phải cuộn`, b.t > 0 && b.b >= 0, JSON.stringify(b)); }
  // mất mạng: nháp còn, gửi lại cùng mã
  let so0 = dong().length; hong = "dut-sau"; await cham("#gop-gui"); await p.waitForFunction(() => /Chưa gửi được/.test(document.querySelector("#gop-bao").textContent), null, { timeout: CHO }).catch(() => {});
  ok(`${tag} 25. câu trả lời không tới nơi: báo chưa gửi được, nháp còn nguyên`, /nháp vẫn còn/.test(await bao(p)) && (await p.inputValue("#gop-nd")) === doc, await bao(p)); hong = "";
  await cham("#gop-gui"); await p.waitForSelector("#gop-f.da-gui", { timeout: CHO }).catch(() => {}); let d = dong();
  ok(`${tag} 26. gửi lại: cảm ơn hiện ra; máy chủ chỉ có MỘT dòng, đúng từng chữ`, (await p.isVisible("#gop-xong")) && d.length === so0 + 1 && d.at(-1).noi === doc && d.at(-1).loai === "thieu" && /Vừa bấm:/.test(d.at(-1).may) && d.at(-1).ban === D.ch.ban, JSON.stringify(d.slice(so0))); await m.chup("7-cam-on");
  // WebKit bản Windows vẫn gửi cookie dù trang đặt credentials: "omit", nên chỉ soát cookie trên Chromium (nơi nhận góp ý không bao giờ đặt cookie: test/gop-y.mjs ca 1e)
  ok(`${tag} 26a. gửi đi không kèm cookie, không kèm địa chỉ trang đang xem`, dauGui.origin === NGUON && (kieu === "webkit" || !("cookie" in dauGui)) && !("referer" in dauGui), JSON.stringify(dauGui));
  ok(`${tag} 26b. chữ lạ không chạy thành mã`, await p.evaluate(() => window.lot === 0)); ok(`${tag} 26c. nút cho sao trỏ đúng kho`, (await p.getAttribute("#gop-xong a", "href")) === "https://github.com/ngiahy/ba-ii-plus-web");
  await cham("#gop-nua"); ok(`${tag} 27. «Góp ý tiếp»: ô trống lại, gõ được`, (await p.inputValue("#gop-nd")) === "" && (await p.isVisible("#gop-nd")) && (await p.isEditable("#gop-nd")));
  await p.evaluate(() => document.querySelector("#gop-may").click()); await p.fill("#gop-nd", "không kèm trạng thái"); await cham("#gop-gui"); await p.waitForSelector("#gop-f.da-gui", { timeout: CHO }).catch(() => {}); d = dong(); ok(`${tag} 28. bỏ chọn «kèm trạng thái máy» thì không gửi kèm`, d.at(-1).noi === "không kèm trạng thái" && d.at(-1).may === "", JSON.stringify(d.at(-1)));
  for (let i = 0; i < GIOI_HAN.moi10Phut; i++) { await cham("#gop-nua"); await p.fill("#gop-nd", `dồn dập ${i}`); await cham("#gop-gui"); await p.waitForFunction(() => document.querySelector("#gop-f").classList.contains("da-gui") || /liền nhau/.test(document.querySelector("#gop-bao").textContent), null, { timeout: CHO }).catch(() => {}); if (/liền nhau/.test(await bao(p))) break; }
  ok(`${tag} 29. gửi dồn dập: được nhắc đợi, nháp còn`, /liền nhau/.test(await bao(p)) && /dồn dập/.test(await p.inputValue("#gop-nd")), await bao(p));
  await cham(".dong-x"); await p.reload(); await p.waitForTimeout(250); if (hep) await cham(".duoi [data-gop]"); else await p.click(".mo [data-gop]"); ok(`${tag} 30. tải lại trang: nháp còn nguyên`, /dồn dập/.test(await p.inputValue("#gop-nd"))); await cham(".dong-x");
  ok(`${tag} 31. chỉ gọi đúng nơi nhận góp ý`, m.mang.length > 0 && m.mang.every((x) => x === `POST ${GOPY}`), [...new Set(m.mang)].join(" | "));
  // ---- vùng chạm, tương phản
  const be = await p.evaluate(() => [...document.querySelectorAll("#nav a, main summary, .mods a, #tim, .duoi button, .nut")].filter((e) => { const b = e.getBoundingClientRect(); return b.width && b.height < (e.matches(".nho, #nav a") ? 37.5 : 43.5); }).map((e) => e.className + e.textContent.slice(0, 20)).slice(0, 4)); ok(`${tag} 32. vùng chạm đủ lớn`, !be.length, be.join(" | "));
  for (const xem of hep ? ["may", "cot"] : ["cả hai"]) {
    if (hep) await cham(`.duoi [data-xem="${xem}"]`);
    const tp = await p.evaluate(() => {
      const so = (c) => c.match(/[\d.]+/g).map(Number), lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
      const nen = (e) => { for (; e; e = e.parentElement) { const s = getComputedStyle(e); if (s.backgroundImage !== "none") return [36, 39, 43]; const c = so(s.backgroundColor); if (c.length < 4 || c[3] > 0.9) return c; } return [255, 255, 255]; };
      document.querySelectorAll("main details").forEach((d, i) => { if (i < 4) d.open = true; });
      return new Promise((x) => setTimeout(() => x([...document.querySelectorAll("p, li, small, h1, h2, summary, a, button, dt, dd, .man-nho, .gs, .k, .hay, .toi, #nhan, .phims span")].filter((e) => { const b = e.getBoundingClientRect(); return b.width && e.textContent.trim() && !e.closest(".qua, dialog:not([open])"); }).map((e) => { const a = lum(so(getComputedStyle(e).color)), b = lum(nen(e)); return [(Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05), `${e.tagName}.${e.className} «${e.textContent.trim().slice(0, 18)}»`]; }).filter(([t]) => t < 4.5).slice(0, 5)), 200));
    });
    ok(`${tag} 33. chữ đủ tương phản (${xem})`, !tp.length, JSON.stringify(tp));
  }
  // WebKit / Chromium ghi lỗi mạng của ca 25, 29 ra bảng lỗi: bỏ đúng các dòng đó
  const loiThat = m.loi.filter((x) => !/Failed to load resource|access control checks|ERR_EMPTY_RESPONSE|CORS policy|network connection was lost/.test(x)); ok(`${tag} 34. không lỗi script, không đụng CSP`, !loiThat.length, loiThat.slice(0, 3).join(" | "));
  await m.br.close();
}

// ---- mã lạ chèn vào trang không chạy được (CSP)
// Máy chủ lạ ở đây cho mọi trang đọc (CORS *), nên chỉ CSP mới chặn nổi. Bỏ CSP đi thì mọi lối đều gọi được: ca chặn không xanh suông
for (const kieu of ["chromium", "webkit"]) {
  let goi = []; const sLa = await nghe((q, r) => { goi.push(q.url.split("?")[0]); r.writeHead(200, { "access-control-allow-origin": "*", "content-type": "text/plain" }); r.end("x"); }), LA = `http://127.0.0.1:${sLa.address().port}`, LOI = ["/anh", "/beacon", "/bieu-mau", "/css", "/fetch", "/khung", "/ma"];
  const pha = async (trang) => {
    html = trang; goi = []; const m = await may(kieu, 1280, 800), { p } = m; await p.goto(TRANG);
    const lot = await p.evaluate(async (LA) => {
      window.lot = 0; const them = (t, o) => { const e = Object.assign(document.createElement(t), o); document.body.append(e); return e; };
      them("script", { textContent: "window.lot = 1" }); document.body.insertAdjacentHTML("beforeend", '<img src="data:image/png;base64,x" onerror="window.lot=2">');
      them("img", { src: `${LA}/anh` }); them("iframe", { src: `${LA}/khung` }); them("link", { rel: "stylesheet", href: `${LA}/css` }); them("script", { src: `${LA}/ma` });
      them("iframe", { name: "khung-gia" }); them("form", { action: `${LA}/bieu-mau`, target: "khung-gia" }).submit();
      try { await fetch(`${LA}/fetch`); } catch { /* bị chặn */ } try { navigator.sendBeacon(`${LA}/beacon`, "x"); } catch { /* bị chặn */ }
      await new Promise((x) => setTimeout(x, 700)); return window.lot;
    }, LA);
    await m.br.close(); return { lot, goi: LOI.filter((x) => goi.includes(x)) };
  };
  const cu = html, co = await pha(cu), khong = await pha(cu.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/, "")); html = cu; sLa.close(); sLa.closeAllConnections?.();
  ok(`${kieu} CSP: mã chèn thêm không chạy, không lối nào gọi được ra nơi khác`, co.lot === 0 && !co.goi.length, JSON.stringify(co));
  ok(`${kieu} bỏ CSP thì đúng mã đó chạy và gọi được hết`, khong.lot > 0 && khong.goi.length === LOI.length, JSON.stringify(khong));
}
// ---- đúng bản sẽ đăng (địa chỉ trong cau-hinh.mjs của kho, có hay chưa có nơi nhận góp ý)
{ const cu = html, that = dungTrang(), co = !!that.D.ch.gopY; html = that.html; for (const [kieu, w, h, o] of [["webkit", 393, 745, { cham: 1 }], ["chromium", 1280, 800, {}]]) {
  const m = await may(kieu, w, h, o), { p } = m; await p.goto(TRANG); await p.waitForTimeout(200);
  const nut = await p.evaluate(() => [...document.querySelectorAll("[data-gop]")].filter((e) => e.getBoundingClientRect().width).length); ok(`bản sẽ đăng, ${m.tag}: ${co ? "có nơi nhận nên có nút góp ý" : "chưa có nơi nhận nên không có nút góp ý nào"}`, co === nut > 0, String(nut));
  for (let i = 0; i < 40 && (await p.$(".phims .ke")); i++) await m.cham(".phims .ke");
  ok(`bản sẽ đăng, ${m.tag}: làm hết bài đầu, không lỗi, không gọi ra ngoài`, (await man(p)) === "FV= 7,969.2404" && !m.loi.length && !m.mang.length, `${await man(p)} ${m.loi.join()} ${m.mang.join()}`); await m.br.close(); } html = cu; }
// ---- bản tải về máy (file://): dùng được, không gửi thẳng, trỏ về trang chính
{ const tam = fs.mkdtempSync(path.join(os.tmpdir(), "ba2-")), tep = path.join(tam, "index.html"); fs.writeFileSync(tep, html); const m = await may("chromium", 1280, 800), { p } = m, truoc = luotGui; await p.goto(pathToFileURL(tep).href); await p.waitForTimeout(200);
  for (let i = 0; i < 40 && (await p.$(".phims .ke")); i++) await p.click(".phims .ke"); ok("mở từ đĩa: máy chạy đủ", (await man(p)) === "FV= 7,969.2404");
  await p.click(".mo [data-gop]"); await p.fill("#gop-nd", "góp ý từ bản tải về"); ok("mở từ đĩa: không có nút gửi, có lối về trang chính", !(await p.isVisible("#gop-gui")) && (await p.isVisible("#gop-chinh")) && (await p.getAttribute("#gop-chinh", "href")) === TRANG + "#gop-y" && luotGui === truoc && !m.loi.length, m.loi.join()); await m.br.close(); fs.rmSync(tam, { recursive: true, force: true }); }
// ---- #gop-y mở sẵn ô góp ý; dữ liệu lưu bị sửa bậy; không có nơi nhận góp ý
{ const m = await may("chromium", 1280, 800), { p } = m; await p.goto(TRANG + "#gop-y"); await p.waitForTimeout(250); ok("đường dẫn #gop-y mở sẵn ô góp ý", await p.evaluate(() => document.querySelector("#gop").open)); await p.evaluate(() => { localStorage.setItem("ba2w.mon", '"><img src=x onerror=lot=3>'); localStorage.setItem("ba2w.nhap", "<b>x</b>"); }); await p.goto("about:blank"); await p.goto(TRANG + "#%E0%A4%A"); await p.waitForTimeout(250); ok("dữ liệu lưu / địa chỉ hỏng: trang vẫn mở bình thường", (await p.textContent("main h2")) === "Đọc ký hiệu" && !m.loi.length, m.loi.join()); await m.br.close(); }

// ---- tên có sẵn của JavaScript trên thanh địa chỉ không phải một bài: trang vẫn mở, máy vẫn chạy
{ const m = await may("webkit", 375, 667, { cham: 1 }), { p } = m;
  for (const h of ["constructor", "toString", "__proto__", "valueOf"]) { await p.goto("about:blank"); await p.goto(`${TRANG}#${h}`); await p.waitForTimeout(200); ok(`địa chỉ #${h}: trang mở bình thường, máy có bài đầu tiên`, (await p.$$("main details")).length > 0 && (await p.textContent("#bai h2")).includes("Năm phím TVM") && !m.loi.length, m.loi.join()); }
  await m.br.close(); }
// ---- đang gửi thì khoá ô chữ; gửi hỏng rồi đổi sang bài khác là góp ý mới, không bị coi là gửi lại
{ ip = "203.0.113.90"; hong = ""; const m = await may("webkit", 375, 667, { cham: 1 }), { p } = m, xong = () => p.waitForSelector("#gop-f.da-gui", { timeout: CHO }).catch(() => {});
  const moTu = async (ma) => { await p.evaluate((x) => { location.hash = x; }, ma.replace("/", "-")); await p.waitForTimeout(150); await p.tap(`main [data-gop="${ma}"]`); };
  const gui = async () => { await p.tap("#gop-gui"); await p.waitForFunction(() => /Chưa gửi được/.test(document.querySelector("#gop-bao").textContent), null, { timeout: CHO }).catch(() => {}); };
  await p.goto(TRANG); await p.waitForTimeout(200); await moTu("fixed-6/semi"); await p.fill("#gop-nd", "chữ gõ trước khi gửi"); hong = "cham"; await p.tap("#gop-gui"); await p.waitForTimeout(150);
  const khoa = await p.evaluate(() => document.querySelector("#gop-nd").readOnly); await p.focus("#gop-nd"); await p.keyboard.type(" gõ thêm"); const giu = await p.inputValue("#gop-nd"); hong = ""; tha(); await xong();
  ok("đang gửi: ô chữ khoá lại, chữ gõ thêm không bị nuốt mất", khoa && giu === "chữ gõ trước khi gửi" && dong().at(-1).noi === giu, `${khoa} ${giu}`);
  await p.tap("#gop-nua"); await p.fill("#gop-nd", "cùng một lời cho hai bài"); ok("gửi xong: ô chữ mở lại", (await p.evaluate(() => !document.querySelector("#gop-nd").readOnly)) && (await p.isEnabled("#gop-gui")));
  const so = dong().length; hong = "dut-sau"; await gui(); hong = ""; await p.tap(".dong-x"); await moTu("equity-6/pref"); ok("đổi sang bài khác: nháp còn nguyên, ghi đúng bài mới", (await p.inputValue("#gop-nd")) === "cùng một lời cho hai bài" && (await p.isVisible("#gop-bai")));
  await p.tap("#gop-gui"); await xong(); ok("gửi hỏng rồi đổi bài: máy chủ có đủ hai góp ý cho hai bài", dong().slice(so).map((x) => x.bai).join() === "fixed-6/semi,equity-6/pref", JSON.stringify(dong().slice(so)));
  await p.tap("#gop-nua"); await p.fill("#gop-nd", "bỏ bài đi rồi gửi lại"); const so2 = dong().length; hong = "dut-sau"; await gui(); hong = ""; await p.tap("[data-bo-bai]"); await p.tap("#gop-gui"); await xong(); ok("gửi hỏng rồi bỏ bài: cũng là góp ý mới", dong().slice(so2).map((x) => x.bai).join() === "equity-6/pref,", JSON.stringify(dong().slice(so2)));
  await m.br.close(); }

// ---- bản tự dựng không có nơi nhận góp ý: không còn nút góp ý nào, kể cả gõ #gop-y
{ const cu = html; html = dungTrang({ cauHinh: { kho: "https://github.com/x/y", trang: TRANG, gopY: "" } }).html; const m = await may("webkit", 375, 667, { cham: 1 }), { p } = m; await p.goto(TRANG + "#gop-y"); await p.waitForTimeout(250); await p.tap('.duoi [data-xem="cot"]'); await p.evaluate(() => { document.querySelector("main details").open = true; }); await p.waitForTimeout(150);
  const r = await p.evaluate(() => ({ nut: [...document.querySelectorAll("[data-gop]")].filter((e) => e.getBoundingClientRect().width).length, mo: document.querySelector("#gop").open, rong: [...document.querySelectorAll(".duoi button")].reduce((t, e) => t + e.getBoundingClientRect().width, 0) })); ok("không có nơi nhận góp ý: các nút góp ý ẩn hết, hộp không mở", r.nut === 0 && !r.mo && !m.loi.length, JSON.stringify(r) + m.loi.join()); ok("không có nơi nhận góp ý: các nút dưới đáy lấp vừa màn hình", Math.abs(r.rong - 375) < 2, String(r.rong));
  await p.fill("#tim", "zzzzqq"); await p.waitForFunction(() => /Không có dạng nào/.test(document.querySelector("main h2")?.textContent ?? ""), null, { timeout: 5000 }).catch(() => {}); const loi = await p.evaluate(() => document.querySelector("main").innerText); ok("không có nơi nhận góp ý: tìm không thấy thì cũng không mời góp ý", /Không có dạng nào/.test(loi) && !/góp ý|Báo thiếu/.test(loi), loi); await m.br.close(); html = cu; }

if (!nhanh) {
  const m = await may("chromium", 1280, 800), { p } = m; let bai = 0, phim = 0; const hg = [];
  for (const mon of MON) {
    await p.goto(TRANG + "#" + mon); await p.waitForTimeout(80);
    const r = await p.evaluate(async (khoiSo) => {
      const kq = { bai: 0, phim: 0, hong: [] };
      for (const d of document.querySelectorAll("main details")) {
        d.open = true; while (!d.querySelector(".ruot")) await new Promise((x) => setTimeout(x, 4));
        const ma = d.dataset.ma; d.querySelector("[data-thu]").click(); kq.bai++;
        const can = [...d.querySelectorAll(".buoc .man-nho")].map((e) => e.textContent.trim()); let b = 0;
        for (let i = 0; i < 900; i++) {
          const ke = document.querySelector(".phims .ke"); if (!ke) break; ke.click(); kq.phim++;
          const xong = document.querySelector(".bai.xong") ? can.length : Number(document.querySelector(".viec span").textContent.match(/\d+/)[0]) - 1;
          if (xong > b) { b = xong; const man = document.querySelector("#doc").textContent; if (man !== can[b - 1] && !khoiSo.includes(`${ma}#${b - 1}`)) kq.hong.push(`${ma} bước ${b}: máy «${man}», bài «${can[b - 1]}»`); }
        }
        if (!document.querySelector(".bai.xong")) kq.hong.push(`${ma}: không chạy hết`);
      }
      return kq;
    }, Object.entries(D.dang).flatMap(([ma, x]) => x.b.map((b, i) => (b[4] ? `${ma}#${i}` : "")).filter(Boolean)));
    bai += r.bai; phim += r.phim; hg.push(...r.hong);
  }
  ok(`mọi bài trên trang: ${bai} bài, ${phim} lần bấm, màn hình khớp từng bước`, bai >= Object.keys(D.dang).length && !hg.length && !m.loi.length, hg.slice(0, 5).join(" | ") + m.loi.slice(0, 2).join()); console.log(`  ${bai} bài, ${phim} lần bấm`);
  await m.br.close();
}
sTrang.close(); sGop.close(); sTrang.closeAllConnections?.(); sGop.closeAllConnections?.();
console.log(`trình duyệt: ${bad ? "ĐỎ" : "XANH"}, ${n} ca, ${bad} đỏ`);
process.exit(bad ? 1 : 0);
