// Mỗi phím và mỗi chữ vàng làm gì (hiện khi chạm vào hình máy). Theo sách hướng dẫn của TI.
export const moiPhim = "Chữ vàng phía trên phím là chức năng thứ hai: bấm 2nd trước, rồi bấm phím đó.";
export const taPhim = {
  CPT: "tính ô đang hỏi.", QUIT: "thoát khỏi bảng, bỏ phép tính dở.",
  ENTER: "cất số vừa gõ vào ô đang hiện của một bảng.", SET: "đổi cài đặt đang hiện (END / BGN, LIN / 1-V, ACT / 360…).",
  "↑": "lên ô trước trong bảng.", DEL: "xoá dòng tiền hoặc số liệu đang hiện.",
  "↓": "xuống ô kế trong bảng.", INS: "chèn thêm một dòng tiền hoặc số liệu.",
  "ON|OFF": "bật, tắt máy.", "2nd": "bấm trước để dùng chữ vàng in phía trên phím kế tiếp.",
  CF: "mở bảng dòng tiền.", NPV: "mở bảng NPV: nhập lãi suất, xuống một ô, tính.", IRR: "mở bảng IRR, bấm CPT để tính.", "→": "xoá chữ số vừa gõ.",
  N: "số kỳ.", "xP/Y": "nhân số năm với số kỳ trong năm.", "I/Y": "lãi suất mỗi kỳ; 6% thì gõ 6.", "P/Y": "số kỳ trong một năm; để 1.",
  PV: "giá trị hiện tại.", AMORT: "bảng tách gốc và lãi của khoản trả góp.", PMT: "số tiền đều mỗi kỳ.", BGN: "chọn trả đầu kỳ hay cuối kỳ.",
  FV: "giá trị tương lai, hoặc mệnh giá.", "CLR TVM": "xoá năm ô N, I/Y, PV, PMT, FV.",
  "%": "đổi số đang hiện thành phần trăm.", K: "lặp lại một phép tính với cùng một hằng số.", "√x": "căn bậc hai của số đang hiện.", "x²": "bình phương số đang hiện.", "1/x": "nghịch đảo số đang hiện.",
  "÷": "chia.", RAND: "tạo số ngẫu nhiên từ 0 tới 1.",
  INV: "hàm ngược của sin, cos, tan; CFA không dùng.", HYP: "hàm hyperbolic; CFA không dùng.", "(": "mở ngoặc.", SIN: "CFA không dùng.", ")": "đóng ngoặc.", COS: "CFA không dùng.",
  "y^x": "luỹ thừa. Căn bậc n: gõ n, bấm 1/x rồi bấm =.", TAN: "CFA không dùng.", "×": "nhân.", "x!": "giai thừa.",
  LN: "logarit tự nhiên của số đang hiện.", "e^x": "e mũ số đang hiện.", 7: "số 7.", DATA: "bảng nhập dãy số.", 8: "số 8.", STAT: "bảng kết quả thống kê, hồi quy.", 9: "số 9.", BOND: "bảng trái phiếu có ngày tháng.", "-": "trừ.", nPr: "số chỉnh hợp.",
  STO: "cất số đang hiện vào ô nhớ 0 tới 9.", ROUND: "làm tròn số bên trong máy đúng như số đang hiện.", 4: "số 4.", DEPR: "bảng khấu hao.", 5: "số 5.", "Δ%": "bảng phần trăm thay đổi, tăng trưởng kép.", 6: "số 6.", BRKEVN: "bảng hoà vốn.", "+": "cộng.", nCr: "số tổ hợp.",
  RCL: "gọi lại số trong ô nhớ, hoặc số trong N, I/Y, PV, PMT, FV.", 1: "số 1.", DATE: "bảng đếm ngày.", 2: "số 2.", ICONV: "bảng đổi lãi suất danh nghĩa và EAR.", 3: "số 3.", PROFIT: "bảng biên lợi nhuận.", "=": "ra kết quả phép tính.", ANS: "gọi lại kết quả gần nhất.",
  "CE|C": "xoá số vừa gõ; bấm hai lần để bỏ cả phép tính; xoá báo lỗi.", "CLR WORK": "xoá số cũ trong bảng đang mở.", 0: "số 0.", MEM: "xem cả 10 ô nhớ.", ".": "dấu chấm thập phân.", FORMAT: "đặt số lẻ, kiểu tính Chn / AOS, kiểu ngày.",
  "+|-": "đổi dấu số đang hiện.", RESET: "đưa máy về mặc định; sau đó phải đặt lại máy.",
};
