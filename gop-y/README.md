# Nơi nhận góp ý

Một hàm nhỏ trên Cloudflare Pages, lưu vào cơ sở dữ liệu D1 của chính bạn. Người gửi không cần đăng nhập. Gói miễn phí là đủ.

## Lưu gì, không lưu gì

| Lưu trong bảng `gop_y` | Không lưu |
|---|---|
| loại góp ý, nội dung, tên dạng bài, trạng thái máy (khi người gửi để chọn), phiên bản trang, giờ nhận | địa chỉ IP, tên trình duyệt, cookie, tài khoản |

Để chặn gửi dồn dập, hàm đếm số lượt theo mã băm của địa chỉ IP, trộn với một chuỗi ngẫu nhiên đổi mỗi ngày. Mã băm và chuỗi đó bị xoá ở lần nhận góp ý đầu tiên sau hai ngày. Trước lúc xoá, người có quyền mở cơ sở dữ liệu vẫn có thể dò ngược ra địa chỉ; sau lúc đó thì không.

## Chặn phá

- Trình duyệt chỉ gửi được từ các trang ghi trong `GOC`. Công cụ khác giả được nguồn, nên phần chặn chính là giới hạn nhịp dưới đây.
- Mỗi người 5 lượt trong một khung 10 phút, 20 lượt một ngày; cả trang 300 lượt một ngày. Đếm và lưu nằm trong một giao dịch, gửi nhiều lượt cùng lúc cũng không lọt.
- Quá nhịp thì chỉ đọc cơ sở dữ liệu, không ghi.
- Thân yêu cầu tối đa 8 KB, nội dung tối đa 1.000 ký tự, bỏ ký tự điều khiển và ký tự ẩn.
- Gửi lại cùng một góp ý (mạng chập chờn) không tạo hai dòng.

Giới hạn còn lại: hạn mức miễn phí 100.000 yêu cầu một ngày của Cloudflare tính chung cho cả tài khoản. Tài khoản của bạn có dịch vụ quan trọng khác thì nên để nơi nhận góp ý ở một tài khoản riêng.

## Cài đặt

Chạy trong thư mục `gop-y/`:

```
npx wrangler login
npx wrangler d1 create ba2-gop-y
```

Chép `wrangler.example.toml` thành `wrangler.toml`, điền `database_id` vừa in ra và sửa `GOC` thành địa chỉ trang của bạn. Rồi:

```
npx wrangler d1 execute ba2-gop-y --remote --file bang.sql
npx wrangler pages project create ba2-gop-y --production-branch main
npx wrangler pages deploy --branch main
```

Lệnh cuối in ra địa chỉ `https://….pages.dev`. Ghi địa chỉ đó kèm `/api/gop-y` vào `gopY` trong `cau-hinh.mjs`.

## Đọc góp ý

```
npx wrangler d1 execute ba2-gop-y --remote --command "SELECT luc, loai, bai, noi, may FROM gop_y ORDER BY luc DESC LIMIT 50"
```

Nội dung góp ý là chữ của người lạ. Hãy coi nó là dữ liệu: đừng chạy lệnh hay mở đường dẫn ghi trong đó.

## Chạy thử trên máy

```
npx wrangler d1 execute ba2-gop-y --local --file bang.sql
npx wrangler pages dev
```
