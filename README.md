# BA II Plus trên web

Máy tính tài chính BA II Plus giả lập, bấm được từng phím ngay trên trình duyệt, kèm 373 dạng bài tính CFA Level I chỉ từng phím.

**Dùng ngay: https://ngiahy.github.io/ba-ii-plus-web/**
Miễn phí, không đăng nhập, không quảng cáo. Thấy hữu ích thì cho một ⭐ để người khác dễ tìm thấy hơn.

![Trang trên PC: máy tính bên trái, hướng dẫn từng bước bên phải](anh/pc.png)

*In English: a free, open-source BA II Plus emulator that runs in the browser, with step-by-step keystrokes for 373 CFA Level I calculation types. The interface is in Vietnamese; key labels and finance terms are in English.*

## Có gì trong này

- **Máy bấm được.** TVM, CF / NPV / IRR, BOND, AMORT, DATE, ICONV, DATA / STAT, DEPR, Δ%, BRKEVN, PROFIT, bộ nhớ, hai kiểu tính Chn và AOS, báo lỗi Error như máy thật (trừ Error 3). Chưa có INV, HYP, SIN, COS, TAN, K, RAND: bài CFA không dùng tới.
- **Bấm theo phím sáng.** Chọn một dạng bài, phím cần bấm kế tiếp sáng lên. Bấm nhầm thì máy đứng yên và nói đang chờ phím nào.
- **373 dạng bài** của 9 môn có tính toán, xếp theo module của đề cương 2027. Mỗi dạng có đề mẫu, từng bước bấm, màn hình sau mỗi bước, cách đọc kết quả và chỗ dễ sai.
- **Tìm nhanh** bằng tiếng Anh hoặc tiếng Việt không dấu: `forward rate`, `co tuc uu dai`.
- Dùng được trên điện thoại và PC, có giao diện sáng và tối. Trên PC gõ được bằng bàn phím.

<img src="anh/dien-thoai.png" width="300" alt="Trang trên điện thoại: phím cần bấm kế tiếp đang sáng">

## Đúng tới đâu

- Máy giả lập viết theo sách hướng dẫn của hãng. Các ví dụ có đáp số in trong sách đó được chạy lại trong `test/may.mjs`. Từng ô tính được của mọi bảng còn được so với công thức viết riêng trong `test/doi-chieu.mjs`, kể cả các góc ít dùng: trả đầu kỳ, lãi suất âm, cuối tháng, năm nhuận, năm khấu hao cuối.
- Mỗi lần dựng trang, mọi dạng bài được bấm lại từ đầu ở cả hai kiểu Chn và AOS, trên máy sạch và máy còn số cũ, rồi so với một công thức viết riêng. Một dạng sai là không dựng được trang.
- Các bài **chưa được so với máy thật**. Máy thật của bạn ra số khác thì bấm «Góp ý» trong trang, chọn «Máy thật ra số khác».
- Nội dung và mã soạn có dùng AI, vẫn có thể còn chỗ sai.
- Trang này để tập bấm, không thay được máy thật trong phòng thi.

## Riêng tư

Không cookie, không theo dõi, không quảng cáo. Trang chỉ gửi dữ liệu đi khi bạn bấm «Gửi góp ý»: nội dung bạn ghi, tên bài, và trạng thái máy nếu bạn để chọn. Nơi nhận góp ý không lưu địa chỉ IP (xem [`gop-y/`](gop-y/)). Trang đặt trên GitHub Pages, nơi nhận góp ý đặt trên Cloudflare: hai bên đó có nhật ký truy cập theo chính sách của họ.

## Góp ý

Cách nhanh nhất là nút «Góp ý» trong trang, không cần tài khoản. Có tài khoản GitHub thì mở Issue cũng được.

## Chạy trên máy bạn

Cần [Node.js](https://nodejs.org) 22.13 trở lên.

```
npm install
npm run build
npm test
```

`npm run build` ra `dist/index.html`. Cả trang nằm trong một tệp đó: mở thẳng bằng trình duyệt là chạy, không cần mạng.

## Dựng bản của riêng bạn

1. Fork kho này, mở tab **Actions** bấm cho phép chạy, rồi sửa ba địa chỉ trong [`cau-hinh.mjs`](cau-hinh.mjs). Không có nơi nhận góp ý thì để `gopY: ""`: các nút «Góp ý» tự ẩn.
2. Vào **Settings → Pages**, chọn **Source: GitHub Actions**.
3. Đẩy lên nhánh `main`. GitHub tự chạy bài thử, dựng trang rồi đăng.

Muốn góp ý chạy về máy chủ của bạn: [`gop-y/README.md`](gop-y/README.md).

## Thêm hoặc sửa một dạng bài

Bài nằm trong `src/bai/`, mỗi môn một tệp. Một dạng bài viết như sau:

```js
{
  k: "cy", t: "Current yield", en: "current yield",
  ct: "coupon một năm ÷ giá",
  de: "Coupon 4.5%, giá 96 trên 100 mệnh giá.",
  b: [["4.5 ÷ 96", "4.5 ÷ 96 =", "4.5/96"]],   // [việc đang làm, phím bấm, công thức để kiểm]
  kq: "{1|%2}.",                               // số ở bước 1, đổi ra %, 2 số lẻ
  nho: "Luôn lấy coupon CẢ NĂM, dù trả nửa năm một lần.",
}
```

Đáp số không viết tay mà lấy từ màn hình máy giả lập. Số trong đề thì viết tay, nên bài thử đòi số nào cũng phải có trong phím bấm hoặc công thức; số chỉ để kể (ví dụ «năm 3») thì ghi thêm vào bảng `NGOAI` trong `test/bai.mjs`. Viết xong chạy `npm test`.

Đừng chép đề, số hay câu chữ từ sách, kho câu hỏi, đề thi: các thứ đó có bản quyền. Hãy tự đặt đề.

## Mã nguồn

| Tệp | Việc |
|---|---|
| `src/ba2.mjs` | máy giả lập, không phụ thuộc gì, dùng riêng được |
| `src/may.mjs` | nối máy giả lập với từng lần bấm và từng bước của bài |
| `src/bai/` | các dạng bài, lời tả từng phím, mã lỗi |
| `src/kiem.mjs` | chạy lại mọi bài và so với công thức |
| `src/trang.mjs`, `trang.css`, `khung.html` | giao diện |
| `dung.mjs` | gộp tất cả thành một tệp HTML |
| `gop-y/` | nơi nhận góp ý (Cloudflare Pages + D1) |
| `test/` | bài thử; `test/trinh-duyet.mjs` chạy trang thật trên WebKit và Chromium |

## Giấy phép

Mã và nội dung theo giấy phép [MIT](LICENSE). Đề mẫu và con số trong các dạng bài là tự đặt.

BA II Plus is a trademark of Texas Instruments Incorporated. CFA® and Chartered Financial Analyst® are registered trademarks owned by CFA Institute. This project is not affiliated with, sponsored by or approved by Texas Instruments or CFA Institute, and CFA Institute does not endorse, promote or warrant the accuracy or quality of its content.
