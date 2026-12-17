// Nơi nhận góp ý của trang (Cloudflare Pages Function + D1). Người gửi không cần đăng nhập.
// Không lưu địa chỉ IP. Để đếm nhịp gửi thì lưu mã băm của nó, trộn chuỗi ngẫu nhiên đổi mỗi ngày; cả hai bị xoá ở lần nhận góp ý đầu tiên sau 2 ngày.
// Quá nhịp thì chỉ ĐỌC cơ sở dữ liệu, không ghi: có bị dội cũng không ăn hết hạn mức ghi.
export const LOAI = new Set(["khac-so", "kho-hieu", "thieu", "loi", "y-khac"]);
export const GIOI_HAN = { than: 8192, noi: 1000, noiItNhat: 5, may: 400, moi10Phut: 5, moiNgay: 20, caNgay: 300 };

const tra = (ma, than, them = {}) => new Response(JSON.stringify(than), { status: ma, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff", ...them } });

/** IPv6: cả khối /64 tính là một người (một máy có thể tự đổi địa chỉ trong khối đó) */
export function nguoi(ip) {
  if (!ip.includes(":")) return ip;
  const [a, b = ""] = ip.toLowerCase().split("::"), x = a ? a.split(":") : [], y = b ? b.split(":") : [];
  const du = ip.includes("::") ? [...x, ...Array(Math.max(0, 8 - x.length - y.length)).fill("0"), ...y] : x;
  return du.slice(0, 4).map((h) => h.replace(/^0+(?=.)/, "")).join(":") + "::/64";
}
const bam = async (s) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))].slice(0, 16).map((b) => b.toString(16).padStart(2, "0")).join("");

/** → chữ của thân yêu cầu, hoặc null khi quá dài (dừng đọc ngay ở trần, không tin độ dài tự khai) */
async function docThan(request) {
  if (Number(request.headers.get("content-length") ?? 0) > GIOI_HAN.than) return null;
  const r = request.body?.getReader(); if (!r) return "";
  const manh = []; let n = 0;
  for (;;) { const { done, value } = await r.read(); if (done) break; n += value.length; if (n > GIOI_HAN.than) { await r.cancel(); return null; } manh.push(value); }
  const all = new Uint8Array(n); let i = 0; for (const m of manh) { all.set(m, i); i += m.length; }
  return new TextDecoder().decode(all);
}

/** Gọt chữ: giữ xuống dòng, bỏ ký tự điều khiển, ký tự ẩn, ký tự đảo chiều chữ, nửa emoji lẻ */
export const gotChu = (v, dai) => (typeof v !== "string" ? "" : v.replace(/\r\n?|\p{Zl}|\p{Zp}/gu, "\n").replace(/\t/g, " ").replace(/(?!\n)[\p{Cc}\p{Cf}\p{Cs}\p{Co}]/gu, "").trim().slice(0, dai).replace(/\p{Cs}$/u, ""));

/** → bản sạch để lưu, hoặc null */
export function soat(b) {
  if (!b || typeof b !== "object" || Array.isArray(b)) return null;
  const noi = gotChu(b.noi, GIOI_HAN.noi), dung = (v, mau) => (typeof v === "string" && mau.test(v) ? v : "");
  const id = dung(b.id, /^[A-Za-z0-9-]{16,40}$/);
  if (!id || !LOAI.has(b.loai) || noi.length < GIOI_HAN.noiItNhat) return null;
  return { id, loai: b.loai, noi, bai: dung(b.bai, /^[a-z][a-z0-9-]{1,14}\/[a-z0-9-]{1,24}$/), may: gotChu(b.may, GIOI_HAN.may).replace(/\n/g, " "), ban: dung(b.ban, /^[0-9a-z.]{1,12}$/) };
}

/** Đếm nhịp rồi lưu. → "" khi đã lưu, hoặc lý do từ chối */
async function luu(DB, g, ip, gio) {
  const luc = new Date(gio).toISOString(), ngay = luc.slice(0, 10), homQua = new Date(gio - 86400000).toISOString().slice(0, 10);
  const dau = () => DB.prepare("SELECT (SELECT gia_tri FROM muoi WHERE ngay = ?1) AS muoi, EXISTS (SELECT 1 FROM gop_y WHERE id = ?2) AS co").bind(ngay, g.id).first();
  let d = await dau();
  if (d.co) return ""; // đã lưu từ lượt trước mà câu trả lời không tới nơi
  if (!d.muoi) {
    await DB.prepare("INSERT OR IGNORE INTO muoi (ngay, gia_tri) VALUES (?1, ?2)").bind(ngay, crypto.randomUUID() + crypto.randomUUID()).run();
    d = await dau();
  }
  const ai = await bam(`${d.muoi}|${nguoi(ip)}`);
  const tran = [[`p|${ai}|${Math.floor(gio / 600000)}`, GIOI_HAN.moi10Phut, "nhieu"], [`n|${ai}|${ngay}`, GIOI_HAN.moiNgay, "nhieu"], [`t|${ngay}`, GIOI_HAN.caNgay, "day"]];
  const khoa = tran.map(([k]) => k), dem = () => DB.prepare("SELECT khoa, so FROM nhip WHERE khoa IN (?1, ?2, ?3)").bind(...khoa);
  const cham = (hang, du) => tran.find(([k, so]) => (hang.find((x) => x.khoa === k)?.so ?? 0) + du > so)?.[2] ?? "";
  const day = cham((await dem().all()).results, 1);
  if (day) return day;
  // Một giao dịch: tăng số đếm TRƯỚC, rồi chỉ lưu khi chưa vượt trần. Gửi bao nhiêu lượt cùng lúc cũng không lọt.
  // Số đếm chung của cả ngày chỉ tăng khi người đó còn trong nhịp: một người gửi dồn không chiếm hết phần của người khác.
  const kq = await DB.batch([
    ...khoa.slice(0, 2).map((k) => DB.prepare("INSERT INTO nhip (khoa, ngay, so) VALUES (?1, ?2, 1) ON CONFLICT(khoa) DO UPDATE SET so = so + 1").bind(k, ngay)),
    DB.prepare("INSERT INTO nhip (khoa, ngay, so) SELECT ?1, ?2, 1 WHERE NOT EXISTS (SELECT 1 FROM nhip WHERE (khoa = ?3 AND so > ?4) OR (khoa = ?5 AND so > ?6)) ON CONFLICT(khoa) DO UPDATE SET so = so + 1")
      .bind(khoa[2], ngay, ...tran.slice(0, 2).flatMap(([k, so]) => [k, so])),
    DB.prepare("INSERT OR IGNORE INTO gop_y (id, luc, loai, bai, noi, may, ban) SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7 WHERE NOT EXISTS (SELECT 1 FROM nhip WHERE (khoa = ?8 AND so > ?9) OR (khoa = ?10 AND so > ?11) OR (khoa = ?12 AND so > ?13))")
      .bind(g.id, luc, g.loai, g.bai, g.noi, g.may, g.ban, ...tran.flatMap(([k, so]) => [k, so])),
    DB.prepare("SELECT EXISTS (SELECT 1 FROM gop_y WHERE id = ?1) AS co").bind(g.id),
    dem(),
    DB.prepare("DELETE FROM nhip WHERE ngay < ?1").bind(homQua),
    DB.prepare("DELETE FROM muoi WHERE ngay < ?1").bind(homQua),
  ]);
  return kq[4].results[0].co ? "" : cham(kq[5].results, 0) || "nhieu";
}

export async function nhan({ request, env, gio = Date.now() }) {
  const goc = request.headers.get("origin") ?? "", duoc = String(env.GOC ?? "").split(",").map((x) => x.trim()).filter(Boolean);
  if (!duoc.includes(goc)) return tra(403, { ok: false, ly_do: "nguon" });
  const cors = { "access-control-allow-origin": goc, vary: "Origin" };
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: { ...cors, "access-control-allow-methods": "POST", "access-control-allow-headers": "content-type", "access-control-max-age": "86400" } });
  if (request.method !== "POST") return tra(405, { ok: false, ly_do: "cach" }, { ...cors, allow: "POST, OPTIONS" });

  const than = await docThan(request);
  if (than === null) return tra(413, { ok: false, ly_do: "dai" }, cors);
  let b; try { b = JSON.parse(than); } catch { return tra(400, { ok: false, ly_do: "dang" }, cors); }
  if (b?.trang_web) return tra(201, { ok: true }, cors); // ô bẫy: người thật không thấy ô này, chỉ máy điền. Nhận cho xong, không lưu
  const g = soat(b);
  if (!g) return tra(400, { ok: false, ly_do: "noi-dung" }, cors);
  try {
    const ly = await luu(env.DB, g, request.headers.get("cf-connecting-ip") ?? "khong-ro", gio);
    return ly ? tra(429, { ok: false, ly_do: ly }, cors) : tra(201, { ok: true }, cors);
  } catch (e) {
    console.error("gop-y", e?.message);
    return tra(503, { ok: false, ly_do: "may-chu" }, cors);
  }
}
export const onRequest = (c) => nhan(c);
