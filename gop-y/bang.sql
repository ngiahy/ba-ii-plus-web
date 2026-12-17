-- Cơ sở dữ liệu nhận góp ý (Cloudflare D1). Chạy lại nhiều lần cũng không sao.
CREATE TABLE IF NOT EXISTS gop_y (
  id         TEXT PRIMARY KEY,                 -- mã do trang sinh: gửi lại cùng một góp ý không tạo hai dòng
  luc        TEXT NOT NULL,                    -- giờ máy chủ nhận (UTC)
  loai       TEXT NOT NULL,                    -- khac-so | kho-hieu | thieu | loi | y-khac
  bai        TEXT NOT NULL DEFAULT '',         -- dạng bài, vd fixed-6/semi
  noi        TEXT NOT NULL,                    -- nội dung người dùng ghi
  may        TEXT NOT NULL DEFAULT '',         -- trạng thái máy, chỉ khi người gửi để chọn
  ban        TEXT NOT NULL DEFAULT ''          -- phiên bản trang
);
CREATE INDEX IF NOT EXISTS gop_y_luc ON gop_y (luc);
-- đếm nhịp gửi; khoá chứa mã băm, không chứa địa chỉ IP; xoá ở lần nhận góp ý đầu tiên sau 2 ngày
CREATE TABLE IF NOT EXISTS nhip (khoa TEXT PRIMARY KEY, ngay TEXT NOT NULL, so INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS muoi (ngay TEXT PRIMARY KEY, gia_tri TEXT NOT NULL);
