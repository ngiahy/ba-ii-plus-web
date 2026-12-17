// Cloudflare D1 thu nhỏ cho bài thử: cùng cách gọi (prepare / bind / first / all / run / batch), chạy trên SQLite trong bộ nhớ.
import fs from "node:fs";
import { DatabaseSync } from "node:sqlite";

/** tre: mỗi lượt ĐỌC chờ ngần ấy ms rồi mới trả, để các lượt gửi cùng lúc xen kẽ nhau như ở máy chủ thật. ghi.n: số câu GHI đã chạy. */
export function d1({ tre = 0 } = {}) {
  const db = new DatabaseSync(":memory:"), ghi = { n: 0 };
  db.exec(fs.readFileSync(new URL("../gop-y/bang.sql", import.meta.url), "utf8"));
  const tra = async (x) => { if (tre) await new Promise((r) => setTimeout(r, tre)); return x; };
  const prepare = (sql) => ({
    bind: (...a) => {
      const doc = /^\s*SELECT\b/i.test(sql), chay = () => { if (doc) return { results: db.prepare(sql).all(...a) }; ghi.n++; db.prepare(sql).run(...a); return { results: [] }; };
      return { first: () => tra(db.prepare(sql).get(...a) ?? null), all: () => tra(chay()), run: async () => chay(), chay };
    },
  });
  // batch của D1 là MỘT giao dịch: chạy liền một mạch, lỗi giữa chừng thì trả lại hết
  const batch = async (cau) => { db.exec("BEGIN"); try { const kq = cau.map((c) => c.chay()); db.exec("COMMIT"); return kq; } catch (e) { db.exec("ROLLBACK"); throw e; } };
  return { db, ghi, DB: { prepare, batch } };
}
